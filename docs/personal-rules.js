/* Private account rules. No writes to the shared rules catalog. */
(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports,C=node?require('./content.js'):root.WarPlannerContent;
 const copy=x=>structuredClone(x),fields='rule_id,user_id,data,revision';
 function catalogRow(row,userId){
  if(row.user_id!==userId||!/^[0-9a-f-]{36}$/i.test(row.rule_id))throw Error('This rule does not belong to the current account.');
  const raw=row.data||{},id='personal-'+row.rule_id;
  const timings=copy(raw.timings||[]);C.validateTimings(timings);
  if(!timings.length||timings.some(t=>!t.phase.length))throw Error('Choose at least one phase.');
  if(!['army','ability','stratagem'].includes(raw.category)||!raw.faction||raw.faction==='*')throw Error('Choose a faction and a rule type.');
  const name=String(raw.name||'').trim(),summary=String(raw.summary||'').trim();
  if(summary.length>12000)throw Error('Keep the rule text under 12,000 characters.');
  if(raw.category==='ability'&&!raw.units?.length)throw Error('Choose at least one unit for a unit ability.');
  const data={id,name,summary,faction:raw.faction,category:raw.category,detachment:raw.detachment||'',units:copy(raw.units||[]),conditions:['Private custom rule — created by you.'],sourceIds:['personal'],sourceLabel:'Your private custom rule',status:'custom',personalRule:true,practiceEnabled:raw.practiceEnabled===true,enabled:true,referenceOnly:false,expanded:true,timings,phase:[...new Set(timings.flatMap(t=>t.phase))],turn:timings[0].turn,window:timings[0].window,timingOverride:true,guide:{order:'normal',rank:50,turn:timings[0].turn,phases:[],label:'Your custom rule',note:'',flags:[]},timingAudit:{status:'user-authored',quizEligible:raw.practiceEnabled===true&&timings.length===1&&timings[0].phase.length===1,timingKeys:timings.map(t=>JSON.stringify([t.phase,t.turn,t.window])).sort()}};
  const result={key:'rule:'+id,kind:'rule',faction:data.faction,name,enabled:true,revision:row.revision,data};C.validate(result);return result;
 }
 function create(client,userId,content){
  let rows=[],closed=false,error='',loaded=false;
  const check=()=>{if(closed)throw Error('This account session has ended.');};
  const receive=response=>{check();if(response.error)throw Error(response.error.message||'Could not save your custom rule.');return response.data;};
  const sync=()=>content?.setPersonalRules?.(rows.map(row=>catalogRow(row,userId)));
  const table=()=>client.from('personal_rules');
  return {
   applyToLibrary(){check();content?.applyToLibrary();},get rows(){return copy(rows);},get error(){return error;},get ready(){return loaded&&!closed;},get userId(){return userId;},
   async load(){check();const all=[];try{for(let offset=0;;offset+=100){const page=receive(await table().select(fields).eq('user_id',userId).order('rule_id').range(offset,offset+99))||[];all.push(...page);if(page.length<100)break;}all.forEach(row=>catalogRow(row,userId));check();rows=all;loaded=true;error='';sync();}catch(e){check();rows=[];loaded=false;error=e.message;sync();}return this;},
   async save(draft){check();if(!loaded)throw Error('Reload your custom rules before saving.');const rule_id=draft.rule_id||root.crypto.randomUUID(),candidate={rule_id,user_id:userId,data:copy(draft.data),revision:draft.revision||0};catalogRow(candidate,userId);
    let query;if(draft.revision)query=table().update({data:candidate.data,revision:draft.revision+1}).eq('user_id',userId).eq('rule_id',rule_id).eq('revision',draft.revision).select(fields).maybeSingle();else query=table().insert({user_id:userId,rule_id,data:candidate.data}).select(fields).single();
    const saved=receive(await query);if(!saved)throw Error('This rule changed in another tab. Reload before saving; your draft is still here.');catalogRow(saved,userId);rows=rows.filter(r=>r.rule_id!==rule_id).concat([saved]);sync();content?.applyToLibrary();return copy(saved);
   },
   async remove(row){check();if(!loaded)throw Error('Reload your rules first.');const deleted=receive(await table().delete().eq('user_id',userId).eq('rule_id',row.rule_id).eq('revision',row.revision).select(fields).maybeSingle());if(!deleted)throw Error('This rule changed in another tab. Reload before deleting.');rows=rows.filter(r=>r.rule_id!==row.rule_id);sync();content?.applyToLibrary();},
   dispose(){closed=true;rows=[];loaded=false;}
  };
 }
 const ruleTypes=[['army','Faction rules','Detachment rules'],['ability','Unit abilities','Unit abilities'],['stratagem','Stratagems','Stratagems']];
 function groupRules(rows){
  const factions=new Map();
  for(const row of rows){const {faction,detachment=''}=row.data;if(!factions.has(faction))factions.set(faction,new Map());const scopes=factions.get(faction);if(!scopes.has(detachment))scopes.set(detachment,[]);scopes.get(detachment).push(row);}
  return [...factions].sort(([a],[b])=>a.localeCompare(b)).map(([name,scopes])=>({name,count:[...scopes.values()].reduce((n,rows)=>n+rows.length,0),scopes:[...scopes].sort(([a],[b])=>a===b?0:!a?-1:!b?1:a.localeCompare(b)).map(([detachment,rows])=>({name:detachment||'Faction-wide',detachment,count:rows.length,types:ruleTypes.map(([category,factionLabel,detachmentLabel])=>({category,label:detachment?detachmentLabel:factionLabel,rows:rows.filter(r=>r.data.category===category).sort((a,b)=>a.data.name.localeCompare(b.data.name)||a.rule_id.localeCompare(b.rule_id))})).filter(type=>type.rows.length)}))}));
 }
 if(node){module.exports={catalogRow,create,groupRules};return;}
 let service=null,draft=null,busy=false,dirty=false,epoch=0,message='';
 const closedGroups=new Set();
 const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const refresh=()=>root.refreshWarPlannerContent?.();
 const options=(values,selected)=>values.map(v=>`<option value="${e(v)}" ${v===selected?'selected':''}>${e(v)}</option>`).join('');
 function render(){
  if(!service)return '<header class="heading"><h1>My Rules</h1></header><p>Sign in to create your own private rules.</p>';
  const rows=service.rows,raw=draft?.data||{},factions=root.WarPlanLessons.catalog.factions.map(f=>f.name).sort(),faction=raw.faction||factions[0],units=root.WarPlanLessons.catalog.units.filter(u=>root.WarPlanLessons.factionMatches(u.faction,faction)),detachments=root.WarPlanLessons.catalog.detachments.filter(d=>root.WarPlanLessons.factionMatches(d.faction,faction)).map(d=>d.name),timing=raw.timings?.[0]||{phase:[0],turn:'you',window:'act'};
  return `<section class="personal-rules"><header class="heading"><div><span class="eyebrow">ONLY YOU CAN SEE THESE</span><h1>My Rules</h1><p>Create reminders for house rules, campaigns, or anything your army needs.</p></div>${!draft?`<button type="button" class="primary" data-personal-action="new" ${!service.ready||busy?'disabled':''}>Create a rule</button>`:''}</header><p class="personal-rules-status" role="status">${e(message||service.error)}</p>${!service.ready?'<button type="button" class="outline" data-personal-action="reload">Reload my rules</button>':draft?`<form id="personal-rule-form" class="personal-rule-form"><fieldset ${busy?'disabled':''}><label>Rule name<input name="name" value="${e(raw.name||'')}" required maxlength="180"></label><label>What does it do?<textarea name="summary" rows="5" maxlength="12000" required>${e(raw.summary||'')}</textarea></label><div class="personal-rule-fields"><label>Faction<select name="faction">${options(factions,faction)}</select></label><label>Detachment (optional)<select name="detachment"><option value="">Any detachment</option>${options(detachments,raw.detachment)}</select></label><label>Rule type<select name="category">${[['army','Army / Detachment'],['ability','Unit ability'],['stratagem','Stratagem']].map(([value,label])=>`<option value="${value}" ${raw.category===value?'selected':''}>${label}</option>`).join('')}</select></label><label>Applies to (optional for army rules)<select name="units" multiple size="5">${[...new Set(units.map(u=>u.name))].sort().map(name=>`<option ${raw.units?.includes(name)?'selected':''}>${e(name)}</option>`).join('')}</select></label></div><fieldset class="personal-rule-phases"><legend>Show in these phases</legend>${root.WarPlanLessons.phases.map((p,i)=>`<label><input type="checkbox" name="phase" value="${i}" ${timing.phase.includes(i)?'checked':''}>${e(p.name)}</label>`).join('')}</fieldset><div class="personal-rule-fields"><label>Whose turn?<select name="turn">${[['you','Your turn'],['opponent','Opponent’s turn'],['either','Either turn']].map(([v,label])=>`<option value="${v}" ${timing.turn===v?'selected':''}>${label}</option>`).join('')}</select></label><label>When?<select name="window">${Object.entries(root.WarPlanLessons.timingWindows).filter(([v])=>!['prebattle','round','round-end','turn-start','turn-end'].includes(v)).map(([v,label])=>`<option value="${v}" ${timing.window===v?'selected':''}>${e(label)}</option>`).join('')}</select></label></div><label class="personal-rule-practice"><input type="checkbox" name="practiceEnabled" ${raw.practiceEnabled?'checked':''}>Include this rule in my practice quizzes</label><p>These rules are private to your account and do not change the shared Workshop.</p><div class="button-row"><button class="primary" type="submit">${busy?'Saving…':'Save my rule'}</button><button class="outline" type="button" data-personal-action="cancel">Cancel</button></div></fieldset></form>`:rows.length?renderGroups(rows):'<section class="empty-card"><h2>Your rules, your reminders.</h2><p>Create a custom rule, choose its units and timing, and it will appear in your guide.</p></section>'}</section>`;
 }
 function renderGroups(rows){
  const open=key=>closedGroups.has(key)?'':'open';
  const count=n=>`${n} rule${n===1?'':'s'}`;
  return `<div class="personal-rule-list">${groupRules(rows).map(faction=>{
   const factionKey=JSON.stringify([faction.name]);
   return `<details class="personal-rule-faction" data-personal-group="${e(factionKey)}" ${open(factionKey)}><summary><h2>${e(faction.name)}</h2><span>${count(faction.count)}</span></summary><div class="personal-rule-faction-body">${faction.scopes.map(scope=>{
    const scopeKey=JSON.stringify([faction.name,scope.detachment]);
    return `<details class="personal-rule-scope" data-personal-group="${e(scopeKey)}" ${open(scopeKey)}><summary><h3>${e(scope.name)}</h3><span>${count(scope.count)}</span></summary><div class="personal-rule-scope-body">${scope.types.map(type=>`<section class="personal-rule-type"><h4>${e(type.label)} <span>${type.rows.length}</span></h4>${type.rows.map(row=>`<article class="personal-rule-card"><div><h5>${e(row.data.name)}</h5>${row.data.units?.length?`<p class="personal-rule-owners">${e(row.data.units.join(' · '))}</p>`:''}<p class="personal-rule-summary">${e(row.data.summary)}</p></div><div class="button-row"><button type="button" class="outline" data-personal-edit="${e(row.rule_id)}">Edit</button><button type="button" class="text-button" data-personal-delete="${e(row.rule_id)}">Delete</button></div></article>`).join('')}</section>`).join('')}</div></details>`;
   }).join('')}</div></details>`;
  }).join('')}</div>`;
 }
 document.addEventListener('toggle',event=>{const group=event.target;if(!group.matches?.('[data-personal-group]'))return;const key=group.dataset.personalGroup;if(group.open)closedGroups.delete(key);else closedGroups.add(key);},true);
 function capture(form){const fd=new FormData(form);return {...draft,data:{name:fd.get('name'),summary:fd.get('summary'),faction:fd.get('faction'),detachment:fd.get('detachment'),category:fd.get('category'),units:fd.getAll('units'),practiceEnabled:fd.has('practiceEnabled'),timings:[{phase:fd.getAll('phase').map(Number),turn:fd.get('turn'),window:fd.get('window')}]}};}
 document.addEventListener('input',event=>{if(event.target.closest?.('#personal-rule-form'))dirty=true;});
 document.addEventListener('change',event=>{if(event.target.name==='faction'&&event.target.closest?.('#personal-rule-form')){draft=capture(event.target.form);draft.data.detachment='';draft.data.units=[];dirty=true;refresh();}});
 document.addEventListener('submit',async event=>{if(event.target.id!=='personal-rule-form')return;event.preventDefault();if(!service||busy)return;const current=service,version=epoch;draft=capture(event.target);busy=true;message='';event.target.querySelector('fieldset').disabled=true;try{await current.save(draft);if(epoch!==version)return;draft=null;dirty=false;message='Your rule is saved and available in your guide.';}catch(e){if(epoch===version)message=e.message;}finally{if(epoch===version){busy=false;refresh();}}});
 document.addEventListener('click',async event=>{const button=event.target.closest?.('[data-personal-action],[data-personal-edit],[data-personal-delete]');if(!button||!service||busy)return;const action=button.dataset.personalAction;message='';
  if(action==='new'){draft={data:{name:'',summary:'',faction:root.getWarPlannerFeedbackContext?.().faction||'',category:'army',units:[],timings:[{phase:[0],turn:'you',window:'act'}]}};dirty=false;refresh();return;}
  if(action==='cancel'){if(dirty&&!root.confirm('Discard changes to this custom rule?'))return;draft=null;dirty=false;refresh();return;}
  if(button.dataset.personalEdit){draft=service.rows.find(r=>r.rule_id===button.dataset.personalEdit);dirty=false;refresh();return;}
  const current=service,version=epoch;try{if(button.dataset.personalDelete){if(!root.confirm('Delete this private rule from your account?'))return;busy=true;await current.remove(current.rows.find(r=>r.rule_id===button.dataset.personalDelete));}else if(action==='reload'){busy=true;await current.load();if(current.ready)current.applyToLibrary();}}catch(e){if(epoch===version)message=e.message;}finally{if(epoch===version){busy=false;refresh();}}
 });
 root.WarPlannerPersonalRules={create,catalogRow,render,canLeave(){if(busy){root.alert('Please wait for your custom rule to finish saving.');return false;}if(!dirty)return true;if(!root.confirm('Discard unsaved custom rule changes?'))return false;dirty=false;draft=null;return true;},setService(next){service?.dispose();service=next;closedGroups.clear();epoch++;draft=null;dirty=false;busy=false;message='';}};
})(typeof window!=='undefined'?window:globalThis);
