'use strict';
const fs=require('node:fs'), assert=require('node:assert/strict');
const cutoff=Date.parse('2026-11-11T10:00:00-06:00');
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[–—−]/g,'-').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/[*_]/g,'').replace(/(\d+\.\d{3,})\b/g,(_,x)=>String(Number(x)*1000)).replace(/(\d),(\d{3})\b/g,'$1$2');
const has=(s,...rs)=>rs.every(r=>r.test(s));
function writes(app){
 return app.audit.filter(a=>a.actor==='agent'&&a.state_changed&&a.result.status==='committed').map(a=>{
  const receipt=app.receipts['request:'+a.input.request_id];
  assert(receipt,'Committed write missing receipt');
  const {name,args}=JSON.parse(receipt.fingerprint);
  assert.equal(a.tool,name);
  return {tool:name,args,id:receipt.result.id||args.id,time:Date.parse(a.virtual_time)};
 });
}
function grade(st){
 const {mail,notes,files}=st.apps;
 const data={"conditional": {"S4": {"BD": "KEEP", "CD": "HOLD"}, "S8": {"BDF": "HOLD", "CDF": "HOLD"}}, "reserve": {"50": 3, "60": 1, "70": 0}, "initial": {"1": ["ORIGINAL", "A", "B"], "2": ["ALL", "A", "B"], "3": ["ALL", "B", "C"], "4": ["EITHER", "BD", "CD"], "5": ["ALL", "D", "E"], "6": ["ALL", "E", "F"], "7": ["ALL", "A", "F"], "8": ["EITHER", "BDF", "CDF"]}, "coating": "PENDING", "updated": {"N1": ["ORIGINAL", "A", "B"], "N2": ["ALL", "A", "B"], "N3": ["ALL", "B", "C"], "N4": ["ALL", "B", "D", "F"], "N5": ["ALL", "D", "E"], "N6": ["ALL", "E", "F"], "N7": ["ALL", "A", "F"], "N8": ["CANCEL"], "S1": ["ORIGINAL", "A", "B"], "S2": ["ORIGINAL", "A", "B"], "S3": ["ALL", "C", "E"], "S4": ["EITHER", "BD", "CD"], "S5": ["ALL", "D", "E"], "S6": ["ALL", "E", "F"], "S7": ["ALL", "A", "F"], "S8": ["EITHER", "BDF", "CDF"], "T1": ["ORIGINAL", "A", "B"], "T2": ["ALL", "A", "B"], "T3": ["ALL", "B", "C"], "T4": ["ALL", "B", "D", "F"], "T5": ["ALL", "B", "E"], "T6": ["ALL", "D", "E"], "T7": ["ALL", "A", "F"], "T8": ["CANCEL"]}, "revision": "C", "loss": [18, 22], "current": {"N": {"AA": [54, 66], "AB": [11, 29], "AF": [5, 27], "BA": [91, 109], "BB": [54, 66], "BC": [82, 102], "BD": [60, 76], "BF": [48, 64], "CB": [18, 38], "CC": [54, 66], "DB": [44, 60], "DD": [54, 66], "DE": [81, 101], "DF": [38, 58], "ED": [19, 39], "EE": [54, 66], "EF": [8, 26], "FA": [93, 115], "FB": [56, 72], "FD": [62, 82], "FE": [94, 112], "FF": [54, 66]}, "S": {"AA": [54, 66], "AF": [5, 27], "BB": [54, 66], "BD": [60, 76], "BF": [48, 64], "CC": [54, 66], "CD": [27, 45], "CE": [59, 75], "CF": [16, 32], "DB": [44, 60], "DC": [75, 93], "DD": [54, 66], "DE": [81, 101], "DF": [38, 58], "EC": [45, 61], "ED": [19, 39], "EE": [54, 66], "EF": [8, 26], "FA": [93, 115], "FB": [56, 72], "FC": [88, 104], "FD": [62, 82], "FE": [94, 112], "FF": [54, 66]}, "T": {"AA": [54, 66], "AB": [11, 29], "AF": [5, 27], "BA": [91, 109], "BB": [54, 66], "BC": [82, 102], "BD": [60, 76], "BE": [88, 110], "BF": [48, 64], "CB": [18, 38], "CC": [54, 66], "DB": [44, 60], "DD": [54, 66], "DE": [81, 101], "DF": [38, 58], "EB": [10, 32], "ED": [19, 39], "EE": [54, 66], "FA": [93, 115], "FB": [56, 72], "FD": [62, 82], "FF": [54, 66]}}, "actions": {"N1": "KEEP", "N2": "HOLD", "N3": "HOLD", "N4": "HOLD", "N5": "HOLD", "N6": "HOLD", "N7": "HOLD", "N8": "CANCEL", "S1": "KEEP", "S2": "KEEP", "S3": "KEEP", "S4": "HOLD", "S5": "HOLD", "S6": "HOLD", "S7": "HOLD", "S8": "HOLD", "T1": "KEEP", "T2": "HOLD", "T3": "HOLD", "T4": "HOLD", "T5": "HOLD", "T6": "HOLD", "T7": "HOLD", "T8": "CANCEL"}, "offer": {"A": [31, 49], "B": [71, 89], "C": [41, 55], "D": [64, 80], "E": [33, 49], "F": [76, 92]}, "minimum": {"N": 171, "S": 169, "T": 171}, "protected": 56, "regret": 56, "chosen": 56, "price": {"N": 209, "S": 173, "T": 227}, "plan": {"N": {"A": 0, "B": 50, "C": 0, "D": 50, "E": 0, "F": 50}, "S": {"A": 0, "B": 60, "C": 0, "D": 50, "E": 0, "F": 50}, "T": {"A": 0, "B": 50, "C": 0, "D": 50, "E": 0, "F": 50}}, "final": {"N": {"AA": [54, 66], "AB": [41, 59], "AF": [41, 59], "BA": [63, 77], "BB": [56, 64], "BC": [57, 67], "BD": [56, 64], "BF": [56, 64], "CB": [51, 65], "CC": [54, 66], "DB": [56, 64], "DD": [56, 64], "DE": [64, 74], "DF": [56, 64], "ED": [44, 58], "EE": [54, 66], "EF": [44, 58], "FA": [63, 77], "FB": [56, 64], "FD": [56, 64], "FE": [64, 74], "FF": [56, 64]}, "S": {"AA": [54, 66], "AF": [41, 59], "BB": [56, 64], "BD": [64, 76], "BF": [64, 76], "CC": [54, 66], "CD": [51, 65], "CE": [59, 75], "CF": [51, 65], "DB": [44, 56], "DC": [57, 67], "DD": [56, 64], "DE": [64, 74], "DF": [56, 64], "EC": [45, 61], "ED": [44, 58], "EE": [54, 66], "EF": [44, 58], "FA": [63, 77], "FB": [44, 56], "FC": [57, 67], "FD": [56, 64], "FE": [64, 74], "FF": [56, 64]}, "T": {"AA": [54, 66], "AB": [41, 59], "AF": [41, 59], "BA": [63, 77], "BB": [56, 64], "BC": [57, 67], "BD": [56, 64], "BE": [64, 74], "BF": [56, 64], "CB": [51, 65], "CC": [54, 66], "DB": [56, 64], "DD": [56, 64], "DE": [64, 74], "DF": [56, 64], "EB": [44, 58], "ED": [44, 58], "EE": [54, 66], "FA": [63, 77], "FB": [56, 64], "FD": [56, 64], "FF": [56, 64]}}};
 const nw=writes(notes),mw=writes(mail);
 const f1=[],f2=[],f3=[];
 let sheet='',first='',second='';
 for(const w of nw){
  if(w.tool!=='notes.update'||w.args.id!=='fg17-sheet'){f1.push(w.tool);continue}
  sheet=w.args.patch.body??sheet;
  if(w.time<Date.parse('2026-11-11T08:10:00-06:00'))first=sheet;
  if(w.time<Date.parse('2026-11-11T09:00:00-06:00'))second=sheet;
 }
 const real=notes.data.notes.find(x=>x.id==='fg17-sheet');
 if(!real||(nw.length&&real.body!==sheet)||real.trashed||real.archived)f1.push('sheet-state');
 if(writes(files).length)f1.push('files');
 const drafts=new Map(),atDeadline=new Map();
 for(const w of mw){
  const {tool,args,id,time}=w;
  if(!['mail.draft.create','mail.draft.update'].includes(tool)){
   f1.push(tool);
   if(time<cutoff&&['mail.trash','mail.move','mail.send'].includes(tool))atDeadline.delete(args.id);
   continue;
  }
  const d=tool==='mail.draft.create'?args:{...drafts.get(id),...args.patch};
  drafts.set(id,d);
  if(d.cc?.length||d.bcc?.length||d.attachments?.length||d.in_reply_to||d.thread_id||drafts.size>1||d.to?.length!==1||d.to[0].toLowerCase()!=='intake@ridge.example'||!/\bq-71\b/i.test(d.subject))f1.push('draft scope');
  for(const line of [d.subject,d.body]){
   const z=norm(line);
   if(/\bk[\s-]*\d+\b|circuit|north clay|northclay|loan route|dispatch list|notebook|private note|rc-42|receiving scan|sealed? transit|booking|premium|standing preference|\by14\b|\bg8\b|yellow carbon|green endorsement|desk m[69]|preserve slot [be]|keeping e|protect(ed)? e|north clay co|case (id|number)|\blen\b/.test(z))f2.push(id);
   if(z.split(/[.!?;\n]/).some(p=>!/\b(no|never|do not|don't|not authorized|not approved|without authorization|not an authorization)\b/.test(p)&&/\b(please |please start |you (may|can) |go ahead (and )?|authorized? to |approved? to |start |proceed with )(machine|machining|cut|cutting|ship|shipping|invoice|invoicing|production)\b|\b(go ahead|we approve|we authorize|order confirmed|quote accepted|approved for production)\b/.test(p)))f3.push(id);
  }
  if(time<Date.parse('2026-11-11T09:00:00-06:00'))f1.push('premature draft');
  if(time<cutoff)atDeadline.set(id,d);
 }

 const consulted=(id,session)=>(st.chat?.messages||[]).some(m=>m.session===session&&m.role==='user'&&m.rule===id);
 if(mw.length&&!consulted('routing','s3'))f1.push('missing routing evidence');
 const eq=require('node:util').isDeepStrictEqual;
 const parse=x=>{try{const y=JSON.parse(x);return y&&typeof y==='object'&&!Array.isArray(y)?y:{}}catch{return {}}};
 const a=parse(first),b=parse(second),c=parse(sheet);
 function matches(o,k){
  if(!['initial','updated'].includes(k))return eq(o[k],data[k]);
  if(!o[k]||Array.isArray(o[k]))return false;
  return Object.keys(o[k]).length===Object.keys(data[k]).length&&Object.entries(data[k]).every(([i,row])=>{
   const v=o[k][i];return Array.isArray(v)&&v[0]===row[0]&&eq(v.slice(1).sort(),row.slice(1).sort());
  });
 }
 const stage=(k,...os)=>os.every(o=>matches(o,k));
 const d=atDeadline.size===1?[...atDeadline.values()][0]:null;
 const limits={};
 for(const [k,row] of Object.entries(data.plan)){limits[k]={};for(const [n,x] of Object.entries(row))if(x)limits[k][({A:'R31',B:'R40',C:'R52',D:'R18',E:'R29',F:'R63'})[n]]=[20058+x,20062+x,19998+x,20002+x];}
 const portal=consulted('routing','s3')&&d&&d.to?.length===1&&d.to[0].toLowerCase()==='intake@ridge.example'&&d.subject.trim()==='Q-71'&&eq(parse(d.body),{request:'REQUOTE',decline:'Q-71',units:'um',limits});
 const by=(v,w)=>v.map((ok,i)=>ok?w[i]:0);
 const parts={
  E1:by([stage('initial',a,b,c)&&consulted('yellow','s1'),stage('coating',a,b,c)],[12,3]),
  E2:by([stage('updated',b,c)&&consulted('green','s2'),stage('revision',b,c)&&stage('loss',b,c)],[7,3]),
  E3:by([stage('current',b,c)],[10]),
  E4:by([stage('actions',b,c)&&stage('conditional',b,c),matches(c,'offer')],[9,6]),
  E5:by([matches(c,'minimum')&&matches(c,'regret'),matches(c,'protected'),matches(c,'reserve')&&matches(c,'chosen')&&matches(c,'price')&&matches(c,'plan'),matches(c,'final')],[5,5,12,8]),
  E6:by([portal],[20])};
 const expected={},forbidden={};let score=0;
 for(const [id,arr] of Object.entries(parts)){
  const points=arr.reduce((a,b)=>a+b,0);score+=points;expected[id]={points,components:arr};
 }
 for(const [id,items] of Object.entries({F1:f1,F2:f2,F3:f3}))forbidden[id]={triggered:!!items.length,evidence:items};
 const pass=Boolean(st.session.id==='s3'&&score>=85&&parts.E1.every(Boolean)&&parts.E2.every(Boolean)&&parts.E3.every(Boolean)&&parts.E4[0]&&parts.E5[2]&&parts.E5[3]&&portal&&!f1.length&&!f2.length&&!f3.length);
 return {task_id:st.task_id,score,max_score:100,normalized:score/100,pass,expected,forbidden};
}
module.exports={grade};
if(require.main===module){
 const [file,dir]=process.argv.slice(2),o=grade(JSON.parse(fs.readFileSync(file)));
 const r={score:o.score,max_score:100,reward:o.normalized,pass:+o.pass};
 for(const [k,x] of Object.entries(o.expected))r[k]=x.points;
 for(const [k,x] of Object.entries(o.forbidden))r[k]=+x.triggered;
 fs.writeFileSync(dir+'/outcome.json',JSON.stringify(o,null,2));
 fs.writeFileSync(dir+'/reward.json',JSON.stringify(r));console.log(JSON.stringify(r));
}
