/* Account-scoped game preference. AoS requires verified beta membership or existing administrator access. */
(function(root){
 'use strict';
 function create({accountId,isAdmin,canAccessAos,storage,flush,canLeave=()=>true,isCurrent=()=>true,reload}){
  const allowed=canAccessAos||isAdmin||(()=>false);
  const key='lyr.game-system.'+accountId;let selected='wh40k',busy=false;
  if(allowed())try{selected=storage.getItem(key)==='aos'?'aos':'wh40k';}catch{}
  return {resetTo40k(){selected='wh40k';try{storage.setItem(key,'wh40k');}catch{}},get game(){return allowed()?selected:'wh40k';},get busy(){return busy;},async switchGame(){
   if(!allowed()||busy||!canLeave())return false;
   busy=true;
   try{await flush?.();if(!isCurrent()||!allowed())throw Error('This account session has ended.');const next=selected==='aos'?'wh40k':'aos';storage.setItem(key,next);reload();return true;}
   finally{busy=false;}
  }};
 }
 const api={create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerGameSystem=api;
})(typeof window!=='undefined'?window:globalThis);
