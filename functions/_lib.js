import cfg from '../ai/plans.js';
export {cfg};
export const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
export const bad=(m,s=400)=>json({error:m},s);
export const body=async r=>{try{const t=await r.text();if(t.length>8000)return null;const j=JSON.parse(t);return j&&typeof j==='object'?j:null}catch{return null}};
export const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
export const mail=v=>{const m=str(v,120).toLowerCase();return /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/.test(m)?m:''};
export const isOpen=env=>env.FORCE_OPEN==='1'||!!(cfg.open&&cfg.qr);
export const rand=n=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=crypto.getRandomValues(new Uint8Array(n));return [...b].map(x=>a[x%32]).join('')};
export const same=async(a,b)=>{const h=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),[x,y]=await Promise.all([h(a),h(b)]);let d=0;x.forEach((v,i)=>d|=v^y[i]);return d===0};
// 每個來源每小時的次數上限。只存雜湊，不存 IP
export async function limit(ctx,kind,max){const ip=ctx.request.headers.get('cf-connecting-ip')||'local',h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode((ctx.env.ADMIN_KEY||'')+ip))),hour=Math.floor(Date.now()/36e5),k=kind+hour+[...h.slice(0,8)].map(v=>v.toString(16).padStart(2,'0')).join('');
  const r=await ctx.env.DB.prepare('INSERT INTO hits(k,n,hour) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n').bind(k,hour).first();
  if(r.n===1)ctx.waitUntil(ctx.env.DB.prepare('DELETE FROM hits WHERE hour<?').bind(hour-2).run());return r.n<=max}
export async function founderLeft(env){const r=await env.DB.prepare("SELECT COUNT(*) n FROM orders WHERE plan='founder' AND status!='cancelled' AND NOT (status='unpaid' AND created<?)").bind(Date.now()-cfg.holdHours*36e5).first();return Math.max(0,cfg.founderLimit-r.n)}
export const notify=(ctx,t)=>{const u=ctx.env.NOTIFY_WEBHOOK;if(u)ctx.waitUntil(fetch(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({content:t})}).catch(()=>{}))};
