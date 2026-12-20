export type CarouselMetric = { k: string; v: string; strong?: boolean }

export type CarouselPost = {
  id: string
  /** 內容類型標籤 */
  category: string
  /** 貼文主題 */
  title: string
  /** 六張圖的網址，依貼文順序排列。slides[0] 就是封面。 */
  slides: string[]
  /** 互動數據。真實數字補上後把 pending 拿掉 */
  metrics: CarouselMetric[]
  /** true = 還沒有實際數據，顯示為「數據待補」 */
  pending?: boolean
}

/** 媒體庫圖片網址（經 CDN 轉成 webp 並限制寬度，載入比較快） */
const IMG = (id: string) =>
  `https://assets.macaly-user-data.dev/cdn-cgi/image/format=webp,width=1200,height=1200,fit=scale-down,quality=82,anim=false/lmmj27ankob6c1vnsmyh45yn/fmrkd9wouneeqnq15asemo8l/${id}.PNG`

const pending = (): CarouselMetric[] => [
  { k: '觸及人數', v: '—', strong: true },
  { k: '收藏數', v: '—' },
  { k: '分享數', v: '—' },
  { k: '互動率', v: '—' },
]

/**
 * 每篇 6 張，slides 的順序就是貼文的順序。
 * 補數據時把 metrics 的 v 換成真實數字，並拿掉 pending。
 */
export const CAROUSEL_POSTS: CarouselPost[] = [
  {
    id: 'cp-choice',
    category: '情感共鳴',
    title: '其實做錯、選錯也沒關係',
    slides: [
      IMG('_qxAKSX04tIVNW129Fcan'),
      IMG('hQnl2LXjnVxb3CR_V1ewD'),
      IMG('F-eKjU89-IQXWT5j4j8dX'),
      IMG('aZ5-aEHWY3N1lz8zixtAM'),
      IMG('a2sNaTYcJXEQhUaqLXPOB'),
      IMG('VDPCZSSvwKeWBeCm8bcnd'),
    ],
    metrics: pending(),
    pending: true,
  },
  {
    id: 'cp-growup',
    category: '情感共鳴',
    title: '小時候總想著快點長大',
    slides: [
      IMG('FApqqXRpb1KDZILnDZ5WV'),
      IMG('zuDUBOIuwt6CAXuKfdhFH'),
      IMG('Hzo02rfES3j4nEmrU2pgt'),
      IMG('jHFdJZGA-eh4x0PNzAtVg'),
      IMG('6_QmeNmuYfowD7bP2bp1J'),
      IMG('p4ZnpstqsZ_3u5E25I1cr'),
    ],
    metrics: pending(),
    pending: true,
  },
  {
    id: 'cp-standard',
    category: '情感共鳴',
    title: '長大後，身上多了好多評判的標準',
    slides: [
      IMG('Qv4odaYs_OyaIkWPTbYtn'),
      IMG('_s1G2JXRZg4yQL0PrCFVm'),
      IMG('m3p0U223jLF9xddc5mvF-'),
      IMG('MPUJxekFUSaG7gviUFCL2'),
      IMG('N75LzMwJ1W2SWkLvm6YkD'),
      IMG('uFf9nv_E6Wm4KS4SpSqFr'),
    ],
    metrics: pending(),
    pending: true,
  },
  {
    id: 'cp-track',
    category: '情感共鳴',
    title: '人生不是火車，沒有既定的軌道',
    slides: [
      IMG('K7FO85mCCt4ArYrBo-mAh'),
      IMG('pTeQnldglg222FkBJ3G0v'),
      IMG('_Z9eEEqGghlMGf13pJ4Pv'),
      IMG('qB0OZTZJeBEMLaTLpkh3K'),
      IMG('UEb_HRgFV_oLvWJl821mx'),
      IMG('yfLaKJKyeKWU--b3gkXrY'),
    ],
    metrics: pending(),
    pending: true,
  },
  {
    id: 'cp-blame',
    category: '情感共鳴',
    title: '我們總是會忍不住責怪，當時沒做好的自己',
    slides: [
      IMG('3xwakOukgFrJ_1B5qJCMq'),
      IMG('IYW4dZDbLsjeEv9Kb0Imp'),
      IMG('T5cvdKZjxx_y6NMhiD3Y_'),
      IMG('BfWuTA9CMDUxrmbz05aSw'),
      IMG('ZrwuhWxzBVtWtbuSjW1ai'),
      IMG('_F2zp-6B-HrvSPAF8z-e0'),
    ],
    metrics: pending(),
    pending: true,
  },
]

