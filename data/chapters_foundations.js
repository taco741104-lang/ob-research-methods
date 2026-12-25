/* ==========================================================================
   Track 0 (工具先修) & Track 1 (入門：研究邏輯、設計、測量、控制與文獻回顧)
   Chapters: c00, cpre, csetup, c01, c02, c03, c04, c05
   ========================================================================== */

window.OB_CHAPTERS_PART1 = [
  {
    id: "c00",
    num: "00",
    level: "l0",
    levelLabel: "總覽",
    group: "工具與先修 · Foundations & Setup",
    title: "導覽：組織行為量化研究的精髓地圖",
    en: "Overview: The Essence & Architecture of Quantitative OB Research",
    source: "整合依據：國立臺灣大學 熊欣華教授《組織行為研究法》（114-2，單元 01–12）× Gordon W. Cheung（張偉雄）教授《SEM 系列工作坊》（2025、2026/06、2026/12）× 兩門課完整指定文獻",
    papers: ["podsakoff2016", "cheung2024", "cheung2021", "cheung2026mei", "dorobantu2024"],
    body: `
<div class="key-box">
  <h4>核心精髓（一句話貫穿所有方法）</h4>
  <p style="margin:0">量化研究是在<strong>「有測量誤差（measurement error）、有抽樣誤差（sampling error）、有替代解釋（alternative explanations）」</strong>的真實世界裡，替一個理論命題尋找站得住腳的實證證據。兩位老師教授的所有工具與統計程序，本質上都在對抗這三種誤差之一：</p>
  <ul>
    <li><strong>處理測量誤差</strong> → 構念定義、量表發展與內容效度、信度（CR / ω<sub>H</sub>）、CFA、AVE、SEM、測量恆等性（ME/I）、信度校正單一指標（RCS / RCSI）（第 03、07、11 章）</li>
    <li><strong>處理抽樣誤差</strong> → 統計檢定力（statistical power）、拔靴法（bootstrapping）、蒙地卡羅信賴區間（Monte Carlo CI / MCCIMM / momo）、抽樣分配偏斜校正（第 02、06、08、10 章）</li>
    <li><strong>處理替代解釋</strong> → 因果三條件、實驗隨機分派、時間落差設計、審慎控制變數、縱貫個體內拆解（RI-CLPM）、多層次拆解（MSEM）（第 01、02、04、12、13 章）</li>
  </ul>
</div>

<h3>全平台學習與授課地圖<span class="en">Curriculum Roadmap</span></h3>
<p>這份講義同時服務兩種角色：<strong>博士生精熟研讀（Research Foundation）</strong>與<strong>未來研究方法授課備課（Teaching Blueprint）</strong>。點選下方任一張卡片可直接跳至該章節：</p>
<div class="map-grid">
  <button type="button" class="map-card" data-jump-ch="cpre"><span class="t">先修 · R / RStudio 與 Mplus</span><span class="d">兩套軟體的學術分工、RStudio 四窗格、Mplus .inp 結構與 .out 判讀 SOP</span></button>
  <button type="button" class="map-card" data-jump-ch="csetup"><span class="t">安裝 · 環境建置與套件驗證</span><span class="d">R 4.x、CRAN、Gordon 套件（measureQ / MEI / LOOP / mccimm / momo）、免 Rtools 裝法</span></button>
  <button type="button" class="map-card" data-jump-ch="c01"><span class="t">01 · 研究問題、理論與因果</span><span class="d">好問題＝重要性＋缺口、Podsakoff (2016) 概念定義、中介 vs 調節、因果三條件</span></button>
  <button type="button" class="map-card" data-jump-ch="c02"><span class="t">02 · 研究設計、實驗與抽樣</span><span class="d">內外效度取捨、田野實驗（Eden, 2017）、機率抽樣、抽樣創新（Zickar &amp; Keith, 2023）</span></button>
  <button type="button" class="map-card" data-jump-ch="c03"><span class="t">03 · 測量誤差、量表與 CMV</span><span class="d">真分數衰減、反映性 vs 形成性、Hinkin 流程、Colquitt (2019) 內容效度、CMV 補救</span></button>
  <button type="button" class="map-card" data-jump-ch="c04"><span class="t">04 · 控制變數的科學使用</span><span class="d">混淆、抑制、碰撞變數（Collider）模擬、Bernerth &amp; Aguinis 決策樹、Becker 報告準則</span></button>
  <button type="button" class="map-card" data-jump-ch="c05"><span class="t">05 · 系統性文獻回顧</span><span class="d">SPAR-4-SLR 三階段流程（Paul et al., 2021）與 TCCM 理論整合分析框架</span></button>
  <button type="button" class="map-card" data-jump-ch="c06"><span class="t">06 · SEM 核心與模型適配</span><span class="d">共變矩陣配適、自由度識別、CFI/RMSEA/SRMR 鐵則、MLR、FIML 與 MI 修正倫理</span></button>
  <button type="button" class="map-card" data-jump-ch="c07"><span class="t">07 · CFA、信效度與 measureQ</span><span class="d">四步驟不能跳、CR / ω<sub>H</sub> / AVE / 區辨效度、Cheung et al. (2024) 90% CI 判準</span></button>
  <button type="button" class="map-card" data-jump-ch="c08"><span class="t">08 · 中介效果與拔靴檢定</span><span class="d">a×b 非常態分配、為何淘汰 Baron &amp; Kenny 與 Sobel、Bootstrap vs MCCIMM</span></button>
  <button type="button" class="map-card" data-jump-ch="c09"><span class="t">09 · 調節、JN、LMS、QML 與 SAM</span><span class="d">中心化迷思、Simple Slopes、Johnson-Neyman、Gardner 分類、modsem (LMS/QML) 與 lavaan SAM</span></button>
  <button type="button" class="map-card" data-jump-ch="c10"><span class="t">10 · 調節式中介與三向交互</span><span class="d">Model 7 / 14 推導、IMM = a₃b、三向交互作用、RCS-LMS 與 momo / mccimm</span></button>
  <button type="button" class="map-card" data-jump-ch="c10b"><span class="t">10B · 調節圖與 JN 圖作圖實戰</span><span class="d">四個畫圖點推導、Excel/Dawson、R interactions/modsem ggplot2 期刊黑白線圖與 Johnson-Neyman 圖</span></button>
  <button type="button" class="map-card" data-jump-ch="c11"><span class="t">11 · 測量恆等性（ME/I）</span><span class="d">Configural → Metric → Scalar、ΔCFI ≥ −.01、效果編碼、MEI 套件與二階因素恆等性</span></button>
  <button type="button" class="map-card" data-jump-ch="c12"><span class="t">12 · 縱貫面板模型與 LOOP</span><span class="d">流失偏誤、LGCM、CLPM (lag 1/2)、RI-CLPM、LGCMSR vs ALT 模型選擇樹</span></button>
  <button type="button" class="map-card" data-jump-ch="c13"><span class="t">13 · 多層次、聚合與 MSEM</span><span class="d">ICC(1)/ICC(2)/rwg(j)、Chan 團隊構念、中心化、MLM vs MSEM、ESM 與 lavaan 跨層</span></button>
  <button type="button" class="map-card" data-jump-ch="c14"><span class="t">14 · Results 撰寫、表格與公式大全</span><span class="d">APA 7th 相關係數表、CFA 替代模型比較表、六大架構數學方程式推導、AMJ Canvas 與中英模板</span></button>
</div>

<h3>本平台如何同時作為「研究手冊」與「授課教案」<span class="en">Dual-Purpose Design</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>使用情境</th><th>建議操作方式</th></tr></thead>
  <tbody>
    <tr><td><strong>博士生系統精讀 / 資格考複習</strong></td><td>依序從 01 讀到 14，每章先讀「本章核心能力」、動手玩嵌入式互動實驗室、完成章末自我檢查，並到「測驗與翻卡」刷熊老師四次小考與 Gordon 精熟題。</td></tr>
    <tr><td><strong>論文投稿 / 資料分析速查</strong></td><td>直接按上方搜尋欄輸入關鍵字（例如 <code>IMM</code>、<code>SAM</code>、<code>rwg</code>、<code>Model 7</code>），或開啟「💻 R / Mplus 語法庫」複製附中文註解的程式碼與「🧪 互動實驗室」的選方法小幫手。</td></tr>
    <tr><td><strong>未來開設《研究方法》課程備課</strong></td><td>保持右上角 <strong>「🎓 授課提示：開」</strong>，每章紫色方塊皆整理了「授課切入點、板書推導建議與碩博生最常犯的概念誤區」，互動實驗室也可直接投影到課堂上拉動滑桿示範。</td></tr>
    <tr><td><strong>後續新上課內容持續擴充</strong></td><td>本平台所有章節、文獻與語法皆存在獨立的 <code>data/*.js</code> 模組檔中；未來參加新工作坊（如 2026/12 工作坊實作筆記）只需在對應 <code>data/*.js</code> 追加條目即可無痛升級。</td></tr>
  </tbody>
</table></div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：第一堂課如何幫學生建立方法論大局觀？</h4>
  <ul>
    <li>不要一開始就丟公式！用「<strong>三種誤差（測量誤差、抽樣誤差、替代解釋）</strong>」作為整學期的鷹架（scaffold），之後每教一個新統計技術，都回頭指認「它解決的是哪一種誤差」。</li>
    <li>引用 Gordon Cheung 教授反覆強調的金句：「<strong>方法不是論文的裝飾品，而是理論貢獻的護城河</strong>（Methodology is not window dressing; it is part of your theoretical contribution）。」</li>
  </ul>
</div>
`
  },
  {
    id: "cpre",
    num: "先修",
    level: "l0",
    levelLabel: "工具先修",
    group: "工具與先修 · Foundations & Setup",
    title: "先修：R、RStudio 與 Mplus 上手指南",
    en: "Prerequisites: Working fluently in R, RStudio and Mplus",
    source: "依據：Gordon Cheung「NTU SEM Workshops Installation Instructions」、SEM 入門 Day 3 上午；熊欣華《Mplus 模型分析範例教材》；本機實測（Windows 11, R 4.6.1, lavaan 0.7-3, Mplus 8.3）",
    papers: ["rosseel2023", "gana2019"],
    body: `
<div class="key-box">
  <h4>本章要能說明與做到的事</h4>
  <ul>
    <li>分清 <strong>R</strong>（統計程式語言, statistical programming language）與 <strong>RStudio</strong>（整合開發環境, Integrated Development Environment, IDE）：兩者都要安裝，日常只開啟 RStudio。</li>
    <li>建立 R 的黃金習慣：套件（package）只需 <code>install.packages()</code> 安裝一次，但每次開啟新工作階段（session）都必須在腳本最上方 <code>library()</code> 載入。</li>
    <li>掌握 <strong>Mplus</strong> 的輸入檔（<code>.inp</code>）八大區塊結構與輸出檔（<code>.out</code>）六步判讀順序，避免讀錯資料或忽略未收斂（non-convergence）警告。</li>
    <li>理解 R（<code>lavaan</code> 生態系）與 Mplus 在組織行為研究中的互補分工，能流暢地用 <code>MplusAutomation</code> 或 <code>write.table()</code> 在兩者之間交換資料。</li>
  </ul>
</div>

<h3>為什麼組織行為博士生兩套軟體都要會？<span class="en">Why Both R and Mplus?</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>比較面向</th><th>R + <code>lavaan</code> 生態系</th><th>Mplus</th></tr></thead>
  <tbody>
    <tr><td>授權與成本</td><td>免費、開源（open-source）</td><td>商業付費授權（學生版較優惠；試用版有變數上限）</td></tr>
    <tr><td>方法前沿速度</td><td>極快；學者直接發佈專用套件（<code>measureQ</code>, <code>MEI</code>, <code>modsem</code>, <code>LOOP</code>, <code>mccimm</code>, <code>momo</code>）</td><td>穩定成熟，但新演算法常須等待大版本更新</td></tr>
    <tr><td>核心強項</td><td>資料清整、視覺化（<code>ggplot2</code>）、自動化報表、最新測量恆等性與潛在交互套件</td><td>多層次隨機斜率（<code>TYPE = TWOLEVEL RANDOM</code>）、LMS 潛在交互（<code>XWITH</code>）、貝氏估計（<code>BAYES</code>）與混合模型（LPA/LCA）語法極簡潔</td></tr>
    <tr><td>課程對應</td><td>Gordon Cheung 2025 / 2026（含 12 月工作坊）全程主軸</td><td>熊欣華老師全學期示範與期末考語法題；Gordon 2025 多層次與 LMS</td></tr>
  </tbody>
</table></div>

<h3>RStudio 四大窗格互動導覽<span class="en">The Four Panes of RStudio</span></h3>
<p>點擊下方窗格查看各自的功能與教學重點：</p>
<div class="panes-grid" data-panes-widget>
  <button type="button" data-pane-key="src" class="on"><b>① Source（左上・腳本編輯器）</b>撰寫、註解與儲存 <code>.R</code> 程式碼</button>
  <button type="button" data-pane-key="env"><b>② Environment / History（右上）</b>檢視記憶體物件與資料框</button>
  <button type="button" data-pane-key="con"><b>③ Console（左下・主控台）</b>實際執行運算與顯示結果</button>
  <button type="button" data-pane-key="files"><b>④ Files / Plots / Packages / Help（右下）</b>檔案目錄、圖表、套件與說明文件</button>
</div>
<div class="verdict ok" data-panes-output></div>

<h4>R 必備快捷鍵與資料篩檢（Data Screening）</h4>
<div class="table-wrap"><table>
  <thead><tr><th>常用操作</th><th>快捷鍵 / 指令</th><th>實務提醒</th></tr></thead>
  <tbody>
    <tr><td>執行單行或反白區段</td><td><kbd>Ctrl</kbd> + <kbd>Enter</kbd></td><td>永遠寫在 Source 檔，不要在 Console 打長程式</td></tr>
    <tr><td>指派運算子（assignment）</td><td><code>&lt;-</code>（<kbd>Alt</kbd> + <kbd>-</kbd>）</td><td>如 <code>fit &lt;- cfa(model, data = d)</code></td></tr>
    <tr><td>整段註解 / 取消註解</td><td><code>#</code>（<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>）</td><td>養成寫清楚研究假設與變數意義的註解習慣</td></tr>
    <tr><td>匯入 CSV / Excel / SPSS</td><td><code>read.csv()</code> / <code>openxlsx::read.xlsx()</code> / <code>haven::read_sav()</code></td><td>讀入 SPSS 檔後建議 <code>haven::zap_labels(d)</code> 清除值標籤干擾</td></tr>
    <tr><td>篩檢遺漏與異常值</td><td><code>str(d)</code>、<code>summary(d)</code>、<code>colMeans(is.na(d))</code>、<code>naniar::mcar_test(d)</code></td><td>確認 5 點量表未誤混入 9 或 -99 等遺漏代碼；反向題（reverse-coded items）是否已反轉</td></tr>
  </tbody>
</table></div>

<div class="trap-box">
  <h4>Windows 路徑與中文檔名陷阱</h4>
  <ul>
    <li>R 字串中的反斜線 <code>\\</code> 是跳脫字元（escape character）：直接貼 <code>"G:\\我的雲端硬碟\\data.csv"</code> 會報錯，請改為正斜線 <code>"G:/我的雲端硬碟/data.csv"</code>。</li>
    <li>Mplus 與部分底層 C++ 函式不支援中文路徑，分析專案資料夾建議放在純英文短路徑（例如 <code>D:/OB_SEM/</code>）。</li>
  </ul>
</div>

<h3>認識 Mplus 輸入檔結構與輸出判讀 SOP<span class="en">Mplus Architecture &amp; Output Inspection</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>指令區塊（Command）</th><th>核心功能</th><th>最常用關鍵字</th></tr></thead>
  <tbody>
    <tr><td><code>TITLE:</code></td><td>分析標題（可省略但不建議）</td><td>自由文字描述模型版本</td></tr>
    <tr><td><code>DATA:</code></td><td>指定資料檔與格式</td><td><code>FILE = obd1.dat;</code>（<strong>不可含欄位標題列</strong>）</td></tr>
    <tr><td><code>VARIABLE:</code></td><td>命名全部欄位並宣告本次變數角色</td><td><code>NAMES</code>, <code>USEVARIABLES</code>, <code>MISSING = ALL (-999);</code>, <code>GROUPING</code>, <code>CLUSTER</code>, <code>WITHIN</code>, <code>BETWEEN</code></td></tr>
    <tr><td><code>DEFINE:</code></td><td>資料轉換、中心化與交互項建構</td><td><code>CENTER x (GRANDMEAN);</code>, <code>CENTER x (GROUPMEAN);</code>, <code>xz = x*z;</code>, <code>xm = CLUSTER_MEAN(x);</code></td></tr>
    <tr><td><code>ANALYSIS:</code></td><td>指定模型類型、估計法與重抽</td><td><code>TYPE = GENERAL / TWOLEVEL / TWOLEVEL RANDOM / RANDOM;</code>, <code>ESTIMATOR = ML / MLR;</code>, <code>BOOTSTRAP = 5000;</code>, <code>ALGORITHM = INTEGRATION;</code></td></tr>
    <tr><td><code>MODEL:</code></td><td>測量模型與結構模型核心語法</td><td><code>BY</code>（測量）, <code>ON</code>（迴歸）, <code>WITH</code>（共變）, <code>[x]</code>（截距/平均）, <code>@</code>（固定值）, <code>(a1)</code>（參數標籤）, <code>|</code>（隨機斜率/成長/XWITH）</td></tr>
    <tr><td><code>MODEL CONSTRAINT:</code></td><td>計算間接效果、差異檢定與 IMM</td><td><code>NEW(ind imm diff); ind = a*b;</code></td></tr>
    <tr><td><code>OUTPUT:</code></td><td>要求額外統計量與信賴區間</td><td><code>SAMPSTAT STDYX MODINDICES(10) CINTERVAL(BCBOOTSTRAP) TECH1;</code></td></tr>
  </tbody>
</table></div>

<h4>讀 Mplus <code>.out</code> 檔案的六步標準程序（SOP）</h4>
<ol class="steps-list">
  <li><div><strong>確認語法解析成功：</strong>尋找 <code>INPUT READING TERMINATED NORMALLY</code>。若見 <code>*** ERROR</code>，檢查是否漏掉分號 <code>;</code>、單行超過 90 字元或變數名拼錯。</div></li>
  <li><div><strong>逐條檢查警告（WARNING）：</strong>空模型（null model）提示變數無關屬正常；但若出現 <code>not positive definite</code> 或負殘差變異（Heywood case），絕不可忽略。</div></li>
  <li><div><strong>核對 <code>SUMMARY OF ANALYSIS</code>：</strong>檢查樣本數（Number of observations）與群組數（Number of clusters）是否正確，常可立刻抓出「誤把標題列讀成第一筆資料」的錯誤。</div></li>
  <li><div><strong>確認模型收斂：</strong>必須看到 <code>THE MODEL ESTIMATION TERMINATED NORMALLY</code>，否則後面任何估計值皆無效。</div></li>
  <li><div><strong>檢視 <code>MODEL FIT INFORMATION</code>：</strong>依序看 χ²(df)、CFI、TLI、RMSEA（含 90% CI）、SRMR。</div></li>
  <li><div><strong>判讀 <code>MODEL RESULTS</code>：</strong>四欄為 <code>Estimate</code>、<code>S.E.</code>、<code>Est./S.E.</code>（z 值）、<code>Two-Tailed P-Value</code>；標準化係數看 <code>STDYX</code>；自訂間接效果看 <code>New/Additional Parameters</code>。</div></li>
</ol>

<div class="code-head"><span>R ↔ Mplus 資料無痛銜接語法</span><button type="button" class="copy-btn">複製</button></div>
<pre><code># 方法 1：手動匯出無標題列 .dat 檔（最穩定）
write.table(d, "mydata.dat", row.names = FALSE, col.names = FALSE, na = "-999")
cat(names(d))  # 複製印出的欄位名貼到 Mplus 的 NAMES = 區塊

# 方法 2：使用 MplusAutomation 套件自動準備資料並從 R 呼叫 Mplus
library(MplusAutomation)
prepareMplusData(d, "mydata.dat")
runModels("cfa_model.inp")
res &lt;- readModels("cfa_model.out")
res$summaries[, c("ChiSqM_Value", "ChiSqM_DF", "CFI", "TLI", "RMSEA_Estimate", "SRMR")]</code></pre>

<div class="instructor-box">
  <h4>🎓 授課備課提示：帶初學者跨過 Mplus 第一道牆</h4>
  <ul>
    <li>碩士生第一次跑 Mplus 失敗率最高的三大原因：<strong>(1) 忘記分號 <code>;</code>、(2) CSV 忘記刪除欄位名稱列、(3) 在 <code>DEFINE:</code> 創造了新變數卻忘記列在 <code>USEVARIABLES</code> 最後</strong>。第一堂實作課直接故意示範這三個報錯訊息，能幫全班省下數小時排錯時間！</li>
    <li>提醒學生：在 <code>.out</code> 檔按 Ctrl+F 搜尋 <code>ERROR</code> 時，會搜到 <code>RMSEA (Root Mean Square Error Of Approximation)</code>，別被嚇到。</li>
  </ul>
</div>
`
  },
  {
    id: "csetup",
    num: "安裝",
    level: "l0",
    levelLabel: "工具先修",
    group: "工具與先修 · Foundations & Setup",
    title: "安裝指南：從零建置 R、Gordon 套件與 Mplus 環境",
    en: "Installation Guide: R, RStudio, CRAN, Gordon Cheung's GitHub Packages (2026/12 Updated) & Mplus",
    source: "依據：2026 SEM Workshop Descriptions.pdf（2026 年 12 月最新清單，新增 momo 套件）；NTU SEM Workshops 2026 安裝說明；本機 Windows 11 實測安裝紀錄",
    papers: ["cheung2024", "cheung2026mei", "slupphaug2024"],
    body: `
<div class="key-box">
  <h4>完整環境建置清單（含 2026 年 12 月工作坊最新套件）</h4>
  <ul>
    <li>安裝順序：<strong>1. R → 2. RStudio Desktop → 3. (選用) Rtools → 4. CRAN 套件 → 5. Gordon Cheung GitHub 套件（<code>measureQ</code>, <code>MEI</code>, <code>momo</code>, <code>LOOP</code>, <code>mccimm</code>）→ 6. Mplus</strong>。</li>
    <li>2026 年 12 月最新異動：Gordon 教授新增 <strong><code>momo</code></strong> 套件（<code>pak::pak("gche935/momo")</code>）用於調節與調節式中介之 Monte Carlo 模擬與視覺化，並強化 <code>modsem</code>（QML 估計法）與 <code>lavaan</code>（SAM 估計法）。</li>
  </ul>
</div>

<h3>一、核心軟體與下載來源<span class="en">Core Software Checklist</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>順序</th><th>軟體 / 工具</th><th>官方下載點</th><th>必要性</th><th>說明</th></tr></thead>
  <tbody>
    <tr><td class="num">1</td><td><strong>R</strong>（最新版 4.4+ / 4.6+）</td><td><a href="https://cran.r-project.org/bin/windows/base/" target="_blank" rel="noopener">CRAN Windows Base ↗</a></td><td class="pass">必要</td><td>先裝 R，再用預設路徑即可</td></tr>
    <tr><td class="num">2</td><td><strong>RStudio Desktop</strong></td><td><a href="https://posit.co/download/rstudio-desktop/" target="_blank" rel="noopener">Posit RStudio ↗</a></td><td class="pass">強烈建議</td><td>會自動偵測已安裝的 R 版本</td></tr>
    <tr><td class="num">3</td><td><strong>Rtools</strong>（對應 R 主版本）</td><td><a href="https://cran.r-project.org/bin/windows/Rtools/" target="_blank" rel="noopener">CRAN Rtools ↗</a></td><td class="mid">建議安裝</td><td>從 GitHub 編譯安裝套件時 <code>pak</code> 常要求檢查 Rtools</td></tr>
    <tr><td class="num">4</td><td><strong>Mplus</strong>（8.x 正式版）</td><td><a href="https://www.statmodel.com/" target="_blank" rel="noopener">statmodel.com ↗</a></td><td class="mid">多層次/熊課必要</td><td>若無授權可先用 Demo 版練習小模型</td></tr>
  </tbody>
</table></div>

<h3>二、安裝 CRAN 核心套件（含 2026/12 工作坊必備）<span class="en">Installing CRAN Packages</span></h3>
<div class="code-head"><span>R · 一次安裝全部 CRAN 套件</span><button type="button" class="copy-btn">複製</button></div>
<pre><code># 2026/12 Gordon SEM Workshop 官方指定 + 全講義實作必備
install.packages(c(
  "MASS", "semTools", "openxlsx", "lavaan", "modsem", "ggplot2", "devtools",
  "pak", "psych", "haven", "interactions", "lme4", "multilevel", "naniar", "MplusAutomation"
), dependencies = TRUE)</code></pre>

<h3>三、安裝 Gordon Cheung 教授 GitHub 套件（三種方法）<span class="en">Installing gche935 Packages</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>選擇適合你電腦環境的安裝方式</b>
    <div class="seg">
      <button type="button" class="on" data-tab="pak">方法 A：pak（官方推薦）</button>
      <button type="button" data-tab="notools">方法 B：免 Rtools 原始碼安裝</button>
      <button type="button" data-tab="verify">安裝驗證腳本</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="pak">
      <p>2026 年 12 月工作坊說明檔採用 <code>pak::pak()</code> 一行安裝，請確保已安裝對應版本的 Rtools：</p>
      <div class="code-head"><span>R · 官方 pak 指令</span><button type="button" class="copy-btn">複製</button></div>
<pre><code># 2026 年 12 月工作坊核心三套件
pak::pak("gche935/measureQ")   # 測量品質（CR, AVE, 區辨效度 90% CI）
pak::pak("gche935/MEI")        # 測量恆等性（跨組、縱貫、配對、多層次、二階因素）
pak::pak("gche935/momo")       # 調節與調節式中介（2026/12 新增）

# 2026 年 6 月工作坊縱貫與蒙地卡羅套件
pak::pak("gche935/LOOP")       # 縱貫面板（LGCM, CLPM, RI-CLPM, LGCMSR, ML）
pak::pak("gche935/mccimm")     # Monte Carlo CI for Moderated Mediation</code></pre>
    </div>
    <div data-pane="notools" hidden>
      <p>若 Windows 電腦未安裝 Rtools，<code>pak</code> 可能出現 <code>Could not find tools necessary to compile a package</code>。由於 <code>measureQ</code>、<code>MEI</code>、<code>LOOP</code> 等皆為純 R 程式碼，可用下列腳本繞過 Rtools 直接安裝：</p>
      <div class="code-head"><span>R · 免 Rtools 安裝腳本（本機已實測成功）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>options(repos = c(CRAN = "https://cloud.r-project.org"))
dl &lt;- file.path(tempdir(), "gh"); dir.create(dl, showWarnings = FALSE)
for (r in c("measureQ", "MEI", "LOOP", "momo", "mccimm")) {
  f &lt;- file.path(dl, paste0(r, ".tar.gz"))
  download.file(sprintf("https://github.com/gche935/%s/archive/HEAD.tar.gz", r),
                f, mode = "wb", quiet = TRUE)
  ex &lt;- file.path(dl, r); untar(f, exdir = ex)
  desc &lt;- read.dcf(list.files(ex, "^DESCRIPTION$", recursive = TRUE, full.names = TRUE)[1])
  fields &lt;- intersect(c("Depends", "Imports"), colnames(desc))
  deps &lt;- unlist(strsplit(paste(desc[, fields], collapse = ","), ","))
  deps &lt;- trimws(sub("[(].*$", "", gsub("\\n", " ", deps)))
  deps &lt;- setdiff(deps, c("", "R", rownames(installed.packages())))
  if (length(deps)) install.packages(deps)
  install.packages(f, repos = NULL, type = "source")
}</code></pre>
    </div>
    <div data-pane="verify" hidden>
      <p>跑完安裝後，執行以下驗證程式確認所有套件皆為 <code>TRUE</code>：</p>
      <div class="code-head"><span>R · 一鍵檢查全部套件版本</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>pkgs &lt;- c("lavaan", "semTools", "modsem", "MASS", "openxlsx", "ggplot2",
          "psych", "interactions", "lme4", "multilevel", "naniar",
          "measureQ", "MEI", "LOOP", "mccimm", "momo")
data.frame(
  package = pkgs,
  installed = sapply(pkgs, requireNamespace, quietly = TRUE),
  version = sapply(pkgs, function(p) tryCatch(as.character(packageVersion(p)), error = function(e) "未安裝"))
)</code></pre>
    </div>
  </div>
</div>

<h3>四、常見安裝錯誤速查表<span class="en">Troubleshooting</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>錯誤訊息</th><th>原因</th><th>解法</th></tr></thead>
  <tbody>
    <tr><td><code>there is no package called 'xxx'</code></td><td>相依套件未安裝或裝錯路徑</td><td>先執行 <code>install.packages("xxx")</code>，再用 <code>.libPaths()</code> 確認套件庫位置</td></tr>
    <tr><td><code>Could not find tools necessary to compile</code></td><td>Windows 缺少 Rtools</td><td>安裝對應主版本的 Rtools，或改用上方「方法 B」</td></tr>
    <tr><td><code>00LOCK-xxx found</code></td><td>前次安裝異常中斷遺留鎖定檔</td><td>到 <code>.libPaths()[1]</code> 手動刪除 <code>00LOCK-*</code> 資料夾後重裝</td></tr>
    <tr><td><code>package 'X' was built under R version 4.x</code></td><td>套件編譯版本略新於本機 R</td><td>這只是 Warning 而非錯誤，通常不影響分析；若擔心可升級 R</td></tr>
  </tbody>
</table></div>
`
  },
  {
    id: "c01",
    num: "01",
    level: "l1",
    levelLabel: "入門",
    group: "入門 · 研究邏輯與測量基礎",
    title: "研究問題、理論建構、概念定義與因果推論",
    en: "Research Questions, Theory Building, Concept Definition & Causal Inference",
    source: "依據：熊欣華 單元 01、02；陳曉萍(2025) Ch2–3、梁建等(2025) Ch5；Podsakoff et al. (2016)；Wu & Zumbo (2008)；第一次小考全題",
    papers: ["podsakoff2016", "wu2008", "dawson2014", "chen2025_ch2", "chen2025_ch3"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>好研究問題（research question）＝ <strong>重要性（theoretical / practical significance）＋ 文獻缺口（research gap）</strong>。</li>
    <li><strong>概念（concept）→ 構念（construct）→ 變數（variable）</strong>：概念定義必須先於操作化；避免<strong>構念氾濫（concept proliferation）</strong>損害區辨效度（<button class="cite-link" data-paper="podsakoff2016">Podsakoff et al., 2016</button>）。</li>
    <li>區分<strong>必要與充分條件結構（necessary &amp; sufficient conditions）</strong>與<strong>家族相似概念結構（family resemblance concept）</strong>。</li>
    <li>因果推論（causal inference）三條件：<strong>共變（covariation）、時序先後（temporal precedence）、排除替代解釋（nonspuriousness）</strong>。</li>
    <li>變數角色：中介（mediator, M）回答 <em>how / why</em>（機制）；調節（moderator, W）回答 <em>when / for whom / where</em>（邊界條件）（<button class="cite-link" data-paper="wu2008">Wu &amp; Zumbo, 2008</button>）。</li>
  </ul>
</div>

<h3>一、研究目的與理論建構（Theory Building）<span class="en">Research Purpose &amp; Theory</span></h3>
<p>組織行為研究的目的分為三個漸進層次：<strong>描述（describe）→ 解釋與預測（explain &amp; predict）→ 應用（apply / intervene）</strong>。頂尖管理期刊要求的是「理論貢獻」——不只是發現「X 與 Y 相關」，而是說明<strong>為何（why）</strong>兩者相關（內在機制），以及在什麼條件下成立或失效（邊界條件）。</p>
<ul>
  <li><strong>命題（Proposition）vs. 假設（Hypothesis）</strong>：命題連結的是抽象<strong>構念（constructs）</strong>之間的關係，常見於純理論型文章（如 <em>AMR</em>）；假設連結的是可測量<strong>變數（variables）</strong>之間的關係，用於實證檢驗（如 <em>AMJ, JAP</em>）。</li>
</ul>

<h3>二、嚴謹的概念定義：<button class="cite-link" data-paper="podsakoff2016">Podsakoff et al. (2016)</button> 四階段原則<span class="en">Creating Better Concept Definitions</span></h3>
<p>概念模糊是一切測量災難的根源。Podsakoff 等人指出管理學界長期飽受<strong>構念氾濫（concept proliferation）</strong>之苦（例如各種換湯不換藥的領導風格），造成嚴重的<strong>區辨效度（discriminant validity）</strong>危機。建立好定義的四個步驟：</p>
<ol class="steps-list">
  <li><div><strong>蒐集代表性定義與屬性：</strong>透過文獻回顧與訪談，列出該概念潛在的關鍵屬性（attributes）。</div></li>
  <li><div><strong>依屬性組織概念並決定結構類型：</strong>確認該概念是「必要與充分條件」（每一屬性皆須具備）還是<strong>「家族相似概念（family resemblance concept）」</strong>（成員依共享屬性的<em>程度</em>歸類，不須具備所有屬性）。</div></li>
  <li><div><strong>撰寫精準的初步定義：</strong>明確指出概念的<strong>本質屬性（nature/type）</strong>、<strong>指涉對象（entity：個人、團隊或組織）</strong>、<strong>維度結構</strong>與<strong>穩定性（特質 trait vs. 狀態 state）</strong>，嚴禁循環定義（circular definition）與用「前因或後果」來定義構念。</div></li>
  <li><div><strong>與相近構念比較並精煉（Nomological Network）：</strong>清楚界定它與鄰近構念（e.g., 工作滿意 vs. 組織承諾）的邊界差異。</div></li>
</ol>

<div class="analogy-box">
  <h4>💡 白話直覺：看懂 Podsakoff et al. (2016) 的「潛水艇 vs. 員工建言」經典例子</h4>
  <ul>
    <li><strong>必要且充分條件（Necessary &amp; Sufficient）＝「潛水艇（Submarine）」（原文 Table 6）：</strong>必須同時滿足「① 船隻 ＋ ② 能在水下自主航行 ＋ ③ 具封閉耐壓船體」，少一個就不是潛水艇（缺水下航行是普通船、缺船體是潛水衣）。</li>
    <li><strong>家族相似結構（Family Resemblance）＝「員工建言（Employee Voice）」（原文 Table 2 &amp; 7）：</strong>組織中有人提建議改善流程（促進型建言）、有人警告風險（抑制型建言）、有人私下向主管反應、有人公開在會議上說——這些行為不必具備完全一模一樣的屬性，而是像一家人長得「各自像爸媽不同部位」，依<strong>共享屬性的程度</strong>歸在同一家族。</li>
    <li><strong>為什麼定義不清會毀掉整篇論文？</strong>假如把「心理安全感」定義成「<em>能讓團隊績效提升的氛圍</em>」，那就犯了<strong>用後果定義構念（tautology）</strong>的致命錯誤——你根本還沒做研究，就已經在定義裡偷渡了「安全感會提升績效」！</li>
  </ul>
</div>

<h3>三、變數角色光譜與常見誤區<span class="en">Roles of Variables</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>變數角色</th><th>統計意義</th><th>回答問題</th><th>高頻誤用與考點</th></tr></thead>
  <tbody>
    <tr><td><strong>自變數 X</strong> (Independent Variable) / <strong>依變數 Y</strong> (Dependent Variable)</td><td>理論上的因 / 果</td><td>What</td><td>橫斷面資料誤寫成 <em>causes</em> 或 <em>leads to</em>（Gordon 因果語言警告）</td></tr>
    <tr><td><strong>中介變數 M</strong> (Mediator)</td><td>X → M → Y 的傳遞歷程</td><td><strong>How / Why</strong>（心理或行為機制）</td><td>❌ 把穩定特質（如五大人格）當中介（領導不可能造成人格）；❌ 以為中介變數通常可被直接操弄（中介是內生被測量的歷程變數）</td></tr>
    <tr><td><strong>調節變數 W / Z</strong> (Moderator)</td><td>改變 X → Y 關係的強度或方向</td><td><strong>When / For whom / Where</strong>（邊界條件）</td><td>當 X→Y 關係時正時負、研究結果不一致時，最該尋找調節變數（而非混淆變數）</td></tr>
    <tr><td><strong>控制變數 C</strong> (Control Variable)</td><td>排除特定替代解釋的前因</td><td>排除干擾</td><td>❌ 以為越多越安全（會造成過度控制與碰撞偏誤，詳見第 04 章）</td></tr>
    <tr><td><strong>混淆變數</strong> (Confounder)</td><td>同時影響 X 與 Y，製造虛假相關</td><td>偽相關來源</td><td>如「冰淇淋銷量與溺水人數」皆受氣溫影響；未測到即無法統計排除</td></tr>
  </tbody>
</table></div>

<h3>四、因果推論三條件<span class="en">Three Conditions for Causality</span></h3>
<div class="formula">因果關係 ⇐ ① 共變（Covariation）＋ ② 時序先後（Temporal Precedence）＋ ③ 排除替代解釋（Nonspuriousness）</div>
<p>單一時間點問卷僅能證明「共變」；多波段設計（T1 X → T2 M → T3 Y）有助於建立「時序」，但仍可能受未測混淆變數影響；唯有<strong>隨機分派實驗（randomized experiment）</strong>能最強力地同時滿足三個條件。</p>

<div class="analogy-box">
  <h4>💡 白話例子：三句話分清「中介、調節、混淆」</h4>
  <p>想像我們在研究<strong>「主管給予彈性工時（X）→ 員工工作績效（Y）」</strong>：</p>
  <ul>
    <li><strong>中介（Mediator, How/Why）：</strong>彈性工時讓員工「<em>工作—家庭平衡提升（M）</em>」，所以更有心力把工作做好 → M 是<strong>傳遞效果的橋樑</strong>。</li>
    <li><strong>調節（Moderator, When/For whom）：</strong>對「<em>高度自律的員工（W 高）</em>」，彈性工時大幅提升績效；但對「<em>不自律的員工（W 低）</em>」，彈性工時反而讓績效下降 → W 是<strong>決定效果強弱或正負的開關／旋鈕</strong>。</li>
    <li><strong>混淆（Confounder）：</strong>「<em>員工本身職位層級（C）</em>」越高的老鳥，本來就越常拿到彈性工時（C→X）、且原本績效就較高（C→Y） → 如果不控制 C，你會誤以為是彈性工時提升了績效！</li>
  </ul>
</div>

<div class="lab">
  <div class="lab-h">隨堂練習：快速判斷變數角色<small>源自熊欣華教授第一次小考高頻考題</small></div>
  <div class="lab-b">
    <div class="mcq-card" data-inline-mcq data-ans="1">
      <div class="mcq-q">1. 員工知覺壓力與工作績效的關係有時為正、有時為負，研究者想釐清「何時為正、何時為負」，該變數屬於？</div>
      <div class="mcq-opts">
        <button type="button" class="mcq-opt">控制變數（control variable）</button>
        <button type="button" class="mcq-opt">調節變數（moderator）</button>
        <button type="button" class="mcq-opt">混淆變數（confounder）</button>
        <button type="button" class="mcq-opt">中介變數（mediator）</button>
      </div>
      <div class="mcq-fb" hidden>調節變數回答 when / for whom，決定 X→Y 關係的方向或強度。</div>
    </div>
    <div class="mcq-card" data-inline-mcq data-ans="0">
      <div class="mcq-q">2. 下列哪一組關係<strong>最不適合</strong>設定為中介模型？</div>
      <div class="mcq-opts">
        <button type="button" class="mcq-opt">轉換型領導 → 員工五大人格特質 → 工作績效</button>
        <button type="button" class="mcq-opt">高油高糖飲食 → 血管硬化 → 高血壓</button>
        <button type="button" class="mcq-opt">僕人領導 → 心理需求滿足 → 助人行為</button>
        <button type="button" class="mcq-opt">工作家庭衝突 → 情緒耗竭 → 工作投入下降</button>
      </div>
      <div class="mcq-fb" hidden>五大人格特質是高度穩定的個人特質、先於領導行為存在，無法被領導「造成」，應作為前因或調節而非中介！</div>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：學生最常混淆的兩個點</h4>
  <ul>
    <li><strong>「用後果定義構念」的經典反例：</strong>課堂上可請學生試著定義「領導效能」或「工作壓力」，許多學生會寫「造成員工績效提升的行為」——立即點出這是循環定義（tautology），讓學生深刻體會 Podsakoff et al. (2016) 的價值。</li>
    <li><strong>區分中介 vs. 調節的口訣：</strong>讓學生把「中介 = 傳遞火炬的接力棒（Mechanism）」、「調節 = 調整火力的旋鈕或開關（Boundary Condition）」記下來，再配合 Wu &amp; Zumbo (2008) 強調「穩定特質（Trait）適合調節，動態心理狀態（State）適合中介」。</li>
  </ul>
</div>
`
  },
  {
    id: "c02",
    num: "02",
    level: "l1",
    levelLabel: "入門",
    group: "入門 · 研究邏輯與測量基礎",
    title: "研究設計、田野實驗、效度取捨與抽樣創新",
    en: "Research Design, Field Experiments, Validity Trade-offs & Sampling Innovations",
    source: "依據：熊欣華 單元 06；Aguinis & Vandenberg (2014)；Eden (2017)；Zickar & Keith (2023)；Gordon D2–D3 時序設計原則；第三次小考 Q1–Q6",
    papers: ["aguinis2014", "eden2017", "zickar2023"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li><strong>預防勝於治療（An ounce of prevention is worth a pound of cure）</strong>：研究品質決定於<strong>資料蒐集前的設計</strong>，事後統計補救往往效果有限（<button class="cite-link" data-paper="aguinis2014">Aguinis &amp; Vandenberg, 2014</button>）。</li>
    <li><strong>內效度（internal validity）</strong>的核心是<strong>隨機分派（random assignment）</strong>；<strong>外效度（external validity）</strong>代表跨族群、跨情境的可推論性（generalizability）；兩者常存在取捨（trade-off）。</li>
    <li><strong>田野實驗（field experiments）</strong>能在真實組織情境下兼顧高內效度與高生態效度，是組織行為研究的黃金標準之一（<button class="cite-link" data-paper="eden2017">Eden, 2017</button>）。</li>
    <li>精通四種機率抽樣（簡單隨機、系統、分層、集群）與線上樣本（MTurk / Prolific）品質控管原則（<button class="cite-link" data-paper="zickar2023">Zickar &amp; Keith, 2023</button>）。</li>
  </ul>
</div>

<h3>一、組織行為研究設計光譜<span class="en">Spectrum of OB Research Designs</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>研究設計</th><th>內效度</th><th>外效度</th><th>典型樣本數</th><th>適用情境與注意事項</th></tr></thead>
  <tbody>
    <tr><td><strong>實驗室實驗</strong> (Lab Experiment)</td><td class="pass">極高</td><td class="fail">較低</td><td>較小（約 30–50/組）</td><td>檢驗精確因果機制、操弄自變數；常作為多研究論文（multi-study paper）的 Study 1/2</td></tr>
    <tr><td><strong>田野實驗</strong> (Field Experiment)</td><td class="pass">高</td><td class="pass">高</td><td>中（依組織規模）</td><td><button class="cite-link" data-paper="eden2017">Eden (2017)</button>：真實職場中隨機分派干預（如培訓、領導溝通），需注意跨組滲透（contamination）與霍桑效應</td></tr>
    <tr><td><strong>多時點配對問卷</strong> (Time-lagged / Multi-source)</td><td class="mid">中</td><td class="mid">中高</td><td>200–500+</td><td><strong>T1 X &amp; 控制變數 → T2 M → T3 Y（他評/客觀指標）</strong>，有效降低共同方法變異（CMV）</td></tr>
    <tr><td><strong>經驗抽樣 / 日記研究</strong> (ESM / Daily Diary)</td><td class="mid">中（個體內）</td><td class="mid">中</td><td>80–150 人 × 5–10 天</td><td>捕捉動態心理歷程（如每日情緒、睡眠、建言行為），需以多層次模型分析</td></tr>
    <tr><td><strong>單時點橫斷面問卷</strong> (Cross-sectional)</td><td class="fail">低</td><td class="mid">中</td><td>大</td><td>僅適合初探相關或測量工具開發；頂尖期刊極難單靠單時點自評發表</td></tr>
    <tr><td><strong>次級資料庫 / 檔案資料</strong> (Archival Data)</td><td class="mid">依識別策略</td><td class="pass">高</td><td>極大</td><td>客觀度高、無自評偏誤，但常面臨構念操作化（proxy validity）不夠精準的挑戰</td></tr>
  </tbody>
</table></div>

<h3>二、四種機率抽樣方法對照<span class="en">Probability Sampling Methods</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>抽樣法</th><th>操作邏輯</th><th>結構特徵</th><th>優缺點與經典例子</th></tr></thead>
  <tbody>
    <tr><td><strong>簡單隨機抽樣</strong> (Simple Random)</td><td>母群每個元素被抽中機率完全相等</td><td>無分群假設</td><td>最無偏，但需完整母群清冊（sampling frame）</td></tr>
    <tr><td><strong>系統抽樣</strong> (Systematic)</td><td>隨機起點後每隔 k 個抽一個</td><td>依清冊順序排列</td><td>⚠️ <strong>最大風險：單調趨勢（monotonic trend）或週期性（periodicity）偏誤</strong>（第三次小考 Q5）</td></tr>
    <tr><td><strong>分層隨機抽樣</strong> (Stratified)</td><td>先依關鍵屬性分層，<strong>每一層都抽</strong></td><td><strong>層內同質、層間異質</strong></td><td>保證關鍵子群樣本足夠。例：比較鑽石卡與金卡客戶的消費習慣</td></tr>
    <tr><td><strong>集群抽樣</strong> (Cluster)</td><td>以自然群體為單位，<strong>隨機抽幾個整群</strong></td><td><strong>群內異質、群間同質</strong></td><td>省成本。例：從 200 個航班中隨機抽 50 個航班並訪問機上全部乘客</td></tr>
  </tbody>
</table></div>

<h3>三、樣本數規劃經驗法則與現代線上抽樣品質控管<span class="en">Sample Size Rules &amp; Modern Sampling</span></h3>
<ul>
  <li><strong>樣本數規劃參考（熊欣華課程 &amp; Gordon 工作坊）：</strong>
    <ul>
      <li>t 檢定 / ANOVA：約 100（或每組 ≥ 30–50，依 G*Power 計算效果量）</li>
      <li>多元迴歸（含調節）：100–200+（交互作用檢定力低，實務建議 250–300+）</li>
      <li><strong>單層次 SEM / CFA：至少 N ≥ 200</strong>（或參數比 ≥ 5:1 至 10:1）</li>
      <li><strong>多層次模型（HLM / MSEM）：Level-2 至少 30–50 群</strong>；Gordon 指出嚴謹的 MSEM 需要 <strong>組數 ≥ 100 且每組 ≥ 10 人</strong>才不易產生偏誤。</li>
      <li><strong>縱貫完整測量 SEM：</strong>常需 N ≥ 1,000（若改用 RCS 信度校正單一指標，約 N ≥ 200 即可）。</li>
    </ul>
  </li>
  <li><strong>現代抽樣創新與品質控管（<button class="cite-link" data-paper="zickar2023">Zickar &amp; Keith, 2023</button>）：</strong>使用線上平台（如 Prolific, CloudResearch, MTurk）或滾雪球抽樣時，必須事先設計：<strong>(1) 篩選題（prescreening）確保樣本符合職場身分、(2) 注意力檢測題（attention checks / instructed response items）、(3) 作答時間檢查（speeding）與長字串檢查（longstring / careless responding）、(4) 開放題品質檢驗</strong>防範 AI 機器人作答。</li>
</ul>

<div class="analogy-box">
  <h4>💡 白話直覺：為什麼「隨機分派」能救內效度，但「隨機抽樣」救的是外效度？</h4>
  <ul>
    <li><strong>隨機分派（Random Assignment → 內效度）：</strong>假設你有 100 位志願報名的員工（不具全國代表性），用丟銅板分成 50 人上領導培訓課、50 人當控制組。雖然這 100 人不能代表全台灣（外效度普通），但丟銅板讓兩組在「智商、年資、動機、甚至你沒測到的隱藏特質」上<strong>起跑點期望完全一樣</strong>——所以結訓後若實驗組績效顯著高出控制組，你可以極有把握說「是培訓造成的」！</li>
    <li><strong>隨機抽樣（Random Sampling → 外效度）：</strong>從全公司 5,000 人名單亂數抽出 300 人做調查，讓樣本像母群的「縮小版模型」，才能放心把結論推論回全公司。</li>
    <li><strong>系統抽樣的「週期陷阱」實例：</strong>某工廠員工名冊依「每 10 人一班，第 1 位是班長、第 2–10 位是作業員」排列，若你剛好設「每隔 10 人抽 1 位」並從第 1 號開始抽，結果整份樣本 <strong>100% 全是班長</strong>、一個作業員都沒有！</li>
  </ul>
</div>

<div class="trap-box">
  <h4>Gordon 的時序設計鐵則（D2 &amp; D3）</h4>
  <ul>
    <li><strong>控制變數一律在 T1 測量</strong>：若把 T2 或 T3 才測量的變數當控制變數，極可能意外控制到中介或結果（Collider 偏誤）！</li>
    <li><strong>「多波段（Multi-wave）」≠「真正縱貫（True Longitudinal）」</strong>：T1 測 X、T2 測 M、T3 測 Y 只能叫時間落差（time-lagged）設計；唯有<strong>在所有時間點重複測量相同變數</strong>，才能跑 CLPM / RI-CLPM / LGCM 檢驗變化與雙向因果。</li>
  </ul>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：如何讓學生秒懂分層 vs. 集群抽樣</h4>
  <ul>
    <li>用口訣對比：<strong>「分層 = 切蛋糕（每層都要吃到，層內同質）；集群 = 抽整箱蘋果（挑幾箱全檢，每箱裡面好壞都有、群內異質）」</strong>。</li>
    <li>提醒學生：決定樣本數時看的是母群異質性、統計方法、檢定力（power）與資料蒐集可行性，<strong>絕對不是看 Likert 量表的中位數</strong>（第三次小考 Q2）。</li>
  </ul>
</div>
`
  },
  {
    id: "c03",
    num: "03",
    level: "l1",
    levelLabel: "入門",
    group: "入門 · 研究邏輯與測量基礎",
    title: "構念、測量誤差、量表發展、內容效度與 CMV",
    en: "Constructs, Measurement Error, Scale Development, Content Validation & Common Method Variance",
    source: "依據：熊欣華 單元 07、第三組/第四組報告；Hinkin (2005)；Colquitt et al. (2019)；Jarvis et al. (2003)；Diamantopoulos & Siguaw (2006)；Podsakoff et al. (2003)；彭台光等 (2006)；Gordon SEM Day 3–4",
    papers: ["hinkin2005", "colquitt2019", "jarvis2003", "diamantopoulos2006", "podsakoff2003", "zickar2020"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li><strong>古典真分數理論（Classical True Score Theory, CTT）</strong>：X = T + E；信度 ρ<sub>xx</sub> = Var(T)/Var(X)。測量誤差會造成相關<strong>衰減（attenuation）</strong>，在多元迴歸中更會導致方向無法預測的偏誤——這是整個 SEM 存在的第一理由。</li>
    <li>精準區分<strong>反映性（reflective）</strong>與<strong>形成性（formative）</strong>指標，避免測量模型誤設（<button class="cite-link" data-paper="jarvis2003">Jarvis et al., 2003</button>; <button class="cite-link" data-paper="diamantopoulos2006">Diamantopoulos &amp; Siguaw, 2006</button>）。</li>
    <li>掌握 <button class="cite-link" data-paper="hinkin2005">Hinkin (2005)</button> 量表發展六步驟（每構念最終約 <strong>4–6 題</strong>）與 <button class="cite-link" data-paper="colquitt2019">Colquitt et al. (2019)</button> 量化內容效度雙指標（<strong>p<sub>sa</sub> 定義對應度</strong>、<strong>c<sub>sv</sub> 定義區辨度</strong>）。</li>
    <li>理解<strong>共同方法變異（Common Method Variance, CMV）</strong>的本質，堅持「<strong>程序控制（procedural remedies）優先於事後統計控制</strong>」（<button class="cite-link" data-paper="podsakoff2003">Podsakoff et al., 2003</button>）。</li>
  </ul>
</div>

<h3>一、為什麼測量誤差是一切的起點？<span class="en">Classical True Score Theory &amp; Attenuation</span></h3>
<div class="formula">X = T + E　｜　信度 ρ<sub>xx</sub> = Var(T) / Var(X)　｜　r<sub>obs</sub> = r<sub>true</sub> × √(ρ<sub>xx</sub> · ρ<sub>yy</sub>)　｜　ρ<sub>XZ</sub> ≈ ρ<sub>X</sub> · ρ<sub>Z</sub>（當 r<sub>XZ</sub> = 0）</div>
<p>即使測量誤差完全隨機（平均為 0、與真分數無關），仍會把雙變量觀察相關往 0 拉（衰減）。更致命的是，當檢驗調節效果時，若 X 與 Z 的信度各為 .70 且彼此獨立，交互作用項 XZ 的信度會驟降至 <strong>.70 × .70 = .49</strong>（熊老師第二次小考 Q5）！這就是為什麼傳統迴歸（MMR / PROCESS）檢驗調節效果時檢定力極低、係數嚴重失真。</p>

<div class="analogy-box">
  <h4>💡 白話直覺：體重計的「隨機晃動」如何吃掉你的研究發現？</h4>
  <p>想像你在用一台指針每次都會隨機左右亂晃 ±3 公斤的舊體重計（信度只有 0.80），去量「每日熱量攝取（信度 0.80）」與「體重」的關係。即使真實世界裡兩者相關高達 <strong>0.80</strong>，因為兩把尺都在亂晃，你實際算出來的相關會立刻縮水成 <code>0.80 × √0.80 × √0.80 = 0.64</code>（硬生生被吃掉 20%）！若換成多元迴歸或相乘交互項，雜訊互相干擾甚至會讓顯著效果徹底消失——<strong>這就是 Gordon 教授整套課程主張「必須用 SEM 把誤差項 E 獨立拆出來」的根本理由</strong>。</p>
</div>

<div data-lab="lab-atten"></div>

<h3>二、反映性（Reflective）vs. 形成性（Formative）指標<span class="en">Measurement Model Specification</span></h3>
<div class="visual-fig">
  <svg class="pd" viewBox="0 0 640 165" role="img" aria-label="反映性與形成性指標箭頭方向對照圖">
    <defs><marker id="ah-rf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ink)"/></marker></defs>
    <!-- Left: Reflective -->
    <text x="150" y="18" text-anchor="middle" style="fill:var(--primary);font-weight:700;font-size:13px">反映性構念（Reflective：構念 → 指標）</text>
    <ellipse class="lat" cx="150" cy="64" rx="68" ry="26"/><text class="lbl" x="150" y="69" text-anchor="middle">酒醉程度 / 滿意度</text>
    <rect class="node" x="28" y="122" width="72" height="30" rx="4"/><text class="lbl" x="64" y="142" text-anchor="middle" style="font-size:11px">走路搖晃</text>
    <rect class="node" x="114" y="122" width="72" height="30" rx="4"/><text class="lbl" x="150" y="142" text-anchor="middle" style="font-size:11px">口齒不清</text>
    <rect class="node" x="200" y="122" width="72" height="30" rx="4"/><text class="lbl" x="236" y="142" text-anchor="middle" style="font-size:11px">反應變慢</text>
    <line class="arrow" x1="115" y1="86" x2="72" y2="120" marker-end="url(#ah-rf)"/>
    <line class="arrow" x1="150" y1="90" x2="150" y2="120" marker-end="url(#ah-rf)"/>
    <line class="arrow" x1="185" y1="86" x2="228" y2="120" marker-end="url(#ah-rf)"/>
    <!-- Right: Formative -->
    <text x="490" y="18" text-anchor="middle" style="fill:var(--accent);font-weight:700;font-size:13px">形成性構念（Formative：指標 → 構念）</text>
    <ellipse class="lat" cx="490" cy="134" rx="68" ry="24" style="stroke:var(--accent);fill:var(--accent-soft)"/><text class="lbl" x="490" y="139" text-anchor="middle">社經地位 (SES)</text>
    <rect class="node" x="368" y="42" width="72" height="30" rx="4"/><text class="lbl" x="404" y="62" text-anchor="middle" style="font-size:11px">教育程度</text>
    <rect class="node" x="454" y="42" width="72" height="30" rx="4"/><text class="lbl" x="490" y="62" text-anchor="middle" style="font-size:11px">年收入</text>
    <rect class="node" x="540" y="42" width="72" height="30" rx="4"/><text class="lbl" x="576" y="62" text-anchor="middle" style="font-size:11px">職業聲望</text>
    <line class="arrow" x1="412" y1="72" x2="452" y2="112" marker-end="url(#ah-rf)"/>
    <line class="arrow" x1="490" y1="72" x2="490" y2="108" marker-end="url(#ah-rf)"/>
    <line class="arrow" x1="568" y1="72" x2="528" y2="112" marker-end="url(#ah-rf)"/>
  </svg>
  <div class="visual-fig-cap">💡 <strong>Jarvis et al. (2003) 瞬間秒懂測驗（「酒醉 vs. 社經地位」）：</strong>「走路搖晃、口齒不清、反應變慢」是因為人<strong>已經酒醉</strong>才表現出來的症狀（反映性：刪掉一題不影響定義，且酒越醉三者一定同時升高）；但「讀了博士、中樂透加薪、升職」是<strong>造成社經地位上升的原因</strong>（形成性：中樂透加薪並不會自動讓你多拿一個博士學位，三者不必高相關，所以根本不能用 Cronbach's α 刪題！）。</div>
</div>
<div class="table-wrap"><table>
  <thead><tr><th>判斷準則（Jarvis et al., 2003）</th><th>反映性構念（Reflective / Effect Indicators）</th><th>形成性構念（Formative / Causal Indicators）</th></tr></thead>
  <tbody>
    <tr><td>因果方向</td><td><strong>構念 → 指標</strong>（潛在構念造成題目得分變化）</td><td><strong>指標 → 構念</strong>（指標共同組成構念指數）</td></tr>
    <tr><td>指標互換性</td><td>指標可視為同一構念的重複取樣，<strong>刪一題不改變構念本質</strong></td><td>每一指標代表獨特面向，<strong>刪一題會改變構念定義</strong></td></tr>
    <tr><td>指標間相關</td><td>預期高度正相關</td><td>不必相關（甚至可為負相關）</td></tr>
    <tr><td>信度與 CFA 適用性</td><td>適用內部一致性（CR, α）與傳統 CFA</td><td><strong>不適用</strong>內部一致性與傳統 CFA；需檢查共線性（VIF）與外部效度（MIMIC 模型）</td></tr>
    <tr><td>經典組織行為例子</td><td>工作滿意度、情緒耗竭、心理安全感、組織認同</td><td>社經地位 SES（教育+收入+職業）、生活壓力事件總數、組織資源多樣性</td></tr>
  </tbody>
</table></div>

<h3>三、量表發展六步驟（<button class="cite-link" data-paper="hinkin2005">Hinkin, 2005</button>）與題項撰寫守則<span class="en">Scale Development Principles</span></h3>
<ol class="steps-list">
  <li><div><strong>題項產生（Item Generation）：</strong><strong>演繹法（deductive）</strong>從理論定義與文獻推導（適用於理論基礎成熟者）；<strong>歸納法（inductive）</strong>從質性訪談與實務描述歸納（適用於全新現象）。初期產生題數宜為最終題數的 2 倍以上。</div></li>
  <li><div><strong>內容效度評估（Content Adequacy Assessment）：</strong>在正式發放前，由專家或受測者評估題項是否對應目標定義且區辨於相近構念（見下方 Colquitt et al., 2019 量化指標）。</div></li>
  <li><div><strong>問卷設計與資料蒐集（Questionnaire Administration）：</strong>Likert 反應尺度（response scale）建議 <strong>5 點或 7 點</strong>（≥ 5 點才可近似連續變數）；跨文化量表採<strong>翻譯—回譯法（translation–back-translation, Brislin, 1980）</strong>。</div></li>
  <li><div><strong>初始題項縮減（Initial Item Reduction）：</strong>以探索性因素分析（EFA）檢視因素結構，刪除低負荷或嚴重跨負荷題項，最終每構念保留 <strong>4–6 題</strong>（兼顧信度與問卷疲勞的最佳平衡）。</div></li>
  <li><div><strong>驗證性因素分析（CFA）與建構效度：</strong>以獨立新樣本進行 CFA，驗證聚斂（convergent）、區辨（discriminant）與效標關聯效度（criterion-related validity）。</div></li>
  <li><div><strong>重複驗證（Replication）：</strong>於新樣本檢驗量表跨情境穩定性與測量恆等性（ME/I）。</div></li>
</ol>
<div class="trap-box">
  <h4>問卷撰寫常見地雷（第三次小考 Q9）</h4>
  <ul>
    <li><strong>雙重問題（Double-barreled question）：</strong>例如「我的直屬主管<em>既聰明又有工作熱忱</em>」——一題包含兩個構念，受訪者無法作答，務必拆成兩題！</li>
    <li><strong>過度使用反向題（Reverse-coded items）：</strong>雖原意防範慣性作答，但實證發現反向題常額外形成「方法因素（method factor）」破壞單維度與 CFA 適配，宜謹慎使用。</li>
    <li><strong>Gordon 給博士生的忠告：</strong>博士論文<strong>切忌輕易自製全新量表</strong>（風險高、難過審）；優先選用頂尖期刊已驗證的成熟量表，必要時進行情境微調（adapt）並重新檢驗信效度。</li>
  </ul>
</div>

<h3>四、量化內容效度評估：<button class="cite-link" data-paper="colquitt2019">Colquitt et al. (2019, JAP)</button><span class="en">Content Validation Guidelines (p_sa &amp; c_sv)</span></h3>
<p>過去研究常僅憑「幾位教授看過覺得不錯」就宣稱具有內容效度，已不符合 <em>JAP / AMJ</em> 標準。Colquitt 等人提出兩個可量化的評估指標（透過受試者配對任務 Hinkin-Tracey 或 Anderson-Gerbing 任務計算）：</p>
<ul>
  <li><strong>定義對應度（Definitional Correspondence, <code>p_sa</code> 或 <code>htd</code>）：</strong>題項與「目標構念定義」的符合比例（範圍 0 到 1，越高越好）。</li>
  <li><strong>定義區辨度（Definitional Distinctiveness, <code>c_sv</code>）：</strong>題項對應「目標構念」高於「相近軌道構念（orbiting constructs）」的程度（範圍 −1 到 +1，越高越好）。</li>
</ul>
<div data-lab="lab-content"></div>

<h3>五、共同方法變異（CMV）與補救策略（<button class="cite-link" data-paper="podsakoff2003">Podsakoff et al., 2003</button>）<span class="en">Common Method Variance</span></h3>
<p>當自變數與依變數來自<strong>同一填答者、同一時間、同一量表形式</strong>時，共同方法（如社會期許、共同心境、一致化偏誤）會系統性地扭曲相關（多半膨脹主效果，但反而會<strong>衰減</strong>交互作用效果！）。</p>
<ul>
  <li><strong>第一優先：事前程序控制（Procedural Remedies）</strong>——多來源配對（主管評績效、員工評領導）、時間分隔（T1/T2/T3）、心理分隔與匿名保證、變化反應尺度（anchor）。</li>
  <li><strong>第二順位：事後統計診斷（Statistical Remedies）</strong>——Harman 單因子檢定（Harman's single-factor test）<strong>已嚴重過時且靈敏度極低</strong>，不應作為唯一證據；較佳做法為 <strong>ULMC（Unmeasured Latent Method Construct）</strong>或 <strong>CFA 標記變數法（CFA Marker Variable Technique, Williams et al., 2010）</strong>，在問卷中預先放入一個理論上與研究構念無關的標記變數。</li>
</ul>

<div class="instructor-box">
  <h4>🎓 授課備課提示：強調「量表」與「反應尺度」的用語精準度</h4>
  <ul>
    <li>熊欣華教授特別提醒：<strong>測量量表（measurement scale）＝ 題項集合</strong>；<strong>反應尺度（response scale）＝ 1 到 5 分的作答選項</strong>。未來批改學生論文時，要提醒學生區分兩者。</li>
    <li>展示 Colquitt et al. (2019) 互動評估器，讓學生了解「內容效度現在是一門可量化、有明確門檻（Strong / Moderate / Weak）的嚴謹程序」，這在發表 <em>JAP</em> 或新構念文章時極具說服力。</li>
  </ul>
</div>
`
  },
  {
    id: "c04",
    num: "04",
    level: "l1",
    levelLabel: "入門",
    group: "入門 · 研究邏輯與測量基礎",
    title: "控制變數：不是越多越安全",
    en: "Control Variables: Statistical Control, Pitfalls & Best-Practice Decision Tree",
    source: "依據：Gordon Control Variables 投影片；熊欣華 0319 簡報與第一次小考 Q1–Q4；Becker (2005)；Becker et al. (2016)；Bernerth & Aguinis (2016)；Spector & Brannick (2011)；Carlson & Wu (2011)；Atinc et al. (2012)",
    papers: ["becker2016", "bernerth2016", "spector2011", "carlson2011", "atinc2012"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>破除「控制變數越多越保守／無害」的<strong>方法論都市傳說</strong>（<button class="cite-link" data-paper="spector2011">Spector &amp; Brannick, 2011</button>; <button class="cite-link" data-paper="carlson2011">Carlson &amp; Wu, 2011</button>）：過度控制（over-control）會吃掉真實變異、降低統計檢定力（power），甚至製造嚴重偏誤。</li>
    <li>理解三種控制情境：<strong>混淆變數（confounder）</strong>該控、<strong>抑制變數（suppressor）</strong>該控、<strong>共同結果／碰撞變數（collider）</strong>絕對不能控！</li>
    <li>遵循 <button class="cite-link" data-paper="bernerth2016">Bernerth &amp; Aguinis (2016)</button> 決策樹與 <button class="cite-link" data-paper="becker2016">Becker et al. (2016)</button> 十大建議：審慎選擇、可靠測量、<strong>同時執行「有控制」與「無控制」分析進行穩健性檢查（robustness check）</strong>。</li>
  </ul>
</div>

<h3>一、三種控制情境模擬（Confounder vs. Suppressor vs. Collider）<span class="en">Three Scenarios of Statistical Control</span></h3>
<p>同一個真實因果效果 <code>X → Y = 0.50</code>，放入控制變數 <code>C</code> 後，可能把係數修正回真相，也可能把真相徹底毀掉。點擊下方三個情境檢視實跑結果（N = 1,000 模擬資料）：</p>

<div class="analogy-box">
  <h4>💡 白話直覺：為什麼控制「共同結果（Collider）」反而會製造假關係？</h4>
  <p>舉一個職場招聘的經典例子：假設一家頂尖管顧公司錄取標準是<strong>「高智商（X）」或「超強人脈（Y）」只要有一項極高就會被錄取（C = 是否錄取）</strong>。在全體應徵者中，智商跟人脈原本完全無關（r = 0）；但如果你的研究「只看已錄取員工（等同控制了 C = 1）」，你會驚訝發現：<em>凡是人脈很普通卻能錄取的人，智商一定超高；凡是智商普通卻能錄取的人，人脈一定超強</em>——智商與人脈竟然變成<strong>顯著負相關</strong>！這就是<strong>碰撞偏誤（Collider Bias）</strong>：控制了 X 與 Y 的共同後果，反而憑空捏造出錯誤的統計關聯。</p>
</div>

<div data-lab="lab-cv"></div>

<h3>二、要不要放這個控制變數？<button class="cite-link" data-paper="bernerth2016">Bernerth &amp; Aguinis (2016)</button> 決策樹<span class="en">Control Variable Decision Tree</span></h3>
<ol class="steps-list">
  <li><div><strong>是否有清楚的理論基礎（Theoretical Rationale）？</strong>必須能說明 C 為何同時與焦點變數有關、屬於替代解釋而非研究焦點。只因「前人都放性別年齡年資」→ <strong>不該放</strong>！</div></li>
  <li><div><strong>實證上是否與依變數相關？</strong>若為<strong>無效控制（impotent control）</strong>（與 Y 幾乎無關），放入只會浪費自由度與檢定力（<button class="cite-link" data-paper="becker2016">Becker et al., 2016</button>）。</div></li>
  <li><div><strong>是否為可靠測量（Reliable Measurement）？</strong>若控制變數屬潛在構念形式，其<strong>信度與效度標準與主要變數完全相同</strong>（熊老師第一次小考 Q4）；不可靠的控制變數反而引入誤差。</div></li>
  <li><div><strong>是否可能為中介或共同結果（Collider）？</strong>若是 X 的後果或 X 與 Y 的共同結果 → <strong>嚴禁控制</strong>（否則產生碰撞偏誤或過度控制）。</div></li>
  <li><div><strong>都通過 → 納入分析，並執行雙軌穩健性檢查！</strong></div></li>
</ol>

<h3>三、<button class="cite-link" data-paper="becker2016">Becker et al. (2016)</button> 十大實務建議精華<span class="en">10 Essential Recommendations</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>階段</th><th>核心要求</th></tr></thead>
  <tbody>
    <tr><td><strong>選擇階段</strong></td><td>拒絕「廚房水槽式（kitchen-sink）」全丟做法；每個控制變數皆須附上理論理由與文獻引用。</td></tr>
    <tr><td><strong>測量階段</strong></td><td>像對待核心變數一樣檢驗控制變數的信效度；在縱貫設計中一律於 <strong>T1</strong> 測量。</td></tr>
    <tr><td><strong>分析階段</strong></td><td><strong>同時跑「含控制變數」與「不含控制變數」兩套模型</strong>：若實質結論一致，可於正文呈現無控制（或含控制）版本並註明穩健；若結論改變，兩者皆須完整報告並深入討論原因！</td></tr>
    <tr><td><strong>報告階段</strong></td><td>在相關矩陣表中列出所有控制變數的 M、SD 與相關係數，在結果表中呈現控制變數估計值（勿只寫「已控制人口變數」就帶過）。</td></tr>
  </tbody>
</table></div>

<div class="trap-box">
  <h4>SEM 與多層次中的控制變數技術陷阱（Gordon 課堂提醒）</h4>
  <ul>
    <li><strong>SEM 中混用觀察控制變數與潛在變數：</strong>在 <code>lavaan</code> / <code>modsem</code> 裡，把觀察型控制變數（如 <code>age</code>、<code>gender</code>）寫成單一指標潛在變數（<code>Lage =~ 1*age; age ~~ 0*age</code>），可確保外生變數間共變數正確估計並避免尺度過大（年齡建議先除以 10：<code>age10 = age/10</code>）。</li>
    <li><strong>日記研究（ESM）的 Level-1 分析不要控性別、年齡：</strong>不隨天數變動的個人特質在組內（within-person）變異為 0，只應放於 Level-2。</li>
  </ul>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：破除學生「不放控制會被審稿人退稿」的焦慮</h4>
  <ul>
    <li>這正是現在頂尖期刊（<em>AMJ, JAP, Personnel Psychology, ORM</em>）的審稿標準反轉點：以前審稿人問「怎麼沒控年資性別？」，現在審稿人反而會直接引用 <strong>Becker et al. (2016)</strong> 與 <strong>Bernerth &amp; Aguinis (2016)</strong> 質疑「為什麼沒有理論依據卻放了五個人口控制變數？」。</li>
    <li>帶學生玩上方的 <strong>Collider 互動路徑圖</strong>，親眼看到真實係數從 .50 崩跌到 .16，比背十頁課本都管用。</li>
  </ul>
</div>
`
  },
  {
    id: "c05",
    num: "05",
    level: "l1",
    levelLabel: "入門",
    group: "入門 · 研究邏輯與測量基礎",
    title: "系統性文獻回顧：SPAR-4-SLR 與 TCCM 架構",
    en: "Systematic Literature Review: SPAR-4-SLR Protocol & TCCM Framework",
    source: "依據：Gordon Cheung 2025 先修課程《Systematic Literature Review of Quantitative Studies》投影片；Paul et al. (2021)；Di Perna et al. (2023)；畢恆達 (2020)《是文獻回顧，還是家具型錄》",
    papers: ["paul2021", "diperna2023"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>區分<strong>敘事型文獻回顧（narrative review）</strong>、<strong>系統性文獻回顧（systematic literature review, SLR）</strong>與<strong>統合分析（meta-analysis）</strong>的定位差異；避免寫成「家具型錄」（A 說了什麼、B 說了什麼，毫無統整架構）。</li>
    <li>掌握 <button class="cite-link" data-paper="paul2021">Paul et al. (2021)</button> 提出的 <strong>SPAR-4-SLR</strong>（Scientific Procedures and Rationales for Systematic Literature Reviews）三階段六步驟嚴謹流程（取代僅限醫學臨床的 PRISMA）。</li>
    <li>運用 <strong>TCCM 框架（Theory, Context, Characteristics, Methodology）</strong>系統性拆解領域現況，精準定位未來研究缺口（research agenda）。</li>
  </ul>
</div>

<h3>一、為什麼需要系統性文獻回顧（SLR）？<span class="en">Why Systematic Literature Review?</span></h3>
<p>傳統文獻回顧容易陷入「挑選式引用（cherry-picking）」與不可重現的偏誤。對博士生而言，在撰寫資格考綜述或博論第一章時，採用透明、可複製（transparent &amp; replicable）的 SLR 流程，不僅能產出可獨立發表於 <em>IJMR, JOM, JOB, Annual Review</em> 的高引用綜述論文，更是精準找出研究缺口的最佳利器。</p>

<h3>二、SPAR-4-SLR 三階段六步驟流程（<button class="cite-link" data-paper="paul2021">Paul et al., 2021</button>）<span class="en">SPAR-4-SLR Protocol</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>階段（Stage）</th><th>子步驟（Sub-stage）</th><th>核心決策與必須透明交代的項目</th></tr></thead>
  <tbody>
    <tr><td rowspan="2"><strong>1. Assembling<br>（彙集）</strong></td><td><strong>Identification（界定）</strong></td><td>明確定義研究領域（domain）、研究問題（RQ）、來源類型（期刊文章 vs. 書籍/研討會）與品質門檻（如 ABS 3*/4*、SSCI Q1、FT50）。</td></tr>
    <tr><td><strong>Acquisition（取得）</strong></td><td>交代搜尋引擎/資料庫（Web of Science, Scopus, PsycINFO）、搜尋期間（如 2000–2026）、精確布林檢索字串（Boolean search string）與初始命中篇數。</td></tr>
    <tr><td rowspan="2"><strong>2. Arranging<br>（整理）</strong></td><td><strong>Organization（編碼組織）</strong></td><td>建立標準化編碼表（coding sheet）：作者、年份、理論視角、國家/產業情境、自/中/調/依變數、研究設計、分析方法與主要發現。</td></tr>
    <tr><td><strong>Purification（淨化篩選）</strong></td><td>記錄去重（deduplication）與明確的<strong>納入／排除準則（inclusion / exclusion criteria）</strong>（例如排除非實證、非職場樣本、非英語等），繪製流程圖記錄每步剔除篇數。</td></tr>
    <tr><td rowspan="2"><strong>3. Assessing<br>（評估）</strong></td><td><strong>Evaluation（分析評估）</strong></td><td>依主題、方法或 TCCM 進行深度批判性綜合（synthesis），並誠實說明回顧本身的限制。</td></tr>
    <tr><td><strong>Reporting（報告呈現）</strong></td><td>結合圖表呈現領域演進趨勢，提出結構化的未來研究議程（Future Research Agenda），並說明倫理與經費來源。</td></tr>
  </tbody>
</table></div>

<h3>三、TCCM 分析與未來研究議程框架<span class="en">TCCM Framework</span></h3>
<div class="map-grid">
  <div class="map-card" style="cursor:default"><span class="t">T · Theory（理論視角）</span><span class="d">該領域過度依賴哪幾個理論（如 COR、社會交換）？哪些跨領域新理論尚未引入？存在哪些理論競合？</span></div>
  <div class="map-card" style="cursor:default"><span class="t">C · Context（情境脈絡）</span><span class="d">樣本集中在哪些國家/文化（WEIRD 偏誤）、產業或工作型態（如遠距/零工經濟）？</span></div>
  <div class="map-card" style="cursor:default"><span class="t">C · Characteristics（構念特徵）</span><span class="d">系統盤點前因（Antecedents）、中介（Mediators）、調節（Moderators）與後果（Outcomes）的整合地圖。</span></div>
  <div class="map-card" style="cursor:default"><span class="t">M · Methodology（研究方法）</span><span class="d">是否過度依賴橫斷面自評？缺乏田野實驗、RI-CLPM 縱貫追蹤、多層次 MSEM 或測量恆等性檢定？</span></div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：結合畢恆達《家具型錄》與 SPAR-4-SLR</h4>
  <ul>
    <li>碩博生最常把文獻回顧寫成「王小明 (2018) 發現 A；李大華 (2020) 發現 B；張三 (2022) 發現 C」。授課時先讓學生讀畢恆達老師的幽默批判，再給出 <strong>TCCM 矩陣表</strong> 作為實作工具，學生立刻知道如何「以構念與爭議為骨幹」重新編織文獻。</li>
  </ul>
</div>
`
  }
];
