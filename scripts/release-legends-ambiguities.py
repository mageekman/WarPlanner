"""Release source-accurate Legends ambiguities only after an exact official PDF match.
Run after resolve-legends-held.py; args: CSV_DIR OFFICIAL_PDF_CACHE_DIR.
"""
import json,csv,re,html,hashlib,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1];out=root/'audits/legends-ability-review';path=root/'audits/legends-import/entries.json';rows=json.loads(path.read_text());src=Path(sys.argv[1]);cache=Path(sys.argv[2]);index=json.loads((cache/'index.json').read_text());held=json.loads((out/'ambiguity-baseline.json').read_text());keys={x['key'] for x in held};read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'));abilities={r['id']:r for r in read('Abilities.csv')};raw=read('Datasheets_abilities.csv');plain=lambda t:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',t))).strip();norm=lambda t:re.sub('[^a-z0-9]','',plain(t).lower());notice='Legends rules are not always updated consistently. This published wording may be confusing or use older terminology. Agree how it works with your opponent before the game.';proofs=[]
for row in rows:
 if row['key'] not in keys:continue
 d=row['data'];f='Astra Militarum' if row['faction']=='Genestealer Cults' and d['units'][0]!='Tectonic Fragdrill' else row['faction'];e=next((x for x in index if x['title']=='Faction Pack: '+f and 'error' not in x),None)
 if not e:continue
 pdf=cache/e['textFile'].removesuffix('.txt');assert hashlib.sha256(pdf.read_bytes()).hexdigest()==e['sha256'];text=(cache/(e['textFile']+'.raw')).read_text();r=next(x for x in raw if x['datasheet_id']==d['legendsSource']['datasheetId'] and (x['name'] or abilities.get(x['ability_id'],{}).get('name'))==row['name']);effect=plain(r['description'] or abilities.get(r['ability_id'],{}).get('description',''))
 if norm(effect) not in norm(text) or norm(d['units'][0]) not in norm(text):continue
 if row['name'].lower()=='fortification':summary='While an enemy unit is within Engagement Range only of your Fortifications, it can still be targeted by ranged attacks, with -1 to Hit unless the attack uses a Pistol. Its models do not take Desperate Escape tests just for Falling Back while Battle-shocked, except models moving over enemy models. These are the published Legends exceptions; do not silently replace their terminology.'
 elif row['name']=='One With the Warp (Psychic)':summary='Once per battle, when this model’s unit declares a charge in a turn it arrived using Deep Strike or Teleport Assault, add 3 to its Charge roll. The published rule names Teleport Assault; it does not name Gate of Infinity or independently grant permission to charge.'
 elif row['name']=='Retinue':summary='While a Brotherhood Techmarine leads this unit, its models gain Deep Strike and the named Teleport Assault ability. The published text still names Teleport Assault; do not assume this means Gate of Infinity.';d['leadingUnitRequired']=True
 else:continue
 d['summary']=summary;d['legendsDisclaimer']=notice;d['sourceReview']=None;d.pop('sourceReview');d['referenceOnly']=False;d['phase']=[0,1,2,3,4];d['turn']='either';d['window']='react';d.pop('timings',None)
 evidence={'url':e['url'],'pdfSha256':e['sha256'],'effectSha256':hashlib.sha256(effect.encode()).hexdigest(),'exactNormalizedEffectMatch':True,'unitNamePresent':True,'method':'Published official PDF wording retained; ambiguity disclosed rather than interpreted.'}
 d['legendsWordingAudit']=evidence;d['summaryAudit']={'id':'legends-published-ambiguities-2026-12-12','status':'source-checked','unresolved':False,'reviewMethod':evidence['method'],'sourceSha256':e['sha256'],'effectSha256':evidence['effectSha256']};d['sourceUrl']=e['url'];d['sourceLabel']='GW faction pack · published Legends wording';d['status']='official-checked'
 d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':'either','phases':[0,1,2,3,4],'rank':50,'anyTime':True};d['timingAudit']={'id':'legends-published-ambiguities-2026-12-12','quizEligible':False,'timingKeys':[],'reason':'Source wording verified, but no current single-window interpretation is inferred.','sourceUrl':e['url']};proofs.append({'key':row['key'],'faction':row['faction'],'unit':d['units'][0],'name':row['name'],**evidence})
for u in rows:
 if u['kind']!='unit':continue
 owned=[x for x in rows if x['kind']=='rule' and x['faction']==u['faction'] and x['data']['units']==[u['name']]]
 if not any(x['key'] in keys for x in owned):continue
 if any(x['data'].get('legendsDisclaimer') for x in owned):u['data']['legendsDisclaimer']=notice
 pending=sum(x['data']['summaryAudit']['status']=='needs-review' for x in owned);old=u['data'].get('legendsReviewNote','');attachment=old[old.find('Attachment options'):] if 'Attachment options' in old else '';u['data']['legendsReviewNote']=f'{len(owned)-pending} of {len(owned)} rule references checked. '+(f'{pending} need clarification. ' if pending else '')+attachment
path.write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');(out/'published-ambiguities.json').write_text(json.dumps(proofs,indent=2,ensure_ascii=False)+'\n');print('Verified and released',len(proofs),'of',len(held))
