import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Instagram, Mail } from 'lucide-react'

const LINKS = [
  { hash: 'results', label: '成效' },
  { hash: 'works', label: '作品' },
  { hash: 'services', label: '服務' },
  { hash: 'pricing', label: '報價' },
  { hash: 'flow', label: '流程' },
]

/** 浮動膠囊導覽列：捲動時收成玻璃膠囊，目前所在區塊會亮起 */
export function SiteNav() {
  const [solid, setSolid] = useState(false)
  const [cur, setCur] = useState('')
  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 40)
      let c = ''
      for (const l of LINKS) {
        const el = document.getElementById(l.hash)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) c = l.hash
      }
      setCur(c)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`v5-nav${solid ? ' solid' : ''}`}>
      <div className="v5-navpill">
        <Link to="/" className="v5-logo" aria-label="Aeron 首頁">
          <span className="v5-mark" aria-hidden="true"><i /></span>AERON
        </Link>
        <nav aria-label="主選單">
          {LINKS.map((l) => (
            <Link key={l.hash} to="/" hash={l.hash} className={cur === l.hash ? 'on' : ''}>{l.label}</Link>
          ))}
          <Link to="/works" className="v5-navall">全部作品</Link>
        </nav>
        <a className="v5-btn sm" href="https://www.instagram.com/_aero.n/" target="_blank" rel="noopener">免費帳號診斷<ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
  )
}

export function SiteFoot() {
  return (
    <footer className="v5-foot">
      <div className="v5-foot-top">
        <div>
          <p className="v5-foot-tag">短影音企劃・拍攝・剪輯・代操</p>
          <p className="v5-foot-lede">讓對的人看完、傳出去，然後來找你。</p>
        </div>
        <div className="v5-foot-links">
          <a href="https://www.instagram.com/_aero.n/" target="_blank" rel="noopener"><Instagram size={16} aria-hidden="true" />@_aero.n</a>
          <a href="mailto:f2235k20@gmail.com"><Mail size={16} aria-hidden="true" />f2235k20@gmail.com</a>
          <Link to="/works">全部作品與拆解</Link>
          <Link to="/" hash="pricing">報價</Link>
        </div>
      </div>
      <p className="v5-wordmark" aria-hidden="true">AERON</p>
      <div className="v5-foot-bot">
        <span>© 2026 AERON 短影音工作室</span>
        <span>作品數據讀取於 2026-12-20</span>
      </div>
    </footer>
  )
}
