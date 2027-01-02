// 方案與開賣設定。網站和伺服器共用這一份，改價格只改這裡。
export default {
  open: true,                 // false＝全部改成「開賣通知」
  qr: '',                     // 街口收款碼圖片路徑，例如 'img/jko.png'。沒填就不能成立訂單
  founderLimit: 10,           // 創始價名額
  holdHours: 24,              // 未付款訂單保留幾小時
  termsVersion: '2027-01-02',
  plans: {
    founder:{name:'創始價',price:1990,who:'前 10 位，願意給使用心得的人',get:['剪輯工作台，綁定 1 個 Claude 帳號','線上課程','安裝說明']},
    self:{name:'自助版',price:2490,who:'會自己照說明安裝的人',get:['剪輯工作台，綁定 1 個 Claude 帳號','線上課程','安裝說明']},
    guided:{name:'陪跑版',price:4990,who:'第一次用 AI 剪片的人',get:['自助版全部內容','遠端協助安裝','陪你完成第一支片']},
    team:{name:'團隊版',price:12800,from:true,contact:true,who:'多人一起剪片的團隊',get:['綁定 3 個 Claude 帳號','1 套品牌剪輯規則','遠端協助安裝']}
  }
}
