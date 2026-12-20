import { useEffect, useState } from 'react'
import type { Video, Carousel } from '@/data/portfolio'
import { embedUrl, igUrl, wan, vThumb, cThumb } from '@/data/portfolio'

/** **粗體** 轉成 <b> */
export function Rich({ t }: { t: string }) {
  const parts = t.split(/\*\*(.+?)\*\*/g)
  return <>{parts.map((p, i) => (i % 2 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}</>
}

/** 點了才載入 IG 播放器，避免一次載入幾十個 iframe */
export function IgEmbed({ code, kind = 'reel', title }: { code: string; kind?: 'reel' | 'p'; title: string }) {
  const [on, setOn] = useState(false)
  if (!on)
    return (
      <button className="n2-embed-ph" onClick={() => setOn(true)} aria-label={`在這裡播放：${title}`}>
        <span className="n2-embed-play">▶</span>
        <span>在這裡直接播放</span>
      </button>
    )
  return <IgFrame code={code} kind={kind} title={title} />
}

/** IG 播放器：裁掉上方帳號列與下方白色互動列，只留影片本身 */
export function IgFrame({ code, kind = 'reel', title }: { code: string; kind?: 'reel' | 'p'; title: string }) {
  return (
    <div className={`ig-crop${kind === 'reel' ? ' reel' : ''}`}>
      <iframe
        src={embedUrl(code, kind)}
        title={title}
        loading="lazy"
        scrolling="no"
        allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
        allowFullScreen
      />
    </div>
  )
}

export function VideoCard({ v, onPlay, i = 0 }: { v: Video; onPlay: () => void; i?: number }) {
  return (
    <article className="n2-card" data-slam style={{ ['--d' as any]: i % 3 }}>
      <button className="n2-cover" onClick={onPlay} aria-label={`播放：${v.title}`}>
        <span className="n2-thumb" style={vThumb(v.code)} aria-hidden="true" />
        <span className="n2-ccat">{v.category}</span>
        <span className="n2-ctitle">{v.title}</span>
        <span className="n2-cviews">{wan(v.views)}<small> 觀看</small></span>
        <span className="n2-fplay" aria-hidden="true">▶</span>
      </button>
      <div className="n2-cbody">
        <div className="n2-metrics">
          {v.metrics.slice(1).map((m) => (
            <span key={m.k}><small>{m.k}</small>{m.v}</span>
          ))}
        </div>
        <p className="n2-why"><Rich t={v.why} /></p>
        <p className="n2-meta">{v.own ? '@_aero.n' : `客戶 @${v.account}`} · {v.roles}</p>
      </div>
    </article>
  )
}

export function CarouselCard({ c, i = 0 }: { c: Carousel; i?: number }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="n2-card post" data-slam style={{ ['--d' as any]: i % 4 }}>
      {open ? (
        <IgFrame code={c.code} kind="p" title={c.title} />
      ) : (
        <button className="n2-cover post" onClick={() => setOpen(true)} aria-label={`查看貼文：${c.title}`}>
          {c.format === '單張' ? (
            <span className="n2-quote" aria-hidden="true"><span>{c.title}</span><small>@_aero.n</small></span>
          ) : (
            <span className="n2-thumb" style={cThumb(c.code)} aria-hidden="true" />
          )}
          <span className="n2-prank">{c.format} · #{c.rank}</span>
        </button>
      )}
      <div className="n2-cbody">
        <p className="n2-ptitle">{c.title}</p>
        <p className="n2-cviews">{wan(c.views)}<small> 瀏覽</small></p>
        <div className="n2-metrics">
          {c.metrics.slice(1).map((m) => (
            <span key={m.k}><small>{m.k}</small>{m.v}</span>
          ))}
        </div>
        <p className="n2-why"><Rich t={c.why} /></p>
        <p className="n2-meta">{c.intro}</p>
        <a className="n2-link" href={igUrl(c.code, 'p')} target="_blank" rel="noopener">在 IG 打開 ↗</a>
      </div>
    </article>
  )
}

/** 影片播放＋完整拆解 */
export function Player({ v, onClose }: { v: Video; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return (
    <div className="n2-modal" role="dialog" aria-modal="true" aria-label={v.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="n2-mbox">
        <button className="n2-close" onClick={onClose} aria-label="關閉">×</button>
        <div className="n2-mvideo">
          <IgFrame code={v.code} title={v.title} />
        </div>
        <div className="n2-mtext">
          <p className="n2-eyebrow">{v.category} · {v.own ? '@_aero.n' : `客戶 @${v.account}`} · {v.date}</p>
          <h3>{v.title}</h3>
          <div className="n2-metrics big">
            {v.metrics.map((m) => (
              <span key={m.k} className={m.strong ? 'strong' : ''}><small>{m.k}</small>{m.v}</span>
            ))}
          </div>
          <p className="n2-rates">按讚率 {v.likeRate}% · 分享率 {v.shareRate}%</p>
          <dl className="n2-td">
            <dt>開頭</dt><dd><Rich t={v.hook} /></dd>
            <dt>結構</dt><dd>{v.structure.map((s) => <span className="n2-chip" key={s}>{s}</span>)}</dd>
            <dt>剪輯手法</dt><dd><Rich t={v.edit} /></dd>
            <dt>數據怎麼看</dt><dd><Rich t={v.why} /></dd>
            <dt>負責</dt><dd>{v.roles}</dd>
          </dl>
          <a className="n2-link" href={igUrl(v.code)} target="_blank" rel="noopener">在 IG 打開原影片 ↗</a>
        </div>
      </div>
    </div>
  )
}

export { IgEmbed as Embed }
