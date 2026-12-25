/* Original study notes for explicit AoS army selections. Community review,
   24 Dec 2026. No points, full profiles, inferred choices or legality automation. */
(function(root){'use strict';
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,''),S='Seraphon',E='Stormcast Eternals';
 const urls={[S]:'https://wahapedia.ru/aos4/factions/seraphon/',[E]:'https://wahapedia.ru/aos4/factions/stormcast-eternals/'};
 const battle={limit:'battle',limitScope:'unit',frequency:'Once per battle, bearer'},you={owner:'you'},end={window:'end'};
 const r=(name,phase,summary,quizEffect,extra={})=>({name,title:name,abilityName:name,id:'aos-selection:'+norm(name),phase,summary,quizEffect,window:phase==='reference'?'reference':'during',owner:'any',frequency:phase==='reference'?'Passive':'Follow Rules of One and printed limits.',cost:null,...extra});
 const stages=[
 ['Destroy the Malefactor','An enemy Hero has been destroyed in this battle.'],
 ['Restore the Astromatrix','A friendly Seraphon unit is wholly within 12 inches of each battlefield corner.'],
 ['Awaken the Ley Lines','At least five spells or prayers from friendly Seraphon have been successfully cast or answered in total this battle.'],
 ['Scour the Corruption','Friendly Seraphon contest terrain you control that is within enemy territory and not within friendly territory.'],
 ['Protect the Realmshaper','Round three or later: a friendly Realmshaper Engine is on the battlefield with no enemies within 6 inches.']
 ].map(([name,summary])=>({name,summary}));
 const catalog={
 [S]:{formations:['Thunderquake Warhost','Brightfang Warhost','Shadowstrike Warhost','Swiftfeather Warhost'],enhancements:[
 r('Chosen Hunter','deployment','Mark an enemy with Health at least this bearer’s. While it survives, friendly Seraphon Infantry wholly within 12 inches gain 2 inches Move. Once it is destroyed, this bearer may be an additional friendly Asterism target.','A marked enemy enables nearby Infantry movement until its destruction, then an extra Asterism target.'),
 r('Arcane Receptivity','reference','Friendly Seraphon wholly within 18 inches may measure Spell, Unbind and Banish range and visibility from this bearer, treating it as caster for other abilities and effects.','Nearby eligible allies can use the bearer as their magical measurement and caster origin.'),
 r('Being of the Stars','reference','Ignore both positive and negative save-roll modifiers for this bearer.','The bearer ignores all save-roll modifiers, including bonuses.'),
 r('Keeper of the Old Ways','reference','Official Scourge of Ghyran wording reacts to declaring Further the Great Plan and allows two different Asterisms instead of one, in addition to the deployment choice. The current guide maps Heed the Stars, not that older named trigger. Keep this as a reference until the matching army-rule context is confirmed; no trigger substitution is inferred.','A matching named army-rule declaration allows an additional Asterism choice.',{referenceOnly:true,sourceReview:'Official effect verified; named-trigger compatibility with the mapped battletome remains unresolved.',quizEligible:false,source:"https://assets.warhammer-community.com/eng_jul25_aos_scourge_of_ghyran_seraphon-znols9ag0w-0uc2pse3au.pdf#page=1",officialReview:{"checkedOn": "2026-12-25", "publication": "Scourge of Ghyran - Seraphon", "updated": "30/07/2025", "page": 1, "url": "https://assets.warhammer-community.com/eng_jul25_aos_scourge_of_ghyran_seraphon-znols9ag0w-0uc2pse3au.pdf#page=1"}}),
 r('Child of the Stars','reference','The first time the bearer would be destroyed, on 3+ prevent destruction and ignore remaining inflicted damage, then heal D3. This protection cannot be attempted again in the battle.','A single destruction check can prevent death and heal the bearer.'),
 r('Chosen of Quetzl','combat','Choose visible friendly non-Monster Skinks wholly within 12 inches that are engaged. On 3+, move them up to 8 inches through combat ranges, finishing outside combat.','An eligible nearby engaged Skink ally can escape combat with a successful check.'),
 r('Arcane Determination','reference','The bearer gains +10 control score while wholly within 12 inches of a friendly manifestation.','Nearby friendly manifestation support grants the bearer a large control bonus.'),
 r('Calm and Collected','end','Reduce both players’ fury levels by the same chosen amount, up to three and not below zero.','A battle-limited choice reduces both players’ fury equally.',{...battle,...you,...end}),
 r('Lord of Space and Time','end','Slann Starmaster only. Choose any number of friendly Seraphon wholly within 12 inches that have not used a Move this turn; gain one stored-time point each. With at least five points, optionally choose up to three visible enemies within 18 inches and halve their Move in your opponent’s next turn; doing so ends this bearer’s use of this ability for the battle.','Eligible stationary allies build a resource that can enable a battle-limited enemy Move penalty.',{...you,...end,bearers:['Slann Starmaster']}),
 r('Coatl Familiar','hero','Choose a visible friendly Seraphon Wizard or Priest wholly within 12 inches. Its next spell or prayer this turn may use an unmodifiable roll of seven. For chanting, ritual points cannot increase that value and remaining ritual points are lost on resolution.','A battle-limited support effect replaces a qualifying magic roll with an unmodifiable seven.',battle),
 r('Crest of Chotec','shooting','Pick a point within 6 inches plus 2 per witnessed asterism. Draw a straight line to the closest part of the bearer’s base. Each crossed friendly or enemy unit rolls D3; on 2+, suffer that amount as mortal damage.','An asterism-scaled line can damage every crossed unit, including allies.',you),
 r('Golden Almanac','movement','If unengaged, reposition the bearer wholly within 9 inches of an edge and more than 9 inches from enemies. Optionally take a visible unengaged friendly Seraphon initially wholly within 12 inches, setting it wholly within 6 inches of the bearer and more than 9 inches from enemies.','A battle-limited reposition can bring an eligible nearby ally, respecting edge and enemy spacing.',{...battle,...you})
 ],lores:[]},
 [E]:{formations:['Sentinels of the Bleak Citadels','Vanguard Wing','Thunderhead Host','Lightning Echelon','Sacrosanct Convocation'],enhancements:[
 r('Shock and Awe','reference','Setup through Scions of the Storm gives the bearer -1 incoming hit this round. A friendly Stormcast unit set up wholly within 12 inches of it through that ability also gains this protection for the round.','The specified reserve arrival grants the bearer and eligible arriving allies hit-roll protection.'),
 r('Envoy of the Heavens','hero','If friendly Stormcast were destroyed in the previous turn, choose visible friendly Stormcast wholly within 12 inches; they gain Ward (5+) until your next turn.','A qualifying allied destruction enables a nearby ally’s Ward (5+).',you),
 r('Staunch Defender','reference','While the bearer contests an objective in friendly territory, friendly Stormcast contesting that objective gain +3 control score.','The bearer supports allied control of the same friendly-territory objective.'),
 r('Legendary Tenacity','reference','On the first event that would destroy this bearer, roll 3+ to prevent destruction, ignore remaining inflicted damage and heal D3.','A single destruction check can prevent death and heal the bearer.'),
 r('Hour of Glory','reference','This bearer may receive Their Finest Hour even if it already used it this battle. Each time selected for it, also gain +5 control score this turn.','The bearer can repeat the named army boost and gains additional control with it.'),
 r('Intense Piety','hero','A visible enemy Wizard or Priest within 18 inches suffers -1 casting and chanting until your next turn on 3+.','A successful check penalises a nearby enemy caster’s magic rolls.',you),
 r('Null Pendant','end','An engaged enemy loses five control score this turn.','A battle-limited effect sharply reduces an engaged enemy’s control score.',{...battle,...end}),
 r('Quicksilver Draught','combat','The bearer gains Strike-first this turn.','A battle-limited effect gives the bearer Strike-first.',battle),
 r('Mirrorshield','reference','Shooting attacks cannot target the bearer unless the attacking model is within 9 inches of it.','Only sufficiently close attacking models may shoot at this bearer.'),
 r('Banner of Sigmar','hero','Choose an objective within 18 inches. Until your next turn, the opponent cannot control it while none of their units contests it.','A battle-limited effect prevents an unattended chosen objective from remaining enemy-controlled.',{...battle,...you}),
 r('Sigil of Morrda','any','For an opposing command or Rampage used by an engaged enemy, on 3+ cancel its effect. It still counts as used and spent CP remain lost.','A successful reaction cancels a qualifying enemy command or Rampage without refunding CP.',{phases:['start','hero','movement','shooting','charge','combat','end'],window:'reaction',trigger:'An opponent declares a command or Rampage for a unit engaged with the bearer.',frequency:'Once per turn, bearer'}),
 r('Beacon of Azyr','hero','A visible friendly Stormcast Wizard or Priest wholly within 12 inches may use an unmodifiable seven for its next spell or prayer this turn. Ritual points cannot modify that roll and are reset to zero after resolution.','A battle-limited support effect supplies an unmodifiable seven for eligible allied magic.',battle),
 r('Pennant of Azyrite Majesty','start','Choose a visible enemy within 18 inches and optionally friendly Stormcast wholly within 12 inches. Spend one rage die; if opponent fury is lower, increase it by one, maximum seven. This turn while visible to the bearer, the enemy has -1 casting/chanting and the ally +1 casting/chanting.','Spend the required resource for opposing magic penalties and optional allied magic bonuses.',{window:'start'}),
 r('Blade of the Six Smiths','combat','Choose one non-Companion melee weapon: halve its Attacks, rounding up, double its Damage and score critical hits on unmodified 3+ this turn.','Trade Attacks for doubled Damage and an improved critical-hit threshold on a chosen weapon.'),
 r('Fractured Astral Jewel','reference','Healing and model-return abilities restore nothing to enemy units within 6 inches of the bearer.','Nearby enemies cannot receive healing or returned models.')
 ],lores:[]}
 };
 const magic=(name,value,summary,clue,kind,extra={})=>r(name,'hero',(kind==='prayerLore'?'Chant ':'Cast ')+value+'. '+summary,clue,{type:kind==='prayerLore'?'Prayer':'Spell',owner:'you',...extra});
 catalog[S].lores=[
 {name:'Lore of Celestial Manipulation',field:'spellLore',role:'wizard',rules:[
 magic('Empower Celestite',7,'Visible friendly Saurus or Kroxigor wholly within 12 inches gain +1 melee Rend this turn. Unlimited.','An eligible nearby ally gains melee Rend.','spellLore'),
 magic('Celestial Reinforcements',7,'Replace destroyed friendly non-Hero, non-Monster Seraphon at half models, rounded up, wholly within 12 inches of the caster and more than 9 inches from enemies. Subtract one from casting in the enemy turn.','Replace an eligible destroyed ally at half strength with the required spacing.','spellLore'),
 magic('Comet’s Call',6,'Choose a point within 18 inches of the caster. Every enemy within 3 inches of it takes D3 mortal damage.','A selected point generates clustered enemy mortal damage.','spellLore')
 ]},
 {name:'Prayers to The Old Ones',field:'prayerLore',role:'priest',rules:[
 magic('Bite of Chotec',4,'Visible friendly Seraphon wholly within 12 inches gain melee Crit (2 Hits) until your next hero phase. On chanting 8+, choose a second eligible target. Unlimited.','Eligible allies gain melee Crit (2 Hits), with a second target on an enhanced chant.','prayerLore'),
 magic('Speed of Huanchi',4,'Visible friendly Skinks wholly within 12 inches, unengaged and not set up this turn, move 5 inches without entering combat; on chanting 7+, move 8 instead. They count as having Run this turn.','An eligible nearby Skink ally gains a safe move and counts as running, with more distance on an enhanced chant.','prayerLore'),
 magic('Teachings of Tepok',3,'Visible friendly Seraphon wholly within 12 inches ignore incoming Charge (+1 Damage) while contesting an objective you control until the next turn starts. On chanting 7+, ignore all incoming weapon abilities except Companion instead.','Controlled-objective position grants a defensive weapon-ability exception, strengthened by an enhanced chant.','prayerLore')
 ]}];
 catalog[E].lores=[
 {name:'Lore of the Storm',field:'spellLore',role:'wizard',rules:[
 magic('Lightning Blast',5,'The closest visible enemy not already targeted by this ability this turn takes D3 mortal damage; choose among equally close eligible enemies. Unlimited.','Damage the closest eligible visible enemy, respecting the shared target restriction.','spellLore'),
 magic('Thundershock',6,'A visible enemy within 12 inches has -1 to wound rolls until your next turn.','A selected nearby enemy suffers a wound-roll penalty.','spellLore'),
 magic('Starfall',7,'Visible enemy Infantry or Cavalry within 18 inches roll one fewer charge die, minimum one, until your next turn.','Eligible enemy Infantry or Cavalry lose a charge die within the one-die floor.','spellLore')
 ]},
 {name:'Prayers of the Stormhosts',field:'prayerLore',role:'priest',rules:[
 magic('Healing Storm',4,'Heal D3 to visible friendly Stormcast wholly within 12 inches. On chanting 8+, instead heal D3 to each eligible ally in that range. Unlimited.','Heal a nearby ally, expanding to every eligible nearby ally on an enhanced chant.','prayerLore'),
 magic('Bless Weapons',6,'Visible friendly Stormcast Infantry wholly within 12 inches gain +1 melee Attack until your next turn. On chanting 12+, affect all visible friendly Stormcast wholly within 12 inches instead.','Eligible Infantry gain melee Attacks, expanding to the nearby army on an enhanced chant.','prayerLore'),
 magic('Translocation',4,'Reposition visible friendly Stormcast wholly within 12 inches more than 9 inches from enemies. On chanting 8+, it also gains -1 incoming hit for this round.','Reposition a nearby ally away from enemies, with protective hit modifiers on an enhanced chant.','prayerLore')
 ]},
 {name:'Manifestations of the Storm',field:'manifestationLore',role:'wizard',partial:true,rules:[
 magic('Summon Dais Arcanum',6,'Requires no friendly Dais on the battlefield. Choose friendly Stormcast Infantry Hero without Fly wholly within 12 inches. Set the Dais within half an inch of that Hero, visible to the caster and unengaged, then place the Hero on its platform. Consult its separate warscroll for its abilities.','Summon the specified platform for an eligible non-flying allied Infantry Hero.','manifestationLore'),
 magic('Summon Celestian Vortex',6,'Requires no friendly Vortex on the battlefield. Set one up wholly within 18 inches of the caster and more than 9 inches from enemies. Its own warscroll abilities are reference-only.','Summon the specified manifestation with the required caster and enemy spacing.','manifestationLore'),
 magic('Summon Everblaze Comet',8,'Requires no friendly Comet on the battlefield. Set one up wholly within 18 inches of the caster. Its own warscroll abilities are reference-only.','Summon the specified manifestation near the caster.','manifestationLore')
 ]}];

 const roles={
  "Lord Kroak": [
    "wizard"
  ],
  "Slann Starmaster": [
    "wizard"
  ],
  "Skink Oracle on Troglodon": [
    "priest"
  ],
  "Skink Starpriest": [
    "priest"
  ],
  "Skink Starseer": [
    "priest"
  ],
  "Ionus Cryptborn, Warden of Lost Souls": [
    "priest"
  ],
  "Krondys, Son of Dracothion": [
    "wizard"
  ],
  "Iridan the Witness": [
    "priest"
  ],
  "Lord-Relictor": [
    "priest"
  ],
  "Lord-Veritant": [
    "priest"
  ],
  "Knight-Arcanum": [
    "wizard"
  ],
  "Knight-Relictor": [
    "priest"
  ]
};
 const roleFactions={"Lord Kroak":"Seraphon","Slann Starmaster":"Seraphon","Skink Oracle on Troglodon":"Seraphon","Skink Starpriest":"Seraphon","Skink Starseer":"Seraphon","Ionus Cryptborn, Warden of Lost Souls":"Stormcast Eternals","Krondys, Son of Dracothion":"Stormcast Eternals","Iridan the Witness":"Stormcast Eternals","Lord-Relictor":"Stormcast Eternals","Lord-Veritant":"Stormcast Eternals","Knight-Arcanum":"Stormcast Eternals","Knight-Relictor":"Stormcast Eternals"};
 const extra=typeof module!=='undefined'&&module.exports?require('./aos-faction-selections.js'):root.WarPlannerAosFactionSelections;
 if(extra){Object.assign(catalog,extra.catalog);Object.assign(urls,extra.urls);}
 const index=typeof module!=='undefined'&&module.exports?require('./aos-unit-index.js'):root.WarPlannerAosUnitIndex;
 const loreChoices=f=>[...(catalog[f]?.lores||[]),...(supports(f)?extra?.universalLores||[]:[])];
 const regiment=extra?.importRegiment;
 function regimentMembers(a,g){return regiment&&regiment.hosts.includes(a.faction)&&g?.kind==='regiment-of-renown'&&norm(g.name)===norm(regiment.name)?a.units.filter(u=>u.groupId===g.id&&Object.hasOwn(regiment.units,u.name)):[];}
 function importedUnitRows(a,u){const row=index?.unit(a.faction,u.name);if(row?.compatibilityReview){return ['Volcanic Blood','Fire, Blood and Vengeance','Seeing Red','Battle Damaged'].map(name=>r(name,'reference',{'Volcanic Blood':'Combat save rolls of 1 cause one mortal damage to the attacker after its Fight.','Fire, Blood and Vengeance':'Choose a friendly Auric Runefather on Magmadroth during deployment; this unit’s melee weapons, including Companions, gain one Damage while that target is in combat, damaged or destroyed.','Seeing Red':'In either combat phase, once per turn for the army, spend a rage die; raise lower opposing fury by one, to seven at most. Choose +1 Companion melee Attack, one healing check per fury on 4+, or Ward (5+) for the turn.','Battle Damaged':'At ten or more allocated damage, the Claws and Horns Attacks characteristic becomes four.'}[name],'',{id:'aos-import-coverage:legacy-runeson:'+norm(name),type:'Unit ability',referenceOnly:true,quizEligible:false,source:row.sourceUrl,sourceReview:row.compatibilityReview}));}if(!regiment||!index?.allowed(a,u))return null;const g=(a.groups||[]).find(g=>g.id===u.groupId);return regimentMembers(a,g).some(m=>m.id===u.id)?regiment.units[u.name]:null;}
 function regimentCards(a){const out=[];for(const g of a.groups||[]){const members=regimentMembers(a,g);if(!members.length)continue;for(const row of regiment.rules){const caster=members.find(u=>u.name==='Runewright');if(row.type==='Spell'&&!caster)continue;const c=decorated({...row,summary:row.summary+' Applies only to '+regiment.name+'.',...(row.type==='Spell'?{unitId:caster.id,unitName:caster.name,unitLabel:caster.name}:{}),regimentId:g.id},a.faction);c.key=row.id+':'+g.id;out.push(c);}}return out;}
 const redactionNames=[...(regiment?.rules||[]),...Object.values(regiment?.units||{}).flat()].map(r=>r.abilityName||r.name);
 const rolesByFaction={...(extra?.rolesByFaction||{}),...Object.fromEntries(Object.entries(roles).map(([name,value])=>[roleFactions[name]+':'+name,value]))};
 function roleChoices(f,u){return [...new Set(enhancementNames(u.enhancement).map(n=>enhancement(f,n)).filter(r=>r&&!r.referenceOnly).flatMap(r=>r.choiceRoles||[]))];}
 function unitRoles(f,u,a){const native=rolesByFaction[f+':'+u.name]||[],chosen=a?.selections?.bearerRoles?.[u.id];return [...new Set([...native,...enhancementNames(u.enhancement).map(n=>enhancement(f,n)).filter(r=>r&&!r.referenceOnly&&r.grantsRole).map(r=>r.grantsRole),...(chosen&&!native.length&&roleChoices(f,u).includes(chosen)?[chosen]:[])])];}
 function hasCaster(a,role){return a.units.some(u=>!index?.unit(a.faction,u.name)?.requiredGroup&&!index?.unit(a.faction,u.name)?.compatibilityReview&&unitRoles(a.faction,u,a).includes(role));}
 const loreNames=value=>[...new Map(String(value||'').split(/[\n;·]+/).map(v=>v.trim()).filter(Boolean).map(v=>[norm(v),v])).values()];
 const supports=f=>Object.hasOwn(catalog,f),blank=()=>({greatPlan:[],spellLore:'',prayerLore:'',manifestationLore:''});
 function read(a){return {...blank(),...(a.selections||{}),greatPlan:Array.isArray(a.selections?.greatPlan)?[...a.selections.greatPlan]:[]};}
 function find(a,field,value){if(!supports(a.faction))return null;return field==='greatPlan'&&a.faction===S?stages.find(s=>norm(s.name)===norm(value)):loreChoices(a.faction).find(l=>l.field===field&&[l.name,...(l.aliases||[])].some(n=>norm(n)===norm(value)));}
 function enhancement(f,value){return supports(f)?catalog[f].enhancements.find(r=>norm(r.name)===norm(value)):null;}
 const cleanName=t=>t.trim().replace(/^(?:Enhancements?|Artefacts?(?: of Power)?|Heroic Traits?|Mount Traits?|Great Endrinworks?):\s*/i,'');
 const bearerAllowed=(rule,u)=>(!rule.bearers||rule.bearers.includes(u.name))&&!(rule.excludedBearers||[]).includes(u.name);
 const enhancementNames=text=>String(text||'').split(/[\n;·]+/).flatMap(token=>{const whole=cleanName(token);return Object.values(catalog).some(c=>c.enhancements.some(r=>norm(r.name)===norm(whole)))?[whole]:whole.split(',').map(cleanName);}).filter(Boolean);
 function conflictingVersions(rows){const groups=new Map();for(const row of rows.filter(Boolean)){if(!row.versionGroup)continue;if(!groups.has(row.versionGroup))groups.set(row.versionGroup,new Set());groups.get(row.versionGroup).add(row.name);}return new Set([...groups].filter(([,names])=>names.size>1).map(([group])=>group));}
 function loreConflicts(a,field){return conflictingVersions(loreNames(read(a)[field]).map(name=>find(a,field,name)));}
 function enhancementConflicts(f,u){return conflictingVersions(enhancementNames(u.enhancement).map(n=>enhancement(f,n)));}
 function selectionCosts(a){return (Array.isArray(a.selections?.costs)?a.selections.costs:[]).filter(r=>r&&['spellLore','prayerLore','manifestationLore'].includes(r.field)&&typeof r.name==='string'&&Number.isInteger(r.points)&&r.points>=0).map(r=>({...r,selected:loreNames(read(a)[r.field]).some(n=>norm(n)===norm(r.name))}));}
 function setSelectionCost(a,field,name,value,strict=true){a.selections||=blank();a.selections.costs||=[];const existing=a.selections.costs.find(r=>r.field===field&&norm(r.name)===norm(name));if(value===''){a.selections.costs=a.selections.costs.filter(r=>r!==existing);return;}const points=Number(value);if(strict&&(!Number.isInteger(points)||points<0||points>10000))throw Error('Lore points must be a whole number from 0 to 10,000.');if(existing)existing.points=points;else a.selections.costs.push({field,name,points});}
 function validate(a){if(a.selections===undefined)return;if(!a.selections||typeof a.selections!=='object'||Array.isArray(a.selections))throw Error('Review the army selections.');const s=read(a);if(a.selections.battleTactics!==undefined&&(typeof a.selections.battleTactics!=='string'||a.selections.battleTactics.length>1000))throw Error('Review the battle tactic cards.');if(a.selections.costs!==undefined){if(!Array.isArray(a.selections.costs)||a.selections.costs.length>30)throw Error('Review the selected lore points.');const seen=new Set();for(const r of a.selections.costs){if(!r||!['spellLore','prayerLore','manifestationLore'].includes(r.field)||typeof r.name!=='string'||!r.name.trim()||r.name.length>300||!Number.isInteger(r.points)||r.points<0||r.points>10000)throw Error('Review the selected lore points.');const key=r.field+':'+norm(r.name);if(seen.has(key))throw Error('A selected lore has more than one recorded cost.');seen.add(key);}}if(!Array.isArray(a.selections.greatPlan||[])||s.greatPlan.length>10||s.greatPlan.some(v=>typeof v!=='string'||v.length>160))throw Error('Review the Great Plan stages.');if(a.selections.bearerRoles!==undefined){const roles=a.selections.bearerRoles;if(!roles||typeof roles!=='object'||Array.isArray(roles)||Object.keys(roles).length>200||Object.entries(roles).some(([id,v])=>id.length>160||!['wizard','priest'].includes(v)))throw Error('Review the selected bearer roles.');}for(const k of ['spellLore','prayerLore','manifestationLore'])if(typeof s[k]!=='string'||s[k].length>300)throw Error('Review the selected lore.');}
 function warnings(a){if(!supports(a.faction))return [];const s=read(a),out=[];for(const u of a.units){const c=index?.unit(a.faction,u.name);if(c?.requiredGroup&&u.enhancement)out.push(u.name+' — Regiments of Renown cannot receive host-army enhancements.');if(c?.compatibilityReview)out.push(u.name+' — '+c.compatibilityReview);if(c?.requiredGroup&&!index.allowed(a,u))out.push(u.name+' — native rules require explicit membership of '+c.requiredGroup+'.');}for(const row of selectionCosts(a))if(!row.selected)out.push(row.name+' — its recorded '+row.points+' points are not counted because this lore is no longer selected.');for(const field of ['spellLore','prayerLore','manifestationLore'])for(const name of loreConflicts(a,field))out.push(name+' — more than one published version is selected. Choose one version; their effects are reference-only until corrected.');for(const u of a.units)for(const name of enhancementConflicts(a.faction,u))out.push(u.name+': '+name+' — choose one published enhancement version; the alternatives are reference-only until corrected.');
  if(a.battleFormation&&!catalog[a.faction].formations.some(n=>norm(n)===norm(a.battleFormation)))out.push(a.battleFormation+' — formation not reviewed; retained for reference.');
  if(a.faction===S&&new Set(s.greatPlan.map(norm)).size!==3)out.push('Choose three different Great Plan stages before playing.');
  for(const n of s.greatPlan)if(!find(a,'greatPlan',n))out.push(n+' — Great Plan stage not reviewed; retained for reference.');
  for(const k of ['spellLore','prayerLore','manifestationLore'])for(const name of loreNames(s[k])){const l=find(a,k,name);if(!l)out.push(name+' — lore not reviewed; retained for reference.');else{if(l.sourceReview)out.push(l.name+' — '+l.sourceReview);if(l.partial)out.push(l.name+' — summoning is reviewed; manifestations’ own warscroll abilities remain reference-only.');if(!hasCaster(a,l.role))out.push(l.name+' — no indexed '+l.role+' found; check caster eligibility before using it.');}}
  for(const u of a.units){const choices=roleChoices(a.faction,u),chosen=a.selections?.bearerRoles?.[u.id];if(choices.length&&!(rolesByFaction[a.faction+':'+u.name]||[]).length&&!choices.includes(chosen))out.push(u.name+' — choose Wizard or Priest for its selected role-granting enhancement.');if(chosen&&!choices.includes(chosen))out.push(u.name+' — recorded magical role has no matching reviewed enhancement; it is not applied.');}for(const u of a.units)for(const n of enhancementNames(u.enhancement)){const r=enhancement(a.faction,n);if(r?.excludedBearers?.includes(u.name))out.push(u.name+': '+n+' — the printed bearer restriction excludes this unit.');if(r?.bearers&&!r.bearers.includes(u.name))out.push(u.name+': '+n+' — this entry requires '+r.bearers.join(' or ')+'.');if(r?.conditionalRole||r?.conditionalRoles)out.push(u.name+': '+n+' — confirm the chosen or temporary magical role. It is not treated as a permanent caster keyword.');if(!r||r.referenceOnly)out.push(u.name+': '+n+' — '+(r?.sourceReview||'enhancement not reviewed; retained for reference.'));}
  if(/General['’]s Handbook.*20\d\d/i.test(a.battlepack||'')){const y=Number(a.battlepack.match(/20\d\d/)[0]);if(y<2026)out.push('The export names an older battlepack ('+a.battlepack+'); confirm it against the rules you intend to play.');}
  return [...new Set(out)];
 }
 function described(a){if(!supports(a.faction))return [];const s=read(a);return [{label:'Battle tactic cards',value:s.battleTactics||''},{label:'Recorded lore points',value:selectionCosts(a).filter(r=>r.selected).map(r=>r.name+': '+r.points+' points').join(' · ')},{label:'Great Plan',value:s.greatPlan.join(' · ')},...['spellLore','prayerLore','manifestationLore'].map(k=>({label:{spellLore:'Spell lore',prayerLore:'Prayer lore',manifestationLore:'Manifestation lore'}[k],value:s[k]}))].filter(r=>r.value);}
 function decorated(row,f){return {type:'Enhancement',cost:null,trigger:'Confirm the printed trigger and bearer/caster eligibility.',target:'Check the selected rule’s targets.',duration:'As stated in the summary.',source:urls[f],...row,faction:f,key:row.id};}
 function cards(a){if(!supports(a.faction))return [];const s=read(a),out=(catalog[a.faction].formationRules||[]).filter(r=>norm(r.formation)===norm(a.battleFormation)).map(r=>decorated(r,a.faction));
  if(a.faction===S)for(const name of [...new Map(s.greatPlan.map(n=>[norm(n),n])).values()]){const stage=find(a,'greatPlan',name);if(stage)out.push(decorated(r(stage.name,'start',stage.summary+' If met and not previously completed, use Heed the Stars to complete this stage and witness an asterism.','',{type:'Army selection',stageCompletion:true,quizEligible:false,window:'start',limit:'battle',frequency:'Each selected stage once per battle'}),a.faction));}
  for(const k of ['spellLore','prayerLore','manifestationLore'])for(const name of loreNames(s[k])){const l=find(a,k,name);if(!l)continue;const conflict=l.versionGroup&&loreConflicts(a,k).has(l.versionGroup),eligible=hasCaster(a,l.role)&&!conflict;for(const rule of l.rules)out.push(decorated({...rule,summary:(rule.manifestation?'Only while your summoned '+rule.manifestation+' is on the battlefield. ':'Choose an eligible friendly '+l.role+'. ')+rule.summary,...(!(eligible||rule.manifestation&&!conflict)?{phase:'reference',window:'reference',referenceOnly:true,sourceReview:conflict?'Choose one published lore version.':'No indexed eligible caster found.'}:{})},a.faction));}
  for(const u of a.units)for(const name of [...new Map(enhancementNames(u.enhancement).map(n=>[norm(n),n])).values()]){const rule=enhancement(a.faction,name);if(!rule)continue;const row=decorated({...rule,...(!!index?.unit(a.faction,u.name)?.requiredGroup||!bearerAllowed(rule,u)||(rule.versionGroup&&enhancementConflicts(a.faction,u).has(rule.versionGroup))?{phase:'reference',window:'reference',referenceOnly:true,sourceReview:'Check the printed bearer restriction.'}:{}),unitId:u.id,unitName:u.name,unitLabel:u.name+(a.units.filter(v=>v.name===u.name).length>1?' '+(a.units.filter(v=>v.name===u.name).findIndex(v=>v.id===u.id)+1):'')},a.faction);row.key=rule.id+':'+u.id;if(rule.limitScope==='unit')row.limitId=rule.id+':'+u.id;out.push(row);}
  out.push(...regimentCards(a));return out;
 }
 function studyCards(f){if(!supports(f))return [];return [...(catalog[f].formationRules||[]),...catalog[f].enhancements,...loreChoices(f).flatMap(l=>l.rules)].map(r=>decorated(r,f));}
 const api={redactionNames,loreChoices,importedUnitRows,regimentCards,regimentMembers,selectionCosts,setSelectionCost,enhancementConflicts,bearerAllowed,rolesByFaction,roleChoices,unitRoles,loreNames,reviewedOn:'2026-12-24',catalog,stages,roles,supports,blank,read,find,enhancement,enhancementNames,validate,warnings,described,cards,studyCards};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.WarPlannerAosSelections=api;
})(typeof globalThis!=='undefined'?globalThis:this);
