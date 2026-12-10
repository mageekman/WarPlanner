/* Official Adepta Sororitas v1.7 changelog supplied by the site owner.
 * Generates a revision-checked Workshop update; does not connect to a database. */
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const C=require('../dist/content.js');
const faction='Adepta Sororitas',suffix='-adepta-sororitas',url='https://40k-rules.warhammer-community.com/en/adepta-sororitas/updates';
const source={url,version:'1.7',publishedAt:'2026-12-09',reviewedAt:'2026-12-10',provenance:'User-supplied official changelog transcript; direct access returned HTTP 403.',
 strategic:'At the start of the battle round, if a model with this ability is your WARLORD, gain 1CP.',
 recipients:['Canoness','Canoness with Jump Pack','Intranzia Fraye','Junith Eruita','Morvenn Vahl'],
 tactical:'Tactical Leader (Once per battle round, per army): When you target this unit with a core stratagem, that use is -1 CP.',
 interventionFAQ:'When using the Divine Intervention stratagem, can I use any of the Miracle dice that were generated when that CHARACTER was destroyed as part of the Miracle dice I can discard to set that CHARACTER back up? Yes.',
 blinding:'TARGET: One ADEPTA SORORITAS INFANTRY unit from your army that was selected as the target of one or more of the attacking unit’s attacks, or one friendly ADEPTA SORORITAS JUMP PACK unit within 3 inches of such a unit. EFFECT: Until the end of the phase, each time an attack targets your unit, subtract 1 from the Hit roll. If you targeted an ADEPTA SORORITAS JUMP PACK unit from your army with this Stratagem, then until the end of the phase, while a friendly ADEPTA SORORITAS INFANTRY unit is within 3 inches of your unit, each time an attack targets that unit, subtract 1 from the Hit roll.',
 miracle:'If your Army Faction is ADEPTA SORORITAS, you gain 1 Miracle dice at the start of each turn and each time an ADEPTA SORORITAS unit from your army is destroyed. Roll one D6 for its value; it cannot be changed or re-rolled unless a rule specifically states otherwise.',
 attackFAQ:'An attacking unit can substitute before rolling hit rolls, wound rolls, or a single damage roll. A target unit can substitute before rolling saves. A Miracle dice can be used as part of a re-roll, but a previously spent Miracle dice is lost and the Act still counts as used.',
 relicFAQ:'Can the Triumph of Saint Katherine’s Simulacrum of the Ebon Chalice Relics of the Matriarchs ability be used to substitute two dice in a single roll? No.',
 immolator:'At the start of the Declare Battle Formations step, you can select one Battle Sisters Squad, Dominion Squad or Sisters Novitiate Squad from your army. That unit is split into two units, each containing as equal a number of models as possible. Make a note of which models form each new unit. If splitting a unit with Cherub, only one new unit can use it during the battle; note which. One unit must start embarked within this TRANSPORT. The other can start embarked within another TRANSPORT or be deployed as a separate unit.'};
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function update(records){
 const changes=new Map(),get=(kind,id)=>{const row=records.find(r=>r.key===kind+':'+id);assert.ok(row,'Missing '+kind+':'+id);return structuredClone(row);};
 function mark(row,excerpts,version='1.7'){
  const d=row.data;d.sourceUpdate={...source};for(const k of ['strategic','recipients','tactical','interventionFAQ','blinding','miracle','attackFAQ','relicFAQ','immolator'])delete d.sourceUpdate[k];
  Object.assign(d.sourceUpdate,{version,publishedAt:version==='1.6'?'2026-10-23':source.publishedAt,excerpts,sha256:hash(excerpts.join('\n'))});
  if(row.kind==='rule'){
   Object.assign(d,{adminManaged:true,status:'admin-reviewed',sourceUrl:url,sourceLabel:'GW Adepta Sororitas v'+version+' · official changelog supplied by user',sourceIds:[...new Set([...(d.sourceIds||[]),'admin'])],timingOverride:true});
   d.summaryAudit={id:'sororitas-gw-december-2026',sourceUrl:url,provenance:source.provenance,reviewedAt:source.reviewedAt,unresolved:false,summaryHash:hash(d.summary),sourceHash:d.sourceUpdate.sha256,previousRevision:row.revision};
   if(d.targeting)d.targeting.verified=false;
  }
  changes.set(row.key,row);return row;
 }
 function newRule(id,name,summary,units,phase,window,excerpts,extra={}){
  const data={id:id+suffix,name,category:'ability',units,phase,turn:'either',window,timings:[{phase,turn:'either',window}],summary,conditions:[],detachment:'',enhancement:null,expanded:true,referenceOnly:false,leadingUnitRequired:false,...extra};
  const row={key:'rule:'+data.id,kind:'rule',faction,name,data,enabled:true,revision:0};assert.ok(!records.some(r=>r.key===row.key),'Rule already exists: '+row.key);return mark(row,excerpts);
 }
 const commander=newRule('strategic-commander','Strategic Commander',source.strategic,source.recipients,[0],'round',[source.strategic,'Add Strategic Commander to: '+source.recipients.join(', ')+'.'],{conditions:['Only applies if the model with this ability is your Warlord. This triggers at the start of each battle round, not each player’s Command phase.'],targetText:'Your Warlord, if it is Canoness, Canoness with Jump Pack, Intranzia Fraye, Junith Eruita or Morvenn Vahl.',triggerText:'Start of the battle round, if this model is your Warlord.'});
 const tactical=newRule('tactical-leader','Tactical Leader','Once per battle round, per army, when you target this unit with a core Stratagem, reduce the CP cost of that use by 1.',['Canoness','Canoness with Jump Pack','Junith Eruita'],[0,1,2,3,4],'react',[source.tactical,'Replaces Sacred Command on both Canoness datasheets and Fiery Conviction on Junith Eruita.'],{conditions:['Core Stratagems only. The once-per-battle-round allowance is shared across the army, not once for each model.'],targetText:'A unit containing a Canoness, Canoness with Jump Pack or Junith Eruita with Tactical Leader.',triggerText:'When you target this unit with a core Stratagem.'});
 // Neither is a freely activated phase-specific timing question.
 for(const row of [commander,tactical])row.data.timingAudit={id:'sororitas-gw-december-2026',reviewedAt:source.reviewedAt,status:'event-or-passive',quizEligible:false,trigger:row.data.triggerText,timingKeys:row.data.timings.map(t=>JSON.stringify([t.phase,t.turn,t.window])).sort(),reason:'Battle-round trigger or core-Stratagem targeting event; do not invent a unique phase answer.',sources:[{url,sha256:row.data.sourceUpdate.sha256}]};
 for(const id of ['sacred-command','fiery-conviction']){
  const row=get('rule',id+suffix);row.enabled=false;
  row.data.supersededBy=tactical.data.id;row.data.retirementReason='Replaced by Tactical Leader in official Adepta Sororitas v1.7.';
  row.data.timingAudit={...row.data.timingAudit,quizEligible:false,status:'superseded'};changes.set(row.key,row);
 }
 for(const name of source.recipients){
  const original=records.find(r=>r.kind==='unit'&&r.name===name);assert.ok(original,name);const row=structuredClone(original);
  row.data.abilities=row.data.abilities.map(a=>['sacred-command'+suffix,'fiery-conviction'+suffix].includes(a.id)?{...a,id:tactical.data.id}:a);
  row.data.abilities.push({id:commander.data.id});mark(row,[source.strategic,source.tactical]);
 }
 const intervention=get('rule','divine-intervention-hallowed-martyrs'+suffix);
 intervention.data.conditions.push('FAQ: Miracle dice generated when this Character was destroyed can be discarded to pay for its Divine Intervention.');mark(intervention,[source.interventionFAQ]);
 const blinding=get('rule','blinding-radiance-army-of-faith'+suffix);
 blinding.data.summary='Until the end of the phase, attacks targeting the selected unit suffer -1 to Hit. If the selected unit has Jump Pack, friendly ADEPTA SORORITAS Infantry units within 3 inches of it also receive -1 to be hit for the phase.';
 mark(blinding,[source.blinding],'1.6');
 const acts=get('rule','acts-of-faith'+suffix);
 acts.data.conditions.push('Attack-sequence FAQ: choose the substitution before rolling the relevant Hit, Wound or Save dice, or before a single Damage roll. The attacking unit uses it for Hit/Wound/Damage; the target unit uses it for Saves.');mark(acts,[source.miracle,source.attackFAQ],'1.6');
 const relic=get('rule','relics-of-the-matriarchs'+suffix);
 relic.data.conditions.push('FAQ: Ebon Chalice allows a second Act of Faith; it does not allow two Miracle dice to replace two dice in a single roll.');mark(relic,[source.relicFAQ],'1.6');
 const split=newRule('immolator-battle-formations','Immolator · split passengers','At the start of Declare Battle Formations, you may split one Battle Sisters Squad, Dominion Squad or Sisters Novitiate Squad into two units as equal in size as possible. Record each unit’s models and which one may use Cherub (only one, if applicable). One unit must start embarked in this Immolator; the other may embark in another Transport or deploy separately.',['Immolator'],[],'prebattle',[source.immolator],{referenceOnly:true,targetText:'One Battle Sisters Squad, Dominion Squad or Sisters Novitiate Squad from your army; one resulting unit must start in this Immolator.',triggerText:'Start of Declare Battle Formations.'});mark(split,[source.immolator],'1.6');
 const immolator=get('unit','immolator');immolator.data.abilities.push({id:split.data.id});mark(immolator,[source.immolator],'1.6');
 for(const row of changes.values())C.validate(row);
 const after=new Map(records.map(r=>[r.key,r]));for(const row of changes.values())after.set(row.key,row);
 return {changes:[...changes.values()],after:[...after.values()]};
}
module.exports={update,source};
if(require.main===module){
 const [input,out]=process.argv.slice(2);assert.ok(out,'Pass BEFORE_JSON OUTPUT_DIRECTORY');fs.mkdirSync(out,{recursive:true});const before=JSON.parse(fs.readFileSync(input)),result=update(before);
 fs.writeFileSync(out+'/after-preview.json',JSON.stringify(result.after,null,2));
 fs.writeFileSync(out+'/changes.json',JSON.stringify(result.changes,null,2));
 fs.writeFileSync(out+'/source.json',JSON.stringify(source,null,2));
 const entries=result.changes.map(({revision,...r})=>({...r,expectedRevision:revision}));
 fs.writeFileSync(out+'/apply.sql',"begin;\nselect set_config('request.jwt.claim.sub',(select user_id::text from public.site_admins order by user_id limit 1),true);\nset local role authenticated;\nselect count(*) as updated_entries from public.import_rules_catalog($sororitas_december$"+JSON.stringify(entries)+"$sororitas_december$::jsonb);\ncommit;\n");
 console.log(JSON.stringify({changed:entries.length,added:entries.filter(r=>!r.expectedRevision).length,disabled:entries.filter(r=>!r.enabled).length}));
}
