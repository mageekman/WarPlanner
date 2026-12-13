import json,hashlib,re,csv,collections,sys,html
from pathlib import Path
root=Path(__file__).resolve().parents[1];out=root/'audits/legends-ability-review';rows=json.loads((root/'audits/legends-import/entries.json').read_text());src=Path(sys.argv[1]);read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'));abilities={r['id']:r for r in read('Abilities.csv')};raw=[]
for r in read('Datasheets_abilities.csv'):
 a=abilities.get(r['ability_id'],{});r={**r,'resolvedName':r['name'] or a.get('name',''),'effect':re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',r['description'] or a.get('description','')))).strip()};raw.append(r)
variants=json.loads((out/'chaos-variants.json').read_text());summaries={str(v['index']):v['summary'] for v in variants};approved={(v['name'],v['effectSha256']):v['index'] for v in variants};evidence=json.loads((out/'chaos-sources.json').read_text());templates={(r['datasheet_id'],r['resolvedName']):approved.get((r['resolvedName'],hashlib.sha256(r['effect'].encode()).hexdigest())) for r in raw};lookup=collections.defaultdict(list)
for r in raw:lookup[(r['datasheet_id'],r['resolvedName'])].append(r)
proof=collections.defaultdict(list)
for e in evidence:proof[(e['datasheetId'],e['name'])].append(e)
blocked={36};blockReasons={};formation={6,10,18,23,32,53,55,57,60,62};allphases=[0,1,2,3,4]
timings={1:([4],'either','turn-end'),2:([4],'either','start'),8:([1],'you','end'),12:([4],'either','end'),16:([2],'you','act'),28:([0],'either','start'),30:([1],'you','end'),40:([0],'you','start'),51:([2],'opponent','start'),52:([0],'you','end')}
# Phase-scoped helper for shared source rules, separate from their copyright status.
from legends_review_helpers import core,factionNotes
factionNotes=dict(factionNotes)
factionNotes.update({
 'Nurgle’s Gift (Aura)':'For a DEATH GUARD army, enemies in Contagion Range become Afflicted: reduce their models’ Toughness by 1 and apply the Plague chosen at Declare Battle Formations. Use the current Contagion Range table; modifiers cannot raise it above 12 inches. Skullsquirm grants cover against the afflicted unit’s ranged attacks and gives it -1 to melee Hit rolls; Rattlejoint worsens its models’ Save by 1; Scabrous worsens Move, Leadership and OC by 1, with OC no lower than 1.',
 'The Shadow of Chaos':'For a LEGIONES DAEMONICA army, your deployment zone is always in your Shadow. At each phase’s start, controlling at least half the objectives in No Man’s Land or the enemy deployment zone adds that area for the phase. Friendly Daemons in the Shadow get +1 to Battle-shock rolls and on success heal one model D3 wounds, or return up to D3 non-Character Battleline models instead. Enemy units in the Shadow or within 6 inches of a listed greater Daemon suffer -1 to Battle-shock tests and D3 mortal wounds on failure; use the shared reference for the eligible greater-Daemon list.',
 'Blessings of Khorne':'For a WORLD EATERS army, roll eight dice at battle-round start and spend the required combinations for up to two different Blessings. Each Blessing can be activated once that round, applies to units with this ability until round end, and unused dice are discarded. Check the shared table for combinations and effects; Unbridled Bloodlust now grants +1 to Charge rolls.',
 'Cabal of Sorcerers':'For a THOUSAND SONS army, models with this ability may attempt Rituals at the start of your Shooting phase. Each model attempts at most one Ritual per turn and each Ritual is attempted at most once that turn. Roll 2D6, optionally use the published Channel the Warp option, then apply D3 mortal wounds to the unit if doubles or triples were rolled. If the model survives, compare the total with the Ritual’s Warp Charge. Use the separate current Ritual references for targets, effects and higher-result thresholds.'})
results=[]
for row in rows:
 if row['kind']!='rule' or row['faction'] not in ['Chaos Daemons','Chaos Knights','Death Guard','Thousand Sons','World Eaters']:continue
 d=row['data'];owner=next((u for u in rows if u['kind']=='unit' and u['faction']==row['faction'] and u['name']==d['units'][0]),None);unknownEdition=bool(owner and owner['data'].get('sourcePublication',{}).get('edition')=='0');key=(d['legendsSource']['datasheetId'],row['name']);rr=lookup[key];pr=proof[key];r=rr[0];g=templates.get(key);matched=bool(pr) and all(x.get('exportMatchesLivePage',False) for x in pr) and any(x.get('effectSha256')==hashlib.sha256(r['effect'].encode()).hexdigest() for x in pr);pending=None;reference=False
 if r['type'] not in ['Core','Faction'] and g is None:pending='Source effect changed or no approved teaching summary exists; recheck before use.'
 if str(d.get('sourcePublication',{}).get('edition', '11'))=='0':pending='The source publication has no edition set; confirm the current rules before using this effect.'
 if not matched:pending='Live datasheet does not reproduce the full exported shared-rule effect; check the current faction reference.'
 elif g in blocked:pending=blockReasons.get(g,summaries[str(g)].removeprefix('REVIEW: '))
 elif r['resolvedName']=='Super-heavy Walker':pending='Exported core Super-heavy Walker consequence differs from the December core update; resolve against the official update.'
 if r['type']=='Core':
  summary=core(r)
  if not summary and not pending:pending='Core rule needs a checked template.'
  category='core';phase,turn,window=(allphases,'either','react');reference=r['resolvedName'] in ['Leader','Support','Scouts','Infiltrators','Hover'];
  if reference:phase,turn,window=([],'either','prebattle')
  if r['resolvedName']=='Firing Deck':phase,turn,window=([2],'you','select')
  if r['resolvedName']=='Deep Strike':phase,turn,window=([1],'either','arrivals')
 elif r['type']=='Faction':
  summary=factionNotes.get(row['name']);category='army';phase,turn,window=([],'either','prebattle');reference=True
  if not summary and not pending:pending='Faction rule needs a checked shared reference.'
 else:
  summary=summaries[str(g)] if g is not None else None;category='ability';phase,turn,window=timings.get(g,(allphases,'either','react'));reference=r['type']=='Wargear profile' or g in formation
  if reference:phase,turn,window=([],'either','prebattle')
  if not summary and not pending:pending='Missing checked effect summary.'
 if summary and not summary.startswith('REVIEW:'):d['summary']=summary
 if unknownEdition:pending='The source publication has no edition set; confirm the current rules before using this effect.'
 status='needs-review' if pending else 'reference-checked' if reference else 'source-checked'
 d['rightsReview']={'status':'unresolved','note':'Editorial source comparison is separate from permission and legal clearance.'}
 d['summaryAudit']={'id':'legends-chaos-2026-12-12','status':status,'unresolved':bool(pending),'reviewMethod':'AI-assisted per-variant mechanical review; live-page comparison and independently phrased teaching notes.','sourceSha256':pr[0]['pageSha256'] if pr else None,'effectSha256':hashlib.sha256(r['effect'].encode()).hexdigest()}
 if pending:
  d['summary']='Reference check: '+pending+' Consult the linked source before applying this rule.'
  d['sourceReview']=pending;d['referenceOnly']=True;d['phase']=[];d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':'either','phases':[],'rank':50,'anyTime':False};d['timingAudit']={'id':'legends-chaos-2026-12-12','quizEligible':False,'timingKeys':[]}
 else:
  d.pop('sourceReview',None);d['category']=category;d['referenceOnly']=reference;d['phase']=phase;d['turn']=turn;d['window']=window;d['conditions']=['Check this rule’s stated bearer, weapon, range and duration; it does not grant these effects to unrelated units.'];d['triggerText']='Use at the event stated in the summary.';d['targetText']='Eligible models, weapons or units described in this summary.';d['leadingUnitRequired']=bool(re.match(r'^While (?:this (?:model|unit)|the bearer) is leading a unit',r['effect']))
  d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':turn,'phases':phase,'rank':50,'anyTime':len(phase)==5 and window in ['react','select','after'] and row['name']!='Deep Strike'}
  d['timingAudit']={'id':'legends-chaos-2026-12-12','quizEligible':len(phase)==1 and not reference and row['name']!='Deep Strike','timingKeys':[json.dumps([phase,turn,window],separators=(',',':'))],'sourceUrl':d['sourceUrl']}
  if category=='core':d['sourceRuleId']=re.sub('[^a-z0-9]+','-',row['name'].lower()).strip('-')
 results.append({'key':row['key'],'unit':d['units'][0],'faction':row['faction'],'ability':row['name'],'sourceType':r['type'],'parameter':r['parameter'],'status':status,'reason':pending,'sourceUrl':d['sourceUrl'],'permissionStatus':'unresolved','effectVariant':g})
for u in rows:
 if u['kind']=='unit' and u['faction'] in ['Chaos Daemons','Chaos Knights','Death Guard','Thousand Sons','World Eaters']:
  unitReviews=[x for x in results if x['unit']==u['name'] and x['faction']==u['faction']];pendingCount=sum(x['status']=='needs-review' for x in unitReviews)
  u['data']['legendsReviewNote']=str(len(unitReviews)-pendingCount)+' of '+str(len(unitReviews))+' rule references checked. '+(str(pendingCount)+' need clarification. ' if pendingCount else '')+'Attachment options still need review.'
  if u['data'].get('sourcePublication',{}).get('edition')!='0':u['data'].pop('sourceReview',None)
  if any(x['ability']=='DAEMONIC ALLEGIANCE' for x in unitReviews):
   u['data']['legendsReviewNote']+=' Choose one Daemonic Allegiance; its benefits are alternatives, not cumulative. Base profiles do not include this choice.'
   u['data']['statsQuizEnabled']=False
  for rr in unitReviews:
   if rr['status']=='source-checked' and rr['ability'] in ['Fights First','Tactical Perception']:
    if not any(a['id']=='fights-first' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'fights-first'})
   if rr['status']=='source-checked' and rr['ability']=='Deep Strike':
    if not any(a['id']=='deep-strike' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'deep-strike'})
(root/'audits/legends-import/entries.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');(out/'chaos-review.json').write_text(json.dumps(results,indent=2,ensure_ascii=False)+'\n');print(collections.Counter(x['status'] for x in results));print('by faction', {f:dict(collections.Counter(x['status'] for x in results if x['faction']==f)) for f in sorted({x['faction'] for x in results})})
