/* ==========================================================================
   Track 3 (進階：測量恆等性、縱貫面板模型、多層次與 MSEM、APA 7th 與 AMJ Canvas)
   Chapters: c11, c12, c13, c14
   ========================================================================== */

window.OB_CHAPTERS_PART3 = [
  {
    id: "c11",
    num: "11",
    level: "l3",
    levelLabel: "進階",
    group: "進階 · 跨組・跨時・跨層與報告",
    title: "測量恆等性（ME/I）：多群組、縱貫、配對、多層次與二階因素",
    en: "Measurement Equivalence/Invariance (ME/I): Cross-Group, Longitudinal, Congruence, Multilevel & Second-Order Factors",
    source: "依據：Gordon 2026 D1 上/下午、2026/12 Workshop 1（二階因素 ME/I）；Cheung, Hu & Zubielevitch (2026, ORM)；Cheung & Lau (2012)；Cheung & Rensvold (1999, 2002)；Vandenberg & Lance (2000)",
    papers: ["cheung2026mei", "cheung2012", "cheung2002", "cheung1999", "vandenberg2000", "wu2009", "ashford1991", "gruszczynska2021", "gallagher2025"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>跨組、跨時間或跨來源比較分數前，必須先確認大家用的是「<strong>同一把尺</strong>」——這就是<strong>測量等值性／恆等性（Measurement Equivalence / Invariance, ME/I）</strong>（Gordon 比喻：不能拿公里跟英里直接比大小）。</li>
    <li>四個遞進層次：<strong>Configural（形態）→ Metric（度量：負荷 λ）→ Scalar（純量：截距 τ）→ Strict（嚴格：殘差 θ）</strong>。比較路徑／相關需達<strong>（部分）Metric</strong>；比較潛在平均數需達<strong>（部分）Scalar</strong>。</li>
    <li>判準：<strong>ΔCFI ≥ −.01</strong>（<button class="cite-link" data-paper="cheung2002">Cheung &amp; Rensvold, 2002</button>）；Δχ² 對樣本數過度敏感，不可作為唯一依據。</li>
    <li><strong>2026 前沿革新（<button class="cite-link" data-paper="cheung2026mei">Cheung, Hu &amp; Zubielevitch, 2026, ORM</button>）：</strong>以<strong>直接比較法（Direct Comparison）＋ 效果編碼（Effect Coding）＋ 修正基準模型 CFI ＋ PFDR 多重比較校正</strong>，透過 <code>MEI</code> 套件精準定位非恆等題項，並涵蓋<strong>跨組、縱貫、一致性配對、多層次與二階因素（2026/12 Workshop 1 新亮點）</strong>！</li>
  </ul>
</div>

<h3>一、四個恆等性層次與實質研究意義<span class="en">Four Levels of Measurement Invariance</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>層次</th><th>跨組/跨時限制相等的參數</th><th>通過後可進行的比較</th><th>縱貫研究中若違反代表什麼（Golembiewski 變遷分類）</th></tr></thead>
  <tbody>
    <tr><td><strong>1. Configural（形態恆等）</strong></td><td>因素個數與題項歸屬型態相同</td><td>所有後續檢驗的基準模型</td><td><strong>Gamma change</strong>：受測者對構念的本質定義發生質變</td></tr>
    <tr><td><strong>2. Metric（度量恆等）</strong></td><td>因素負荷 λ 相等（單位相同）</td><td><strong>相關、迴歸斜率、路徑係數、間接效果</strong></td><td><strong>Beta change</strong>：評分刻度被拉長或壓縮（尺距改變）</td></tr>
    <tr><td><strong>3. Scalar（純量恆等）</strong></td><td>截距 τ 相等（起點相同）</td><td><strong>潛在平均數（Latent Means）比較</strong></td><td><strong>Alpha change</strong>：基準線整體上移或下移（重新校準）</td></tr>
    <tr><td><strong>4. Strict（嚴格恆等）</strong></td><td>指標殘差變異 θ 相等</td><td>直接比較<em>觀察分數</em>或信度相等檢驗</td><td>測量誤差精準度隨時間或群體變化（SEM 中通常不強求）</td></tr>
  </tbody>
</table></div>

<h3>二、尺度設定與為何棄用傳統 MI / Alignment 法？<span class="en">Scale Setting &amp; Why Direct Comparison (MEI)?</span></h3>
<ul>
  <li><strong>三種尺度設定比較：</strong>① 標準化法（固定因素變異 = 1）❌ 不建議，隱含各組變異相等的錯誤假設；② 參照指標法（固定第一題負荷 = 1）⚠️ 若參照題本身就不恆等，會把偏誤傳染給所有其他題項（<button class="cite-link" data-paper="cheung1999">Cheung &amp; Rensvold, 1999</button>）；③ <strong>效果編碼法（Effect Coding）✅</strong> 令各組負荷平均 = 1、截距平均 = 0，潛在平均即等於加權題目平均，不受單一參照題誤選影響。</li>
  <li><strong>批判傳統定位非恆等題的方法（<button class="cite-link" data-paper="cheung2026mei">Cheung et al., 2026</button>）：</strong>
    <ul>
      <li><em>修正指標法（MI）</em>：在錯誤約束的模型上估計，且反覆釋放導致 Type I 錯誤率膨脹。</li>
      <li><em>對齊法（Alignment / AMI）</em>：用 p=.01 找初始集合、p=.001 定最終集合，兩階段判準可能彼此矛盾，且僅在非恆等題 ≤ 25% 時可靠。</li>
      <li><em>直接比較法（<code>MEI</code> 套件）</em>：基於 Configural 模型，利用參數共變矩陣進行 <strong>100 萬至 500 萬次 Monte Carlo 模擬</strong>，直接計算所有組對間負荷／截距差異的信賴區間，搭配 <strong>PFDR（Positive False Discovery Rate）</strong>校正，並使用<strong>修正基準模型（Corrected Baseline Model）</strong>計算純量恆等時的 ΔCFI！</li>
    </ul>
  </li>
</ul>

<div data-lab="lab-mi"></div>

<h3>三、五大應用情境與 2026/12 新增「二階因素 ME/I」<span class="en">Five ME/I Applications (Including 2nd-Order Factors)</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>研究情境</th><th>經典範例論文</th><th><code>MEI</code> 套件對應函式</th><th>關鍵實務注意</th></tr></thead>
  <tbody>
    <tr><td><strong>1. 跨群組（Cross-Group）</strong></td><td>歐洲 7 地區；<button class="cite-link" data-paper="gallagher2025">Gallagher et al. (2025)</button></td><td><code>Full_MEI()</code> → <code>CompareLoadings()</code> → <code>CompareMeans()</code> → <code>CompareParameters()</code></td><td>多組（如 7 組 = 21 對）兩兩比較潛在平均時，須採 Bonferroni 校正（p &lt; .05/21 = .0024）</td></tr>
    <tr><td><strong>2. 縱貫（Longitudinal）</strong></td><td><button class="cite-link" data-paper="wu2009">Wu et al. (2009)</button> 生活滿意度</td><td><code>LGCompareLoadings()</code>、<code>LGCompareMeans()</code></td><td>資料欄位須命名為 <code>x1_T1, x1_T2, x1_T3</code>；自動納入同題跨時殘差相關</td></tr>
    <tr><td><strong>3. 一致性 / 配對（Congruence / Dyadic）</strong></td><td><button class="cite-link" data-paper="ashford1991">Ashford &amp; Tsui (1991)</button> 自評 vs 他評</td><td><code>PAIRCompareLoadings()</code>、<code>PAIRCompareMeans()</code></td><td>主管—部屬配對樣本非獨立，建議設 <code>Type1 = 0.01</code></td></tr>
    <tr><td><strong>4. 多層次 CFA（Multilevel）</strong></td><td><button class="cite-link" data-paper="gruszczynska2021">Gruszczynska et al. (2021)</button> 倦怠日記</td><td><code>MLCompareLoadings()</code></td><td>檢驗組內（Within）與組間（Between）因素負荷是否同構（isomorphic）；<strong>重點看 SRMR</strong>（多層次 CFI/RMSEA 往往偏差）</td></tr>
    <tr><td><strong>5. 二階因素（Second-Order ME/I）</strong> 🆕</td><td><strong>2026/12 Workshop 1 亮點</strong></td><td><code>MEI</code> 最新版支援二階階層負荷與截距恆等檢定</td><td>先檢驗一階負荷與截距恆等，再檢驗<strong>二階負荷（second-order loadings）與一階因素截距</strong>，才能比較二階構念潛在平均！</td></tr>
  </tbody>
</table></div>

<h3>四、實跑對照：HS1939 跨校恆等性（R lavaan vs. Mplus vs. MEI 1.0.16）<span class="en">Three-Way ME/I Benchmark</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>實作：Pasteur vs. Grant-White 跨校測量恆等性</b>
    <div class="seg">
      <button type="button" class="on" data-tab="mei">R · MEI 套件（推薦）</button>
      <button type="button" data-tab="lav">R · lavaan 手動</button>
      <button type="button" data-tab="mp">Mplus 捷徑</button>
      <button type="button" data-tab="cmp">實跑結果對照</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="mei">
      <div class="code-head"><span>R · MEI 1.0.16（自動精準抓出非恆等截距 x3 與 x7）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(MEI)
m &lt;- 'visual =~ x1 + x2 + x3; textual =~ x4 + x5 + x6; speed =~ x7 + x8 + x9'
set.seed(2026)

# Step 1：檢驗部分度量恆等（自動生成 PMI.Model.R）
CompareLoadings(m, HolzingerSwineford1939, Groups = "school",
                Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")

# Step 2：在 PMI 基礎上檢驗部分純量恆等並比較潛在平均（自動生成 PSI.Model.R）
CompareMeans(PMI.Model.R, HolzingerSwineford1939, Groups = "school",
             Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")

# Step 3（選用）：跨組比較結構路徑與間接效果
# CompareParameters(PMI.Model.R, model_structural, Data, Groups = "school")</code></pre>
<pre class="out"><code># MEI 自動結果：
# 1. 九題負荷全部跨組相等（完全度量恆等）
# 2. 偵測出 x3 (-1.40 vs -1.93) 與 x7 (-0.21 vs -0.65) 截距不恆等並自動放開
# 3. 潛在平均差 (Grant-White − Pasteur)：
#    visual = 0.051 (p = .701) | textual = 0.576 (p &lt; .001) ★ | speed = -0.086 (p = .417)</code></pre>
    </div>
    <div data-pane="lav" hidden>
      <div class="code-head"><span>R · lavaan 傳統四模型流程</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>cfg &lt;- cfa(m, hs, group = "school")
met &lt;- cfa(m, hs, group = "school", group.equal = "loadings")
sca &lt;- cfa(m, hs, group = "school", group.equal = c("loadings", "intercepts"))
lavTestScore(sca)$uni  # 找非恆等截距
sca_p &lt;- cfa(m, hs, group = "school",
             group.equal = c("loadings", "intercepts"),
             group.partial = c("x3 ~ 1", "x7 ~ 1"))</code></pre>
    </div>
    <div data-pane="mp" hidden>
      <div class="code-head"><span>Mplus · MODEL = CONFIGURAL METRIC SCALAR 捷徑</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>VARIABLE: NAMES = sch x1-x9;
          USEVARIABLES = x1-x9;
          GROUPING = sch (1 = Pasteur 2 = GrantWhite);
ANALYSIS: ESTIMATOR = ML;
          MODEL = CONFIGURAL METRIC SCALAR;
MODEL:    visual BY x1-x3; textual BY x4-x6; speed BY x7-x9;

! 部分純量恆等（移除 MODEL = 捷徑，在第二組放開 x3 x7 截距）：
! MODEL GrantWhite: [x3 x7];</code></pre>
    </div>
    <div data-pane="cmp" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>模型</th><th>χ²(df)</th><th>CFI</th><th>ΔCFI</th><th>判讀</th></tr></thead>
        <tbody>
          <tr><td>Configural</td><td class="num">115.85 (48)</td><td class="num">.923</td><td class="num">—</td><td>基準（R 與 Mplus 完全一致）</td></tr>
          <tr><td>Metric</td><td class="num">124.04 (54)</td><td class="num">.921</td><td class="num">−.002</td><td class="pass">通過（可比較路徑係數）</td></tr>
          <tr><td>Full Scalar</td><td class="num">164.10 (60)</td><td class="num">.882</td><td class="num">−.039</td><td class="fail">不通過（超出 −.01）</td></tr>
          <tr><td>Partial Scalar（放開 x3, x7）</td><td class="num">129.42 (58)</td><td class="num">.919</td><td class="num">−.002</td><td class="pass">通過（2/9 ≤ 50%，可比較潛在平均）</td></tr>
        </tbody>
      </table></div>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：部分恆等性的「半數原則」與實務底線</h4>
  <ul>
    <li>若某構念超過 <strong>50% 題項</strong>不恆等（例如 4 題中有 3 題不恆等），則不可強行比較潛在平均，應改為深入探討「為何兩個群體對該構念的理解不同」（本身就是文化或脈絡發現）。</li>
  </ul>
</div>
`
  },
  {
    id: "c12",
    num: "12",
    level: "l3",
    levelLabel: "進階",
    group: "進階 · 跨組・跨時・跨層與報告",
    title: "縱貫面板模型：LGCM、CLPM、RI-CLPM、LGCMSR 與 LOOP",
    en: "Longitudinal Panel Models: Growth Curves, Cross-Lagged Models & LOOP Package",
    source: "依據：Gordon 2026 正式課程 D3 上/下午、D4 上午；LGM.pptx；LOOP_0.1.0 Documentation；Mulder & Hamaker (2021)；Usami et al. (2019)",
    papers: ["mulder2021", "usami2019"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li><strong>真正縱貫研究（True Longitudinal）的前置雙檢核：</strong>① <strong>流失偏誤檢定（Attrition Bias Test）</strong>——必須比較「模型關鍵核心變數」（而非只比性別年齡）在留存者與退出者間是否不同；② <strong>縱貫測量恆等性（Longitudinal ME/I）</strong>。</li>
    <li><strong>潛在成長曲線模型（LGCM）：</strong>捕捉「個體隨時間變化的平均軌跡（截距平均、斜率平均）」與「個別差異（截距變異、斜率變異）」；支援線性、二次與非線性（unspecified）。</li>
    <li><strong>CLPM vs. RI-CLPM：</strong>傳統 CLPM 混雜了「個體間穩定特質差異」與「個體內短期波動」；<strong>RI-CLPM（Random Intercept CLPM）</strong>加入隨機截距將兩者分離，交叉落後係數代表純粹的<strong>個體內（within-person）互惠關係</strong>（<button class="cite-link" data-paper="mulder2021">Mulder &amp; Hamaker, 2021</button>）。</li>
    <li><strong>Gordon 的關鍵平衡觀點：</strong>RI-CLPM 不是萬靈丹！它移除了個體間差異，會大幅放大標準誤（SE），若你的理論假設本身是「個體間差異如何隨時間相互影響」，硬跑 RI-CLPM 反而背離理論。</li>
  </ul>
</div>

<h3>一、縱貫模型選擇決策樹（<button class="cite-link" data-paper="usami2019">Usami et al., 2019</button> &amp; Gordon D3）<span class="en">Longitudinal Model Decision Tree</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>核心研究問題</th><th>推薦模型</th><th><code>LOOP</code> 套件函式</th><th>關鍵特性與波數建議</th></tr></thead>
  <tbody>
    <tr><td>個體隨時間如何成長？起點與速度有何個別差異？</td><td><strong>LGCM</strong>（潛在成長曲線模型）</td><td><code>LGCM(slope="linear" / "quadratic" / "unspecified")</code></td><td>至少 3 波（非線性/二次建議 4 波以上）；可搭配 PSI 測量模型或 <code>rcs=TRUE</code></td></tr>
    <tr><td>X 與 Y 是否存在跨時互惠影響（不拆個體間差異）？</td><td><strong>CLPM</strong>（交叉落後面板模型）</td><td><code>CLPM(lag = 1 / 2)</code></td><td>實證上（如 Trust 6 波資料）將 <code>lag=1</code> 擴增為 <code>lag=2</code>，CFI 從 .819 飆升至 .959！季節資料甚至需考慮 lag=4</td></tr>
    <tr><td>「當這個人比<em>自己平常</em>更信任時，下一波是否更不孤獨？」（純個體內歷程）</td><td><strong>RI-CLPM</strong>（隨機截距交叉落後模型）</td><td><code>RICLPM(no.waves = 3+)</code></td><td>至少 3 波；隨機截距吸收穩定特質，自我迴歸係數大幅下降、SE 變大</td></tr>
    <tr><td>同時存在長期成長趨勢＋短期偏離軌跡之互惠互動？</td><td><strong>LGCMSR</strong>（帶結構殘差之成長模型）或 <strong>ALT</strong></td><td><code>LGCMSR()</code> / <code>ALT()</code></td><td>LGCMSR 對「殘差」做交叉落後，ALT 對「觀察值」做交叉落後</td></tr>
    <tr><td>分離「穩定特質 Trait＋自迴歸狀態 AR＋隨機狀態 State」？</td><td><strong>STARTS</strong></td><td><code>STARTS()</code></td><td>需要較多波次（通常 4–6 波以上）與大樣本</td></tr>
    <tr><td>聚焦「波次間變化量（Δ）本身」的預測關係？</td><td><strong>LCS / LCSCC</strong>（潛在變化分數模型）</td><td><code>LCS()</code> / <code>LCSCC()</code></td><td>分析變化量如何驅動後續變化</td></tr>
  </tbody>
</table></div>

<h3>二、實跑對照：LGCM（Demo.growth）與 CLPM vs. RI-CLPM（Trust 資料）<span class="en">Real-Run Longitudinal Benchmarks</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>實作：R <code>lavaan</code>、<code>LOOP 0.1.0</code> 與 Mplus 實跑對照</b>
    <div class="seg">
      <button type="button" class="on" data-tab="lgm">LGCM（R &amp; Mplus）</button>
      <button type="button" data-tab="ri">RI-CLPM（lavaan 手寫除錯版）</button>
      <button type="button" data-tab="loop">R · LOOP 一鍵系列</button>
      <button type="button" data-tab="cmp">CLPM vs RI-CLPM 數字比較</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="lgm">
      <div class="code-head"><span>R · lavaan 潛在成長曲線模型（實跑 Demo.growth, N = 400）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>lg &lt;- '
  i =~ 1*t1 + 1*t2 + 1*t3 + 1*t4          # 截距因素：負荷全固定 1
  s =~ 0*t1 + 1*t2 + 2*t3 + 3*t4          # 線性斜率：非線性改為 0*t1 + t2 + t3 + 1*t4
'
fg &lt;- growth(lg, data = Demo.growth)
summary(fg, fit.measures = TRUE, standardized = TRUE)
# 實跑結果：χ²(5)=8.07, CFI=.998, RMSEA=.039, SRMR=.012
# 截距平均=0.615(變異=1.932), 斜率平均=1.006(變異=0.587), 截距-斜率共變=0.618 (r≈.58)</code></pre>
      <div class="code-head"><span>Mplus · 等價簡潔寫法（結果完全一致）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>MODEL:  i s | t1@0 t2@1 t3@2 t4@3;        ! 非線性改為 i s | t1@0 t2* t3* t4@1;</code></pre>
    </div>
    <div data-pane="ri" hidden>
      <div class="code-head"><span>R · lavaan 三波 RI-CLPM（已修正手動變異宣告坑！）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>riclpm &lt;- '
  # 1. 隨機截距（穩定個人間差異）
  RIx =~ 1*x1 + 1*x2 + 1*x3
  RIy =~ 1*y1 + 1*y2 + 1*y3
  # 2. 個人內波動成分
  wx1 =~ 1*x1; wx2 =~ 1*x2; wx3 =~ 1*x3
  wy1 =~ 1*y1; wy2 =~ 1*y2; wy3 =~ 1*y3
  # 3. 個人內自我迴歸與交叉落後
  wx2 ~ wx1 + wy1;  wy2 ~ wx1 + wy1
  wx3 ~ wx2 + wy2;  wy3 ~ wx2 + wy2
  # 4. 同波相關與殘差變異（使用 lavaan() 函式時必須全部明寫！）
  wx1 ~~ wy1; wx2 ~~ wy2; wx3 ~~ wy3
  wx1 ~~ wx1; wy1 ~~ wy1; wx2 ~~ wx2; wy2 ~~ wy2; wx3 ~~ wx3; wy3 ~~ wy3
  # 5. 隨機截距變異與共變，且與第一波個人內正交
  RIx ~~ RIx; RIy ~~ RIy; RIx ~~ RIy
  RIx + RIy ~~ 0*wx1 + 0*wy1
  # 6. 觀察變數誤差變異固定為 0
  x1 ~~ 0*x1; x2 ~~ 0*x2; x3 ~~ 0*x3; y1 ~~ 0*y1; y2 ~~ 0*y2; y3 ~~ 0*y3
'
fit &lt;- lavaan(riclpm, data = d, meanstructure = TRUE, int.ov.free = TRUE,
              missing = "fiml", estimator = "MLR")</code></pre>
    </div>
    <div data-pane="loop" hidden>
      <div class="code-head"><span>R · LOOP 套件完整工作流（Gordon 2026）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(MEI); library(LOOP)
# 1. 流失偏誤檢定（比較模型關鍵變數）
attrition.bias.test(data.source = Data, variables = c("mTrust", "mLonely", "mLS"), no.waves = 6)

# 2. 縱貫測量恆等性（先建 PMI / PSI）
LGCompareLoadings(Model_CLPM, Data, no.waves = 4, Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")
LGCompareMeans(PMI.Model.R, Data, no.waves = 4, Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")

# 3. 一鍵跑成長模型與交叉落後模型（支援 rcs = TRUE 處理大樣本測量模型）
LGCM(measurement.model = PSI.Model.R, rcs = TRUE, data.source = Data, no.waves = 4,
     slope = "linear", Type1 = 0.05, Type1Adj = "BON", X = "Lonely", Y = "LS")
CLPM(data.source = Trust, no.waves = 6, lag = 2, X = "trust", Y = "lonely")
RICLPM(data.source = Trust, no.waves = 3, lag = 1, X = "trust", Y = "lonely")
LGCMSR(data.source = Trust, no.waves = 6, lag = 1, slope = "linear", X = "trust", Y = "lonely")</code></pre>
    </div>
    <div data-pane="cmp" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>Trust 資料 T1–T3（N = 1,000 實跑）</th><th>CLPM</th><th>RI-CLPM（lavaan 與 LOOP 一致）</th></tr></thead>
        <tbody>
          <tr><td>模型適配</td><td class="fail">χ²(4)=113.29, CFI=.919, RMSEA=.185</td><td class="pass">χ²(1)=0.25, CFI=1.000, RMSEA=.000</td></tr>
          <tr><td>trust T1 → trust T2（自我迴歸）</td><td class="num">0.457 (0.029)***</td><td class="num">0.070 (0.066) n.s.</td></tr>
          <tr><td>lonely T2 → lonely T3（自我迴歸）</td><td class="num">0.588 (0.027)***</td><td class="num">0.237 (0.061)***</td></tr>
          <tr><td>trust T2 → lonely T3（交叉落後）</td><td class="num">−0.075 (0.024)**</td><td class="num">−0.094 (0.044)*</td></tr>
          <tr><td>lonely T2 → trust T3（交叉落後）</td><td class="num">−0.120 (0.034)***</td><td class="num">−0.151 (0.068)*</td></tr>
        </tbody>
      </table></div>
      <p class="fb">可見 CLPM 的高自我迴歸係數（.46/.59）很大一部分來自穩定特質差異；RI-CLPM 抽離穩定特質後，自我迴歸大降，但 SE 幾乎翻倍。</p>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：寫縱貫論文最常被審稿人退件的兩個盲點</h4>
  <ul>
    <li><strong>流失偏誤檢定比錯變數：</strong>很多學生只檢驗「留下來的人與退出者的性別、年齡是否不同」，Gordon 提醒審稿人真正在乎的是「<strong>核心變數（如 T1 倦怠高的人是不是後來都不填了）</strong>」有沒有差異！</li>
    <li><strong>時間間隔（Time Lag）要有理論依據：</strong>隔一天、隔兩週還是隔一年？間隔太短效果還沒發生，間隔太長效果已經消退。</li>
  </ul>
</div>
`
  },
  {
    id: "c13",
    num: "13",
    level: "l3",
    levelLabel: "進階",
    group: "進階 · 跨組・跨時・跨層與報告",
    title: "多層次研究：聚合指標、團隊構念、MLM vs. MSEM 與 ESM",
    en: "Multilevel Research: Aggregation (ICC/rwg), Team Constructs, MLM vs. MSEM, ESM & Cross-Level Models",
    source: "依據：熊欣華 單元 08、10、Mplus Models 5–11、第四次小考 Q3–Q5；Gordon D4 上/下午；2026/12 Workshop 3（lavaan 跨層中介與調節中介）；Hofmann (1997)；James et al. (1993)；Bliese (2000)；Enders & Tofighi (2007)；Lüdtke et al. (2008)；Preacher et al. (2010)；Fisher & To (2012)；González-Romá & Hernández (2017)；Chan (2019)；Johns (2018)",
    papers: ["james1993", "bliese2000", "enders2007", "hofmann1997", "ludtke2008", "preacher2010", "fisher2012", "gonzalezroma2017", "chan2019", "johns2018", "lau2021"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>區分<strong>「巢套資料（Nested Data）」</strong>與<strong>「多層次理論（Multilevel Theory）」</strong>：若理論只在單一層次，僅須加 <code>cluster = "group"</code>（Mplus <code>TYPE = COMPLEX</code>）校正標準誤；唯有理論橫跨層次才須建構多層次模型！</li>
    <li>三大聚合指標（共享構念必要條件）：<strong>ICC(1)</strong>（組間變異比例，熊 &gt; .12 / Gordon ≥ .10）、<strong>ICC(2)</strong>（組平均信度，&gt; .70）、<strong>r<sub>wg(j)</sub></strong>（組內一致性，&gt; .70）（<button class="cite-link" data-paper="james1993">James et al., 1993</button>; <button class="cite-link" data-paper="bliese2000">Bliese, 2000</button>）。</li>
    <li>中心化原則（<button class="cite-link" data-paper="enders2007">Enders &amp; Tofighi, 2007</button>）：欲得純組內效果（Level-1）及檢驗跨層交互作用，Level-1 預測變數採<strong>組平均中心化（Group-mean centering / CWC）</strong>；Level-2 變數採<strong>總平均中心化（Grand-mean centering / GMC）</strong>。</li>
    <li><strong>MLM vs. MSEM（<button class="cite-link" data-paper="ludtke2008">Lüdtke et al., 2008</button>; <button class="cite-link" data-paper="preacher2010">Preacher et al., 2010</button>）：</strong>觀察組平均含抽樣誤差會壓低組間效果，MSEM 以<strong>潛在組平均（latent group mean）</strong>校正之，但須滿足「組數 ≥ 100、每組 ≥ 10 人、ICC ≥ .10」（日記研究最符合）。</li>
    <li><strong>多層次不可做一般 bootstrap！</strong>間接效果與跨層調節中介改用 <strong>Monte Carlo 模擬（<code>mccimm</code> / <code>momo</code>）</strong>。</li>
  </ul>
</div>

<h3>一、團隊層次構念類型（<button class="cite-link" data-paper="chan2019">Chan, 2019</button>）與聚合檢定<span class="en">Team-Level Constructs &amp; Aggregation</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>團隊構念類型</th><th>本質與題目措辭（Referent）</th><th>需要 ICC(2) / r<sub>wg(j)</sub> 嗎？</th><th>範例</th></tr></thead>
  <tbody>
    <tr><td><strong>客觀/全局性質（Global / Configural）</strong></td><td>直接觀察團隊特徵或客觀加總（形成性）</td><td class="mid">不需要</td><td>公司規模、團隊人數、性別多元比例（第四次小考 Q4）</td></tr>
    <tr><td><strong>直接共識（Direct Consensus）</strong></td><td>問「<em>我</em>感到滿意」，再聚合成團隊平均</td><td class="pass">需要（高一致性證據）</td><td>團隊平均滿意度</td></tr>
    <tr><td><strong>參照轉移共識（Referent-Shift Consensus）</strong></td><td>問「<em>我們團隊成員</em>彼此支持」（反映性共享構念）</td><td class="pass">必須！（最推薦用於氣候/文化）</td><td>團隊創新氣候、團隊心理安全感</td></tr>
    <tr><td><strong>離散模型（Dispersion Model）</strong></td><td>以組內標準差 SD 作為構念本身</td><td>看離散變異意義</td><td>氣候強度（climate strength）</td></tr>
  </tbody>
</table></div>

<div class="formula">ICC(1) = τ₀₀ / (τ₀₀ + σ²)　｜　ICC(2) = k·ICC(1) / [1 + (k − 1)·ICC(1)]　｜　r<sub>wg(1)</sub> = 1 − s² / σ²<sub>EU</sub>，σ²<sub>EU</sub> = (A² − 1) / 12</div>
<p class="fb">均勻隨機變異 σ²<sub>EU</sub>：5 點量表 = <strong>2.0</strong>，7 點量表 = <strong>4.0</strong>（在 R <code>multilevel::rwg.j(..., ranvar = 2)</code> 中輸入）。</p>
<div data-lab="lab-icc"></div>

<h3>二、熊欣華教授 Mplus 多層次進階光譜（Models 6–11）<span class="en">HLM Progression in Mplus</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>模型名稱</th><th>Level-1 方程式</th><th>Level-2 方程式</th><th>幾何圖形與研究目的</th></tr></thead>
  <tbody>
    <tr><td><strong>Model 6 · Null Model（空模型）</strong></td><td>Y<sub>ij</sub> = β<sub>0j</sub> + r<sub>ij</sub></td><td>β<sub>0j</sub> = γ<sub>00</sub> + u<sub>0j</sub></td><td>拆解組內 σ² 與組間 τ₀₀，計算 <strong>ICC(1)</strong></td></tr>
    <tr><td><strong>Model 7 · ANCOVA（隨機截距、固定斜率）</strong></td><td>Y<sub>ij</sub> = β<sub>0j</sub> + β<sub>1j</sub>X<sub>ij</sub> + r<sub>ij</sub></td><td>β<sub>0j</sub> = γ<sub>00</sub> + u<sub>0j</sub>；β<sub>1j</sub> = γ<sub>10</sub></td><td><strong>多條平行線、截距不同</strong>（無 u<sub>1j</sub>，第四次小考 Q3）</td></tr>
    <tr><td><strong>Model 8 · Random Coefficients（隨機斜率）</strong></td><td>Y<sub>ij</sub> = β<sub>0j</sub> + β<sub>1j</sub>X<sub>ij</sub> + r<sub>ij</sub></td><td>β<sub>0j</sub> = γ<sub>00</sub> + u<sub>0j</sub>；<strong>β<sub>1j</sub> = γ<sub>10</sub> + u<sub>1j</sub></strong></td><td><strong>斜率發散不平行</strong>；檢驗斜率變異 τ₁₁ 是否顯著（跨層調節的前提！）</td></tr>
    <tr><td><strong>Model 9 · Means-as-Outcomes</strong></td><td>Y<sub>ij</sub> = β<sub>0j</sub> + r<sub>ij</sub></td><td>β<sub>0j</sub> = γ<sub>00</sub> + γ<sub>01</sub>Z<sub>j</sub> + u<sub>0j</sub></td><td>以組層 Z 預測組平均 Y（即 2-1 主效果）</td></tr>
    <tr><td><strong>Model 10 · Intercepts-as-Outcomes</strong></td><td>Y<sub>ij</sub> = β<sub>0j</sub> + β<sub>1j</sub>X<sub>ij</sub> + r<sub>ij</sub></td><td>β<sub>0j</sub> = γ<sub>00</sub> + γ<sub>01</sub>Z<sub>j</sub> + u<sub>0j</sub>；β<sub>1j</sub> = γ<sub>10</sub></td><td>同時納入 L1 的 X 與 L2 的 Z 預測 Y</td></tr>
    <tr><td><strong>Model 11 · Intercepts-and-Slopes-as-Outcomes</strong></td><td>Y<sub>ij</sub> = β<sub>0j</sub> + β<sub>1j</sub>X<sub>ij</sub> + r<sub>ij</sub></td><td>β<sub>0j</sub> = γ<sub>00</sub> + γ<sub>01</sub>Z<sub>j</sub> + u<sub>0j</sub>；<strong>β<sub>1j</sub> = γ<sub>10</sub> + γ<sub>11</sub>Z<sub>j</sub> + u<sub>1j</sub></strong></td><td><strong>跨層調節（Cross-level Moderation）</strong>：高層 Z 調節 L1 斜率 X→Y（看 γ<sub>11</sub>）！</td></tr>
  </tbody>
</table></div>

<h3>三、多層次中介（1-1-1 / 2-1-1）、跨層調節中介與日記研究（ESM）<span class="en">Multilevel Mediation, Cross-Level ModMed &amp; ESM</span></h3>
<ul>
  <li><strong>「跨層直接效果的真相」（Gordon D4 下午）：</strong>Level-2 變數在組內是常數，<strong>不可能解釋 Level-1 的組內變異</strong>！所謂 2→1 效果，本質上是 L2 變數解釋 L1 結果的「組間平均（Between part）」，或是調節 L1 斜率。</li>
  <li><strong>1-1-1 中介模型：</strong>必須拆解出<strong>組內間接效果（a<sub>w</sub> × b<sub>w</sub>）</strong>與<strong>組間間接效果（a<sub>b</sub> × b<sub>b</sub>）</strong>，不可混為一談（<button class="cite-link" data-paper="preacher2010">Preacher et al., 2010</button>）。</li>
  <li><strong>2-1-1 中介模型：</strong>X 在組層，因此 X→M→Y 的間接效果<strong>只存在於組間層次（a<sub>b</sub> × b<sub>b</sub>）</strong>！</li>
  <li><strong>經驗抽樣法 / 日記研究（ESM，<button class="cite-link" data-paper="fisher2012">Fisher &amp; To, 2012</button>）：</strong>資料結構為「天（Level-1）巢套於人（Level-2）」。每天的心情、助人行為是 <strong>Level-1</strong>；穩定人格特質是 <strong>Level-2</strong>（第四次小考 Q5）。日記研究的 ICC 通常高達 .40–.60，非常適合 MSEM！</li>
</ul>

<div class="impl-box">
  <div class="impl-head">
    <b>實作：R（<code>multilevel</code> / <code>lme4</code> / <code>lavaan</code> / <code>LOOP::ML</code>）與 Mplus 實跑對照</b>
    <div class="seg">
      <button type="button" class="on" data-tab="r_agg">R · ICC / rwg / lme4</button>
      <button type="button" data-tab="r_lav">R · lavaan &amp; LOOP MSEM (2026/12)</button>
      <button type="button" data-tab="mp">Mplus · 1-1-1 / 跨層調節中介</button>
      <button type="button" data-tab="cmp">bh1996 MLM vs MSEM 實跑對照</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="r_agg">
      <div class="code-head"><span>R · 聚合指標（熊課 HW4）與 lme4 隨機斜率</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(multilevel); library(lme4)
data(bh1996)

# 1. ICC(1), ICC(2) 與多題 rwg(j)（5點量表 ranvar=2；7點量表 ranvar=4）
a &lt;- aov(WBEING ~ as.factor(GRP), data = bh1996)
ICC1(a); ICC2(a)
rw &lt;- rwg(bh1996$LEAD, bh1996$GRP, ranvar = 2); mean(rw$rwg)
# 多題版：rwg.j(df[, c("z1","z2","z3")], df$Group, ranvar = 2)

# 2. 組平均中心化 + 組平均放 Level-2
bh1996$HRS_gm  &lt;- ave(bh1996$HRS, bh1996$GRP)
bh1996$HRS_cwc &lt;- bh1996$HRS - bh1996$HRS_gm
ml &lt;- lmer(WBEING ~ HRS_cwc + I(HRS_gm - mean(HRS_gm)) + (1 | GRP), data = bh1996, REML = FALSE)
# 隨機斜率檢定：
ml_rs &lt;- lmer(WBEING ~ HRS_cwc + (1 + HRS_cwc | GRP), data = bh1996, REML = FALSE)
anova(ml, ml_rs)</code></pre>
    </div>
    <div data-pane="r_lav" hidden>
      <div class="code-head"><span>R · lavaan 兩層 MSEM（1-1-1 / 2-1-1）與 LOOP::ML + mccimm</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan); library(LOOP); library(mccimm)

# 1. 若理論只在單層但資料巢套 → cluster= 校正標準誤
fit_complex &lt;- sem(model_single, data = d, estimator = "MLR", cluster = "clus")

# 2. LOOP::ML() 一鍵建置 1-1-1 MSEM / MLM / ESM（自動輸出 ICC）
MSEM_111 &lt;- ML(model = 'D_M ~ D_X; D_Y ~ D_M + D_X', data.source = d, Cluster = "id", L2 = TRUE)
mccimm_lavaan(MSEM_111, a1 = "L1p1", a2 = "L1p2")   # Within 間接效果 Monte Carlo CI
mccimm_lavaan(MSEM_111, a1 = "L2p1", a2 = "L2p2")   # Between 間接效果 Monte Carlo CI
mccimm_lavaan_fun(MSEM_111, Sfunction = "L2p1*L2p2 - L1p1*L1p2") # 跨層間接差異

# 3. lavaan 原生兩層 2-1-1 跨層中介（2026/12 Workshop 3 主軸）
m_211 &lt;- '
  level: 1
    D_Y ~ bw*D_M
  level: 2
    D_M ~ ab*G_X
    D_Y ~ bb*D_M + cb*G_X
'
fit_211 &lt;- sem(m_211, data = d, cluster = "id", estimator = "MLR")
mccimm_lavaan(fit_211, a1 = "ab", a2 = "bb")</code></pre>
    </div>
    <div data-pane="mp" hidden>
      <div class="code-head"><span>Mplus · 跨層調節式中介（熊欣華期末考模板 5：隨機斜率 |）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>TITLE:    Cross-level moderated mediation (Random Slope);
DATA:     FILE = obd2.dat;
VARIABLE: NAMES = TeamNo JA NSA JP tSL;
          USEVARIABLES = JA NSA JP tSL;
          CLUSTER = TeamNo;
          WITHIN = JA;
          BETWEEN = tSL;
DEFINE:   CENTER JA (GROUPMEAN);
          CENTER tSL (GRANDMEAN);
ANALYSIS: TYPE = TWOLEVEL RANDOM;
          ESTIMATOR = MLR;
MODEL:
  %WITHIN%
    slope1 | NSA ON JA;         ! ★ 讓 L1 路徑 JA→NSA 的斜率隨機
    JP ON NSA (b);
    JP ON JA;
  %BETWEEN%
    NSA ON tSL (a2);
    slope1 ON tSL (a3);         ! ★ 組層變數 tSL 調節 L1 斜率
    [slope1] (a1);              ! 平均斜率
MODEL CONSTRAINT:
    NEW(IMM);
    IMM = a3*b;                 ! 跨層調節式中介指標（搭配 Monte Carlo CI）
OUTPUT:   SAMPSTAT TECH3;       ! TECH3 輸出參數共變矩陣供 Monte Carlo 模擬</code></pre>
    </div>
    <div data-pane="cmp" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th><code>bh1996</code>（7,382 士兵 / 99 連隊實跑）</th><th>R <code>lme4</code>（MLM 觀察組平均）</th><th>Mplus <code>TWOLEVEL</code>（MSEM 潛在組平均）</th></tr></thead>
        <tbody>
          <tr><td>WBEING 的 ICC(1)（τ₀₀ / σ²）</td><td class="num">.043（0.035 / 0.789）</td><td class="num">.043（0.035 / 0.789）</td></tr>
          <tr><td>組內效果 HRS（Within）</td><td class="num">−0.047 (0.005)</td><td class="num">−0.046 (0.006)</td></tr>
          <tr><td><strong>組間效果 HRS（Between）</strong></td><td class="num"><strong>−0.173 (0.019)</strong>（往 0 衰減）</td><td class="num"><strong>−0.187 (0.020)</strong>（校正抽樣誤差！）</td></tr>
          <tr><td>脈絡效果（Between − Within）</td><td class="num">—</td><td class="num">−0.140 (0.022)</td></tr>
        </tbody>
      </table></div>
      <p class="fb">這組真實對照完美驗證了 <button class="cite-link" data-paper="ludtke2008">Lüdtke et al. (2008)</button> 的核心論點：觀察組平均因含抽樣誤差會壓低組間係數（−0.173 vs. −0.187），MSEM 以潛在組平均校正後更準確。</p>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：用「bh1996」教學生看懂 ICC(1) 與 ICC(2) 的差別</h4>
  <ul>
    <li><code>bh1996</code> 的 ICC(1) 只有 .043，ICC(2) 卻高達 .772！因為平均每連隊高達 75 人（k = 75）。課堂上拉動互動實驗室的「每組人數 k」，讓學生親眼看見 Spearman-Brown 公式中 k 如何左右 ICC(2)。</li>
  </ul>
</div>
`
  },
  {
    id: "c14",
    num: "14",
    level: "l3",
    levelLabel: "進階",
    group: "進階 · 跨組・跨時・跨層與報告",
    title: "研究報告撰寫：APA 7th Results 模板與 AMJ Research Canvas",
    en: "Writing Empirical Reports: APA 7th Results Templates & The AMJ Management Research Canvas",
    source: "依據：熊欣華 單元 12 研究報告撰寫；Dorobantu, Gruber, Ravasi & Wellman (2024, AMJ)；Gordon 2025/2026 Results 寫作規範",
    papers: ["dorobantu2024", "cheung2024", "cheung2021", "becker2016"],
    body: `
<div class="key-box">
  <h4>本章要能說明與做到的事</h4>
  <ul>
    <li>運用 <strong>AMJ Management Research Canvas</strong>（<button class="cite-link" data-paper="dorobantu2024">Dorobantu et al., 2024, AMJ</button>）在動筆前即檢驗「研究問題—理論—方法—發現—貢獻」五塊拼圖是否高度對齊（alignment）。</li>
    <li>掌握頂尖 OB 期刊 <strong>Results 章節的五段黃金骨架</strong>：① 敘述統計與相關表 → ② 測量模型（CFA 四步驟 + 替代模型比較）→ ③ 結構模型適配 → ④ 假設檢定（未標準化係數、SE、95% CI、ΔR²）→ ⑤ 補充與穩健性分析（有無控制變數對照、共同方法變異診斷）。</li>
    <li>善用下方「選方法小幫手」與可直接修改套用的 APA 7th 中英寫作模板。</li>
  </ul>
</div>

<h3>一、選方法小幫手（研究設計與分析決策器）<span class="en">Interactive Method Selector</span></h3>
<div data-lab="lab-pick"></div>

<h3>二、<button class="cite-link" data-paper="dorobantu2024">Dorobantu et al. (2024)</button> AMJ Management Research Canvas<span class="en">Research Alignment Blueprint</span></h3>
<p><em>Academy of Management Journal</em> 編輯團隊提出這套九格畫布，專門解決博士生論文常見的「前言寫一套、方法測另一套、討論講第三套」的斷裂問題：</p>
<div class="table-wrap"><table>
  <thead><tr><th>畫布模組</th><th>必須回答的核心自檢問題</th></tr></thead>
  <tbody>
    <tr><td><strong>1. 現象與對話（Conversation &amp; Hook）</strong></td><td>我們正在加入哪一場學術對話？為何這對理論與管理實務都很重要？</td></tr>
    <tr><td><strong>2. 研究問題（Research Question）</strong></td><td>問題是否聚焦、明確，且與後續所有假設一對一對應？</td></tr>
    <tr><td><strong>3. 理論透鏡（Theoretical Lens）</strong></td><td>核心理論機制為何？構念定義（Podsakoff, 2016）與層次（Chan, 2019）是否一致？</td></tr>
    <tr><td><strong>4. 假設與架構（Hypotheses &amp; Model）</strong></td><td>每條路徑都有獨立且具說服力的理論推演，而非拼湊「文獻說 A 與 B 有關」？</td></tr>
    <tr><td><strong>5. 研究場域與樣本（Setting &amp; Sample）</strong></td><td>樣本為何適合檢驗此理論？抽樣與時序設計如何應對內外效度與 CMV？</td></tr>
    <tr><td><strong>6. 測量與操作化（Measures）</strong></td><td>是否通過四步驟（適配、CR/ω<sub>H</sub>、AVE、區辨）與必要之測量恆等性（ME/I）？</td></tr>
    <tr><td><strong>7. 分析策略（Analytical Strategy）</strong></td><td>統計模型是否匹配資料結構（潛在 vs. 觀察、巢套 vs. 獨立、縱貫 vs. 橫斷）？</td></tr>
    <tr><td><strong>8. 穩健性檢查（Robustness Checks）</strong></td><td>有無控制變數結果一致嗎？替代模型（反向因果、二次項、不同估計法）檢驗了嗎？</td></tr>
    <tr><td><strong>9. 理論貢獻與邊界（Contribution &amp; Limitations）</strong></td><td>我們如何「改變（not just add to）」既有理論認知？誠實交代設計限制（避免強因果詞彙）。</td></tr>
  </tbody>
</table></div>

<h3>三、APA 7th Results 專業撰寫模板（中英對照，點即可複製）<span class="en">Publication-Ready Results Templates</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>直接套用：CFA、中介、潛在調節與多層次 Results 段落</b>
    <div class="seg">
      <button type="button" class="on" data-tab="zh">繁體中文博碩論範本</button>
      <button type="button" data-tab="en">English Journal (AMJ / JAP) Template</button>
      <button type="button" data-tab="chk">投稿前最終檢核清單</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="zh">
      <div class="code-head"><span>繁體中文 · APA 7th Results 完整骨架</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>【測量模型與信效度】
本研究以 R 套件 lavaan（MLR 穩健估計法）與 measureQ（2,000 次 bootstrap）檢驗四因子測量模型。結果顯示假設之四因子模型具備良好整體適配度（χ²(df) = xxx, p &lt; .001, CFI = .96, RMSEA = .05, 90% CI [.04, .06], SRMR = .04），且顯著優於各替代合併模型（Δχ² 均達顯著，p &lt; .001）。各構念之組合信度（CR）介於 .82 至 .91（90% CI 上限皆 ≥ .80），所有標準化因素負荷介於 .68 至 .89，平均變異萃取量（AVE）介於 .58 至 .74（90% CI 上限皆 ≥ .50），且構念間潛在相關均低於 .70（且 AVE 均大於共享變異 r²），依 Cheung 等人（2024）判準，支持良好信度、聚斂效度與區辨效度。

【中介效果】
在保留 X 對 Y 直接效果（c' = 0.04, SE = 0.06, p = .56）的模型下，X 與 M 呈顯著正相關（a = 0.55, SE = 0.06, p &lt; .001），M 與 Y 亦呈顯著正相關（b = 0.45, SE = 0.06, p &lt; .001）。以 5,000 次偏誤校正拔靴法（bias-corrected bootstrap）估計，X 透過 M 對 Y 之間接效果為 0.25，95% CI [0.18, 0.34] 不包含 0，假設 1 獲得支持。

【潛在調節與調節式中介】
依 Cheung 等人（2021）四步驟程序，無交互作用之線性結構模型（Model 2）適配良好。進一步以 modsem 套件之 LMS 估計法加入潛在交互作用項 X × W（Model 3），對數概似差異檢定顯示模型適配顯著改善（D = xx.xx, df = 1, p &lt; .001, ΔR² = .04），潛在交互作用係數顯著為正（a₃ = 0.20, SE = 0.05, p &lt; .001）。以 5,000,000 次蒙地卡羅模擬（mccimm）估計，調節式中介指標 IMM = 0.071，95% 偏誤校正 CI [0.035, 0.116] 不包含 0。條件間接效果顯示，當 W 較高（+1 SD）時間接效果顯著（0.162, 95% CI [0.107, 0.234]），當 W 較低（−1 SD）時則不顯著（0.020, 95% CI [−0.034, 0.076]），假設 2 獲得支持。

【穩健性檢查】
依 Becker 等人（2016）建議，本研究同時執行不含控制變數之分析，所有假設之顯著性與方向均維持不變。</code></pre>
    </div>
    <div data-pane="en" hidden>
      <div class="code-head"><span>English · APA 7th Publication-Ready Paragraph</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>Measurement Model. Following Cheung et al.'s (2024) best-practice recommendations, we evaluated our measurement model using CFA with MLR estimation and the measureQ package in R (2,000 bootstrap samples). The hypothesized four-factor model demonstrated good fit to the data, χ²(df) = xxx, p &lt; .001, CFI = .96, RMSEA = .05 (90% CI [.04, .06]), SRMR = .04, and fitted significantly better than alternative nested models. Construct reliabilities (CR) ranged from .82 to .91, all standardized factor loadings exceeded .68, AVEs ranged from .58 to .74, and inter-factor correlations were below .70, indicating no concerns regarding reliability, convergent validity, or discriminant validity.

Hypothesis Testing. Accounting for the direct path from X to Y (c' = 0.04, SE = 0.06, p = .56), the indirect effect of X on Y via M was positive and significant (ab = 0.25, 95% bias-corrected bootstrap CI [0.18, 0.34]), supporting Hypothesis 1. Following Cheung et al. (2021), adding the latent interaction term (X × W) via LMS significantly improved model fit (ΔR² = .04, D = xx.xx, df = 1, p &lt; .001; a₃ = 0.20, SE = 0.05, p &lt; .001). Monte Carlo simulations (5,000,000 replications) yielded a significant index of moderated mediation (IMM = 0.071, 95% BC CI [0.035, 0.116]). Specifically, the conditional indirect effect was significant at high W (+1 SD: 0.162, 95% BC CI [0.107, 0.234]) but nonsignificant at low W (−1 SD: 0.020, 95% BC CI [−0.034, 0.076]), supporting Hypothesis 2.

Supplementary Analyses. In accordance with Becker et al. (2016), we re-estimated all models without control variables; the pattern and statistical significance of all focal results remained unchanged.</code></pre>
    </div>
    <div data-pane="chk" hidden>
      <ul>
        <li>統計符號斜體規範：<em>N</em>, <em>M</em>, <em>SD</em>, <em>r</em>, <em>b</em>, <em>SE</em>, <em>t</em>, <em>F</em>, <em>p</em>, <em>R</em>² 斜體；希臘字母 χ², β, α, ω, λ 正體；小於 1 且不可能超過 1 的統計量（<em>p</em>, <em>r</em>, CFI, RMSEA, SRMR, AVE, CR）<strong>不寫前導零</strong>（寫 <code>.05</code> 而非 <code>0.05</code>）。</li>
        <li>切勿把兩套軟體（如 R 的 SRMR 與 Mplus 的係數）混搭在同一張表中，請清楚交代所用軟體與版本號（例如 R 4.6.1 / lavaan 0.7-3 / modsem 1.0.24）。</li>
        <li>橫斷面資料一律避免 <em>causes / leads to / increases</em>，改用 <em>is positively associated with / is related to</em>。</li>
        <li>雙尾顯著速算：<code>t = Estimate / SE</code>；|t| &gt; 1.96 ⇒ p &lt; .05；|t| &gt; 2.58 ⇒ p &lt; .01；|t| &gt; 3.29 ⇒ p &lt; .001。</li>
      </ul>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：期末專題設計靈感（借鏡 Gordon 教授評量法）</h4>
  <ul>
    <li>Gordon 2025 課綱最精彩的訓練方式是「<strong>拿一篇剛發表在 <em>JAP / JOB / AMJ</em> 的實證論文＋其模擬資料集，請學生重跑完整 SEM 分析並自己重寫一次 Results 章節</strong>」。這種真實模擬對照訓練，能最快把學生的語法能力轉化為論文發表即戰力！</li>
  </ul>
</div>
`
  }
];
