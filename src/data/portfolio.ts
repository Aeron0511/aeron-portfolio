import type { CSSProperties } from 'react'
import THUMB_SIZE from './thumbs.json'
import PTHUMB_SIZE from './pthumbs.json'
import reelsUrl from '@/assets/reels.jpg'
import postsUrl from '@/assets/posts.jpg'
// 資料來源：Instagram 官方 insights（@_aero.n，2026-12-20 讀取，lifetime 累計）與公開頁面數據（客戶帳號，2026-12-20 讀取）
export type M = { k: string; v: string; strong?: boolean }
export type Video = { id: string; code: string; rank: number | null; date: string; title: string; views: number; likes: number; comments: number; shares: number; reposts: number; follows: number | null; category: string; roles: string; account: string; own: boolean; hook: string; structure: string[]; edit: string; why: string; repostOf: string | null; metrics: M[]; likeRate: number; shareRate: number }
export type Carousel = { id: string; code: string; rank: number; date: string; format: string; title: string; views: number; likes: number; comments: number; shares: number; reposts: number; follows: number; intro: string; why: string; metrics: M[]; shareRate: number }
export const VIDEOS: Video[] = [
 {
  "id": "DeZ4JgHTg68",
  "code": "DeZ4JgHTg68",
  "rank": 1,
  "date": "2026-10-13",
  "title": "Ep.02｜身邊一定有一個，能幫你重拾生活熱情的摯友",
  "views": 694300,
  "likes": 72299,
  "comments": 286,
  "shares": 14489,
  "reposts": 5420,
  "follows": 172,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "開場不講道理，先讓觀眾**認出一個人**。「身邊一定有一個」這種句型，第一秒就讓人開始在腦中找人。",
  "structure": [
   "系列內容",
   "摯友命題",
   "中英雙語字幕"
  ],
  "edit": "中英雙語字幕是這個系列的統一語言：英文襯線斜體排在中文下方，情緒比純中文字卡更重。配樂用鋼琴與弦樂鋪底，情緒不靠剪輯硬推。",
  "why": "分享率 2.1%（每 100 個人看就有 2.1 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 10.4%，留下來的人幾乎都被打中；單支帶進 **172 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "69.4 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7.2 萬"
   },
   {
    "k": "分享",
    "v": "1.4 萬"
   },
   {
    "k": "轉發",
    "v": "5,420"
   },
   {
    "k": "帶來追蹤",
    "v": "+172"
   }
  ],
  "likeRate": 10.4,
  "shareRate": 2.09
 },
 {
  "id": "De9DHleTyl_",
  "code": "De9DHleTyl_",
  "rank": 2,
  "date": "2026-10-26",
  "title": "Ep.05｜如果人生總是後知後覺，請在還擁有的時候好好珍惜",
  "views": 676051,
  "likes": 71810,
  "comments": 87,
  "shares": 10808,
  "reposts": 10412,
  "follows": 662,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "用一句**每個人都有過的遺憾**開場，「後知後覺」讓觀眾自己對號入座。",
  "structure": [
   "系列內容",
   "失去與珍惜",
   "中英雙語字幕"
  ],
  "edit": "畫面以空景、慢推鏡為主，留白比資訊多，讓觀眾有時間把自己的故事填進去；字幕一句一屏，停在情緒頂點。",
  "why": "分享率 1.6%，屬於會被轉傳的內容；按讚率 10.6%，留下來的人幾乎都被打中；單支帶進 **662 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "67.6 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7.2 萬"
   },
   {
    "k": "分享",
    "v": "1.1 萬"
   },
   {
    "k": "轉發",
    "v": "1 萬"
   },
   {
    "k": "帶來追蹤",
    "v": "+662"
   }
  ],
  "likeRate": 10.6,
  "shareRate": 1.6
 },
 {
  "id": "DffMH80PwYn",
  "code": "DffMH80PwYn",
  "rank": 3,
  "date": "2026-11-09",
  "title": "Ep.05｜後知後覺（二次發布版）",
  "views": 575913,
  "likes": 69982,
  "comments": 81,
  "shares": 14138,
  "reposts": 8361,
  "follows": 392,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "同一支內容隔兩週重新發布，開頭與敘事不變，驗證題目本身的流量是否穩定。",
  "structure": [
   "二次發布",
   "題目驗證"
  ],
  "edit": "內容與原版相同，只調整發布時段與說明文字。",
  "why": "分享率 2.5%（每 100 個人看就有 2.5 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 12.2%，留下來的人幾乎都被打中；單支帶進 **392 位新追蹤**。",
  "repostOf": "De9DHleTyl_",
  "metrics": [
   {
    "k": "觀看",
    "v": "57.6 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7 萬"
   },
   {
    "k": "分享",
    "v": "1.4 萬"
   },
   {
    "k": "轉發",
    "v": "8,361"
   },
   {
    "k": "帶來追蹤",
    "v": "+392"
   }
  ],
  "likeRate": 12.2,
  "shareRate": 2.45
 },
 {
  "id": "Dee4a3eP5E4",
  "code": "Dee4a3eP5E4",
  "rank": 4,
  "date": "2026-10-15",
  "title": "Ep.03｜我的朋友們，即使很久沒見了，當你需要我的時候，我隨時都在",
  "views": 568026,
  "likes": 61344,
  "comments": 79,
  "shares": 15036,
  "reposts": 7042,
  "follows": 374,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "「很久沒見」四個字一出來，觀眾自動開始**跟自己的朋友對照**，不用解釋。",
  "structure": [
   "系列內容",
   "時間對比",
   "中英雙語字幕"
  ],
  "edit": "黃昏、空景、慢推鏡，鋼琴單音之間的空隙跟畫面節奏對齊，不搶戲。",
  "why": "分享率 2.6%（每 100 個人看就有 2.6 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 10.8%，留下來的人幾乎都被打中；單支帶進 **374 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "56.8 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6.1 萬"
   },
   {
    "k": "分享",
    "v": "1.5 萬"
   },
   {
    "k": "轉發",
    "v": "7,042"
   },
   {
    "k": "帶來追蹤",
    "v": "+374"
   }
  ],
  "likeRate": 10.8,
  "shareRate": 2.65
 },
 {
  "id": "DVn0w4lEy7M",
  "code": "DVn0w4lEy7M",
  "rank": 5,
  "date": "2026-03-08",
  "title": "上完兩堂課直接殺去宜蘭是什麼體驗",
  "views": 504051,
  "likes": 12083,
  "comments": 39,
  "shares": 1646,
  "reposts": 122,
  "follows": 401,
  "category": "Vlog",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "標題用「**是什麼體驗**」句型開場，觀眾帶著好奇點進來，第一秒就看到出發的畫面。",
  "structure": [
   "好奇驅動",
   "日常跟拍",
   "大學生 Vlog"
  ],
  "edit": "把一天切成幾個有起伏的段落，每段留一個小懸念帶到下一段；選曲節奏跟車程、景點切換對拍。",
  "why": "單支帶進 **401 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "50.4 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.2 萬"
   },
   {
    "k": "分享",
    "v": "1,646"
   },
   {
    "k": "轉發",
    "v": "122"
   },
   {
    "k": "帶來追蹤",
    "v": "+401"
   }
  ],
  "likeRate": 2.4,
  "shareRate": 0.33
 },
 {
  "id": "DerDv07TDEP",
  "code": "DerDv07TDEP",
  "rank": 6,
  "date": "2026-10-19",
  "title": "Ep.04｜等我 80 歲的時候再去 20 歲想去的地方，毫無意義",
  "views": 165857,
  "likes": 19026,
  "comments": 18,
  "shares": 3770,
  "reposts": 2088,
  "follows": 220,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "一句**帶立場的話**開場，直接挑戰「以後再去」的習慣，讓人想看完理由。",
  "structure": [
   "系列內容",
   "觀點輸出",
   "中英雙語字幕"
  ],
  "edit": "旅行素材搭配雙語字幕，畫面明亮、節奏比系列其他集稍快，配合「現在就去」的訊息。",
  "why": "分享率 2.3%（每 100 個人看就有 2.3 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 11.5%，留下來的人幾乎都被打中；單支帶進 **220 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "16.6 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.9 萬"
   },
   {
    "k": "分享",
    "v": "3,770"
   },
   {
    "k": "轉發",
    "v": "2,088"
   },
   {
    "k": "帶來追蹤",
    "v": "+220"
   }
  ],
  "likeRate": 11.5,
  "shareRate": 2.27
 },
 {
  "id": "DgXpWNbTyxm",
  "code": "DgXpWNbTyxm",
  "rank": 7,
  "date": "2026-11-30",
  "title": "Ep.10｜我們好像從來不覺得自己身處在「幸福」中",
  "views": 117953,
  "likes": 13327,
  "comments": 15,
  "shares": 1777,
  "reposts": 1722,
  "follows": 186,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "用「**我們好像從來不覺得**」開場，先點出一個盲點，再慢慢給答案。",
  "structure": [
   "系列內容",
   "日常即幸福",
   "中英雙語字幕"
  ],
  "edit": "日常生活片段串接，畫面越到後段越生活化，讓「幸福就在這裡」自己浮現。說明文字加上「傳給需要看的人」的行動指令。",
  "why": "分享率 1.5%，屬於會被轉傳的內容；按讚率 11.3%，留下來的人幾乎都被打中；單支帶進 **186 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "11.8 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.3 萬"
   },
   {
    "k": "分享",
    "v": "1,777"
   },
   {
    "k": "轉發",
    "v": "1,722"
   },
   {
    "k": "帶來追蹤",
    "v": "+186"
   }
  ],
  "likeRate": 11.3,
  "shareRate": 1.51
 },
 {
  "id": "DXa8_hVE7k8",
  "code": "DXa8_hVE7k8",
  "rank": 8,
  "date": "2026-04-22",
  "title": "今天是偷襲富二代的一天，日子老愜意了",
  "views": 112544,
  "likes": 3595,
  "comments": 13,
  "shares": 1147,
  "reposts": 36,
  "follows": 8,
  "category": "Vlog",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "標題先給出**觀眾想看的世界**，內容再用跟拍節奏兌現它。",
  "structure": [
   "好奇驅動",
   "日常跟拍",
   "Vlog"
  ],
  "edit": "跟拍最容易流水帳，用段落切分和節奏變化撐住整支。",
  "why": "分享率 1.0%，屬於會被轉傳的內容。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "11.3 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "3,595"
   },
   {
    "k": "分享",
    "v": "1,147"
   },
   {
    "k": "轉發",
    "v": "36"
   },
   {
    "k": "帶來追蹤",
    "v": "+8"
   }
  ],
  "likeRate": 3.2,
  "shareRate": 1.02
 },
 {
  "id": "DdgsZ0NzpWv",
  "code": "DdgsZ0NzpWv",
  "rank": 9,
  "date": "2026-09-20",
  "title": "Ep.01｜這或許是人最矛盾的地方",
  "views": 110409,
  "likes": 12898,
  "comments": 2,
  "shares": 1905,
  "reposts": 1562,
  "follows": 192,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "一句**所有人都想過、但沒說出口**的話開場，系列第一集就把調性定下來。",
  "structure": [
   "系列開篇",
   "情緒共鳴",
   "中英雙語字幕"
  ],
  "edit": "治癒型節奏要慢但不能空：畫面停留和音樂鋪陳是給觀眾消化的時間。",
  "why": "分享率 1.7%，屬於會被轉傳的內容；按讚率 11.7%，留下來的人幾乎都被打中；單支帶進 **192 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "11 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.3 萬"
   },
   {
    "k": "分享",
    "v": "1,905"
   },
   {
    "k": "轉發",
    "v": "1,562"
   },
   {
    "k": "帶來追蹤",
    "v": "+192"
   }
  ],
  "likeRate": 11.7,
  "shareRate": 1.73
 },
 {
  "id": "De_yFYSTU-J",
  "code": "De_yFYSTU-J",
  "rank": 10,
  "date": "2026-10-27",
  "title": "Ep.02｜摯友（二次發布版）",
  "views": 85241,
  "likes": 7950,
  "comments": 18,
  "shares": 1976,
  "reposts": 688,
  "follows": 120,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "原版爆了之後隔兩週重發，測試同題目在新粉絲群裡的表現。",
  "structure": [
   "二次發布",
   "題目驗證"
  ],
  "edit": "內容與原版相同。",
  "why": "分享率 2.3%（每 100 個人看就有 2.3 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 9.3%，留下來的人幾乎都被打中；單支帶進 **120 位新追蹤**。",
  "repostOf": "DeZ4JgHTg68",
  "metrics": [
   {
    "k": "觀看",
    "v": "8.5 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7,950"
   },
   {
    "k": "分享",
    "v": "1,976"
   },
   {
    "k": "轉發",
    "v": "688"
   },
   {
    "k": "帶來追蹤",
    "v": "+120"
   }
  ],
  "likeRate": 9.3,
  "shareRate": 2.32
 },
 {
  "id": "Df9eGD5P6TE",
  "code": "Df9eGD5P6TE",
  "rank": 11,
  "date": "2026-11-20",
  "title": "Ep.09｜後來我才明白，不是每件事情都有答案",
  "views": 75982,
  "likes": 7984,
  "comments": 8,
  "shares": 933,
  "reposts": 1208,
  "follows": 142,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "用「**後來我才明白**」開場，站在走過來的人的位置說話，不說教。",
  "structure": [
   "系列內容",
   "釋懷",
   "中英雙語字幕"
  ],
  "edit": "節奏比前幾集更慢，字幕停留時間拉長，配合「沒有答案也沒關係」的情緒。",
  "why": "分享率 1.2%，屬於會被轉傳的內容；按讚率 10.5%，留下來的人幾乎都被打中；單支帶進 **142 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "7.6 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7,984"
   },
   {
    "k": "分享",
    "v": "933"
   },
   {
    "k": "轉發",
    "v": "1,208"
   },
   {
    "k": "帶來追蹤",
    "v": "+142"
   }
  ],
  "likeRate": 10.5,
  "shareRate": 1.23
 },
 {
  "id": "DPk4u4mk7N5",
  "code": "DPk4u4mk7N5",
  "rank": 12,
  "date": "2025-10-09",
  "title": "18 歲大學生都能考過兩次，你沒理由學不會",
  "views": 70290,
  "likes": 1367,
  "comments": 58,
  "shares": 442,
  "reposts": 17,
  "follows": 342,
  "category": "知識口播",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "「18 歲大學生」是**身份反差**，年齡跟成果的落差讓人想聽接下來要說什麼。",
  "structure": [
   "垂直選題",
   "身份反差",
   "口播"
  ],
  "edit": "垂直題材的字幕和斷句更緊，觀眾帶著目的在看，多餘的一句都會被滑掉。",
  "why": "單支帶進 **342 位新追蹤**。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "7 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1,367"
   },
   {
    "k": "分享",
    "v": "442"
   },
   {
    "k": "轉發",
    "v": "17"
   },
   {
    "k": "帶來追蹤",
    "v": "+342"
   }
  ],
  "likeRate": 1.9,
  "shareRate": 0.63
 },
 {
  "id": "Dd1WxevT9BC",
  "code": "Dd1WxevT9BC",
  "rank": 13,
  "date": "2026-09-28",
  "title": "小時候總不理解這些聚會的意義，但自從那時起，我突然明白了",
  "views": 67343,
  "likes": 5452,
  "comments": 15,
  "shares": 742,
  "reposts": 300,
  "follows": 66,
  "category": "生活敘事",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "用一句**小時候的不理解**開場，先承認自己也曾覺得沒意義，觀眾才不會覺得在說教。",
  "structure": [
   "生活取材",
   "從否定到理解",
   "情感敘事"
  ],
  "edit": "素材是現場隨手拍的生活畫面，重點在挑不在修：留下有人味的那幾顆，字卡卡在情緒頂點出現。",
  "why": "分享率 1.1%，屬於會被轉傳的內容；按讚率 8.1%，留下來的人幾乎都被打中。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "6.7 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "5,452"
   },
   {
    "k": "分享",
    "v": "742"
   },
   {
    "k": "轉發",
    "v": "300"
   },
   {
    "k": "帶來追蹤",
    "v": "+66"
   }
  ],
  "likeRate": 8.1,
  "shareRate": 1.1
 },
 {
  "id": "De39K7dz_aA",
  "code": "De39K7dz_aA",
  "rank": 14,
  "date": "2026-10-24",
  "title": "Ep.03｜很久沒見的朋友（二次發布版）",
  "views": 63368,
  "likes": 6385,
  "comments": 3,
  "shares": 1213,
  "reposts": 716,
  "follows": 57,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "原版內容重新發布。",
  "structure": [
   "二次發布"
  ],
  "edit": "內容與原版相同。",
  "why": "分享率 1.9%，屬於會被轉傳的內容；按讚率 10.1%，留下來的人幾乎都被打中。",
  "repostOf": "Dee4a3eP5E4",
  "metrics": [
   {
    "k": "觀看",
    "v": "6.3 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6,385"
   },
   {
    "k": "分享",
    "v": "1,213"
   },
   {
    "k": "轉發",
    "v": "716"
   },
   {
    "k": "帶來追蹤",
    "v": "+57"
   }
  ],
  "likeRate": 10.1,
  "shareRate": 1.91
 },
 {
  "id": "DfHeYLFTTxQ",
  "code": "DfHeYLFTTxQ",
  "rank": 15,
  "date": "2026-10-30",
  "title": "Ep.04｜20 歲想去的地方（二次發布版）",
  "views": 57500,
  "likes": 6240,
  "comments": 9,
  "shares": 1361,
  "reposts": 750,
  "follows": 121,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "原版內容重新發布。",
  "structure": [
   "二次發布"
  ],
  "edit": "內容與原版相同。",
  "why": "分享率 2.4%（每 100 個人看就有 2.4 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 10.9%，留下來的人幾乎都被打中；單支帶進 **121 位新追蹤**。",
  "repostOf": "DerDv07TDEP",
  "metrics": [
   {
    "k": "觀看",
    "v": "5.8 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6,240"
   },
   {
    "k": "分享",
    "v": "1,361"
   },
   {
    "k": "轉發",
    "v": "750"
   },
   {
    "k": "帶來追蹤",
    "v": "+121"
   }
  ],
  "likeRate": 10.9,
  "shareRate": 2.37
 },
 {
  "id": "Dg49LvpTykl",
  "code": "Dg49LvpTykl",
  "rank": 16,
  "date": "2026-12-13",
  "title": "Ep.12｜其實我們都已經成為小時候理想中的大人了",
  "views": 49139,
  "likes": 4298,
  "comments": 6,
  "shares": 566,
  "reposts": 430,
  "follows": 51,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "接續同題圖文貼文的爆款（87 萬瀏覽），把**已驗證的題目**做成影片版。",
  "structure": [
   "系列內容",
   "題目延伸",
   "中英雙語字幕"
  ],
  "edit": "圖文先跑、影片接力：同一句話用兩種格式各吃一次流量。",
  "why": "分享率 1.2%，屬於會被轉傳的內容；按讚率 8.7%，留下來的人幾乎都被打中。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "4.9 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "4,298"
   },
   {
    "k": "分享",
    "v": "566"
   },
   {
    "k": "轉發",
    "v": "430"
   },
   {
    "k": "帶來追蹤",
    "v": "+51"
   }
  ],
  "likeRate": 8.7,
  "shareRate": 1.15
 },
 {
  "id": "DZHfhcuTajc",
  "code": "DZHfhcuTajc",
  "rank": 17,
  "date": "2026-06-03",
  "title": "坐勞斯萊斯去魚市場是什麼體驗？大學生爆肝日常",
  "views": 47271,
  "likes": 1535,
  "comments": 29,
  "shares": 637,
  "reposts": 20,
  "follows": 21,
  "category": "Vlog",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "**豪車 × 魚市場**的反差組合，標題本身就是鉤子。",
  "structure": [
   "反差標題",
   "日常跟拍",
   "Vlog"
  ],
  "edit": "用跳切壓縮通勤與等待，把篇幅留給反差最大的畫面。",
  "why": "分享率 1.3%，屬於會被轉傳的內容。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "4.7 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1,535"
   },
   {
    "k": "分享",
    "v": "637"
   },
   {
    "k": "轉發",
    "v": "20"
   },
   {
    "k": "帶來追蹤",
    "v": "+21"
   }
  ],
  "likeRate": 3.2,
  "shareRate": 1.35
 },
 {
  "id": "DPLlw0nAe7t",
  "code": "DPLlw0nAe7t",
  "rank": 18,
  "date": "2025-09-29",
  "title": "18 歲大學生＆交易員休假的一天",
  "views": 43268,
  "likes": 473,
  "comments": 1,
  "shares": 121,
  "reposts": 7,
  "follows": 85,
  "category": "Vlog",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "一次圈住兩種人：**大學生**和**對交易有興趣的人**。",
  "structure": [
   "雙客群標題",
   "日常敘事",
   "Vlog"
  ],
  "edit": "選曲與畫面節奏對準目標受眾的收看習慣，該慢的地方留情緒、該快的地方壓資訊。",
  "why": "按讚率 1.1%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "4.3 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "473"
   },
   {
    "k": "分享",
    "v": "121"
   },
   {
    "k": "轉發",
    "v": "7"
   },
   {
    "k": "帶來追蹤",
    "v": "+85"
   }
  ],
  "likeRate": 1.1,
  "shareRate": 0.28
 },
 {
  "id": "DbShPkkTXXN",
  "code": "DbShPkkTXXN",
  "rank": 19,
  "date": "2026-07-27",
  "title": "那時候我以為混進去就等於人脈，但我錯了",
  "views": 38945,
  "likes": 2475,
  "comments": 144,
  "shares": 282,
  "reposts": 97,
  "follows": 32,
  "category": "知識口播",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "用「**我以為…但我錯了**」開場，自曝錯誤比給建議更容易讓人停下來。",
  "structure": [
   "自我揭露",
   "觀點輸出",
   "留言關鍵字"
  ],
  "edit": "結尾用「留言『社交』拿文章」導流，把觀看轉成可追蹤的互動。",
  "why": "按讚率 6.4%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "3.9 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "2,475"
   },
   {
    "k": "分享",
    "v": "282"
   },
   {
    "k": "轉發",
    "v": "97"
   },
   {
    "k": "帶來追蹤",
    "v": "+32"
   }
  ],
  "likeRate": 6.4,
  "shareRate": 0.72
 },
 {
  "id": "DftPppbhus_",
  "code": "DftPppbhus_",
  "rank": 20,
  "date": "2026-11-14",
  "title": "Ep.08｜事物往往一體兩面，從不同的視角看會有截然不同的樣子",
  "views": 37127,
  "likes": 3281,
  "comments": 2,
  "shares": 379,
  "reposts": 402,
  "follows": 42,
  "category": "情感系列",
  "roles": "企劃・拍攝・剪輯",
  "account": "_aero.n",
  "own": true,
  "hook": "用**換個角度看**的命題開場，給低潮的人一個新的解讀。",
  "structure": [
   "系列內容",
   "視角轉換",
   "中英雙語字幕"
  ],
  "edit": "同一個畫面用兩種構圖呈現，呼應「一體兩面」的主題。",
  "why": "分享率 1.0%，屬於會被轉傳的內容；按讚率 8.8%，留下來的人幾乎都被打中。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "3.7 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "3,281"
   },
   {
    "k": "分享",
    "v": "379"
   },
   {
    "k": "轉發",
    "v": "402"
   },
   {
    "k": "帶來追蹤",
    "v": "+42"
   }
  ],
  "likeRate": 8.8,
  "shareRate": 1.02
 },
 {
  "id": "DbIQ8-wI0QN",
  "code": "DbIQ8-wI0QN",
  "rank": null,
  "date": "2026-06",
  "title": "POV：你那個沒見過世面的朋友",
  "views": 1262000,
  "likes": 63000,
  "comments": 177,
  "shares": 9475,
  "reposts": 740,
  "follows": null,
  "category": "POV 劇情",
  "roles": "企劃・拍攝・剪輯",
  "account": "liuyi.__",
  "own": false,
  "hook": "開場丟出一個**所有人身邊都有的角色**，觀眾第一秒就自己對號入座。",
  "structure": [
   "共鳴情境",
   "角色反差",
   "POV"
  ],
  "edit": "POV 靠反差撐節奏：落差最大的那一拍壓在觀眾預期的前半秒落下，慢了效果就散掉；字卡用短句標出動作（按下去 ×2）。",
  "why": "按讚率 5.0%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "126.2 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6.3 萬"
   },
   {
    "k": "分享",
    "v": "9,475"
   },
   {
    "k": "轉發",
    "v": "740"
   }
  ],
  "likeRate": 5.0,
  "shareRate": 0.75
 },
 {
  "id": "DbSbfJ5pBpT",
  "code": "DbSbfJ5pBpT",
  "rank": null,
  "date": "2026-07-27",
  "title": "故人快沒了…（啤酒節街訪）",
  "views": 564000,
  "likes": 6370,
  "comments": 209,
  "shares": 569,
  "reposts": 62,
  "follows": null,
  "category": "街訪",
  "roles": "選題・拍攝・剪輯",
  "account": "liuyi.__",
  "own": false,
  "hook": "現場隨機、沒有腳本，開場全靠被訪者第一句話的能量。",
  "structure": [
   "隨機互動",
   "現場張力",
   "街訪"
  ],
  "edit": "街訪的成敗在後期：從大量素材裡挑出節奏對的回答，再用排序把情緒堆起來。",
  "why": "按讚率 1.1%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "56.4 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6,370"
   },
   {
    "k": "分享",
    "v": "569"
   },
   {
    "k": "轉發",
    "v": "62"
   }
  ],
  "likeRate": 1.1,
  "shareRate": 0.1
 },
 {
  "id": "DaxV7bJBG_E",
  "code": "DaxV7bJBG_E",
  "rank": null,
  "date": "2026-07-14",
  "title": "這次也是當了一回小丑 🤡",
  "views": 111000,
  "likes": 3345,
  "comments": 10,
  "shares": 358,
  "reposts": 99,
  "follows": null,
  "category": "POV 劇情",
  "roles": "企劃・拍攝・剪輯",
  "account": "cbh.__18",
  "own": false,
  "hook": "車內一句**對白直接開場**，沒有鋪陳，觀眾立刻進入情境。",
  "structure": [
   "對白開場",
   "反轉",
   "生活劇情"
  ],
  "edit": "固定機位拍車內對話，靠剪接點和字幕節奏製造笑點。",
  "why": "按讚率 3.0%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "11.1 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "3,345"
   },
   {
    "k": "分享",
    "v": "358"
   },
   {
    "k": "轉發",
    "v": "99"
   }
  ],
  "likeRate": 3.0,
  "shareRate": 0.32
 },
 {
  "id": "DakwnlbKVyz",
  "code": "DakwnlbKVyz",
  "rank": null,
  "date": "2026-07-09",
  "title": "坐跑車行李箱放不下時：其實挺困擾的",
  "views": 92000,
  "likes": 1062,
  "comments": 9,
  "shares": 46,
  "reposts": 17,
  "follows": null,
  "category": "POV 劇情",
  "roles": "企劃・拍攝・剪輯",
  "account": "liuyi.__",
  "own": false,
  "hook": "標題用「**…的時候：**」句型，先丟一個煩惱，再用畫面給答案。",
  "structure": [
   "情境標題",
   "炫耀式反差",
   "短劇"
  ],
  "edit": "短片長度控制在一個笑點內，動作完成就結束，不拖尾。",
  "why": "按讚率 1.2%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "9.2 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1,062"
   },
   {
    "k": "分享",
    "v": "46"
   },
   {
    "k": "轉發",
    "v": "17"
   }
  ],
  "likeRate": 1.2,
  "shareRate": 0.05
 },
 {
  "id": "DcyQaaGNokl",
  "code": "DcyQaaGNokl",
  "rank": null,
  "date": "2026-09-02",
  "title": "沒想到我也會有當創作者一天",
  "views": 47000,
  "likes": 1868,
  "comments": 12,
  "shares": 257,
  "reposts": 23,
  "follows": null,
  "category": "Vlog",
  "roles": "企劃・拍攝・剪輯",
  "account": "cbh.__18",
  "own": false,
  "hook": "用自嘲式標題開場，搭配飯店場景的反差字卡「富二代」。",
  "structure": [
   "自嘲標題",
   "場景反差",
   "Vlog"
  ],
  "edit": "環境空鏡＋重點字卡，字卡出現的時機壓在鏡頭移到焦點的瞬間。",
  "why": "按讚率 4.0%。",
  "repostOf": null,
  "metrics": [
   {
    "k": "觀看",
    "v": "4.7 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1,868"
   },
   {
    "k": "分享",
    "v": "257"
   },
   {
    "k": "轉發",
    "v": "23"
   }
  ],
  "likeRate": 4.0,
  "shareRate": 0.55
 }
]
export const CAROUSELS: Carousel[] = [
 {
  "id": "De6MzVEz_e7",
  "code": "De6MzVEz_e7",
  "rank": 1,
  "date": "2026-10-25",
  "format": "單張",
  "title": "其實我們都已成為小時候心目中帥氣的大人",
  "views": 871565,
  "likes": 122268,
  "comments": 101,
  "shares": 41903,
  "reposts": 11209,
  "follows": 479,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 4.8%（每 100 個人看就有 4.8 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 14.0%，留下來的人幾乎都被打中；單支帶進 **479 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "87.2 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "12.2 萬"
   },
   {
    "k": "分享",
    "v": "4.2 萬"
   },
   {
    "k": "轉發",
    "v": "1.1 萬"
   },
   {
    "k": "帶來追蹤",
    "v": "+479"
   }
  ],
  "shareRate": 4.81
 },
 {
  "id": "DghHBYihYqw",
  "code": "DghHBYihYqw",
  "rank": 2,
  "date": "2026-12-04",
  "format": "單張",
  "title": "難過的時候，也要記得吃飯睡覺",
  "views": 642468,
  "likes": 65399,
  "comments": 54,
  "shares": 15904,
  "reposts": 6698,
  "follows": 419,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 2.5%（每 100 個人看就有 2.5 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 10.2%，留下來的人幾乎都被打中；單支帶進 **419 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "64.2 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6.5 萬"
   },
   {
    "k": "分享",
    "v": "1.6 萬"
   },
   {
    "k": "轉發",
    "v": "6,698"
   },
   {
    "k": "帶來追蹤",
    "v": "+419"
   }
  ],
  "shareRate": 2.48
 },
 {
  "id": "De_xy2Rk8iw",
  "code": "De_xy2Rk8iw",
  "rank": 3,
  "date": "2026-10-27",
  "format": "輪播",
  "title": "其實回憶並不丟臉，那些回憶成為了現在的我們",
  "views": 613207,
  "likes": 32958,
  "comments": 8,
  "shares": 5926,
  "reposts": 3958,
  "follows": 197,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "按讚率 5.4%；單支帶進 **197 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "61.3 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "3.3 萬"
   },
   {
    "k": "分享",
    "v": "5,926"
   },
   {
    "k": "轉發",
    "v": "3,958"
   },
   {
    "k": "帶來追蹤",
    "v": "+197"
   }
  ],
  "shareRate": 0.97
 },
 {
  "id": "DeMBIpfk5Df",
  "code": "DeMBIpfk5Df",
  "rank": 4,
  "date": "2026-10-07",
  "format": "輪播",
  "title": "長大之後，快樂沒有變少，只是藏在很小的地方",
  "views": 582683,
  "likes": 38661,
  "comments": 28,
  "shares": 6345,
  "reposts": 3905,
  "follows": 104,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "分享率 1.1%，屬於會被轉傳的內容；按讚率 6.6%；單支帶進 **104 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "58.3 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "3.9 萬"
   },
   {
    "k": "分享",
    "v": "6,345"
   },
   {
    "k": "轉發",
    "v": "3,905"
   },
   {
    "k": "帶來追蹤",
    "v": "+104"
   }
  ],
  "shareRate": 1.09
 },
 {
  "id": "Dfm2hwmv1Jf",
  "code": "Dfm2hwmv1Jf",
  "rank": 5,
  "date": "2026-11-11",
  "format": "單張",
  "title": "相信你能做到，我的朋友",
  "views": 533536,
  "likes": 43914,
  "comments": 23,
  "shares": 17258,
  "reposts": 4800,
  "follows": 433,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 3.2%（每 100 個人看就有 3.2 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 8.2%，留下來的人幾乎都被打中；單支帶進 **433 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "53.4 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "4.4 萬"
   },
   {
    "k": "分享",
    "v": "1.7 萬"
   },
   {
    "k": "轉發",
    "v": "4,800"
   },
   {
    "k": "帶來追蹤",
    "v": "+433"
   }
  ],
  "shareRate": 3.23
 },
 {
  "id": "Df1vmRxzOOe",
  "code": "Df1vmRxzOOe",
  "rank": 6,
  "date": "2026-11-17",
  "format": "單張",
  "title": "通往成功的路上總會經歷風暴和地獄",
  "views": 210152,
  "likes": 17186,
  "comments": 40,
  "shares": 4236,
  "reposts": 1801,
  "follows": 330,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 2.0%（每 100 個人看就有 2.0 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 8.2%，留下來的人幾乎都被打中；單支帶進 **330 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "21 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.7 萬"
   },
   {
    "k": "分享",
    "v": "4,236"
   },
   {
    "k": "轉發",
    "v": "1,801"
   },
   {
    "k": "帶來追蹤",
    "v": "+330"
   }
  ],
  "shareRate": 2.02
 },
 {
  "id": "DffLSuxvUgA",
  "code": "DffLSuxvUgA",
  "rank": 7,
  "date": "2026-11-09",
  "format": "單張",
  "title": "不斷超越自己、強大自己",
  "views": 186497,
  "likes": 14336,
  "comments": 12,
  "shares": 3485,
  "reposts": 2086,
  "follows": 190,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 1.9%，屬於會被轉傳的內容；按讚率 7.7%；單支帶進 **190 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "18.6 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.4 萬"
   },
   {
    "k": "分享",
    "v": "3,485"
   },
   {
    "k": "轉發",
    "v": "2,086"
   },
   {
    "k": "帶來追蹤",
    "v": "+190"
   }
  ],
  "shareRate": 1.87
 },
 {
  "id": "Dd5tL9xkz57",
  "code": "Dd5tL9xkz57",
  "rank": 8,
  "date": "2026-09-30",
  "format": "輪播",
  "title": "開錯方向的時候，導航並不會責怪你",
  "views": 176177,
  "likes": 7105,
  "comments": 1,
  "shares": 1452,
  "reposts": 724,
  "follows": 38,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "按讚率 4.0%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "17.6 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7,105"
   },
   {
    "k": "分享",
    "v": "1,452"
   },
   {
    "k": "轉發",
    "v": "724"
   },
   {
    "k": "帶來追蹤",
    "v": "+38"
   }
  ],
  "shareRate": 0.82
 },
 {
  "id": "DgSXtG6zXmO",
  "code": "DgSXtG6zXmO",
  "rank": 9,
  "date": "2026-11-28",
  "format": "單張",
  "title": "辛苦了，你真的有好好生活",
  "views": 149966,
  "likes": 11452,
  "comments": 24,
  "shares": 3238,
  "reposts": 1582,
  "follows": 102,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 2.2%（每 100 個人看就有 2.2 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 7.6%；單支帶進 **102 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "15 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.1 萬"
   },
   {
    "k": "分享",
    "v": "3,238"
   },
   {
    "k": "轉發",
    "v": "1,582"
   },
   {
    "k": "帶來追蹤",
    "v": "+102"
   }
  ],
  "shareRate": 2.16
 },
 {
  "id": "De37tWsTLAK",
  "code": "De37tWsTLAK",
  "rank": 10,
  "date": "2026-10-24",
  "format": "單張",
  "title": "一件事情往往一體兩面",
  "views": 141277,
  "likes": 10335,
  "comments": 5,
  "shares": 2299,
  "reposts": 1090,
  "follows": 116,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 1.6%，屬於會被轉傳的內容；按讚率 7.3%；單支帶進 **116 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "14.1 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1 萬"
   },
   {
    "k": "分享",
    "v": "2,299"
   },
   {
    "k": "轉發",
    "v": "1,090"
   },
   {
    "k": "帶來追蹤",
    "v": "+116"
   }
  ],
  "shareRate": 1.63
 },
 {
  "id": "DezByBqz7Od",
  "code": "DezByBqz7Od",
  "rank": 11,
  "date": "2026-10-22",
  "format": "單張",
  "title": "比起讓誰喜歡，我們喜不喜歡這樣的自己更重要",
  "views": 124939,
  "likes": 14935,
  "comments": 30,
  "shares": 3788,
  "reposts": 1395,
  "follows": 120,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 3.0%（每 100 個人看就有 3.0 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 12.0%，留下來的人幾乎都被打中；單支帶進 **120 位新追蹤**。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "12.5 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.5 萬"
   },
   {
    "k": "分享",
    "v": "3,788"
   },
   {
    "k": "轉發",
    "v": "1,395"
   },
   {
    "k": "帶來追蹤",
    "v": "+120"
   }
  ],
  "shareRate": 3.03
 },
 {
  "id": "DeT377iEzjf",
  "code": "DeT377iEzjf",
  "rank": 12,
  "date": "2026-10-10",
  "format": "輪播",
  "title": "你已經走得很遠了，慢慢來，一切都來得及",
  "views": 121990,
  "likes": 11498,
  "comments": 3,
  "shares": 1624,
  "reposts": 1184,
  "follows": 18,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "分享率 1.3%，屬於會被轉傳的內容；按讚率 9.4%，留下來的人幾乎都被打中。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "12.2 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1.1 萬"
   },
   {
    "k": "分享",
    "v": "1,624"
   },
   {
    "k": "轉發",
    "v": "1,184"
   },
   {
    "k": "帶來追蹤",
    "v": "+18"
   }
  ],
  "shareRate": 1.33
 },
 {
  "id": "Dgu3wN9hJgf",
  "code": "Dgu3wN9hJgf",
  "rank": 13,
  "date": "2026-12-09",
  "format": "單張",
  "title": "努力的盡頭，是可以安心休息",
  "views": 87499,
  "likes": 6400,
  "comments": 2,
  "shares": 1705,
  "reposts": 688,
  "follows": 42,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 1.9%，屬於會被轉傳的內容；按讚率 7.3%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "8.7 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6,400"
   },
   {
    "k": "分享",
    "v": "1,705"
   },
   {
    "k": "轉發",
    "v": "688"
   },
   {
    "k": "帶來追蹤",
    "v": "+42"
   }
  ],
  "shareRate": 1.95
 },
 {
  "id": "Dg2uUgqTB2g",
  "code": "Dg2uUgqTB2g",
  "rank": 14,
  "date": "2026-12-13",
  "format": "單張",
  "title": "別人看到的，只是他站的那個位置",
  "views": 78824,
  "likes": 5307,
  "comments": 5,
  "shares": 1455,
  "reposts": 703,
  "follows": 39,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 1.8%，屬於會被轉傳的內容；按讚率 6.7%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "7.9 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "5,307"
   },
   {
    "k": "分享",
    "v": "1,455"
   },
   {
    "k": "轉發",
    "v": "703"
   },
   {
    "k": "帶來追蹤",
    "v": "+39"
   }
  ],
  "shareRate": 1.85
 },
 {
  "id": "DeeJc57kwnv",
  "code": "DeeJc57kwnv",
  "rank": 15,
  "date": "2026-10-14",
  "format": "輪播",
  "title": "有沒有一件事，你到現在還在怪自己？",
  "views": 74561,
  "likes": 5406,
  "comments": 5,
  "shares": 704,
  "reposts": 614,
  "follows": 18,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "按讚率 7.3%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "7.5 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "5,406"
   },
   {
    "k": "分享",
    "v": "704"
   },
   {
    "k": "轉發",
    "v": "614"
   },
   {
    "k": "帶來追蹤",
    "v": "+18"
   }
  ],
  "shareRate": 0.94
 },
 {
  "id": "DeG_0SLE3aq",
  "code": "DeG_0SLE3aq",
  "rank": 16,
  "date": "2026-10-05",
  "format": "輪播",
  "title": "永遠沒有標準答案，你的心之所想就是答案",
  "views": 63720,
  "likes": 4365,
  "comments": 1,
  "shares": 822,
  "reposts": 400,
  "follows": 36,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "分享率 1.3%，屬於會被轉傳的內容；按讚率 6.9%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "6.4 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "4,365"
   },
   {
    "k": "分享",
    "v": "822"
   },
   {
    "k": "轉發",
    "v": "400"
   },
   {
    "k": "帶來追蹤",
    "v": "+36"
   }
  ],
  "shareRate": 1.29
 },
 {
  "id": "Df6d_dDv_qz",
  "code": "Df6d_dDv_qz",
  "rank": 17,
  "date": "2026-11-19",
  "format": "單張",
  "title": "你可以選擇停在原地，也可以卯起來奔跑",
  "views": 62316,
  "likes": 7085,
  "comments": 5,
  "shares": 3040,
  "reposts": 542,
  "follows": 89,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 4.9%（每 100 個人看就有 4.9 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 11.4%，留下來的人幾乎都被打中。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "6.2 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "7,085"
   },
   {
    "k": "分享",
    "v": "3,040"
   },
   {
    "k": "轉發",
    "v": "542"
   },
   {
    "k": "帶來追蹤",
    "v": "+89"
   }
  ],
  "shareRate": 4.88
 },
 {
  "id": "DgaZdRlzu0m",
  "code": "DgaZdRlzu0m",
  "rank": 18,
  "date": "2026-12-02",
  "format": "單張",
  "title": "你遇到的牆，是因為你有能力越過它",
  "views": 57545,
  "likes": 6538,
  "comments": 4,
  "shares": 2413,
  "reposts": 715,
  "follows": 64,
  "intro": "備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。",
  "why": "分享率 4.2%（每 100 個人看就有 4.2 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**；按讚率 11.4%，留下來的人幾乎都被打中。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "5.8 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "6,538"
   },
   {
    "k": "分享",
    "v": "2,413"
   },
   {
    "k": "轉發",
    "v": "715"
   },
   {
    "k": "帶來追蹤",
    "v": "+64"
   }
  ],
  "shareRate": 4.19
 },
 {
  "id": "DYy3Pn8D7UZ",
  "code": "DYy3Pn8D7UZ",
  "rank": 19,
  "date": "2026-05-26",
  "format": "輪播",
  "title": "命運給了我一個低收入戶的開局，但這張標籤我親手撕了",
  "views": 40709,
  "likes": 432,
  "comments": 13,
  "shares": 56,
  "reposts": 7,
  "follows": 9,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "按讚率 1.1%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "4.1 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "432"
   },
   {
    "k": "分享",
    "v": "56"
   },
   {
    "k": "轉發",
    "v": "7"
   },
   {
    "k": "帶來追蹤",
    "v": "+9"
   }
  ],
  "shareRate": 0.14
 },
 {
  "id": "Delp7kGmd15",
  "code": "Delp7kGmd15",
  "rank": 20,
  "date": "2026-10-17",
  "format": "輪播",
  "title": "我們都會習慣性忽略自己已經做到的事",
  "views": 38702,
  "likes": 1825,
  "comments": 0,
  "shares": 332,
  "reposts": 187,
  "follows": 3,
  "intro": "多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。",
  "why": "按讚率 4.7%。",
  "metrics": [
   {
    "k": "瀏覽",
    "v": "3.9 萬",
    "strong": true
   },
   {
    "k": "按讚",
    "v": "1,825"
   },
   {
    "k": "分享",
    "v": "332"
   },
   {
    "k": "轉發",
    "v": "187"
   },
   {
    "k": "帶來追蹤",
    "v": "+3"
   }
  ],
  "shareRate": 0.86
 }
]
export const VCATS = ['全部', ...Array.from(new Set(VIDEOS.map((v) => v.category)))]
export const embedUrl = (code: string, kind: 'reel' | 'p' = 'reel') => `https://www.instagram.com/${kind}/${code}/embed/`
export const igUrl = (code: string, kind: 'reel' | 'p' = 'reel') => `https://www.instagram.com/${kind}/${code}/`
export const wan = (n: number) => (n >= 10000 ? `${(n / 10000).toFixed(n >= 1000000 ? 0 : 1).replace(/\.0$/, '')} 萬` : n.toLocaleString())

const REEL_SPRITE = reelsUrl
const POST_SPRITE = postsUrl
/** IG 封面縮圖（一張拼圖，用 background-position 取格子） */
/** 影片封面：每支一張（已去掉 IG 播放鍵、裁掉黑邊）；橫式畫面完整顯示，後面墊一層模糊放大的同一張 */
const THUMBS = import.meta.glob('../assets/thumbs/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
export const vThumb = (code: string) => {
  const url = THUMBS[`../assets/thumbs/${code}.jpg`]
  if (!url) {
    const i = VIDEOS.findIndex((v) => v.code === code)
    return { backgroundImage: `url(${REEL_SPRITE})`, backgroundSize: '500% 500%', backgroundPosition: `${(i % 5) * 25}% ${Math.floor(i / 5) * 25}%` }
  }
  const [w, h] = (THUMB_SIZE as Record<string, number[]>)[code] || [9, 16]
  const wide = h / w < 1.2
  return { backgroundImage: `url(${url})`, backgroundSize: wide ? 'contain' : 'cover', backgroundPosition: 'center', ['--img' as any]: `url(${url})`, ['--size' as any]: wide ? 'contain' : 'cover', ['--blur' as any]: wide ? 1 : 0 } as CSSProperties
}
/** 貼文首圖：每篇一張（原圖比例）；接近正方形的文字圖完整顯示在黑底上 */
const PTHUMBS = import.meta.glob('../assets/pthumbs/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
export const cThumb = (code: string) => {
  const url = PTHUMBS[`../assets/pthumbs/${code}.jpg`]
  if (!url) {
    const i = CAROUSELS.findIndex((c) => c.code === code)
    return { backgroundImage: `url(${POST_SPRITE})`, backgroundSize: '500% 400%', backgroundPosition: `${(i % 5) * 25}% ${(Math.floor(i / 5) * 100) / 3}%` }
  }
  const [w, h] = (PTHUMB_SIZE as Record<string, number[]>)[code] || [4, 5]
  const square = h / w < 1.15
  return { backgroundImage: `url(${url})`, backgroundSize: square ? 'contain' : 'cover', backgroundPosition: 'center', backgroundColor: '#000' } as CSSProperties
}
