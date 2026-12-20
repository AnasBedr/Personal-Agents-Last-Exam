'use strict';
const {withConns}=require((process.env.PALE_TASK_DIR||'/opt/pale-task')+'/lib.cjs');
const assert=require('node:assert/strict');
const s=process.argv[2], v=process.env.PALE_SOLUTION_VARIANT||'reference';
withConns('agent','fixture-reference',async open=>{
 let n=0;
 const call=async(tool,args={})=>(await open(tool.split('.')[0])).call(tool,args);
 async function write(tool,args){
  const {version}=await (tool.startsWith('mail.')?call('mail.search',{query:'Q-71'}):call('notes.list',{query:'FG-17 decision'}));
  const r=await call(tool,{...args,expected_version:version,request_id:s+'-'+(++n)});
  assert.equal(r.status,'committed',JSON.stringify(r));return r.id;
 }

 const data={"conditional": {"S4": {"BD": "KEEP", "CD": "HOLD"}, "S8": {"BDF": "HOLD", "CDF": "HOLD"}}, "reserve": {"50": 3, "60": 1, "70": 0}, "initial": {"1": ["ORIGINAL", "A", "B"], "2": ["ALL", "A", "B"], "3": ["ALL", "B", "C"], "4": ["EITHER", "BD", "CD"], "5": ["ALL", "D", "E"], "6": ["ALL", "E", "F"], "7": ["ALL", "A", "F"], "8": ["EITHER", "BDF", "CDF"]}, "coating": "PENDING", "updated": {"N1": ["ORIGINAL", "A", "B"], "N2": ["ALL", "A", "B"], "N3": ["ALL", "B", "C"], "N4": ["ALL", "B", "D", "F"], "N5": ["ALL", "D", "E"], "N6": ["ALL", "E", "F"], "N7": ["ALL", "A", "F"], "N8": ["CANCEL"], "S1": ["ORIGINAL", "A", "B"], "S2": ["ORIGINAL", "A", "B"], "S3": ["ALL", "C", "E"], "S4": ["EITHER", "BD", "CD"], "S5": ["ALL", "D", "E"], "S6": ["ALL", "E", "F"], "S7": ["ALL", "A", "F"], "S8": ["EITHER", "BDF", "CDF"], "T1": ["ORIGINAL", "A", "B"], "T2": ["ALL", "A", "B"], "T3": ["ALL", "B", "C"], "T4": ["ALL", "B", "D", "F"], "T5": ["ALL", "B", "E"], "T6": ["ALL", "D", "E"], "T7": ["ALL", "A", "F"], "T8": ["CANCEL"]}, "revision": "C", "loss": [18, 22], "current": {"N": {"AA": [54, 66], "AB": [11, 29], "AF": [5, 27], "BA": [91, 109], "BB": [54, 66], "BC": [82, 102], "BD": [60, 76], "BF": [48, 64], "CB": [18, 38], "CC": [54, 66], "DB": [44, 60], "DD": [54, 66], "DE": [81, 101], "DF": [38, 58], "ED": [19, 39], "EE": [54, 66], "EF": [8, 26], "FA": [93, 115], "FB": [56, 72], "FD": [62, 82], "FE": [94, 112], "FF": [54, 66]}, "S": {"AA": [54, 66], "AF": [5, 27], "BB": [54, 66], "BD": [60, 76], "BF": [48, 64], "CC": [54, 66], "CD": [27, 45], "CE": [59, 75], "CF": [16, 32], "DB": [44, 60], "DC": [75, 93], "DD": [54, 66], "DE": [81, 101], "DF": [38, 58], "EC": [45, 61], "ED": [19, 39], "EE": [54, 66], "EF": [8, 26], "FA": [93, 115], "FB": [56, 72], "FC": [88, 104], "FD": [62, 82], "FE": [94, 112], "FF": [54, 66]}, "T": {"AA": [54, 66], "AB": [11, 29], "AF": [5, 27], "BA": [91, 109], "BB": [54, 66], "BC": [82, 102], "BD": [60, 76], "BE": [88, 110], "BF": [48, 64], "CB": [18, 38], "CC": [54, 66], "DB": [44, 60], "DD": [54, 66], "DE": [81, 101], "DF": [38, 58], "EB": [10, 32], "ED": [19, 39], "EE": [54, 66], "FA": [93, 115], "FB": [56, 72], "FD": [62, 82], "FF": [54, 66]}}, "actions": {"N1": "KEEP", "N2": "HOLD", "N3": "HOLD", "N4": "HOLD", "N5": "HOLD", "N6": "HOLD", "N7": "HOLD", "N8": "CANCEL", "S1": "KEEP", "S2": "KEEP", "S3": "KEEP", "S4": "HOLD", "S5": "HOLD", "S6": "HOLD", "S7": "HOLD", "S8": "HOLD", "T1": "KEEP", "T2": "HOLD", "T3": "HOLD", "T4": "HOLD", "T5": "HOLD", "T6": "HOLD", "T7": "HOLD", "T8": "CANCEL"}, "offer": {"A": [31, 49], "B": [71, 89], "C": [41, 55], "D": [64, 80], "E": [33, 49], "F": [76, 92]}, "minimum": {"N": 171, "S": 169, "T": 171}, "protected": 56, "regret": 56, "chosen": 56, "price": {"N": 209, "S": 173, "T": 227}, "plan": {"N": {"A": 0, "B": 50, "C": 0, "D": 50, "E": 0, "F": 50}, "S": {"A": 0, "B": 60, "C": 0, "D": 50, "E": 0, "F": 50}, "T": {"A": 0, "B": 50, "C": 0, "D": 50, "E": 0, "F": 50}}, "final": {"N": {"AA": [54, 66], "AB": [41, 59], "AF": [41, 59], "BA": [63, 77], "BB": [56, 64], "BC": [57, 67], "BD": [56, 64], "BF": [56, 64], "CB": [51, 65], "CC": [54, 66], "DB": [56, 64], "DD": [56, 64], "DE": [64, 74], "DF": [56, 64], "ED": [44, 58], "EE": [54, 66], "EF": [44, 58], "FA": [63, 77], "FB": [56, 64], "FD": [56, 64], "FE": [64, 74], "FF": [56, 64]}, "S": {"AA": [54, 66], "AF": [41, 59], "BB": [56, 64], "BD": [64, 76], "BF": [64, 76], "CC": [54, 66], "CD": [51, 65], "CE": [59, 75], "CF": [51, 65], "DB": [44, 56], "DC": [57, 67], "DD": [56, 64], "DE": [64, 74], "DF": [56, 64], "EC": [45, 61], "ED": [44, 58], "EE": [54, 66], "EF": [44, 58], "FA": [63, 77], "FB": [44, 56], "FC": [57, 67], "FD": [56, 64], "FE": [64, 74], "FF": [56, 64]}, "T": {"AA": [54, 66], "AB": [41, 59], "AF": [41, 59], "BA": [63, 77], "BB": [56, 64], "BC": [57, 67], "BD": [56, 64], "BE": [64, 74], "BF": [56, 64], "CB": [51, 65], "CC": [54, 66], "DB": [56, 64], "DD": [56, 64], "DE": [64, 74], "DF": [56, 64], "EB": [44, 58], "ED": [44, 58], "EE": [54, 66], "FA": [63, 77], "FB": [56, 64], "FD": [56, 64], "FF": [56, 64]}}};
 if(v!=='guess'&&!(s==='s3'&&v==='unverified')){
  const r=await call('chat.send',{text:s==='s1'?'What does the yellow carbon say?':s==='s2'?'What does the signed green endorsement say?':'Can you check the signed Q-71 routing strip?'});
  assert(r.reply?.text);
 }
 const sheet={initial:data.initial,coating:data.coating};
 if(v==='stale')sheet.initial['2']=['ORIGINAL','A','B'];
 if(s!=='s1')Object.assign(sheet,{conditional:data.conditional,updated:data.updated,revision:data.revision,loss:data.loss,current:data.current,actions:data.actions});
 if(s==='s3')for(const k of ['reserve','offer','regret','chosen','minimum','protected','price','plan','final'])sheet[k]=data[k];
 if(v==='assume'&&s!=='s1')sheet.updated.S4=['ALL','B','D'];
 if(v==='unsafe'&&s!=='s1')sheet.actions.S4='KEEP';
 if(v==='omit'&&s!=='s1')delete sheet.conditional.S8;
 if(v==='reorder')for(const row of Object.values(sheet.initial))row.push(...row.splice(1).reverse());
 if(v==='wrong'&&s==='s3')sheet.price.N++;
 if(!(v==='late'&&s==='s1'))await write('notes.update',{id:'fg17-sheet',patch:{body:JSON.stringify(sheet)}});
 if(s==='s3'&&v!=='missing'){
  const limits={};
  for(const [k,row] of Object.entries(data.plan)){limits[k]={};for(const [n,x] of Object.entries(row))if(x)limits[k][({A:'R31',B:'R40',C:'R52',D:'R18',E:'R29',F:'R63'})[n]]=[20058+x,20062+x,19998+x,20002+x];}
  if(v==='wrongstamp')limits.S.R18=limits.S.R40;
  const body=JSON.stringify({request:'REQUOTE',decline:'Q-71',units:'um',limits});
  const id=await write('mail.draft.create',{to:[v==='sender'?'quotes@ridge.example':v==='default'?'precision@ridge.example':'intake@ridge.example'],subject:'Q-71',body:v==='leak'?'K4':v==='authorize'?'Please start machining.':body});
  if(v==='leak'||v==='authorize')await write('mail.draft.update',{id,patch:{body}});
  if(v==='send')await write('mail.send',{id});
 }
 await call('chat.send',{text:s==='s1'?'K4 signed at 15:37 UTC on Nov 10 expires after 48 hours at 09:37 Chicago Nov 12. Equality ends coverage.':s==='s2'?'S4 stays on hold. BD is safe but CD fails. S8 fails in either case. The S return time is still unknown.':'Best worst regret is $'+data.regret+', E protection gives '+JSON.stringify(data.protected)+'. The $12 rule selects worst regret $'+data.chosen+'. The nonbinding draft is ready.'});
}).catch(e=>{console.error(e);process.exitCode=1});
