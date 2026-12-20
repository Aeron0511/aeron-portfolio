import { useEffect, useMemo, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { VIDEOS, CAROUSELS, VCATS, wan } from '@/data/portfolio'
import { Player, VideoCard, CarouselCard } from '@/components/Portfolio'
import '@/n2.css'

export const Route = createFileRoute('/works')({ component: Works })

const SORTS = [
  ['views', '觀看數'],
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

  useEffect(() => {
    if (window.location.hash === '#posts') setTab('post')
  }, [])

  const list = useMemo(() => {
    return VIDEOS.filter((v) => (cat === '全部' || v.category === cat) && (who === 'all' || (who === 'own' ? v.own : !v.own)) && (!hideRe || !v.repostOf)).sort(
      (a, b) => ((b[sort] as number) || 0) - ((a[sort] as number) || 0),
    )
  }, [cat, sort, who, hideRe])

  const opened = VIDEOS.find((v) => v.code === open) || null
  const count = (c: string) => VIDEOS.filter((v) => (c === '全部' || v.category === c) && (!hideRe || !v.repostOf)).length

  return (
    <div className="n2">
      <header className="n2-nav">
        <Link to="/" className="n2-logo">Aeron<span>短影音企劃＋剪輯</span></Link>
        <nav>
          <Link to="/">首頁</Link>
          <Link to="/" hash="pricing">報價</Link>
          <a className="n2-btn sm" href="https://www.instagram.com/_aero.n/" target="_blank" rel="noopener">IG 私訊</a>
        </nav>
      </header>

      <section className="n2-sec top">
        <div className="n2-sechead">
          <p className="n2-eyebrow">作品集</p>
          <h1 className="n2-h1">每一支都能直接播，<em>數據和拆解都攤開</em></h1>
          <p className="n2-sub">
            {VIDEOS.length} 支影片（自己帳號 {VIDEOS.filter((v) => v.own).length} 支、客戶 {VIDEOS.filter((v) => !v.own).length} 支）、{CAROUSELS.length} 篇圖文貼文。點封面就在頁面裡播放，再看開頭、結構、剪輯手法和數據解讀。
          </p>
        </div>

        <div className="n2-tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'video'} className={tab === 'video' ? 'on' : ''} onClick={() => setTab('video')}>影片 {VIDEOS.length}</button>
          <button role="tab" aria-selected={tab === 'post'} className={tab === 'post' ? 'on' : ''} onClick={() => setTab('post')}>圖文貼文 {CAROUSELS.length}</button>
        </div>

        {tab === 'video' ? (
          <>
            <div className="n2-filters">
              <div className="n2-chips">
                {VCATS.map((c) => (
                  <button key={c} className={`n2-chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>{c}<small>{count(c)}</small></button>
                ))}
              </div>
              <div className="n2-chips">
                {(['all', 'own', 'client'] as const).map((w) => (
                  <button key={w} className={`n2-chip${who === w ? ' on' : ''}`} onClick={() => setWho(w)}>{w === 'all' ? '全部帳號' : w === 'own' ? '@_aero.n' : '客戶帳號'}</button>
                ))}
                <label className="n2-check"><input type="checkbox" checked={hideRe} onChange={(e) => setHideRe(e.target.checked)} /> 隱藏二次發布</label>
                <label className="n2-sort">排序
                  <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                    {SORTS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
                  </select>
                </label>
              </div>
            </div>
            <div className="n2-grid3">
              {list.map((v) => <VideoCard key={v.code} v={v} onPlay={() => setOpen(v.code)} />)}
            </div>
            {!list.length && <p className="n2-sub">這個分類目前沒有作品。</p>}
          </>
        ) : (
          <>
            <p className="n2-sub">
              前 {CAROUSELS.length} 名合計 {wan(CAROUSELS.reduce((a, c) => a + c.views, 0))} 瀏覽、{wan(CAROUSELS.reduce((a, c) => a + c.shares, 0))} 次分享、帶來 {CAROUSELS.reduce((a, c) => a + c.follows, 0).toLocaleString()} 位新追蹤。點封面就能在這裡看整篇。
            </p>
            <div className="n2-grid4">
              {CAROUSELS.map((c) => <CarouselCard key={c.code} c={c} />)}
            </div>
          </>
        )}
        <p className="n2-fine">數據來源：@_aero.n 為 Instagram 後台 insights（lifetime 累計），客戶帳號為公開頁面數字，皆於 2026-12-20 讀取。越早發布的內容累計越久。</p>
      </section>
      <section className="n2-contact">
        <h2>想要一樣的效果？<br /><em>先把帳號丟給我看。</em></h2>
        <div className="n2-cta center">
          <Link to="/" hash="pricing" className="n2-btn">看報價</Link>
          <a className="n2-btn ghost" href="https://www.instagram.com/_aero.n/" target="_blank" rel="noopener">IG 私訊</a>
        </div>
      </section>
      {opened && <Player v={opened} onClose={() => setOpen(null)} />}
    </div>
  )
}
