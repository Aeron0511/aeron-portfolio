import * as plans from '../functions/api/plans.js';
import * as order from '../functions/api/order.js';
import * as subscribe from '../functions/api/subscribe.js';
import * as admin from '../functions/api/admin.js';
const M={plans,order,subscribe,admin};
export default{async fetch(request,env,ctx){const p=new URL(request.url).pathname;if(!p.startsWith('/api/'))return env.ASSETS.fetch(request);const m=M[p.slice(5).replace(/\/$/,'')],n=request.method,h=m&&(m['onRequest'+n[0]+n.slice(1).toLowerCase()]||m.onRequest);
if(!h)return new Response('{"error":"找不到這個功能。"}',{status:m?405:404,headers:{'content-type':'application/json; charset=utf-8'}});
try{return await h({request,env,waitUntil:x=>ctx.waitUntil(x),params:{},data:{}})}catch(e){console.error(e);return new Response('{"error":"伺服器出了點問題，請稍後再試。"}',{status:500,headers:{'content-type':'application/json; charset=utf-8'}})}}}
