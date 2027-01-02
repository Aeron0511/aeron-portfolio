import {json,bad,body,str,same,limit} from '../_lib.js';
const ok=async c=>{const k=c.env.ADMIN_KEY,h=(c.request.headers.get('authorization')||'').replace(/^Bearer /,'');if(!k||k.length<16)return bad('後台密碼還沒設定。',503);if(await same(k,h))return null;return (await limit(c,'a',20))?bad('密碼不對。',401):bad('嘗試太多次，請一小時後再試。',429)};
const S=['unpaid','checking','paid','shipped','cancelled'];
export async function onRequestGet(c){const e=await ok(c);if(e)return e;const [o,s]=await c.env.DB.batch([c.env.DB.prepare('SELECT id,plan,price,name,email,ig,status,created,payer,paid_at,note,consent_at,terms_v FROM orders ORDER BY created DESC LIMIT 1000'),c.env.DB.prepare('SELECT email,src,created FROM subs ORDER BY created DESC LIMIT 20000')]);return json({orders:o.results,subs:s.results})}
export async function onRequestPut(c){const e=await ok(c);if(e)return e;const d=await body(c.request);if(!d)return bad('資料不完整。');
  if(d.unsub){await c.env.DB.prepare('DELETE FROM subs WHERE email=?').bind(str(d.unsub,120)).run();return json({ok:true})}
  if(!S.includes(d.status))return bad('狀態不對。');const r=await c.env.DB.prepare('UPDATE orders SET status=?,note=? WHERE id=?').bind(d.status,str(d.note,300),str(d.id,20)).run();return r.meta.changes?json({ok:true}):bad('找不到這筆訂單。',404)}
