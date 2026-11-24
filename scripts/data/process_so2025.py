"""Usage: python3 process_so2025.py survey_results_public.csv src/data/generated/so2025-india.json"""
import sys
import pandas as pd, numpy as np, json
cols=['Country','MainBranch','Employment','EdLevel','DevType','WorkExp','Currency','CompTotal','ConvertedCompYearly','LanguageHaveWorkedWith','LanguageWantToWorkWith','WebframeHaveWorkedWith','DatabaseHaveWorkedWith','PlatformHaveWorkedWith']
d=pd.read_csv(sys.argv[1],usecols=cols,low_memory=False)
pro=d[(d.MainBranch=='I am a developer by profession')&(d.Employment=='Employed')]
ind=pro[pro.Country=='India']; glob=pro[pro.Country!='India']
def band(w):
    if pd.isna(w): return None
    w=float(w)
    return '0-2' if w<=2 else '3-7' if w<=7 else '8-14' if w<=14 else '15+'
for x in (ind,glob): pass
ind=ind.assign(band=ind.WorkExp.map(band)); glob=glob.assign(band=glob.WorkExp.map(band))
out={'n_india_pro_employed':int(len(ind)),'n_global_pro_employed_excl_india':int(len(glob))}
# salary: USD, trim to plausible range 1k..1M
def clean(s): s=s.dropna(); return s[(s>=1000)&(s<=1_000_000)]
roles=ind.DevType.value_counts()
rows=[]
for r in roles.index:
  for b in ['0-2','3-7','8-14']:
    a=clean(ind[(ind.DevType==r)&(ind.band==b)].ConvertedCompYearly)
    g=clean(glob[(glob.DevType==r)&(glob.band==b)].ConvertedCompYearly)
    if len(a)>=20 and len(g)>=50:
      rows.append(dict(role=r,band=b,india_median_usd=int(a.median()),global_median_usd=int(g.median()),n_india=int(len(a)),n_global=int(len(g))))
out['dumbbell']=rows
# INR distribution by band (CompTotal where currency INR, annual)
inr=ind[ind.Currency.str.startswith('INR',na=False)]
box=[]
for b in ['0-2','3-7','8-14','15+']:
  s=inr[inr.band==b].CompTotal.dropna(); s=s[(s>=50_000)&(s<=50_000_000)]
  if len(s)>=25:
    q=np.percentile(s,[5,25,50,75,95]); box.append(dict(band=b,n=int(len(s)),p5=int(q[0]),q1=int(q[1]),median=int(q[2]),q3=int(q[3]),p95=int(q[4])))
out['box_inr']=box
def share(df,col,top=15):
  n=df[col].notna().sum(); c=df[col].dropna().str.split(';').explode().value_counts()
  return n,[dict(name=k,count=int(v),pct=round(100*v/n,1)) for k,v in c.head(top).items()]
out['skills']={}
for col in ['LanguageHaveWorkedWith','WebframeHaveWorkedWith','DatabaseHaveWorkedWith','PlatformHaveWorkedWith','LanguageWantToWorkWith']:
  n,l=share(ind,col); out['skills'][col]=dict(n_answered=int(n),items=l)
# role->language links
topr=[r for r in roles.index[:6]]
toplang=[x['name'] for x in out['skills']['LanguageHaveWorkedWith']['items'][:8]]
links=[]
for r in topr:
  s=ind[ind.DevType==r].LanguageHaveWorkedWith.dropna()
  n=len(s); c=s.str.split(';').explode().value_counts()
  for l in toplang:
    if l in c: links.append(dict(role=r,skill=l,count=int(c[l]),pct_of_role=round(100*c[l]/n,1),n_role=int(n)))
out['role_skill_links']=links
out['roles']=[dict(role=k,n=int(v)) for k,v in roles.head(12).items()]
# role profiles: education and top tools
prof={}
for r in roles.index[:8]:
  s=ind[ind.DevType==r]
  ed=s.EdLevel.value_counts(normalize=True).head(3)
  prof[r]=dict(n=int(len(s)),education=[dict(level=k,pct=round(100*v,1)) for k,v in ed.items()])
  for col in ['LanguageHaveWorkedWith','WebframeHaveWorkedWith','DatabaseHaveWorkedWith','PlatformHaveWorkedWith']:
    n,l=share(s,col,6); prof[r][col]=dict(n_answered=int(n),items=l)
  sal=[]
  for b in ['0-2','3-7','8-14','15+']:
    x=s[(s.band==b)&s.Currency.str.startswith('INR',na=False)].CompTotal.dropna(); x=x[(x>=50_000)&(x<=50_000_000)]
    sal.append(dict(band=b,n=int(len(x)),median_inr=int(x.median()) if len(x)>=15 else None))
  prof[r]['salary_by_band_inr']=sal
out['role_profiles']=prof
json.dump(out,open(sys.argv[2],'w'),indent=1)
print(json.dumps({k:out[k] for k in ['n_india_pro_employed','dumbbell','box_inr','roles']},indent=0)[:3500])
