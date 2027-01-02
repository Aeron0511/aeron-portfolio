import {common,gsap,ScrollTrigger,$,$$,reduced} from './common.js';
import G from './glyph.js';
common();
// 開場：影片牆裝在「剪」字裡，捲動時鏡頭從筆畫穿過去，變成滿版影片牆
(()=>{const win=$('.win'),st=$('.stick',win),gm=$('.gm',win),v=$('video',gm),cv=document.createElement('canvas'),g=cv.getContext('2d');if(!g)return;st.append(cv);
 const P=new Path2D(G.d),F=[235,686],poster=new Image();poster.src=v.poster;let W,H,D,r,p=0,vis=true;
 const size=()=>{W=st.clientWidth;H=st.clientHeight;D=Math.min(devicePixelRatio||1,W<700?2:1.6);cv.width=W*D;cv.height=H*D;let b=gm.getBoundingClientRect(),s=st.getBoundingClientRect();r={x:b.left-s.left,y:b.top-s.top,w:b.width,h:b.height}};
 const mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
 function draw(){const src=v.readyState>1?v:poster.complete&&poster.naturalWidth?poster:null;if(!src)return;
  const z=Math.min(1,p/.72),s0=r.w/G.w,s1=Math.max(H/96,W/400)*1.12,s=s0*(s1/s0)**z,e=ease(z),cx=mix(r.x+F[0]*s0,W/2,e),cy=mix(r.y+F[1]*s0,H/2,e);
  const A=1.5,cov=(w,h)=>w/h>A?[w,w/A]:[h*A,h],[aw,ah]=cov(r.w,r.h),[bw,bh]=cov(W,H),w=mix(aw,bw,e),h=mix(ah,bh,e),x=mix(r.x+(r.w-aw)/2,(W-bw)/2,e),y=mix(r.y+(r.h-ah)/2,(H-bh)/2,e);
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.save();if(z<1){g.setTransform(s*D,0,0,s*D,(cx-F[0]*s)*D,(cy-F[1]*s)*D);g.clip(P)}g.setTransform(D,0,0,D,0,0);g.drawImage(src,x,y,w,h);
  const k=Math.max(0,Math.min(1,(p-.66)/.14));if(k){g.fillStyle=`rgba(0,0,0,${.58*k})`;g.fillRect(0,0,W,H)}g.restore()}
 const loop=()=>{if(!vis)return;draw();requestAnimationFrame(loop)};
 size();addEventListener('resize',()=>{size();draw()});
 const go=()=>{draw();document.documentElement.classList.add('ready')};poster.decode().then(go,go);
 if(reduced)return;
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){v.play().catch(()=>{});loop()}else v.pause()}).observe(win);
 addEventListener('pointerdown',()=>v.play().catch(()=>{}),{once:true});
 const o={p:0};gsap.to(o,{p:1,ease:'none',onUpdate:()=>{p=o.p},scrollTrigger:{trigger:win,start:'top top',end:()=>'+='+(win.offsetHeight-2*innerHeight),scrub:.5,invalidateOnRefresh:true}});
 const tl=gsap.timeline({scrollTrigger:{trigger:win,start:'top top',end:()=>'+='+(win.offsetHeight-2*innerHeight),scrub:.3,invalidateOnRefresh:true}});
 tl.to('.hero-t,.win .vnav',{autoAlpha:0,x:-60,duration:.16,ease:'none'},.04).fromTo('.wall-t',{autoAlpha:0},{autoAlpha:1,duration:.1,ease:'none'},.72).from('.wall-t .l',{xPercent:i=>i?7:-7,duration:.28,ease:'power2.out'},.72);
})();
if(!reduced){const m=gsap.matchMedia();
 // 橘色巨字列：畫面跟著捲動在字之間撐開
 m.add('(min-width:861px)',()=>{$$('.say .row>i').forEach(i=>gsap.fromTo(i,{'--w':'.12em'},{'--w':'1.72em',ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top 92%',end:'top 38%',scrub:.4}}));
  const s=$('.rail-s');gsap.fromTo(s,{x:0},{x:()=>-(s.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:s,start:'top 88%',end:'bottom 12%',scrub:.5,invalidateOnRefresh:true}})});
}
