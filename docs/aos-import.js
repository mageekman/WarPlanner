/* GW AoS text exports: preserve provided values and keep missing model counts unknown. */
(function(root){'use strict';
 const node=typeof module!=='undefined'&&module.exports,C=node?require('./aos-list-core.js'):root.WarPlannerAosListCore,I=node?require('./aos-unit-index.js'):root.WarPlannerAosUnitIndex,S=node?require('./aos-army-selections.js'):root.WarPlannerAosSelections;
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 function points(s){if(!/^\d+(?:[,.]\d{3})*$/.test(s))throw Error('Review the points format in this export.');const n=Number(s.replace(/[,.]/g,''));if(!Number.isSafeInteger(n)||n<0||n>10000)throw Error('Points must be between 0 and 10,000.');return n;}
 function parse(raw){
  if(typeof raw!=='string'||raw.length>100000)throw Error('Paste a text export of no more than 100,000 characters.');
  const clean=raw.replace(/^\uFEFF/,'').replace(/\\\r?\n/g,'\n').replace(/&#x20;|&#32;|&nbsp;/gi,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/\u00a0/g,' '),lines=clean.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const header=lines[0]?.match(/^(.+?)\s+(\d+(?:[,.]\d{3})*)\s*\/\s*(\d+(?:[,.]\d{3})*)\s*(?:pts\.?|points)\s*$/i);
  if(!header)throw Error('Paste the full GW AoS app text export, starting with its list name and used/limit points.');
  const factionText=String(lines[1]||'').replace(/^(?:Army\s+)?Faction\s*:\s*/i,''),faction=C.factions.find(f=>norm(f)===norm(factionText));
  if(!faction)throw Error('This AoS pilot supports exports for: '+C.factions.join(', ')+'.');
  const army=C.newArmy(faction),warnings=[],notes=[];army.name=header[1].trim();army.limit=points(header[3]);army.importedPoints=points(header[2]);army.origin='aos-gw-import';army.originalExport=raw;army.version='GW AoS app text export';
  let regiment='',current=null,terrain=false,formationRead=false,footer=false,selectionSection=null,renown=false,group=null;
  function add(name,value,models=null,reinforced=false){if(army.units.length>=200)throw Error('Import no more than 200 unit entries.');name=name.trim();const match=I.match(army,name,group?.id);current={id:'aos-import-unit-'+(army.units.length+1),name:match?.name||name,catalogUnitId:match?.id||null,points:value,modelCount:models,regiment,enhancement:'',notes:'',general:false,reinforced,...(group?{groupId:group.id}:{}),...(terrain?{unitType:'faction-terrain'}:{})};army.units.push(current);selectionSection=null;}
  function selection(field,value){army.selections||=S.blank();const paid=field!=='greatPlan'&&value.match(/^(.+?)\s*\(\s*(\d+(?:[,.]\d{3})*)\s*(?:points|pts\.?)\s*\)$/i),label=paid?paid[1].trim():value,match=S?.find(army,field,label),name=match?.name||label;if(field==='greatPlan'){if(!army.selections.greatPlan.some(v=>norm(v)===norm(name)))army.selections.greatPlan.push(name);}else{const names=S.loreNames(army.selections[field]);if(!names.some(v=>norm(v)===norm(name)))army.selections[field]=[...names,name].join(' · ');if(paid){const cost=points(paid[2]),existing=S.selectionCosts(army).find(r=>r.field===field&&norm(r.name)===norm(name));if(existing&&existing.points!==cost)throw Error('This lore has conflicting stated points. Review the export.');S.setSelectionCost(army,field,name,cost);}}}
  for(let i=2;i<lines.length;i++){
   const line=lines[i];
   if(/^Created with Warhammer Age of Sigmar:\s*The App\.?$/i.test(line)){footer=true;current=null;selectionSection=null;continue;}
   if(/^App:\s*.+\|\s*Data:\s*.+$/i.test(line)){army.version='GW AoS app · '+line;continue;}
   if(footer){notes.push(line);continue;}
   if(/^Drops:\s*\d+$/i.test(line)){army.drops=Number(line.match(/\d+/)[0]);selectionSection=null;continue;}
   if(/^(?:General['’]s Handbook\b|Battlepack:)/i.test(line)){army.battlepack=line.replace(/^Battlepack:\s*/i,'');selectionSection=null;continue;}
   const tactics=line.match(/^Battle Tactic(?: Cards|s)?\s*[:–—-]\s*(.*)$/i);if(tactics){army.selections||=S.blank();army.selections.battleTactics=tactics[1].trim();notes.push(line);selectionSection=null;current=null;continue;}
   if(/^Regiments? of Renown:?$/i.test(line)){regiment='Regiments of Renown';renown=true;group=null;current=null;terrain=false;selectionSection=null;formationRead=true;continue;}
   const formation=line.match(/^Battle Formation\s*[:–—-]\s*(.+)$/i);if(formation){army.battleFormation=formation[1];formationRead=true;current=null;selectionSection=null;continue;}
   const section=line.match(/^(Spell Lore|Prayer Lore|Manifestation Lore|Interpret(?:ation of)? the Great Plan)\s*(?:[:–—-]\s*(.*))?$/i);
   if(section){selectionSection=/^Spell/i.test(section[1])?'spellLore':/^Prayer/i.test(section[1])?'prayerLore':/^Manifestation/i.test(section[1])?'manifestationLore':'greatPlan';current=null;terrain=false;renown=false;group=null;notes.push(line);if(section[2]){selection(selectionSection,section[2]);selectionSection=null;}continue;}
   if(/^(?:General['’]s Regiment|Regiment\s+\d+|Auxiliary Units|Auxiliaries|Faction Terrain):?$/i.test(line)){regiment=line.replace(/:$/,'');renown=false;group=null;terrain=/^Faction Terrain$/i.test(regiment);current=null;selectionSection=null;formationRead=true;continue;}
   const bullet=line.match(/^[•◦▪*\-]\s*(.+)$/);
   if(bullet){const value=bullet[1].trim();if(selectionSection){selection(selectionSection,value);notes.push(line);}else if(current){if(/^General$/i.test(value))current.general=true;else if(/^Reinforced$/i.test(value))current.reinforced=true;else{current.notes+=(current.notes?'\n':'')+value;const priced=/\s[-–—]\s*\(\s*\d+(?:[,.]\d{3})*\s*\)\s*(?:Points|pts\.?)\s*$/i.test(value),explicit=/^(?:Enhancements?|Artefacts?(?: of Power)?|Heroic Traits?|Mount Traits?|Great Endrinworks?):\s*\S/i.test(value),named=(S?.cleanEnhancementName?S.cleanEnhancementName(value):value.replace(/^(?:Enhancements?|Artefacts?(?: of Power)?|Heroic Traits?|Mount Traits?|Great Endrinworks?):\s*/i,'')).replace(/\s*[-–—]\s*\(\s*\d+(?:[,.]\d{3})*\s*\)\s*(?:Points|pts\.?)\s*$/i,''),role=named.match(/^(.*?)\s*\((Wizard|Priest)\)$/i),base=role&&S?.enhancement(faction,role[1]),match=base?.choiceRoles?.includes(role[2].toLowerCase())?base:S?.enhancement(faction,named);if(explicit||match||priced)current.enhancement+=(current.enhancement?' · ':'')+(match?.name||(priced?named:value));if(base&&match===base){army.selections||=S.blank();army.selections.bearerRoles||={};army.selections.bearerRoles[current.id]=role[2].toLowerCase();}}}else notes.push(line);continue;}
   if(selectionSection){selection(selectionSection,line);notes.push(line);continue;}
   const unit=line.match(/^(?:(\d+)\s*[x×]\s+)?(.+?)\s*\(\s*(\d+(?:[,.]\d{3})*)\s*(?:pts\.?|points)?\s*\)(?:\s*(?:[-–—]\s*|\(\s*)?Reinforced\)?)?$/i);
   if(unit&&renown){army.groups||=[];if(army.groups.length>=30)throw Error('Import no more than 30 Regiments of Renown.');group={id:'aos-import-group-'+(army.groups.length+1),name:unit[2].trim(),kind:'regiment-of-renown',points:points(unit[3])};army.groups.push(group);regiment='Regiments of Renown · '+group.name;current=null;continue;}
   if(unit){const name=unit[2].replace(/\s*\(Reinforced\)\s*$/i,''),reinforced=/Reinforced\)?$/i.test(line)||/\(Reinforced\)\s*$/i.test(unit[2]);add(name,points(unit[3]),unit[1]?Number(unit[1]):null,reinforced);formationRead=true;continue;}
   const knownLore=S?.supports(faction)&&S.catalog[faction].lores.find(l=>norm(l.name)===norm(line));if(knownLore){selection(knownLore.field,line);notes.push(line);current=null;selectionSection=null;terrain=false;continue;}
   if(renown&&group){add(line,null);continue;}
   if(terrain){add(line,null);continue;}
   if(regiment&&I.units.concat(I.alliedUnits||[]).some(u=>u.faction===faction&&[u.name,...(u.aliases||[])].some(n=>norm(n)===norm(line)))){add(line,null);continue;}
   if(!formationRead){army.battleFormation=line;formationRead=true;continue;}
   current=null;notes.push(line);
  }
  if(!army.units.length)throw Error('No unit entries were found. Include the regiments and units in the text export.');
  if(S?.supports(faction)){const canonical=S.catalog[faction].formations.find(n=>norm(n)===norm(army.battleFormation));if(canonical)army.battleFormation=canonical;}
  army.notes=notes.join('\n');army.points=C.totals(army).points;
  const total=C.totals(army);if(total.unknownModels)warnings.push('The export does not state model counts for '+total.unknownModels+' entries. They remain unknown; enter them if you know them.');
  if(army.groups?.length)warnings.push('Regiments of Renown use their stated group totals; member points remain unallocated and are not counted again. Check allied eligibility and native rule coverage.');
  if(total.unknown)warnings.push('Points are not stated for '+total.unknown+' entries, including unpriced terrain. No cost has been guessed.');
  const unlisted=army.units.filter(u=>!u.catalogUnitId).length;if(unlisted)warnings.push(unlisted+' unit entries are outside the starter index. They have been kept for review.');
  if(army.points!==army.importedPoints)warnings.push('The export header says '+army.importedPoints+' points; the recorded units, group totals and selected lore costs add up to '+army.points+'. Review the original export.');
  if(army.units.filter(u=>u.general).length>1)warnings.push('More than one general is marked. Select one before saving.');
  warnings.push(...(S?.warnings(army)||[]));
  const generals=army.units.filter(u=>u.general);if(generals.length>1){const checked=structuredClone(army);checked.units.forEach(u=>u.general=false);C.validate(checked);}else C.validate(army);
  return {army,warnings:[...new Set(warnings)]};
 }
 const api={parse};if(node)module.exports=api;else root.WarPlannerAosImport=api;
})(typeof window!=='undefined'?window:globalThis);
