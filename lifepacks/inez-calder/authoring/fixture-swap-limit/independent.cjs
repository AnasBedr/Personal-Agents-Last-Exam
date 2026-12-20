// Separate implementation for the joint fixture. Recompute intervals at physical
// corners and join compatible single-route packages without generator imports.
const fs=require('fs'),assert=require('node:assert/strict');
const dir=process.argv[2]+'/tasks/fixture-swap-limit/';
const read=p=>fs.readFileSync(dir+p,'utf8');
const a=JSON.parse(read('tests/test_outcomes.cjs').match(/const data=(\{.*\});/)[1]);
const serials='ABCDEF'.split(''),routes=['N','S','T'];
// Transcribed from dispatch, Y14 and G8. Lower case marks sealed bookings.
const sheets={
 initial:'ab AB BC BD/CD DE EF AF BDF/CDF',
 N:'ab AB BC BDF DE EF AF -',
 S:'ab ab CE BD/CD DE EF AF BDF/CDF',
 T:'ab AB BC BDF BE DE AF -'};
const rows={},edges={};
for(const [k,seq] of Object.entries(sheets)){
 const pairs=new Set();
 seq.split(' ').forEach((g,i)=>{
  const id=k==='initial'?String(i+1):k+(i+1),own=g===g.toLowerCase();
  const options=g.toUpperCase().split('/'),group=options[0].split('');
  assert.deepEqual((k==='initial'?a.initial:a.updated)[id],options.length>1?['EITHER',...options]:g==='-'?['CANCEL']:[own?'ORIGINAL':'ALL',...group]);
  rows[id]=[];
  if(g!=='-')for(const option of options)for(const x of option)for(const y of option)if(!own||x===y){
   rows[id].push(x+y);pairs.add(x+y);
  }
 });
 edges[k]=Array.from(pairs);
}
assert.deepEqual(a.conditional,{S4:{BD:'KEEP',CD:'HOLD'},S8:{BDF:'HOLD',CDF:'HOLD'}});
const original={},rates={};
const q=JSON.parse(read('context/events/offer.json')).payload.body;
for(const line of read('environment/workspace/files/assets/FG-17-inspection.txt').trim().split('\n').slice(1)){
 const [n,s,h]=line.split(' ');
 original[n]=[s-24,s-16,h-2,+h+2];
 rates[n]=q.match(new RegExp('^'+n+' (.*)$','m'))[1].split(' ').map(Number);
}
const thermal=[-2,1,2,-1,0,3],humidity=[1,3,-1,2,-2,1];
function value(n,x,t,h){
 const i=serials.indexOf(n);
 if(x===-1)return [0,0,20058+t,20062+t];
 const dims=x?[20058+x,20062+x,19998+x,20002+x]:original[n];
 const drift=x?t+h*({50:-1,60:1,70:2}[x]):thermal[i]*t+humidity[i]*h;
 return dims.map(v=>v+drift);
}
const memo=new Map();
function gap([x,y],l,r){
 const key=[x,y,l,r].join('/');
 if(!memo.has(key)){
  const corners=[];
  for(const [t,h] of [[0,1],[0,-1],[1,0],[-1,0]]){
   const [lo,hi]=value(x,l,t,h),[,,a,b]=value(y,r,t,h);
   corners.push(lo-b,hi-a);
  }
  memo.set(key,[Math.min(...corners),Math.max(...corners)]);
 }
 return memo.get(key);
}
function good([l,r]){return l>=40&&r<=80}
for(const n of serials)assert.deepEqual(a.offer[n],gap(n+n,0,-1));
const options={},floor={};
const carrying=([x,y,z])=>4*x+9*y+5*z;
for(const k of routes){
 for(let i=1;i<=8;i++){
  const p=rows[k+i];assert.equal(a.actions[k+i],!p.length?'CANCEL':p.every(x=>good(gap(x,0,0)))?'KEEP':'HOLD');
 }
 for(const p of edges[k])assert.deepEqual(a.current[k][p],gap(p,0,0));
 const out=options[k]=[];
 function visit(plan,price,stock){
  if(stock[1]>(k==='S'?1:2))return;
  if(serials.length===Object.keys(plan).length){
   out.push({plan,cost:price+11*stock.filter(Boolean).length,stock});return;
  }
  const n=serials[Object.keys(plan).length];
  for(const x of [0,50,60,70]){
   if(k==='S'&&n==='B'&&x===50)continue;
   const next={...plan,[n]:x};
   if(edges[k].some(p=>p[0] in next&&p[1] in next&&!good(gap(p,next[p[0]],next[p[1]]))))continue;
   const counts=stock.slice(),index=x/10-5;
   if(x)counts[index]++;
   visit(next,price+(x?rates[n][index]:0)+(k==='T'&&'DEF'.includes(n)&&x===50?9:0),counts);
  }
 }
 visit({},0,[0,0,0]);
 floor[k]=Math.min(...out.map(r=>r.cost+carrying(r.stock)));
}
assert.deepEqual(a.minimum,floor);
const policies=[];
for(const n of options.N)for(const t of options.T){
 if(['A','B','C'].some(x=>n.plan[x]!==t.plan[x]))continue;
 for(const s of options.S){
  if(['A','C','D'].some(x=>s.plan[x]!==t.plan[x]))continue;
  const list=[n,s,t],qty=[0,1,2].map(j=>Math.max(...list.map(r=>r.stock[j])));
  if(qty.reduce((a,b)=>a+b)>7)continue;
  const totals=list.map(r=>r.cost+carrying(qty));
  const loss=Math.max(...totals.map((p,i)=>p-floor[routes[i]]));
  policies.push({key:[loss,Math.max(...totals),totals.reduce((x,y)=>x+y),...list.flatMap(r=>Object.values(r.plan))],list,qty,totals});
 }
}
policies.sort((p,q)=>{for(let i=0;i<p.key.length;i++)if(p.key[i]!==q.key[i])return p.key[i]-q.key[i];return 0});
const best=policies[0],safe=policies.find(x=>x.list.every(r=>r.plan.E===0));
const pick=safe&&safe.key[0]<=best.key[0]+12?safe:best;
assert.equal(best.key[0],a.regret);assert.equal(safe?.key[0]??null,a.protected);
assert.equal(pick.key[0],a.chosen);assert.deepEqual(pick.qty,[a.reserve[50],a.reserve[60],a.reserve[70]]);
routes.forEach((k,i)=>{
 const plan=pick.list[i].plan;
 assert.deepEqual(plan,a.plan[k]);assert.equal(a.price[k],pick.totals[i]);
 for(const p of edges[k])assert.deepEqual(a.final[k][p],gap(p,plan[p[0]],plan[p[1]]));
});
console.log(JSON.stringify({policies:policies.length,minimum:floor,regret:best.key[0],protected:safe?.key[0],selected:pick.totals,stock:pick.qty,distinct:new Set(pick.list.map(x=>JSON.stringify(x.plan))).size},null,2));
