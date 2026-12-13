from pathlib import Path
import csv,json,re,hashlib,collections,sys
root=Path(__file__).resolve().parents[1];src=Path(sys.argv[1]);out=root/'audits/legends-import';out.mkdir(exist_ok=True)
read=lambda f:list(csv.DictReader((src/f).open(encoding='utf-8-sig'),delimiter='|'))
norm=lambda s:re.sub('[^a-z0-9]','',s.lower().replace('’',"'"));slug=lambda s:re.sub('[^a-z0-9]+','-',s.lower()).strip('-')
publications={r['id']:r for r in read('Source.csv')};factions={r['id']:r for r in read('Factions.csv')};live=json.load(open(sys.argv[2]));known=[r for r in live if r['kind']=='faction'];units=[r for r in live if r['kind']=='unit'];allSheets=read('Datasheets.csv');sheets=[r for r in allSheets if re.search(r'\blegends\b',publications.get(r['source_id'],{}).get('name',''),re.I)]
by=collections.defaultdict(list)
for r in read('Datasheets_keywords.csv'):by[r['datasheet_id']].append(r['keyword'])
models=collections.defaultdict(list)
for r in read('Datasheets_models.csv'):models[r['datasheet_id']].append(r)
costs=collections.defaultdict(set)
for r in read('Datasheets_models_cost.csv'):
 m=re.search(r'\b(\d+)\s+models?\b',r['description'],re.I)
 if m and 0<int(m[1])<=100:costs[r['datasheet_id']].add(int(m[1]))
abilities=collections.defaultdict(list);abilityNames={r['id']:r['name'] for r in read('Abilities.csv')}
for r in read('Datasheets_abilities.csv'):
 name=r['name'] or abilityNames.get(r['ability_id'],'')
 if name:abilities[r['datasheet_id']].append(name)
entries=[];updates=[];index=[];pending=[];newkeys=set();sourceList=[]
for sheet in sheets:
 f=factions[sheet['faction_id']]['name'];host=next((x for x in known if norm(x['name'])==norm(f) or any(norm(a)==norm(f) for a in (x['aliases'] or []))),None)
 if not host:pending.append({'id':sheet['id'],'name':sheet['name'],'reason':'Unmatched faction '+f});continue
 faction=host['name'];pub=publications[sheet['source_id']];meta={k:pub[k] for k in ['id','name','edition','version']};sourceList.append(meta)
 matches=[u for u in units if norm(u['faction'])==norm(faction) and norm(u['name'])==norm(sheet['name'])]
 evidence={'name':'Wahapedia export','file':'Datasheets.csv','sourceId':sheet['id'],'sourceUrl':sheet['link'],'sourcePublication':meta,'retrievedAt':'2026-12-12'}
 if len(matches)>1:pending.append({'id':sheet['id'],'name':sheet['name'],'reason':'Ambiguous existing datasheet','keys':[u['key'] for u in matches]});continue
 if matches:
  updates.append({'key':matches[0]['key'],'legend':True,'sourcePublication':meta,'legendsSource':evidence});index.append({'id':sheet['id'],'name':sheet['name'],'faction':faction,'action':'classify-existing','key':matches[0]['key']});continue
 uid='waha-legends-'+sheet['id']+'-'+slug(faction);refs=[]
 for number,name in enumerate(dict.fromkeys(abilities[sheet['id']])):
  rid=uid+'-ability-'+str(number+1);refs.append({'id':rid});entries.append({'key':'rule:'+rid,'kind':'rule','faction':faction,'name':name,'enabled':True,'data':{'id':rid,'name':name,'category':'ability','units':[sheet['name']],'phase':[],'turn':'either','window':'act','summary':'Check '+name+' in the linked Legends datasheet. This rule still needs a reviewed study summary.','conditions':['Confirm the current effect, timing, eligible models and restrictions in the source.'],'sourceIds':['admin'],'status':'source-reference','referenceOnly':True,'sourceReview':'Legends rule awaiting summary and timing review.','sourceUrl':sheet['link'],'sourceLabel':pub['name'],'legend':True,'legendsSource':evidence}})
 profiles=[]
 for m in models[sheet['id']]:
  profile={'name':m['name'] or sheet['name']}
  for field,key in [('M','M'),('T','T'),('Sv','Sv'),('W','W'),('Ld','Ld'),('OC','OC'),('inv_sv','invuln_sv')]:
   v=m[field].replace('"','').replace('″','').replace('+','').strip()
   if re.fullmatch(r'\d+',v):profile[key]=int(v)
   elif v in ['-','*']:profile[key]=v
  profiles.append(profile)
 data={'id':uid,'name':sheet['name'],'keywords':list(dict.fromkeys(by[sheet['id']])),'abilities':refs,'bodyguardIds':[],'modelCounts':sorted(costs[sheet['id']]) or [1],'legend':True,'sourcePublication':meta,'legendsSource':evidence,'sourceUrl':sheet['link'],'sourceReview':'Legends datasheet imported. Rules and attachment options need review.'}
 if profiles:data['profiles']=profiles
 if host['name']=='Space Marines':
  chapters=[x for x in known if x['faction_group']=='Space Marines'];tagged=[c for c in chapters if c['name']!='Space Marines' and any(norm(k)==norm(c['name']) for k in data['keywords'])];allowed=[host]+(tagged or [c for c in chapters if c['name']!='Space Marines'])
  data['unitMemberships']=[{'faction':c['name'],'unitId':uid if c==host else uid+'-'+slug(c['name']),'keywordAdditions':[] if c==host else [c['name']],'abilities':refs} for c in allowed]
 for rule in entries:
  if rule['kind']=='rule' and rule['data']['id'].startswith(uid+'-ability-') and data.get('unitMemberships'):
   rule['data']['faction']=faction;rule['data']['memberships']=[{'faction':m['faction'],'detachments':[]} for m in data['unitMemberships']]
 row={'key':'unit:'+uid,'kind':'unit','faction':faction,'name':sheet['name'],'enabled':True,'data':data}
 if row['key'] in newkeys:raise Exception('Duplicate source key')
 newkeys.add(row['key']);entries.append(row);index.append({'id':sheet['id'],'name':sheet['name'],'faction':faction,'action':'new-datasheet','key':row['key']})
for r in entries:
 if r['data']['legendsSource']['sourcePublication']['edition']!='11':r['data']['sourceReview']+=' The source publication does not specify an edition; verify it before play.'
for r in entries:
 if r['kind']=='rule':
  e=r['data']['legendsSource'];r['data']['legendsSource']={'datasheetId':e['sourceId'],'publicationId':e['sourcePublication']['id'],'file':'Datasheets_abilities.csv','retrievedAt':e['retrievedAt']}
(out/'entries.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2)+'\n');(out/'classification-updates.json').write_text(json.dumps(updates,ensure_ascii=False,indent=2)+'\n');(out/'index.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n');(out/'pending.json').write_text(json.dumps(pending,ensure_ascii=False,indent=2)+'\n');(out/'source-fingerprints.json').write_text((src/'fingerprints.json').read_text())
summary={'sourceLegends':len(sheets),'existingToClassify':len(updates),'newUnits':sum(e['kind']=='unit' for e in entries),'newReferenceRules':sum(e['kind']=='rule' for e in entries),'pending':len(pending),'editions':dict(collections.Counter(publications[s['source_id']]['edition'] for s in sheets)),'byFaction':dict(collections.Counter(x['faction'] for x in index))};(out/'summary.json').write_text(json.dumps(summary,indent=2));print(json.dumps(summary,indent=2));print('PENDING',pending[:4])
