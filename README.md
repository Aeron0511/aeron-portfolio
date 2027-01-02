# Aeron 短影音作品集

網站：https://aeron0511.github.io/aeron-portfolio/

- `main`：建置好的靜態網站（GitHub Pages 從這裡發布）
- `source`：原始碼（TanStack Start + Vite）。重新建置：`npm ci && PAGES_BASE=/aeron-portfolio/ npx vite build`，再把 `.output/public` 內容放回 `main`


## 子頁面

- `leslie/`：Leslie 影片剪輯作品集（純靜態，不在 `source` 裡）。網址：https://aeron0511.github.io/aeron-portfolio/leslie/ 。重新建置主站時請保留這個資料夾。
- `ai/`：AI 產品銷售網站（剪輯工作台、內容中控室與兩套課程），純靜態，不在 `source` 裡。網址：https://aeron0511.github.io/aeron-portfolio/ai/ 。重新建置主站時請保留這個資料夾。開賣前三個頁面都有 `noindex`，確認內容後再刪掉。

## AI 產品銷售版（`shop` 分支，還沒上線）

- `ai/`：網站。價格、名額、收款碼和開賣開關都在 `ai/plans.js`。
- `functions/`：訂單、電子報和後台的伺服器程式（Cloudflare Pages Functions）。
- `schema.sql`：D1 資料表。
- 後台在 `/admin/`，密碼是環境變數 `ADMIN_KEY`（至少 16 字）。新付款通知可選填 `NOTIFY_WEBHOOK`（Discord webhook）。

上線步驟：
1. 在 Cloudflare 建 D1 資料庫 `aeron-shop`，把 id 填進 `wrangler.toml`，執行 `npx wrangler d1 execute aeron-shop --remote --file=schema.sql`。
2. 建 Pages 專案並連到這個 repo 的 `shop` 分支，不用建置指令，輸出資料夾 `ai`。
3. 設定 `ADMIN_KEY`。不要把密碼、安裝檔或發碼工具放進這個公開 repo。
4. 放入街口收款碼圖片，填 `plans.js` 的 `qr`。沒填之前不能成立訂單。
5. 確認內容後，刪掉各頁的 `noindex`（`admin` 和 `404` 保留）。

本機測試：`.dev.vars` 放 `FORCE_OPEN=1` 和 `ADMIN_KEY=...`，執行 `npx wrangler pages dev`。
