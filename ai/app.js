// 首頁：可拖曳的示範時間軸
(()=>{const ed=document.querySelector('.ed');if(!ed)return;
const D=20,$=s=>ed.querySelector(s);
const pics=[[0,5,'口播'],[5,9.5,'素材'],[9.5,14.5,'口播'],[14.5,20,'素材']];
const caps=[[0,2.4,'你只管把話講好'],[2.4,5,'剩下的 **交給系統**'],[5,7.2,'素材丟進來'],[7.2,9.5,'它先排 **分鏡**'],[9.5,12,'你沒點頭'],[12,14.5,'它 **不會開剪**'],[14.5,17,'剪完想改哪裡'],[17,20,'就 **點哪一格**']];
const cards=[[2.4,5,'交出去'],[7.2,9.5,'先看分鏡'],[12,14.5,'你決定'],[17,20,'還能改']];
const col={pic:['var(--teal)','var(--violet)'],cap:['#d9ccb4','var(--lime)'],card:['var(--rose)']};
const lane=(k,a,f)=>{ed.querySelector('[data-l='+k+']').innerHTML=a.map((s,i)=>`<span class="sg" style="left:${s[0]/D*100}%;width:${(s[1]-s[0])/D*100}%;background:${f(s,i)}">${s[2].replace(/\*\*/g,'')}</span>`).join('')};
lane('pic',pics,s=>col.pic[s[2]==='素材'?1:0]);lane('cap',caps,s=>col.cap[s[2].includes('**')?1:0]);lane('card',cards,()=>col.card[0]);
const on={pic:1,cap:1,card:1},im=[...ed.querySelectorAll('.pic')],cap=$('.cap'),card=$('.card-t'),head=$('.head'),rg=$('.scrub'),time=$('.time'),pb=$('.play'),stage=$('.stage');
const at=(a,t)=>a.findIndex(s=>t>=s[0]&&t<s[1]);let t=0,play=false,last=0;
const f=x=>'0:'+String(Math.floor(x)).padStart(2,'0');
function draw(){const u=Math.min(t,D-.01),p=at(pics,u),c=at(caps,u),k=at(cards,u);
 im.forEach((e,i)=>e.classList.toggle('on',i===p));
 cap.innerHTML=on.cap&&c>=0?caps[c][2].replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'):'';
 if(on.card&&k>=0){const q=Math.min(1,(u-cards[k][0])/.22);card.textContent=cards[k][2];card.style.transform=`scale(${1.25-.25*q})`}else card.textContent='';
 const L=rg.offsetLeft,W=rg.offsetWidth;head.style.left=(L+W*t/D-1.5)+'px';time.textContent=f(t)+' / '+f(D);rg.value=t;rg.setAttribute('aria-valuetext',f(t)+'，字幕：'+(cap.textContent||'關閉'))}
function loop(n){if(!play)return;t+=(n-last)/1000;last=n;if(t>=D){t=D;stop()}draw();if(play)requestAnimationFrame(loop)}
function stop(){play=false;pb.textContent=t>=D?'重播':'播放'}
function go(){if(t>=D)t=0;play=true;pb.textContent='暫停';last=performance.now();requestAnimationFrame(loop)}
pb.onclick=()=>play?stop():go();
rg.max=D;rg.oninput=()=>{t=+rg.value;stop();draw()};
ed.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;on[k]=!on[k];b.setAttribute('aria-pressed',!!on[k]);ed.querySelector('[data-l='+k+']').classList.toggle('off',!on[k]);draw()});
addEventListener('resize',draw);t=2.8;draw();document.fonts&&document.fonts.ready.then(draw);
})();
// 內容中控室：排程看板示範
(()=>{const kb=document.querySelector('.kb');if(!kb)return;
const S=['題目','寫稿','剪輯','已發布'];let C=[['早八前的十分鐘',0],['第一次租屋踩的雷',0],['通勤時我在聽什麼',1],['宿舍收納前後對比',2],['週末市集一日店長',3]].map(([n,s])=>({n,s}));let hot=-1;
const cols=kb.querySelector('.cols');
function draw(foc){cols.innerHTML=S.map((h,i)=>`<section class="col"><h3><span>${h}</span><span>${C.filter(c=>c.s===i).length}</span></h3><div>${C.map((c,j)=>c.s!==i?'':i<3?`<button class="kc${j===hot?' new':''}" data-j="${j}">${c.n}<small>點一下，移到${S[i+1]}</small></button>`:`<p class="kc done${j===hot?' new':''}" tabindex="-1" data-j="${j}">${c.n}<small>待填：24 小時、72 小時、7 天、30 天</small></p>`).join('')}</div></section>`).join('');
 if(foc!=null)cols.querySelector(`[data-j="${foc}"]`).focus({preventScroll:true})}
cols.onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=+b.dataset.j;C[j].s++;hot=j;draw(j);kb.querySelector('[role=status]').textContent=`「${C[j].n}」已移到${S[C[j].s]}`};
kb.querySelector('.reset').onclick=()=>{[0,0,1,2,3].forEach((s,i)=>C[i].s=s);hot=-1;draw();kb.querySelector('[role=status]').textContent='看板已還原'};
draw()})();
