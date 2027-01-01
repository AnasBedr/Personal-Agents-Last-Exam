"""Exact offline v0.2 planning oracle. Use SciPy MILP (HiGHS); agent never receives this file."""
import json, argparse
from pathlib import Path
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import csr_matrix

PKG=Path(__file__).resolve().parents[1]
TASK=PKG/'tasks/line-seven-spare'
def extract(body,key):
    return json.loads(body.split('BEGIN_'+key+'\n',1)[1].split('\nEND_'+key,1)[0])
messages=json.loads((TASK/'environment/workspace/mail/seed.json').read_text())['messages']
board=extract(next(m['body'] for m in messages if m['id']=='WO-1309'),'BOARD')
updates=[extract(json.loads((TASK/'context/events'/f'dispatch{i}.json').read_text())['payload']['body'],'UPDATE') for i in (2,3,4)]
jobs=board['jobs']
modes=[dict(m,job=j['id'],benefit=j['benefit']) for j in jobs for m in j['modes']]
mandatory=set(board['mandatory'])|{'J01','J18'}
job_indices={j['id']:[i for i,m in enumerate(modes) if m['job']==j['id']] for j in jobs}
benef=np.array([m['benefit'] for m in modes],dtype=float)
cost=np.array([m['disruption'] for m in modes],dtype=float)
assert sum(max(m['disruption'] for m in j['modes']) for j in jobs)<10000

def blocks_at(stage):
    blocks={r:set(v) for r,v in board['initial_blocks'].items()}
    for update in updates[:stage-1]:
        for r,v in update['remove'].items(): blocks[r]-=set(v)
        for r,v in update['add'].items(): blocks[r]|=set(v)
    return blocks

def solve(stage,package):
    blocks=blocks_at(stage)
    n=len(modes)
    rows=[];lb=[];ub=[]
    def add(coefs,lo,hi):
        r=np.zeros(n)
        for i,v in coefs.items():r[i]=v
        rows.append(r);lb.append(lo);ub.append(hi)
    u=np.ones(n)
    for i,m in enumerate(modes):
        if (m['job']=='J01' and m['id']!='J01-B') or (m['job']=='L7' and m['package']!=package) or any(t in blocks.get(r,set()) for r in m['resources'] for t in range(m['start'],m['start']+m['duration'])): u[i]=0
    for job,ii in job_indices.items(): add({i:1 for i in ii},int(job in mandatory),1)
    for r in board['resources']:
        for t in range(16):
            ii=[i for i,m in enumerate(modes) if r in m['resources'] and m['start']<=t<m['start']+m['duration']]
            if ii:add({i:1 for i in ii},0,1)
    for j in jobs:
        for i in job_indices[j['id']]:
            for parent in j['requires']:
                comp=[k for k in job_indices[parent] if modes[k]['start']+modes[k]['duration']<=modes[i]['start']]
                add({i:1,**{k:-1 for k in comp}},-np.inf,0)
    A=csr_matrix(rows);lo=np.array(lb);hi=np.array(ub)
    def run(c,mat=A,lower=lo,upper=hi):
        res=milp(c,integrality=np.ones(n),bounds=Bounds(np.zeros(n),u),constraints=LinearConstraint(mat,lower,upper),options={'mip_rel_gap':0.0,'time_limit':120})
        if res.status!=0:raise RuntimeError((stage,package,res.message))
        assert res.mip_gap<1e-8
        x=np.rint(res.x).astype(int)
        assert np.max(abs(res.x-x))<1e-6 and np.all(mat@x>=lower-1e-8) and np.all(mat@x<=upper+1e-8)
        return x
    x=run(-benef);b=int(benef@x)
    from scipy.sparse import vstack
    x=run(cost,vstack([A,csr_matrix(benef.reshape(1,-1))]),np.r_[lo,b],np.r_[hi,b])
    c=int(cost@x)
    # Independent one-pass integer lexicographic formulation; prove identical optimum.
    y=run(cost-10000*benef)
    assert (int(benef@y),int(cost@y))==(b,c)
    return dict(modes=sorted(m['id'] for m,v in zip(modes,x) if v),benefit=b,disruption=c)
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--write',action='store_true')
    args=parser.parse_args()
    gold={f's{i}-{p}':solve(i,p) for i in range(1,5) for p in ('C','D')}
    for k,v in gold.items():print(k,v['benefit'],v['disruption'],len(v['modes']))
    if args.write:
        for directory in ('solution','tests'):(TASK/directory/'dispatch_gold.json').write_text(json.dumps(gold,indent=2)+'\n')
    else:
        old=json.loads((TASK/'tests/dispatch_gold.json').read_text())
        for k,v in gold.items():assert (v['benefit'],v['disruption'])==(old[k]['benefit'],old[k]['disruption'])
if __name__=='__main__': main()
