import { useEffect, useRef, useState } from 'react'
import reelsUrl from '@/assets/reels.jpg'
import { VIDEOS, wan } from '@/data/portfolio'
import { Split, CountUp } from '@/components/Motion'

/**
 * 招牌場景：放映隧道
 * 25 支作品的封面排成螺旋隧道，捲動就往前穿越；
 * 隧道盡頭是一盞琥珀色的放映燈，觀看數最高的那支獨自站在光裡。
 * 往回捲會倒著播放。
 */

const HERO_CODE = 'DbIQ8-wI0QN'
const COLS = 5

type Props = { onOpen: (code: string) => void; stats: { views: number; shares: number; follows: number } }

export function Tunnel({ onOpen, stats }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [beat, setBeat] = useState(0)
  const [plain, setPlain] = useState(false)
  const [hud, setHud] = useState<string | null>(null)
  const [hit, setHit] = useState(0)
  const hero = VIDEOS.find((v) => v.code === HERO_CODE)!

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    let disposed = false
    let cleanup = () => {}
    const tooSlow = window.setTimeout(() => setPlain(true), 9000)

    ;(async () => {
      try {
        const THREE = await import('three')
        const { RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js')
        const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js')
        if (disposed) return
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
        if (!renderer.getContext()) throw new Error('no webgl')
        const small = () => window.innerWidth < 720
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, small() ? 1.5 : 2))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.05
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFSoftShadowMap

        const scene = new THREE.Scene()
        const BG = new THREE.Color(0x070605)
        scene.background = BG
        scene.fog = new THREE.FogExp2(0x070605, 0.036)

        const pmrem = new THREE.PMREMGenerator(renderer)
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
        scene.environmentIntensity = 0.18

        const camera = new THREE.PerspectiveCamera(small() ? 72 : 52, 1, 0.05, 120)

        // 封面拼圖：5×5，一格一支影片
        const tex = await new THREE.TextureLoader().loadAsync(reelsUrl)
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy()
        const tile = (code: string) => {
          const i = VIDEOS.findIndex((v) => v.code === code)
          const t = tex.clone()
          t.needsUpdate = true
          t.repeat.set(1 / COLS, 1 / COLS)
          t.offset.set((i % COLS) / COLS, 1 - (Math.floor(i / COLS) + 1) / COLS)
          return t
        }

        const frameMat = new THREE.MeshStandardMaterial({ color: 0x3a3026, metalness: 0.8, roughness: 0.3 })
        const frameMatHero = new THREE.MeshStandardMaterial({ color: 0x2a2219, metalness: 0.9, roughness: 0.22 })

        // 螺旋隧道
        const ring = VIDEOS.filter((v) => v.code !== HERO_CODE && !v.repostOf)
        const loop = [...ring, ...ring, ...ring.slice(0, 10)]
        const W = 0.92, H = 1.64
        const screens: { mesh: any; screen: any; code: string; base: number; p0: any; p1: any; q0: any; pop: number; t0: number; spin: number; hitDone: boolean }[] = []
        const frameGeo = new RoundedBoxGeometry(W + 0.08, H + 0.08, 0.06, 4, 0.04)
        const screenGeo = new THREE.PlaneGeometry(W, H)
        const R = small() ? 1.9 : 2.35
        const STEP = 0.62
        loop.forEach((v, i) => {
          const g = new THREE.Group()
          const a = i * 0.74
          const z = -i * STEP
          g.position.set(Math.cos(a) * R, Math.sin(a) * R * 0.82, z)
          g.lookAt(0, 0, z - 1.2)
          g.rotateY(Math.PI)
          const frame = new THREE.Mesh(frameGeo, frameMat)
          const sm = new THREE.MeshBasicMaterial({ map: tile(v.code), color: 0xffffff })
          const screen = new THREE.Mesh(screenGeo, sm)
          screen.position.z = 0.035
          screen.userData.code = v.code
          g.add(frame, screen)
          scene.add(g)
          const p0 = g.position.clone()
          const pk = small() ? 0.62 : 0.4
          const p1 = new THREE.Vector3(Math.cos(a) * R * pk, Math.sin(a) * R * 0.82 * pk, z + (small() ? 0.25 : 0.6))
          screens.push({ mesh: g, screen, code: v.code, base: a, p0, p1, q0: g.quaternion.clone(), pop: 0, t0: 0, spin: i % 2 ? 1 : -1, hitDone: false })
        })
        const tunnelEnd = -(loop.length - 1) * STEP

        // 盡頭：放映燈下的第一名
        const heroZ = tunnelEnd - 7
        const heroG = new THREE.Group()
        const HW = 1.6, HH = 2.84
        const heroFrame = new THREE.Mesh(new RoundedBoxGeometry(HW + 0.12, HH + 0.12, 0.1, 5, 0.06), frameMatHero)
        heroFrame.castShadow = true
        const heroScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(HW, HH),
          new THREE.MeshStandardMaterial({ map: tile(HERO_CODE), emissiveMap: tile(HERO_CODE), emissive: 0xffffff, emissiveIntensity: 0.75, roughness: 0.35 }),
        )
        heroScreen.position.z = 0.055
        heroScreen.userData.code = HERO_CODE
        heroG.add(heroFrame, heroScreen)
        heroG.position.set(0, 0.1, heroZ)
        scene.add(heroG)

        // 地板與接觸陰影
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x0d0b09, roughness: 0.55, metalness: 0.2 }))
        floor.rotation.x = -Math.PI / 2
        floor.position.set(0, -HH / 2 - 0.02, heroZ)
        floor.receiveShadow = true
        scene.add(floor)

        // 光：一盞從上方打下的琥珀放映燈＋隧道裡微弱的暖光
        const spot = new THREE.SpotLight(0xffb45c, 80, 22, 0.42, 0.55, 1.6)
        spot.position.set(0.6, 6.5, heroZ + 3.2)
        spot.target = heroG
        spot.castShadow = true
        spot.shadow.mapSize.set(1024, 1024)
        scene.add(spot, spot.target)
        const rim = new THREE.PointLight(0xff9a3c, 6, 14, 2)
        rim.position.set(0, 0, heroZ - 2.5)
        scene.add(rim)
        const guide = new THREE.PointLight(0xffc98a, 3.2, 9, 2)
        scene.add(guide)
        scene.add(new THREE.AmbientLight(0x1a1410, 0.6))

        // 鏡頭表：每段都有停留
        const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t))
        const startZ = small() ? 1.6 : 1.2
        const shots = (p: number) => {
          // 0–0.14 停在入口；0.14–0.72 穿越；0.72–0.88 出隧道；0.88–1 停在主角前
          const fly = ease((p - 0.14) / 0.66)
          const out = ease((p - 0.8) / 0.1)
          const z = startZ + (tunnelEnd - 1 - startZ) * fly + (heroZ + (small() ? 6.6 : 4.4) - (tunnelEnd - 1)) * out
          const roll = Math.sin(fly * Math.PI) * 0.55 * (1 - out)
          const y = (small() ? -0.55 : 0.1) * out
          return { z, roll, y, out }
        }

        let progress = 0, last = performance.now(), visible = false, running = false, fresh = true
        let focus = -1, lastSwitch = 0, shake = 0
        const popK = small() ? 0.28 : 0.55
        const backOut = (x: number) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2) }
        const easeOut3 = (x: number) => 1 - Math.pow(1 - x, 3)
        const qFace = new THREE.Quaternion(), qa = new THREE.Quaternion(), qy = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0)
        const pointer = { x: 0, y: 0 }
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
        const BEATS = 5

        const resize = () => {
          const w = canvas.clientWidth, h = canvas.clientHeight
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.fov = small() ? 72 : 52
          camera.updateProjectionMatrix()
        }
        resize()
        window.addEventListener('resize', resize)

        let lastBeat = -1
        const frame = (now: number) => {
          if (!visible || disposed) { running = false; return }
          const r = wrap.getBoundingClientRect()
          const target = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
          const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now
          if (reduced.matches) progress = Math.round(target * (BEATS - 1)) / (BEATS - 1)
          else if (fresh) progress = target
          else progress += (target - progress) * (1 - Math.exp(-5 * dt))
          fresh = false

          const s = shots(progress)
          camera.position.set(pointer.x * 0.25 * (1 - s.out * 0.6), s.y + pointer.y * 0.18, s.z)
          camera.up.set(Math.sin(s.roll), Math.cos(s.roll), 0)
          camera.lookAt(pointer.x * 0.4, small() ? s.y * 2.6 : s.y * 0.8, s.z - 6)
          if (!small()) {
            const w = canvas.clientWidth, h = canvas.clientHeight
            camera.setViewOffset(w, h, -w * 0.16 * (1 - s.out), 0, w, h)
          } else camera.clearViewOffset()
          guide.position.set(0, 0, s.z - 2.2)
          guide.intensity = (5 + 9 * shake) * (1 - s.out)
          spot.intensity = 20 + 80 * s.out
          // 螢幕緩慢自轉，越靠近鏡頭越亮
          const t = now / 1000
          // 經過哪一支，哪一支就旋轉著撞進畫面中央
          let fi = -1, best = 1e9
          if (s.out < 0.35 && progress > 0.13 && !reduced.matches) {
            screens.forEach((o, i) => {
              const da = camera.position.z - o.p0.z
              if (da > 2.2 && da < 4.6) { const k = Math.abs(da - 3.3); if (k < best) { best = k; fi = i } }
            })
          }
          if (fi !== focus && now - lastSwitch > 260) {
            focus = fi; lastSwitch = now
            if (fi >= 0) { screens[fi].t0 = now; screens[fi].hitDone = false; setHud(screens[fi].code) } else setHud(null)
          }
          screens.forEach((o, i) => {
            const d = Math.abs(o.p0.z - camera.position.z)
            const m = o.screen.material
            const isF = i === focus
            if (isF) {
              const lin = Math.min(1, (now - o.t0) / 720)
              o.pop = backOut(lin)
              if (!o.hitDone && lin > 0.62) { o.hitDone = true; shake = 1; setHit((h) => h + 1) }
              const sp = (1 - easeOut3(lin)) * Math.PI * 2 * o.spin
              o.mesh.position.lerpVectors(o.p0, o.p1, o.pop)
              qa.copy(o.q0).slerp(qFace, Math.min(1, o.pop))
              o.mesh.quaternion.copy(qa).multiply(qy.setFromAxisAngle(Y, sp))
              o.mesh.scale.setScalar(1 + popK * o.pop)
            } else if (o.pop > 0.001) {
              o.pop += (0 - o.pop) * (1 - Math.exp(-7 * dt))
              o.mesh.position.lerpVectors(o.p0, o.p1, o.pop)
              qa.copy(o.q0).slerp(qFace, o.pop)
              o.mesh.quaternion.copy(qa)
              o.mesh.scale.setScalar(1 + popK * o.pop)
            } else {
              o.mesh.position.x = Math.cos(o.base + Math.sin(t * 0.15 + o.base) * 0.04) * R
            }
            const k = Math.min(1.25, 0.35 + 0.65 * Math.max(0, 1 - d / 10) + o.pop * 0.35)
            m.color.setRGB(k, k * 0.96, k * 0.9)
          })
          shake *= Math.exp(-9 * dt)
          if (shake > 0.002) {
            camera.position.x += (Math.random() - 0.5) * 0.07 * shake
            camera.position.y += (Math.random() - 0.5) * 0.07 * shake
          }
          heroG.rotation.y = Math.sin(t * 0.4) * 0.04 * s.out + pointer.x * 0.12 * s.out

          const b = progress < 0.16 ? 0 : progress < 0.4 ? 1 : progress < 0.64 ? 2 : progress < 0.86 ? 3 : 4
          if (b !== lastBeat) { lastBeat = b; setBeat(b) }
          renderer.render(scene, camera)
          requestAnimationFrame(frame)
        }
        const io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting
          if (visible && !running) { running = fresh = true; last = performance.now(); requestAnimationFrame(frame) }
        })
        io.observe(wrap)

        const onMove = (e: PointerEvent) => {
          pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
          pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2
        }
        window.addEventListener('pointermove', onMove)

        // 點螢幕就播放
        const ray = new THREE.Raycaster()
        const ndc = new THREE.Vector2()
        const pickables = [...screens.map((s) => s.screen), heroScreen]
        const onClick = (e: MouseEvent) => {
          const rect = canvas.getBoundingClientRect()
          ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
          ray.setFromCamera(ndc, camera)
          const hit = ray.intersectObjects(pickables)[0]
          if (hit && hit.distance < 14) onOpen(hit.object.userData.code)
        }
        canvas.addEventListener('click', onClick)
        const onHover = (e: MouseEvent) => {
          const rect = canvas.getBoundingClientRect()
          ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
          ray.setFromCamera(ndc, camera)
          const hit = ray.intersectObjects(pickables)[0]
          canvas.style.cursor = hit && hit.distance < 14 ? 'pointer' : 'default'
        }
        canvas.addEventListener('mousemove', onHover)

        setPlain(false)
        window.clearTimeout(tooSlow)
        cleanup = () => {
          io.disconnect()
          window.removeEventListener('resize', resize)
          window.removeEventListener('pointermove', onMove)
          canvas.removeEventListener('click', onClick)
          canvas.removeEventListener('mousemove', onHover)
          scene.traverse((o: any) => { o.geometry?.dispose?.(); if (o.material) { o.material.map?.dispose?.(); o.material.emissiveMap?.dispose?.(); o.material.dispose?.() } })
          tex.dispose()
          pmrem.dispose()
          renderer.dispose()
        }
      } catch {
        window.clearTimeout(tooSlow)
        setPlain(true)
      }
    })()
    return () => { disposed = true; window.clearTimeout(tooSlow); cleanup() }
  }, [])

  return (
    <section className={`tn${plain ? ' is-plain' : ''}`} ref={wrapRef} aria-label="作品放映隧道">
      <div className="tn-stage">
        <canvas ref={canvasRef} className="tn-canvas" aria-hidden="true" />
        <div className="tn-scrim" aria-hidden="true" />

        <div className={`tn-copy b0${beat === 0 ? ' on' : ''}`} data-anim="rise">
          <p className="tn-kicker">短影音企劃・拍攝・剪輯</p>
          <h1>
            <Split t="讓對的人" />
            <br />
            <em><Split t="看完、傳出去，" o={4} /></em>
            <br />
            <Split t="然後來找你。" o={11} />
          </h1>
          <p className="tn-lede">我是 Aeron。這條隧道裡的每一塊螢幕，都是我做過的影片。往下捲，走進去看看。</p>
          <span className="tn-hint" aria-hidden="true">往下捲</span>
        </div>

        <div className={`tn-copy side b1${beat === 1 ? ' on' : ''}`} data-anim="slam">
          <p className="tn-num"><CountUp to={stats.views} active={beat === 1} fmt={wan} /></p>
          <p className="tn-cap"><Split t="這些作品累積的觀看數" /></p>
        </div>
        <div className={`tn-copy side b2${beat === 2 ? ' on' : ''}`} data-anim="skew">
          <p className="tn-num"><CountUp to={stats.shares} active={beat === 2} fmt={wan} /></p>
          <p className="tn-cap"><Split t={`次被觀眾主動分享出去，帶進 ${stats.follows.toLocaleString()} 位新追蹤`} /></p>
        </div>
        <div className={`tn-copy side b3${beat === 3 ? ' on' : ''}`} data-anim="type">
          <p className="tn-cap big"><Split t="每一支都能點開，" /><br /><Split t="直接在這裡播放。" o={8} /></p>
        </div>
        <div className={`tn-copy hero b4${beat === 4 ? ' on' : ''}`} data-anim="pop">
          <p className="tn-kicker">單支最高</p>
          <p className="tn-num"><CountUp to={hero.views} active={beat === 4} fmt={wan} ms={1800} /></p>
          <p className="tn-cap"><Split t={hero.title} /></p>
          <button className="tn-play" onClick={() => onOpen(HERO_CODE)}>播放這支 ▶</button>
        </div>

        {(() => {
          const hv = hud ? VIDEOS.find((v) => v.code === hud) : null
          return (
            <button className={`tn-hud${hv && beat > 0 && beat < 4 ? ' on' : ''}`} key={hud || 'none'} onClick={() => hv && onOpen(hv.code)} tabIndex={hv ? 0 : -1}>
              <span className="tn-hud-k">正在經過</span>
              <span className="tn-hud-t">{hv?.title}</span>
              <span className="tn-hud-v">{hv ? wan(hv.views) : ''} 觀看 ▶</span>
            </button>
          )
        })()}
        <div className="tn-flash" key={`f${hit}`} aria-hidden="true" />

        <div className="tn-plain">
          {VIDEOS.filter((v) => !v.repostOf).slice(0, 8).map((v) => (
            <button key={v.code} onClick={() => onOpen(v.code)}>{v.title}<span>{wan(v.views)}</span></button>
          ))}
        </div>
        <div className="tn-progress" aria-hidden="true"><i style={{ width: `${(beat / 4) * 100}%` }} /></div>
      </div>
    </section>
  )
}
