import {common,gsap,ScrollTrigger,$,$$,reduced} from './common.js';
import {start,BEATS} from './scene.js';
const doc=document.documentElement,wrap=$('.im'),stage=$('.im-stage'),beats=$$('.beat'),head=$('header.top');
const plain=()=>{doc.classList.remove('gl');doc.classList.add('plain');ScrollTrigger.refresh()};
const prog=()=>{const r=wrap.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))};
async function go(){
 const slow=setTimeout(plain,12000);let api;
 try{const t=document.createElement('canvas');if(!t.getContext('webgl2'))throw 0;api=await start(stage,{reduced,assets:stage.dataset.assets})}catch(e){clearTimeout(slow);console.warn(e);return plain()}
 clearTimeout(slow);if(doc.classList.contains('plain'))return api.destroy();
 let p=prog()*(BEATS-1),last=0,vis=false,run=false,fresh=true;
 const line=$('.im-line i');
 const text=()=>beats.forEach(b=>{const[a,z]=b.dataset.on.split(',').map(Number);b.classList.toggle('on',p>=a&&p<z)});
 function frame(n){if(!vis){run=false;api.video.pause();return}
  const to=prog()*(BEATS-1),dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;
  if(reduced)p=Math.round(to);else if(fresh)p=to;else p+=(to-p)*(1-Math.exp(-7*dt));fresh=false;
  text();line.style.transform=`scaleX(${p/(BEATS-1)})`;head.classList.toggle('dark',p>5.6);api.draw(p,n/1000);requestAnimationFrame(frame)}
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!run){run=fresh=true;last=performance.now();if(!reduced)api.video.play().catch(()=>{});requestAnimationFrame(frame)}}).observe(wrap);
 api.draw(p,0);text();doc.classList.add('ready');
 addEventListener('pointerdown',()=>{if(vis&&!reduced)api.video.play().catch(()=>{})},{once:true});
 window.__beat=k=>{scrollTo(0,wrap.offsetTop+(wrap.offsetHeight-innerHeight)*k/(BEATS-1))};
}
if(doc.classList.contains('gl'))go();else plain();
common();
// 課程膠卷：兩條以不同速度橫移
const mm=gsap.matchMedia();
mm.add('(min-width:861px) and (prefers-reduced-motion:no-preference)',()=>{const sec=$('.reelroom'),rows=$$('.strip',sec);const D=()=>Math.max(...rows.map(x=>x.scrollWidth))-innerWidth;
 const tl=gsap.timeline({scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+D()*1.05,pin:$('.pin',sec),scrub:.6,invalidateOnRefresh:true}});
 tl.to(rows[0],{x:()=>-(rows[0].scrollWidth-innerWidth),ease:'none',duration:1},0).fromTo(rows[1],{x:()=>innerWidth*.22},{x:()=>-(rows[1].scrollWidth-innerWidth),ease:'none',duration:1},0)});
// 常見問題之外的深色段落：header 顏色跟著底色換
$$('[data-amber]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 40px',end:'bottom 40px',onToggle:t=>head.classList.toggle('dark',t.isActive)}));
