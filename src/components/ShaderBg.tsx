import { useEffect, useRef, useState } from 'react'
import { VIDEOS, vThumb } from '@/data/portfolio'

/**
 * 全站動態背景，七種可選（BG_DEFAULT 決定上線用哪一種；預覽時可用網址 ?bg=1~7 切換）
 * 1 極光漸層　2 漸層網格　3 影片牆　4 粒子星系　5 液態金屬　6 半色調網點　7 聚光燈
 * 半解析度繪製、最多 30fps、分頁看不到時停止；偏好減少動態時只畫一格。
 */
export const BG_DEFAULT = 3

const HEAD = `
precision mediump float;
uniform vec2 r; uniform float t; uniform float s; uniform vec2 m;
vec2 h2(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453)*2.-1.; }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y)*.5+.5; }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n2(p); p=p*2.03+vec2(1.7,9.2); a*=.5; } return v; }
float dither(){ return (fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.*3.; }
`

const FRAG: Record<number, string> = {
  // 1 極光漸層
  1: `void main(){
  vec2 uv=gl_FragCoord.xy/r; vec2 p=uv*vec2(r.x/r.y,1.);
  float tt=t*.035+s*.9;
  vec2 q=vec2(fbm(p*1.1+vec2(tt,0.)), fbm(p*1.1+vec2(3.1,-tt)));
  float n=fbm(p*1.4+q*2.2+vec2(tt*.6,-tt*.4));
  vec3 col=vec3(.024,.035,.07);
  float hue=fract(s*.18);
  vec3 c1=mix(vec3(.30,.24,.95),vec3(.10,.62,.70),hue);
  vec3 c2=mix(vec3(.05,.55,.62),vec3(.98,.45,.32),hue);
  col=mix(col,c1*.75,smoothstep(.40,.90,n)*.85);
  col=mix(col,c2*.65,smoothstep(.52,.96,q.x)*.6);
  col+=vec3(.98,.46,.33)*.13*smoothstep(.62,1.,q.y)*(1.-uv.y);
  col+=vec3(.83,1.,.23)*.10*pow(smoothstep(.62,1.,n),3.);
  float vg=smoothstep(1.25,.35,length(uv-vec2(.5,.55)));
  col*=.62+.38*vg;
  gl_FragColor=vec4(col+dither(),1.);
}`,
  // 2 漸層網格：幾團大色塊柔和融合
  2: `void main(){
  vec2 uv=gl_FragCoord.xy/r; float a=r.x/r.y; vec2 p=uv*vec2(a,1.);
  float tt=t*.06+s*2.2;
  vec3 col=vec3(.035,.045,.09);
  vec2 w=vec2(fbm(p*.8+tt*.3),fbm(p*.8-tt*.3+4.))-.5; p+=w*.35;
  vec2 c1=vec2(a*(.25+.12*sin(tt*.9)), .75+.10*cos(tt*.7));
  vec2 c2=vec2(a*(.78+.10*cos(tt*.6)), .70+.12*sin(tt*.8));
  vec2 c3=vec2(a*(.55+.15*sin(tt*.5+1.)), .22+.10*cos(tt*.9));
  vec2 c4=vec2(a*(.12+.08*cos(tt*.7)), .18+.10*sin(tt*.6));
  col+=vec3(.32,.26,.95)*.85*exp(-pow(length(p-c1),2.)*4.5);
  col+=vec3(.10,.65,.80)*.70*exp(-pow(length(p-c2),2.)*5.);
  col+=vec3(.98,.45,.33)*.55*exp(-pow(length(p-c3),2.)*6.);
  col+=vec3(.78,.95,.30)*.30*exp(-pow(length(p-c4),2.)*8.);
  col=col/(1.+col*.55);
  gl_FragColor=vec4(col+dither(),1.);
}`,
  // 5 液態金屬
  5: `void main(){
  vec2 uv=gl_FragCoord.xy/r; vec2 p=uv*vec2(r.x/r.y,1.)*1.6;
  float tt=t*.05+s*1.5;
  vec2 q=vec2(fbm(p+tt),fbm(p+vec2(5.2,1.3)-tt));
  float n=fbm(p+q*2.5);
  float e=.01; float nx=fbm(p+vec2(e,0.)+q*2.5)-n; float ny=fbm(p+vec2(0.,e)+q*2.5)-n;
  vec3 N=normalize(vec3(-nx*60.,-ny*60.,1.));
  vec3 L=normalize(vec3(-.4,.6,.7));
  float d=max(dot(N,L),0.); float sp=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),24.);
  vec3 base=mix(vec3(.04,.05,.09),vec3(.30,.34,.45),d*d);
  base+=sp*vec3(.85,.92,1.)*.8;
  base+=vec3(.25,.2,.8)*.18*smoothstep(.5,.9,q.x)+vec3(.9,.45,.3)*.10*smoothstep(.55,.95,q.y);
  float vg=smoothstep(1.3,.3,length(uv-.5)); base*=.55+.45*vg;
  gl_FragColor=vec4(base+dither(),1.);
}`,
  // 6 半色調網點
  6: `void main(){
  float cell=r.y/46.;
  vec2 g=gl_FragCoord.xy/cell; vec2 id=floor(g); vec2 f=fract(g)-.5;
  vec2 uv=id*cell/r; vec2 p=uv*vec2(r.x/r.y,1.);
  float tt=t*.06+s*1.8;
  float n=fbm(p*1.6+vec2(tt,-tt*.6));
  float rad=smoothstep(.35,.85,n)*.46;
  float dot=smoothstep(rad,rad-.08,length(f));
  vec3 bg=vec3(.03,.04,.08);
  vec3 c=mix(vec3(.30,.26,.95),vec3(.10,.70,.80),uv.x);
  c=mix(c,vec3(.98,.47,.34),smoothstep(.65,.9,n)*.6);
  vec3 col=mix(bg,c*.9,dot*.85);
  col+=vec3(.2,.15,.6)*.10*(1.-uv.y);
  gl_FragColor=vec4(col+dither(),1.);
}`,
}

function useBg() {
  const [v, setV] = useState(BG_DEFAULT)
  useEffect(() => {
    const q = Number(new URLSearchParams(location.search).get('bg'))
    if (q >= 1 && q <= 7) setV(q)
  }, [])
  return v
}

function Shader({ v }: { v: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const gl = c.getContext('webgl', { antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' })
    if (!gl) { c.classList.add('off'); return }
    const sh = (type: number, src: string) => { const o = gl.createShader(type)!; gl.shaderSource(o, src); gl.compileShader(o); return o }
    const pr = gl.createProgram()!
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'))
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, HEAD + FRAG[v]))
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); c.classList.add('off'); return }
    gl.useProgram(pr)
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't'), uS = gl.getUniformLocation(pr, 's')
    const scale = v === 6 ? (window.innerWidth < 720 ? 0.75 : 0.6) : window.innerWidth < 720 ? 0.35 : 0.5
    const size = () => { c.width = Math.max(2, Math.round(window.innerWidth * scale)); c.height = Math.max(2, Math.round(window.innerHeight * scale)); gl.viewport(0, 0, c.width, c.height) }
    size()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, last = 0, sm = 0
    const t0 = performance.now()
    const draw = (now: number) => {
      const target = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)
      sm += (target - sm) * 0.06
      gl.uniform2f(uR, c.width, c.height); gl.uniform1f(uT, reduced ? 12 : (now - t0) / 1000); gl.uniform1f(uS, sm)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (now: number) => { raf = requestAnimationFrame(loop); if (now - last < 33) return; last = now; draw(now) }
    if (reduced) draw(performance.now()); else raf = requestAnimationFrame(loop)
    const onVis = () => { if (document.hidden) cancelAnimationFrame(raf); else if (!reduced) raf = requestAnimationFrame(loop) }
    const onScroll = () => { if (reduced) draw(performance.now()) }
    window.addEventListener('resize', size)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('scroll', onScroll); document.removeEventListener('visibilitychange', onVis) }
  }, [v])
  return <canvas ref={ref} />
}

/** 3 影片牆：作品封面放大、模糊、壓暗，隨捲動緩慢漂移 */
function VideoWall() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = () => { if (ref.current) ref.current.style.setProperty('--y', String(window.scrollY)) }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const cols = [0, 1, 2, 3, 4, 5]
  return (
    <div className="v5-wall" ref={ref}>
      {cols.map((c) => (
        <div key={c} className="v5-wcol" style={{ ['--c' as any]: c }}>
          {[...VIDEOS, ...VIDEOS].slice(c * 3, c * 3 + 12).map((v, i) => <i key={i} style={vThumb(v.code)} />)}
        </div>
      ))}
    </div>
  )
}

/** 4 粒子星系：光點緩慢流動，滑鼠附近會被推開 */
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!
    const dpr = Math.min(1.5, window.devicePixelRatio || 1)
    let W = 0, H = 0
    const size = () => { W = window.innerWidth; H = window.innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0) }
    size()
    const N = window.innerWidth < 720 ? 140 : 320
    const cols = ['200,242,90', '124,196,255', '160,140,255', '255,122,89', '235,240,250']
    const P = Array.from({ length: N }, (_, i) => ({ a: Math.random() * Math.PI * 2, d: Math.pow(Math.random(), 0.6), z: Math.random(), c: cols[i % 5], ox: 0, oy: 0 }))
    const mouse = { x: -999, y: -999 }
    const mv = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('pointermove', mv)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, last = 0
    const t0 = performance.now()
    const draw = (now: number) => {
      const t = (now - t0) / 1000
      const sy = window.scrollY * 0.0004
      x.clearRect(0, 0, W, H)
      const cx = W * 0.55, cy = H * 0.5, R = Math.max(W, H) * 0.62
      for (const p of P) {
        const ang = p.a + t * (0.02 + (1 - p.d) * 0.06) + sy * (1 + p.z)
        let px = cx + Math.cos(ang) * p.d * R, py = cy + Math.sin(ang) * p.d * R * 0.55
        const dx = px - mouse.x, dy = py - mouse.y, dist = Math.hypot(dx, dy)
        if (dist < 140) { const f = (140 - dist) / 140; p.ox += (dx / (dist || 1)) * f * 6; p.oy += (dy / (dist || 1)) * f * 6 }
        p.ox *= 0.94; p.oy *= 0.94
        px += p.ox; py += p.oy
        const r = 0.6 + p.z * 1.8
        x.fillStyle = `rgba(${p.c},${0.25 + p.z * 0.6})`
        x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill()
      }
    }
    const loop = (now: number) => { raf = requestAnimationFrame(loop); if (now - last < 33) return; last = now; draw(now) }
    if (reduced) draw(performance.now()); else raf = requestAnimationFrame(loop)
    window.addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('pointermove', mv) }
  }, [])
  return <canvas ref={ref} className="v5-particles" />
}

/** 7 聚光燈：跟著滑鼠走的柔光 */
function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const mv = (e: PointerEvent) => { ref.current?.style.setProperty('--mx', e.clientX + 'px'); ref.current?.style.setProperty('--my', e.clientY + 'px') }
    window.addEventListener('pointermove', mv)
    return () => window.removeEventListener('pointermove', mv)
  }, [])
  return <div className="v5-spot" ref={ref} />
}

export function ShaderBg() {
  const v = useBg()
  return (
    <div className={`v5-bg bg${v}`} aria-hidden="true">
      {FRAG[v] && <Shader v={v} key={v} />}
      {v === 3 && <VideoWall />}
      {v === 4 && <Particles />}
      {v === 7 && <Spotlight />}
      <div className="v5-grain" />
      {v !== 6 && <div className="v5-gridlines" />}
    </div>
  )
}
