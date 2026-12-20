import json,re
V=[
# code, date, title, views, likes, comments, shares, reposts, follows, cat, roles, account, hook, structure, edit, repost_of
("DeZ4JgHTg68","2026-10-13","Ep.02｜身邊一定有一個，能幫你重拾生活熱情的摯友",694300,72299,286,14489,5420,172,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "開場不講道理，先讓觀眾**認出一個人**。「身邊一定有一個」這種句型，第一秒就讓人開始在腦中找人。",["系列內容","摯友命題","中英雙語字幕"],
 "中英雙語字幕是這個系列的統一語言：英文襯線斜體排在中文下方，情緒比純中文字卡更重。配樂用鋼琴與弦樂鋪底，情緒不靠剪輯硬推。",None),
("De9DHleTyl_","2026-10-26","Ep.05｜如果人生總是後知後覺，請在還擁有的時候好好珍惜",676051,71810,87,10808,10412,662,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "用一句**每個人都有過的遺憾**開場，「後知後覺」讓觀眾自己對號入座。",["系列內容","失去與珍惜","中英雙語字幕"],
 "畫面以空景、慢推鏡為主，留白比資訊多，讓觀眾有時間把自己的故事填進去；字幕一句一屏，停在情緒頂點。",None),
("DffMH80PwYn","2026-11-09","Ep.05｜後知後覺（二次發布版）",575913,69982,81,14138,8361,392,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "同一支內容隔兩週重新發布，開頭與敘事不變，驗證題目本身的流量是否穩定。",["二次發布","題目驗證"],
 "內容與原版相同，只調整發布時段與說明文字。",'De9DHleTyl_'),
("Dee4a3eP5E4","2026-10-15","Ep.03｜我的朋友們，即使很久沒見了，當你需要我的時候，我隨時都在",568026,61344,79,15036,7042,374,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "「很久沒見」四個字一出來，觀眾自動開始**跟自己的朋友對照**，不用解釋。",["系列內容","時間對比","中英雙語字幕"],
 "黃昏、空景、慢推鏡，鋼琴單音之間的空隙跟畫面節奏對齊，不搶戲。",None),
("DVn0w4lEy7M","2026-03-08","上完兩堂課直接殺去宜蘭是什麼體驗",504051,12083,39,1646,122,401,"Vlog","企劃・拍攝・剪輯","_aero.n",
 "標題用「**是什麼體驗**」句型開場，觀眾帶著好奇點進來，第一秒就看到出發的畫面。",["好奇驅動","日常跟拍","大學生 Vlog"],
 "把一天切成幾個有起伏的段落，每段留一個小懸念帶到下一段；選曲節奏跟車程、景點切換對拍。",None),
("DerDv07TDEP","2026-10-19","Ep.04｜等我 80 歲的時候再去 20 歲想去的地方，毫無意義",165857,19026,18,3770,2088,220,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "一句**帶立場的話**開場，直接挑戰「以後再去」的習慣，讓人想看完理由。",["系列內容","觀點輸出","中英雙語字幕"],
 "旅行素材搭配雙語字幕，畫面明亮、節奏比系列其他集稍快，配合「現在就去」的訊息。",None),
("DgXpWNbTyxm","2026-11-30","Ep.10｜我們好像從來不覺得自己身處在「幸福」中",117953,13327,15,1777,1722,186,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "用「**我們好像從來不覺得**」開場，先點出一個盲點，再慢慢給答案。",["系列內容","日常即幸福","中英雙語字幕"],
 "日常生活片段串接，畫面越到後段越生活化，讓「幸福就在這裡」自己浮現。說明文字加上「傳給需要看的人」的行動指令。",None),
("DXa8_hVE7k8","2026-04-22","今天是偷襲富二代的一天，日子老愜意了",112544,3595,13,1147,36,8,"Vlog","企劃・拍攝・剪輯","_aero.n",
 "標題先給出**觀眾想看的世界**，內容再用跟拍節奏兌現它。",["好奇驅動","日常跟拍","Vlog"],
 "跟拍最容易流水帳，用段落切分和節奏變化撐住整支。",None),
("DdgsZ0NzpWv","2026-09-20","Ep.01｜這或許是人最矛盾的地方",110409,12898,2,1905,1562,192,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "一句**所有人都想過、但沒說出口**的話開場，系列第一集就把調性定下來。",["系列開篇","情緒共鳴","中英雙語字幕"],
 "治癒型節奏要慢但不能空：畫面停留和音樂鋪陳是給觀眾消化的時間。",None),
("De_yFYSTU-J","2026-10-27","Ep.02｜摯友（二次發布版）",85241,7950,18,1976,688,120,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "原版爆了之後隔兩週重發，測試同題目在新粉絲群裡的表現。",["二次發布","題目驗證"],"內容與原版相同。",'DeZ4JgHTg68'),
("Df9eGD5P6TE","2026-11-20","Ep.09｜後來我才明白，不是每件事情都有答案",75982,7984,8,933,1208,142,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "用「**後來我才明白**」開場，站在走過來的人的位置說話，不說教。",["系列內容","釋懷","中英雙語字幕"],
 "節奏比前幾集更慢，字幕停留時間拉長，配合「沒有答案也沒關係」的情緒。",None),
("DPk4u4mk7N5","2025-10-09","18 歲大學生都能考過兩次，你沒理由學不會",70290,1367,58,442,17,342,"知識口播","企劃・拍攝・剪輯","_aero.n",
 "「18 歲大學生」是**身份反差**，年齡跟成果的落差讓人想聽接下來要說什麼。",["垂直選題","身份反差","口播"],
 "垂直題材的字幕和斷句更緊，觀眾帶著目的在看，多餘的一句都會被滑掉。",None),
("Dd1WxevT9BC","2026-09-28","小時候總不理解這些聚會的意義，但自從那時起，我突然明白了",67343,5452,15,742,300,66,"生活敘事","企劃・拍攝・剪輯","_aero.n",
 "用一句**小時候的不理解**開場，先承認自己也曾覺得沒意義，觀眾才不會覺得在說教。",["生活取材","從否定到理解","情感敘事"],
 "素材是現場隨手拍的生活畫面，重點在挑不在修：留下有人味的那幾顆，字卡卡在情緒頂點出現。",None),
("De39K7dz_aA","2026-10-24","Ep.03｜很久沒見的朋友（二次發布版）",63368,6385,3,1213,716,57,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "原版內容重新發布。",["二次發布"],"內容與原版相同。",'Dee4a3eP5E4'),
("DfHeYLFTTxQ","2026-10-30","Ep.04｜20 歲想去的地方（二次發布版）",57500,6240,9,1361,750,121,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "原版內容重新發布。",["二次發布"],"內容與原版相同。",'DerDv07TDEP'),
("Dg49LvpTykl","2026-12-13","Ep.12｜其實我們都已經成為小時候理想中的大人了",49139,4298,6,566,430,51,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "接續同題圖文貼文的爆款（87 萬瀏覽），把**已驗證的題目**做成影片版。",["系列內容","題目延伸","中英雙語字幕"],
 "圖文先跑、影片接力：同一句話用兩種格式各吃一次流量。",None),
("DZHfhcuTajc","2026-06-03","坐勞斯萊斯去魚市場是什麼體驗？大學生爆肝日常",47271,1535,29,637,20,21,"Vlog","企劃・拍攝・剪輯","_aero.n",
 "**豪車 × 魚市場**的反差組合，標題本身就是鉤子。",["反差標題","日常跟拍","Vlog"],
 "用跳切壓縮通勤與等待，把篇幅留給反差最大的畫面。",None),
("DPLlw0nAe7t","2025-09-29","18 歲大學生＆交易員休假的一天",43268,473,1,121,7,85,"Vlog","企劃・拍攝・剪輯","_aero.n",
 "一次圈住兩種人：**大學生**和**對交易有興趣的人**。",["雙客群標題","日常敘事","Vlog"],
 "選曲與畫面節奏對準目標受眾的收看習慣，該慢的地方留情緒、該快的地方壓資訊。",None),
("DbShPkkTXXN","2026-07-27","那時候我以為混進去就等於人脈，但我錯了",38945,2475,144,282,97,32,"知識口播","企劃・拍攝・剪輯","_aero.n",
 "用「**我以為…但我錯了**」開場，自曝錯誤比給建議更容易讓人停下來。",["自我揭露","觀點輸出","留言關鍵字"],
 "結尾用「留言『社交』拿文章」導流，把觀看轉成可追蹤的互動。",None),
("DftPppbhus_","2026-11-14","Ep.08｜事物往往一體兩面，從不同的視角看會有截然不同的樣子",37127,3281,2,379,402,42,"情感系列","企劃・拍攝・剪輯","_aero.n",
 "用**換個角度看**的命題開場，給低潮的人一個新的解讀。",["系列內容","視角轉換","中英雙語字幕"],
 "同一個畫面用兩種構圖呈現，呼應「一體兩面」的主題。",None),
]
X=[
("DbIQ8-wI0QN","2026-06","POV：你那個沒見過世面的朋友",1262000,63000,177,9475,740,None,"POV 劇情","企劃・拍攝・剪輯","liuyi.__",
 "開場丟出一個**所有人身邊都有的角色**，觀眾第一秒就自己對號入座。",["共鳴情境","角色反差","POV"],
 "POV 靠反差撐節奏：落差最大的那一拍壓在觀眾預期的前半秒落下，慢了效果就散掉；字卡用短句標出動作（按下去 ×2）。"),
("DbSbfJ5pBpT","2026-07-27","故人快沒了…（啤酒節街訪）",564000,6370,209,569,62,None,"街訪","選題・拍攝・剪輯","liuyi.__",
 "現場隨機、沒有腳本，開場全靠被訪者第一句話的能量。",["隨機互動","現場張力","街訪"],
 "街訪的成敗在後期：從大量素材裡挑出節奏對的回答，再用排序把情緒堆起來。"),
("DaxV7bJBG_E","2026-07-14","這次也是當了一回小丑 🤡",111000,3345,10,358,99,None,"POV 劇情","企劃・拍攝・剪輯","cbh.__18",
 "車內一句**對白直接開場**，沒有鋪陳，觀眾立刻進入情境。",["對白開場","反轉","生活劇情"],
 "固定機位拍車內對話，靠剪接點和字幕節奏製造笑點。"),
("DakwnlbKVyz","2026-07-09","坐跑車行李箱放不下時：其實挺困擾的",92000,1062,9,46,17,None,"POV 劇情","企劃・拍攝・剪輯","liuyi.__",
 "標題用「**…的時候：**」句型，先丟一個煩惱，再用畫面給答案。",["情境標題","炫耀式反差","短劇"],
 "短片長度控制在一個笑點內，動作完成就結束，不拖尾。"),
("DcyQaaGNokl","2026-09-02","沒想到我也會有當創作者一天",47000,1868,12,257,23,None,"Vlog","企劃・拍攝・剪輯","cbh.__18",
 "用自嘲式標題開場，搭配飯店場景的反差字卡「富二代」。",["自嘲標題","場景反差","Vlog"],
 "環境空鏡＋重點字卡，字卡出現的時機壓在鏡頭移到焦點的瞬間。"),
]
def fmt(n):
    if n is None: return None
    if n>=10000:
        s=f"{n/10000:.1f}".rstrip('0').rstrip('.'); return s+' 萬'
    return f"{n:,}"
def why(v,views,likes,shares,follows,acct):
    lr=likes/views*100; sr=shares/views*100
    parts=[]
    if sr>=2: parts.append(f"分享率 {sr:.1f}%（每 100 個人看就有 {sr:.1f} 人轉傳），代表觀眾的反應不是按讚就走，而是**想傳給某個人**")
    elif sr>=1: parts.append(f"分享率 {sr:.1f}%，屬於會被轉傳的內容")
    if lr>=8: parts.append(f"按讚率 {lr:.1f}%，留下來的人幾乎都被打中")
    elif lr>=4: parts.append(f"按讚率 {lr:.1f}%")
    if follows and follows>=100: parts.append(f"單支帶進 **{follows} 位新追蹤**")
    if not parts: parts.append(f"按讚率 {lr:.1f}%")
    return '；'.join(parts)+'。'
out=[]
for i,r in enumerate(V):
    code,date,title,views,likes,com,sh,rp,fo,cat,roles,acct,hook,struct,edit,rep=r
    m=[{'k':'觀看','v':fmt(views),'strong':True},{'k':'按讚','v':fmt(likes)},{'k':'分享','v':fmt(sh)},{'k':'轉發','v':fmt(rp)}]
    if fo: m.append({'k':'帶來追蹤','v':'+'+str(fo)})
    out.append(dict(id=code,code=code,rank=i+1,date=date,title=title,views=views,likes=likes,comments=com,shares=sh,reposts=rp,follows=fo,category=cat,roles=roles,account=acct,own=True,hook=hook,structure=struct,edit=edit,why=why(r,views,likes,sh,fo,acct),repostOf=rep,metrics=m,likeRate=round(likes/views*100,1),shareRate=round(sh/views*100,2)))
for r in X:
    code,date,title,views,likes,com,sh,rp,fo,cat,roles,acct,hook,struct,edit=r
    m=[{'k':'觀看','v':fmt(views),'strong':True},{'k':'按讚','v':fmt(likes)},{'k':'分享','v':fmt(sh)},{'k':'轉發','v':fmt(rp)}]
    out.append(dict(id=code,code=code,rank=None,date=date,title=title,views=views,likes=likes,comments=com,shares=sh,reposts=rp,follows=None,category=cat,roles=roles,account=acct,own=False,hook=hook,structure=struct,edit=edit,why=why(r,views,likes,sh,None,acct),repostOf=None,metrics=m,likeRate=round(likes/views*100,1),shareRate=round(sh/views*100,2)))
C=[
("De6MzVEz_e7","2026-10-25","單張","其實我們都已成為小時候心目中帥氣的大人",871565,122268,101,41903,11209,479),
("DghHBYihYqw","2026-12-04","單張","難過的時候，也要記得吃飯睡覺",642468,65399,54,15904,6698,419),
("De_xy2Rk8iw","2026-10-27","輪播","其實回憶並不丟臉，那些回憶成為了現在的我們",613207,32958,8,5926,3958,197),
("DeMBIpfk5Df","2026-10-07","輪播","長大之後，快樂沒有變少，只是藏在很小的地方",582683,38661,28,6345,3905,104),
("Dfm2hwmv1Jf","2026-11-11","單張","相信你能做到，我的朋友",533536,43914,23,17258,4800,433),
("Df1vmRxzOOe","2026-11-17","單張","通往成功的路上總會經歷風暴和地獄",210152,17186,40,4236,1801,330),
("DffLSuxvUgA","2026-11-09","單張","不斷超越自己、強大自己",186497,14336,12,3485,2086,190),
("Dd5tL9xkz57","2026-09-30","輪播","開錯方向的時候，導航並不會責怪你",176177,7105,1,1452,724,38),
("DgSXtG6zXmO","2026-11-28","單張","辛苦了，你真的有好好生活",149966,11452,24,3238,1582,102),
("De37tWsTLAK","2026-10-24","單張","一件事情往往一體兩面",141277,10335,5,2299,1090,116),
("DezByBqz7Od","2026-10-22","單張","比起讓誰喜歡，我們喜不喜歡這樣的自己更重要",124939,14935,30,3788,1395,120),
("DeT377iEzjf","2026-10-10","輪播","你已經走得很遠了，慢慢來，一切都來得及",121990,11498,3,1624,1184,18),
("Dgu3wN9hJgf","2026-12-09","單張","努力的盡頭，是可以安心休息",87499,6400,2,1705,688,42),
("Dg2uUgqTB2g","2026-12-13","單張","別人看到的，只是他站的那個位置",78824,5307,5,1455,703,39),
("DeeJc57kwnv","2026-10-14","輪播","有沒有一件事，你到現在還在怪自己？",74561,5406,5,704,614,18),
("DeG_0SLE3aq","2026-10-05","輪播","永遠沒有標準答案，你的心之所想就是答案",63720,4365,1,822,400,36),
("Df6d_dDv_qz","2026-11-19","單張","你可以選擇停在原地，也可以卯起來奔跑",62316,7085,5,3040,542,89),
("DgaZdRlzu0m","2026-12-02","單張","你遇到的牆，是因為你有能力越過它",57545,6538,4,2413,715,64),
("DYy3Pn8D7UZ","2026-05-26","輪播","命運給了我一個低收入戶的開局，但這張標籤我親手撕了",40709,432,13,56,7,9),
("Delp7kGmd15","2026-10-17","輪播","我們都會習慣性忽略自己已經做到的事",38702,1825,0,332,187,3)]
INTRO={'單張':'備忘錄／雙圖語錄格式：一句話讓人停下來，說明文字補上「我的朋友」的陪伴語氣，收尾給一個留言或轉傳的理由。','輪播':'多張輪播：第一張是鉤子，中間逐張推進情緒，最後一張收成一句可以截圖分享的話。'}
cs=[]
for i,(code,date,fmt_,title,views,likes,com,sh,rp,fo) in enumerate(C):
    cs.append(dict(id=code,code=code,rank=i+1,date=date,format=fmt_,title=title,views=views,likes=likes,comments=com,shares=sh,reposts=rp,follows=fo,intro=INTRO[fmt_],why=why(None,views,likes,sh,fo,''),metrics=[{'k':'瀏覽','v':fmt(views),'strong':True},{'k':'按讚','v':fmt(likes)},{'k':'分享','v':fmt(sh)},{'k':'轉發','v':fmt(rp)},{'k':'帶來追蹤','v':'+'+str(fo)}],shareRate=round(sh/views*100,2)))
ts='''// 資料來源：Instagram 官方 insights（@_aero.n，2026-12-20 讀取，lifetime 累計）與公開頁面數據（客戶帳號，2026-12-20 讀取）
export type M = { k: string; v: string; strong?: boolean }
export type Video = { id: string; code: string; rank: number | null; date: string; title: string; views: number; likes: number; comments: number; shares: number; reposts: number; follows: number | null; category: string; roles: string; account: string; own: boolean; hook: string; structure: string[]; edit: string; why: string; repostOf: string | null; metrics: M[]; likeRate: number; shareRate: number }
export type Carousel = { id: string; code: string; rank: number; date: string; format: string; title: string; views: number; likes: number; comments: number; shares: number; reposts: number; follows: number; intro: string; why: string; metrics: M[]; shareRate: number }
export const VIDEOS: Video[] = '''+json.dumps(out,ensure_ascii=False,indent=1)+'''
export const CAROUSELS: Carousel[] = '''+json.dumps(cs,ensure_ascii=False,indent=1)+'''
export const VCATS = ['全部', ...Array.from(new Set(VIDEOS.map((v) => v.category)))]
export const embedUrl = (code: string, kind: 'reel' | 'p' = 'reel') => `https://www.instagram.com/${kind}/${code}/embed/`
export const igUrl = (code: string, kind: 'reel' | 'p' = 'reel') => `https://www.instagram.com/${kind}/${code}/`
export const wan = (n: number) => (n >= 10000 ? `${(n / 10000).toFixed(n >= 1000000 ? 0 : 1).replace(/\\.0$/, '')} 萬` : n.toLocaleString())
'''
open('src/portfolio.ts','w').write(ts)
tv=sum(v['views'] for v in out); ts_=sum(v['shares'] for v in out); tf=sum(v['follows'] or 0 for v in out)
cv=sum(c['views'] for c in cs); cf=sum(c['follows'] for c in cs)
print(tv,ts_,tf,cv,cf,len(out),len(cs))
