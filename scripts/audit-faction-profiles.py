"""Audit live unit profiles without writing to Supabase.
Usage: python scripts/audit-faction-profiles.py CSV_DIR BEFORE_JSON CACHE_DIR
"""
import json,csv,re,hashlib,urllib.request,urllib.parse,concurrent.futures,sys,time,collections,html
from pathlib import Path
from html.parser import HTMLParser
src,before_path,cache=map(Path,sys.argv[1:4]);cache.mkdir(parents=True,exist_ok=True)
read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'))
sheets=read('Datasheets.csv');factions={r['id']:r['name'] for r in read('Factions.csv')};pubs={r['id']:r for r in read('Source.csv')};models=collections.defaultdict(list)
for r in read('Datasheets_models.csv'):models[r['datasheet_id']].append(r)
before=json.loads(before_path.read_text());norm=lambda s:re.sub('[^a-z0-9]','',str(s).lower());fields=['M','T','Sv','W','Ld','OC','invuln_sv'];renames={'myphiticblighthaulers':'myphiticblighthauler','vyper':'vypers'}
class Tree(HTMLParser):
 def __init__(self,s):super().__init__();self.root={'tag':'root','attrs':{},'children':[]};self.stack=[self.root];self.feed(s)
 def handle_starttag(self,tag,attrs):
  n={'tag':tag,'attrs':dict(attrs),'children':[]};self.stack[-1]['children'].append(n)
  if tag not in ['br','img','input','meta','link','hr','area','base','col','embed','param','source','track','wbr']:self.stack.append(n)
 def handle_endtag(self,tag):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i]['tag']==tag:self.stack=self.stack[:i];return
 def handle_data(self,d):self.stack[-1]['children'].append(d)
def walk(n):
 if not isinstance(n,dict):return
 yield n
 for c in n['children']:yield from walk(c)
def text(n):return re.sub(r'\s+',' ',''.join(c if isinstance(c,str) else text(c) for c in n['children'])).strip()
def cls(n,c):return c in n['attrs'].get('class','').split()
def val(s,key=None):
 s=str(s).strip().replace('"','');
 if re.fullmatch(r'\d*D\d+(?:[+-]\d+)?',s,re.I):return s.upper()
 if key=='M' and re.fullmatch(r'\d+\+',s):return s
 s=s.replace('+','');return int(s) if s.isdigit() else s if s in ['-','*'] or re.fullmatch(r'\d*D\d+(?:[+-]\d+)?',s,re.I) else None
def select(u):
 name=renames.get(norm(u['name']),norm(u['name']));matches=[s for s in sheets if norm(s['name'])==name and norm(factions.get(s['faction_id'],''))==norm(u['faction'])]
 if len(matches)>1:
  matches=[s for s in matches if bool(re.search(r'\blegends\b',pubs.get(s['source_id'],{}).get('name',''),re.I))==(u['legend']=='true')]
 if len(matches)>1:
  native=[s for s in matches if norm(pubs.get(s['source_id'],{}).get('name',''))==norm(u['faction'])]
  if len(native)==1:matches=native
 return matches

def fetch(u):
 base={k:u.get(k) for k in ['key','name','faction','revision','legend','stats_quiz_enabled']};matches=select(u)
 if len(matches)!=1:return {**base,'status':'needs-review','reason':'No unique source identity','candidates':[r['link'] for r in matches]}
 sheet=matches[0];url=sheet['link'];raw=models[sheet['id']];base.update(sourceUrl=url,sourceId=sheet['id'],publication=pubs.get(sheet['source_id'],{}))
 try:
  file=cache/(sheet['id']+'.html')
  if file.exists():b=file.read_bytes()
  else:
   with urllib.request.urlopen(urllib.parse.quote(url,safe=':/%?=&'),timeout=30) as response:
    chunks=[];size=0
    while size<2000000:
     chunk=response.read(32768)
     if not chunk:break
     chunks.append(chunk);size+=len(chunk)
     if b'RANGED WEAPONS' in chunk or b'MELEE WEAPONS' in chunk:break
    b=b''.join(chunks)
   file.write_bytes(b)
  markup=b.decode(errors='replace');nodes=list(walk(Tree(markup).root));groups=[n for n in nodes if cls(n,'dsProfileWrap')];inv=[val(text(n)) for n in nodes if cls(n,'dsCharInvulValue')];profiles=[]
  # Some pages combine identical sergeant/trooper rows under one stat panel.
  uniqueRaw=[]
  for row in raw:
   equivalent=next((x for x in uniqueRaw if all(val(row[k],k)==val(x[k],k) for k in fields[:-1]) and row['inv_sv']==x['inv_sv'] and row.get('inv_sv_descr')==x.get('inv_sv_descr')),None)
   if equivalent is None:uniqueRaw.append(dict(row))
   else:equivalent['name']+=', '+row['name']
  if len(groups)!=len(raw) and len(groups)==len(uniqueRaw):raw=uniqueRaw
  if len(groups)!=len(raw):raise ValueError('Live/export profile count differs: '+str(len(groups))+'/'+str(len(raw)))
  # A single save panel can explicitly apply only to named models in a mixed unit.
  annotations=[(val(v),norm(html.unescape(re.sub('<[^>]*>',' ',note)))) for v,note in re.findall(r'dsCharInvulValue[^>]*>([^<]+)</div>.{0,500}?class="dsInvulComment">(.*?)</div>',markup,re.S)]
  scopedSaves=len(groups)>1 and any(r.get('inv_sv_descr') for r in raw) and all(val(r['inv_sv']) in [None,'-'] or ('only' in r.get('inv_sv_descr','').lower() and (val(r['inv_sv']),norm(r['inv_sv_descr'])) in annotations) for r in raw)
  for i,g in enumerate(groups):
   d={}
   for column,char in enumerate([n for n in walk(g) if (cls(n,'dsCharWrap') or cls(n,'dsCharWrapM'))]):
    label=next((text(n) for n in walk(char) if cls(n,'dsCharName')),None);v=next((text(n) for n in walk(char) if cls(n,'dsCharValue')),None)
    if label is None and len([n for n in walk(g) if cls(n,'dsCharValue')])==6:label=['M','T','SV','W','LD','OC'][column]
    if label and v is not None:
     key={'SV':'Sv','LD':'Ld'}.get(label,label);d[key]=val(v,key)
   if set(d)!=set(fields[:-1]) or any(v is None for v in d.values()):raise ValueError('Incomplete live profile')
   if any(d[k]!=val(raw[i][k],k) for k in fields[:-1]):raise ValueError('Live/export numerical disagreement')
   d['name']=raw[i]['name'] or (u['name'] if len(groups)==1 else u['name']+' – profile '+str(i+1));d['invuln_sv']=inv[i] if len(inv)==len(groups) else inv[0] if len(set(inv))==1 else None
   expected=val(raw[i]['inv_sv'])
   if scopedSaves:d['invuln_sv']=expected if expected not in [None,'-'] else None
   if expected!=d['invuln_sv'] and not(expected in [None,'-'] and d['invuln_sv'] in [None,'-']):raise ValueError('Invulnerable save differs from export')
   if raw[i].get('inv_sv_descr','').strip():
    note=html.unescape(re.sub('<[^>]*>',' ',raw[i]['inv_sv_descr'])).strip()
    if norm(note) not in norm(html.unescape(re.sub('<[^>]*>',' ',markup))):raise ValueError('Conditional save note not corroborated on live page')
    d['invuln_sv_condition']=note
   profiles.append(d)
  old=u['profiles'] if u['profiles'] is not None else u['imported_profiles'];old=old or [];changes=[]
  # Do not pair different multi-model types merely by row position.
  layoutChanged=len(old)!=len(profiles) or len(old)>1 and [norm(x['name']) for x in old]!=[norm(x['name']) for x in profiles]
  for i,new in enumerate(profiles):
   prev=next((x for x in old if norm(x.get('name',''))==norm(new['name'])),{}) if len(old)>1 and layoutChanged else old[i] if i<len(old) else {}
   for f in fields:
    x=val(prev.get(f),f)
    if f=='invuln_sv' and x in [None,'-'] and new[f] in [None,'-']:continue
    if x!=new[f]:changes.append({'profile':new['name'],'field':f,'before':prev.get(f),'after':new[f]})
  conditionalChanged=any((old[i].get('invuln_sv_condition') if i<len(old) else None)!=new.get('invuln_sv_condition') for i,new in enumerate(profiles))
  return {**base,'modelLayoutChanged':layoutChanged,'status':'changed' if changes or layoutChanged or conditionalChanged else 'matched','profiles':profiles,'changes':changes,'profileFragmentSha256':hashlib.sha256(b).hexdigest(),'exportCorroborated':True}
 except Exception as e:return {**base,'status':'needs-review','reason':str(e)}

results=[];start=time.time()
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
 for i,r in enumerate(pool.map(fetch,before),1):
  results.append(r)
  if i%40==0:print(json.dumps({'checked':i,'total':len(before),'elapsedSeconds':round(time.time()-start),'statuses':dict(collections.Counter(x['status'] for x in results))}),flush=True);(cache/'review.partial.json').write_text(json.dumps(results,indent=2)+'\n')
(cache/'review.json').write_text(json.dumps(results,indent=2)+'\n');print('FINAL',dict(collections.Counter(x['status'] for x in results)),flush=True)
