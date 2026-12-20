import { useEffect, useRef, useState } from 'react'

/** 把一段文字拆成逐字 span，交給 CSS 依 data-anim 播放進場動畫 */
const CLOSE = '。，、！？；：」』）…'
export function Split({ t, o = 0 }: { t: string; o?: number }) {
  const chars = Array.from(t)
  const groups: number[][] = []
  chars.forEach((c, i) => {
    const prev = chars[i - 1] || ''
    if (groups.length && (CLOSE.includes(c) || (/[0-9.,]/.test(c) && /[0-9.,]/.test(prev)))) groups[groups.length - 1].push(i)
    else groups.push([i])
  })
  const ch = (i: number) => (
    <span className="ch" key={i} style={{ ['--i' as any]: i + o }} aria-hidden="true">{chars[i] === ' ' ? '\u00a0' : chars[i]}</span>
  )
  return (<>{groups.map((g) => (g.length === 1 ? ch(g[0]) : <span key={'g' + g[0]} style={{ whiteSpace: 'nowrap' }}>{g.map(ch)}</span>))}<span className="sr">{t}</span></>)
}

/** 進入畫面時加上 data-in：標題（data-wipe）與卡片（data-slam）共用 */
export function useInView() {
  useEffect(() => {
    const check = () => {
      document.querySelectorAll<HTMLElement>('[data-wipe]:not([data-in]), [data-slam]:not([data-in])').forEach((e) => {
        const r = e.getBoundingClientRect()
        if (r.top < window.innerHeight * (e.hasAttribute('data-slam') ? 0.86 : 0.92) && r.bottom > 0) e.setAttribute('data-in', '')
      })
    }
    check()
    const t = window.setTimeout(check, 300)
    const t2 = window.setInterval(check, 600)
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => { window.clearTimeout(t); window.clearInterval(t2); window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
  }, [])
}

/** 數字從 0 跑到目標值，active 變成 true 時開始 */
export function CountUp({ to, active, fmt, ms = 1400 }: { to: number; active: boolean; fmt: (n: number) => string; ms?: number }) {
  const [n, setN] = useState(to)
  const raf = useRef(0)
  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms)
      const e = 1 - Math.pow(1 - p, 4)
      setN(Math.round(to * e))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    setN(0)
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [active, to, ms])
  return <>{fmt(n)}</>
}
