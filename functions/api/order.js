import {cfg,json,bad,body,str,mail,isOpen,rand,same,limit,founderLeft,notify} from '../_lib.js';
const view=o=>({id:o.id,plan:o.plan,price:o.price,status:o.status,created:o.created,payer:o.payer||''});
export async function onRequestGet({request,env}){const u=new URL(request.url),id=str(u.searchParams.get('id'),20),k=request.headers.get('x-order-key')||'';
  const o=await env.DB.prepare('SELECT * FROM orders WHERE id=?').bind(id).first();if(!o||!(await same(o.token,k)))return bad('找不到這筆訂單。',404);return json(view(o))}
export async function onRequestPost(ctx){const {request,env}=ctx;if(!isOpen(env))return bad('還沒開賣，可以先訂閱電子報收通知。',403);
  const d=await body(request);if(!d||d.site)return bad('資料不完整，請重新整理再試一次。');
  const p=Object.hasOwn(cfg.plans,d.plan)?cfg.plans[d.plan]:null;if(!p||p.contact)return bad('請重新選擇方案。');
  const name=str(d.name,40),email=mail(d.email),ig=str(d.ig,40);if(!name)return bad('請填稱呼。');if(!email)return bad('Email 格式不對，授權碼會寄到這裡，請再確認。');
  if(d.terms!==true||d.digital!==true)return bad('兩個同意項目都要勾選才能成立訂單。');
  if(!(await limit(ctx,'o',8)))return bad('短時間內建立太多訂單，請一小時後再試。',429);
  if(d.plan==='founder'&&(await founderLeft(env))<1)return bad('創始價名額已滿，可以改選自助版。',409);
  const now=Date.now(),day=new Date(now+288e5).toISOString().slice(2,10).replaceAll('-',''),id=day+'-'+rand(4),token=rand(24);
  await env.DB.prepare('INSERT INTO orders(id,token,plan,price,name,email,ig,status,created,consent_at,terms_v) VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(id,token,d.plan,p.price,name,email,ig,'unpaid',now,now,cfg.termsVersion).run();
  return json({...view({id,plan:d.plan,price:p.price,status:'unpaid',created:now}),token})}
export async function onRequestPut(ctx){const {request,env}=ctx,d=await body(request);if(!d)return bad('資料不完整。');
  const o=await env.DB.prepare('SELECT * FROM orders WHERE id=?').bind(str(d.id,20)).first();if(!o||!(await same(o.token,str(d.token,40))))return bad('找不到這筆訂單。',404);
  const payer=str(d.payer,40),at=str(d.paidAt,40);if(!payer||!at)return bad('請填街口顯示的名稱和付款時間，我才對得到帳。');
  if(!['unpaid','checking'].includes(o.status))return bad('這筆訂單已經處理過了。',409);
  await env.DB.prepare("UPDATE orders SET status='checking',payer=?,paid_at=? WHERE id=? AND status IN('unpaid','checking')").bind(payer,at,o.id).run();
  if(o.status==='unpaid')notify(ctx,`新付款待核對：${o.id}，NT$${o.price}`);return json(view({...o,status:'checking',payer}))}
