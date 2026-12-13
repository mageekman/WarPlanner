import json,hashlib,re,csv,collections,sys,html
from pathlib import Path
root=Path(__file__).resolve().parents[1];out=root/'audits/legends-ability-review';rows=json.loads((root/'audits/legends-import/entries.json').read_text());src=Path(sys.argv[1]);read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'));abilities={r['id']:r for r in read('Abilities.csv')};raw=[]
for r in read('Datasheets_abilities.csv'):
 a=abilities.get(r['ability_id'],{});r={**r,'resolvedName':r['name'] or a.get('name',''),'effect':re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',r['description'] or a.get('description','')))).strip()};raw.append(r)
variants=json.loads((out/'xenos-variants.json').read_text());summaries={str(v['index']):v['summary'] for v in variants};approved={(v['name'],v['effectSha256']):v['index'] for v in variants};evidence=json.loads((out/'xenos-sources.json').read_text());templates={(r['datasheet_id'],r['resolvedName']):approved.get((r['resolvedName'],hashlib.sha256(r['effect'].encode()).hexdigest())) for r in raw};lookup=collections.defaultdict(list)
for r in raw:lookup[(r['datasheet_id'],r['resolvedName'])].append(r)
proof=collections.defaultdict(list)
for e in evidence:proof[(e['datasheetId'],e['name'])].append(e)
blocked={46,70,73,125,152};blockReasons={};formation={40,43,100,106,127,130,132,136,139,142,147,166,171,176,178,191,197,208};allphases=[0,1,2,3,4]
timings={54:(allphases,'either','end'),0:([1],'you','react'),7:([0],'you','act'),10:([1],'opponent','after'),12:([2],'you','react'),15:([2],'you','after'),27:([0],'you','act'),32:([2],'you','after'),39:([2],'opponent','react'),41:([1],'opponent','after'),50:([4],'either','select'),51:([4],'either','after'),52:([2],'you','after'),57:([0],'you','start'),62:([2],'opponent','start'),65:([2],'you','after'),68:([4],'opponent','turn-end'),79:(allphases,'either','select'),80:(allphases,'either','react'),81:([2],'you','after'),82:(allphases,'either','select'),83:([2],'you','after'),84:(allphases,'either','after'),85:([2],'you','after'),88:([2],'you','select'),94:([4],'opponent','turn-end'),99:([1],'opponent','after'),101:([4],'you','select'),104:([4],'either','select'),107:([4],'either','select'),109:([2],'you','select'),111:([2],'you','select'),113:([2],'you','select'),122:([0],'you','act'),124:([1],'either','end'),131:([1],'opponent','after'),137:([2,4],'either','start'),140:(allphases,'either','start'),149:([0],'you','act'),150:([2],'you','after'),155:([2],'you','start'),158:([2],'you','after'),159:([1],'you','end'),162:([2],'you','select'),163:([2],'you','after'),167:([2],'you','after'),168:([2],'you','after'),172:([1],'opponent','end'),173:([2],'you','after'),177:([2],'you','after'),187:([2],'you','after'),194:([2],'you','start'),195:([2],'you','start'),198:([2],'you','after'),206:([0],'you','act'),209:([2],'you','after'),211:([2],'you','after')}
# Phase-scoped helper for shared source rules, separate from their copyright status.
from legends_review_helpers import core,factionNotes
factionNotes=dict(factionNotes)
factionNotes.update({
 'Waaagh!':'Units with this ability may re-roll Advance rolls. While riled up, they have a 5+ invulnerable save, ranged ASSAULT and permission to charge after Advancing. Once per battle across the army, War Cry at a Command phase’s start riles eligible friendly ORKS units through the end of the next turn.',
 'Da Boss':'At battle-round start, gain 1CP if this model is your Warlord and is not destroyed. Apply the current core clarification for Warlord-generated CP.',
 'For the Greater Good':'For a T’AU EMPIRE army, select Observers at your Shooting phase’s start. Eligible, non-Battle-shocked, non-Fortification Observers that have not shot mark one visible enemy as Spotted for the phase; each enemy can be marked only once. Other units with this ability are Guided against Spotted targets, gaining +1 BS; a MARKERLIGHT Observer also grants IGNORES COVER for those attacks.',
 'Synapse':'For a TYRANIDS army, friendly TYRANIDS within 6 inches of friendly SYNAPSE models are in Synapse Range. They take Battle-shock tests on 3D6 and add 1 to melee Strength.',
 'Shadow in the Warp':'Once per battle for a TYRANIDS army, in either player’s Command phase, unleash this while an eligible friendly unit is on the battlefield. Every enemy unit takes a Battle-shock test, with -1 if within 6 inches of a friendly SYNAPSE unit.',
 'Reanimation Protocols':'For a NECRONS army, each friendly unit with this ability on the battlefield reanimates D3 wounds in your Command phase. Restore wounds to an injured model before returning a destroyed model; apply the core Reanimation sequence.',
 'Battle Focus':'For an ASURYANI army, receive 2/4/6 Battle Focus tokens at battle-round start for Incursion/Strike Force/Onslaught. Spend tokens only at each Agile Manoeuvre’s trigger on units with this ability; a unit normally performs one Manoeuvre per phase and each named Manoeuvre is normally used once per phase, with its stated exceptions. Unspent tokens expire at round end. Use the shared manoeuvre references for targets, ranges and effects.',
 'Power from Pain':'For a DRUKHARI army, begin with 2 Pain tokens, then gain one at your Command phase’s start, whenever an enemy unit is destroyed and whenever an enemy fails Battle-shock. Spend at a Pain ability’s stated trigger to Empower that unit until phase end; all its Pain abilities apply, including Leader and bodyguard abilities in an attached unit without extra payment.'})
results=[]
for row in rows:
 if row['kind']!='rule' or row['faction'] not in ['Aeldari','Drukhari','Necrons','Orks',"T'au Empire",'Tyranids','Genestealer Cults']:continue
 d=row['data'];owner=next((u for u in rows if u['kind']=='unit' and u['faction']==row['faction'] and u['name']==d['units'][0]),None);unknownEdition=bool(owner and owner['data'].get('sourcePublication',{}).get('edition')=='0');key=(d['legendsSource']['datasheetId'],row['name']);rr=lookup[key];pr=proof[key];r=rr[0];g=templates.get(key);matched=bool(pr) and all(x.get('exportMatchesLivePage',False) for x in pr) and any(x.get('effectSha256')==hashlib.sha256(r['effect'].encode()).hexdigest() for x in pr);pending=None;reference=False
 if r['type'] not in ['Core','Faction'] and g is None:pending='Source effect changed or no approved teaching summary exists; recheck before use.'
 if str(d.get('sourcePublication',{}).get('edition', '11'))=='0':pending='The source publication has no edition set; confirm the current rules before using this effect.'
 if d.get('summaryAudit',{}).get('id')=='legends-study-2026-12-12' and matched:
  results.append({'key':row['key'],'unit':d['units'][0],'faction':row['faction'],'ability':row['name'],'sourceType':r['type'],'parameter':r['parameter'],'status':'source-checked','reason':None,'sourceUrl':d['sourceUrl'],'permissionStatus':'unresolved','effectVariant':g,'retainedEarlierReview':True});continue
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
 d['summaryAudit']={'id':'legends-xenos-2026-12-12','status':status,'unresolved':bool(pending),'reviewMethod':'AI-assisted per-variant mechanical review; live-page comparison and independently phrased teaching notes.','sourceSha256':pr[0]['pageSha256'] if pr else None,'effectSha256':hashlib.sha256(r['effect'].encode()).hexdigest()}
 if pending:
  d['summary']='Reference check: '+pending+' Consult the linked source before applying this rule.'
  d['sourceReview']=pending;d['referenceOnly']=True;d['phase']=[];d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':'either','phases':[],'rank':50,'anyTime':False};d['timingAudit']={'id':'legends-xenos-2026-12-12','quizEligible':False,'timingKeys':[]}
 else:
  d.pop('sourceReview',None);d['category']=category;d['referenceOnly']=reference;d['phase']=phase;d['turn']=turn;d['window']=window;d['conditions']=['Check this rule’s stated bearer, weapon, range and duration; it does not grant these effects to unrelated units.'];d['triggerText']='Use at the event stated in the summary.';d['targetText']='Eligible models, weapons or units described in this summary.';d['leadingUnitRequired']=bool(re.search(r'(?i)while (?:this (?:model|unit)|the bearer) is leading a unit',r['effect']))
  d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':turn,'phases':phase,'rank':50,'anyTime':len(phase)==5 and window in ['react','select','after'] and row['name']!='Deep Strike'}
  d['timingAudit']={'id':'legends-xenos-2026-12-12','quizEligible':len(phase)==1 and not reference and row['name']!='Deep Strike','timingKeys':[json.dumps([phase,turn,window],separators=(',',':'))],'sourceUrl':d['sourceUrl']}
  if g==0 and row['name']=='Get Back in Da Race':d['timings']=[{'phase':[1],'turn':'you','window':'select'},{'phase':[1],'turn':'you','window':'after'}];d['timingAudit']['quizEligible']=False
  if g==137 and row['name']=='Deadly Retinue (Pain)':d['timings']=[{'phase':[2],'turn':'you','window':'start'},{'phase':[4],'turn':'either','window':'start'}];d['timingAudit']['quizEligible']=False
  if category=='core':d['sourceRuleId']=re.sub('[^a-z0-9]+','-',row['name'].lower()).strip('-')
 results.append({'key':row['key'],'unit':d['units'][0],'faction':row['faction'],'ability':row['name'],'sourceType':r['type'],'parameter':r['parameter'],'status':status,'reason':pending,'sourceUrl':d['sourceUrl'],'permissionStatus':'unresolved','effectVariant':g})
for u in rows:
 if u['kind']=='unit' and u['faction'] in ['Aeldari','Drukhari','Necrons','Orks',"T'au Empire",'Tyranids','Genestealer Cults']:
  unitReviews=[x for x in results if x['unit']==u['name'] and x['faction']==u['faction']];pendingCount=sum(x['status']=='needs-review' for x in unitReviews)
  u['data']['legendsReviewNote']=str(len(unitReviews)-pendingCount)+' of '+str(len(unitReviews))+' rule references checked. '+(str(pendingCount)+' need clarification. ' if pendingCount else '')+'Attachment options still need review.'
  if u['data'].get('sourcePublication',{}).get('edition')!='0':u['data'].pop('sourceReview',None)
  for rr in unitReviews:
   if rr['status']=='source-checked' and rr['ability'] in ['Fights First','Tactical Perception']:
    if not any(a['id']=='fights-first' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'fights-first'})
   if rr['status']=='source-checked' and rr['ability']=='Deep Strike':
    if not any(a['id']=='deep-strike' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'deep-strike'})
# Wahapedia repeats Guard datasheets under GSC. Keep one editable source and derive eligible views.
crossListings=[]
for unit in rows:
 if unit['kind']!='unit' or unit['faction']!='Genestealer Cults' or 'Astra Militarum' not in unit['data'].get('sourcePublication',{}).get('name',''):continue
 native=[u for u in rows if u['kind']=='unit' and u['faction']=='Astra Militarum' and u['name']==unit['name']];assert len(native)==1,'Resolve the canonical Guard unit before cross-listing '+unit['name'];native=native[0]
 native['data']['legendsBroodBrothersReviewed']=True
 unit['enabled']=False;unit['data']['sharedUnitId']=native['data']['id'];unit['data']['legendsCrossListing']={'sourceFaction':'Astra Militarum','canonicalKey':native['key'],'detachment':'Brood Brothers Auxilia'}
 for rule in rows:
  if rule['kind']!='rule' or rule['faction']!='Genestealer Cults' or unit['name'] not in rule['data'].get('units',[]):continue
  canonical=[r for r in rows if r['kind']=='rule' and r['faction']=='Astra Militarum' and r['name']==rule['name'] and native['name'] in r['data'].get('units',[])];assert len(canonical)==1,'Resolve the canonical Guard rule '+rule['name'];rule['enabled']=False;rule['data']['sharedRuleId']=canonical[0]['data']['id']
 crossListings.append({'name':unit['name'],'aliasKey':unit['key'],'canonicalKey':native['key']})
for rule in rows:
 if rule['kind']=='rule' and rule['faction']=='Astra Militarum':
  source=next((x for x in raw if x['resolvedName']==rule['name'] and any(u['name']==rule['data'].get('units',[None])[0] and u['data'].get('legendsSource',{}).get('sourceId')==x['datasheet_id'] for u in rows if u['kind']=='unit' and u['faction']=='Genestealer Cults')),None)
  if source and re.search(r'\bOrders?\b',source['effect'],re.I):rule['data']['requiresArmyAbility']='voice-of-command-astra-militarum'
(out/'gsc-cross-listings.json').write_text(json.dumps(crossListings,indent=2)+'\n')
(root/'audits/legends-import/entries.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');(out/'xenos-review.json').write_text(json.dumps(results,indent=2,ensure_ascii=False)+'\n');print(collections.Counter(x['status'] for x in results));print('by faction', {f:dict(collections.Counter(x['status'] for x in results if x['faction']==f)) for f in sorted({x['faction'] for x in results})})
