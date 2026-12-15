# 內在惡搞小怪物｜第一版

這是一個可部署到 Vercel 的純前端趣味性格測驗網站。

## 功能
- 8 道情境題、8 種怪物結果
- 繁體中文／英文切換
- 測驗進度、結果性格描述與三項趣味指數
- 分享結果（支援的瀏覽器會開啟系統分享；其他情況複製文字）
- 下載怪物身分卡 PNG
- 不需登入、不使用資料庫、不儲存個人作答資料

## 本機預覽
需要先安裝 Node.js（建議 LTS）。
在專案資料夾開啟終端機，依序執行：

```bash
npm install
npm run dev
```

終端機會顯示本機預覽網址，通常是 http://localhost:5173 。

## 部署到 Vercel（新專案）
1. 將整個資料夾上傳到新的 GitHub repository。
2. 登入 Vercel，選擇 **Add New → Project**。
3. 匯入剛剛的 GitHub repository。
4. Framework Preset 選 **Vite**。
5. Build Command：`npm run build`
6. Output Directory：`dist`
7. 按 **Deploy**。

本專案沒有環境變數需求。之後修改 GitHub 檔案並 push，Vercel 會自動重新部署。

## 注意
- 此網站是娛樂性格測驗，不是心理診斷或專業評估。
- Google Fonts 使用線上字型服務；若無法連線，會自動使用系統字型。
- 分享與下載功能依瀏覽器支援程度運作。
