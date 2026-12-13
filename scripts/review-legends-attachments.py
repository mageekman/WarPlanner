"""Apply verified attachment sections without inventing absent bodyguard options.
Usage: python scripts/review-legends-attachments.py CACHE_DIR CATALOG_IDENTITIES_JSON
CACHE_DIR contains sources.json and per-unit .html pages from a source check.
"""
import json,re,html,hashlib,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1];cache=Path(sys.argv[1]);p=root/'audits/legends-import';rows=json.loads((p/'entries.json').read_text());identities=json.load(open(sys.argv[2]));sources=json.loads((cache/'sources.json').read_text());bykey={x['key']:x for x in rows};rules={x['data']['id']:x for x in rows if x['kind']=='rule'}
norm=lambda s:re.sub('[^a-z0-9]','',s.lower())
units=[{'key':x['key'],'id':x['data']['id'],'name':x['name'],'faction':x['faction']} for x in rows if x['kind']=='unit' and x['enabled']]+[x for x in identities if x['kind']=='unit']
review=[]
for source in sources:
 u=bykey[source['key']];data=u['data'];page=(cache/(data['id']+'.html')).read_bytes();assert hashlib.sha256(page).hexdigest()==source['pageSha256']
 s=page.decode();headers=list(re.finditer(r'<div class="dsHeader[^\"]*"[^>]*>.*?</div>',s,re.S));plain=lambda t:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',t))).strip();blocks=[]
 for h in headers:
  if plain(h[0]) in ['LEADER','SUPPORT']:
   end=re.search(r'<div class="(?:dsHeader|ds2colKWFlat)',s[h.end():]);blocks.append(s[h.end():h.end()+end.start()] if end else s[h.end():])
 targets=[]
 for block in blocks:
  # Only the first list contains bodyguards; later prose links name other leaders.
  listed=re.search(r'<ul\b[^>]*>(.*?)</ul>',block,re.S)
  if not listed:continue
  for url,text in re.findall(r'<a[^>]*href="([^\"]+)"[^>]*>(.*?)</a>',listed[1],re.S):
   name=plain(text)
   if '/factions/' not in url:continue
   matches=[x for x in units if norm(x['name'])==norm(name) and norm(x['faction'])==norm(u['faction'])]
   if not matches:matches=[x for x in units if norm(x['name'])==norm(name)]
   matches=list({x['id']:x for x in matches}.values());assert len(matches)==1,(u['name'],name,matches)
   target=matches[0];targets.append({'id':target['id'],'name':target['name'],'faction':target['faction'],'sourceUrl':'https://wahapedia.ru'+html.unescape(url),'availableInNativeFaction':norm(target['faction'])==norm(u['faction'])})
 targets=list({t['id']:t for t in targets}.values());data['bodyguardIds']=[t['id'] for t in targets]
 status='source-checked' if targets else 'needs-review'
 data['attachmentAudit']={'status':status,'sourceUrl':source['url'],'pageSha256':source['pageSha256'],'targets':targets,'method':'Explicit bodyguard list only; no inferred targets or faction access.','note':'Source has Leader but no attachment section; targets remain unset.' if not targets else 'Cross-faction targets require independent army eligibility; this does not unlock those units.' if any(not t['availableInNativeFaction'] for t in targets) else ''}
 if any(rules.get(a['id'],{}).get('name')=='Support' for a in data['abilities']) and not any(a['id']=='support' for a in data['abilities']):data['abilities'].append({'id':'support'})
 note='Attachment options checked.' if targets else 'Attachment options unavailable in source; need review.'
 data['legendsReviewNote']=re.sub(r'Attachment options (?:still need review|checked|unavailable in source; need review)\.',note,data.get('legendsReviewNote',''))
 review.append({'key':u['key'],'name':u['name'],'faction':u['faction'],**data['attachmentAudit']})
# Keep disabled GSC aliases aligned with the canonical Astra record; projections use canonical IDs.
for u in rows:
 if u['kind']=='unit' and u['data'].get('sharedUnitId'):
  canonical=next(x for x in rows if x['kind']=='unit' and x['data']['id']==u['data']['sharedUnitId'])
  u['data']['bodyguardIds']=canonical['data']['bodyguardIds'][:]
(p/'entries.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n');(p/'attachment-review.json').write_text(json.dumps(review,ensure_ascii=False,indent=2)+'\n')
print('Reviewed',len(review),'populated',sum(x['status']=='source-checked' for x in review),'held',sum(x['status']=='needs-review' for x in review),'links',sum(len(x['targets']) for x in review))
