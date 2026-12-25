# 組織行為量化研究方法｜博士生研讀與未來授課互動平台

專為**組織行為學（Organizational Behavior, OB）博士生**設計的系統化研究方法講義與互動複習平台，從基礎理論建構到進階潛在交互、測量恆等性、縱貫面板與多層次 SEM，並整合 **R（`lavaan`, `measureQ`, `modsem`, `MEI`, `LOOP`, `mccimm`, `momo`）與 Mplus** 雙線實作。

---

## 一、平台六大核心模組

| 模組 | 內容精華 |
|---|---|
| **📖 講義精讀（18 章）** | 工具先修（R/Mplus/安裝）→ 入門（研究問題/概念定義/設計抽樣/量表內容效度/CMV/控制變數/SPAR-4-SLR）→ 中階（SEM 與模型識別/CFA/measureQ/中介/調節 LMS-QML-SAM/調節式中介與三向交互/**10B 調節圖與 JN 圖作圖實戰**）→ 進階（ME/I 與二階因素/縱貫 LGCM-CLPM-RI-CLPM/多層次與 ESM/APA 7th 相關係數表、CFA 比較表、六大研究架構公式與 AMJ Canvas）。**全站融入生活白話比喻、逐步數值算演、多幅原創 SVG 圖解與「🎓 授課備課提示」一鍵開關**！ |
| **🤖 問答導覽助手** | 離線自然語言問答引擎：直接輸入如「何謂 SEM」、「模型識別與自由度為什麼重要」、「我要怎麼用 R 做跨層次研究」、「Mplus 怎麼寫 Model 7」，即時給出精煉答案＋程式碼，並一鍵跳轉至對應章節、互動實驗室、語法庫與論文 DOI！ |
| **🧪 互動實驗室（13 個）** | 選方法小幫手、測量誤差衰減、Colquitt (2019) 內容效度 $p_{sa}/c_{sv}$、控制變數三情境（Confounder/Suppressor/Collider）、**模型識別（df）與潛在變數尺度設定實驗室**、SEM 適配計算器、CR/AVE 計算器、即時 Bootstrap vs Sobel 模擬器、Simple Slope & Johnson-Neyman 繪圖器、條件間接效果 & IMM、ME/I $\Delta\text{CFI}$ 決策器、ICC(1)/ICC(2)/$r_{wg(j)}$ 與 R↔Mplus 語法翻譯器。 |
| **📚 文獻知識庫（62 篇｜41 篇深度白話導讀）** | 完整彙整熊欣華教授課綱與 Gordon Cheung（2025、2026/06、2026/12 工作坊）指定方法論經典、套件文獻與實證範例。**41 篇最核心文獻皆附四段式「白話深度導讀」（一句話看懂・解決痛點・原文實例・課堂延伸）**，直接嵌於每章章末可展開卡片與文獻庫中，並附直達 **DOI / Google Scholar** 連結。 |
| **💻 R / Mplus 語法庫** | 語法運算子速查表＋可直接複製之 R 與 Mplus 雙語實戰範本（附逐行 Mplus 語法說明）＋獨立「**📘 Mplus 語法完全解析**」專區（六大鐵則、九大核心符號、熊老師 Models 1–11 逐一拆解與常見報錯急救表）。 |
| **🔤 中英詞彙表（87 條）** | 依字母與主題篩選之中英專有名詞辭典，含縮寫、精簡定義與直達章節按鈕。 |
| **📝 測驗與翻卡（47 題＋24 卡）** | 完整收錄熊老師四次小考詳解＋Gordon SEM 進階題庫（附自動錯題複習本）＋24 張互動翻牌卡。 |

---

## 二、本機開啟方式

- 直接雙擊 **`點我開啟研究方法平台.bat`**，或以 Chrome / Edge 開啟 `index.html` 即可離線使用（所有進度、書籤與錯題本自動存於瀏覽器 `localStorage`）。

---

## 三、未來新上課如何輕鬆擴充內容？

本平台採完全模組化架構，所有資料都在 `data/` 資料夾，修改後存檔重新整理即刻生效：

- **新增講義章節**：於 `data/chapters_advanced.js` 陣列尾端追加新章節物件（或新增 `data/chapters_part4.js` 並在 `index.html` 引入，引擎已預留 `window.OB_CHAPTERS_PART4` 接口）。
- **新增課堂提及之論文**：打開 `data/papers.js`，複製任一物件貼到陣列尾端，填入 `id, cite, title, journal, topic, source, type, chapters, doi, question, findings, takeaway`。
- **新增 R / Mplus 語法範本**：於 `data/code_templates.js` 追加物件。
- **新增中英專有名詞**：於 `data/glossary.js` 追加一條記錄。
- **新增考題或翻牌卡**：於 `data/quizzes.js` 追加。

---

## 四、發佈到 GitHub Pages（手機／平板／課堂隨時檢視）

待你完成內容檢視與調整後，推薦為本研究方法平台建立獨立公開 Repository（例如 `ob-research-methods`）：

```powershell
cd "g:\我的雲端硬碟\★★★台灣大學新生活\雜七雜八_黑曜石\2027_antigrav\ob_research_methods_hub"
git init
git add .
git commit -m "Initial OB Quantitative Research Methods Interactive Hub"
git branch -M main
git remote add origin https://github.com/<你的GitHub帳號>/ob-research-methods.git
git push -u origin main
```

1. 進入 GitHub Repository → **Settings** → **Pages**。
2. **Source** 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 **Save**。
3. 約 1–2 分鐘後即可透過 `https://<你的GitHub帳號>.github.io/ob-research-methods/` 隨時開啟並加入手機主畫面。
