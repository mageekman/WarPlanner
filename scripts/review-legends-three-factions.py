import json,hashlib,re,csv,collections,sys,html
from pathlib import Path
root=Path(__file__).resolve().parents[1];out=root/'audits/legends-ability-review';rows=json.loads((root/'audits/legends-import/entries.json').read_text());src=Path(sys.argv[1]);read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'));abilities={r['id']:r for r in read('Abilities.csv')};raw=[]
for r in read('Datasheets_abilities.csv'):
 a=abilities.get(r['ability_id'],{});r={**r,'resolvedName':r['name'] or a.get('name',''),'effect':re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]*>',' ',r['description'] or a.get('description','')))).strip()};raw.append(r)
variants=json.loads((out/'three-faction-variants.json').read_text());summaries={str(v['index']):v['summary'] for v in variants};approved={(v['name'],v['effectSha256']):v['index'] for v in variants};evidence=json.loads((out/'three-faction-sources.json').read_text());templates={(r['datasheet_id'],r['resolvedName']):approved.get((r['resolvedName'],hashlib.sha256(r['effect'].encode()).hexdigest())) for r in raw};lookup=collections.defaultdict(list)
for r in raw:lookup[(r['datasheet_id'],r['resolvedName'])].append(r)
proof=collections.defaultdict(list)
for e in evidence:proof[(e['datasheetId'],e['name'])].append(e)
blocked={7,12,39,100,145,174,177};blockReasons={12:'The source omits an explicit duration for Fire Support; clarify before turning it into a timed effect.',145:'The Fire Supprt source omits an explicit duration; clarify against the current rules.',174:'The source gives no expiry for the 2+ invulnerable save; confirm its duration.',177:'The source is unclear whether one re-roll is chosen from the listed types or each type is allowed; confirm the scope.'};formation={16,19,34,36,67,114,120,122,126,130,133,140,150,153,155,159,164,167,172,175,176};allphases=[0,1,2,3,4]
# Only timings stated by the source are assigned a specific phase. Others remain event-based.
timings={88:([2],'you','select'),89:([2],'you','select'),2:([0],'you','act'),18:([2],'you','select'),20:([1],'you','end'),25:([0],'you','act'),29:([2],'you','after'),30:([2],'you','select'),31:([2],'you','after'),32:([2],'you','after'),35:([2],'you','after'),45:([2],'you','after'),47:([2],'you','start'),54:([2],'you','after'),55:([2],'you','after'),56:([1],'opponent','end'),70:([2],'you','after'),75:([0],'you','start'),94:([2],'you','after'),115:([2],'you','after'),118:([2],'opponent','start'),131:(allphases,'either','start'),134:([0],'you','act'),137:([2],'you','start'),138:([2],'you','start'),146:([2],'you','after'),156:([2],'you','after'),158:([0],'you','end'),169:([0],'you','act')}
# Phase-scoped helper for shared source rules, separate from their copyright status.
from legends_review_helpers import core,factionNotes
results=[]
for row in rows:
 if row['kind']!='rule' or row['faction'] not in ['Space Marines','Chaos Space Marines','Astra Militarum']:continue
 d=row['data'];key=(d['legendsSource']['datasheetId'],row['name']);rr=lookup[key];pr=proof[key];r=rr[0];g=templates.get(key);matched=bool(pr) and all(x.get('exportMatchesLivePage',False) for x in pr) and any(x.get('effectSha256')==hashlib.sha256(r['effect'].encode()).hexdigest() for x in pr);pending=None;reference=False
 if r['type'] not in ['Core','Faction'] and g is None:pending='Source effect changed or no approved teaching summary exists; recheck before use.'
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
 status='needs-review' if pending else 'reference-checked' if reference else 'source-checked'
 d['rightsReview']={'status':'unresolved','note':'Editorial source comparison is separate from permission and legal clearance.'}
 d['summaryAudit']={'id':'legends-three-faction-2026-12-12','status':status,'unresolved':bool(pending),'reviewMethod':'AI-assisted per-variant mechanical review; live-page comparison and independently phrased teaching notes.','sourceSha256':pr[0]['pageSha256'] if pr else None,'effectSha256':hashlib.sha256(r['effect'].encode()).hexdigest()}
 if pending:
  d['summary']='Reference check: '+pending+' Consult the linked source before applying this rule.'
  d['sourceReview']=pending;d['referenceOnly']=True;d['phase']=[];d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':'either','phases':[],'rank':50,'anyTime':False};d['timingAudit']={'id':'legends-three-faction-2026-12-12','quizEligible':False,'timingKeys':[]}
 else:
  d.pop('sourceReview',None);d['category']=category;d['referenceOnly']=reference;d['phase']=phase;d['turn']=turn;d['window']=window;d['conditions']=['Check this rule’s stated bearer, weapon, range and duration; it does not grant these effects to unrelated units.'];d['triggerText']='Use at the event stated in the summary.';d['targetText']='Eligible models, weapons or units described in this summary.';d['leadingUnitRequired']=r['effect'].startswith('While this model is leading a unit')
  d['guide']={'label':'','note':'','flags':[],'order':'normal','turn':turn,'phases':phase,'rank':50,'anyTime':len(phase)==5 and window in ['react','select','after'] and row['name']!='Deep Strike'}
  d['timingAudit']={'id':'legends-three-faction-2026-12-12','quizEligible':len(phase)==1 and not reference and row['name']!='Deep Strike','timingKeys':[json.dumps([phase,turn,window],separators=(',',':'))],'sourceUrl':d['sourceUrl']}
  if category=='core':d['sourceRuleId']=re.sub('[^a-z0-9]+','-',row['name'].lower()).strip('-')
 results.append({'key':row['key'],'unit':d['units'][0],'faction':row['faction'],'ability':row['name'],'sourceType':r['type'],'parameter':r['parameter'],'status':status,'reason':pending,'sourceUrl':d['sourceUrl'],'permissionStatus':'unresolved','effectVariant':g})
for u in rows:
 if u['kind']=='unit' and u['faction'] in ['Space Marines','Chaos Space Marines','Astra Militarum']:
  rr=[x for x in results if x['unit']==u['name'] and x['faction']==u['faction']];pendingCount=sum(x['status']=='needs-review' for x in rr)
  u['data']['legendsReviewNote']=str(len(rr)-pendingCount)+' of '+str(len(rr))+' rule references checked. '+(str(pendingCount)+' need clarification. ' if pendingCount else '')+'Attachment options still need review.'
  u['data'].pop('sourceReview',None)
(root/'audits/legends-import/entries.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');(out/'three-faction-review.json').write_text(json.dumps(results,indent=2,ensure_ascii=False)+'\n');print(collections.Counter(x['status'] for x in results));print('by faction', {f:dict(collections.Counter(x['status'] for x in results if x['faction']==f)) for f in sorted({x['faction'] for x in results})})
