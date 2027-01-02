import {json,bad,body,mail,str,limit} from '../_lib.js';
export async function onRequestPost(ctx){const d=await body(ctx.request);if(!d||d.site)return bad('資料不完整。');const m=mail(d.email);if(!m)return bad('Email 格式不對，請再確認。');
  if(!(await limit(ctx,'s',10)))return bad('送出太多次，請一小時後再試。',429);
  await ctx.env.DB.prepare('INSERT INTO subs(email,src,created) VALUES(?,?,?) ON CONFLICT(email) DO NOTHING').bind(m,str(d.src,20),Date.now()).run();return json({ok:true})}
