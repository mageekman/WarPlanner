/* GW AoS text exports: preserve provided values and keep missing model counts unknown. */
(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports,C=node?require('./aos-list-core.js'):root.WarPlannerAosListCore,I=node?require('./aos-unit-index.js'):root.WarPlannerAosUnitIndex;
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
  let regiment='',current=null,terrain=false,formationRead=false,footer=false;
  function add(name,value,models=null,reinforced=false){if(army.units.length>=200)throw Error('Import no more than 200 unit entries.');name=name.trim();const match=I.units.find(u=>u.faction===faction&&[u.name,...(u.aliases||[])].some(label=>norm(label)===norm(name)));current={id:'aos-import-unit-'+(army.units.length+1),name:match?.name||name,catalogUnitId:match?.id||null,points:value,modelCount:models,regiment,enhancement:'',notes:'',general:false,reinforced,...(terrain?{unitType:'faction-terrain'}:{})};army.units.push(current);}
  for(let i=2;i<lines.length;i++){
   const line=lines[i];
   if(/^Created with Warhammer Age of Sigmar:\s*The App\.?$/i.test(line)){footer=true;current=null;continue;}
   if(/^App:\s*.+\|\s*Data:\s*.+$/i.test(line)){army.version='GW AoS app · '+line;continue;}
   if(/^Drops:\s*\d+$/i.test(line)){army.drops=Number(line.match(/\d+/)[0]);continue;}
   if(/^(?:General['’]s Handbook\b|Battlepack:)/i.test(line)){army.battlepack=line.replace(/^Battlepack:\s*/i,'');continue;}
   if(/^(?:General['’]s Regiment|Regiment\s+\d+|Auxiliary Units|Auxiliaries|Faction Terrain):?$/i.test(line)){regiment=line.replace(/:$/,'');terrain=/^Faction Terrain$/i.test(regiment);current=null;formationRead=true;continue;}
   const bullet=line.match(/^[•◦▪*\-]\s*(.+)$/);
   if(bullet){const value=bullet[1].trim();if(current){if(/^General$/i.test(value))current.general=true;else if(/^Reinforced$/i.test(value))current.reinforced=true;else{current.notes+=(current.notes?'\n':'')+value;if(/^(?:Enhancements?|Artefacts?(?: of Power)?|Heroic Traits?):\s*\S/i.test(value))current.enhancement+=(current.enhancement?' · ':'')+value;}}else notes.push(line);continue;}
   const unit=line.match(/^(?:(\d+)\s*[x×]\s+)?(.+?)\s*\(\s*(\d+(?:[,.]\d{3})*)\s*(?:pts\.?|points)?\s*\)(?:\s*[-–]\s*(Reinforced))?$/i);
   if(unit&&!footer){const name=unit[2].replace(/\s*\(Reinforced\)\s*$/i,''),reinforced=!!unit[4]||/\(Reinforced\)\s*$/i.test(unit[2]);add(name,points(unit[3]),unit[1]?Number(unit[1]):null,reinforced);formationRead=true;continue;}
   if(terrain&&!footer){add(line,null);continue;}
   if(regiment&&!footer&&I.units.some(u=>u.faction===faction&&norm(u.name)===norm(line))){add(line,null);continue;}
   if(!formationRead&&!footer){army.battleFormation=line.replace(/^Battle Formation:\s*/i,'');formationRead=true;continue;}
   current=null;notes.push(line);
  }
  if(!army.units.length)throw Error('No unit entries were found. Include the regiments and units in the text export.');
  army.notes=notes.join('\n');army.points=C.totals(army).points;
  const total=C.totals(army);if(total.unknownModels)warnings.push('The export does not state model counts for '+total.unknownModels+' entries. They remain unknown; enter them if you know them.');
  if(total.unknown)warnings.push('Points are not stated for '+total.unknown+' entries, including unpriced terrain. No cost has been guessed.');
  const unlisted=army.units.filter(u=>!u.catalogUnitId).length;if(unlisted)warnings.push(unlisted+' unit entries are outside the starter index. They have been kept for review.');
  if(army.points!==army.importedPoints)warnings.push('The export header says '+army.importedPoints+' points; the entries with stated costs add up to '+army.points+'. Review the original export.');
  if(army.units.filter(u=>u.general).length>1)warnings.push('More than one general is marked. Select one before saving.');
  // Multiple-general selections remain reviewable, but all other roster fields must validate.
  const generals=army.units.filter(u=>u.general);if(generals.length>1){const checked=structuredClone(army);checked.units.forEach(u=>u.general=false);C.validate(checked);}else C.validate(army);
  return {army,warnings};
 }
 const api={parse};if(node)module.exports=api;else root.WarPlannerAosImport=api;
})(typeof window!=='undefined'?window:globalThis);
