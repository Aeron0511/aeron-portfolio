import cfg from './plans.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ROOT=new URL('./',import.meta.url),DEMO=!!$('meta[name=demo]'),money=n=>'NT$'+n.toLocaleString('en-US');
const el=(t,a,...k)=>{const e=document.createElement(t);for(const i in a||{})i==='class'?e.className=a[i]:i.startsWith('on')?e[i]=a[i]:e.setAttribute(i,a[i]);e.append(...k);return e};
// 預覽模式：只在這個畫面裡模擬，不送出任何資料
const demo=(()=>{let o=null;return async(p,m,d)=>{await new Promise(r=>setTimeout(r,250));if(p==='plans')return{open:true,founderLeft:10};if(p==='subscribe')return{ok:true};
 if(m==='POST')return o={id:'270102-DEMO',token:'demo',plan:d.plan,price:cfg.plans[d.plan].price,status:'unpaid',created:Date.now()};if(m==='PUT')return o={...o,status:'checking',payer:d.payer};if(!o)throw Error('找不到這筆訂單。');return o}})();
export async function api(p,m='GET',d,h){if(DEMO)return demo(p.split('?')[0],m,d);let r;try{r=await fetch(new URL('api/'+p,ROOT),{method:m,headers:{...(d?{'content-type':'application/json'}:{}),...h},body:d?JSON.stringify(d):undefined})}catch{throw Error('連不上伺服器，請確認網路後再試一次。')}
 const j=await r.json().catch(()=>null);if(!j)throw Error('這個功能還沒開放，請先到 Instagram 私訊我。');if(!r.ok)throw Error(j.error||'沒有成功，請再試一次。');return j}
if(DEMO)document.body.append(el('p',{class:'demo'},'預覽版：可以走完整個流程，但不會送出資料'));
// 電子報
$$('form.sub-f').forEach(f=>{const m=$('[role=status]',f),b=$('button',f);f.onsubmit=async e=>{e.preventDefault();b.disabled=true;m.textContent='送出中';try{await api('subscribe','POST',{email:f.email.value,site:f.site.value,src:f.dataset.src||''});m.textContent='訂閱完成。第一封寄出時，你會在信箱看到我。';f.email.value=''}catch(x){m.textContent=x.message}b.disabled=false}});
// 方案狀態
const live=$$('[data-plan]').length||$('#buy')?api('plans').catch(()=>null):null;
live&&live.then(s=>{if(!s)return;const q=$('[data-founder]');if(q)q.textContent=s.founderLeft?`還有 ${s.founderLeft} 個名額`:'名額已滿';if(!s.open)$$('[data-plan]').forEach(a=>{a.textContent='開賣通知我';a.href='#news'})});
// 付款頁
const buy=$('#buy');if(buy){
 const mem={get(){try{return JSON.parse(localStorage.getItem('order')||'null')}catch{return null}},set(v){try{v?localStorage.setItem('order',JSON.stringify(v)):localStorage.removeItem('order')}catch{}}};
 const form=$('#order-f'),err=$('#err'),pick=()=>form.plan.value,sum=()=>{const p=cfg.plans[pick()];$('#s-name').textContent='剪輯工作台 '+p.name;$('#s-price').textContent=money(p.price);$('#s-get').replaceChildren(...p.get.map(t=>el('li',{},t)))};
 const want=new URLSearchParams(location.search).get('plan');
 $('#plan-list').append(...Object.entries(cfg.plans).filter(([,p])=>!p.contact).map(([k,p])=>el('label',{class:'opt'},Object.assign(el('input',{type:'radio',name:'plan',value:k}),{checked:k===(cfg.plans[want]&&!cfg.plans[want].contact?want:'guided'),onchange:sum}),el('span',{},el('b',{},p.name),el('small',{},p.who)),el('strong',{},money(p.price)))));sum();
 live.then(s=>{if(s&&!s.founderLeft){const i=$('input[value=founder]',form);i.disabled=true;i.closest('.opt').querySelector('small').textContent='名額已滿';if(i.checked){$('input[value=self]',form).checked=true;sum()}}
  if(!s||!s.open){$('#closed').hidden=false;form.hidden=true;$('.sumbox').hidden=true}});
 form.onsubmit=async e=>{e.preventDefault();err.textContent='';const b=$('button[type=submit]',form);b.disabled=true;try{const o=await api('order','POST',{plan:pick(),name:form.name_.value,email:form.email.value,ig:form.ig.value,terms:form.terms.checked,digital:form.digital.checked,site:form.site.value});mem.set({id:o.id,k:o.token});show(o,o.token,1)}catch(x){err.textContent=x.message;err.focus()}b.disabled=false};
 const ST={unpaid:['等你付款','用街口掃收款碼，付完回來填下面兩格。'],checking:['核對中','我會打開街口核對入帳，確認後寄信給你。'],paid:['已收到款項','安裝檔準備好就會寄到你的 Email。'],shipped:['已寄出','請到 Email 收安裝檔和步驟。沒看到的話，先找垃圾信匣。'],cancelled:['已取消','這筆訂單已取消。有問題請到 Instagram 私訊我。']};
 function show(o,k,move){form.hidden=true;$('.sumbox').hidden=true;$('#title').textContent=ST[o.status][0];$('#lead').textContent=ST[o.status][1];const v=$('#done');v.hidden=false;
  $('#o-id').textContent=o.id;$('#o-plan').textContent='剪輯工作台 '+cfg.plans[o.plan].name;$('#o-price').textContent=money(o.price);
  const q=$('#qr');q.replaceChildren(cfg.qr?el('img',{src:new URL(cfg.qr,ROOT),alt:'街口收款碼',width:280,height:280}):el('p',{},DEMO?'這裡會放你的街口收款碼':'收款碼準備中，請先不要付款，到 Instagram 私訊我。'));
  const due=new Date(o.created+cfg.holdHours*36e5);$('#due').textContent=`請在 ${due.getMonth()+1}/${due.getDate()} ${String(due.getHours()).padStart(2,'0')}:${String(due.getMinutes()).padStart(2,'0')} 前付款，超過要重新下單。`;
  $('#payblock').hidden=!['unpaid'].includes(o.status);const pf=$('#paid-f');pf.onsubmit=async e=>{e.preventDefault();const m=$('#perr');m.textContent='';const b=$('button',pf);b.disabled=true;try{show(await api('order','PUT',{id:o.id,token:k,payer:pf.payer.value,paidAt:pf.at.value}),k,1)}catch(x){m.textContent=x.message}b.disabled=false};
  $('#again').onclick=()=>{mem.set(null);location.href=location.pathname};if(move){scrollTo({top:0});$('#title').focus({preventScroll:true})}}
 const m=mem.get();if(m&&!want&&!DEMO)api('order?id='+encodeURIComponent(m.id),'GET',null,{'x-order-key':m.k}).then(o=>show(o,m.k)).catch(()=>{});
}
