"""Read-only source audit: CSV_DIR BEFORE_JSON HTML_CACHE_DIR. Does not apply changes."""
import json,csv,re,html,hashlib,urllib.request,concurrent.futures,sys
from pathlib import Path
from html.parser import HTMLParser
p=Path(sys.argv[3]);p.mkdir(exist_ok=True);root=Path(__file__).resolve().parents[1];before=json.load(open(sys.argv[2]));sheets=list(csv.DictReader((Path(sys.argv[1])/'Datasheets.csv').open(encoding='utf-8-sig'),delimiter='|'));models=list(csv.DictReader((Path(sys.argv[1])/'Datasheets_models.csv').open(encoding='utf-8-sig'),delimiter='|'));norm=lambda s:re.sub('[^a-z0-9]','',s.lower())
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
def val(s):
 s=s.strip().replace('"','').replace('+','');return int(s) if s.isdigit() else s if s in ['-','*'] else None
def fetch(u):
 m=[s for s in sheets if s['faction_id']=='AC' and norm(s['name'])==norm(u['name'])]
 if not u['enabled']:return {'key':u['key'],'name':u['name'],'status':'excluded-disabled'}
 if len(m)!=1:return {'key':u['key'],'name':u['name'],'error':'No unique source datasheet'}
 sheet=m[0];url=sheet['link']
 try:
  b=urllib.request.urlopen(url,timeout=30).read();(p/(sheet['id']+'.html')).write_bytes(b);tree=Tree(b.decode());nodes=list(walk(tree.root));groups=[n for n in nodes if cls(n,'dsProfileWrap')];profiles=[];inv=[n for n in nodes if cls(n,'dsCharInvulValue')];invs=[val(text(n)) for n in inv]
  for i,g in enumerate(groups):
   d={};chars=[n for n in walk(g) if cls(n,'dsCharWrap')]
   for char in chars:
    label=next((text(n) for n in walk(char) if cls(n,'dsCharName')),None);v=next((text(n) for n in walk(char) if cls(n,'dsCharValue')),None)
    if label and v is not None:d[{'SV':'Sv','LD':'Ld'}.get(label,label)]=val(v)
   if set(d)!=set(['M','T','Sv','W','Ld','OC']):raise Exception('Incomplete stat block '+str(d))
   d['invuln_sv']=invs[i] if len(invs)==len(groups) else invs[0] if len(set(invs))==1 else None
   old=[r for r in models if r['datasheet_id']==sheet['id']];d['name']=old[i]['name'] if len(old)==len(groups) else u['name'] if len(groups)==1 else ''
   if not d['name']:raise Exception('Unidentified model profile')
   profiles.append(d)
  if not profiles:raise Exception('No profiles parsed')
  old=u['profiles'] if u['profiles'] is not None else u['imported_profiles'];fields=['M','T','Sv','W','Ld','OC','invuln_sv'];changes=[]
  for i,new in enumerate(profiles):
   prev=old[i] if old and i<len(old) else {}
   for f in fields:
    if not(f=='invuln_sv' and prev.get(f) in [None,'-'] and new.get(f) in [None,'-']) and prev.get(f)!=new.get(f):changes.append({'profile':new['name'],'field':f,'before':prev.get(f),'after':new.get(f)})
  return {'key':u['key'],'name':u['name'],'revision':u['revision'],'legend':u['legend']=='true','sourceUrl':url,'sourceSha256':hashlib.sha256(b).hexdigest(),'profiles':profiles,'changes':changes,'status':'changed' if changes or len(old or[])!=len(profiles) else 'matched'}
 except Exception as e:return {'key':u['key'],'name':u['name'],'error':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:results=list(pool.map(fetch,before))
(p/'review.json').write_text(json.dumps(results,indent=2)+'\n')
for r in results:print(r['name'],r.get('status',r.get('error')),r.get('changes',''))
