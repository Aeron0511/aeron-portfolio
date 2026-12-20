import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { PhoneMock } from '@/components/PhoneMock'
import { CarouselShowcase } from '@/components/CarouselShowcase'

export const Route = createFileRoute('/')({ component: App })

const IG_URL = 'https://www.instagram.com/_aero.n/'
const MAIL_URL = 'mailto:f2235k20@gmail.com'

const HERO_SVC = [
  { k: '單支剪輯', d: '企劃、腳本到成片，一支也接' },
  { k: '短影音代操', d: '選題、拍攝、剪輯到發布全包' },
  { k: '輪播貼文獲客', d: '加購：影片講不完的，用圖文講完' },
]

const SERVICES = [
  {
    k: '單支剪輯',
    en: 'Editing',
    d: '把你手上的素材剪成一支看得完、記得住的影片。開剪前的線上會議與企劃都含在內。',
    rows: [
      { a: '30 秒內', b: 'NT$900' },
      { a: '60 秒內', b: 'NT$1,200' },
      { a: '90 秒內', b: 'NT$1,500' },
    ],
    note: '以片長計價，每支含兩次修改',
    href: '#edit',
  },
  {
    k: '短影音代操',
    en: 'Account management',
    d: '從帳號定位、月度選題到拍攝剪輯，把整個帳號的內容交給我長期經營。',
    rows: [
      { a: 'PLAN A　企劃剪輯型', b: 'NT$6,000 起／支' },
      { a: 'PLAN B　拍攝一條龍', b: 'NT$8,000 起／支' },
      { a: 'PLAN C　全案代操', b: '月費制・洽詢' },
    ],
    note: '每月 4 支起，長期配合另有價格',
    href: '#manage',
    rec: true,
  },
  {
    k: '輪播貼文獲客',
    en: 'Carousel posts',
    d: '加購項目。不適合用影片講的內容，用一組圖文講完，替帳號留下被收藏的理由。',
    rows: [
      { a: '單篇', b: 'NT$980' },
      { a: '包月 15 篇', b: 'NT$13,800' },
      { a: '三個月 45 篇', b: 'NT$39,800' },
    ],
    note: '單篇購買沒有折扣',
    href: '#carousel',
  },
]

const STATS = [
  { n: '101', unit: '萬', cat: 'POV 情境劇', l: '單支影片觀看數', id: 'pov-friend' },
  { n: '50', unit: '萬', cat: '大學生 Vlog', l: '單支影片觀看數', id: 'vlog-student' },
  { n: '35', unit: '萬', cat: '活動街訪', l: '單支影片觀看數', id: 'street-beer' },
  { n: '+338', unit: '粉', cat: '18 歲的交易員', l: '900 粉時單支漲粉', id: 'vertical-trader' },
]

const PAINS = [
  {
    t: '播放很高，詢問很少',
    b: '影片有人看，私訊卻沒有變多。多數時候問題不在剪輯，而是內容從頭到尾沒講到會買單的那群人在意的事。',
  },
  {
    t: '每支都在重新開始',
    b: '這週拍穿搭、下週拍開箱，觀眾看完記不住你是誰。帳號沒有累積，每一支都得重新換取注意力。',
  },
  {
    t: '技巧蓋過了內容',
    b: '轉場、特效、字卡都很滿，看完卻講不出重點。觀眾記得的是剪輯很花，不是你在賣什麼。',
  },
]

const AUDIT = [
  { no: '01', k: '定位', d: '你的帳號現在在對誰說話？這群人跟你真正想成交的人是不是同一批。' },
  { no: '02', k: '開頭 Hook', d: '前三秒留不留得住人。多數帳號的流量問題，其實死在第一句話。' },
  { no: '03', k: '題材', d: '你拍的題目有沒有累積性，還是每支都在消耗注意力卻留不下東西。' },
  { no: '04', k: '剪輯', d: '節奏、字幕、音樂有沒有在幫內容加分，還是只是看起來很忙。' },
  { no: '05', k: '轉換', d: '看完的人知不知道下一步該做什麼。沒有出口，流量就只是流量。' },
]

const DIMENSIONS = [
  { k: '腳本', en: 'Script', d: '留存率在寫下第一句話的時候就決定了。要說什麼、說給誰聽，這兩件事沒定案，剪輯只是在補救。' },
  { k: '開頭', en: 'Hook', d: '前三秒觀眾就決定要不要繼續。一句精準的問題或一個衝突的畫面，效果遠大於任何花俏轉場。' },
  { k: '節奏', en: 'Pacing', d: '跳切、停頓跟資訊密度的分配。該快的地方不能拖，該留白的地方也不能硬塞東西進去。' },
  { k: '畫面', en: 'Visual', d: '構圖、色彩與 B-roll 的接點。畫面的責任是接住當下那句話的語意，不是拿來填時間。' },
  { k: '音效', en: 'Sound', d: '轉場、強調跟情緒提示全部後製逐點對齊。觀眾不會注意到音效做得好，但少了會覺得整支很乾。' },
  { k: '音樂', en: 'Music', d: '選曲定調整支的情緒，進點與換段決定觀眾的情緒起伏落在哪一秒。' },
]

const HEX = [
  { x: 160, y: 50, lx: 160, ly: 30, anchor: 'middle' as const },
  { x: 246.6, y: 100, lx: 262, ly: 96, anchor: 'start' as const },
  { x: 246.6, y: 200, lx: 262, ly: 210, anchor: 'start' as const },
  { x: 160, y: 250, lx: 160, ly: 276, anchor: 'middle' as const },
  { x: 73.4, y: 200, lx: 58, ly: 210, anchor: 'end' as const },
  { x: 73.4, y: 100, lx: 58, ly: 96, anchor: 'end' as const },
]

const TIERS = [
  {
    len: '30 秒內',
    sub: '短版 Reels／Shorts',
    price: 'NT$900',
    rec: '推薦給日常更新、單一資訊的內容。梗類、迷因、快節奏的片段最適合這個長度。',
  },
  {
    len: '60 秒內',
    sub: '標準短影音',
    price: 'NT$1,200',
    rec: '最多人選的規格。口播、街訪、Vlog 大多落在這裡，足夠把一個完整觀點講清楚。',
  },
  {
    len: '90 秒內',
    sub: '長版敘事／完整口播',
    price: 'NT$1,500',
    rec: '推薦給需要鋪陳的題材：情感類、案例分享、教學拆解，前面要醞釀、後面才收得漂亮的內容。',
  },
]

const ADDON_PTS = [
  {
    t: '補上影片講不清的那一半',
    b: '規格、價目、流程、常見問答，拍成影片會變得拖，寫成圖文一次講得完整，也省下重複回私訊的時間。',
  },
  {
    t: '留下可以被收藏的東西',
    b: '收藏與分享是演算法決定要不要給新觸及的依據，也是陌生人隔幾天回頭找你的路徑。影片做不到這件事。',
  },
  {
    t: '跟影片共用同一套企劃',
    b: '題目從同一個題材池出來，影片負責被看見、貼文負責被記住，不會變成兩個互相打架的方向。',
  },
]

const ADDON_PRICE = [
  { k: '單篇', v: 'NT$980', unit: '／篇', d: '6－10 張，含選題、文案撰寫與版面設計。單篇購買沒有折扣。' },
  { k: '包月', v: 'NT$13,800', unit: '／15 篇', d: '一個月 15 篇，一次排完當月主題，與影片內容互相搭配。' },
  { k: '三個月配套', v: 'NT$39,800', unit: '／45 篇', d: '每月 15 篇、連續三個月。累積收藏與追蹤最有效的節奏。' },
]

const FLOW_EDIT = [
  { no: '01', en: 'Meeting', t: '開剪前先開一次線上會議', b: '把影片目的、受眾跟你要的調性講清楚。前面花二十分鐘對齊，後面省下三輪改稿。' },
  { no: '02', en: 'Script', t: '確認結構與開頭', b: '需要的話一起把鉤子跟敘事順序訂下來，讓剪輯有標準可以依循，不用靠猜。' },
  { no: '03', en: 'Edit', t: '依共識執行', b: '素材篩選、敘事排序、字幕與音效，照談定的方向做。有更好的想法會先問過你再動。' },
  { no: '04', en: 'Revise', t: '兩次修改內結案', b: '前期對齊過，成片通常兩次修改就能定版，不會拖成沒完沒了的來回。' },
  { no: '05', en: 'Deliver', t: '交件', b: '成片與可用素材一次給齊，輸出格式依你要發的平台調整。' },
]

const FLOW_MANAGE = [
  { no: '01', en: 'Audit', t: '帳號診斷', b: '看現況數據跟已發過的內容，先判斷問題出在選題、執行，還是受眾設定。' },
  { no: '02', en: 'Position', t: '定位與方向', b: '訂出人設、目標受眾，以及一個能長期拍下去的題材池，不是只想一支爆款。' },
  { no: '03', en: 'Plan', t: '月度選題排程', b: '一次排完當月題目跟發布節奏，讓內容之間有連貫，觀眾才記得住。' },
  { no: '04', en: 'Shoot', t: '拍攝', b: 'PLAN B 與 C 含拍攝。一次出機盡量把當月的量拍足，省你的時間也省成本。' },
  { no: '05', en: 'Edit', t: '剪輯與後製', b: '節奏、字幕、音效與音樂依帳號調性統一處理，維持一致的辨識度。' },
  { no: '06', en: 'Review', t: '成效回顧', b: '月底看數據決定下個月怎麼調：哪類題材加重，哪類直接停掉。' },
]

const FAQ = [
  {
    q: '第一次合作要先付款嗎？',
    a: '帳號診斷不收費，也不用先決定要不要合作。單支剪輯是開剪前收款，代操按月計，確認檔期之後才開始。',
  },
  {
    q: '素材要怎麼給我？',
    a: '雲端連結就可以，Google Drive、Dropbox 都行。手機原檔直接上傳，不用先幫我壓縮或剪過，原始檔反而好處理。',
  },
  {
    q: '可以只做一支試試看嗎？',
    a: '可以，多數人第一次都是先做一支。看過成品與實際數據再決定要不要往月配套或代操走，比較實際。',
  },
  {
    q: '修改次數不夠怎麼辦？',
    a: '每支含兩次修改，前期會議把方向對齊之後通常用不完。如果是我理解錯方向造成的重剪，不計在次數裡。',
  },
]

function App() {
  const [dim, setDim] = useState(0)
  const [track, setTrack] = useState<'edit' | 'manage'>('edit')
  const [stuck, setStuck] = useState(false)
  const [faq, setFaq] = useState<number | null>(0)

  useEffect(() => {
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    const wraps = document.querySelectorAll('section .wrap')
    if (!wraps.length) return
    document.body.classList.add('js-anim')

    const items: HTMLElement[] = []
    wraps.forEach((wrap) => {
      Array.from(wrap.children).forEach((child, i) => {
        const el = child as HTMLElement
        el.classList.add('reveal')
        el.dataset.i = String(Math.min(i, 3))
        items.push(el)
      })
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          el.style.transitionDelay = `${(Number(el.dataset.i) || 0) * 90}ms`
          el.classList.add('in')
          io.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    items.forEach((el) => io.observe(el))

    return () => {
      io.disconnect()
      document.body.classList.remove('js-anim')
      items.forEach((el) => el.classList.remove('reveal', 'in'))
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.85
      const contact = document.getElementById('contact')
      const nearEnd = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.9 : false
      setStuck(past && !nearEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const flow = track === 'edit' ? FLOW_EDIT : FLOW_MANAGE

  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />

      <nav className="topnav">
        <div className="topnav-inner">
          <div className="brand">
            <div className="brand-mark">A</div>
            <div className="brand-txt">
              <div className="n">AERON</div>
              <div className="s">PLAN &amp; EDIT</div>
            </div>
          </div>
          <div className="navlinks">
            <a href="#pricing">服務與報價</a>
            <a href="#results">成效</a>
            <a href="#audit">免費診斷</a>
            <a href="#edit">剪輯</a>
            <a href="#manage">代操</a>
            <a href="#carousel">輪播貼文</a>
            <Link to="/works" className="nav-works">
              作品集 →
            </Link>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-arc" aria-hidden="true" />
        <div className="hero-arc b" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-inner">
            <div>
              <div className="eyebrow">
                CONTENT THAT CONVERTS<span className="zh">短影音獲客</span>
              </div>
              <h1>
                把你的專業與故事
                <br />
                變成<span className="gold">會帶來客人</span>的短影音
              </h1>
              <p className="sub">
                從選題、腳本、拍攝到剪輯，為個人品牌與企業設計能長期獲客的內容。
              </p>

              <ul className="hero-svc">
                {HERO_SVC.map((s) => (
                  <li key={s.k}>
                    <b>{s.k}</b>
                    <span>{s.d}</span>
                  </li>
                ))}
              </ul>

              <div className="hero-cta">
                <a className="btn btn-gold btn-lg" href="#pricing">
                  <span className="dot" />
                  看服務與報價
                  <span className="arrow-r">→</span>
                </a>
                <a className="btn btn-ghost" href="#audit">
                  <span className="dot" />
                  免費帳號診斷
                </a>
              </div>
              <p className="hero-note">
                診斷不收費，也不用先決定要不要合作。私訊或來信都看得到，通常一個工作天內回覆。
              </p>
            </div>
            <div className="hero-side">
              <PhoneMock />
              <p className="hero-quote">
                剪輯師遍地找，有企劃能力的剪輯師，你很難找得到。
              </p>
            </div>
          </div>
          <div className="hero-foot">
            <span>Portfolio / 2026</span>
            <a className="scroll-cue cue-zh" href="#pricing">
              <span>往下了解更多</span>
              <span className="rail" />
              <span className="arrow">↓</span>
            </a>
          </div>
        </div>
      </header>

      <section id="pricing">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                01<span className="zh">服務與報價</span>
              </div>
              <h2>
                三種合作方式
                <br />
                <span className="gold">價格都寫在前面</span>
              </h2>
              <p className="sec-lead">
                不用來回問價。先看規格與金額，有興趣的項目再往下看細節。
              </p>
            </div>
            <div className="side-note">
              <div className="label-en">How to choose</div>
              <h3>
                不確定選哪個
                <br />
                就從免費診斷開始
              </h3>
              <p>我看過帳號才會建議方案。有些情況只需要單支剪輯，不必一開始就上代操。</p>
            </div>
          </div>

          <div className="svc-grid">
            {SERVICES.map((s) => (
              <div className={s.rec ? 'svc rec' : 'svc'} key={s.k}>
                {s.rec ? <span className="svc-badge">最多人選</span> : null}
                <div className="label-en">{s.en}</div>
                <h3>{s.k}</h3>
                <p className="svc-d">{s.d}</p>
                <div className="svc-rows">
                  {s.rows.map((r) => (
                    <div className="svc-row" key={r.a}>
                      <span className="a">{r.a}</span>
                      <span className="b">{r.b}</span>
                    </div>
                  ))}
                </div>
                <p className="svc-note">{s.note}</p>
                <a className="svc-more" href={s.href}>
                  瞭解更多
                  <span className="arrow-r">→</span>
                </a>
              </div>
            ))}
          </div>

          <div className="cta-band">
            <div>
              <div className="label-en">Not sure yet</div>
              <h3>還不確定要哪一個？先讓我看一次你的帳號，不收費</h3>
            </div>
            <a className="btn btn-gold btn-lg" href="#audit">
              <span className="dot" />
              瞭解免費診斷
              <span className="arrow-r">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="results" className="tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                02<span className="zh">實際成效</span>
              </div>
              <h2>
                先看成績
                <br />
                <span className="gold">再聽我說方法</span>
              </h2>
              <p className="sec-lead">四個實際數字，每一個都點得進去，看當初為什麼這樣企劃、改了什麼、最後發生什麼。</p>
            </div>
            <div className="side-note">
              <div className="label-en">Cross-format</div>
              <h3>
                三種題材
                <br />
                同一套流程
              </h3>
              <p>娛樂向的 POV、日常向的 Vlog、街頭隨機的街訪，用的都是同一套企劃邏輯。能跨題材複製，方法才算成立。</p>
            </div>
          </div>

          <div className="stat-grid">
            {STATS.map((s) => (
              <a className="stat" key={s.cat} href={`/works#${s.id}`}>
                <div className="n">
                  {s.n}
                  <small>{s.unit}</small>
                </div>
                <div className="l">{s.l}</div>
                <span className="c">{s.cat}</span>
                <span className="stat-go">看這支的完整拆解 →</span>
              </a>
            ))}
          </div>

          <p className="results-note">
            還有一支垂直題材的影片，發布時帳號只有 900 粉，單支帶進 <b>338 位新粉絲</b>
            。播放數會騙人，漲粉不會。完整拆解放在作品集。
          </p>

          <div className="cta-band">
            <div>
              <div className="label-en">Selected works</div>
              <h3>12 支作品，每支都附數據與當初的企劃邏輯</h3>
            </div>
            <Link className="btn btn-gold btn-lg" to="/works">
              <span className="dot" />
              看作品集
              <span className="arrow-r">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="diagnose">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                03<span className="zh">問題診斷</span>
              </div>
              <h2>
                拍了一整年
                <br />
                <span className="gold">為什麼還是沒有人上門？</span>
              </h2>
              <p className="sec-lead">先講我最常看到的三種狀況，你可以對照看看是哪一種。</p>
            </div>
            <div className="side-note">
              <div className="label-en">The real problem</div>
              <h3>
                問題通常不在
                <br />
                影片拍得夠不夠多
              </h3>
              <p>播放數只是過程。該問的是看完的人有沒有變成想找你的人，這件事在企劃階段就決定了。</p>
            </div>
          </div>

          <div className="pain-grid">
            {PAINS.map((p, i) => (
              <div className="pain" key={p.t}>
                <div className="pain-no">{String(i + 1).padStart(2, '0')}</div>
                <h3>{p.t}</h3>
                <p>{p.b}</p>
              </div>
            ))}
          </div>

          <div className="trust">
            <p className="big">開拍前先回答兩個問題：這支要給誰看？看完希望他做什麼？</p>
            <p>
              這是我每次合作的第一步。方向定下來，成效才有機會重來一次還在；沒有方向的話，爆一支是運氣，爆不了才是常態。作品集裡每一支我都寫了當初的判斷跟最後的數字，合不合理你可以自己看。
            </p>
          </div>
        </div>
      </section>

      <section id="audit" className="tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                04<span className="zh">免費帳號診斷</span>
              </div>
              <h2>
                先別急著談合作
                <br />
                <span className="gold">讓我先看看你的帳號</span>
              </h2>
              <p className="sec-lead">
                把你的 IG 或 TikTok 傳給我，我會從五個方向告訴你目前最該改的是什麼。不需要先購買任何服務。
              </p>
            </div>
            <div className="side-note">
              <div className="label-en">Why free</div>
              <h3>
                我也想先確認
                <br />
                能不能幫上你
              </h3>
              <p>看過帳號才知道問題在哪，有些情況我會直接說不用找我。與其互相猜，不如先看東西。</p>
            </div>
          </div>

          <div className="audit-grid">
            {AUDIT.map((a) => (
              <div className="audit-card" key={a.k}>
                <div className="audit-no">{a.no}</div>
                <h3>{a.k}</h3>
                <p>{a.d}</p>
              </div>
            ))}
          </div>

          <div className="cta-band audit-cta">
            <div>
              <div className="label-en">No strings attached</div>
              <h3>附上帳號連結與你想達成的目標，我會依序回覆</h3>
            </div>
            <a className="btn btn-gold btn-lg" href={IG_URL} target="_blank" rel="noopener noreferrer">
              <span className="dot" />
              讓 Aeron 看看我的帳號
              <span className="arrow-r">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="edit">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                05<span className="zh">剪輯服務</span>
              </div>
              <h2>
                一支好影片
                <br />
                <span className="gold">是六個面向組成的</span>
              </h2>
              <p className="sec-lead">
                剪輯、腳本、素材、音效、音樂，少了任何一項，成品都會有地方怪怪的，但觀眾通常說不出是哪裡。點下面的圖，看我在每一項上實際做什麼。
              </p>
            </div>
            <div className="side-note">
              <div className="label-en">The editing rule</div>
              <h3>
                先確定要說什麼
                <br />
                再決定怎麼剪
              </h3>
              <p>口播需要資訊密度，Vlog 需要情緒起伏，街訪需要節奏與反差。剪法服務內容，不能反過來。</p>
            </div>
          </div>

          <div className="dims">
            <div className="dims-chart">
              <svg viewBox="0 0 320 300" role="img" aria-label="影片六個構成面向">
                <polygon points={HEX.map((h) => `${h.x},${h.y}`).join(' ')} className="hex-shape" />
                {HEX.map((h, i) => (
                  <line key={`l${i}`} x1="160" y1="150" x2={h.x} y2={h.y} className="hex-spoke" />
                ))}
                {HEX.map((h, i) => (
                  <g
                    key={DIMENSIONS[i].k}
                    className={i === dim ? 'hex-node on' : 'hex-node'}
                    onClick={() => setDim(i)}
                  >
                    <circle cx={h.x} cy={h.y} r="9" className="hex-dot" />
                    <text x={h.lx} y={h.ly} textAnchor={h.anchor} className="hex-label">
                      {DIMENSIONS[i].k}
                    </text>
                  </g>
                ))}
                <text x="160" y="146" textAnchor="middle" className="hex-core">
                  一支好影片
                </text>
                <text x="160" y="166" textAnchor="middle" className="hex-core-sub">
                  6 DIMENSIONS
                </text>
              </svg>
            </div>

            <div className="dims-panel">
              <div className="chips">
                {DIMENSIONS.map((d, i) => (
                  <button
                    key={d.k}
                    type="button"
                    className={i === dim ? 'chip on' : 'chip'}
                    onClick={() => setDim(i)}
                  >
                    {d.k}
                  </button>
                ))}
              </div>
              <div className="dim-detail">
                <div className="label-en">{DIMENSIONS[dim].en}</div>
                <h3>{DIMENSIONS[dim].k}</h3>
                <p>{DIMENSIONS[dim].d}</p>
              </div>
            </div>
          </div>

          <h3 className="block-title">單支剪輯報價</h3>

          <div className="tier-list">
            {TIERS.map((t) => (
              <div className="tier" key={t.len}>
                <div className="tier-l">
                  <div className="tier-head">
                    <span className="len">{t.len}</span>
                    <span className="sub">{t.sub}</span>
                  </div>
                  <p className="tier-rec">{t.rec}</p>
                </div>
                <div className="tier-p">
                  {t.price}
                  <small>／支</small>
                </div>
              </div>
            ))}
          </div>

          <p className="fineprint">
            以片長計價，每支都含 <b>兩次修改</b>，也含開剪前的線上會議。超過 90 秒、需要另外拍攝，或素材量特別大的案子，我會先看過素材再報價，不會臨時加錢。
          </p>
        </div>
      </section>

      <section id="manage" className="tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                06<span className="zh">短影音代操</span>
              </div>
              <h2>
                流量帶來曝光
                <br />
                <span className="gold">信任才會成交</span>
              </h2>
              <p className="sec-lead">看你手上有多少資源，選最省力的合作方式。</p>
            </div>
            <div className="side-note">
              <div className="label-en">Why it works</div>
              <h3>
                帳號真正的資產
                <br />
                從來不是播放數
              </h3>
              <p>而是有多少人看完之後願意相信你、私訊你、最後跟你買。</p>
            </div>
          </div>

          <div className="trust">
            <p className="big">沒有人看完一支影片就掏錢，他們是看了你十支之後才決定的。</p>
            <p>
              短影音獲客最後都回到信任兩個字。代操做的不只是把影片拍好剪好，而是用連續幾個月的內容，把一個陌生帳號養成值得下單的對象。所以我接代操會先看你的帳號現況再決定題材方向，不會拿到案子就開始拍。
            </p>
          </div>

          <div className="pkg-grid">
            <div className="pkg">
              <div className="pkg-top">
                <span className="pkg-tag">PLAN A</span>
              </div>
              <h3>企劃剪輯型</h3>
              <p className="desc">你自己拍，方向與成片交給我。</p>
              <p className="pkg-rec">
                <span>推薦給</span>已經有人幫你拍，或自己拍得順，但每次都卡在「這週要拍什麼」的帳號。
              </p>
              <ul>
                <li>每月選題與腳本企劃</li>
                <li>影片剪輯與後製</li>
                <li>每支含兩次修改</li>
                <li>每月 4 支起</li>
              </ul>
              <div className="pkg-price">
                <span className="pl">單支</span>
                <span className="pv">
                  NT$6,000<small>起</small>
                </span>
              </div>
            </div>

            <div className="pkg featured">
              <div className="pkg-top">
                <span className="pkg-tag">PLAN B</span>
                <span className="pkg-badge">最多人選</span>
              </div>
              <h3>拍攝一條龍</h3>
              <p className="desc">你只要出現，其他我處理。</p>
              <p className="pkg-rec">
                <span>推薦給</span>沒時間也沒設備，只想出現在鏡頭前就好的老闆或創作者。第一次做短影音的人，我最常建議從這裡開始。
              </p>
              <ul>
                <li>選題企劃與腳本分鏡</li>
                <li>實地拍攝（含器材）</li>
                <li>剪輯後製與字幕</li>
                <li>每支含兩次修改</li>
                <li>每月 4 支起</li>
              </ul>
              <div className="pkg-price">
                <span className="pl">單支</span>
                <span className="pv">
                  NT$8,000<small>起</small>
                </span>
              </div>
            </div>

            <div className="pkg">
              <div className="pkg-top">
                <span className="pkg-tag">PLAN C</span>
              </div>
              <h3>全案代操</h3>
              <p className="desc">整個帳號交給我長期經營。</p>
              <p className="pkg-rec">
                <span>推薦給</span>打算把短影音當成主要獲客管道、需要長期累積的品牌或個人 IP。
              </p>
              <ul>
                <li>帳號定位與內容策略</li>
                <li>月度選題排程規劃</li>
                <li>拍攝、剪輯全包</li>
                <li>發布節奏與成效回顧</li>
                <li>每月 8 支起，長期配合</li>
              </ul>
              <div className="pkg-price">
                <span className="pl">月費制</span>
                <span className="pv">洽詢報價</span>
              </div>
            </div>
          </div>

          <p className="fineprint">
            金額依產業、拍攝難度與素材量調整，長期配合有另外的價格。每月能接的帳號數量有限，會先確認檔期再談細節。
          </p>
        </div>
      </section>

      <section id="carousel">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                07<span className="zh">加購項目｜輪播貼文獲客</span>
              </div>
              <h2>
                不適合用影片講的事
                <br />
                <span className="gold">交給輪播貼文</span>
              </h2>
              <p className="sec-lead">
                短篇觀點、步驟教學、案例拆解，拍成影片反而拖；寫成一組圖文，一次講得完整。替帳號補上讓人願意按下追蹤的那個理由。
              </p>
            </div>
            <div className="side-note">
              <div className="label-en">Why carousels</div>
              <h3>
                影片負責被看見
                <br />
                貼文負責被記住
              </h3>
              <p>短影音帶來觸及，輪播貼文累積收藏與分享。兩種內容在演算法裡扮演的角色不一樣，搭起來才留得住新進來的人。</p>
            </div>
          </div>

          <div className="addon-pts">
            {ADDON_PTS.map((p, i) => (
              <div className="addon-pt" key={p.t}>
                <div className="apt-no">{String(i + 1).padStart(2, '0')}</div>
                <h3>{p.t}</h3>
                <p>{p.b}</p>
              </div>
            ))}
          </div>

          <h3 className="block-title">輪播貼文報價</h3>

          <div className="addon-price">
            {ADDON_PRICE.map((p) => (
              <div className="apr" key={p.k}>
                <span className="apr-k">{p.k}</span>
                <div className="apr-v">
                  {p.v}
                  <small>{p.unit}</small>
                </div>
                <p>{p.d}</p>
              </div>
            ))}
          </div>

          <p className="fineprint">
            需要配合既有品牌色、字體或版型規範時另估。圖片素材可以由你提供，也可以由我依內容配置。單篇與月配套都含 <b>兩次修改</b>。
          </p>

          <h3 className="block-title">實際成效</h3>
          <p className="sec-lead wide">
            下面是幾篇實際發布的輪播貼文與它們的數據。內容的排法與架構不對外公開，數字可以先看。
          </p>

          <CarouselShowcase />

          <div className="cta-band">
            <div>
              <div className="label-en">Add-on</div>
              <h3>輪播貼文可以單買，也可以加在任何代操方案上</h3>
            </div>
            <a className="btn btn-gold btn-lg" href={IG_URL} target="_blank" rel="noopener noreferrer">
              <span className="dot" />
              問輪播貼文怎麼搭
              <span className="arrow-r">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="flow" className="tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">
                08<span className="zh">作業流程</span>
              </div>
              <h2>
                合作之後
                <br />
                <span className="gold">實際會怎麼進行</span>
              </h2>
              <p className="sec-lead">每個階段什麼時候該給什麼，先講清楚。</p>
            </div>
            <div className="side-note">
              <div className="label-en">No surprises</div>
              <h3>
                合作出問題
                <br />
                多半不是能力問題
              </h3>
              <p>而是雙方對進度與交付內容沒有共識。流程寫在前面，就不會做到一半才發現期待不一樣。</p>
            </div>
          </div>

          <div className="chips track-chips">
            <button
              type="button"
              className={track === 'edit' ? 'chip on' : 'chip'}
              onClick={() => setTrack('edit')}
            >
              單支剪輯流程
            </button>
            <button
              type="button"
              className={track === 'manage' ? 'chip on' : 'chip'}
              onClick={() => setTrack('manage')}
            >
              帳號代操流程
            </button>
          </div>

          <div className="steps">
            {flow.map((s) => (
              <div className="step" key={s.no}>
                <div className="step-no">{s.no}</div>
                <div>
                  <div className="en">{s.en}</div>
                  <h4>{s.t}</h4>
                  <p>{s.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="eyebrow">
            09<span className="zh">聯絡方式</span>
          </div>
          <h2 className="sec-title">
            從一次免費診斷
            <br />
            <span className="gold">開始就好</span>
          </h2>
          <p className="sec-lead">
            告訴我你的帳號、手上有什麼素材，或想達成什麼目標。流程很簡單：你說明需求，我回診斷與可行方向，談定之後再約線上會議開工。
          </p>

          <div className="faq">
            {FAQ.map((f, i) => (
              <div className={faq === i ? 'fq open' : 'fq'} key={f.q}>
                <button type="button" onClick={() => setFaq(faq === i ? null : i)}>
                  <span>{f.q}</span>
                  <i aria-hidden="true">{faq === i ? '−' : '+'}</i>
                </button>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <div className="contact-grid">
            <a className="ct" href={MAIL_URL}>
              <span className="k">Email</span>
              <span className="v">f2235k20@gmail.com</span>
            </a>
            <a className="ct" href={IG_URL} target="_blank" rel="noopener noreferrer">
              <span className="k">Instagram</span>
              <span className="v">@_aero.n</span>
            </a>
          </div>

          <p className="fineprint" style={{ textAlign: 'center' }}>
            通常一個工作天內回覆。第一次接觸不用先決定合作，可以先讓我看看帳號。
          </p>

          <div className="closing">
            <a className="btn btn-gold btn-lg" href={IG_URL} target="_blank" rel="noopener noreferrer">
              <span className="dot" />
              讓 Aeron 看看我的帳號
              <span className="arrow-r">→</span>
            </a>
            <Link className="btn btn-ghost" to="/works">
              <span className="dot" />
              先看作品集
            </Link>
          </div>
        </div>
      </section>

      <footer>Aeron — Planning &amp; Editing Portfolio / 2026</footer>

      <div className={stuck ? 'sticky-cta on' : 'sticky-cta'}>
        <div className="sc-txt">
          <b>免費帳號診斷</b>
          <span>不收費，也不用先決定合作</span>
        </div>
        <a className="btn btn-gold" href={IG_URL} target="_blank" rel="noopener noreferrer">
          讓 Aeron 看看我的帳號
          <span className="arrow-r">→</span>
        </a>
      </div>
    </div>
  )
}

