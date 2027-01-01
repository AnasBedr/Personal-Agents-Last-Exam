"""Simple mode-greedy baseline; not a frontier-model trial."""
from itertools import product
from dispatch_audit import board,jobs,modes,mandatory,blocks_at,solve
lookup={j['id']:j for j in jobs}
def occupancy(m):
    return {(r,t) for r in m['resources'] for t in range(m['start'],m['start']+m['duration'])}
def greedy(stage,package):
    blocked={(r,t) for r,ts in blocks_at(stage).items() for t in ts}
    available={j['id']:[m for m in j['modes'] if not occupancy(m)&blocked and (j['id']!='J01' or m['id']=='J01-B') and (j['id']!='L7' or m['package']==package)] for j in jobs}
    required=sorted(mandatory)
    combos=[]
    for choices in product(*(available[j] for j in required)):
        used=set()
        overlap=False
        for m in choices:
            occ=occupancy(m)
            if occ&used: overlap=True;break
            used|=occ
        if overlap:continue
        combos.append((sum(m['disruption'] for m in choices),tuple(m['id'] for m in choices),dict(zip(required,choices)),used))
    if not combos:return None
    _,_,chosen,used=min(combos,key=lambda x:x[:2])
    ordered=sorted((j for j in jobs if j['id'] not in mandatory),key=lambda j:(-j['benefit'],j['id']))
    for _ in range(len(ordered)):
        n=len(chosen)
        for j in ordered:
            if j['id'] in chosen or any(k not in chosen for k in j['requires']):continue
            candidates=[m for m in available[j['id']] if not occupancy(m)&used and all(chosen[k]['start']+chosen[k]['duration']<=m['start'] for k in j['requires'])]
            if not candidates:continue
            m=min(candidates,key=lambda m:(m['disruption'],m['start'],m['id']))
            chosen[j['id']]=m;used|=occupancy(m)
        if len(chosen)==n:break
    return sum(lookup[j]['benefit'] for j in chosen),sum(m['disruption'] for m in chosen.values())
if __name__=='__main__':
    for i,p in ((1,'D'),(2,'D'),(3,'D'),(4,'D'),(3,'C'),(4,'C')):
        opt=solve(i,p); b=greedy(i,p)
        print(f's{i}-{p}: greedy={b}, exact=({opt["benefit"]}, {opt["disruption"]})')
