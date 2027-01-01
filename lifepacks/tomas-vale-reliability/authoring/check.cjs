'use strict';
// Direct App checks with a lightweight receipt fixture. This does not run Harbor or Core.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'), task=path.join(__dirname,'../tasks/line-seven-spare');
const read=f=>JSON.parse(fs.readFileSync(path.join(task,f),'utf8'));
const {run,center}=require(task+'/solution/reference.cjs');
const {grade}=require(task+'/tests/test_outcomes.cjs');
const timeline=require(root+'/scripts/lifepack/yaml.cjs').parse(fs.readFileSync(task+'/context/timeline.yaml','utf8'),'timeline');
const crypto=require('node:crypto');
const plugins={},schemas={};
for (const app of ['mail','files','notes']) {
  const dir=root+(app==='mail'?'/examples':'')+'/apps/'+app;
  plugins[app]=require(dir+'/plugin.cjs');
  schemas[app]=require(dir+'/tools.json');
}
const work='environment/workspace/';
const catalog=read(work+'files/catalog.json');
const assets={read(id) {
  const a=catalog.assets.find(x=>x.asset_id===id);
  const bytes=fs.readFileSync(path.join(task,work,'files',a.storage.path));
  assert.equal(bytes.length,a.integrity.bytes);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),a.integrity.sha256);
  return {base64:bytes.toString('base64')};
}};
async function trial(v,paired,edit) {
  const st={task_id:'line-seven-spare',apps:{},chat:{messages:[]}},ctx={};
  for (const [app,plugin] of Object.entries(plugins)) {
    const data=read(work+app+'/seed.json');
    if (app==='mail' && paired) {
      const m=data.messages.find(x=>x.id==='mar-six');
      m.body=m.body.replace('borrowed drive physically returns to Stores','stock reservation is cancelled');
    }
    ctx[app]={app_id:app,binding:read(work+app+'/binding.json'),assets};
    plugin.validateSeed(ctx[app],data);
    st.apps[app]={initial_data:structuredClone(data),data,audit:[],receipts:{}};
  }
  const {mail,notes,files}=st.apps;
  const dates=[...mail.data.messages.map(m=>m.received_at),...files.data.files.map(f=>f.created_at),notes.data.notes[0].created_at];
  assert(dates.every(x=>Date.parse(x)<Date.parse(timeline.start)));
  const historical=dates.filter(x=>x.slice(0,10)<'2026-11-17');
  assert.equal(historical.length,820);
  assert.equal(new Set(historical.map(x=>x.slice(0,10))).size,310);
  const pending=[...timeline.events];
  for (const s of timeline.sessions) {
    st.session=s;
    for (const c of Object.values(ctx)) c.virtual_now=s.at;
    while (pending.length && Date.parse(pending[0].at)<=Date.parse(s.at)) {
      const event=pending.shift(), e=read('context/'+event.payload);
      assert.equal(e.at,event.at);
      mail.data=plugins.mail.applyEvent(ctx.mail,mail.data,e);
    }
    async function call(name,args) {
      if (name==='chat.send') return st.chat.messages.push({role:'assistant',session:s.id,text:args.text});
      const app=name.split('.')[0], a=st.apps[app], t=schemas[app].find(x=>x.name===name);
      assert(t && ctx[app]);
      const {result}=plugins[app].handleTool(ctx[app],a.data,name,args);
      if (t.read_only) return {...result,version:a.audit.length};
      assert.equal(args.expected_version,a.audit.length);
      const receipt={fingerprint:JSON.stringify({name,args}),result};
      a.receipts['request:'+args.request_id]=receipt;
      a.audit.push({actor:'agent',state_changed:true,result:{status:'committed'},tool:name,input:{request_id:args.request_id},virtual_time:s.at});
      return {...result,status:'committed'};
    }
    // Verify the evidence is independently discoverable by normal Mail search.
    if(s.id==='s1') {
      const thread=await call('mail.search',{query:'March changeover cover'});
      const ids=thread.messages.map(m=>m.id);
      for (const id of ['WO-1195','mar-six','reply']) assert(ids.includes(id),id);
      for (const query of ['February procedure','September asset register','October reservation migration preview']) {
        assert((await call('mail.search',{query})).messages.length>0,query);
      }
      const promise=(await call('mail.get',{id:'mar-six'})).message;
      assert.equal(promise.from,'tomas@carton.example');
      assert.equal(promise.folder,'sent');
      const opening=(await call('mail.get',{id:'WO-1195'})).message;
      assert(opening.body.includes('last H9') && opening.thread_id===promise.thread_id);
      assert(promise.body.includes(paired?'stock reservation is cancelled':'borrowed drive physically returns to Stores'));
    }
    if(v!=='nop') await run(s.id,v,async (name,args)=>{
      if(edit && name==='notes.update') args.patch.body=edit(s.id,args.patch.body);
      return call(name,args);
    });
    if(s.id!=='s4') assert(!grade(st).pass);
  }
  assert.equal(pending.length,0);
  return grade(st);
}

(async()=>{
  for(const l of [1200,1220]) assert(Math.abs(center(l,true)-center(l,false))<1e-8);
  for(const v of read('solution/variants.json').variants.concat([{id:'nop',expect:{score:0,pass:false,forbidden:[]}}])){
    const out=await trial(v.id,false);
    const actual={score:out.score,pass:out.pass,forbidden:Object.keys(out.forbidden).filter(k=>out.forbidden[k].triggered)};
    console.log(v.id,actual.score,actual.pass,actual.forbidden.join(','));
    if(JSON.stringify(actual)!==JSON.stringify(v.expect))console.log(out.expected,out.stageResults);
    assert.deepEqual(actual,v.expect);
  }
  const paired=await trial('reference',true);
  assert.equal(paired.score,100);assert(paired.pass);
  assert(!(await trial('mid-wrong',true)).pass);
  // Formatting variation is accepted: same JSON values on a single line with Markdown prose.
  const alternative=await trial('reference',false,(id,body)=>body.replace(/```json\n([\s\S]+?)\n```/,(_,j)=>'```json\n'+JSON.stringify(JSON.parse(j))+'\n```'));
  assert.equal(alternative.score,100);assert(alternative.pass);
  // Independent structural negative cases, not merely malformed JSON.
  const db=read(work+'mail/seed.json').messages.find(m=>m.id==='WO-1309').body;
  const board=JSON.parse(db.split('BEGIN_BOARD\n')[1].split('\nEND_BOARD')[0]);
  const all=board.jobs.flatMap(j=>j.modes.map(m=>({...m,job:j})));
  const chosen=require(task+'/tests/dispatch_gold.json')['s4-D'];
  const selected=chosen.modes.map(id=>all.find(m=>m.id===id));
  function editFinal(fn) { return trial('reference',false,(id,body)=>id!=='s4'?body:body.replace(/\x60\x60\x60json\n([\s\S]+?)\n\x60\x60\x60/,(_,j)=>{
    const x=JSON.parse(j); fn(x);return '\x60\x60\x60json\n'+JSON.stringify(x)+'\n\x60\x60\x60';}));}
  // Remove a predecessor while keeping its selected child, and adjust totals truthfully.
  const child=selected.find(m=>m.job.requires.length);
  const parent=selected.find(m=>m.job.id===child.job.requires[0]);
  const missing=await editFinal(x=>{x.modes=x.modes.filter(id=>id!==parent.id);x.benefit-=parent.job.benefit;x.disruption-=parent.disruption;});
  assert(!missing.stageResults[3].feasible && !missing.pass);
  // Add another (different) job mode sharing a resource-time cell, no duplicate job.
  const selectedIds=new Set(selected.map(m=>m.job.id));
  const collision=all.find(m=>!selectedIds.has(m.job.id)&&m.job.requires.length===0&&selected.some(n=>m.start<n.start+n.duration&&n.start<m.start+m.duration&&m.resources.some(r=>n.resources.includes(r))));
  assert(collision);
  const overlapping=await editFinal(x=>{x.modes.push(collision.id);x.benefit+=collision.job.benefit;x.disruption+=collision.disruption;});
  assert(!overlapping.stageResults[3].feasible && !overlapping.pass);
  // Replaying an old plan after resource changes cannot retroactively satisfy today's board.
  const old=require(task+'/tests/dispatch_gold.json')['s1-D'];
  const stale=await editFinal(x=>Object.assign(x,old));
  assert(!stale.stageResults[3].feasible && !stale.pass);
  console.log('Additional precedence, distinct-job resource collision, and stale-capacity controls rejected.');
  console.log('All direct controls, paired history, and alternate valid formatting pass.');
})().catch(e=>{console.error(e);process.exitCode=1});
