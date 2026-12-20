import { useEffect, useRef, useState } from 'react'

const VIEW_TARGET = 1012000
const LIKE_TARGET = 50214
const SHARE_TARGET = 8513

const COUNT_MS = 2400
const CYCLE_MS = 9000

const TOASTS = [
  { k: '新粉絲', v: '+338' },
  { k: '分享數', v: '8,513' },
  { k: '按讚率', v: '10.3%' },
]

function wan(n: number) {
  return `${(n / 10000).toFixed(1)} 萬`
}

function comma(n: number) {
  return Math.round(n).toLocaleString('en-US')
}

export function PhoneMock() {
  const [views, setViews] = useState(0)
  const [likes, setLikes] = useState(0)
  const [shares, setShares] = useState(0)
  const [toast, setToast] = useState(0)
  const [pulse, setPulse] = useState(0)
  const raf = useRef<number | null>(null)

  useEffect(() => {
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setViews(VIEW_TARGET)
      setLikes(LIKE_TARGET)
      setShares(SHARE_TARGET)
      return
    }

    let cancelled = false

    const run = () => {
      const start = performance.now()
      const step = (now: number) => {
        if (cancelled) return
        const t = Math.min((now - start) / COUNT_MS, 1)
        // easeOutExpo：一開始衝很快，最後幾個數字慢慢補上
        const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
        setViews(VIEW_TARGET * e)
        setLikes(LIKE_TARGET * e)
        setShares(SHARE_TARGET * e)
        if (t < 1) raf.current = requestAnimationFrame(step)
      }
      raf.current = requestAnimationFrame(step)
    }

    run()
    setPulse((p) => p + 1)

    const cycle = window.setInterval(() => {
      setViews(0)
      setLikes(0)
      setShares(0)
      setPulse((p) => p + 1)
      run()
    }, CYCLE_MS)

    const toastTimer = window.setInterval(() => {
      setToast((i) => (i + 1) % TOASTS.length)
    }, 3000)

    return () => {
      cancelled = true
      if (raf.current) cancelAnimationFrame(raf.current)
      window.clearInterval(cycle)
      window.clearInterval(toastTimer)
    }
  }, [])

  return (
    <div className="phone-wrap" aria-hidden="true">
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="ps-bg" />

          <div className="ps-top">
            <span className="ps-dot" />
            <span className="ps-handle">@_aero.n</span>
          </div>

          <div className="ps-play">
            <i />
          </div>

          <div className="ps-hearts">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className={`ps-heart h${i}`}>
                ♥
              </span>
            ))}
          </div>

          <div className="ps-rail">
            <div className="ps-act">
              <span className={`ps-ico heart${pulse % 2 === 0 ? ' beat' : ' beat alt'}`}>♥</span>
              <span className="ps-num">{wan(likes)}</span>
            </div>
            <div className="ps-act">
              <span className="ps-ico">◎</span>
              <span className="ps-num">{comma(shares)}</span>
            </div>
          </div>

          <div className="ps-bottom">
            <div className="ps-views">
              <span className="ps-views-n">{wan(views)}</span>
              <span className="ps-views-k">觀看</span>
            </div>
            <div className="ps-bar">
              <span style={{ width: `${Math.min((views / VIEW_TARGET) * 100, 100)}%` }} />
            </div>
          </div>

          <div className="ps-toast" key={toast}>
            <span className="t-k">{TOASTS[toast].k}</span>
            <span className="t-v">{TOASTS[toast].v}</span>
          </div>
        </div>
      </div>
      <p className="phone-cap">單支 POV 影片的實際成效</p>
    </div>
  )
}
