const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const code=fs.readFileSync(require.resolve('../dist/practice-ui.js'),'utf8');
function harness(withGeneration=true,description=''){
 const handlers={},calls=[],content=withGeneration?{generation:1}:{},context={faction:'Aeldari',catalog:{factions:[{name:'Aeldari',aliases:['Asuryani'],group:'Xenos'}],units:[],detachments:[]},rules:[],savedLists:[],activeListId:''};
 class FormData{constructor(form){this.values=form.values;}get(key){const v=this.values[key];return Array.isArray(v)?v[0]:v??null;}getAll(key){const v=this.values[key];return Array.isArray(v)?v:v===undefined?[]:[v];}has(key){return key in this.values;}}
 const document={querySelector:()=>null,querySelectorAll:()=>[],addEventListener:(name,fn)=>(handlers[name]??=[]).push(fn)};
 const window={WarPlannerAdminPage:{canAccess:true},WarPlannerContent:content,refreshWarPlannerContent(){},WarPlannerPractice:{coreModes:require('../dist/practice.js').coreModes,buildCoreBank:require('../dist/practice.js').buildCoreBank,modes:require('../dist/practice.js').modes,categories:{ability:'Ability'},opponentModes:require('../dist/practice.js').opponentModes,buildOpponentBank(args){calls.push(structuredClone({...args,perspective:'opponent'}));return {faction:args.faction,unmatchedUnits:[],counts:{effects:10,timing:10,stats:10,abilities:10,units:10},questions:[]};},buildBank(args){calls.push(structuredClone(args));return {faction:args.faction,scope:args.army?'list':'faction',listName:args.army?.name||'',unmatchedUnits:[],counts:{timing:10,stats:10,abilities:10,units:10},questions:[]};},createSession(bank){return {faction:bank.faction,types:['units'],mode:'units',scope:bank.scope||'faction',listName:bank.listName||'',index:0,answers:[],questions:[{id:'q',category:'ability',prompt:'Question',clue:'Clue',options:[{id:'a',label:'A',description}]}]};}}};
 vm.runInNewContext(code,{window,document,FormData});const api=window.WarPlannerPracticePage;
 const form=values=>({id:'practice-setup',values:{practice_scope:'faction',practice_faction:'Aeldari',practice_modes:['units'],practice_length:'10',...values}});
 return {context,calls,content,api,admin:window.WarPlannerAdminPage,render:()=>api.render(context),change(values){const f=form(values);for(const fn of handlers.change)fn({target:{name:'practice_scope',value:values.practice_scope||'faction',closest:()=>f}});},start(values){const f=form(values);for(const fn of handlers.submit)fn({target:f,preventDefault(){}});},reset(){for(const fn of handlers.click)fn({target:{closest:()=>({dataset:{practiceAction:'reset'}})}});}};
}
test('setup reuses the bank for type and length changes but starting a quiz creates fresh material',()=>{
 const h=harness();h.render();h.change({practice_modes:['units','stats'],practice_length:'20'});h.render();h.render();assert.equal(h.calls.length,1);h.start({practice_modes:['units','stats']});assert.equal(h.calls.length,2);h.reset();h.render();assert.equal(h.calls.length,2);h.start({});assert.equal(h.calls.length,3);
});
test('content updates and replacement source arrays invalidate cached quiz material',()=>{
 const h=harness();h.render();h.content.generation++;h.render();h.context.rules=[];h.render();h.context.catalog.units=[];h.render();h.context.catalog.detachments=[];h.render();assert.equal(h.calls.length,5);
});
test('saved list changes invalidate the cache, including edits to units, detachments and enhancements',()=>{
 const h=harness();h.context.savedLists=[{id:'one',army:{name:'Study',faction:'Asuryani',detachments:['Warhost'],units:[{name:'Fire Dragons'}]}}];h.change({practice_scope:'list',practice_list:'one'});h.render();h.render();assert.equal(h.calls.length,1);const army=h.context.savedLists[0].army;army.units.push({name:'War Walkers'});h.render();army.detachments.push('Aspect Host');h.render();army.units[0].enhancementId='new';h.render();assert.equal(h.calls.length,4);assert.equal(h.calls.at(-1).army.units[0].enhancementId,'new');assert.equal(h.calls.at(-1).faction,'Aeldari');
});
test('account reset clears the cache, and environments without a catalog generation keep rebuilding',()=>{
 const h=harness();h.render();h.api.reset();h.render();assert.equal(h.calls.length,2);const legacy=harness(false);legacy.render();legacy.render();assert.equal(legacy.calls.length,2);
});

test('opponent setup uses faction and optional detachment and caches each selection separately',()=>{
 const h=harness();h.context.catalog.detachments=[{id:'aspect',name:'Aspect Host',faction:'Aeldari'}];h.render();
 h.change({practice_goal:'opponent'});let html=h.render();assert.match(html,/Know what you’re facing/);assert.match(html,/practice_detachment/);assert.doesNotMatch(html,/name="practice_list"/);assert.equal(h.calls.at(-1).perspective,'opponent');
 h.change({practice_goal:'opponent',practice_detachment:'Aspect Host',practice_modes:['effects','timing']});h.render();assert.equal(h.calls.at(-1).detachment,'Aspect Host');const count=h.calls.length;h.render();assert.equal(h.calls.length,count);
 h.change({practice_goal:'army'});html=h.render();assert.match(html,/Know it by heart/);assert.doesNotMatch(html,/name="practice_detachment"/);assert.equal(h.calls.at(-1).perspective,undefined);
});

test('ability descriptions render beneath the label as escaped text',()=>{
 const h=harness(true,'Move <script>alert(1)</script> & shoot.');h.render();h.start({});
 const html=h.render();assert.match(html,/class="practice-option-description"/);assert.match(html,/Move &lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; shoot\./);assert.ok(!html.includes('<script>'));
});

test('army practice defaults to rule text matched to units, with no rule-name matching option',()=>{const h=harness();const html=h.render();assert.match(html,/Match rule text to a unit/);assert.doesNotMatch(html,/value="rules"/);assert.match(html,/value="units" checked/);assert.match(html,/value="timing" checked/);assert.doesNotMatch(html,/value="abilities" checked/);});

test('an open quiz returns to setup when catalog content changes, instead of showing an old answer',()=>{
 for(const opponent of [false,true]){const h=harness();h.render();if(opponent){h.change({practice_goal:'opponent'});h.render();}h.start({...(opponent?{practice_goal:'opponent'}:{})});assert.match(h.render(),/class="practice-options"/);h.content.generation++;const html=h.render();assert.match(html,/The rules have changed.*Start a new set/);assert.match(html,/id="practice-setup"/);assert.doesNotMatch(html,/class="practice-options"/);h.start({...(opponent?{practice_goal:'opponent'}:{})});assert.match(h.render(),/class="practice-options"/);}
});
test('unchanged content preserves an active quiz, while replacement rule arrays invalidate it without a generation counter',()=>{
 const h=harness(false);h.render();h.start({});assert.match(h.render(),/class="practice-options"/);assert.match(h.render(),/class="practice-options"/);h.context.rules=[];assert.match(h.render(),/The rules have changed/);
});
test('Legends are opt-in and changing the checkbox rebuilds the bank',()=>{const h=harness();const initial=h.render();assert.match(initial,/name="practice_legends"/);assert.equal(h.calls.at(-1).includeLegends,false);h.change({practice_legends:'on'});h.render();assert.equal(h.calls.at(-1).includeLegends,true);assert.equal(h.calls.length,2);h.change({});h.render();assert.equal(h.calls.at(-1).includeLegends,false);assert.equal(h.calls.length,3);});

test('saved lists are the initial army-practice scope and the active list is selected',()=>{const h=harness();h.context.savedLists=[{id:'one',army:{name:'First list',faction:'Aeldari',units:[]}},{id:'two',army:{name:'Active <list>',faction:'Aeldari',units:[]}}];h.context.activeListId='two';const html=h.render();assert.equal(h.calls.at(-1).army.name,'Active <list>');assert.match(html,/<option value="list" selected/);assert.match(html,/Saved list · Active &lt;list&gt;/);h.start({practice_scope:'list',practice_list:'two'});assert.match(h.render(),/Saved list · Active &lt;list&gt; · Aeldari/);});
test('whole-faction practice is clearly labelled and an explicit faction choice survives list refreshes',()=>{const h=harness();h.context.savedLists=[{id:'one',army:{name:'Study',faction:'Aeldari',units:[]}}];h.render();h.change({practice_scope:'faction'});let html=h.render();assert.equal(h.calls.at(-1).army,null);assert.match(html,/Whole faction · Aeldari/);assert.match(html,/Includes units outside your saved lists/);h.context.savedLists.push({id:'two',army:{name:'New list',faction:'Aeldari',units:[]}});html=h.render();assert.match(html,/<option value="faction" selected/);h.start({practice_scope:'faction'});assert.match(h.render(),/Whole faction · Aeldari/);assert.match(h.render(),/Whole-faction practice includes units outside your saved lists/);});
test('no-list accounts use whole-faction practice, while an explicitly chosen missing list stays empty',()=>{const h=harness();assert.match(h.render(),/<option value="faction" selected/);h.context.savedLists=[{id:'one',army:{name:'Study',faction:'Aeldari',units:[]}}];assert.match(h.render(),/<option value="list" selected/);h.change({practice_scope:'list',practice_list:'one'});h.render();h.context.savedLists=[];const html=h.render();assert.equal(h.calls.at(-1).army.name,'Unavailable saved list');assert.match(html,/No saved list selected/);assert.ok(h.calls.at(-1).army);});

test('core setup hides army controls and preserves the other quiz focuses',()=>{const h=harness();h.render();h.change({practice_goal:'core'});const html=h.render();assert.match(html,/Learn the rules of the game/);assert.match(html,/value="rules"/);assert.match(html,/value="situations"/);assert.doesNotMatch(html,/name="practice_(?:faction|list|detachment|scope|legends)"/);h.change({practice_goal:'army'});assert.match(h.render(),/Know it by heart/);});

test('core preview is hidden and cannot be selected or started by non-admins',()=>{const h=harness();h.admin.canAccess=false;assert.doesNotMatch(h.render(),/value="core"/);h.change({practice_goal:'core'});assert.doesNotMatch(h.render(),/CORE RULES · ADMIN PREVIEW/);h.start({practice_goal:'core'});assert.doesNotMatch(h.render(),/CORE RULES · ADMIN PREVIEW/);});
test('losing admin access closes the core preview and restores ordinary practice',()=>{const h=harness();h.render();h.change({practice_goal:'core'});assert.match(h.render(),/CORE RULES · ADMIN PREVIEW/);h.admin.canAccess=false;assert.match(h.render(),/Know it by heart/);assert.doesNotMatch(h.render(),/value="core"/);});

test('admin core setup offers all five categories with the new categories selected by default',()=>{const h=harness();h.render();h.change({practice_goal:'core'});const html=h.render();for(const id of ['rules','situations','keywords','stratagems','common'])assert.match(html,new RegExp('value="'+id+'" checked'));assert.match(html,/Core Stratagems/);assert.match(html,/Common misconceptions/);});
