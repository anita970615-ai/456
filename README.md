# 文創系系網

一頁式響應式系所網站，包含系所介紹、歷屆作品搜尋/篩選、榮譽牆與系上日常。無需安裝套件或建置步驟。

## 本機預覽

直接用瀏覽器開啟 `index.html`，或在專案目錄啟動任何靜態檔案伺服器。

## 發佈到 GitHub

1. 在 GitHub 建立空白 repository。
2. 在此資料夾執行：

   ```bash
   git init
   git add .
   git commit -m "Build cultural creative department website"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<repository>.git
   git push -u origin main
   ```

## 部署到 Render

1. 登入 Render，選 **New + → Static Site** 並連接上述 GitHub repository。
2. Render 會讀取 `render.yaml`；發布目錄為專案根目錄，沒有建置指令。
3. 建立服務後即可使用 Render 提供的 `onrender.com` 網址。之後推送到 `main` 會自動部署。

也可以使用 Render Blueprint，由 `render.yaml` 建立 Static Site。

## 更新系所資料

- 作品資料與類別在 `script.js` 的 `works` 陣列。
- 榮譽牆目前是展示用範例，請在 `index.html` 更新獲獎年份、作品與學生姓名。
- 系名、校名、聯絡信箱、統計數字目前採通用示範內容，上線前請改成實際資料。
- 圖片使用 Unsplash 遠端圖片；若要長期正式使用，可替換成已取得授權的系所圖片。
