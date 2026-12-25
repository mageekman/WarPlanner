const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
function boot(methods={},options={}){
 const nodes=new Map(),events={};let callback,redirect,tick;let now=Date.now();const loaded=[];const storage=options.storage||new Map(),location={href:options.href||'https://mageekman.github.io/WarPlanner/?test=1'};
 for(const id of ['#auth-screen','#app','#auth-form','#auth-email','#auth-password','#auth-password-confirm','#auth-email-updates','#auth-email-updates-row','label[for="auth-password-confirm"]','#auth-message','#auth-submit','#auth-google','#auth-google-options','#auth-title','#auth-loading','#auth-entry','#auth-loading-title','#auth-loading-message','#auth-confirmation','#auth-resend','#auth-confirmation-message','#auth-confirmation-email','#auth-confirmation-title','label[for="auth-password"]','label[for="auth-email"]'])nodes.set(id,{value:'',checked:false,hidden:false,textContent:'',setAttribute(name,value){this[name]=value;},removeAttribute(name){delete this[name];},focus(){this.focused=true;},addEventListener:(type,fn)=>events[id+type]=fn});
 const auth={onAuthStateChange(fn){callback=fn;},getSession:async()=>({data:{session:null}}),getUser:async()=>({data:{user:{id:'one'}}}),signInWithPassword:async()=>({data:{session:{user:{id:'one'}}}}),signUp:async args=>{redirect=args.options.emailRedirectTo;return {data:{session:null}}},resetPasswordForEmail:async()=>({}),signOut:async()=>({}),...methods};
 vm.runInNewContext(fs.readFileSync('dist/auth.js','utf8'),{document:{querySelector:s=>nodes.get(s),addEventListener:(t,f)=>events[t]=f},window:{crypto:options.crypto,performance:options.performance,sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},WarPlannerAosBeta:options.beta,WarPlannerAosLists:options.aos,WarPlannerAccount:options.account,WarPlannerAccountService:options.accountService,WarPlannerContent:options.content,loadWarPlannerApp:options.appLoader,WarPlannerPersonalRules:options.personal,flushWarPlannerLists:options.flush,resumeWarPlannerLists:options.resume,WarPlannerCloudLists:{create:()=>({load:options.load|| (async()=>({lists:[],idMap:{}})),dispose(){}})},WARPLANNER_CONFIG:{supabaseUrl:'https://example.supabase.co',supabasePublishableKey:'sb_publishable_test'},setWarPlannerAccount:(user,army,service,idMap,content,personal)=>loaded.push({user,army,personal}),supabase:{createClient:()=>({auth,from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:null,error:null})})})})})},location,alert(){}},URL,Date:class extends Date{static now(){return now;}},clearTimeout,setTimeout:(fn,ms)=>{if(ms===1000){tick=fn;return {unref(){}};}return setTimeout(fn,ms);}});
 return {location,google:()=>events.click({target:{closest:s=>s==='[data-auth-google]'?{}:null}}),advance(ms){now+=ms;if(tick){const fn=tick;tick=null;fn();}},storage,confirmation(action){return events.click({target:{closest:s=>s==='[data-auth-confirmation]'?{dataset:{authConfirmation:action}}:null}})},signout:()=>events.click({target:{closest:s=>s==='[data-auth-signout]'?{}:null}}),nodes,events,loaded,callback:(...args)=>callback(...args),redirect:()=>redirect,mode(value){return events.click({target:{closest:s=>s==='[data-auth-mode]'?{dataset:{authMode:value}}:null}})},submit:()=>events['#auth-formsubmit']({preventDefault(){}})};
}
const flush=()=>new Promise(resolve=>setImmediate(resolve));
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};};
const authTick=()=>new Promise(resolve=>setTimeout(resolve,5));
test('signed-out entry gates the app and a valid sign-in unlocks it',async()=>{
 const a=boot();await flush();assert.equal(a.nodes.get('#app').hidden,true);
 await a.submit();assert.equal(a.nodes.get('#app').hidden,false);assert.equal(a.nodes.get('#auth-screen').hidden,true);
 a.callback('SIGNED_OUT',null);await new Promise(r=>setTimeout(r,5));assert.equal(a.nodes.get('#app').hidden,true);
});
test('signup keeps the app gated pending confirmation and uses the Pages subpath',async()=>{
 const a=boot();await flush();await a.mode('signup');a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';await a.submit();
 assert.equal(a.nodes.get('#app').hidden,true);assert.equal(a.nodes.get('#auth-confirmation').hidden,false);assert.equal(a.nodes.get('#auth-entry').hidden,true);
 assert.equal(a.redirect(),'https://mageekman.github.io/WarPlanner/');
});
test('failed login reports text safely and restores the submit button',async()=>{
 const a=boot({signInWithPassword:async()=>({error:{message:'Invalid credentials'}})});await flush();await a.submit();
 assert.equal(a.nodes.get('#app').hidden,true);assert.equal(a.nodes.get('#auth-message').textContent,'Invalid credentials');assert.equal(a.nodes.get('#auth-submit').disabled,false);
});
test('recovery event opens password update without revealing the app',async()=>{
 const a=boot();await flush();a.callback('PASSWORD_RECOVERY',{user:{id:'one'}});
 assert.equal(a.nodes.get('#app').hidden,true);assert.equal(a.nodes.get('#auth-email').hidden,true);assert.equal(a.nodes.get('#auth-submit').textContent,'Save new password');
});
test('password reset hides password input and avoids account enumeration in response',async()=>{
 const a=boot();await flush();await a.mode('reset');await a.submit();
 assert.equal(a.nodes.get('#auth-password').required,false);assert.match(a.nodes.get('#auth-message').textContent,/If an account exists/);
});

test('a new account receives an empty army instead of a shared default roster',async()=>{
 const a=boot();await flush();await a.submit();
 assert.equal(a.loaded.length,1);assert.equal(a.loaded[0].user.id,'one');assert.equal(a.loaded[0].army.length,0);
});
test('failed identity verification keeps the account gated',async()=>{
 const a=boot({getUser:async()=>({data:{user:null},error:{message:'Expired'}})});await flush();await a.submit();
 assert.equal(a.nodes.get('#app').hidden,true);assert.equal(a.loaded.length,0);
});

test('sign-out waits for account saves and stays signed in if saving fails',async()=>{
 let signedOut=0;const a=boot({signOut:async()=>{signedOut++;return {}}},{flush:async()=>{throw new Error('Offline')}});await flush();await a.submit();await a.signout();
 assert.equal(signedOut,0);assert.equal(a.nodes.get('#app').hidden,false);
});
test('account library read failure never unlocks an empty replacement library',async()=>{
 const a=boot({}, {load:async()=>{throw new Error('Cannot load account lists')}});await flush();await a.submit();
 assert.equal(a.nodes.get('#app').hidden,true);assert.equal(a.loaded.length,0);assert.match(a.nodes.get('#auth-message').textContent,/Cannot load account lists/);
});

test('a catalog read failure keeps the app gated instead of using a stale role or rules',async()=>{
 const a=boot({}, {content:{create:()=>({load:async()=>{throw Error('Cannot load rules catalog')},dispose(){}})}});await flush();await a.submit();assert.equal(a.nodes.get('#app').hidden,true);assert.equal(a.loaded.length,0);assert.match(a.nodes.get('#auth-message').textContent,/Cannot load rules catalog/);
});
test('account access loads the rules service for the verified account identity',async()=>{
 let id,loaded=false;const a=boot({}, {content:{create:(client,userId)=>{id=userId;return {load:async()=>{loaded=true},dispose(){}}}}});await flush();await a.submit();assert.equal(id,'one');assert.ok(loaded);assert.equal(a.loaded.length,1);
});

test('restoration shows a loading state instead of a signed-out form',async()=>{
 const restored=deferred(),library=deferred();const a=boot({getSession:()=>restored.promise},{load:()=>library.promise});
 assert.equal(a.nodes.get('#auth-loading').hidden,false);assert.equal(a.nodes.get('#auth-entry').hidden,true);assert.equal(a.nodes.get('#app').hidden,true);
 restored.resolve({data:{session:{user:{id:'one'}}}});await flush();assert.equal(a.nodes.get('#auth-entry').hidden,true);assert.match(a.nodes.get('#auth-loading-message').textContent,/account is verified/);
 library.resolve({lists:[],idMap:{}});await flush();assert.equal(a.loaded.length,1);assert.equal(a.nodes.get('#auth-screen').hidden,true);
});
test('duplicate auth notifications share one identity check and parallel account-data load',async()=>{
 const identity=deferred(),library=deferred(),catalog=deferred();let checked=0,listLoads=0,catalogLoads=0;
 const a=boot({getUser:()=>{checked++;return identity.promise}},{load:()=>{listLoads++;return library.promise},content:{create:()=>({load:()=>{catalogLoads++;return catalog.promise},dispose(){}})}});await flush();
 const submitted=a.submit();a.callback('SIGNED_IN',{user:{id:'one'}});a.callback('TOKEN_REFRESHED',{user:{id:'one'}});await authTick();assert.equal(checked,1);
 identity.resolve({data:{user:{id:'one'}}});await flush();assert.equal(listLoads,1);assert.equal(catalogLoads,1);assert.equal(a.loaded.length,0);assert.equal(a.nodes.get('#auth-entry').hidden,true);
 catalog.resolve();await flush();assert.equal(a.loaded.length,0);library.resolve({lists:[],idMap:{}});await submitted;assert.equal(a.loaded.length,1);
 a.callback('SIGNED_IN',{user:{id:'one'}});await authTick();assert.equal(checked,1);assert.equal(a.nodes.get('#app').hidden,false);
});
test('a late initial session result cannot replace a newer signed-in account',async()=>{
 const initial=deferred();let checked=0;const a=boot({getSession:()=>initial.promise,getUser:async()=>{checked++;return {data:{user:{id:'one'}}}}});
 a.callback('INITIAL_SESSION',{user:{id:'one'}});await authTick();assert.equal(a.loaded.length,1);
 initial.resolve({data:{session:null}});await flush();assert.equal(checked,1);assert.equal(a.nodes.get('#app').hidden,false);assert.equal(a.loaded.length,1);
});
test('sign-out cancels pending account loading and late results never unlock the app',async()=>{
 const library=deferred(),catalog=deferred();let disposed=0;
 const a=boot({}, {load:()=>library.promise,content:{create:()=>({load:()=>catalog.promise,dispose(){disposed++}})}});await flush();const submitted=a.submit();await flush();
 a.callback('SIGNED_OUT',null);assert.equal(a.nodes.get('#auth-entry').hidden,false);assert.equal(a.nodes.get('#app').hidden,true);assert.ok(disposed);
 library.resolve({lists:[],idMap:{}});catalog.resolve();await submitted;assert.equal(a.loaded.length,0);assert.equal(a.nodes.get('#app').hidden,true);
});
test('queued sign-in events cannot resurrect a signed-out session',async()=>{
 let checked=0;const a=boot({getUser:async()=>{checked++;return {data:{user:{id:'one'}}}}});await flush();
 a.callback('SIGNED_IN',{user:{id:'one'}});a.callback('SIGNED_OUT',null);await authTick();assert.equal(checked,0);assert.equal(a.loaded.length,0);assert.equal(a.nodes.get('#auth-entry').hidden,false);
});
test('switching accounts during loading cannot publish the old account library',async()=>{
 const old=deferred();let user='one',loads=0;
 const a=boot({getUser:async()=>({data:{user:{id:user}}})},{load:()=>++loads===1?old.promise:Promise.resolve({lists:[],idMap:{}})});await flush();
 a.callback('SIGNED_IN',{user:{id:'one'}});await authTick();user='two';a.callback('SIGNED_IN',{user:{id:'two'}});await authTick();assert.equal(a.loaded.length,1);assert.equal(a.loaded[0].user.id,'two');
 old.resolve({lists:[{id:'old-private-list'}],idMap:{}});await flush();assert.equal(a.loaded.length,1);assert.equal(a.loaded[0].user.id,'two');
});
test('restoration errors leave the loader and show a usable sign-in form',async()=>{
 const a=boot({getSession:async()=>({error:{message:'Offline'}})});await flush();assert.equal(a.nodes.get('#auth-loading').hidden,true);assert.equal(a.nodes.get('#auth-entry').hidden,false);assert.match(a.nodes.get('#auth-message').textContent,/Could not restore/);
});

test('signup requires matching confirmation before making an account request',async()=>{
 let calls=0;const a=boot({signUp:async()=>{calls++;return {data:{session:null}};}});await flush();await a.mode('signup');
 const password=a.nodes.get('#auth-password'),confirmation=a.nodes.get('#auth-password-confirm');
 assert.equal(confirmation.hidden,false);assert.equal(confirmation.disabled,false);assert.equal(confirmation.required,true);
 password.value='test-password';confirmation.value='different-password';await a.submit();assert.equal(calls,0);assert.match(a.nodes.get('#auth-message').textContent,/don’t match/);assert.equal(confirmation.focused,true);assert.equal(confirmation['aria-invalid'],'true');
 confirmation.value='';await a.submit();assert.equal(calls,0);assert.match(a.nodes.get('#auth-message').textContent,/confirm your password/);
 confirmation.value=password.value;a.events['#auth-password-confirminput']();assert.equal(confirmation['aria-invalid'],undefined);
 await a.submit();assert.equal(calls,1);assert.equal(password.value,'');assert.equal(confirmation.value,'');
});
test('confirmation is cleared and excluded from sign-in and password recovery',async()=>{
 const a=boot();await flush();await a.mode('signup');const confirmation=a.nodes.get('#auth-password-confirm');confirmation.value='private-password';
 for(const mode of ['signin','reset','update']){await a.mode(mode);assert.equal(confirmation.hidden,true);assert.equal(confirmation.disabled,true);assert.equal(confirmation.required,false);assert.equal(confirmation.value,'');assert.equal(a.nodes.get('label[for="auth-password-confirm"]').hidden,true);}
});

test('account controls are bound to the verified user and cleared on sign-out',async()=>{
 const calls=[],account={setService:(service,user)=>calls.push({service,user}),setUser:user=>calls.push({updated:user})},accountService={create:args=>({getAccountId:args.getAccountId})};
 const h=boot({}, {account,accountService});await flush();await h.submit();const bound=calls.find(c=>c.user);assert.equal(bound.user.id,'one');assert.equal(bound.service.getAccountId(),'one');
 h.callback('SIGNED_OUT',null);await authTick();assert.equal(calls.at(-1).service,null);assert.equal(bound.service.getAccountId(),null);
});

test('private rules load for the verified account before its UI opens',async()=>{
 const ready=deferred();let loadedFor;const personal={load:()=>ready.promise,dispose(){}};const a=boot({}, {content:{create:()=>({load:async()=>{},dispose(){}})},personal:{create:(client,id)=>{loadedFor=id;return personal;}}});await flush();const submitted=a.submit();await flush();assert.equal(loadedFor,'one');assert.equal(a.loaded.length,0);ready.resolve();await submitted;assert.equal(a.loaded[0].personal,personal);
});
test('signing out during private rule loading disposes the old account service',async()=>{
 const ready=deferred();let disposed=0;const a=boot({}, {content:{create:()=>({load:async()=>{},dispose(){}})},personal:{create:()=>({load:()=>ready.promise,dispose(){disposed++;}})}});await flush();const submitted=a.submit();await flush();a.callback('SIGNED_OUT',null);assert.ok(disposed);ready.resolve();await submitted;assert.equal(a.loaded.length,0);
});

test('verified sign-in waits for application code and sign-out cancels the pending account',async()=>{const ready=deferred();let loads=0;const a=boot({}, {appLoader:()=>{loads++;return ready.promise;}});await flush();const submitted=a.submit();await flush();assert.equal(loads,1);assert.equal(a.loaded.length,0);a.callback('SIGNED_OUT',null);ready.resolve();await submitted;assert.equal(a.loaded.length,0);assert.equal(a.nodes.get('#app').hidden,true);});

test('successful signup replaces the form, clears passwords, and blocks accidental repeat submissions',async()=>{
 let calls=0;const a=boot({signUp:async()=>{calls++;return {data:{session:null}};}});await flush();await a.mode('signup');a.nodes.get('#auth-email').value='learner@example.test';a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';await a.submit();
 assert.equal(a.nodes.get('#auth-confirmation').hidden,false);assert.equal(a.nodes.get('#auth-entry').hidden,true);assert.equal(a.nodes.get('#auth-confirmation-email').textContent,'learner@example.test');assert.equal(a.nodes.get('#auth-password').value,'');assert.equal(a.nodes.get('#auth-resend').disabled,true);assert.match(a.nodes.get('#auth-resend').textContent,/60s/);await a.submit();assert.equal(calls,1);
 await a.confirmation('signin');assert.equal(a.nodes.get('#auth-entry').hidden,false);assert.equal(a.nodes.get('#auth-submit').textContent,'Sign in');assert.equal(a.nodes.get('#auth-email').value,'learner@example.test');
});
test('resend uses the confirmation API only after cooldown and honors a server-specified wait',async()=>{
 const calls=[];let failure;const a=boot({resend:async args=>{calls.push(args);return failure?{error:failure}:{};}});await flush();await a.mode('signup');a.nodes.get('#auth-email').value='learner@example.test';a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';await a.submit();await a.confirmation('resend');assert.equal(calls.length,0);
 a.advance(60000);await a.confirmation('resend');assert.equal(calls.length,1);assert.equal(calls[0].type,'signup');assert.equal(calls[0].email,'learner@example.test');assert.equal(calls[0].options.emailRedirectTo,'https://mageekman.github.io/WarPlanner/');assert.equal(a.nodes.get('#auth-resend').disabled,true);
 a.advance(60000);failure={status:429,message:'For security purposes, you can only request this after 90 seconds.'};await a.confirmation('resend');assert.match(a.nodes.get('#auth-resend').textContent,/90s/);a.advance(60000);await a.confirmation('resend');assert.equal(calls.length,2);assert.match(a.nodes.get('#auth-confirmation-message').textContent,/wait/);
});
test('confirmation state survives refresh without persisting passwords and ends on verified login',async()=>{
 const storage=new Map([['lyr.signup-confirmation.v1',JSON.stringify({email:'learner@example.test',resendAt:Date.now()+30000,createdAt:Date.now()})]]);const a=boot({}, {storage});await flush();assert.equal(a.nodes.get('#auth-confirmation').hidden,false);assert.equal(a.nodes.get('#auth-confirmation-email').textContent,'learner@example.test');assert.equal(a.nodes.get('#auth-resend').disabled,true);
 a.callback('INITIAL_SESSION',null);assert.equal(a.nodes.get('#auth-confirmation').hidden,false);a.callback('SIGNED_IN',{user:{id:'one'}});await authTick();await flush();assert.equal(a.nodes.get('#app').hidden,false);assert.equal(storage.has('lyr.signup-confirmation.v1'),false);
});
test('returning to signup for the same address cannot bypass the countdown',async()=>{
 let calls=0;const a=boot({signUp:async()=>{calls++;return {data:{session:null}};}});await flush();await a.mode('signup');a.nodes.get('#auth-email').value='learner@example.test';a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';await a.submit();await a.confirmation('change-email');await a.submit();assert.equal(calls,1);assert.equal(a.nodes.get('#auth-confirmation').hidden,false);
});
test('an existing signup cooldown opens the confirmation screen with the server wait',async()=>{
 const a=boot({signUp:async()=>({error:{status:429,message:'For security purposes, you can only request this after 27 seconds.'}})});await flush();await a.mode('signup');a.nodes.get('#auth-email').value='learner@example.test';a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';await a.submit();assert.equal(a.nodes.get('#auth-confirmation').hidden,false);assert.match(a.nodes.get('#auth-resend').textContent,/27s/);assert.match(a.nodes.get('#auth-confirmation-message').textContent,/requested recently/);
});
test('concurrent resend clicks send only one request and network failures preserve a usable screen',async()=>{
 let calls=0;const request=deferred(),storage=new Map([['lyr.signup-confirmation.v1',JSON.stringify({email:'learner@example.test',resendAt:Date.now()-1000,createdAt:Date.now()})]]);const a=boot({resend:async()=>{calls++;return request.promise;}},{storage});await flush();const first=a.confirmation('resend');await a.confirmation('resend');assert.equal(calls,1);request.resolve({error:{message:'Network unavailable'}});await first;assert.equal(a.nodes.get('#auth-confirmation').hidden,false);assert.equal(a.nodes.get('#auth-resend').disabled,false);assert.match(a.nodes.get('#auth-confirmation-message').textContent,/Network unavailable/);
});

test('same-account session refresh resumes pending list saves outside the auth callback',async()=>{let inside=false,calls=[];const a=boot({}, {resume:async session=>{assert.equal(inside,false);calls.push(session);}});await flush();await a.submit();const count=a.loaded.length;inside=true;a.callback('TOKEN_REFRESHED',{user:{id:'one'},access_token:'new-token'});inside=false;await authTick();assert.equal(calls.length,1);assert.equal(calls[0].user.id,'one');assert.equal(calls[0].access_token,'new-token');assert.equal(a.loaded.length,count);});
test('late refresh notifications cannot resume saves after sign-out',async()=>{const calls=[],a=boot({}, {resume:async session=>calls.push(session)});await flush();await a.submit();a.callback('TOKEN_REFRESHED',{user:{id:'one'},access_token:'late'});a.callback('SIGNED_OUT',null);await authTick();assert.equal(calls.length,0);assert.equal(a.nodes.get('#app').hidden,true);});

test('Google sign-in starts OAuth without requiring or sending password fields',async()=>{const calls=[],a=boot({signInWithOAuth:async args=>{calls.push(args);return {data:{url:'https://accounts.google.com/oauth'}};}},{href:'https://learnyourrules.com/?ignored=true#/practice'});await flush();a.nodes.get('#auth-email').value='private@example.test';a.nodes.get('#auth-password').value='private-password';await a.google();assert.equal(calls.length,1);assert.equal(calls[0].provider,'google');assert.equal(calls[0].options.redirectTo,'https://learnyourrules.com/');assert.equal(JSON.stringify(calls).includes('private'),false);assert.equal(a.nodes.get('#auth-password').value,'');assert.equal(a.nodes.get('#auth-google').disabled,true);assert.equal(a.nodes.get('#auth-loading').hidden,false);assert.equal(a.loaded.length,0);await a.google();assert.equal(calls.length,1);});
test('Google is available for signup, hidden during reset/update, and OAuth failures restore usable controls',async()=>{let calls=0;const a=boot({signInWithOAuth:async()=>{calls++;return {error:{message:'Google temporarily unavailable'}};}});await flush();await a.mode('signup');assert.equal(a.nodes.get('#auth-google-options').hidden,false);await a.google();assert.equal(calls,1);assert.match(a.nodes.get('#auth-message').textContent,/Google temporarily unavailable/);assert.equal(a.nodes.get('#auth-google').disabled,false);assert.equal(a.nodes.get('#auth-submit').disabled,false);assert.equal(a.nodes.get('#auth-entry').hidden,false);for(const mode of ['reset','update']){await a.mode(mode);assert.equal(a.nodes.get('#auth-google-options').hidden,true);await a.google();assert.equal(calls,1);}await a.mode('signin');assert.equal(a.nodes.get('#auth-google-options').hidden,false);});
test('duplicate Google clicks start only one OAuth request',async()=>{const pending=deferred();let calls=0;const a=boot({signInWithOAuth:async()=>{calls++;return pending.promise;}});await flush();const first=a.google();await a.google();assert.equal(calls,1);pending.resolve({error:{message:'Cancelled'}});await first;assert.equal(a.nodes.get('#auth-google').disabled,false);});
test('Google callback uses the verified account and its existing saved lists',async()=>{const a=boot({signInWithOAuth:async()=>({data:{url:'https://accounts.google.com/oauth'}})},{load:async()=>({lists:[{id:'existing-list',army:{name:'Existing list'}}],idMap:{}})});await flush();await a.google();a.callback('SIGNED_IN',{user:{id:'one',app_metadata:{providers:['email','google']}}});await authTick();await flush();assert.equal(a.loaded.length,1);assert.equal(a.loaded[0].user.id,'one');assert.equal(a.loaded[0].army[0].id,'existing-list');assert.equal(a.nodes.get('#app').hidden,false);});
test('cancelled OAuth returns show a usable sign-in screen with a clear message',async()=>{for(const href of ['https://learnyourrules.com/?error=access_denied&error_description=cancelled','https://learnyourrules.com/#error=access_denied&error_description=cancelled']){const a=boot({}, {href});await flush();assert.equal(a.nodes.get('#auth-entry').hidden,false);assert.match(a.nodes.get('#auth-message').textContent,/Sign-in was cancelled/);assert.equal(a.loaded.length,0);}});

test('a Google linking callback returns to My Account after verifying and loading the existing account',async()=>{const a=boot({getSession:async()=>({data:{session:{user:{id:'one'}}}})},{href:'https://learnyourrules.com/?account_link=google#access_token=opaque',load:async()=>({lists:[{id:'original-list'}],idMap:{}})});await flush();await flush();assert.equal(a.loaded.length,1);assert.equal(a.loaded[0].user.id,'one');assert.equal(a.loaded[0].army[0].id,'original-list');assert.equal(a.location.hash,'/account');assert.equal(a.nodes.get('#app').hidden,false);});

test('startup timings stay local, contain no account data and cannot break login',async()=>{const measurements=[],a=boot({}, {performance:{now:()=>5,measure:(name,options)=>measurements.push({name,...options})}});await flush();await a.submit();assert.deepEqual(measurements.map(m=>m.name),['lyr.startup.verify-account','lyr.startup.app-scripts','lyr.startup.account-data','lyr.startup.apply-and-render','lyr.startup.total']);assert.ok(measurements.every(m=>Object.keys(m).sort().join(',')==='duration,name,start'));const b=boot({}, {performance:{now:()=>5,measure:()=>{throw Error('Unsupported performance API');}}});await flush();await b.submit();assert.equal(b.nodes.get('#app').hidden,false);});

test('AoS account service receives only the verified owner and confirmed admin status',async()=>{for(const admin of [true,false]){let received;const a=boot({}, {aos:{setAccount:args=>received=args},content:{create:()=>({isAdmin:admin,load:async()=>{},dispose(){}})}});await flush();await a.submit();assert.equal(received.userId,'one');assert.equal(received.isAdmin,admin);assert.ok(received.client.auth);}let called=false;const b=boot({getUser:async()=>({error:{message:'Invalid session'}})}, {aos:{setAccount:()=>called=true}});await flush();await b.submit();assert.equal(called,false);});

test('startup loads beta membership independently and passes only its verified result to AoS tools',async()=>{const calls=[],beta={canAccess:true,load:async()=>{},dispose(){calls.push('dispose');}},a=boot({}, {beta:{create:()=>beta},aos:{setAccount:ctx=>calls.push(ctx)}});await flush();a.nodes.get('#auth-email').value='one@example.test';a.nodes.get('#auth-password').value='password';await a.submit();assert.equal(a.loaded.length,1);assert.ok(calls.some(c=>c.canAccessAos===true&&c.isAdmin===false));});

test('an unavailable optional beta check does not prevent 40K startup or grant AoS',async()=>{const seen=[],a=boot({}, {beta:{create:()=>({canAccess:false,error:'Unavailable',load:async()=>{},dispose(){}})},aos:{setAccount:value=>seen.push(value)}});await flush();await a.submit();assert.equal(a.loaded.length,1);assert.equal(seen[0].canAccessAos,false);assert.equal(a.nodes.get('#app').hidden,false);});

test('email signup consent is optional and off until explicitly checked',async()=>{
 const calls=[];const a=boot({signUp:async args=>{calls.push(args);return {data:{session:null}};}});await flush();await a.mode('signup');assert.equal(a.nodes.get('#auth-email-updates').checked,false);assert.equal(a.nodes.get('#auth-email-updates-row').hidden,false);a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';await a.submit();assert.equal(calls[0].options.data.email_updates_opt_in,false);await a.confirmation('change-email');a.nodes.get('#auth-email').value='other@example.test';a.nodes.get('#auth-password').value='test-password';a.nodes.get('#auth-password-confirm').value='test-password';a.nodes.get('#auth-email-updates').checked=true;await a.submit();assert.equal(calls[1].options.data.email_updates_opt_in,true);assert.equal(calls[1].options.data.email_updates_consent_version,'email-updates-v1');
});
test('switching signup mode clears consent and does not affect password reset or sign-in',async()=>{const a=boot();await flush();await a.mode('signup');a.nodes.get('#auth-email-updates').checked=true;await a.mode('signin');assert.equal(a.nodes.get('#auth-email-updates').checked,false);assert.equal(a.nodes.get('#auth-email-updates').disabled,true);assert.equal(a.nodes.get('#auth-email-updates-row').hidden,true);await a.mode('signup');assert.equal(a.nodes.get('#auth-email-updates').checked,false);});
test('checked Google signup consent has a short-lived matched return marker; default sign-in has none',async()=>{const calls=[],a=boot({signInWithOAuth:async args=>{calls.push(args);return {data:{url:'https://accounts.google.test'}};}},{crypto:{randomUUID:()=> 'test-nonce'}});await flush();await a.mode('signup');a.nodes.get('#auth-email-updates').checked=true;await a.google();const target=new URL(calls[0].options.redirectTo);assert.equal(target.searchParams.get('email_updates_signup'),'test-nonce');assert.equal(JSON.parse(a.storage.get('lyr.email-updates.signup-intent.v1')).nonce,'test-nonce');});
