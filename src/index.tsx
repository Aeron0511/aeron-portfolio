import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { VIDEOS, CAROUSELS, wan, vThumb } from '@/data/portfolio'
import { Player, VideoCard, CarouselCard } from '@/components/Portfolio'
import '@/n2.css'

export const Route = createFileRoute('/')({ component: App })

const IG_URL = 'https://www.instagram.com/_aero.n/'
const MAIL_URL = 'mailto:f2235k20@gmail.com'

const TOTAL_VIEWS = VIDEOS.reduce((a, v) => a + v.views, 0) + CAROUSELS.reduce((a, c) => a + c.views, 0)
const TOTAL_SHARES = VIDEOS.reduce((a, v) => a + v.shares, 0) + CAROUSELS.reduce((a, c) => a + c.shares, 0)
const TOTAL_FOLLOWS = VIDEOS.reduce((a, v) => a + (v.follows || 0), 0) + CAROUSELS.reduce((a, c) => a + c.follows, 0)
const TOP_VIDEO = [...VIDEOS].sort((a, b) => b.views - a.views)[0]

const EDIT_TIERS = [
  { len: '30 秒內', sub: '短版 Reels／Shorts', price: 'NT$900', rec: '日常更新、單一資訊、梗類與快節奏片段。' },
  { len: '60 秒內', sub: '標準短影音', price: 'NT$1,200', rec: '最多人選。口播、街訪、Vlog 大多落在這裡，足夠講清楚一個觀點。', hot: true },
  { len: '90 秒內', sub: '長版敘事／完整口播', price: 'NT$1,500', rec: '需要鋪陳的題材：情感類、案例分享、教學拆解。' },
]

const PLANS = [
  { tag: 'PLAN A', name: '企劃剪輯型', desc: '你自己拍，方向與成片交給我。', rec: '已經有人幫你拍，或自己拍得順，但每次都卡在「這週要拍什麼」的帳號。', items: ['每月選題與腳本企劃', '影片剪輯與後製', '每支含兩次修改', '每月 4 支起'], pl: '單支', pv: 'NT$6,000', small: '起' },
  { tag: 'PLAN B', name: '拍攝一條龍', desc: '你只要出現，其他我處理。', rec: '沒時間也沒設備，只想出現在鏡頭前的老闆或創作者。第一次做短影音，我最常建議從這裡開始。', items: ['選題企劃與腳本分鏡', '實地拍攝（含器材）', '剪輯後製與字幕', '每支含兩次修改', '每月 4 支起'], pl: '單支', pv: 'NT$8,000', small: '起', hot: true },
  { tag: 'PLAN C', name: '全案代操', desc: '整個帳號交給我長期經營。', rec: '打算把短影音當主要獲客管道、需要長期累積的品牌或個人 IP。', items: ['帳號定位與內容策略', '月度選題排程規劃', '拍攝、剪輯全包', '發布節奏與成效回顧', '每月 8 支起，長期配合'], pl: '月費制', pv: '洽詢報價', small: '' },
]

const ADDON = [
  { k: '單篇', v: 'NT$980', unit: '／篇', d: '6－10 張，含選題、文案撰寫與版面設計。單篇購買沒有折扣。' },
  { k: '包月', v: 'NT$13,800', unit: '／15 篇', d: '一個月 15 篇，一次排完當月主題，與影片內容互相搭配。' },
  { k: '三個月配套', v: 'NT$39,800', unit: '／45 篇', d: '每月 15 篇、連續三個月。累積收藏與追蹤最有效的節奏。' },
]

const FLOW = [
  { no: '01', t: '免費帳號診斷', b: '看你的現況數據和已發內容，先判斷問題出在選題、執行，還是受眾設定。' },
  { no: '02', t: '線上會議對齊', b: '影片目的、受眾、調性講清楚。前面花二十分鐘，後面省三輪改稿。' },
  { no: '03', t: '分鏡先給你看', b: '開剪前先給分鏡和預覽圖，你點頭才開始剪，不用靠猜。' },
  { no: '04', t: '剪輯與兩次修改', b: '修改意見用時間碼回覆，改到哪一秒都清楚。前期對齊過，通常兩次內定版。' },
  { no: '05', t: '交片與成效回顧', b: '依發布平台輸出規格交片；代操方案月底一起看數據決定下個月怎麼調。' },
]

const FAQ = [
  { q: '第一次合作要先付款嗎？', a: '帳號診斷不收費，也不用先決定要不要合作。單支剪輯是開剪前收款，代操按月計，確認檔期之後才開始。' },
  { q: '素材要怎麼給我？', a: '雲端連結就可以，Google Drive、Dropbox 都行。手機原檔直接上傳，不用先壓縮或剪過。' },
  { q: '可以只做一支試試看嗎？', a: '可以，多數人第一次都是先做一支。看過成品與實際數據再決定要不要往月配套或代操走。' },
  { q: '修改次數不夠怎麼辦？', a: '每支含兩次修改。如果是我理解錯方向造成的重剪，不計在次數裡。' },
  { q: '作品集的數據是真的嗎？', a: '每支都能點開直接看原貼文。自己帳號的數字來自 IG 後台 insights，客戶帳號的數字來自公開頁面，讀取日期標在作品集頁面最下方。' },
]

function App() {
  const [open, setOpen] = useState<string | null>(null)
  const [faq, setFaq] = useState<number | null>(0)
  const stripRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  // 招牌動作：往下捲時，作品片牆橫向滑過，像在時間軸上拖動播放頭
  useEffect(() => {
    const wrap = wrapRef.current
    const strip = stripRef.current
    if (!wrap || !strip) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    let raf = 0
    let cur = 0
    const tick = () => {
      const r = wrap.getBoundingClientRect()
      const total = Math.max(1, r.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -r.top / total))
      const max = strip.scrollWidth - strip.clientWidth
      cur += (p * max - cur) * 0.14
      strip.style.transform = `translate3d(${-cur}px,0,0)`
      const head = wrap.querySelector<HTMLElement>('.n2-playhead')
      if (head) head.style.left = `${p * 100}%`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const reel = [...VIDEOS].filter((v) => !v.repostOf).sort((a, b) => b.views - a.views).slice(0, 10)
  const opened = VIDEOS.find((v) => v.code === open) || null

  return (
    <div className="n2">
      <header className="n2-nav">
        <a href="#top" className="n2-logo">Aeron<span>短影音企劃＋剪輯</span></a>
        <nav>
          <a href="#works">作品</a>
          <a href="#pricing">報價</a>
          <a href="#flow">流程</a>
          <Link to="/works">完整作品集</Link>
          <a className="n2-btn sm" href={IG_URL} target="_blank" rel="noopener">IG 私訊</a>
        </nav>
      </header>

      <section className="n2-hero" id="top">
        <p className="n2-eyebrow">SHORT-FORM · 企劃 × 拍攝 × 剪輯</p>
        <h1>
          讓對的人<br />
          <em>看完、傳出去、</em>
          <br />
          然後來找你。
        </h1>
        <p className="n2-lede">
          我是 Aeron，自己經營帳號、也幫客戶剪片。下面每一支作品都能直接點開播放，數據和拆解都攤開給你看。
        </p>
        <div className="n2-cta">
          <a className="n2-btn" href="#pricing">看報價</a>
          <a className="n2-btn ghost" href="#works">先看作品</a>
        </div>
        <dl className="n2-stats">
          <div><dt>作品累積觀看</dt><dd>{wan(TOTAL_VIEWS)}</dd></div>
          <div><dt>被分享次數</dt><dd>{wan(TOTAL_SHARES)}</dd></div>
          <div><dt>帶來新追蹤</dt><dd>+{TOTAL_FOLLOWS.toLocaleString()}</dd></div>
          <div><dt>單支最高</dt><dd>{wan(TOP_VIDEO.views)}</dd></div>
        </dl>
      </section>

      <section className="n2-reelwrap" ref={wrapRef} id="works" aria-label="作品片牆">
        <div className="n2-reelstage">
          <div className="n2-sechead">
            <p className="n2-eyebrow">01 · 作品片牆</p>
            <h2>觀看數前十名，<em>點一下就能播</em></h2>
          </div>
          <div className="n2-reel" ref={stripRef}>
            {reel.map((v, i) => (
              <button key={v.code} className="n2-frame" onClick={() => setOpen(v.code)} aria-label={`播放：${v.title}`}>
                <span className="n2-thumb" style={vThumb(v.code)} aria-hidden="true" />
                <span className="n2-fno">{String(i + 1).padStart(2, '0')}</span>
                <span className="n2-fcat">{v.category}</span>
                <span className="n2-ftitle">{v.title.replace(/^Ep\.\d+｜/, '')}</span>
                <span className="n2-fviews">{wan(v.views)}<small> 觀看</small></span>
                <span className="n2-fplay" aria-hidden="true">▶</span>
              </button>
            ))}
            <Link to="/works" className="n2-frame more">
              <span className="n2-ftitle">全部 {VIDEOS.length} 支影片＋{CAROUSELS.length} 篇貼文</span>
              <span className="n2-fviews">看完整作品集 →</span>
            </Link>
          </div>
          <div className="n2-ruler"><div className="n2-playhead" /></div>
        </div>
      </section>

      <section className="n2-sec">
        <div className="n2-sechead">
          <p className="n2-eyebrow">02 · 精選拆解</p>
          <h2>不只給你看數字，<em>也告訴你為什麼有效</em></h2>
        </div>
        <div className="n2-grid3">
          {[...VIDEOS].filter((v) => !v.repostOf).sort((a, b) => b.views - a.views).slice(0, 6).map((v) => (
            <VideoCard key={v.code} v={v} onPlay={() => setOpen(v.code)} />
          ))}
        </div>
        <div className="n2-center"><Link to="/works" className="n2-btn ghost">看全部 {VIDEOS.length} 支影片的拆解 →</Link></div>
      </section>

      <section className="n2-sec">
        <div className="n2-sechead">
          <p className="n2-eyebrow">03 · 圖文貼文</p>
          <h2>影片負責被看見，<em>貼文負責被收藏</em></h2>
          <p className="n2-sub">單篇最高 {wan(CAROUSELS[0].views)} 瀏覽、{wan(CAROUSELS[0].shares)} 次分享。</p>
        </div>
        <div className="n2-grid4">
          {CAROUSELS.slice(0, 4).map((c) => <CarouselCard key={c.code} c={c} />)}
        </div>
        <div className="n2-center"><Link to="/works" hash="posts" className="n2-btn ghost">看全部 {CAROUSELS.length} 篇貼文 →</Link></div>
      </section>

      <section className="n2-sec" id="pricing">
        <div className="n2-sechead">
          <p className="n2-eyebrow">04 · 服務與報價</p>
          <h2>價格都寫在前面，<em>不用來回問</em></h2>
          <p className="n2-sub">我看過帳號才會建議方案。有些情況只需要單支剪輯，不必一開始就上代操。</p>
        </div>

        <h3 className="n2-h3">單支剪輯</h3>
        <div className="n2-tiers">
          {EDIT_TIERS.map((t) => (
            <div key={t.len} className={`n2-tier${t.hot ? ' hot' : ''}`}>
              {t.hot && <span className="n2-badge">最多人選</span>}
              <p className="n2-tlen">{t.len}</p>
              <p className="n2-tsub">{t.sub}</p>
              <p className="n2-tprice">{t.price}</p>
              <p className="n2-trec">{t.rec}</p>
            </div>
          ))}
        </div>
        <p className="n2-fine">以片長計價，每支含兩次修改，也含開剪前的線上會議。超過 90 秒、需要另外拍攝或素材量特別大的案子，我會先看過素材再報價，不會臨時加錢。</p>

        <h3 className="n2-h3">短影音代操</h3>
        <div className="n2-plans">
          {PLANS.map((p) => (
            <div key={p.tag} className={`n2-plan${p.hot ? ' hot' : ''}`}>
              <div className="n2-ptop"><span>{p.tag}</span>{p.hot && <span className="n2-badge">最多人選</span>}</div>
              <h4>{p.name}</h4>
              <p className="n2-pdesc">{p.desc}</p>
              <p className="n2-prec"><b>推薦給</b>{p.rec}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="n2-pprice"><span>{p.pl}</span>{p.pv}<small>{p.small}</small></p>
            </div>
          ))}
        </div>
        <p className="n2-fine">金額依產業、拍攝難度與素材量調整，長期配合有另外的價格。每月能接的帳號數量有限，會先確認檔期再談細節。</p>

        <h3 className="n2-h3">加購：輪播貼文獲客</h3>
        <div className="n2-addon">
          {ADDON.map((a) => (
            <div key={a.k}><p className="n2-ak">{a.k}</p><p className="n2-av">{a.v}<small>{a.unit}</small></p><p className="n2-ad">{a.d}</p></div>
          ))}
        </div>
      </section>

      <section className="n2-sec" id="flow">
        <div className="n2-sechead">
          <p className="n2-eyebrow">05 · 合作流程</p>
          <h2>你點頭之前，<em>不會有任何成片</em></h2>
        </div>
        <ol className="n2-flow">
          {FLOW.map((f) => <li key={f.no}><span>{f.no}</span><b>{f.t}</b><p>{f.b}</p></li>)}
        </ol>
      </section>

      <section className="n2-sec n2-faq">
        <div className="n2-sechead"><p className="n2-eyebrow">06 · 常見問題</p><h2>先回答你可能想問的</h2></div>
        {FAQ.map((f, i) => (
          <div key={f.q} className={`n2-q${faq === i ? ' on' : ''}`}>
            <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>{f.q}<span aria-hidden="true">{faq === i ? '−' : '+'}</span></button>
            {faq === i && <p>{f.a}</p>}
          </div>
        ))}
      </section>

      <section className="n2-contact" id="contact">
        <p className="n2-eyebrow">免費帳號診斷開放中</p>
        <h2>把你的帳號丟給我，<br /><em>我先告訴你卡在哪。</em></h2>
        <div className="n2-cta center">
          <a className="n2-btn" href={IG_URL} target="_blank" rel="noopener">IG 私訊 @_aero.n</a>
          <a className="n2-btn ghost" href={MAIL_URL}>寄信給我</a>
        </div>
      </section>
      <footer className="n2-foot">© {new Date().getFullYear()} Aeron · 作品數據讀取於 2026-12-20</footer>

      {opened && <Player v={opened} onClose={() => setOpen(null)} />}
    </div>
  )
}
