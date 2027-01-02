import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {SplitText} from 'gsap/SplitText';import {Flip} from 'gsap/Flip';import {CustomEase} from 'gsap/CustomEase';
gsap.registerPlugin(ScrollTrigger,SplitText,Flip,CustomEase);CustomEase.create('out','.23,1,.32,1');CustomEase.create('io','.77,0,.175,1');
export {gsap,ScrollTrigger,SplitText,Flip};
export const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const prep=t=>t.replace(/([\s\S])(?=([\s\S]))/gu,(m,a,b)=>/[，。、：；？！」）]/.test(b)||(/[\w,.@-]/.test(a)&&/[\w,.@-]/.test(b))?a:a+'\u200b');
export function common(){
 // 導覽列：往下讀時收起，往上捲就回來；首頁開場有自己的直排選單，先不顯示
 {const h=$('header.top'),w=$('.win');let y=scrollY,acc=0;const set=()=>{const n=scrollY,d=n-y;y=n;acc=Math.sign(d)===Math.sign(acc)?acc+d:d;h.classList.toggle('at',n<60);if(w&&n<w.offsetTop+w.offsetHeight-innerHeight*1.2)h.classList.add('up');else if(n<120||acc<-12)h.classList.remove('up');else if(acc>12)h.classList.add('up')};if(h){set();addEventListener('scroll',set,{passive:true})}}
 // 畫面上的影片：看得到才播，離開就停
 {const io=new IntersectionObserver(a=>a.forEach(({target:v,isIntersecting:i})=>{if(i&&!reduced){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{rootMargin:'120px'});$$('video[data-v]').forEach(v=>io.observe(v))}
 // 磁吸按鈕
 if(fine&&!reduced)$$('.btn').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.22);y((e.clientY-r.top-r.height/2)*.3)});b.addEventListener('pointerleave',()=>{x(0);y(0)})});
 // 方案列：橘色從游標進入的那一側刷滿
 $$('.pick').forEach(p=>{const f=$('.fill',p);const at=e=>{const r=p.getBoundingClientRect();return[(e.clientX-r.left)+'px',(e.clientY-r.top)+'px']};if(!fine)return;
  p.addEventListener('pointerenter',e=>{const[x,y]=at(e);f.style.setProperty('--x',x);f.style.setProperty('--y',y);f.offsetWidth;p.classList.add('on')});
  p.addEventListener('pointerleave',e=>{const[x,y]=at(e);f.style.setProperty('--x',x);f.style.setProperty('--y',y);p.classList.remove('on')})});
 if(reduced)return;
 document.fonts.ready.then(()=>{
  // 大標：逐字從遮罩裡升起
  $$('[data-rise]').forEach(h=>SplitText.create(h,{type:'words,chars',mask:'chars',prepareText:prep,wordDelimiter:'\u200b',onSplit:s=>gsap.from(s.chars,{yPercent:108,duration:1,ease:'out',stagger:.028,onComplete:()=>s.revert(),scrollTrigger:{trigger:h,start:'top 86%',once:true}})}));
  // 內文：跟著捲動逐字點亮
  $$('[data-light]').forEach(h=>SplitText.create(h,{type:'words,chars',prepareText:prep,wordDelimiter:'\u200b',onSplit:s=>gsap.fromTo(s.chars,{opacity:.2},{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:h,start:'top 82%',end:'bottom 52%',scrub:.4}})}));
  // 圖片：由下往上掀開，裡面反向位移
  $$('[data-wipe]').forEach((w,i)=>{const m=$('img,video,canvas',w)||w.firstElementChild;gsap.from(w,{clipPath:'inset(100% 0% 0% 0%)',duration:1.2,ease:'io',delay:(+w.dataset.wipe||0)*.09,scrollTrigger:{trigger:w.parentNode,start:'top 84%',once:true}});if(m)gsap.fromTo(m,{scale:1.25},{scale:1,duration:1.6,ease:'out',delay:(+w.dataset.wipe||0)*.09,scrollTrigger:{trigger:w.parentNode,start:'top 84%',once:true}})});
  // 字形窗：進畫面時從小放大，像鏡頭推近
  $$('.gm[data-z]').forEach(g=>gsap.fromTo(g,{scale:.82},{scale:1,ease:'none',scrollTrigger:{trigger:g,start:'top 98%',end:'center 55%',scrub:.5}}));
  // 內頁開場：字形窗跟著捲動慢慢放大離開
  $$('.h5 .gm').forEach(g=>{gsap.from(g,{scale:.9,duration:1.5,ease:'out'});gsap.to($('video',g),{scale:1.35,ease:'none',scrollTrigger:{trigger:g.parentNode,start:'top top',end:'bottom top',scrub:.4}})});
  ScrollTrigger.refresh();
 });
}
// 透明人物影片（上彩色、下透明度），用一小段 WebGL 合成到 canvas
export function person(cv,src){
 const v=document.createElement('video');Object.assign(v,{src,muted:true,loop:true,playsInline:true});v.setAttribute('playsinline','');
 const g=cv.getContext('webgl',{premultipliedAlpha:false,alpha:true});if(!g)return null;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D v;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(v,vec2(u.x,.5+u.y*.5)).rgb,smoothstep(.05,.95,texture2D(v,vec2(u.x,u.y*.498)).g));}'));
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,1);for(const[k,x]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,x);
 let vis=false;const f=()=>{if(!vis)return;if(v.readyState>1){g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,v);g.drawArrays(g.TRIANGLE_STRIP,0,4);cv.classList.add('ready')}requestAnimationFrame(f)};
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){if(!reduced)v.play().catch(()=>{});f()}else v.pause()}).observe(cv);
}
