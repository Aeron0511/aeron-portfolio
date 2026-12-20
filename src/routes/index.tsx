import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, ArrowRight, ArrowLeft, Clapperboard, Lightbulb, Camera, Scissors, LayoutGrid, LineChart, Check, Plus, Minus, Play, Share2, UserPlus, Eye, Sparkles } from 'lucide-react'
import { VIDEOS, CAROUSELS, VCATS, wan, vThumb } from '@/data/portfolio'
import { Player, VideoCard, CarouselCard } from '@/components/Portfolio'
import { Tunnel } from '@/components/Tunnel'
import { SiteNav, SiteFoot } from '@/components/SiteChrome'
import { ShaderBg } from '@/components/ShaderBg'
import { Split, useInView, CountUp } from '@/components/Motion'
import '@/v3.css'
import '@/v5.css'

export const Route = createFileRoute('/')({ component: App })

/** 所有文案、價格與連結都在這裡 */
const CONTENT = {
  ig: 'https://www.instagram.com/_aero.n/',
  mail: 'f2235k20@gmail.com',
  services: [
    { icon: Lightbulb, t: '選題與腳本', d: '先看你的受眾會轉傳什麼，再決定拍什麼。每支都有一句話講得出來的命題。', wide: true },
    { icon: Camera, t: '實地拍攝', d: '器材我帶，你只要出現。' },
    { icon: Scissors, t: '剪輯與字幕', d: '節奏、字卡、配樂、調色一次到位。' },
    { icon: LayoutGrid, t: '輪播貼文', d: '影片負責被看見，貼文負責被收藏。' },
    { icon: LineChart, t: '成效回顧', d: '每月一起看數據，決定下個月怎麼調。', wide: true },
  ],
  edit: [
    { len: '30 秒內', sub: '短版 Reels／Shorts', price: 'NT$900', note: '日常更新、單一資訊、梗類與快節奏片段' },
    { len: '60 秒內', sub: '標準短影音', price: 'NT$1,200', note: '口播、街訪、Vlog 大多落在這裡', hot: true },
    { len: '90 秒內', sub: '長版敘事／完整口播', price: 'NT$1,500', note: '情感類、案例分享、教學拆解' },
  ],
  plans: [
    { tag: 'PLAN A', name: '企劃剪輯型', who: '你自己拍，方向與成片交給我', items: '每月選題與腳本企劃・剪輯與後製・每支兩次修改・每月 4 支起', price: 'NT$6,000', unit: '起／支' },
    { tag: 'PLAN B', name: '拍攝一條龍', who: '你只要出現，其他我處理。第一次做短影音，我最常建議從這裡開始', items: '選題企劃與分鏡・實地拍攝（含器材）・剪輯與字幕・每支兩次修改・每月 4 支起', price: 'NT$8,000', unit: '起／支', hot: true },
    { tag: 'PLAN C', name: '全案代操', who: '整個帳號交給我長期經營', items: '帳號定位與內容策略・月度選題排程・拍攝剪輯全包・發布節奏與成效回顧・每月 8 支起', price: '洽詢報價', unit: '月費制' },
  ],
  addon: [
    { k: '單篇', v: 'NT$980', unit: '／篇', d: '6–10 張，含選題、文案與版面。單篇沒有折扣' },
    { k: '包月', v: 'NT$13,800', unit: '／15 篇', d: '一次排完當月主題，和影片互相搭配', hot: true },
    { k: '三個月', v: 'NT$39,800', unit: '／45 篇', d: '每月 15 篇、連續三個月，累積收藏最有效' },
  ],
  flow: [
    { t: '免費帳號診斷', d: '先看你的數據和已發內容，判斷問題出在選題、執行，還是受眾。', len: 1 },
    { t: '線上會議對齊', d: '目的、受眾、調性講清楚。前面二十分鐘，後面省三輪改稿。', len: 1 },
    { t: '分鏡先給你看', d: '開剪前先給分鏡和預覽圖，你點頭才開始剪。', len: 1.4 },
    { t: '剪輯與兩次修改', d: '修改意見用時間碼回覆，改到哪一秒都清楚。', len: 2.2 },
    { t: '交片與成效回顧', d: '依平台規格交片；代操方案月底一起看數據，決定下個月怎麼調。', len: 1.2 },
  ],
  faq: [
    { q: '第一次合作要先付款嗎？', a: '帳號診斷不收費，也不用先決定要不要合作。單支剪輯是開剪前收款，代操按月計，確認檔期後才開始。' },
    { q: '素材要怎麼給我？', a: '雲端連結就可以，Google Drive、Dropbox 都行。手機原檔直接上傳，不用先壓縮或剪過。' },
    { q: '可以只做一支試試看嗎？', a: '可以，多數人第一次都是先做一支。看過成品和實際數據，再決定要不要往月配套或代操走。' },
    { q: '修改次數不夠怎麼辦？', a: '每支含兩次修改。如果是我理解錯方向造成的重剪，不計在次數裡。' },
    { q: '作品集的數據是真的嗎？', a: '每支都能點開看原貼文。自己帳號的數字來自 IG 後台，客戶帳號來自公開頁面，2026-12-20 讀取。' },
  ],
}

const ORIG = VIDEOS.filter((v) => !v.repostOf)
const STATS = {
  views: VIDEOS.reduce((a, v) => a + v.views, 0) + CAROUSELS.reduce((a, c) => a + c.views, 0),
  shares: VIDEOS.reduce((a, v) => a + v.shares, 0) + CAROUSELS.reduce((a, c) => a + c.shares, 0),
  follows: VIDEOS.reduce((a, v) => a + (v.follows || 0), 0) + CAROUSELS.reduce((a, c) => a + c.follows, 0),
}
const LIKES = VIDEOS.reduce((a, v) => a + v.likes, 0)
const OVER10 = ORIG.filter((v) => v.views >= 100000).length
const LIKE_RATE = (LIKES / VIDEOS.reduce((a, v) => a + v.views, 0)) * 100
const TOP = [...ORIG].sort((a, b) => b.views - a.views)[0]
const CATS = Array.from(new Set(ORIG.map((v) => v.category)))
// 依發布日期累計觀看（上升曲線）
const CUM = (() => { let a = 0; return [...ORIG].sort((x, y) => x.date.localeCompare(y.date)).map((v) => (a += v.views)) })()
const TOPF = [...ORIG].filter((v) => v.follows).sort((a, b) => (b.follows || 0) - (a.follows || 0)).slice(0, 5).reverse()

/** 進入畫面時回傳 true（只觸發一次） */
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

function Head({ k, children, sub, anim = 'rise' }: { k: string; children: React.ReactNode; sub?: string; anim?: string }) {
  return (
    <header className="v5-head">
      <p className="v5-eyebrow" data-wipe><span />{k}</p>
      <h2 data-wipe data-anim={anim}>{children}</h2>
      {sub && <p className="v5-sub">{sub}</p>}
    </header>
  )
}

function App() {
  const [open, setOpen] = useState<string | null>(null)
  const [cat, setCat] = useState('全部')
  const [ptab, setPtab] = useState(1)
  const [faq, setFaq] = useState<number | null>(0)
  const [resRef, resSeen] = useSeen<HTMLDivElement>()
  useInView()

  const works = ORIG.filter((v) => cat === '全部' || v.category === cat).sort((a, b) => b.views - a.views).slice(0, 6)
  const byShare = [...ORIG].sort((a, b) => b.shares - a.shares).slice(0, 6)
  const maxShare = byShare[0].shares
    const opened = VIDEOS.find((v) => v.code === open) || null

  // 流程：捲動帶動進度
  const tlRef = useRef<HTMLDivElement>(null)
  const [tl, setTl] = useState(0)
  useEffect(() => {
    const on = () => {
      const el = tlRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setTl(Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / (r.height * 0.9))))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const activeStep = Math.min(CONTENT.flow.length - 1, Math.floor(tl * CONTENT.flow.length))

  const rowRef = useRef<HTMLDivElement>(null)
  const nudge = (d: number) => rowRef.current?.scrollBy({ left: d * rowRef.current.clientWidth * 0.8, behavior: 'smooth' })

  const ringPct = Math.min(100, LIKE_RATE * 6)

  return (
    <div className="v3 v5">
      <ShaderBg />
      <SiteNav />
      <Tunnel onOpen={setOpen} stats={STATS} />
      <div className="v5-tunnel-fade" aria-hidden="true" />

      {/* 跑馬燈 */}
      <div className="v5-marquee" aria-label="服務項目">
        <div className="v5-mq-track">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1}>
              {['短影音企劃', '實地拍攝', '剪輯後製', '輪播貼文', '帳號代操', `${wan(STATS.views)} 總觀看`, `${wan(STATS.shares)} 次分享`, `+${STATS.follows.toLocaleString()} 新追蹤`].map((t) => (
                <em key={t}><Sparkles size={14} aria-hidden="true" />{t}</em>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 成效 bento */}
      <section className="v5-sec" id="results">
        <Head k="成效" anim="rise" sub={`${VIDEOS.length} 支影片、${CAROUSELS.length} 篇貼文的實際數據，2026-12-20 讀取。每一個數字都能點開原貼文核對。`}>
          <Split t="不是做得好看，" /><br /><em><Split t="是做得有結果。" o={7} /></em>
        </Head>
        <div className="v5-bento" ref={resRef}>
          <article className="v5-b lime span2" data-slam style={{ ['--d' as any]: 0 }}>
            <p className="v5-bk"><Eye size={16} aria-hidden="true" />總觀看</p>
            <p className="v5-bignum"><CountUp to={STATS.views} active={resSeen} fmt={(n) => wan(n)} ms={1800} /></p>
            <p className="v5-bd">累計曲線依發布日期排列。{OVER10} 支影片破 10 萬觀看，最高一支 {wan(TOP.views)}。</p>
            <svg className="v5-spark" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={CUM.map((c, i) => `${(i / (CUM.length - 1)) * 300},${68 - (c / CUM[CUM.length - 1]) * 64}`).join(' ')} />
            </svg>
          </article>

          <article className="v5-b ring" data-slam style={{ ['--d' as any]: 1 }}>
            <p className="v5-bk"><Sparkles size={16} aria-hidden="true" />平均按讚率</p>
            <div className="v5-ring" style={{ ['--p' as any]: resSeen ? ringPct : 0 }}>
              <span>{LIKE_RATE.toFixed(1)}<small>%</small></span>
            </div>
            <p className="v5-bd">按讚數 ÷ 觀看數，{VIDEOS.length} 支影片合計。</p>
          </article>

          <article className="v5-b" data-slam style={{ ['--d' as any]: 2 }}>
            <p className="v5-bk"><UserPlus size={16} aria-hidden="true" />帶進新追蹤</p>
            <p className="v5-num">+<CountUp to={STATS.follows} active={resSeen} fmt={(n) => n.toLocaleString()} /></p>
            <div className="v5-steps" aria-hidden="true">{TOPF.map((v, i) => <i key={v.code} style={{ height: `${((v.follows || 0) / (TOPF[TOPF.length - 1].follows || 1)) * 100}%`, ['--k' as any]: i }} />)}</div>
            <p className="v5-bd small">單支最多帶進 +{TOPF[TOPF.length - 1].follows}</p>
          </article>

          <article className="v5-b span2 shares" data-slam style={{ ['--d' as any]: 3 }}>
            <p className="v5-bk"><Share2 size={16} aria-hidden="true" />分享數前 6 名・{wan(STATS.shares)} 次分享</p>
            <ol className="v5-sbars">
              {byShare.map((v, i) => (
                <li key={v.code} style={{ ['--k' as any]: i }}>
                  <button onClick={() => setOpen(v.code)}>
                    <span className="t">{v.title.replace(/（二次發布版）/, '').replace(/^Ep\.\d+｜/, '')}</span>
                    <span className="b"><i style={{ width: `${(v.shares / maxShare) * 100}%` }} /></span>
                    <span className="n">{wan(v.shares)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </article>

          <button className="v5-b top" data-slam style={{ ['--d' as any]: 4 }} onClick={() => setOpen(TOP.code)} aria-label={`播放觀看最高的影片：${TOP.title}`}>
            <span className="v5-topimg" style={vThumb(TOP.code)} aria-hidden="true" />
            <span className="v5-topcap">
              <span className="v5-bk">觀看最高</span>
              <b>{TOP.title.replace(/^Ep\.\d+｜/, '')}</b>
              <span className="v5-play"><Play size={14} aria-hidden="true" />{wan(TOP.views)} 觀看</span>
            </span>
          </button>
        </div>
      </section>

      {/* 作品 */}
      <section className="v5-sec" id="works">
        <div className="v5-headrow">
          <Head k="作品" anim="flip">
            <Split t="每一支都附上" /><br /><em><Split t="為什麼有效。" o={6} /></em>
          </Head>
          <div className="v5-seg" role="tablist" aria-label="作品分類">
            {VCATS.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="v3-grid v5-grid">
          {works.map((v, i) => <VideoCard key={`${cat}-${v.code}`} i={i} v={v} onPlay={() => setOpen(v.code)} />)}
        </div>
        <div className="v5-more"><Link to="/works" className="v5-btn ghost">全部 {VIDEOS.length} 支影片與拆解<ArrowRight size={16} aria-hidden="true" /></Link></div>
      </section>

      {/* 服務 */}
      <section className="v5-sec" id="services">
        <Head k="服務" anim="blur" sub={`做過 ${CATS.length} 種題材：${CATS.join('、')}。`}>
          <Split t="從選題到數據，" /><br /><em><Split t="一個人負責到底。" o={7} /></em>
        </Head>
        <div className="v5-svc">
          {CONTENT.services.map((s, i) => (
            <article key={s.t} className={`v5-sv${s.wide ? ' wide' : ''}`} data-slam style={{ ['--d' as any]: i }}>
              <span className="v5-ico"><s.icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <span className="v5-num-bg" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </section>

      {/* 報價 */}
      <section className="v5-sec v5-pricing" id="pricing">
        <div className="v5-aurora" aria-hidden="true" />
        <Head k="報價" anim="skew" sub="我看過帳號才會建議方案。有些情況只需要單支剪輯，不必一開始就上代操。">
          <Split t="價格寫在前面，" /><br /><em><Split t="不用來回問。" o={7} /></em>
        </Head>
        <div className="v5-ptabs" role="tablist" aria-label="方案類型">
          {['單支剪輯', '短影音代操', '輪播貼文'].map((t, i) => (
            <button key={t} role="tab" aria-selected={ptab === i} className={ptab === i ? 'on' : ''} onClick={() => setPtab(i)}>{t}</button>
          ))}
          <span className="v5-pind" style={{ ['--x' as any]: ptab }} aria-hidden="true" />
        </div>

        <div className="v5-tiers" key={ptab}>
          {ptab === 0 && CONTENT.edit.map((t, i) => (
            <article key={t.len} className={`v5-tier${t.hot ? ' hot' : ''}`} style={{ ['--k' as any]: i }}>
              <p className="v5-ttag">{t.sub}{t.hot && <span>最多人選</span>}</p>
              <h3>{t.len}</h3>
              <p className="v5-tprice">{t.price}<small>／支</small></p>
              <p className="v5-tdesc">{t.note}</p>
              <ul><li><Check size={16} aria-hidden="true" />每支兩次修改</li><li><Check size={16} aria-hidden="true" />開剪前會議</li><li><Check size={16} aria-hidden="true" />字幕與配樂</li></ul>
            </article>
          ))}
          {ptab === 1 && CONTENT.plans.map((p, i) => (
            <article key={p.tag} className={`v5-tier${p.hot ? ' hot' : ''}`} style={{ ['--k' as any]: i }}>
              <p className="v5-ttag">{p.tag}{p.hot && <span>最多人選</span>}</p>
              <h3>{p.name}</h3>
              <p className="v5-tprice">{p.price}<small>{p.unit}</small></p>
              <p className="v5-tdesc">{p.who}</p>
              <ul>{p.items.split('・').map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
            </article>
          ))}
          {ptab === 2 && CONTENT.addon.map((a, i) => (
            <article key={a.k} className={`v5-tier${a.hot ? ' hot' : ''}`} style={{ ['--k' as any]: i }}>
              <p className="v5-ttag">輪播貼文{a.hot && <span>最划算</span>}</p>
              <h3>{a.k}</h3>
              <p className="v5-tprice">{a.v}<small>{a.unit}</small></p>
              <p className="v5-tdesc">{a.d}</p>
              <ul><li><Check size={16} aria-hidden="true" />選題與文案</li><li><Check size={16} aria-hidden="true" />版面設計</li></ul>
            </article>
          ))}
        </div>
        <p className="v5-fine">
          {ptab === 0 && '超過 90 秒、需要另外拍攝或素材量特別大的案子，我會先看素材再報價，不會臨時加錢。'}
          {ptab === 1 && '金額依產業、拍攝難度與素材量調整。每月能接的帳號數量有限，會先確認檔期再談細節。'}
          {ptab === 2 && '影片負責被看見，貼文負責被收藏。可以單獨購買，也能搭配代操方案。'}
        </p>
      </section>

      {/* 流程 */}
      <section className="v5-sec" id="flow">
        <Head k="流程" anim="type">
          <Split t="你點頭之前，" /><br /><em><Split t="不會有任何成片。" o={6} /></em>
        </Head>
        <div className="v5-flow" ref={tlRef} style={{ ['--p' as any]: tl }}>
          <div className="v5-rail" aria-hidden="true"><i /></div>
          <ol>
            {CONTENT.flow.map((f, i) => (
              <li key={f.t} className={`${i === activeStep ? 'on' : ''}${i < activeStep ? ' done' : ''}`}>
                <span className="v5-dot" aria-hidden="true">{i < activeStep ? <Check size={14} /> : String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 貼文 */}
      <section className="v5-sec" id="posts">
        <div className="v5-headrow">
          <Head k="圖文貼文" anim="skew">
            <Split t={`單篇最高 ${wan(CAROUSELS[0].views)} 瀏覽，`} /><br /><em><Split t={`${wan(CAROUSELS[0].shares)} 次分享。`} o={14} /></em>
          </Head>
          <div className="v5-arrows">
            <button onClick={() => nudge(-1)} aria-label="上一組"><ArrowLeft size={18} /></button>
            <button onClick={() => nudge(1)} aria-label="下一組"><ArrowRight size={18} /></button>
          </div>
        </div>
        <div className="v3-row-scroll v5-row" ref={rowRef} tabIndex={0} onKeyDown={(e) => { if (e.key === 'ArrowRight') nudge(1); if (e.key === 'ArrowLeft') nudge(-1) }}>
          {CAROUSELS.slice(0, 10).map((c, i) => <div className="v3-snap" key={c.code}><CarouselCard c={c} i={i} /></div>)}
        </div>
        <div className="v5-more"><Link to="/works" hash="posts" className="v5-btn ghost">全部 {CAROUSELS.length} 篇貼文<ArrowRight size={16} aria-hidden="true" /></Link></div>
      </section>

      {/* FAQ */}
      <section className="v5-sec v5-faq">
        <div className="v5-faqgrid">
          <Head k="常見問題" anim="rise" sub="沒看到你的問題？直接 IG 私訊，通常當天回覆。">
            <Split t="先回答你" /><br /><Split t="可能想問的。" o={4} />
          </Head>
          <div>
            {CONTENT.faq.map((f, i) => (
              <div key={f.q} className={`v5-q${faq === i ? ' on' : ''}`}>
                <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>{f.q}<span aria-hidden="true">{faq === i ? <Minus size={18} /> : <Plus size={18} />}</span></button>
                <div className="v5-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="v5-cta" id="contact">
        <div className="v5-cta-card">
          <p className="v5-eyebrow dark"><span />免費帳號診斷開放中</p>
          <h2 data-wipe data-anim="pop"><Split t="把帳號丟給我，" /><br /><Split t="我先告訴你卡在哪。" o={7} /></h2>
          <div className="v5-cta-btns">
            <a className="v5-btn dark" href={CONTENT.ig} target="_blank" rel="noopener">IG 私訊 @_aero.n<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="v5-btn line" href={`mailto:${CONTENT.mail}`}>{CONTENT.mail}</a>
          </div>
          <Clapperboard className="v5-cta-ico" size={220} strokeWidth={1} aria-hidden="true" />
        </div>
      </section>
      <SiteFoot />
      {opened && <Player v={opened} onClose={() => setOpen(null)} />}
    </div>
  )
}
