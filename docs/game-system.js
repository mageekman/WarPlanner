/* Account-scoped game preference. AoS is an admin-only shell until its data is ready. */
(function(root){
 'use strict';
 function create({accountId,isAdmin,storage,flush,canLeave=()=>true,isCurrent=()=>true,reload}){
  const key='lyr.game-system.'+accountId;let selected='wh40k',busy=false;
  if(isAdmin())try{selected=storage.getItem(key)==='aos'?'aos':'wh40k';}catch{}
  return {get game(){return isAdmin()?selected:'wh40k';},get busy(){return busy;},async switchGame(){
   if(!isAdmin()||busy||!canLeave())return false;
   busy=true;
   try{await flush?.();if(!isCurrent()||!isAdmin())throw Error('This account session has ended.');const next=selected==='aos'?'wh40k':'aos';storage.setItem(key,next);reload();return true;}
   finally{busy=false;}
  }};
 }
 const api={create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerGameSystem=api;
})(typeof window!=='undefined'?window:globalThis);
