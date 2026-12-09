# 🎀 粉紅醫護展覽公告板（國內外自動更新版）

專為 **輔具**、**長照**、**遠距醫療** 與 **智慧醫療** 四大領域打造的國內外展覽公告網站（期末作業專案），採用可愛粉紅色系設計，並透過 **GitHub Actions + GitHub Pages** 實現**免手動維護、每日自動更新與發布**。

## ✨ 網站核心特色

1. **僅收錄國內外正式展覽資訊**
   - 嚴格過濾非展覽類新聞與廣告，僅保留台灣國內與國際大型醫療／照護／輔具展覽公告。
   - 支援查看展覽日期、城市與場館、主辦單位、主題標籤與官網連結。
2. **全自動更新機制（不用手動更新）**
   - 透過 `.github/workflows/update-expos.yml` 每天自動執行 `scripts/update-expos.mjs`：
     - 自動巡檢各大展覽官方網站連線狀態，並解析官網內含之 `application/ld+json`（`Event` Schema）最新展期。
     - 自動抓取公開台灣文化部藝文展覽 Open Data（`cloud.culture.tw`）與 Google News RSS，以白名單關鍵字過濾出**僅限展覽／博覽會公告**之最新資訊並自動分類貼標。
     - 自動寫回 `data/expos.json` 並推送至 `main` 分支，同時觸發 GitHub Pages 自動重新部署。
3. **多維度即時篩選功能**
   - **主題複選**：`🦽 輔具`、`🏡 長照`、`📡 遠距醫療`、`🤖 智慧醫療`
   - **地區切換**：全部地區 / 🇹🇼 國內展覽（台灣） / 🌍 國外展覽（國際）
   - **展期狀態**：即將登場（自動顯示倒數天數）、展期進行中、已結束（歷屆參考）
   - **年份與月份篩選** + **關鍵字即時搜尋** + **卡片牆／時程表雙模式切換**
   - **實用小工具**：一鍵匯出 `.ics` 行事曆檔案、一鍵複製展覽資訊。

## 📁 專案架構

```text
healthcare-expo-board/
├── .github/
│   └── workflows/
│       ├── update-expos.yml   # 每日定時執行爬蟲並自動 Commit 更新 data/expos.json
│       └── deploy-pages.yml   # 自動部署靜態網頁至 GitHub Pages
├── data/
│   └── expos.json             # 展覽公告資料庫與最近自動更新摘要
├── scripts/
│   ├── app.js                 # 前端篩選、倒數天數計算、行事曆匯出邏輯
│   └── update-expos.mjs       # Node.js 自動巡檢與展覽公告擷取腳本（零外部套件相依）
├── styles/
│   └── main.css               # 可愛粉紅色系介面樣式
├── index.html                 # 網站主頁
└── package.json
```

## 🚀 本機執行方式

```bash
# 1. 手動測試執行一次自動更新腳本
node scripts/update-expos.mjs

# 2. 啟動本機靜態網頁伺服器預覽
npx serve .
```
