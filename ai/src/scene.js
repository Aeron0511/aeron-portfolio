// 首頁主場景：一支影片被拆成六層 → 攤平成時間軸 → 合回成片 → 拉遠成一整個月的內容牆 → 衝進琥珀色那一格
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,Group,Mesh,PlaneGeometry,BoxGeometry,EdgesGeometry,LineSegments,LineBasicMaterial,MeshBasicMaterial,MeshStandardMaterial,ShaderMaterial,TextureLoader,VideoTexture,CanvasTexture,SRGBColorSpace,ACESFilmicToneMapping,PMREMGenerator,SpotLight,PointLight,Vector3,InstancedMesh,Object3D,AdditiveBlending,DoubleSide,LinearFilter,MathUtils} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const {clamp,lerp}=MathUtils,FH=2,FW=FH*1280/544,AMBER='#f5a524';
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const span=(a,b,x)=>io(clamp((x-a)/(b-a),0,1));
export const BEATS=7;

export async function start(stage,{reduced,assets}){
 const phone=()=>innerWidth/innerHeight<.85;
 const r=new WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 r.toneMapping=ACESFilmicToneMapping;r.setClearColor('#0c0906');
 stage.prepend(r.domElement);r.domElement.setAttribute('aria-hidden','true');
 const sc=new Scene();sc.fog=new Fog('#0c0906',16,46);
 const cam=new PerspectiveCamera(32,1,.05,120);
 const pm=new PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.28;
 const key=new SpotLight('#ffc27a',260,40,.5,.7);key.position.set(-6,9,7);key.target.position.set(1,0,0);sc.add(key,key.target);
 const tl=new TextureLoader(),load=u=>tl.loadAsync(assets+u).then(t=>{t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t});
 await Promise.all([document.fonts.load('800 100px Seed','開剪'),document.fonts.load('700 40px Seed','字幕')]);
 const [bgT,atlas,still]=await Promise.all([load('bg.webp'),load('atlas.webp'),load('person.webp')]);

 // ── 文字貼圖
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
 const F='Seed,"Noto Sans TC",sans-serif';
 const cardT=canvas(2048,870,(g,w,h)=>{g.font='800 640px '+F;g.textAlign='center';g.textBaseline='middle';g.fillStyle=AMBER;g.fillText('開',w*.215,h*.47);g.fillText('剪',w*.79,h*.47)});
 const capT=canvas(2048,870,(g,w,h)=>{g.font='700 76px '+F;g.textBaseline='middle';g.shadowColor='#000';g.shadowBlur=18;const a='你只管把話講好，',b='剩下交給系統',wa=g.measureText(a).width,wb=g.measureText(b).width;let x=(w-wa-wb)/2;g.fillStyle='#fff';g.fillText(a,x,h*.88);g.fillStyle='#ffc24d';g.fillText(b,x+wa,h*.88)});
 const gradeT=canvas(1024,436,(g,w,h)=>{let l=g.createRadialGradient(w*.2,h*.1,0,w*.2,h*.1,w*.75);l.addColorStop(0,'rgba(255,150,50,.55)');l.addColorStop(.5,'rgba(255,110,40,.16)');l.addColorStop(1,'rgba(10,40,50,.32)');g.fillStyle=l;g.fillRect(0,0,w,h)});
 const wavT=canvas(2048,870,(g,w,h)=>{for(let i=0;i<150;i++){const e=Math.abs(Math.sin(i*.21)*Math.sin(i*.057+1)*Math.cos(i*.9))*.9+.05,H=e*h*.5;g.fillStyle=i%9?'rgba(247,238,221,.8)':AMBER;g.beginPath();g.roundRect(60+i*12.9,h*.5-H/2,6,H,3);g.fill()}});
 const label=t=>canvas(512,96,(g,w,h)=>{g.font='700 52px '+F;g.textBaseline='middle';g.fillStyle='#f7eedd';g.fillText(t,4,h/2)});

 // ── 人物：上半彩色、下半透明度的合成影片
 const v=document.createElement('video');Object.assign(v,{src:assets+'person.mp4',muted:true,loop:true,playsInline:true,preload:'auto'});v.setAttribute('playsinline','');
 const vt=new VideoTexture(v);vt.colorSpace=SRGBColorSpace;vt.minFilter=LinearFilter;
 const pMat=new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,uniforms:{v:{value:vt},s:{value:still},live:{value:0},o:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D v,s;uniform float live,o;varying vec2 u;void main(){vec4 a=texture2D(s,u);if(live>.5){a.rgb=pow(texture2D(v,vec2(u.x,.5+u.y*.5)).rgb,vec3(2.2));a.a=smoothstep(.05,.95,texture2D(v,vec2(u.x,u.y*.498)).g);}gl_FragColor=vec4(a.rgb*1.06,a.a*o);\n#include <colorspace_fragment>\n}'});
 v.addEventListener('playing',()=>pMat.uniforms.live.value=1);

 // ── 六層
 const film=new Group();sc.add(film);
 const pg=new PlaneGeometry(FW,FH);
 const edge=new EdgesGeometry(new BoxGeometry(FW,FH,.03));
 const img=t=>new MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:DoubleSide,toneMapped:false,fog:false});
 const C=['#94734a',AMBER,'#2c9488','#c8552c','#efe4cd','#66788f'];
 const names=['背景素材','字卡','人物','調色','字幕','音效'],mats=[img(bgT),img(cardT),pMat,img(gradeT),img(capT),img(wavT)];
 const layers=names.map((n,i)=>{const g=new Group(),m=new Mesh(pg,mats[i]);m.renderOrder=10+i*3;
  const gl=new Mesh(pg,new MeshStandardMaterial({color:'#fff',transparent:true,opacity:0,roughness:.12,metalness:.1,depthWrite:false,side:DoubleSide}));gl.position.z=-.004;gl.renderOrder=9+i*3;
  const e=new LineSegments(edge,new LineBasicMaterial({color:C[i],transparent:true,opacity:0}));e.renderOrder=11+i*3;
  const l=new Mesh(new PlaneGeometry(1.1,.206),img(label(n)));l.position.set(-FW/2+.56,FH/2+.15,0);l.renderOrder=40;
  g.add(gl,m,e,l);film.add(g);return{g,m,gl,e,l}});

 // ── 時間軸：每一層對應一條軌道
 const TLW=9.4,RH=.34,RZ=.52,track=new Group();sc.add(track);
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const cuts=[[1.6,.9,1.3,2.1,.8,1.5,1.2],[0,1.1,.9,1.4,0,1.6,.4,1.2,0,1.3],[2.3,1.7,.6,2.4,2.4],[4.2,5.2],Array.from({length:22},()=>.25+rnd()*.35),Array.from({length:40},()=>.1+rnd()*.24)];
 const boxes=[];
 cuts.forEach((a,i)=>{const sum=a.reduce((x,y)=>x+y,0);let x=-TLW/2;a.forEach((w,k)=>{const W=w/sum*TLW;if(!(i===1&&k%2===0)&&!(i===5&&k%3===1)&&W>.05)boxes.push({i,x:x+W/2,w:W-.045,h:i===5?.05+rnd()*.2:i===3?.06:.13});x+=W})});
 const unit=new RoundedBoxGeometry(1,1,1,3,.06);
 const clips=C.map((c,i)=>{const b=boxes.filter(b=>b.i===i),m=new InstancedMesh(unit,new MeshStandardMaterial({color:c,roughness:.3,metalness:.25,transparent:true}),b.length);m.frustumCulled=false;track.add(m);return{b,m}});
 const hero=clips[4].b[9];
 const floor=new Mesh(new PlaneGeometry(60,40),new MeshStandardMaterial({color:'#1a130b',roughness:.38,metalness:.55,transparent:true,opacity:0}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.03;sc.add(floor);
 const ph=new Group(),phM=new MeshBasicMaterial({color:'#ffd79a',transparent:true,toneMapped:false}),bar=new Mesh(new BoxGeometry(.03,.03,RZ*6+.5),phM);
 const gT=canvas(128,128,(g)=>{const l=g.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,'rgba(255,180,80,.9)');l.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=l;g.fillRect(0,0,128,128)});
 const glM=new MeshBasicMaterial({map:gT,transparent:true,blending:AdditiveBlending,depthWrite:false,opacity:.5}),glow=new Mesh(new PlaneGeometry(1.7,RZ*6+2.2),glM);glow.rotation.x=-Math.PI/2;glow.position.y=-.27;
 const phL=new PointLight('#ffae4a',7,4.5);phL.position.y=.6;const shM=new MeshBasicMaterial({color:'#ffb75a',transparent:true,opacity:.2,blending:AdditiveBlending,depthWrite:false,side:DoubleSide}),sheet=new Mesh(new PlaneGeometry(RZ*6+.5,.6),shM);sheet.rotation.y=Math.PI/2;bar.position.y=.3;ph.add(bar,sheet,glow,phL);track.add(ph);
 const O=new Object3D();

 // ── 內容牆：7 欄 5 列，一格是一天
 const wall=new Group();sc.add(wall);const GX=FW+.3,GY=FH+.3,C0=3,R0=2;
 const amber=new Vector3();const slotG=new EdgesGeometry(new PlaneGeometry(FW,FH)),tiles=[];let k=0;
 const pattern=['1101101','1110111','111X110','11A0100','1000000'];
 const bars=[],barG=new RoundedBoxGeometry(.34,1,.34,2,.03);barG.translate(0,.5,0);
 pattern.forEach((row,y)=>[...row].forEach((c,x)=>{const px=(x-C0)*GX,py=(R0-y)*GY,g=new Group();g.position.set(px,py,0);wall.add(g);
  const day=y*7+x+1;if(day<=31){const d=new Mesh(new PlaneGeometry(.5,.25),img(canvas(128,64,(q)=>{q.font='700 40px '+F;q.fillStyle='#f7eedd';q.fillText(day,2,46)})));d.position.set(-FW/2+.35,FH/2-.24,.02);d.material.opacity=0;g.add(d);tiles.push({g,day:d,x,y,d:Math.hypot(x-C0,y-R0),m:[]})}else{tiles.push({g,x,y,d:Math.hypot(x-C0,y-R0),m:[]})}
  const T=tiles[tiles.length-1];const addBars=k=>{for(let b=0;b<4;b++){const m2=new MeshStandardMaterial({color:b===3?AMBER:'#efe4cd',roughness:.3,metalness:.2,transparent:true}),q=new Mesh(barG,m2);q.position.set(FW/2-1.62+b*.44,-FH/2+.1,.26);g.add(q);bars.push({q,h:[.4,.68,1.0,1.4][b]*(.6+((k*37)%10)/17),x,b})}};
  if(c==='1'){const p=new PlaneGeometry(FW,FH),u=p.attributes.uv,cx=k%5,cy=k/5|0;k++;for(let i=0;i<4;i++)u.setXY(i,(cx+u.getX(i))/5,1-(cy+1-u.getY(i))/4);const m=new Mesh(p,img(atlas));g.add(m);T.m.push(m.material);T.img=m.material;
   if((k*7)%5!==1)addBars(k);}
  else if(c==='X'){addBars(3);}
    else if(c==='A'){const m=new Mesh(pg,new MeshBasicMaterial({color:AMBER,toneMapped:false,fog:false,transparent:true}));g.add(m);T.m.push(m.material);T.amber=1;amber.copy(g.position)}
  else if(c==='0'){const e=new LineSegments(slotG,new LineBasicMaterial({color:'#8a7350',transparent:true}));g.add(e);T.m.push(e.material);T.slot=1}
 }));

 // ── 鏡位（桌機、手機各一份）：[位置, 看向, 主體水平偏移, 主體垂直偏移]
 function shots(){const P=phone(),fit=a=>Math.max(1,a/cam.aspect);
  const h0=P?4.55:Math.min(3.36,5.5/cam.aspect);// 首屏填滿
  return P?[
   [[0,0,h0],[0,0,0],.0,.115],[[0,.0,4.4*fit(.75)+3],[0,0,0],0,.12],
   [[-7.4,3.2,14.5],[.2,-.1,0],0,.17],[[-3.4,3.9,5.4],[.1,-1,.1],0,.17],
   [[0,1,36],[0,-.6,0],0,.12],[[-6,4,19],[1.6,.4,0],0,.16],[[amber.x,amber.y,1.0],[amber.x,amber.y,0],0,0]]
  :[[[0,.0,h0],[0,.0,0],.2,0],[[0,0,4.6*fit(1.6)],[0,0,0],0,0],
   [[-7.3,2.75,10.3*fit(1.6)],[.1,-.15,0],.195,0],[[-3.7,2.3,4.7*fit(1.6)],[.5,-.95,-.1],.2,-.03],
   [[-8,3,23*fit(1.6)],[0,0,0],.2,0],[[-6.2,2.7,11.5*fit(1.6)],[2.2,.5,0],.17,0],[[amber.x,amber.y,1.0],[amber.x,amber.y,0],0,0]]}
 let S,W,H;
 function size(){W=stage.clientWidth;H=stage.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,W<800?1.5:2));r.setSize(W,H,false);cam.aspect=W/H;S=shots()}
 size();addEventListener('resize',size);
 const mouse={x:0,y:0,a:0,b:0};if(matchMedia('(hover:hover)').matches&&!reduced)addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5},{passive:true});
 const A=new Vector3(),B=new Vector3(),L=new Vector3();

 function draw(p,time){ // p：0..6
  const i=Math.min(BEATS-2,Math.floor(p)),f=p-i;
  // 每個鏡位前後都留一段停格
  const t=i===5?Math.pow(ss(.12,1,f),1.35):io(clamp((f-.2)/.62,0,1));
  const a=S[i],b=S[i+1];A.fromArray(a[0]).lerp(B.fromArray(b[0]),t);L.fromArray(a[1]).lerp(B.fromArray(b[1]),t);
  mouse.a+=(mouse.x-mouse.a)*.05;mouse.b+=(mouse.y-mouse.b)*.05;const amp=(p<.5?.12:A.z*.05)*(1-ss(5.2,6,p));
  cam.position.set(A.x+mouse.a*amp*2,A.y-mouse.b*amp,A.z);
  if(!reduced&&p<.6)cam.position.z-=Math.sin(time*.35)*.025;
  cam.lookAt(L);const ox=lerp(a[2],b[2],t),oy=lerp(a[3],b[3],t);cam.setViewOffset(W,H,-ox*W,oy*H,W,H);cam.updateProjectionMatrix();
  // 進場：字卡、字幕疊上；再拆層；攤平；合回
  const add=ss(.35,.8,p),ex=span(1.12,1.85,p),flat=span(2.2,2.85,p)*(1-span(3.2,3.75,p)),back=ss(3.2,3.75,p),boxesUp=ss(.62,1,flat),far=ss(3.45,4,p);
  layers.forEach((l,n)=>{const e=ex*(1-back),z=(n-2.5)*1.02*e+n*.004;
   const ry=(2.5-n)*-RZ;
   l.g.position.set(0,lerp(0,-1,flat),lerp(z,ry,flat));l.g.rotation.x=-Math.PI/2*flat;
   const sx=lerp(1,TLW/FW,flat),sy=lerp(1,RH/FH,flat);l.m.scale.set(sx,sy,1);l.gl.scale.copy(l.m.scale);l.e.scale.set(sx,sy,1);
   const vis=n===0||n===2?1:n===3?.75*Math.max(add,.35):n===5?e*.9:add,o=vis*(1-boxesUp);
   if(n===2)l.m.material.uniforms.o.value=o;else l.m.material.opacity=o;
   l.gl.material.opacity=.07*e*(1-flat)+.0;l.e.material.opacity=Math.max(e*.9*(1-flat*.7),0)*(1-boxesUp*.6);
   l.l.material.opacity=ss(.55,1,e)*(1-ss(0,.3,flat));l.l.visible=l.l.material.opacity>.01});
  layers[1].m.scale.multiplyScalar(lerp(1.18,1,add));
  film.visible=p<5.98;
  // 軌道
  track.visible=boxesUp>.001;floor.material.opacity=ss(.3,1,flat)*.9;floor.visible=floor.material.opacity>.01;
  if(track.visible){const x=lerp(-TLW*.46,TLW*.42,clamp((p-2.65)/.95,0,1));ph.position.set(x,-.75,0);phM.opacity=glM.opacity=boxesUp;glM.opacity*=.5;shM.opacity=.2*boxesUp;phL.intensity=7*boxesUp;
   clips.forEach(({b,m},n)=>{m.material.opacity=Math.min(1,boxesUp*3);b.forEach((q,j)=>{const near=Math.exp(-Math.pow((q.x-x)*1.6,2)),up=boxesUp*q.h*(1+near*.9),lift=q===hero?ss(2.85,3.05,p)*(1-ss(3.15,3.3,p))*.34:0;
     O.position.set(q.x,-1.01+up/2+lift,(2.5-n)*-RZ);O.rotation.set(0,0,lift*.25);O.scale.set(q.w,Math.max(.001,up),RH*.92);O.updateMatrix();m.setMatrixAt(j,O.matrix)});m.instanceMatrix.needsUpdate=true})}
  // 內容牆：從中間那一格往外長出來
  wall.visible=far>.001;
  if(wall.visible){tiles.forEach(T=>{const s=ss(T.d*.1,T.d*.1+.45,far*1.02);T.g.position.z=(1-s)*(5+T.d*1.3);T.g.scale.setScalar(lerp(.7,1,s));T.m.forEach(m=>m.opacity=s*(T.slot?.45:1));if(T.day)T.day.material.opacity=s*(T.slot?.8:.0)});
   const g=ss(4.25,5,p);bars.forEach(({q,h,x,b})=>{const u=ss(b*.13+Math.abs(x-3)*.03,b*.13+.45+Math.abs(x-3)*.03,g);q.scale.y=Math.max(.001,h*u);q.visible=u>.002})}
  key.intensity=260*(1-.5*far);
  r.render(sc,cam)}
 r.compile(sc,cam);
 return{draw,video:v,destroy(){removeEventListener('resize',size);r.dispose()}}
}
