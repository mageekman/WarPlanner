/* AoS corrections load on opening an AoS guide/quiz, never on 40K startup. */
(function(root){
 'use strict';
 let client=null,userId=null,allowed=false,epoch=0,pending=null,loaded=false,error='',rows=new Map(),generation=0;
 const fields=new Set(['title','abilityName','summary','phase','phases','window','owner','trigger','target','frequency','duration','source','cost','quizEffect']);
 const key=(rule,faction)=>JSON.stringify([rule.faction||(rule.unitName?faction:null)||'Core rules',rule.unitName||'',rule.id]);
 function apply(rule,faction){const patch=rows.get(key(rule,faction));return patch?{...rule,...patch,workshopCorrected:true}:rule;}
 function reset(next){epoch++;client=next?.client||null;userId=next?.userId||null;allowed=!!userId&&(next?.isAdmin===true||next?.canAccessAos===true);pending=null;loaded=false;error='';rows=new Map();generation++;}
 async function load(){if(!allowed||loaded)return;if(pending)return pending;const session=epoch,current=client;pending=(async()=>{try{const all=[];for(let offset=0;;offset+=500){const response=await current.from('aos_rule_overrides').select('key,patch,revision').order('key').range(offset,offset+499);if(response.error)throw Error('Could not check the latest AoS corrections. Please retry.');if(session!==epoch)return;all.push(...response.data);if(response.data.length<500)break;}rows=new Map(all.map(r=>[r.key,Object.fromEntries(Object.entries(r.patch).filter(([k])=>fields.has(k)))]));generation++;loaded=true;error='';root.WarPlannerAosPractice?.refreshCatalog?.();}catch(failure){if(session===epoch)error=failure.message;}finally{if(session===epoch){pending=null;root.refreshWarPlannerContent?.();}}})();return pending;}
 function readyHTML(){if(!allowed||loaded)return '';if(!pending&&!error)void load();return `<section class="empty-card"><h1>Age of Sigmar</h1><p role="status">${error||'Checking the latest study rules…'}</p>${error?'<button type="button" class="primary" data-aos-corrections-retry>Retry loading rules</button>':''}</section>`;}
 root.document?.addEventListener('click',event=>{if(event.target.closest?.('[data-aos-corrections-retry]')){error='';void load();}});
 const api={key,apply,setAccount:reset,reset:()=>reset(null),readyHTML,load,get generation(){return generation;}};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosRuleOverrides=api;
})(typeof window!=='undefined'?window:globalThis);
