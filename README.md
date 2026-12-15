# 內在惡搞小怪物｜第二版

這是一個可部署到 Vercel 的純前端趣味性格測驗網站。

## 第二版更新
- 將結果卡改為鮮豔純色、粗黑白邊大字、手作醜萌布偶風格。
- 新增 8 隻原創怪物布偶插畫（本機圖片，不需外部圖片服務）。
- 保留 8 道情境題、8 種怪物結果、中英切換、分享與 PNG 下載。
- 不需登入、不使用資料庫、不儲存個人作答資料。

## 本機預覽
需要先安裝 Node.js（建議 LTS）。在專案資料夾開啟終端機，依序執行：

```bash
npm install
npm run dev
```

## 部署到 Vercel
1. 將整個資料夾內容上傳到 GitHub repository。
2. Vercel Framework Preset 選 **Vite**。
3. Build Command：`npm run build`
4. Output Directory：`dist`

本專案入口檔為根目錄的 `main.jsx`，`index.html` 已設定載入 `/main.jsx`。請保留 `public/monsters/` 裡的 8 張 WebP 圖片。

## 注意
- 此網站是娛樂性格測驗，不是心理診斷或專業評估。
- 分享與下載功能依瀏覽器支援程度運作。
