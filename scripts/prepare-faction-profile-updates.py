"""Prepare profile-only patches from a completed read-only audit. Never applies SQL.
Usage: python scripts/prepare-faction-profile-updates.py BEFORE_JSON REVIEW_JSON OUTPUT_DIR
"""
import json,sys,collections,re
from pathlib import Path
before_path,review_path,out=map(Path,sys.argv[1:4]);out.mkdir(parents=True,exist_ok=True);before=json.loads(before_path.read_text());review=json.loads(review_path.read_text());rows={r['key']:r for r in before};norm=lambda v:re.sub('[^a-z0-9]','',v.lower());patches=[]
for r in review:
 r['sourceProfileNames']=[p['name'] for p in r['profiles']]
 for i,p in enumerate(r['profiles'],1):
  if len(p['name'])>180:p['name']=r['name']+' – shared profile '+str(i)
 if any(len(p['name'])>180 or len(p.get('invuln_sv_condition',''))>500 for p in r['profiles']):r['status']='needs-review';r['reason']='Profile name or condition exceeds editor limits';continue
 if r['status']!='changed':continue
 patches.append({'key':r['key'],'name':r['name'],'faction':r['faction'],'revision':r['revision'],'data':{'profiles':r['profiles'],'profileAudit':{'reviewedAt':'2026-12-13','edition':'11th','status':'community-source-checked','sourceUrl':r['sourceUrl'],'profileFragmentSha256':r['profileFragmentSha256'],'method':'Current live numeric profiles corroborated by structured export; not independent official codex verification.'}}})
(out/'before.json').write_text(json.dumps(before,indent=2,ensure_ascii=False)+'\n');(out/'review.json').write_text(json.dumps(review,indent=2,ensure_ascii=False)+'\n');(out/'changes.json').write_text(json.dumps(patches,indent=2,ensure_ascii=False)+'\n');(out/'remaining.json').write_text(json.dumps([r for r in review if r['status']=='needs-review'],indent=2,ensure_ascii=False)+'\n')
summary={'units':len(review),'statuses':dict(collections.Counter(r['status'] for r in review)),'numericFieldDifferences':sum(len(r.get('changes',[])) for r in review if r['status']=='changed'),'conditionalSaveProfiles':sum(bool(p.get('invuln_sv_condition')) for r in review if r.get('profiles') for p in r['profiles']),'byFaction':{}}
for r in review:
 faction=next((v for v in summary['byFaction'] if norm(v)==norm(r['faction'])),r['faction']);summary['byFaction'].setdefault(faction,collections.Counter())[r['status']]+=1
(out/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
# One statement publishes the new version once; all revisions must still match.
payload=json.dumps(patches).replace("'","''");(out/'apply.sql').write_text("-- Staged profile-only corrections. Review expected revisions before publishing.\nbegin;\ndo $audit$\ndeclare patches jsonb := '"+payload+"'::jsonb; changed integer;\nbegin\n update public.rules_catalog c set data=c.data || (p.value->'data') from jsonb_array_elements(patches) p(value) where c.key=p.value->>'key' and c.kind='unit' and c.revision=(p.value->>'revision')::integer;\n get diagnostics changed = row_count;\n if changed <> jsonb_array_length(patches) then raise exception 'Catalog changed after profile audit; rolled back.';end if;\nend $audit$;\ncommit;\n")
print(json.dumps(summary,indent=2))
