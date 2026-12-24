# Aeron 短影音作品集

網站：https://aeron0511.github.io/aeron-portfolio/

- `main`：建置好的靜態網站（GitHub Pages 從這裡發布）
- `source`：原始碼（TanStack Start + Vite）。重新建置：`npm ci && PAGES_BASE=/aeron-portfolio/ npx vite build`，再把 `.output/public` 內容放回 `main`


## 子頁面

- `leslie/`：Leslie 影片剪輯作品集（純靜態，不在 `source` 裡）。網址：https://aeron0511.github.io/aeron-portfolio/leslie/ 。重新建置主站時請保留這個資料夾。
