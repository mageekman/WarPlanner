"""Second-pass resolutions. Run after faction reviews, before finalizing SQL.
Usage: python scripts/resolve-legends-held.py SOURCE_CSV_DIR PAGE_CACHE_DIR
"""
import json,csv,re,html,hashlib,sys,collections
from pathlib import Path
from legends_review_helpers import core,factionNotes
root=Path(__file__).resolve().parents[1];out=root/'audits/legends-ability-review';path=root/'audits/legends-import/entries.json';rows=json.loads(path.read_text());csvdir=Path(sys.argv[1]);cache=Path(sys.argv[2]);idx={x['url']:x for x in json.loads((cache/'index.json').read_text())};previous=json.loads((out/'held-baseline.json').read_text());keys={x['key'] for x in previous}
read=lambda f:list(csv.DictReader((csvdir/f).open(encoding='utf-8-sig'),delimiter='|'));abilities={x['id']:x for x in read('Abilities.csv')};raw=read('Datasheets_abilities.csv');plain=lambda t:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',t))).strip();norm=lambda t:re.sub('[^a-z0-9]','',plain(t).replace('$FAQ$','').lower())
def page(url):
 x=idx[url];b=(cache/x['file']).read_bytes();assert hashlib.sha256(b).hexdigest()==x['sha256'];return plain(b.decode()),x
coreurl='https://wahapedia.ru/wh40k11ed/the-rules/core-rules/';coretext,coreproof=page(coreurl);assert 'it is only active for the phase in which it was given' in coretext
variants={(v['name'],v['effectSha256']):v['summary'] for v in json.loads((out/'imperium-variants.json').read_text())};officialEvidence=json.loads((out/'core-december-evidence.json').read_text());official=officialEvidence['source'];walker=officialEvidence['walker'];results=[];allphases=[0,1,2,3,4]
for row in rows:
 if row['key'] not in keys:continue
 d=row['data'];name=row['name'];r=next(r for r in raw if r['datasheet_id']==d['legendsSource']['datasheetId'] and (r['name'] or abilities.get(r['ability_id'],{}).get('name'))==name);r={**r,'resolvedName':name};effect=plain(r['description'] or abilities.get(r['ability_id'],{}).get('description',''));digest=hashlib.sha256(effect.encode()).hexdigest();text,proof=page(d['sourceUrl']);matched=norm(effect) in norm(text);summary=None;reference=False;phase=allphases;turn='either';window='react';extra=[];reason=None
 if row['faction']=='Adepta Sororitas' and name.upper()!='FORTIFICATION':
  if r['type']=='Faction':
   sharedurl='https://wahapedia.ru/wh40k11ed/factions/adepta-sororitas/';shared,pr=page(sharedurl);assert 'At the start of each turn' in shared and 'Each time an ADEPTA SORORITAS unit' in shared;summary='For an ADEPTA SORORITAS army, gain a Miracle die at each turn’s start and when a friendly ADEPTA SORORITAS unit is destroyed. Each eligible unit may normally perform one Act of Faith per phase, substituting one Miracle die for one permitted roll and spending it. Use the shared army reference for permitted rolls and exceptions.';reference=True;extra.append(pr)
  else:
   assert matched,(row['key'],'source changed');summary=core(r) if r['type']=='Core' else variants.get((name,digest));assert summary,(name,digest)
   reference=name in ['Infiltrators','ATTACHED UNIT','One Shot','Consecrated Ground']
   if name=='Firing Deck':phase,turn,window=[2],'you','select'
   if name=='Emergency Combat Embarkation':phase,turn,window=[3],'opponent','select'
   if name=='Instrument of the Emperor’s Wrath':phase,turn,window=[4],'either','start'
  d['sourceEditionNote']='Publication edition is unspecified in the export; effect checked on the current 11th-edition datasheet. No edition value inferred.'
 elif name=='Voice of Command':
  sharedurl='https://wahapedia.ru/wh40k11ed/factions/astra-militarum/';shared,pr=page(sharedurl);assert 'that Order ceases to affect that unit' in shared;summary=factionNotes[name]+' An Order also ends if its unit becomes Battle-shocked.';reference=True;extra.append(pr)
 elif name.startswith('Disintegration Beams'):
  assert matched;summary='Once per battle for this unit, activate this in your Shooting phase to give its ranged attacks DEVASTATING WOUNDS until that phase ends. The expiry follows core rule 01.02.02.';phase,turn,window=[2],'you','act';extra.append(coreproof)
 elif name.startswith('Unparalleled Luck'):
  assert matched;summary='Once per battle across your army, at the start of any phase, give this model a 2+ invulnerable save until that phase ends. This protects the model, not every model in its attached unit; the expiry follows core rule 01.02.02.';window='start';extra.append(coreproof)
 elif name in ['Fire Support','Fire Supprt']:
  assert matched;summary='In your Shooting phase, after this transport shoots, choose an enemy unit hit by its attacks. Until that phase ends, friendly ADEPTUS ASTARTES units that disembarked from this transport this turn may re-roll Wound rolls against that enemy. Core rule 01.02.02 supplies the phase expiry.';phase,turn,window=[2],'you','after';extra.append(coreproof)
 elif name=='Armoured Spearhead':
  assert matched and 're-roll one' in effect;summary='For this unit’s ranged attacks, re-roll one roll: choose a Hit roll, a Wound roll or a Damage roll. This is one choice, not one re-roll of each type.'
 elif name=='Super-heavy Walker':
  summary=walker['summary'];d['sourceUpdate']=walker['sourceUpdate'] if 'sourceUpdate' in walker else official;d['sourceLabel']='GW Core v1.7 correction · user-supplied December changelog';extra.append({'url':official['url'],'sha256':official['transcriptHash'],'provenance':official['provenance']});phase,turn,window=[1],'you','act';d['sourceRuleId']='super-heavy-walker'
 elif name.lower()=='fortification' and ('[CLOSE-QUARTERS]' in effect):
  assert matched;summary='Enemy units engaged only with FORTIFICATION units can be targeted by ranged attacks. Those attacks have -1 to hit unless they have CLOSE-QUARTERS. If that enemy unit falls back while not Battle-shocked, its hazard rolls are automatically passed. This does not grant the enemy permission to shoot or charge.';phase,turn,window=allphases,'either','react'
 if summary:
  if reference:phase,turn,window=[],'either','prebattle'
  d['summary']=summary;d['referenceOnly']=reference;d['phase']=phase;d['turn']=turn;d['window']=window;d.pop('sourceReview',None);d.pop('timings',None)
  status='reference-checked' if reference else 'source-checked';d['summaryAudit']={'id':'legends-held-followup-2026-12-12','status':status,'unresolved':False,'reviewMethod':'Second-pass source comparison with explicit shared-rule precedence and core duration clarification.','effectSha256':digest,'sourceSha256':proof['sha256']}
  d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':turn,'phases':phase,'rank':50,'anyTime':len(phase)==5 and window in ['react','select','after']}
  d['timingAudit']={'id':'legends-held-followup-2026-12-12','quizEligible':len(phase)==1 and not reference and name!='Super-heavy Walker','timingKeys':[json.dumps([phase,turn,window],separators=(',',':'))],'sourceUrl':d['sourceUrl']}
  if r['type']=='Core':d['sourceRuleId']=re.sub('[^a-z0-9]+','-',name.lower()).strip('-')
 else:status='needs-review';reason=d['sourceReview']
 results.append({'key':row['key'],'faction':row['faction'],'unit':d['units'][0],'name':name,'status':status,'reason':reason,'exportMatchesCurrentPage':matched,'sourceUrl':d['sourceUrl'],'pageSha256':proof['sha256'],'additionalSources':extra})
for u in rows:
 if u['kind']!='unit':continue
 owned=[x for x in rows if x['kind']=='rule' and x['faction']==u['faction'] and x['data']['units']==[u['name']]];pending=sum(x['data']['summaryAudit']['status']=='needs-review' for x in owned)
 if not any(x['key'] in keys for x in owned):continue
 old=u['data'].get('legendsReviewNote','');attachment=old[old.find('Attachment options'):] if 'Attachment options' in old else ''
 u['data']['legendsReviewNote']=f'{len(owned)-pending} of {len(owned)} rule references checked. '+(f'{pending} need clarification. ' if pending else '')+attachment
 if u['faction']=='Adepta Sororitas':
  u['data']['sourceReview']='Publication edition unspecified; effect-level checks use current 11th-edition pages.'
  for x in owned:
   if x['name']=='Fights First' and not x['data'].get('sourceReview') and not any(a['id']=='fights-first' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'fights-first'})
path.write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');(out/'held-followup.json').write_text(json.dumps(results,indent=2,ensure_ascii=False)+'\n');print(dict(collections.Counter(x['status'] for x in results)))
