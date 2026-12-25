/* First-party app counts. Never block navigation or include gameplay content. */
(function(root){
 'use strict';
 const features=new Set(['app_open','guide_open','guide_start','practice_open','quiz_start']);
 const dateFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'});
 const clock=()=>Date.now();let client=null,userId=null,isAdmin=false,lastPage='',lastDay='',epoch=0;
 const sent=new Map(),timers=new Set(),controllers=new Set();
 const privacySignal=()=>root.navigator?.globalPrivacyControl===true||String(root.navigator?.doNotTrack||root.doNotTrack||'')==='1';
 const preferenceKey=()=> 'lyr.usage.optout.'+userId;
 const enabled=()=>{if(!client||!userId||isAdmin||privacySignal())return false;try{return root.localStorage.getItem(preferenceKey())!=='1';}catch{return false;}};
 function clear(){epoch++;for(const timer of timers)root.clearTimeout(timer);timers.clear();for(const controller of controllers)controller.abort();controllers.clear();sent.clear();lastPage='';lastDay='';}
 function track(game,feature){
  if(!enabled()||!['wh40k','aos'].includes(game)||!features.has(feature)||typeof client.rpc!=='function')return;
  const day=dateFormatter.format(new Date());
  const key=day+':'+game+':'+feature,now=clock();if(sent.has(key)&&(feature==='app_open'||now-sent.get(key)<30000))return;sent.set(key,now);
  const session=epoch,current=client,timer=root.setTimeout(()=>{timers.delete(timer);if(session!==epoch||!enabled())return;const controller=new AbortController();controllers.add(controller);const timeout=root.setTimeout(()=>controller.abort(),2500);let query;try{query=current.rpc('record_app_usage',{p_game:game,p_feature:feature});if(typeof query.abortSignal==='function')query=query.abortSignal(controller.signal);Promise.resolve(query).catch(()=>{}).finally(()=>{root.clearTimeout(timeout);controllers.delete(controller);});}catch{root.clearTimeout(timeout);controllers.delete(controller);}},80);timers.add(timer);
 }
 function page(game,view){if(!enabled())return;const day=dateFormatter.format(new Date()),next=game+':'+view;if(lastPage===next&&lastDay===day)return;lastPage=next;lastDay=day;track(game,'app_open');if(view==='guide')track(game,'guide_open');else if(view==='practice')track(game,'practice_open');}
 function renderPreferences(){return `<section class="account-card"><h2>Usage privacy</h2><p>Basic counts help us see which guides and quizzes people use. Counts include the game, feature, day and your account identifier, so repeat visits can be counted separately from people. The dashboard only shows totals.</p><label class="usage-privacy-choice"><input type="checkbox" data-usage-enabled ${enabled()?'checked':''} ${isAdmin||privacySignal()?'disabled':''}><span>Share basic usage counts on this browser</span></label><p>${isAdmin?'Administrator activity is excluded from these counts.':privacySignal()?'Your browser’s privacy signal is on, so usage tracking is off.':'Turning this off does not affect your lists, guide or quizzes. It applies to this browser and account.'}</p><p>We do not include names, emails, army lists, rule text, search terms, IP addresses or advertising identifiers in these records. Records expire after 90 days and are removed when you delete your account. <a href="privacy.html">Privacy Notice</a></p><p role="status" data-usage-choice-status></p></section>`;}
 function setEnabled(value){if(!userId)return false;try{root.localStorage.setItem(preferenceKey(),value?'0':'1');clear();return true;}catch{return false;}}
 root.document?.addEventListener('change',event=>{if(!event.target.matches?.('[data-usage-enabled]'))return;const saved=setEnabled(event.target.checked);const status=root.document.querySelector('[data-usage-choice-status]');if(status)status.textContent=saved?(event.target.checked?'Usage counts are on for this browser.':'Usage counts are off for this browser.'):'Your browser could not save this choice. Usage counts are off while storage is unavailable.';if(!saved)event.target.checked=false;});
 const api={track,page,renderPreferences,setEnabled,get enabled(){return enabled();},setAccount(next){clear();client=next?.client||null;userId=next?.userId||null;isAdmin=next?.isAdmin===true;},reset(){clear();client=null;userId=null;isAdmin=false;}};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LyrUsage=api;
})(typeof window!=='undefined'?window:globalThis);
