import {common,person,gsap,Flip,$,$$,reduced} from './common.js';
common();
// 剪輯示範：真的把背景、字卡、人物、字幕分層合成
(()=>{const ed=$('.ed');if(!ed)return;const D=20,A=ed.dataset.assets;person($('.pp',ed),A+'person.mp4');
const pics=[[0,7,'口播'],[7,9.5,'素材'],[9.5,14.5,'口播'],[14.5,17,'素材'],[17,20,'口播']];
const caps=[[0,2.4,'你只管把話講好'],[2.4,5,'剩下的 **交給系統**'],[5,7,'素材丟進來'],[7,9.5,'它先排 **分鏡**'],[9.5,12,'你沒點頭'],[12,14.5,'它 **不會開剪**'],[14.5,17,'剪完想改哪裡'],[17,20,'就 **點哪一格**']];
const cards=[[2.4,5,'開剪'],[9.5,14.5,'點頭'],[17,20,'再改']];const snd=Array.from({length:70},(_,i)=>Math.abs(Math.sin(i*.6)*Math.cos(i*.23))*.85+.1);
const lane=(k,a,c)=>{$('[data-l='+k+']',ed).innerHTML=a.map(s=>`<span class="sg" style="left:${s[0]/D*100}%;width:${(s[1]-s[0])/D*100}%;background:${c(s)}">${s[2].replace(/\*\*/g,'')}</span>`).join('')};
lane('pic',pics,s=>s[2]==='素材'?'var(--c1)':'var(--c3)');lane('card',cards,()=>'var(--amber)');lane('cap',caps,s=>s[2].includes('**')?'#ffd58a':'var(--c5)');
$('[data-l=snd]',ed).innerHTML=snd.map((h,i)=>`<i style="left:${i/70*100}%;height:${h*100}%"></i>`).join('');
const on={bg:1,man:1,card:1,cap:1},st=$('.stage',ed),cap=$('.cap',ed),card=$('.card-t',ed),head=$('.head',ed),rg=$('.scrub',ed),time=$('.time',ed),pb=$('.play',ed),alts=$$('.alt',ed);let t=3,play=false,last=0,pk=-2;
const at=(a,u)=>a.findIndex(s=>u>=s[0]&&u<s[1]),f=x=>'0:'+String(Math.floor(x)).padStart(2,'0');
function draw(){const u=Math.min(t,D-.01),p=at(pics,u),c=at(caps,u),k=at(cards,u);st.classList.toggle('mat',pics[p][2]==='素材');alts.forEach((e,i)=>e.classList.toggle('on',(p===1&&i===0)||(p===3&&i===1)));
 cap.innerHTML=on.cap?caps[c][2].replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'):'';
 if(k!==pk){pk=k;card.textContent=k<0?'':cards[k][2];if(k>=0&&!reduced)card.animate([{transform:'scale(1.35)',opacity:0,filter:'blur(8px)'},{transform:'none',opacity:1,filter:'none'}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'})}
 for(const x in on)st.classList.toggle('no-'+x,!on[x]);
 head.style.transform=`translateX(${rg.offsetLeft+rg.offsetWidth*t/D-1.5}px)`;time.textContent=f(t)+' / '+f(D);rg.value=t;rg.setAttribute('aria-valuetext',f(t)+'，字幕：'+(cap.textContent||'關閉'))}
function loop(n){if(!play)return;t+=(n-last)/1000;last=n;if(t>=D){t=D;stop()}draw();if(play)requestAnimationFrame(loop)}
function stop(){play=false;pb.textContent=t>=D?'重播':'播放'}
pb.onclick=()=>{if(play)return stop();if(t>=D)t=0;play=true;pb.textContent='暫停';last=performance.now();requestAnimationFrame(loop)};
rg.oninput=()=>{t=+rg.value;stop();draw()};
$$('[data-t]',ed).forEach(b=>b.onclick=()=>{const k=b.dataset.t;on[k]=!on[k];b.setAttribute('aria-pressed',!!on[k]);draw()});
addEventListener('resize',draw);draw();document.fonts.ready.then(draw)})();
// 排程看板：卡片真的飛到下一欄
(()=>{const kb=$('.kb');if(!kb)return;const S=['題目','寫稿','剪輯','已發布'],cols=$('.cols',kb),say=$('[role=status]',kb);const init=[['早八前的十分鐘',0],['第一次租屋踩的雷',0],['通勤時我在聽什麼',1],['宿舍收納前後對比',2],['週末市集一日店長',3]];
cols.innerHTML=S.map(h=>`<section class="col"><h3><span>${h}</span><span class="n"></span></h3><div></div></section>`).join('');const box=$$('.col div',cols);
const cs=init.map(([n],j)=>{const b=document.createElement('button');b.type='button';b.className='kc';b.dataset.flipId=j;b.innerHTML=`<span>${n}</span><small></small><span class="cp">${['24 小時','72 小時','7 天','30 天'].map(x=>`<i>${x}</i>`).join('')}</span>`;b.onclick=()=>mv(j);return{n,b,s:0}});
const paint=c=>{box[c.s].append(c.b);c.b.classList.toggle('done',c.s===3);$('small',c.b).textContent=c.s<3?'點一下，移到'+S[c.s+1]:'四個時間點待填';c.b.setAttribute('aria-disabled',c.s===3)};
const count=()=>$$('.n',cols).forEach((e,i)=>e.textContent=cs.filter(c=>c.s===i).length);
function mv(j){const c=cs[j];if(c.s>2)return;const st=Flip.getState($$('.kc',cols));c.s++;paint(c);count();c.b.focus({preventScroll:true});say.textContent=`「${c.n}」已移到${S[c.s]}`;c.b.style.zIndex=5;Flip.from(st,{duration:reduced?0:.55,ease:'io',onComplete:()=>c.b.style.zIndex=''})}
const reset=()=>{const st=Flip.getState($$('.kc',cols));init.forEach(([,s],j)=>{cs[j].s=s;paint(cs[j])});count();if(!reduced)Flip.from(st,{duration:.5,ease:'io',stagger:.03})};
init.forEach(([,s],j)=>{cs[j].s=s;paint(cs[j])});count();$('.reset',kb).onclick=()=>{reset();say.textContent='看板已還原'}})();
// 課程單元：一條軌道跟著捲動往下走
if(!reduced&&$('.syl'))gsap.fromTo('.syl .rail i',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.syl',start:'top 65%',end:'bottom 65%',scrub:.4}});
