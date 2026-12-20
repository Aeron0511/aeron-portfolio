import { useCallback, useEffect, useRef, useState } from 'react'
import { CAROUSEL_POSTS, type CarouselPost } from '@/data/carousels'

function SlideViewer({ post, onClose }: { post: CarouselPost; onClose: () => void }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const total = post.slides.length

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      if (!track) return
      const n = Math.max(0, Math.min(total - 1, i))
      const slide = track.children[n] as HTMLElement | undefined
      if (!slide) return
      track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    },
    [total],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') goTo(idx + 1)
      if (e.key === 'ArrowLeft') goTo(idx - 1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [idx, goTo, onClose])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const kids = Array.from(track.children) as HTMLElement[]
        const mid = track.scrollLeft + track.clientWidth / 2
        let best = 0
        let bestD = Number.POSITIVE_INFINITY
        kids.forEach((c, i) => {
          const center = c.offsetLeft - track.offsetLeft + c.clientWidth / 2
          const d = Math.abs(center - mid)
          if (d < bestD) {
            bestD = d
            best = i
          }
        })
        setIdx(best)
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={post.title}>
      <button type="button" className="lb-bg" aria-label="關閉" onClick={onClose} />
      <div className="lb-box">
        <div className="lb-head">
          <div>
            <span className="lb-cat">{post.category}</span>
            <h3>{post.title}</h3>
          </div>
          <button type="button" className="lb-x" aria-label="關閉" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="lb-stage">
          <button
            type="button"
            className="lb-arrow prev"
            aria-label="上一張"
            disabled={idx === 0}
            onClick={() => goTo(idx - 1)}
          >
            ←
          </button>

          <div className="lb-track" ref={trackRef}>
            {post.slides.map((src, i) => (
              <div className="lb-slide" key={i}>
                {src ? (
                  <img src={src} alt={`${post.title} 第 ${i + 1} 張`} loading="lazy" />
                ) : (
                  <div className="lb-ph">
                    <span>第 {i + 1} 張</span>
                    <small>圖片上傳中</small>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="lb-arrow next"
            aria-label="下一張"
            disabled={idx === total - 1}
            onClick={() => goTo(idx + 1)}
          >
            →
          </button>
        </div>

        <div className="lb-foot">
          <div className="lb-dots">
            {post.slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === idx ? 'lb-dot on' : 'lb-dot'}
                aria-label={`第 ${i + 1} 張`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <span className="lb-count">
            {idx + 1} / {total}
          </span>
        </div>
      </div>
    </div>
  )
}

export function CarouselShowcase() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<CarouselPost | null>(null)
  const total = CAROUSEL_POSTS.length

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      if (!track) return
      const index = Math.max(0, Math.min(total - 1, i))
      const card = track.children[index] as HTMLElement | undefined
      if (!card) return
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    },
    [total],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const cards = Array.from(track.children) as HTMLElement[]
        const mid = track.scrollLeft + track.clientWidth / 2
        let best = 0
        let bestD = Number.POSITIVE_INFINITY
        cards.forEach((c, i) => {
          const center = c.offsetLeft - track.offsetLeft + c.clientWidth / 2
          const d = Math.abs(center - mid)
          if (d < bestD) {
            bestD = d
            best = i
          }
        })
        setActive(best)
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="cshow">
      <div className="cshow-bar">
        <div className="cshow-hint">
          <span className="swipe">←→</span>
          左右滑動，點封面看完整貼文
        </div>
        <div className="cshow-nav">
          <button
            type="button"
            className="cnav"
            aria-label="上一篇"
            disabled={active === 0}
            onClick={() => goTo(active - 1)}
          >
            ←
          </button>
          <span className="cnav-count">
            {String(active + 1).padStart(2, '0')}
            <i>/</i>
            {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="cnav"
            aria-label="下一篇"
            disabled={active === total - 1}
            onClick={() => goTo(active + 1)}
          >
            →
          </button>
        </div>
      </div>

      <div className="ctrack" ref={trackRef}>
        {CAROUSEL_POSTS.map((p) => (
          <article className="cpost" key={p.id} id={p.id}>
            <button type="button" className="cp-cover" onClick={() => setOpen(p)}>
              {p.slides[0] ? (
                <img src={p.slides[0]} alt={p.title} loading="lazy" />
              ) : (
                <div className="cp-ph">
                  <span className="cp-ph-ico" aria-hidden="true">
                    ▦
                  </span>
                  <span className="cp-ph-t">封面待補</span>
                </div>
              )}
              <span className="cp-count">{p.slides.length} 張</span>
              <span className="cp-open">
                點開看全部
                <i>→</i>
              </span>
            </button>

            <div className="cp-body">
              <div className="cp-top">
                <span className="cp-cat">{p.category}</span>
                {p.pending ? <span className="cp-draft">數據待補</span> : null}
              </div>
              <h3 className="cp-title">{p.title}</h3>

              <div className="cp-metrics">
                {p.metrics.map((m) => (
                  <div className={m.strong ? 'cm strong' : 'cm'} key={m.k}>
                    <span className="v">{m.v}</span>
                    <span className="k">{m.k}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="cdots">
        {CAROUSEL_POSTS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={i === active ? 'cdot on' : 'cdot'}
            aria-label={`第 ${i + 1} 篇`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {open ? <SlideViewer post={open} onClose={() => setOpen(null)} /> : null}
    </div>
  )
}
