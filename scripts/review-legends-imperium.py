import json,hashlib,re,csv,collections,sys,html
from pathlib import Path
root=Path(__file__).resolve().parents[1];out=root/'audits/legends-ability-review';rows=json.loads((root/'audits/legends-import/entries.json').read_text());src=Path(sys.argv[1]);read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'));abilities={r['id']:r for r in read('Abilities.csv')};raw=[]
for r in read('Datasheets_abilities.csv'):
 a=abilities.get(r['ability_id'],{});r={**r,'resolvedName':r['name'] or a.get('name',''),'effect':re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',r['description'] or a.get('description','')))).strip()};raw.append(r)
variants=json.loads((out/'imperium-variants.json').read_text());summaries={str(v['index']):v['summary'] for v in variants};approved={(v['name'],v['effectSha256']):v['index'] for v in variants};evidence=json.loads((out/'imperium-sources.json').read_text());templates={(r['datasheet_id'],r['resolvedName']):approved.get((r['resolvedName'],hashlib.sha256(r['effect'].encode()).hexdigest())) for r in raw};lookup=collections.defaultdict(list)
for r in raw:lookup[(r['datasheet_id'],r['resolvedName'])].append(r)
proof=collections.defaultdict(list)
for e in evidence:proof[(e['datasheetId'],e['name'])].append(e)
blocked={1,7,33,83,85};blockReasons={};formation={2,8,10,14,21,23,24,30,42,43,53,57,62,64,67,71,74,76,77};allphases=[0,1,2,3,4]
timings={12:([1],'you','after'),16:([3],'opponent','select'),22:([2],'you','after'),27:([2],'opponent','start'),41:([2],'you','after'),44:([0],'you','start'),45:([1],'opponent','after'),46:([2],'you','after'),47:([4],'either','start'),68:([4],'opponent','turn-end'),81:(allphases,'either','start'),84:([2],'you','after')}
# Phase-scoped helper for shared source rules, separate from their copyright status.
from legends_review_helpers import core,factionNotes
factionNotes=dict(factionNotes)
factionNotes.update({
 'Gate of Infinity':'At the end of the opponent’s Fight phase, choose unengaged units on the battlefield whose every model has this ability: up to 2 for Incursion, 3 for Strike Force or 4 for Onslaught. Put them in Strategic Reserves; they can make an ingress move in your next Movement phase, including your first turn. Requires the GREY KNIGHTS army faction.',
 'Aegis of the Emperor':'Friendly ADEPTUS CUSTODES units with this ability have Feel No Pain 5+ against mortal wounds; this is not a general save against every kind of damage.',
 'Martial Ka’tah':'At your Command phase’s start, ready friendly ADEPTUS CUSTODES units with this ability. A readied unit may use one permitted ka’tah at that ka’tah’s stated timing, then stops being readied. Check the shared army reference for each effect and any Favoured Ka’tah bonus from a Unique: Shield Host detachment.',
 'Acts of Faith':'For an ADEPTA SORORITAS army, gain a Miracle die at the start of each turn and whenever a friendly ADEPTA SORORITAS unit is destroyed. Roll its value when gained. Normally each eligible unit may substitute one Miracle die for one permitted die roll once per phase; spend it after substitution and roll any remaining dice normally. Check current Acts of Faith rules for permitted rolls and exceptions.',
 'Doctrina Imperatives':'Choose a Doctrina at the battle round’s start for units with this ability through round end. Protector gives ranged HEAVY and +1 BS; with BATTLELINE or within 6 inches of friendly ADEPTUS MECHANICUS BATTLELINE, incoming melee attacks also have -1 to hit. Conqueror gives ranged ASSAULT and +1 melee WS; the same Battleline condition adds 1 AP to this unit’s attacks.',
 'Daughters of the Abyss':'ANATHEMA PSYKANA units with this ability have Feel No Pain 3+ against Psychic attacks. Their Psychic Null aura gives friendly ADEPTUS CUSTODES units within 6 inches Feel No Pain 5+ against Psychic attacks.',
 'Aquila Commander':'At battle-round start, gain 1CP if this model is your Warlord and is not destroyed. Apply the core clarification for Warlord-generated CP.'})
results=[]
for row in rows:
 if row['kind']!='rule' or row['faction'] not in ['Adepta Sororitas','Adeptus Custodes','Adeptus Mechanicus','Grey Knights','Imperial Agents']:continue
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
 d['summaryAudit']={'id':'legends-imperium-2026-12-12','status':status,'unresolved':bool(pending),'reviewMethod':'AI-assisted per-variant mechanical review; live-page comparison and independently phrased teaching notes.','sourceSha256':pr[0]['pageSha256'] if pr else None,'effectSha256':hashlib.sha256(r['effect'].encode()).hexdigest()}
 if pending:
  d['summary']='Reference check: '+pending+' Consult the linked source before applying this rule.'
  d['sourceReview']=pending;d['referenceOnly']=True;d['phase']=[];d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':'either','phases':[],'rank':50,'anyTime':False};d['timingAudit']={'id':'legends-imperium-2026-12-12','quizEligible':False,'timingKeys':[]}
 else:
  d.pop('sourceReview',None);d['category']=category;d['referenceOnly']=reference;d['phase']=phase;d['turn']=turn;d['window']=window;d['conditions']=['Check this rule’s stated bearer, weapon, range and duration; it does not grant these effects to unrelated units.'];d['triggerText']='Use at the event stated in the summary.';d['targetText']='Eligible models, weapons or units described in this summary.';d['leadingUnitRequired']=bool(re.match(r'^While (?:this (?:model|unit)|the bearer) is leading a unit',r['effect']))
  d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':turn,'phases':phase,'rank':50,'anyTime':len(phase)==5 and window in ['react','select','after'] and row['name']!='Deep Strike'}
  d['timingAudit']={'id':'legends-imperium-2026-12-12','quizEligible':len(phase)==1 and not reference and row['name']!='Deep Strike','timingKeys':[json.dumps([phase,turn,window],separators=(',',':'))],'sourceUrl':d['sourceUrl']}
  if category=='core':d['sourceRuleId']=re.sub('[^a-z0-9]+','-',row['name'].lower()).strip('-')
 results.append({'key':row['key'],'unit':d['units'][0],'faction':row['faction'],'ability':row['name'],'sourceType':r['type'],'parameter':r['parameter'],'status':status,'reason':pending,'sourceUrl':d['sourceUrl'],'permissionStatus':'unresolved','effectVariant':g})
for u in rows:
 if u['kind']=='unit' and u['faction'] in ['Adepta Sororitas','Adeptus Custodes','Adeptus Mechanicus','Grey Knights','Imperial Agents']:
  unitReviews=[x for x in results if x['unit']==u['name'] and x['faction']==u['faction']];pendingCount=sum(x['status']=='needs-review' for x in unitReviews)
  u['data']['legendsReviewNote']=str(len(unitReviews)-pendingCount)+' of '+str(len(unitReviews))+' rule references checked. '+(str(pendingCount)+' need clarification. ' if pendingCount else '')+'Attachment options still need review.'
  if u['data'].get('sourcePublication',{}).get('edition')!='0':u['data'].pop('sourceReview',None)
  for rr in unitReviews:
   if rr['status']=='source-checked' and rr['ability'] in ['Fights First','Tactical Perception']:
    if not any(a['id']=='fights-first' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'fights-first'})
   if rr['status']=='source-checked' and rr['ability']=='Deep Strike':
    if not any(a['id']=='deep-strike' for a in u['data']['abilities']):u['data']['abilities'].append({'id':'deep-strike'})
(root/'audits/legends-import/entries.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');(out/'imperium-review.json').write_text(json.dumps(results,indent=2,ensure_ascii=False)+'\n');print(collections.Counter(x['status'] for x in results));print('by faction', {f:dict(collections.Counter(x['status'] for x in results if x['faction']==f)) for f in sorted({x['faction'] for x in results})})
