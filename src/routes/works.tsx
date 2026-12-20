import { useEffect, useMemo, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { VIDEOS, CAROUSELS, VCATS, wan } from '@/data/portfolio'
import { Player, VideoCard, CarouselCard } from '@/components/Portfolio'
import { SiteNav, SiteFoot } from '@/components/SiteChrome'
import { Split, useInView } from '@/components/Motion'
import { ArrowUpRight } from 'lucide-react'
import { ShaderBg } from '@/components/ShaderBg'
import '@/v3.css'
import '@/v5.css'

export const Route = createFileRoute('/works')({ component: Works })

const SORTS = [
  ['views', '觀看數'],
  ['shares', '分享數'],
  ['shareRate', '分享率'],
  ['likeRate', '按讚率'],
  ['follows', '帶來追蹤'],
] as const

function Works() {
  const [tab, setTab] = useState<'video' | 'post'>('video')
  const [cat, setCat] = useState('全部')
  const [sort, setSort] = useState<(typeof SORTS)[number][0]>('views')
  const [who, setWho] = useState<'all' | 'own' | 'client'>('all')
  const [hideRe, setHideRe] = useState(true)
  const [open, setOpen] = useState<string | null>(null)

  useInView()
  useEffect(() => {
    if (window.location.hash === '#posts') setTab('post')
  }, [])

  const list = useMemo(
    () =>
      VIDEOS.filter((v) => (cat === '全部' || v.category === cat) && (who === 'all' || (who === 'own' ? v.own : !v.own)) && (!hideRe || !v.repostOf)).sort(
        (a, b) => ((b[sort] as number) || 0) - ((a[sort] as number) || 0),
      ),
    [cat, sort, who, hideRe],
  )
  const count = (c: string) => VIDEOS.filter((v) => (c === '全部' || v.category === c) && (!hideRe || !v.repostOf)).length
  const opened = VIDEOS.find((v) => v.code === open) || null

  return (
    <div className="v3 v5">
      <ShaderBg />
      <SiteNav />
      <section className="v5-sec v3-page v5-page">
        <header className="v5-head">
          <p className="v5-eyebrow"><span />作品集</p>
          <h1 data-wipe data-anim="rise"><Split t="每一支都能直接播，" /><br /><em><Split t="數據和拆解都攤開。" o={9} /></em></h1>
          <p className="v3-sub">
            {VIDEOS.length} 支影片（自己帳號 {VIDEOS.filter((v) => v.own).length} 支、客戶 {VIDEOS.filter((v) => !v.own).length} 支）和 {CAROUSELS.length} 篇圖文貼文。點封面就在這裡播放，再看開頭、結構、剪輯手法和數據解讀。
          </p>
        </header>

        <div className="v3-ptabs v5-seg big" role="tablist">
          <button role="tab" aria-selected={tab === 'video'} className={tab === 'video' ? 'on' : ''} onClick={() => setTab('video')}>影片 {VIDEOS.length}</button>
          <button role="tab" aria-selected={tab === 'post'} className={tab === 'post' ? 'on' : ''} onClick={() => setTab('post')}>圖文貼文 {CAROUSELS.length}</button>
        </div>

        {tab === 'video' ? (
          <>
            <div className="v3-filters">
              <div className="v5-seg">
                {VCATS.map((c) => (
                  <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}　{count(c)}</button>
                ))}
              </div>
              <div className="v3-opts">
                <div className="v5-seg">
                  {(['all', 'own', 'client'] as const).map((w) => (
                    <button key={w} className={who === w ? 'on' : ''} onClick={() => setWho(w)}>{w === 'all' ? '全部帳號' : w === 'own' ? '我的帳號' : '客戶帳號'}</button>
                  ))}
                </div>
                <label><input type="checkbox" checked={hideRe} onChange={(e) => setHideRe(e.target.checked)} /> 隱藏二次發布</label>
                <label>排序　<select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>{SORTS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
              </div>
            </div>
            <div className="v3-grid">{list.map((v, i) => <VideoCard key={v.code} i={i} v={v} onPlay={() => setOpen(v.code)} />)}</div>
            {!list.length && <p className="v3-sub">這個分類目前沒有作品。</p>}
          </>
        ) : (
          <>
            <p className="v3-sub" style={{ marginBottom: 24 }}>
              前 {CAROUSELS.length} 名合計 {wan(CAROUSELS.reduce((a, c) => a + c.views, 0))} 瀏覽、{wan(CAROUSELS.reduce((a, c) => a + c.shares, 0))} 次分享，帶來 {CAROUSELS.reduce((a, c) => a + c.follows, 0).toLocaleString()} 位新追蹤。點封面就能在這裡看整篇。
            </p>
            <div className="v3-grid">{CAROUSELS.map((c, i) => <CarouselCard key={c.code} i={i} c={c} />)}</div>
          </>
        )}
        <p className="v3-fine">數據來源：我的帳號為 IG 後台數據（累計），客戶帳號為公開頁面數字，皆於 2026-12-20 讀取。越早發布的內容累計越久。</p>
      </section>
      <section className="v5-cta">
        <div className="v5-cta-card">
          <p className="v5-eyebrow dark"><span />免費帳號診斷開放中</p>
          <h2>想要一樣的效果？<br />先把帳號丟給我看。</h2>
          <div className="v5-cta-btns">
            <a className="v5-btn dark" href="https://www.instagram.com/_aero.n/" target="_blank" rel="noopener">IG 私訊 @_aero.n<ArrowUpRight size={16} aria-hidden="true" /></a>
            <Link to="/" hash="pricing" className="v5-btn line">看報價</Link>
          </div>
        </div>
      </section>
      <SiteFoot />
      {opened && <Player v={opened} onClose={() => setOpen(null)} />}
    </div>
  )
}
