const test=require('node:test');
const assert=require('node:assert/strict');
const {sample,parseArmy,next}=require('../dist/core.js');
const fixture=`aspect host (1965 points)

Aeldari
Aspect Host (3 Detachment Points)
Priority Assets
Strike Force (2000 points)

Attached Units
Attached Unit 1
Asurmen (135 points)
• Attached as: Leader (Character)
  • 1x Bloody Twins
    1x Sword of Asur
Dire Avengers (70 points)
• Attached as: Bodyguard
  • 1x Aspect Shrine Token
Attached Unit 2
Jain Zar (105 points)
• Attached as: Leader (Character)
Howling Banshees (85 points)
• Attached as: Bodyguard
Attached Unit 3
Autarch (85 points)
• Attached as: Leader (Character)
  • Enhancement: Aspect of Murder
Howling Banshees (85 points)
• Attached as: Bodyguard
CHARACTERS
Avatar of Khaine (250 points)
  • 1x The Wailing Doom
Eldrad Ulthran (120 points)
  • Warlord
DEDICATED TRANSPORTS
Wave Serpent (115 points)
  • 1x Twin bright lance
OTHER DATASHEETS
Dark Reapers (95 points)
Dark Reapers (95 points)
Falcon (130 points)
Fire Dragons (110 points)
Fire Dragons (110 points)
Swooping Hawks (95 points)
Swooping Hawks (95 points)
War Walkers (80 points)
Warp Spiders (105 points)
Exported with App Version: v2.8.1 (149), Data Version: v995`;
test('official export shape preserves identities, attachments and equipment',()=>{
 const {army,warnings}=parseArmy(fixture);
 assert.equal(army.units.length,18);assert.equal(army.points,1965);assert.equal(army.limit,2000);
 assert.equal(army.units.reduce((n,u)=>n+u.points,0),1965);
 assert.equal(army.faction,'Aeldari');assert.equal(army.detachment,'Aspect Host');
 assert.equal(army.units.filter(u=>u.group).length,6);
 assert.equal(new Set(army.units.map(u=>u.id)).size,18);
 assert.equal(army.units.filter(u=>u.name==='Fire Dragons').length,2);
 assert.equal(army.units[0].role,'leader');assert.equal(army.units[1].role,'bodyguard');
 assert.equal(army.units[6].group,'');
 assert.ok(army.units[4].details.includes('Enhancement: Aspect of Murder'));
 assert.ok(army.units[8].details.includes('1x Twin bright lance'));
 assert.equal(army.originalExport,fixture);assert.equal(warnings.length,1);
});
test('mismatched totals are visible and malformed exports rejected',()=>{
 assert.equal(parseArmy(fixture.replace('1965 points','2000 points')).warnings.length,2);
 assert.throws(()=>parseArmy('not an export'),/No units/);
 assert.throws(()=>parseArmy('Army (2000 points)'),/No units/);
});
test('CRLF exports and comma-separated totals are accepted',()=>{
 assert.equal(parseArmy(fixture.replace('1965 points','1,965 points').replace(/\n/g,'\r\n')).army.points,1965);
});
test('untrusted names remain data for the rendering escape boundary',()=>{
 assert.equal(parseArmy(fixture.replace('Asurmen (','<img src=x onerror=alert(1)> (')).army.units[0].name,'<img src=x onerror=alert(1)>');
});
test('turn transitions preserve player round and alternate after Fight',()=>{
 let s={round:1,turn:'you',phase:0};for(let i=0;i<5;i++)s=next(s);
 assert.deepEqual(s,{round:1,turn:'opponent',phase:0});
 for(let i=0;i<5;i++)s=next(s);
 assert.deepEqual(s,{round:2,turn:'you',phase:0});
});
test('sample totals match supplied roster',()=>{
 assert.equal(sample.units.length,18);assert.equal(sample.units.reduce((n,u)=>n+u.points,0),1965);
});

test('imports preserve the disposition separately from detachment and original text',()=>{
 const text='Practice (100 points)\nAeldari\nAspect Host (3 Detachment Points)\nPriority Assets\nStrike Force (2000 points)\nCHARACTERS\nAutarch (100 points)';
 const {army}=require('../dist/core.js').parseArmy(text);
 assert.equal(army.disposition,'Priority Assets');assert.equal(army.detachment,'Aspect Host');assert.equal(army.originalExport,text);
});
test('multiple imported detachment lines are retained without rewriting the export',()=>{
 const text='Multi (100 points)\nAeldari\nWindrider Host (2 Detachment Points)\nFateful Performance (1 Detachment Points)\nDisruption\nStrike Force (2000 points)\nCHARACTERS\nFarseer (100 points)';
 const {army}=require('../dist/core.js').parseArmy(text);assert.deepEqual(army.detachments,['Windrider Host','Fateful Performance']);assert.equal(army.detachment,'Windrider Host');assert.equal(army.disposition,'Disruption');assert.equal(army.originalExport,text);
});

test('combined app-export detachment lines select individual canonical catalog entries',()=>{
 const C=require('../dist/core.js'),detachments=[{name:'Windrider Host',faction:'Aeldari'},{name:'Fateful Performance',faction:'Aeldari'}];
 for(const line of ['Windrider Host, Fateful Performance (3 Detachment Points)','Windrider Host (2 Detachment Points), Fateful Performance (1 Detachment Points)','Detachments: windrider host + Fateful Performance','Windrider Host and Fateful Performance']){
  const text='Multi (100 points)\nAeldari\n'+line+'\nDisruption\nStrike Force (2000 points)\nCHARACTERS\nFarseer (100 points)';const {army}=C.parseArmy(text,{detachments});assert.deepEqual(army.detachments,['Windrider Host','Fateful Performance'],line);assert.equal(army.detachment,'Windrider Host');assert.equal(army.disposition,'Disruption');assert.equal(army.originalExport,text);
 }
});
test('detachment matching preserves exact names, filters factions, deduplicates and retains unknowns for review',()=>{
 const C=require('../dist/core.js'),d=[{name:'Hammer & Anvil',faction:'Test'},{name:'Known',faction:'Test'},{name:'Foreign',faction:'Other'}];assert.deepEqual(C.resolveDetachmentNames(['Hammer & Anvil'],d),['Hammer & Anvil']);
 const text='Multi (100 points)\nTest\nKnown, known, Foreign (3 Detachment Points)\nDisruption\nCHARACTERS\nUnit (100 points)';const result=C.parseArmy(text,{detachments:d});assert.deepEqual(result.army.detachments,['Known','Foreign']);assert.ok(result.warnings.some(w=>w.includes('Foreign')&&w.includes('not found')));
 assert.deepEqual(C.resolveDetachmentNames(['My custom + name'],d,{knownOnly:true}),['My custom + name']);
});
test('unannotated detachment headers and attached-unit headers do not become dispositions',()=>{
 const C=require('../dist/core.js'),text='Multi (100 points)\nAeldari\nDetachments\nWindrider Host\nFateful Performance\nDisruption\nStrike Force (2000 points)\nAttached Units\nAttached Unit 1\nFarseer (100 points)';const {army}=C.parseArmy(text,{detachments:[{name:'Windrider Host',faction:'Aeldari'},{name:'Fateful Performance',faction:'Aeldari'}]});assert.deepEqual(army.detachments,['Windrider Host','Fateful Performance']);assert.equal(army.disposition,'Disruption');
});

const listForge=require('node:fs').readFileSync(require('node:path').join(__dirname,'fixtures/listforge-admech.txt'),'utf8');
const listForgeFlat='1. '+listForge.replace(/\n/g,'   ').replace('Infantry:', '\n2. Infantry:');
for(const [format,text] of [ ['spaced',listForge],['flattened numbered paragraphs',listForgeFlat],['chat formatting',listForge.replace(/ /g,'&#x20;').replace(/\n/g,'\\\n')],['CRLF and tabs',listForge.replace(/  /g,'\t').replace(/\n/g,'\r\n')] ]){
 test('ListForge '+format+' preserves the roster, metadata and source',()=>{
  const {army,warnings}=parseArmy(text);
  assert.equal(army.name,'Comp List Dec 5th');assert.equal(army.faction,'Adeptus Mechanicus');
  assert.deepEqual(army.detachments,['Cohort Cybernetica','Eradication Cohort']);assert.equal(army.disposition,'Take and Hold');
  assert.equal(army.units.length,16);assert.equal(army.points,1990);assert.equal(army.units.reduce((sum,u)=>sum+u.points,0),1990);
  assert.equal(army.limit,null);assert.equal(army.originalExport,text);assert.equal(army.version,'ListForge text export');
  assert.equal(new Set(army.units.map(u=>u.id)).size,16);assert.equal(warnings.length,1);
  assert.equal(army.units.filter(u=>u.name==='Skitarii Rangers').length,2);assert.equal(army.units.filter(u=>u.name==='Skorpius Disintegrator').length,2);
  const [datasmith,robots,hero,enginseer]=army.units;
  assert.equal(datasmith.name,'Cybernetica Datasmith');assert.equal(robots.name,'Kastelan Robots');
  assert.ok(datasmith.group);assert.equal(datasmith.group,robots.group);assert.equal(datasmith.role,'leader');assert.equal(robots.role,'bodyguard');
  assert.equal(hero.group,'');assert.equal(enginseer.group,'');assert.ok(hero.details.includes('Warlord'));
  assert.ok(datasmith.details.includes('Enhancement: Martial Signatum Amplificator'));assert.ok(enginseer.details.includes('Enhancement: Necromechanic'));
  assert.ok(robots.details.includes('4x Twin Kastelan fist'));
  assert.ok(army.units[5].details.includes('6x Galvanic rifle'));
  assert.ok(army.units.every(u=>!u.details.some(d=>/^(?:\d+\. |Infantry:|Vehicle:)/.test(d))));
 });
}
test('ListForge supports multiple attachment groups and resets before standalone units',()=>{
 const text='My - Test army - Test faction - Disruption - Known, unknown (100 pts)\nAttached Units:\nLeader+Guard (30 pts)\n Leader (10 pts)\n Guard (20 pts)\nLeader+Guard (30 pts)\n Leader (10 pts)\n Guard (20 pts)\nSolo (40 pts)';
 const {army,warnings}=parseArmy(text,{detachments:[{name:'Known',faction:'Test faction'}]});
 assert.equal(army.name,'My - Test army');assert.equal(army.units.length,5);assert.deepEqual(army.units.map(u=>u.group),['1','1','2','2','']);
 assert.deepEqual(army.detachments,['Known','unknown']);assert.ok(warnings.some(w=>w.includes('unknown')&&w.includes('not found')));
});
