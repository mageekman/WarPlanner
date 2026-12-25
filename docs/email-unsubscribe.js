/* Loading an email link never changes consent; the user confirms with a button. */
(function(root){
 'use strict';
 const url=new URL(root.location.href),token=url.searchParams.get('token'),button=document.querySelector('#unsubscribe-confirm'),description=document.querySelector('#unsubscribe-description'),status=document.querySelector('#unsubscribe-status');
 if(!token)return;
 url.searchParams.delete('token');root.history.replaceState(null,'',url.pathname+url.search+url.hash);
 if(!/^[0-9a-f]{64}$/.test(token)){description.textContent='This unsubscribe link is invalid. You can manage email updates in My Account.';return;}
 description.textContent='Turn off optional Learn Your Rules news and feature emails. You do not need to sign in.';button.hidden=false;
 if(!root.supabase||!root.WARPLANNER_CONFIG?.supabaseUrl){status.textContent='Email preferences are temporarily unavailable. Please reload or manage updates in My Account.';button.hidden=true;return;}
 const client=root.supabase.createClient(root.WARPLANNER_CONFIG.supabaseUrl,root.WARPLANNER_CONFIG.supabasePublishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
 button.addEventListener('click',async()=>{if(button.disabled)return;button.disabled=true;status.textContent='Updating your email preference…';const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);try{let request=client.rpc('unsubscribe_email_updates',{p_token:token});if(typeof request.abortSignal==='function')request=request.abortSignal(controller.signal);const {data,error}=await request;if(error)throw error;if(!data?.unsubscribed){status.textContent=data?.reason==='stale'?'This link is from an older subscription. Use a newer email link or manage email updates in My Account.':'This unsubscribe link is invalid. You can manage email updates in My Account.';button.hidden=true;return;}status.textContent='You’re unsubscribed from optional email updates. Essential account emails are unchanged.';button.hidden=true;}catch{status.textContent='We couldn’t update your preference. Please try again.';button.disabled=false;}finally{clearTimeout(timer);}});
})(window);
