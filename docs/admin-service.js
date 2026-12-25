/* Admin-only data access. Database permissions authorize every read/write. */
(function(root){
 'use strict';
 const result=r=>{if(r.error)throw Error(r.error.message||'The admin data could not be loaded.');return r.data;};
 const games=['all','wh40k','aos'],statuses=['submitted','backlogged','resolved','rejected','all'];
 function create(client,userId){
  let authorized=false,disposed=false;
  const check=()=>{if(disposed||!authorized)throw Error('Administrator access required.');};
  return {
   async authorize(){const row=result(await client.from('site_admins').select('user_id').eq('user_id',userId).maybeSingle());if(disposed)return false;authorized=!!row;return authorized;},
   async usage(days=7){check();if(![1,7,30,90].includes(days))throw Error('Choose a valid usage period.');const value=result(await client.rpc('admin_usage_summary',{p_days:days}));check();return value;},
   async summary(){check();const value=result(await client.rpc('admin_dashboard_summary'));check();return value;},
   async inbox({game='all',status='submitted',kind='all',offset=0}={}){check();if(!games.includes(game)||!statuses.includes(status)||!['all','rule','feedback'].includes(kind)||!Number.isInteger(offset)||offset<0)throw Error('Invalid inbox filter.');const data=result(await client.rpc('admin_dashboard_inbox',{p_game:game,p_status:status,p_kind:kind,p_offset:offset}));check();return data;},
   async review(item,status,reply){check();if(!statuses.slice(0,4).includes(status)||typeof reply!=='string'||reply.length>3000)throw Error('Choose a status and keep the reply within 3,000 characters.');const data=result(await client.rpc('admin_dashboard_review',{p_kind:item.kind,p_id:item.id,p_expected_status:item.raw_status,p_expected_reply:item.admin_reply||'',p_status:status,p_reply:reply.trim()}));check();return data;},
   async aosOverrides(){check();const rows=result(await client.from('aos_rule_overrides').select('key,patch,revision').order('key'));check();return rows||[];},
   async saveAos(key,patch,revision){check();const row=result(await client.rpc('admin_save_aos_rule',{p_key:key,p_patch:patch,p_revision:revision}));check();return row;},
   dispose(){authorized=false;disposed=true;}
  };
 }
 const api={create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LyrAdminService=api;
})(typeof window!=='undefined'?window:globalThis);
