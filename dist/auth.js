'use strict';
// Supabase owns credentials and sessions; no privileged key belongs in this client.
(function () {
 const screen=document.querySelector('#auth-screen'), app=document.querySelector('#app');
 const form=document.querySelector('#auth-form'), email=document.querySelector('#auth-email'), password=document.querySelector('#auth-password');
 const confirmPassword=document.querySelector('#auth-password-confirm'),google=document.querySelector('#auth-google'),googleOptions=document.querySelector('#auth-google-options');
 const emailUpdates=document.querySelector('#auth-email-updates'),emailUpdatesRow=document.querySelector('#auth-email-updates-row');
 const message=document.querySelector('#auth-message'), submit=document.querySelector('#auth-submit');
 const loading=document.querySelector('#auth-loading'),entry=document.querySelector('#auth-entry');
 const confirmation=document.querySelector('#auth-confirmation'),resend=document.querySelector('#auth-resend'),confirmationMessage=document.querySelector('#auth-confirmation-message');
 const confirmationKey='lyr.signup-confirmation.v1';let confirmationEmail='',resendAt=0,confirmationTimer=null;
 const cooldowns=new Map();
 try{const saved=JSON.parse(window.sessionStorage?.getItem(confirmationKey)||'null');if(saved&&typeof saved.email==='string'&&saved.email.length<=254&&saved.email.includes('@')&&Number.isFinite(saved.createdAt)&&Date.now()-saved.createdAt<86400000&&Number.isFinite(saved.resendAt)){confirmationEmail=saved.email;resendAt=Math.min(saved.resendAt,Date.now()+3600000);cooldowns.set(saved.email.toLowerCase(),resendAt);}}catch{}
 let mode='signin',busy=false,accountId=null,sessionRevision=0,pendingAccount=null,authEventVersion=0,latestAuthUser;
 const config=window.WARPLANNER_CONFIG;let linkReturnHandled=false;
 const returnUrl=new URL(window.location.href),returnError=returnUrl.searchParams.has('error')||/(?:^|&)error=/.test(returnUrl.hash.slice(1))?'Sign-in was cancelled or could not be completed. Please try again.':'';
 function report(text){message.textContent=text;}
 function showView(view){screen.hidden=view==='app';app.hidden=view!=='app';loading.hidden=view!=='loading';entry.hidden=view!=='entry';confirmation.hidden=view!=='confirmation';if(view==='confirmation'){document.querySelector('#auth-confirmation-email').textContent=confirmationEmail;updateConfirmation();}else if(confirmationTimer){clearTimeout(confirmationTimer);confirmationTimer=null;}}
 function updateConfirmation(){
  if(confirmationTimer){clearTimeout(confirmationTimer);confirmationTimer=null;}
  const remaining=Math.max(0,Math.ceil((resendAt-Date.now())/1000));resend.disabled=busy||remaining>0;resend.textContent=busy?'Sending…':remaining?'Resend confirmation in '+remaining+'s':'Resend confirmation email';
  if(remaining&&!confirmation.hidden){confirmationTimer=setTimeout(updateConfirmation,1000);confirmationTimer?.unref?.();}
 }
 function rememberConfirmation(){try{window.sessionStorage?.setItem(confirmationKey,JSON.stringify({email:confirmationEmail,resendAt,createdAt:Date.now()}));}catch{}}
 function clearConfirmation(){confirmationEmail='';resendAt=0;try{window.sessionStorage?.removeItem(confirmationKey);}catch{}if(confirmationTimer){clearTimeout(confirmationTimer);confirmationTimer=null;}}
 function pendingConfirmation(address,seconds=60,text=''){
  confirmationEmail=address;resendAt=Math.max(Date.now()+seconds*1000,cooldowns.get(address.toLowerCase())||0);cooldowns.set(address.toLowerCase(),resendAt);password.value='';confirmPassword.value='';confirmationMessage.textContent=text;rememberConfirmation();showView('confirmation');document.querySelector('#auth-confirmation-title').focus();
 }
 function retrySeconds(error){const match=String(error?.message||'').match(/(?:after|in)\s+(\d+)\s+seconds?/i);return match?Math.min(3600,Math.max(1,Number(match[1]))):null;}
 async function resendConfirmation(){
  if(busy||!confirmationEmail||Date.now()<resendAt)return;const address=confirmationEmail;busy=true;confirmationMessage.textContent='';updateConfirmation();
  try{const result=await client.auth.resend({type:'signup',email:address,options:{emailRedirectTo:redirectTo}});if(result.error)throw result.error;if(!accountId&&!pendingAccount&&confirmationEmail===address)pendingConfirmation(address,60,'Confirmation email requested. Please check your inbox and spam folder.');}
  catch(error){if(!accountId&&!pendingAccount&&confirmationEmail===address){const seconds=retrySeconds(error);if(seconds||error.status===429){resendAt=Date.now()+(seconds||60)*1000;cooldowns.set(address.toLowerCase(),resendAt);rememberConfirmation();}confirmationMessage.textContent=seconds?'A confirmation email was requested recently. Please wait for the countdown before trying again.':error.message||'Could not resend the confirmation email. Please try again.';}}
  finally{busy=false;updateConfirmation();}
 }
 function showLoading(title,detail){document.querySelector('#auth-loading-title').textContent=title;document.querySelector('#auth-loading-message').textContent=detail;showView('loading');}
 function disposePending(){pendingAccount?.beta?.dispose();pendingAccount?.personal?.dispose();pendingAccount?.service?.dispose();pendingAccount?.content?.dispose();pendingAccount=null;}
 function setMode(value){
  clearConfirmation();mode=value;if(emailUpdates){emailUpdates.checked=false;emailUpdates.disabled=mode!=='signup';}if(emailUpdatesRow)emailUpdatesRow.hidden=mode!=='signup';showView('entry');report('');if(googleOptions)googleOptions.hidden=!['signin','signup'].includes(mode);
  confirmPassword.value='';confirmPassword.hidden=mode!=='signup';confirmPassword.disabled=mode!=='signup';confirmPassword.required=mode==='signup';
  document.querySelector('label[for="auth-password-confirm"]').hidden=mode!=='signup';
  confirmPassword.removeAttribute('aria-invalid');
  document.querySelector('#auth-title').textContent={signin:'Your study space',signup:'Create your account',reset:'Reset your password',update:'Choose a new password'}[mode];
  submit.textContent={signin:'Sign in',signup:'Create account',reset:'Send reset email',update:'Save new password'}[mode];
  password.hidden=mode==='reset';password.required=mode!=='reset';
  document.querySelector('label[for="auth-password"]').hidden=mode==='reset';
  email.hidden=mode==='update';email.required=mode!=='update';
  document.querySelector('label[for="auth-email"]').hidden=mode==='update';
  password.autocomplete=mode==='signup'||mode==='update'?'new-password':'current-password';
 }
 function finishLinkReturn(){if(linkReturnHandled||returnUrl.searchParams.get('account_link')!=='google')return;linkReturnHandled=true;const clean=new URL(window.location.href);clean.searchParams.delete('account_link');window.history?.replaceState(null,'',clean.pathname+clean.search+clean.hash);window.location.hash='/account';}
 function showSession(session){
  if(!session){window.WarPlannerAccount?.setService(null);const hadAccount=!!accountId||!!pendingAccount;++sessionRevision;disposePending();accountId=null;if(hadAccount){clearConfirmation();window.clearWarPlannerAccount?.();}showView(confirmationEmail?'confirmation':'entry');if(returnError)report(returnError);return Promise.resolve();}
  if(accountId===session.user.id){window.WarPlannerAccount?.setUser(session.user);showView('app');finishLinkReturn();void window.resumeWarPlannerLists?.(session)?.catch(()=>{});return Promise.resolve();}
  // INITIAL_SESSION, SIGNED_IN and the password response can describe the same
  // login. They share one verified load instead of cancelling each other.
  if(pendingAccount?.id===session.user.id)return pendingAccount.promise;
  const hadAccount=!!accountId;disposePending();accountId=null;window.WarPlannerAccount?.setService(null);if(hadAccount)window.clearWarPlannerAccount?.();
  const request={id:session.user.id,revision:++sessionRevision,eventVersion:authEventVersion,service:null,content:null,promise:null};pendingAccount=request;
  showLoading('Opening your study space…','Verifying your account…');
  request.promise=loadAccount(request).finally(()=>{if(pendingAccount===request)pendingAccount=null;});return request.promise;
 }
 const startupNow=()=>window.performance?.now?.()??Date.now();
 function startupTiming(name,start){try{window.performance?.measure?.('lyr.startup.'+name,{start,duration:startupNow()-start});}catch{}}
 async function loadAccount(request){
  const totalStart=startupNow();let stageStart=totalStart;
  const current=()=>pendingAccount===request&&sessionRevision===request.revision&&(request.eventVersion===authEventVersion||latestAuthUser===request.id);
  try{
   const {data:identity,error:identityError}=await client.auth.getUser();
   if(!current())return;
   if(identityError||!identity.user||identity.user.id!==request.id)throw new Error('Please sign in again.');
   startupTiming('verify-account',stageStart);stageStart=startupNow();
   showLoading('Loading your study space…','Your account is verified. Opening the app…');
   await window.loadWarPlannerApp?.();if(!current())return;
   startupTiming('app-scripts',stageStart);stageStart=startupNow();
   showLoading('Loading your study space…','Your account is verified. Loading your lists and rules…');
   request.service=window.WarPlannerCloudLists.create(client,identity.user.id,{status:(status,detail)=>window.setWarPlannerCloudStatus?.(status,detail),saved:result=>window.applyWarPlannerCloudSave?.(result),deleted:id=>window.applyWarPlannerCloudDeletion?.(id)});
   if(window.WarPlannerContent)request.content=window.WarPlannerContent.create(client,identity.user.id,{runtime:true});
   if(window.WarPlannerPersonalRules&&request.content)request.personal=window.WarPlannerPersonalRules.create(client,identity.user.id,request.content);
   if(window.WarPlannerAosBeta)request.beta=window.WarPlannerAosBeta.create({client,accountId:identity.user.id,isAdmin:()=>request.content?.isAdmin===true});
   const local=window.getWarPlannerLocalLists?.(identity.user)||[];
   const [{lists,idMap}]=await Promise.all([request.service.load(local),request.content?.load(),request.personal?.load(),request.beta?.load()]);
   if(!current()){request.beta?.dispose();request.personal?.dispose();request.service.dispose();request.content?.dispose();return;}
   startupTiming('account-data',stageStart);stageStart=startupNow();
   window.WarPlannerAccount?.setService(window.WarPlannerAccountService?.create({client,createClient:window.supabase.createClient,config,getAccountId:()=>accountId,onDeleted:async user=>{
    await client.auth.signOut({scope:'local'}).catch(()=>{});setMode('signin');showSession(null);
    try{const prefix='warplanner.account.'+user.id+'.';for(const key of Object.keys(localStorage))if(key.startsWith(prefix)||key==='warplanner.onboarding.'+user.id+'.v1')localStorage.removeItem(key);}catch{}
    try{localStorage.removeItem('lyr.aos.draft.'+user.id);localStorage.removeItem('lyr.aos.import.'+user.id);localStorage.removeItem('lyr.aos.guide.'+user.id);localStorage.removeItem('lyr.game-system.'+user.id);}catch{}
    await window.WarPlannerRuntimeCache?.remove('runtime-v1:'+config.supabaseUrl+':'+user.id).catch(()=>{});
    report('Your account has been deleted.');
   }}),identity.user);
   window.WarPlannerAosRuleOverrides?.setAccount({client,userId:identity.user.id,isAdmin:request.content?.isAdmin===true,canAccessAos:request.beta?.canAccess===true});
   window.WarPlannerAosLists?.setAccount({client,userId:identity.user.id,isAdmin:request.content?.isAdmin===true,canAccessAos:request.beta?.canAccess===true});
   window.WarPlannerAosGuide?.setAccount({userId:identity.user.id,isAdmin:request.content?.isAdmin===true,canAccessAos:request.beta?.canAccess===true});
   window.WarPlannerAosPracticePage?.setAccount({userId:identity.user.id,isAdmin:request.content?.isAdmin===true,canAccessAos:request.beta?.canAccess===true});
   window.setWarPlannerAccount?.(identity.user,lists,request.service,idMap,request.content,request.personal,request.beta);
   window.LyrUsage?.setAccount({client,userId:identity.user.id,isAdmin:request.content?.isAdmin===true});
   window.recordWarPlannerUsagePage?.();
   window.LyrEmailUpdates?.setAccount({client,userId:identity.user.id});
   report('');
   clearConfirmation();accountId=identity.user.id;showView('app');finishLinkReturn();startupTiming('apply-and-render',stageStart);startupTiming('total',totalStart);
  }catch(error){request.beta?.dispose();request.personal?.dispose();request.service?.dispose();request.content?.dispose();if(current()){accountId=null;window.WarPlannerAccount?.setService(null);window.clearWarPlannerAccount?.();showView('entry');report(error.message||'Could not load your study space. Please reload and try again.');}}
 }
 showLoading('Restoring your session…','Checking whether you are already signed in…');
 if(!config?.supabaseUrl||!window.supabase){showView('entry');report('Account service is unavailable. Please reload and try again.');submit.disabled=true;return;}
 const client=window.supabase.createClient(config.supabaseUrl,config.supabasePublishableKey,{auth:{storageKey:'warplanner.auth.v1',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 const redirectTo=new URL('./',window.location.href).href;
 async function signInWithGoogle(){
  if(busy||entry.hidden||!['signin','signup'].includes(mode))return;
  busy=true;submit.disabled=true;if(google)google.disabled=true;report('');password.value='';confirmPassword.value='';let leaving=false;
  try{showLoading('Opening Google sign-in…','Choose your Google account to continue.');let googleRedirect=redirectTo;try{window.sessionStorage?.removeItem('lyr.email-updates.signup-intent.v1');if(mode==='signup'&&emailUpdates?.checked===true&&window.crypto?.randomUUID){const nonce=window.crypto.randomUUID(),target=new URL(redirectTo);window.sessionStorage.setItem('lyr.email-updates.signup-intent.v1',JSON.stringify({nonce,createdAt:Date.now()}));target.searchParams.set('email_updates_signup',nonce);googleRedirect=target.href;}}catch{}const {data,error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:googleRedirect}});if(error)throw error;if(!data?.url)throw Error('Google sign-in could not be opened. Please try again.');leaving=true;}
  catch(error){if(!accountId&&!pendingAccount){showView('entry');report(error.message||'Google sign-in could not be opened. Please try again.');}}
  finally{if(!leaving){busy=false;submit.disabled=false;if(google)google.disabled=false;}}
 }
 // Do not use an async callback here: auth calls inside it can deadlock.
 client.auth.onAuthStateChange((event,session)=>{
  const version=++authEventVersion;latestAuthUser=session?.user.id||null;
  if(event==='PASSWORD_RECOVERY'){showSession(null);setMode('update');}
  else if(!session)showSession(null);
  else if(mode!=='update')setTimeout(()=>{if(version===authEventVersion&&mode!=='update')showSession(session);},0);
 });
 const initialVersion=authEventVersion;
 client.auth.getSession().then(({data,error})=>{if(initialVersion!==authEventVersion||mode==='update')return;if(error)throw error;return showSession(data.session);}).catch(()=>{if(initialVersion===authEventVersion&&mode!=='update'){showSession(null);report('Could not restore your session. Please sign in again.');}});
 document.addEventListener('click',async event=>{
  if(event.target.closest('[data-auth-google]')){await signInWithGoogle();return;}
  const action=event.target.closest('[data-auth-confirmation]')?.dataset.authConfirmation;
  if(action&&!busy){if(action==='resend')await resendConfirmation();else if(action==='signin'){email.value=confirmationEmail;setMode('signin');password.focus();}else if(action==='change-email'){setMode('signup');email.focus();}return;}
  const toggle=event.target.closest('[data-auth-mode]');
  if(toggle&&!busy){setMode(toggle.dataset.authMode);return;}
  if(event.target.closest('[data-auth-signout]')&&!busy){
   if(window.WarPlannerAccount?.busy){window.alert('Please wait for your account change to finish.');return;}
   if(window.WarPlannerPersonalRules&&!window.WarPlannerPersonalRules.canLeave())return;
   if(window.hasUnsavedListDraft?.()){window.alert('Save or cancel your edits before signing out.');return;}
   busy=true;
   try{await window.flushWarPlannerLists?.();const {error}=await client.auth.signOut();if(error)throw error;setMode('signin');showSession(null);}
   catch{window.alert('Could not finish saving or sign out. Your lists are still here; retry saving before signing out.');}
   finally{busy=false;}
  }
 });
 for(const field of [password,confirmPassword])field.addEventListener('input',()=>{if(mode==='signup'){confirmPassword.removeAttribute('aria-invalid');report('');}});
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy||!confirmation.hidden)return;
  if(mode==='signup'&&(cooldowns.get(email.value.trim().toLowerCase())||0)>Date.now()){pendingConfirmation(email.value.trim(),Math.ceil((cooldowns.get(email.value.trim().toLowerCase())-Date.now())/1000));return;}
  if(mode==='signup'&&(!confirmPassword.value||confirmPassword.value!==password.value)){report(confirmPassword.value?"Passwords don’t match. Please enter the same password in both fields.":'Please confirm your password.');confirmPassword.setAttribute('aria-invalid','true');confirmPassword.focus();return;}
  busy=true;submit.disabled=true;if(google)google.disabled=true;report('');
  const operationVersion=authEventVersion;
  try{
   let result;
   const credentials={email:email.value.trim(),password:password.value};
   showLoading({signin:'Signing you in…',signup:'Creating your account…',reset:'Sending reset email…',update:'Saving your password…'}[mode],'Please wait a moment…');
   if(mode==='signup')result=await client.auth.signUp({...credentials,options:{emailRedirectTo:redirectTo,data:{email_updates_opt_in:emailUpdates?.checked===true,email_updates_consent_version:'email-updates-v1'}}});
   else if(mode==='reset')result=await client.auth.resetPasswordForEmail(credentials.email,{redirectTo});
   else if(mode==='update')result=await client.auth.updateUser({password:credentials.password});
   else result=await client.auth.signInWithPassword(credentials);
   if(result.error)throw result.error;
   password.value='';confirmPassword.value='';confirmPassword.removeAttribute('aria-invalid');
   if(mode==='signup'&&!result.data.session){pendingConfirmation(credentials.email);}
   else if(mode==='reset'){showView('entry');report('If an account exists for that email, you will receive a password reset link.');}
   else if(mode==='update'){setMode('signin');await showSession((await client.auth.getSession()).data.session);}
   else if(operationVersion===authEventVersion||latestAuthUser===result.data.session?.user.id)await showSession(result.data.session);
  }catch(error){if(!accountId&&!pendingAccount){const seconds=mode==='signup'?retrySeconds(error):null;if(seconds)pendingConfirmation(email.value.trim(),seconds,'A confirmation email was requested recently. Please check your inbox or wait for the countdown.');else{showView('entry');report(error.message||'Unable to complete that request. Please try again.');}}}
  finally{busy=false;submit.disabled=false;if(google)google.disabled=false;if(!confirmation.hidden)updateConfirmation();}
 });
})();
