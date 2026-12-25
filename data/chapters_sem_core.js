/* ==========================================================================
   Track 2 (中階：SEM 核心、CFA/信效度、中介、調節、調節式中介與三向交互)
   Chapters: c06, c07, c08, c09, c10
   ========================================================================== */

window.OB_CHAPTERS_PART2 = [
  {
    id: "c06",
    num: "06",
    level: "l2",
    levelLabel: "中階",
    group: "中階 · SEM 核心與中介調節",
    title: "SEM 核心原理、模型識別、適配指標與估計法",
    en: "Structural Equation Modeling (SEM): Identification, Model Fit, Estimators & Missing Data",
    source: "依據：Gordon SEM 入門 Day 3 上/下午、Day 4 上午；熊欣華 單元 11、Mplus 範例教材；張偉雄等 (2023)；Gana & Broc (2019)；Rosseel (2023)",
    papers: ["cheung2023_ch", "gana2019", "rosseel2023"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li><strong>SEM ＝ 測量模型（Measurement Model，CFA）＋ 結構模型（Structural Model，路徑迴歸）</strong>。它本質上是「理論假設檢定」工具，最大價值是把<strong>測量誤差明確納入估計</strong>，同時處理多個依變數與潛在構念。</li>
    <li>運作原理：反覆調整未知參數，使<strong>模型隱含共變數矩陣 Σ(θ)</strong> 盡可能逼近<strong>樣本觀察共變數矩陣 S</strong>。</li>
    <li>識別先數自由度：<code>df = p(p+1)/2 − q</code>（p 為觀察指標數、q 為自由參數數）。單因素至少需 3 題才可識別、4 題以上才過度識別（可檢驗適配）。</li>
    <li>Gordon 適配鐵則：<strong>CFI（≥ .90 / 理想 .95）、RMSEA（&lt; .08 / 理想 .06）、SRMR（&lt; .08）三者必須同時過關</strong>！χ² 只報不評；TLI 遠低於 CFI 是警訊；適配不過時，係數一律不解讀。</li>
  </ul>
</div>

<h3>一、lavaan 與 Mplus 核心運算子對照<span class="en">Syntax Operators</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>模型意義</th><th>R <code>lavaan</code></th><th>Mplus</th></tr></thead>
  <tbody>
    <tr><td>潛在變數測量模型（Factor loading）</td><td><code>F =~ x1 + x2 + x3</code></td><td><code>F BY x1 x2 x3;</code></td></tr>
    <tr><td>結構迴歸路徑（Regression）</td><td><code>Y ~ X + M</code></td><td><code>Y ON X M;</code></td></tr>
    <tr><td>共變數 / 殘差變異（Covariance / Variance）</td><td><code>x1 ~~ x2</code></td><td><code>x1 WITH x2;</code></td></tr>
    <tr><td>截距 / 平均數（Intercept / Mean）</td><td><code>x1 ~ 1</code></td><td><code>[x1];</code></td></tr>
    <tr><td>固定參數值（Fixed parameter）</td><td><code>F =~ 1*x1</code></td><td><code>F BY x1@1;</code></td></tr>
    <tr><td>參數命名與自訂間接效果</td><td><code>M ~ a*X</code> 與 <code>ind := a*b</code></td><td><code>M ON X (a);</code> 與 <code>MODEL CONSTRAINT: NEW(ind); ind = a*b;</code></td></tr>
  </tbody>
</table></div>

<h3>二、模型識別、自由度（df）與潛在變數尺度設定：徹底講透原理！<span class="en">Identification, Degrees of Freedom &amp; Scale Setting</span></h3>

<div class="analogy-box">
  <h4>💡 白話直覺 1：用「國中解聯立方程式」秒懂模型識別與自由度（df）為何如此重要！</h4>
  <p>SEM 本質上就是請電腦用「樣本共變數矩陣給的<strong>已知方程式數 <code>p(p+1)/2</code></strong>」去解出「模型裡想估計的<strong>未知參數數 <code>q</code></strong>」，兩者相減就是<strong>自由度 <code>df = p(p+1)/2 − q</code></strong>：</p>
  <ul>
    <li><strong>① 識別不足（Under-identified，df &lt; 0）＝「給你 1 條式子解 2 個未知數」：</strong><br>
      假設我只告訴你 <code>a + b = 10</code>（1 個已知，2 個未知 → <code>df = −1</code>），請問 <code>a</code> 和 <code>b</code> 各是多少？可能是 (1,9)、(5,5)、(3,7)——<strong>有無窮多組解</strong>！這就像單一因素只有 <strong>2 題</strong>：已知 <code>2×3/2 = 3</code> 個資訊（2 個變異＋1 個共變），卻要估 <strong>4 個參數</strong>（1 負荷＋2 誤差＋1 因素變異），<code>df = −1</code>，電腦根本算不出來！</li>
    <li><strong>② 恰好識別（Just-identified，df = 0）＝「給你 2 條式子解 2 個未知數」：</strong><br>
      再給你 <code>a − b = 2</code>（2 個已知，2 個未知 → <code>df = 0</code>），這下算得出唯一解 <code>a = 6, b = 4</code>。但有個致命問題：<strong>你沒有任何多餘的線索可以檢查「這個模型到底合不合理」</strong>！就像平面上任意兩點永遠可以畫出一條完美直線（χ² = 0, CFI = 1），即使真實資料是個圓形你也抓不出來。<strong>單一因素 3 題（6 已知 − 6 未知 = 0）與所有傳統 OLS 迴歸都是恰好識別</strong>，無法單獨檢驗局部適配度！</li>
    <li><strong>③ 過度識別（Over-identified，df &gt; 0）＝「給你 3 條以上式子解 2 個未知數」← SEM 的黃金目標！</strong><br>
      我再多給你第 3 條線索 <code>2a + b = 16</code>（3 已知 − 2 未知 → <code>df = +1</code>）。把剛剛解出的 (6, 4) 帶進去驗算：若 <code>2(6)+4 = 16</code> 吻合，代表你的理論模型通過考驗；若實際資料顯示 <code>2a + b = 25</code>，多出來的那個自由度立刻幫你抓包「模型與真實世界不合」！<strong>這就是為何自由度 df > 0 如此重要——沒有多餘的 df，你就沒有資格檢驗模型適配度（χ², CFI, RMSEA, SRMR）！</strong>單一因素至少 <strong>4 題（10 已知 − 8 未知 = df +2）</strong>才能局部過度識別。</li>
  </ul>
</div>

<div class="analogy-box">
  <h4>💡 白話直覺 2：潛在變數為何「一定要設定尺度（Scale Setting）」？</h4>
  <p>潛在構念（如「工作滿意度 F」）是肉眼看不見、<strong>沒有天然單位</strong>的抽象概念——Gordon 教授在課堂上打了一個超神比喻：「<em>就像從台大到台北車站的距離，你可以用 <strong>5 公里</strong>、<strong>搭 4 站捷運</strong>、<strong>走路 60 分鐘</strong> 或 <strong>計程車費 180 元</strong> 來表示！</em>」</p>
  <p>在方程式 <code>X = λ · F + δ</code> 中，因為 <code>λ</code> 和 <code>F</code> 都是未知數，電腦會陷入「無限等價僵局」：把 <code>F</code> 放大 2 倍、同時把所有 <code>λ</code> 縮小一半，<code>(0.5λ)·(2F) = λF</code> 得出完全一模一樣的資料！因此我們<strong>必須先幫這把看不見的尺釘住「1 單位是多長」</strong>，有以下三種釘尺法：</p>
</div>

<div class="worked-box">
  <h4>🔬 一步步算給你看：三種尺度設定法在數字上到底發生了什麼事？</h4>
  <p>假設一個 4 題構念在標準化（Var(F)=1）下的負荷為 <strong>λ = [0.44, 0.88, 0.66, 0.88]</strong>：</p>
  <ol>
    <li><strong>方法一 · 參照指標法（固定第一題 λ₁ = 1，lavaan / Mplus 預設）：</strong>等同把全部負荷都除以第一題的 0.44 → 新負荷變成 <strong>[1.00, 2.00, 1.50, 2.00]</strong>，代表「F 對第 2 題的影響是對第 1 題的 <strong>2 倍</strong>」；同時 F 的潛在變異數變成 <code>0.44² = 0.1936</code>。<em>單組 CFA 時適配與結論完全等價；但跨組比較（ME/I）時若第 1 題本身在不同群體就不等值，會把誤差傳染給全部題目！</em></li>
    <li><strong>方法二 · 標準化法（固定因素變異數 Var(F) = 1）：</strong>直接解出全部 4 個負荷 [0.44, 0.88, 0.66, 0.88]，且因素間共變數直接就是相關係數 r。<em>缺點：跨組比較時強迫假設各組變異數相等，往往不符現實。</em></li>
    <li><strong>方法三 · 效果編碼法（Effect Coding：令平均負荷 = 1、平均截距 = 0，Gordon 2026 最推薦）：</strong>把「全部題目的平均」當成 1 單位，不偏袒任何單一題項，且潛在平均數直接等於加權題目平均，跨組與縱貫恆等性最穩健！</li>
  </ol>
</div>

<div data-lab="lab-id"></div>

<div class="formula">自由度 df = p(p + 1) / 2 − q　　（p = 觀察題項數；q = 自由估計參數數；單因素 4 題以上才局部過度識別）</div>

<h3>三、適配指標全解析與動態計算器<span class="en">Goodness-of-Fit Indices</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>指標</th><th>類別</th><th>偵測重點</th><th>Gordon 建議門檻</th></tr></thead>
  <tbody>
    <tr><td><strong>χ² (df, p)</strong></td><td>絕對適配</td><td>完全適配假設；樣本一大幾乎必然顯著</td><td><strong>必須報告，但不作為拒絕模型的唯一依據</strong></td></tr>
    <tr><td><strong>RMSEA</strong> (90% CI)</td><td>精簡校正絕對適配</td><td>每自由度的失配程度，對小自由度與錯誤負荷敏感</td><td>&lt; .05 良好；<strong>&lt; .08 可接受</strong>（測量模型理想 ≤ .06）</td></tr>
    <tr><td><strong>CFI</strong></td><td>增量相對適配</td><td>相較獨立基線模型（Null Model）改善比例</td><td><strong>≥ .90 最低門檻</strong>；≥ .95 理想</td></tr>
    <tr><td><strong>SRMR</strong></td><td>殘差絕對適配</td><td>樣本與模型隱含相關矩陣之標準化殘差均方根</td><td><strong>&lt; .08</strong>（對結構路徑誤設特別敏感）</td></tr>
    <tr><td><strong>TLI (NNFI)</strong></td><td>增量（懲罰複雜度）</td><td>懲罰過多無效參數</td><td>可不單獨報，但<strong>若 TLI 明顯低於 CFI 是模型過繁或有問題的警訊</strong></td></tr>
    <tr><td><strong>AIC / BIC</strong></td><td>資訊準則</td><td>比較非巢狀替代模型（數值越小越好）</td><td>無絕對門檻，僅供同資料之模型相對比較</td></tr>
  </tbody>
</table></div>
<p class="fb">※ 現代頂尖期刊<strong>已淘汰</strong> GFI、AGFI、χ²/df（Normed Chi-square），勿再當主力指標報告。</p>

<div class="analogy-box">
  <h4>💡 白話直覺：為什麼 χ² 幾乎每次都顯著？什麼是「簡約誤差（Parsimony Error）」？</h4>
  <p>Gordon 教授在 Day 4 上午點破關鍵：χ² 檢定的是極度嚴苛的「<strong>完全適配（Exact Fit）</strong>」——要求所有沒畫箭頭的交叉負荷都<strong>精準等於 0.00000</strong>。但在真實問卷裡，員工填答「工作滿意度」與「組織承諾」時，難免有 0.08 或 0.12 的微小交叉負荷；我們為了模型簡潔與可識別而<strong>故意把這些微小交叉負荷設為 0</strong>，這種刻意簡化產生的微小落差就叫<strong>簡約誤差（Parsimony Error）</strong>。樣本一大（N > 300），χ² 就會把這個無傷大雅的 0.08 放大成 p &lt; .001！因此才需要 CFI、RMSEA、SRMR 給模型合理的容錯空間。</p>
</div>

<div data-lab="lab-fit"></div>

<h3>四、估計法（ML vs. MLR）、遺漏值（FIML）與模型修正倫理<span class="en">Estimators, Missing Data &amp; Modification</span></h3>
<ul>
  <li><strong>ML vs. MLR：</strong>常態連續資料用 <strong>ML</strong>；管理問卷常略偏態，Gordon 建議一般估計一律用 <strong>MLR（Robust Maximum Likelihood）</strong>取得 Satorra-Bentler / Yuan-Bentler 穩健標準誤與校正卡方。<em>注意：執行 bootstrap 時須切回 ML（因 MLR 不與 bootstrap 並用）</em>。</li>
  <li><strong>遺漏值處理：</strong>拒絕傳統均值填補（mean imputation）與成對刪除；先執行 <strong>Little's MCAR 檢定</strong>（<code>naniar::mcar_test()</code>），確認單一變數遺漏比例 &lt; 20%，在 SEM 中採用 <strong>FIML（Full Information Maximum Likelihood，<code>missing = "fiml"</code>）</strong>（Mplus 預設即為 FIML）。</li>
  <li><strong>修正指標（Modification Index, MI）的底線：</strong>MI 代表放開某條限制後 χ² 的預期下降量。<strong>絕不可單憑 MI 大小就胡亂加殘差相關（correlated residuals）！</strong>唯一廣受接受的殘差相關是「<strong>同一題項跨時間重複測量</strong>」或「明確共同措辭/反向題」。若因理論未包含之直接路徑導致失配，補上後須於文中誠實標註為事後修正（post-hoc modification）。</li>
  <li><strong>Gordon 的 lavaan 讀輸出三步鐵律：</strong>① 先檢查是否收斂且無不可接受解（Heywood case：負變異數、r &gt; 1）→ ② 檢視 CFI/RMSEA/SRMR 三者全過 → ③ 最後才看係數與顯著性！</li>
</ul>

<div class="impl-box">
  <div class="impl-head">
    <b>實作對照：完整 SEM 工作流程（平行中介）</b>
    <div class="seg">
      <button type="button" class="on" data-tab="r">R · lavaan 五步驟</button>
      <button type="button" data-tab="mplus">Mplus 對照</button>
      <button type="button" data-tab="read">輸出欄位對照</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="r">
      <div class="code-head"><span>R · lavaan 完整五步驟（Import → Specify → Estimate → Retrieve → Save）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan)
d &lt;- read.csv("Example_A1.csv")

model &lt;- '
  M1 ~ a1*X
  M2 ~ a2*X
  Y  ~ b1*M1 + b2*M2 + c*X       # 務必保留直接效果 c
  M1 ~~ M2                       # 平行中介之殘差共變
  M1 + M2 + Y ~ age + tenure     # 控制變數
  ind1 := a1*b1; ind2 := a2*b2; diff := ind1 - ind2
'
fit &lt;- sem(model, data = d, estimator = "MLR", missing = "fiml")
summary(fit, fit.measures = TRUE, standardized = TRUE, rsquare = TRUE)
modindices(fit, sort. = TRUE, minimum.value = 10)
sink("SEM_output.txt"); summary(fit, fit.measures = TRUE, standardized = TRUE); sink()</code></pre>
    </div>
    <div data-pane="mplus" hidden>
      <div class="code-head"><span>Mplus · 等價語法（預設即採 FIML）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>TITLE:    Parallel mediation with MLR;
DATA:     FILE = exampleA1.dat;
VARIABLE: NAMES = id X M1 M2 Y age tenure;
          USEVARIABLES = X M1 M2 Y age tenure;
          MISSING = ALL (-999);
ANALYSIS: ESTIMATOR = MLR;
MODEL:    M1 ON X (a1);
          M2 ON X (a2);
          Y  ON M1 (b1) M2 (b2) X (c);
          M1 WITH M2;
          M1 M2 Y ON age tenure;
MODEL CONSTRAINT:
          NEW(ind1 ind2 diff);
          ind1 = a1*b1; ind2 = a2*b2; diff = ind1 - ind2;
OUTPUT:   SAMPSTAT STDYX MODINDICES(10);</code></pre>
    </div>
    <div data-pane="read" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>查核項目</th><th>R <code>lavaan</code></th><th>Mplus <code>.out</code></th></tr></thead>
        <tbody>
          <tr><td>收斂狀態</td><td><code>lavaan ... ended normally</code></td><td><code>THE MODEL ESTIMATION TERMINATED NORMALLY</code></td></tr>
          <tr><td>完全標準化係數</td><td><code>Std.all</code></td><td><code>STDYX Standardization</code></td></tr>
          <tr><td>自訂參數（間接效果）</td><td><code>Defined Parameters</code></td><td><code>New/Additional Parameters</code></td></tr>
          <tr><td>巢狀模型卡方差異</td><td><code>lavTestLRT(fit0, fit1)</code></td><td>Satorra-Bentler scaled χ² 差異（用 MLR 校正公式）</td></tr>
        </tbody>
      </table></div>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：點破「χ² 顯著是不是模型就沒救了？」</h4>
  <ul>
    <li>直接用上方的「<strong>從 χ² 算 RMSEA 與 CFI 互動實驗室</strong>」現場把樣本數 N 從 301 調到 3,000、χ² 等比例放大 10 倍，讓學生親眼看到 RMSEA 紋風不動、χ² 卻爆炸顯著，立刻秒懂為何 χ² 只報不評。</li>
  </ul>
</div>
`
  },
  {
    id: "c07",
    num: "07",
    level: "l2",
    levelLabel: "中階",
    group: "中階 · SEM 核心與中介調節",
    title: "CFA 與信效度四步驟、二階因素與 measureQ",
    en: "CFA, Four-Step Measurement Quality, Second-Order Factors & measureQ",
    source: "依據：Gordon SEM Day 4 上/下午、Day 5 上午；Cheung, Cooper-Thomas, Lau & Wang (2024, APJM) 全文；熊欣華 單元 09、第四次小考 Q2",
    papers: ["cheung2024", "cheung2023_ch"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>測量模型（Measurement Model）報告的<strong>不可跳躍四步驟</strong>：<strong>① 整體模型適配 → ② 信度（Reliability: CR / ω<sub>H</sub>）→ ③ 聚斂效度（Convergent Validity: λ 與 AVE）→ ④ 區辨效度（Discriminant Validity）</strong>。前一步不過，後面數字都會失真！</li>
    <li><strong>AVE（Average Variance Extracted）是聚斂效度指標，絕非信度指標</strong>（第四次小考 Q2）。</li>
    <li><button class="cite-link" data-paper="cheung2024">Cheung et al. (2024, APJM)</button> 革新貢獻：不再只拿「點估計」硬比門檻，而是以 <strong>2,000 次 bootstrap 90% 百分位信賴區間（單尾 α = .05）</strong>考量抽樣誤差，將品質分為「無疑慮 / 輕微疑慮 / 重大疑慮」三級，並透過 <code>measureQ</code> 套件一鍵產出期刊級報表。</li>
    <li><strong>強烈反對題目打包（Item Parceling）：</strong>打包會掩蓋多維度失配、破壞恆等性與區辨效度檢驗；若模型過大，應改用 <strong>RCS（信度校正單一指標）</strong>。</li>
  </ul>
</div>

<h3>一、三種信度指標的精準分工<span class="en">Cronbach's α vs. CR (ω) vs. ω_H</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>指標</th><th>統計假設</th><th>適用情境</th></tr></thead>
  <tbody>
    <tr><td><strong>Cronbach's α</strong></td><td>假設所有題項因素負荷完全相等（tau-equivalent），實務幾乎不成立</td><td>僅當後續使用「加總/平均分數」跑路徑分析或 PROCESS 時報告</td></tr>
    <tr><td><strong>CR（Construct / Composite Reliability，即 McDonald's ω）</strong></td><td>允許各題負荷不同（congeneric model）</td><td><strong>一階潛在變數進行 SEM 時的標準信度指標</strong>（≥ .70 可接受，≥ .80 理想）</td></tr>
    <tr><td><strong>ω<sub>H</sub>（Omega Hierarchical）</strong></td><td>僅計算二階一般因素解釋的共同變異比例</td><td><strong>二階因素（Second-order factor）</strong>如工作敬業（活力+奉獻+專注）時必報！報 α 是錯的</td></tr>
  </tbody>
</table></div>
<div class="formula">CR = (Σλ<sub>i</sub>)² / [ (Σλ<sub>i</sub>)² + Σ(1 − λ<sub>i</sub>²) ]　　AVE = (Σλ<sub>i</sub>²) / k　　（λ<sub>i</sub> 為完全標準化因素負荷）</div>

<div class="analogy-box">
  <h4>💡 白話直覺：一次搞懂「信度（CR）vs. 聚斂效度（AVE）vs. 區辨效度」的差別！</h4>
  <ul>
    <li><strong>信度（CR）＝「射箭穩不穩（群聚程度）」：</strong>同一組題目彼此有沒有口徑一致。為何 α 有瑕疵？因為 α 假設每題的準確度（負荷 λ）一模一樣，但實務上有些題負荷 .88、有些只有 .55，<strong>CR（McDonald's ω）</strong>才允許每題權重不同！</li>
    <li><strong>聚斂效度（AVE）＝「構念本身解釋了多少比例的題目變異」：</strong>把每題標準化負荷平方（λ² = 該題被構念解釋的變異比例 R²）再取平均。<strong>AVE ≥ .50 的白話意義是：「構念自己解釋的真訊號（≥ 50%），至少要比測量誤差（&lt; 50%）還大！」</strong>若 AVE = .37（如 HS1939 的 visual），代表這組題目有 63% 都是雜訊誤差，當然不能用！</li>
    <li><strong>二階因素為什麼不能報 α（要用 ω<sub>H</sub>）？</strong>假設「工作敬業」由「活力 3 題＋奉獻 3 題＋專注 3 題」組成。如果你把 9 題丟進 SPSS 算 Cronbach's α = .91，這 91% 其實混進了「活力自己 3 題很像、奉獻自己 3 題很像」的<em>一階子維度變異</em>，嚴重膨脹了「二階敬業總構念」真正的信度！唯有 <strong>ω<sub>H</sub></strong> 能只算二階總構念透過 <code>γ × λ</code> 解釋的純粹變異。</li>
  </ul>
</div>

<div data-lab="lab-cr"></div>

<h3>二、<button class="cite-link" data-paper="cheung2024">Cheung et al. (2024)</button> 考量抽樣誤差之三級判準表<span class="en">Sampling-Error-Adjusted Criteria (measureQ)</span></h3>
<p>點估計 AVE = .48 不代表「顯著低於 .50」；同理，相關 r = .72 也不一定顯著高於 .70。<code>measureQ</code> 透過 bootstrap 計算 <strong>90% 百分位信賴區間（ULCI = 95th percentile；LLCI = 5th percentile）</strong>執行單尾 5% 檢定：</p>
<div class="table-wrap"><table>
  <thead><tr><th>檢核面向</th><th class="fail">重大疑慮（Major Concern）</th><th class="mid">輕微疑慮（Minor Concern）</th><th class="pass">無疑慮（No Concern）</th><th>measureQ 下標記號</th></tr></thead>
  <tbody>
    <tr><td>信度（CR 或 ω<sub>H</sub>）</td><td>ULCI &lt; .70</td><td>.70 ≤ ULCI &lt; .80</td><td>ULCI ≥ .80</td><td><code>A</code>（&lt;.70）/ <code>B</code>（&lt;.80）</td></tr>
    <tr><td>標準化負荷 λ</td><td>ULCI &lt; .50</td><td>.50 ≤ ULCI &lt; .70</td><td>ULCI ≥ .70</td><td><code>a</code>(&lt;.4) / <code>b</code>(&lt;.5) / <code>c</code>(&lt;.7)</td></tr>
    <tr><td>聚斂效度 AVE</td><td>ULCI &lt; .50</td><td>—</td><td>ULCI ≥ .50</td><td><code>#</code>（顯著低於 .50）</td></tr>
    <tr><td>區辨：AVE vs. 共享變異 r²</td><td>ULCI(AVE − r²) &lt; 0</td><td>—</td><td>ULCI(AVE − r²) ≥ 0</td><td><code>$</code>（Fornell-Larcker 違背）</td></tr>
    <tr><td>區辨：構念間相關 r</td><td>LLCI(r) &gt; .85</td><td>.70 &lt; LLCI(r) ≤ .85</td><td>LLCI(r) ≤ .70</td><td>無符號表示無區辨疑慮</td></tr>
  </tbody>
</table></div>
<p class="fb">※ <strong>無下標 = 過關</strong>！另外 <code>measureQ</code> 會自動輸出 Excel 檔：<strong>Table 2</strong>（潛在相關、無星號、對角線為 CR）用於 SEM 論文；<strong>Table 3</strong>（觀察相關、含 α 與星號）用於迴歸/PROCESS 論文。Cheung et al. (2024) 亦證明 Henseler et al. (2015) 的 HTMT 公式僅在標準化題目平均時精確，Gordon 建議使用 <code>measureQ</code> 判準後已不必額外報 HTMT。</p>

<h3>三、實跑對照：HolzingerSwineford1939 三因子 CFA（N = 301）<span class="en">Dual-Software CFA Benchmark</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>實作：lavaan、measureQ 1.6.1 與 Mplus 8.3 實跑對照</b>
    <div class="seg">
      <button type="button" class="on" data-tab="mq">R · measureQ</button>
      <button type="button" data-tab="lav">R · lavaan</button>
      <button type="button" data-tab="mp">Mplus</button>
      <button type="button" data-tab="cmp">兩軟體結果對照</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="mq">
      <div class="code-head"><span>R · measureQ 一站式檢驗（實跑輸出）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan); library(measureQ)
m &lt;- 'visual  =~ x1 + x2 + x3
      textual =~ x4 + x5 + x6
      speed   =~ x7 + x8 + x9'
set.seed(2026)
measureQ(m, HolzingerSwineford1939, b.no = 2000)
# 若資料具巢狀結構，加參數 cluster = "leader"
# 若含二階因素（如 Engage =~ Vigor + Dedi + Absorp），直接寫在 model 中即可自動算 ω_H</code></pre>
<pre class="out"><code>Table 1. Standardized Factor Loadings (c = 顯著低於 .70)
  visual  =~ x1: 0.772 | x2: 0.424 c | x3: 0.581 c
  textual =~ x4: 0.852 | x5: 0.855   | x6: 0.838
  speed   =~ x7: 0.570 c | x8: 0.723 | x9: 0.665

Table 2. AVE / Construct Reliability (對角線) / Latent Correlations
  visual : AVE = 0.371#  | (0.626)A
  textual: AVE = 0.720   |  0.459     (0.885)
  speed  : AVE = 0.430#  |  0.471      0.283    (0.691)B</code></pre>
    </div>
    <div data-pane="lav" hidden>
      <div class="code-head"><span>R · lavaan + semTools 手動四步驟</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan); library(semTools)
fit &lt;- cfa(m, data = HolzingerSwineford1939, estimator = "MLR")
fitMeasures(fit, c("chisq", "df", "cfi", "tli", "rmsea", "srmr"))  # ① 適配
compRelSEM(fit)                                                     # ② CR
standardizedSolution(fit)[1:9, ]; AVE(fit)                          # ③ 負荷與 AVE
lavInspect(fit, "cor.lv"); htmt(m, HolzingerSwineford1939)          # ④ 區辨</code></pre>
    </div>
    <div data-pane="mp" hidden>
      <div class="code-head"><span>Mplus · CFA 與強制相關 = 1 區辨效度檢定</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>TITLE:    HS1939 Three-factor CFA;
DATA:     FILE = hs.dat;
VARIABLE: NAMES = x1-x9;
ANALYSIS: ESTIMATOR = ML;
MODEL:    visual  BY x1-x3;
          textual BY x4-x6;
          speed   BY x7-x9;
OUTPUT:   SAMPSTAT STDYX MODINDICES(10);

! 區辨效度檢定（把兩構念相關固定為 1 再比較 Δχ²）：
! MODEL: visual BY x1* x2 x3; textual BY x4* x5 x6;
!        visual@1 textual@1; visual WITH textual@1;</code></pre>
    </div>
    <div data-pane="cmp" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>指標</th><th>R <code>lavaan 0.7-3</code></th><th>Mplus 8.3</th><th>差異說明</th></tr></thead>
        <tbody>
          <tr><td>χ²(df)</td><td class="num">85.306 (24)</td><td class="num">85.306 (24)</td><td>完全一致</td></tr>
          <tr><td>CFI / TLI</td><td class="num">.931 / .896</td><td class="num">.931 / .896</td><td>完全一致</td></tr>
          <tr><td>RMSEA [90% CI]</td><td class="num">.092 [.071, .114]</td><td class="num">.092 [.071, .114]</td><td>完全一致（未過 &lt;.08）</td></tr>
          <tr><td>SRMR</td><td class="num">.065</td><td class="num">.060</td><td>lavaan 採 Bentler 公式，Mplus 採自定義公式</td></tr>
          <tr><td>標準化負荷 x1 / x2 / x3</td><td class="num">.772 / .424 / .581</td><td class="num">.772 / .424 / .581</td><td>完全一致；僅標準化 SE 推導微差</td></tr>
        </tbody>
      </table></div>
    </div>
  </div>
</div>

<div class="trap-box">
  <h4>實務處理：若 AVE 未過 .50 或二階結構失敗怎麼辦？</h4>
  <ul>
    <li><strong>刪題原則（Gordon Day 5 上午）：</strong>僅當有理論或語意瑕疵且負荷極低時刪題；正文報告精簡量表結果，但<strong>務必於附錄或註腳報告完整題項版本</strong>，證明實質假設結論不變！</li>
    <li><strong>二階因素檢核：</strong>若二階因素之 AVE &lt; .50（或 ω<sub>H</sub> 不足），代表各子維度聚合力不足，應放棄二階模型，改以一階各維度分別放入結構模型。</li>
  </ul>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：教會學生辨識「假裝沒事的 CFA 報表」</h4>
  <ul>
    <li>拿 <code>HolzingerSwineford1939</code> 經典資料做課堂案例非常精彩：很多學生看到 CFI = .931、SRMR = .065 就喊過關，但一跑 <code>measureQ</code> 立刻露出原形——RMSEA = .092 未過、visual 的 CR = .626(A) 且 AVE = .371(#)！</li>
  </ul>
</div>
`
  },
  {
    id: "c08",
    num: "08",
    level: "l2",
    levelLabel: "中階",
    group: "中階 · SEM 核心與中介調節",
    title: "中介效果：檢定乘積 a × b、Bootstrap 與 MCCIMM",
    en: "Mediation Analysis: Indirect Effect Product, Bootstrapping & Monte Carlo CI",
    source: "依據：熊欣華 單元 03、第二次小考 Q2 & Q10；Gordon SEM Day 3 下午、Day 5 上午；Baron & Kenny (1986)；Aguinis et al. (2017)；劉東等 (2025) Ch16",
    papers: ["baron1986", "aguinis2017", "cheung2017"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>中介效果（Mediation）檢驗的是<strong>間接效果乘積 <code>a × b</code></strong>。即使 a 與 b 各自服從常態分配，其<strong>乘積的抽樣分配是偏斜、非常態的（non-normal / skewed）</strong>！</li>
    <li>因此 <strong>Sobel test（假設常態）與一般 t 檢定都不準確</strong>；現代主流採用<strong>偏誤校正拔靴法（Bias-Corrected Bootstrap，5,000 次重抽）</strong>或<strong>蒙地卡羅信賴區間（Monte Carlo CI / MCCIMM）</strong>，以 <strong>95% CI 是否包含 0</strong> 判斷顯著性。</li>
    <li><button class="cite-link" data-paper="baron1986">Baron &amp; Kenny (1986)</button> 因果步驟法已過時：現代觀點<strong>不要求先有顯著的總效果 c（X → Y）</strong>（可能存在正負抵銷的抑制效應），且它未直接估計與檢定 <code>a × b</code>。</li>
    <li><strong>模型中務必保留直接效果 <code>c'</code>（X → Y）</strong>，否則未解釋的直接路徑會灌水進間接效果！</li>
  </ul>
</div>

<svg class="pd" viewBox="0 0 540 165" role="img" aria-label="中介模型路徑圖">
  <defs><marker id="ah-med" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ink)"/></marker></defs>
  <rect class="lat" x="20" y="105" width="90" height="42" rx="8"/><text class="lbl" x="65" y="131" text-anchor="middle">X（自變數）</text>
  <rect class="lat" x="225" y="12" width="90" height="42" rx="8"/><text class="lbl" x="270" y="38" text-anchor="middle">M（中介）</text>
  <rect class="lat" x="430" y="105" width="90" height="42" rx="8"/><text class="lbl" x="475" y="131" text-anchor="middle">Y（依變數）</text>
  <line class="arrow" x1="110" y1="110" x2="223" y2="48" marker-end="url(#ah-med)"/><text class="coef" x="150" y="68">a</text>
  <line class="arrow" x1="315" y1="48" x2="428" y2="110" marker-end="url(#ah-med)"/><text class="coef" x="385" y="68">b</text>
  <line class="arrow" x1="110" y1="126" x2="428" y2="126" marker-end="url(#ah-med)"/><text class="coef" x="270" y="148" text-anchor="middle">c′（直接效果，務必估計！）</text>
</svg>
<div class="formula">間接效果（Indirect Effect）= a · b　　總效果（Total Effect）c = c′ + a · b</div>

<div class="analogy-box">
  <h4>💡 白話直覺：為什麼兩個常態變數相乘（a × b）會變「偏斜」？</h4>
  <p>想像你在擲兩顆標準常態鐘形骰子（平均都是 0.30）：大多數時候兩顆都在 0.30 附近，乘起來約 0.09；但只要偶爾兩顆<strong>同時</strong>擲出偏高的 0.70，乘積會瞬間暴衝到 <code>0.70 × 0.70 = 0.49</code>（長長的右尾）；反之兩顆都擲出負值 −0.10，負負得正變成 <code>+0.01</code>（左尾被壓扁反彈）！因此 <code>a × b</code> 的抽樣分配<strong>天生左窄右長、極度不對稱</strong>。Sobel test 卻天真地套用左右對稱的鐘形 Z 檢定，導致檢定力偏低且信賴區間歪掉——<strong>Bootstrap（直接從樣本重抽 5,000 次畫出真實不對稱直方圖）</strong>與 <strong>Monte Carlo 模擬（mccimm）</strong>才真正貼合現實！</p>
</div>

<h3>一、互動實驗室：親眼見證 a × b 偏斜分配與 Bootstrap vs. Sobel 差異<span class="en">Live Bootstrap Simulator</span></h3>
<div data-lab="lab-boot"></div>

<h3>二、三種估計途徑實跑對照（lavaan vs. Mplus vs. mccimm）<span class="en">Bootstrap vs. Monte Carlo Benchmark</span></h3>
<p>Gordon 的決策優先順序（Day 5 下午）：① 能跑就用<strong>完整潛在變數 SEM + Bootstrap（ML）</strong>；② 模型大跑太慢、或使用 MLR / 多層次資料（不能做一般 bootstrap）→ 改用 <strong>Monte Carlo 模擬（<code>mccimm</code>，500 萬次只要 1–2 秒）</strong>；③ 潛在模型無法收斂時才使用 <strong>RCS（信度校正單一指標）</strong>。</p>
<div class="impl-box">
  <div class="impl-head">
    <b>實作：同一份資料（N = 300），三套方法實跑結果比較</b>
    <div class="seg">
      <button type="button" class="on" data-tab="lav">R · lavaan Bootstrap</button>
      <button type="button" data-tab="mc">R · mccimm (Monte Carlo)</button>
      <button type="button" data-tab="mp">Mplus Bootstrap</button>
      <button type="button" data-tab="cmp">數字對照表</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="lav">
      <div class="code-head"><span>R · lavaan 偏誤校正拔靴法（5,000 次）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan)
mm &lt;- 'M ~ a*X
       Y ~ b*M + c*X
       ind := a*b
       tot := c + a*b'
set.seed(2026)
fm &lt;- sem(mm, data = dm, se = "bootstrap", bootstrap = 5000,
          parallel = "snow", ncpus = max(1L, parallel::detectCores() - 1L))
parameterEstimates(fm, boot.ci.type = "bca.simple", standardized = TRUE)</code></pre>
    </div>
    <div data-pane="mc" hidden>
      <div class="code-head"><span>R · mccimm 蒙地卡羅信賴區間（免重抽、支援 MLR 與多層次）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan); library(mccimm)
fs &lt;- sem('M ~ a*X
          Y ~ b*M + c*X', data = dm, estimator = "MLR")
mc &lt;- mccimm_lavaan(fs, a1 = "a", a2 = "b")
# 印出 500 萬次模擬之 Percentile 與 Bias-Corrected CI（論文報告 Bias-Corrected）</code></pre>
    </div>
    <div data-pane="mp" hidden>
      <div class="code-head"><span>Mplus · 單層路徑中介（含平行/序列中介與差異檢定）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>TITLE:    Single-level mediation with BC Bootstrap;
DATA:     FILE = med.dat;
VARIABLE: NAMES = X M Y;
          USEVARIABLES = X M Y;
ANALYSIS: ESTIMATOR = ML;
          BOOTSTRAP = 5000;
MODEL:    M ON X (a);
          Y ON M (b) X (c);
MODEL CONSTRAINT:
          NEW(ind tot);
          ind = a*b;
          tot = c + a*b;
OUTPUT:   SAMPSTAT STDYX CINTERVAL(BCBOOTSTRAP);</code></pre>
    </div>
    <div data-pane="cmp" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>估計方法（實跑：a = 0.553, b = 0.451, a×b = 0.250）</th><th>軟體</th><th>次數</th><th>95% CI</th></tr></thead>
        <tbody>
          <tr><td>Bias-Corrected Bootstrap</td><td>R <code>lavaan</code> (<code>bca.simple</code>)</td><td class="num">5,000</td><td class="num">[0.179, 0.336]</td></tr>
          <tr><td>Bias-Corrected Bootstrap</td><td>Mplus (<code>BCBOOTSTRAP</code>)</td><td class="num">5,000</td><td class="num">[0.175, 0.334]</td></tr>
          <tr><td>Bias-Corrected Monte Carlo</td><td>R <code>mccimm</code></td><td class="num">5,000,000</td><td class="num">[0.178, 0.336]</td></tr>
          <tr><td>Sobel（不建議）</td><td>Delta method</td><td class="num">—</td><td class="num">z = 6.06（假設對稱）</td></tr>
        </tbody>
      </table></div>
      <p class="fb">觀察不對稱性：點估計 0.250 距下限 0.071、距上限 0.086，正是乘積右偏的具體證據。</p>
    </div>
  </div>
</div>

<div class="trap-box">
  <h4>中介假設撰寫與分析地雷</h4>
  <ul>
    <li><strong>不要把「完全中介（full mediation）」或「部分中介（partial mediation）」寫進研究假設！</strong>（<button class="cite-link" data-paper="aguinis2017">Aguinis et al., 2017</button> &amp; Gordon 課堂）：因為直接效果 c′ 是否顯著高度取決於樣本數（檢定力），宣稱「完全中介」往往只是樣本不夠大。只假設「M 中介 X 對 Y 的關係」，完全或部分僅在 Discussion 補充探討。</li>
    <li><strong>平行中介（Parallel Mediation）一定要設中介殘差共變（<code>M1 ~~ M2</code>）</strong>，並可用 <code>diff := ind1 - ind2</code> 檢驗兩條間接路徑的強度差異。</li>
  </ul>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：如何解釋「沒有總效果 c，為何還是可以有中介？」</h4>
  <ul>
    <li>舉「<strong>競爭型中介 / 抑制效果（inconsistent / competitive mediation）</strong>」的職場案例：例如「工作自主性（X）」透過「心理賦權（M1）」<em>正向</em>提升績效（+0.30），卻同時透過「角色模糊（M2）」<em>負向</em>降低績效（−0.28），兩相抵銷讓總效果 c ≈ 0.02 不顯著！若死守 Baron &amp; Kenny 第一步，就會錯過最重要的理論機制。</li>
  </ul>
</div>
`
  },
  {
    id: "c09",
    num: "09",
    level: "l2",
    levelLabel: "中階",
    group: "中階 · SEM 核心與中介調節",
    title: "調節效果：中心化、Simple Slopes、JN、LMS、QML 與 SAM",
    en: "Moderation: Centering, Simple Slopes, Johnson-Neyman, Gardner Taxonomy, LMS, QML & SAM",
    source: "依據：熊欣華 單元 04、第二次小考 Q1/Q4/Q5/Q6/Q8；Gordon 先修《調節效果最佳實務》與 D2；2026/12 Workshop 2（QML 與 lavaan SAM）；Cheung et al. (2021)；Slupphaug et al. (2024)；Gardner et al. (2017)；Dawson (2014)；Carden et al. (2017)",
    papers: ["cheung2021", "slupphaug2024", "gardner2017", "dawson2014", "carden2017", "aiken1991"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li>調節多元迴歸（MMR）：<code>Y = β₀ + β₁X + β₂W + β₃(X·W) + e</code>；調節是否存在看 <strong>β₃</strong>，效果量看 <strong>ΔR²</strong>（或 f²）。</li>
    <li><strong>平均數中心化（Mean-centering）</strong>降低非本質共線性、讓主效果 β₁ 成為「W 在平均數時 X 的斜率」，但<strong>完全不改變 β₃ 的估計值、標準誤與顯著性</strong>（第二次小考 Q1）。</li>
    <li><strong>Simple Slope</strong> = <code>β₁ + β₃·W</code>，其標準誤須由係數變異—共變數矩陣計算（<code>Var(b₁) + 2W·Cov(b₁,b₃) + W²·Var(b₃)</code>）；<strong>Johnson-Neyman（JN）技術</strong>標示出整個 W 範圍內斜率顯著與否的精確轉折點（<button class="cite-link" data-paper="carden2017">Carden et al., 2017</button>）。</li>
    <li><strong>型態分類（<button class="cite-link" data-paper="gardner2017">Gardner et al., 2017</button>）：</strong>β₁ 與 β₃ 同號＝<strong>強化（strengthening / enhancing）</strong>；異號＝<strong>削弱（weakening / buffering）</strong>或<strong>反轉（reversing / antagonistic）</strong>。</li>
    <li><strong>潛在變數調節前沿（2026/12 最新）：</strong>傳統 MMR/PROCESS 因乘積項信度崩跌而嚴重低估交互效果；現代最佳實務為 <strong>LMS（Latent Moderated Structural Equations）</strong>（<button class="cite-link" data-paper="cheung2021">Cheung et al., 2021</button>）、<code>modsem</code> 套件之 <strong>QML（Quasi-Maximum Likelihood）</strong>（<button class="cite-link" data-paper="slupphaug2024">Slupphaug et al., 2024</button>）以及 <code>lavaan</code> 最新之 <strong>SAM（Structural After Measurement）</strong>估計法！</li>
  </ul>
</div>

<h3>一、平均數中心化前後實跑對照與 Johnson-Neyman 動態繪圖<span class="en">Centering &amp; Johnson-Neyman Lab</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>參數（模擬資料 N = 300）</th><th>原始分數 b (SE)</th><th>中心化後 b (SE)</th><th>判讀</th></tr></thead>
  <tbody>
    <tr><td>截距 β₀</td><td class="num">2.727 (0.783)</td><td class="num">2.599 (0.055)</td><td>變為 X、W 皆於平均時之 Y</td></tr>
    <tr><td>X（β₁）</td><td class="num">−0.170 (0.217), p = .435</td><td class="num">0.405 (0.071), p &lt; .001</td><td>原始版在 W=0 無實質意義；中心化後代表 W=平均時之效果</td></tr>
    <tr><td>W（β₂）</td><td class="num">−0.524 (0.238), p = .028</td><td class="num">0.159 (0.055), p = .004</td><td>中心化後代表 X=平均時之效果</td></tr>
    <tr><td><strong>X × W（β₃）</strong></td><td class="num"><strong>0.192 (0.064), p = .003</strong></td><td class="num"><strong>0.192 (0.064), p = .003</strong></td><td class="pass">完全不變！ΔR² = .025</td></tr>
    <tr><td>共線性 r(X, XW)</td><td class="num">.651</td><td class="num">.195</td><td>顯著下降</td></tr>
  </tbody>
</table></div>

<div data-lab="lab-mod"></div>

<h3>二、調節效果 vs. 互動效果與 <button class="cite-link" data-paper="gardner2017">Gardner et al. (2017)</button> 理論分類<span class="en">Moderation vs. Interaction Taxonomy</span></h3>
<div class="visual-fig">
  <svg class="pd" viewBox="0 0 660 175" role="img" aria-label="Gardner 2017 三種線性交互作用型態圖">
    <!-- Panel 1: Strengthening -->
    <rect x="8" y="8" width="205" height="158" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text x="110" y="28" text-anchor="middle" style="fill:var(--ok);font-weight:700;font-size:12px">① 強化（Strengthening）</text>
    <text x="110" y="43" text-anchor="middle" style="font-size:10px">β₁ 與 β₃ 同號（例：皆正）</text>
    <line class="ax" x1="32" y1="142" x2="192" y2="142"/><line class="ax" x1="32" y1="56" x2="32" y2="142"/>
    <line x1="48" y1="128" x2="176" y2="62" stroke="var(--primary)" stroke-width="2.4"/>
    <line x1="48" y1="130" x2="176" y2="108" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="178" y="65" style="fill:var(--primary);font-size:10px">高W</text><text x="178" y="112" style="font-size:10px">低W</text>
    <text x="110" y="158" text-anchor="middle" style="font-size:10px">W越高，斜率越陡峭（方向不變）</text>
    <!-- Panel 2: Weakening / Buffering -->
    <rect x="228" y="8" width="205" height="158" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text x="330" y="28" text-anchor="middle" style="fill:var(--warn);font-weight:700;font-size:12px">② 削弱／緩衝（Weakening）</text>
    <text x="330" y="43" text-anchor="middle" style="font-size:10px">β₁ 與 β₃ 異號（斜率趨緩至 0）</text>
    <line class="ax" x1="252" y1="142" x2="412" y2="142"/><line class="ax" x1="252" y1="56" x2="252" y2="142"/>
    <line x1="268" y1="126" x2="396" y2="116" stroke="var(--primary)" stroke-width="2.4"/>
    <line x1="268" y1="128" x2="396" y2="64" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="398" y="120" style="fill:var(--primary);font-size:10px">高W</text><text x="398" y="68" style="font-size:10px">低W</text>
    <text x="330" y="158" text-anchor="middle" style="font-size:10px">例：心理資本緩衝壓力對倦怠之衝擊</text>
    <!-- Panel 3: Reversing -->
    <rect x="448" y="8" width="205" height="158" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text x="550" y="28" text-anchor="middle" style="fill:var(--bad);font-weight:700;font-size:12px">③ 反轉（Reversing / Crossover）</text>
    <text x="550" y="43" text-anchor="middle" style="font-size:10px">β₁ 與 β₃ 異號且交點落在觀察範圍內</text>
    <line class="ax" x1="472" y1="142" x2="632" y2="142"/><line class="ax" x1="472" y1="56" x2="472" y2="142"/>
    <line x1="488" y1="126" x2="616" y2="68" stroke="var(--primary)" stroke-width="2.4"/>
    <line x1="488" y1="68" x2="616" y2="126" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="618" y="72" style="fill:var(--primary);font-size:10px">高W</text><text x="618" y="130" style="font-size:10px">低W</text>
    <text x="550" y="158" text-anchor="middle" style="font-size:10px">高W為正斜率、低W翻轉成負斜率</text>
  </svg>
  <div class="visual-fig-cap">📌 <strong>Gardner et al. (2017, ORM) 核心提醒：</strong>寫調節假設時不要只籠統寫「W 調節 X 與 Y 的關係」，應明確預測屬於上圖哪一種精確型態（強化、緩衝/替代、還是反轉）！</div>
</div>
<ul>
  <li><strong>統計無法決定誰是 X、誰是 W：</strong>在數學式裡 X 與 W 完全對稱，是<strong>理論</strong>決定誰是自變數、誰是調節變數。</li>
  <li><strong>Gordon 先修課提醒（調節 vs. 互動）：</strong>若兩變數在理論地位平等（如「員工特質 × 環境要求」），稱<strong>互動效果（interactive effect）</strong>；操作詮釋技巧是先調整編碼讓 b₁、b₂ 同方向，再區分<strong>強化（synergistic / enhancing）</strong>、<strong>緩衝/替代（buffering / substitute）</strong>或<strong>拮抗/反轉（antagonistic）</strong>。</li>
  <li><strong>曲線關係（Quadratic Effects）警惕：</strong><button class="cite-link" data-paper="gardner2017">Gardner et al. (2017)</button> 強調，若 X 與 W 相關且存在未放入的曲線項（X² 或 W²），交互作用項 XW 可能是<strong>虛假交互作用（spurious interaction）</strong>！高階期刊常要求做穩健性檢查（同時納入 X²、W²）。</li>
</ul>

<h3>三、潛在交互作用估計法全覽：PI、LMS、RCS-LMS、QML 與 SAM（含 2026/12 最新）<span class="en">Latent Interaction Estimators</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>估計法</th><th>工具</th><th>原理與優缺點</th><th>適用情境</th></tr></thead>
  <tbody>
    <tr><td><strong>MMR / PROCESS</strong></td><td>SPSS / R <code>lm</code></td><td>用加總分數相乘；忽略測量誤差（XZ 信度崩跌），係數嚴重低估</td><td>僅用於單題客觀變數或初步探索</td></tr>
    <tr><td><strong>乘積指標法（PI / Double-Centering, DCA）</strong></td><td>R <code>modsem(method="dblcent")</code></td><td>以題項雙重中心化後兩兩相乘建構交互指標；有整體適配指標，但題數多時極龐雜</td><td>題數少、希望獲得傳統適配指標時</td></tr>
    <tr><td><strong>LMS（Latent Moderated Structural Equations）</strong></td><td>Mplus <code>XWITH</code> / R <code>modsem(method="lms")</code></td><td><button class="cite-link" data-paper="cheung2021">Cheung et al. (2021)</button> 黃金標準：數值積分直接估計潛在交互，點估計與 CI 最準；無直接 CFI/RMSEA，須依四步驟比較 H0 與 H1（loglikelihood LRT）</td><td>單一或少數潛在交互作用模型（200+ 樣本）</td></tr>
    <tr><td><strong>RCS-LMS</strong>（信度校正單一指標 LMS）</td><td>Mplus / R <code>modsem(rcs = TRUE)</code></td><td>以量表平均為單一指標，固定殘差變異 = <code>var × (1 − CR)</code>；精度幾乎等同完整 LMS，運算快上百倍</td><td>複雜模型、多組交互或三向交互作用</td></tr>
    <tr><td><strong>QML（Quasi-Maximum Likelihood）</strong> 🆕</td><td>R <code>modsem(method="qml")</code></td><td><strong>2026/12 Workshop 2 重點！</strong><button class="cite-link" data-paper="slupphaug2024">Slupphaug et al. (2024)</button>：無需高維數值積分，速度遠快於 LMS，對複雜潛在交互與二次項收斂極佳且精度媲美 LMS</td><td>多個潛在交互作用、多維度高複雜度模型</td></tr>
    <tr><td><strong>SAM（Structural After Measurement）</strong> 🆕</td><td>R <code>lavaan::sam()</code> / <code>modsem(method="sam")</code></td><td><strong>2026/12 Workshop 2 重點！</strong>由 lavaan 作者 Yves Rosseel 開發之兩階段估計法：先估測量模型固定品質，再估結構與潛在交互模型；對樣本較小或局部誤設具極佳穩健性（避免結構誤設污染測量模型）</td><td>樣本數中等、模型較複雜、防止誤設擴散</td></tr>
  </tbody>
</table></div>

<h4><button class="cite-link" data-paper="cheung2021">Cheung et al. (2021)</button> 潛在調節四步驟標準流程</h4>
<ol class="steps-list">
  <li><div><strong>Model 1（測量模型）：</strong>先跑 CFA / <code>measureQ</code> 確認適配、CR、AVE 與區辨效度。</div></li>
  <li><div><strong>Model 2（無交互作用之線性 SEM, H0）：</strong>報告整體結構適配指標（CFI, RMSEA, SRMR）與基準 R²。</div></li>
  <li><div><strong>Model 3（加入潛在交互作用, H1）：</strong>以 LMS / QML / SAM 估計，執行 <strong>Log-likelihood 差異檢定（D = −2(LL₀ − LL₁)，用 MLR 時須經 scaling factor 校正）</strong>並報告 ΔR²。</div></li>
  <li><div><strong>Model 4（詮釋與視覺化）：</strong>以<strong>未標準化係數</strong>繪製交互作用圖（−1 SD / +1 SD）、計算 Simple Slopes 與 Johnson-Neyman 區間。</div></li>
</ol>

<div class="impl-box">
  <div class="impl-head">
    <b>實作：LMS、QML、SAM 與 Mplus XWITH 語法對照</b>
    <div class="seg">
      <button type="button" class="on" data-tab="modsem">R · modsem (LMS / QML / RCS)</button>
      <button type="button" data-tab="sam">R · lavaan SAM (2026/12)</button>
      <button type="button" data-tab="mplus">Mplus · XWITH</button>
      <button type="button" data-tab="bench">實跑三法比較</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="modsem">
      <div class="code-head"><span>R · modsem 1.0.24（LMS / QML / RCS-LMS 與繪圖）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(modsem)
mi &lt;- '
  X =~ x1 + x2 + x3
  Z =~ z1 + z2 + z3
  Y =~ y1 + y2 + y3
  Y ~ X + Z + X:Z           # 冒號 : 直接宣告潛在交互作用
'
# 1. 標準 LMS 估計法（Cheung et al., 2021）
est_lms &lt;- modsem(mi, data = oneInt, method = "lms")
summary(est_lms)            # 自動附帶 H0 適配、LRT 與 ΔR²

# 2. QML 估計法（2026/12 Workshop 2 新增：速度快、複雜模型更穩）
est_qml &lt;- modsem(mi, data = oneInt, method = "qml")
summary(est_qml)

# 3. RCS-LMS（信度校正單一指標）
est_rcs &lt;- modsem(mi, data = oneInt, method = "lms", rcs = TRUE)

# 4. 簡單斜率與 Johnson-Neyman 圖
simple_slopes(x = "X", z = "Z", y = "Y", model = est_lms, vals_z = c(-1, 0, 1))
plot_interaction(x = "X", z = "Z", y = "Y", model = est_lms, vals_z = c(-1, 1))
plot_jn(x = "X", z = "Z", y = "Y", model = est_lms)</code></pre>
    </div>
    <div data-pane="sam" hidden>
      <div class="code-head"><span>R · lavaan SAM（Structural After Measurement，2026/12 Workshop 2）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(lavaan); library(modsem)
# 方式 A：透過 modsem 呼叫 SAM 處理潛在交互作用
est_sam &lt;- modsem(mi, data = oneInt, method = "sam")
summary(est_sam)

# 方式 B：lavaan 原生兩階段 SAM（無交互作用之標準結構模型）
fit_sam &lt;- lavaan::sam(
  model = 'X =~ x1 + x2 + x3; Z =~ z1 + z2 + z3; Y =~ y1 + y2 + y3; Y ~ X + Z',
  data = oneInt,
  sam.method = "local"     # local SAM：以第一階段測量參數計算第二階段結構關係
)
summary(fit_sam)</code></pre>
    </div>
    <div data-pane="mplus" hidden>
      <div class="code-head"><span>Mplus · 潛在調節結構方程（LMS / XWITH）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>TITLE:    Latent Moderated Structural Equations (LMS);
DATA:     FILE = data.dat;
VARIABLE: NAMES = x1-x3 z1-z3 y1-y3;
          USEVARIABLES = x1-x3 z1-z3 y1-y3;
ANALYSIS: TYPE = RANDOM;
          ALGORITHM = INTEGRATION;
          ESTIMATOR = MLR;
          PROCESSORS = 8;
MODEL:    X BY x1-x3;
          Z BY z1-z3;
          Y BY y1-y3;
          XZ | X XWITH Z;          ! ★ 建立潛在交互作用項
          Y ON X Z XZ;
OUTPUT:   TECH1 TECH8 STDYX;</code></pre>
    </div>
    <div data-pane="bench" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>參數（<code>oneInt</code>, N = 2,000 實跑）</th><th>LMS</th><th>RCS-LMS</th><th>Double-Centering (PI)</th></tr></thead>
        <tbody>
          <tr><td>X → Y</td><td class="num">0.673 (0.031)</td><td class="num">0.674 (0.030)</td><td class="num">0.675 (0.027)</td></tr>
          <tr><td>Z → Y</td><td class="num">0.569 (0.030)</td><td class="num">0.571 (0.030)</td><td class="num">0.561 (0.026)</td></tr>
          <tr><td><strong>X × Z → Y</strong></td><td class="num"><strong>0.718 (0.028)</strong></td><td class="num"><strong>0.720 (0.027)</strong></td><td class="num"><strong>0.702 (0.027)</strong></td></tr>
          <tr><td>R²（H0 → H1）</td><td class="num">.395 → .599 (ΔR²=.204)</td><td class="num">.396 → .600</td><td class="num">—</td></tr>
        </tbody>
      </table></div>
      <p class="fb">可見 RCS-LMS 幾乎完全重現完整 LMS 估計值，同時大幅降低運算負擔。</p>
    </div>
  </div>
</div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：學生最常寫反的調節方向</h4>
  <ul>
    <li>熊老師第二次小考 Q6 經典考題：「<strong>β₁ = −0.40 (p &lt; .01)，β₃ = −0.25 (p &lt; .05)</strong>」，很多學生看到負號就直覺選「削弱」！教學生永遠用「<strong>同號強化（more positive / more negative）、異號削弱（closer to zero）</strong>」來檢查。</li>
  </ul>
</div>
`
  },
  {
    id: "c10",
    num: "10",
    level: "l2",
    levelLabel: "中階",
    group: "中階 · SEM 核心與中介調節",
    title: "調節式中介（Model 7 / 14）、三向交互與 RCS-LMS / momo",
    en: "Moderated Mediation, Three-Way Interactions, RCS-LMS & Monte Carlo CI (mccimm / momo)",
    source: "依據：熊欣華 單元 05、《調節式中介效果推導公式》、第二次小考 Q3/Q7/Q9；Gordon D2 下午、《Three-Way Interactions》；2026/12 Workshop 2（momo 套件）；Cheung & Lau (2017)；Du et al. (2018)；Wayne et al. (2017)",
    papers: ["cheung2017", "du2018", "wayne2017", "hamstra2024", "aryee2023"],
    body: `
<div class="key-box">
  <h4>本章要能說明的事</h4>
  <ul>
    <li><strong>調節式中介（Moderated Mediation）</strong>探討「心理運作歷程（中介效果）的邊界條件」：間接效果大小會隨調節變數 W 而改變（即<strong>條件間接效果 Conditional Indirect Effect</strong>）。分析邏輯：先確認中介存在，再檢驗該中介是否被調節。</li>
    <li><strong>PROCESS Model 7（第一階段調節，W 調 a 路徑）：</strong>條件間接效果 = <code>(a₁ + a₃W)·b</code>；<strong>IMM = a₃ × b</strong>。</li>
    <li><strong>PROCESS Model 14（第二階段調節，W 調 b 路徑）：</strong>條件間接效果 = <code>a·(b₁ + b₃W)</code>；<strong>IMM = a × b₃</strong>。</li>
    <li>判斷調節式中介成立的黃金指標為 <strong>IMM（Index of Moderated Mediation）之 95% Bias-Corrected CI 不含 0</strong>（不要只看高組顯著、低組不顯著就宣稱兩組有顯著差異！）。</li>
    <li><strong>三向交互作用（Three-Way Interaction, X × Z × W）：</strong>四條斜率線（HH, HL, LH, LL），焦點在於「斜率差異的差異」；潛在三向交互因積分維度過高，應使用 <strong>RCS-LMS（<code>modsem</code>）＋ <code>mccimm</code> / <code>momo</code></strong>。</li>
  </ul>
</div>

<h3>一、條件間接效果推導與動態互動器（Model 7 vs. Model 14）<span class="en">Conditional Indirect Effect &amp; IMM Lab</span></h3>
<div class="formula">Model 7（第一階段）：M = a₀ + a₁X + a₂W + a₃XW，Y = b₀ + bM + c′X　⇒　ω(W) = (a₁ + a₃W)b = a₁b + (a₃b)W，IMM = a₃b<br>Model 14（第二階段）：M = a₀ + aX，Y = b₀ + b₁M + b₂W + b₃MW + c′X　⇒　ω(W) = a(b₁ + b₃W) = ab₁ + (ab₃)W，IMM = ab₃</div>
<div data-lab="lab-cind"></div>

<h3>二、Model 7 雙軟體實跑對照（lavaan vs. Mplus vs. SPSS PROCESS）<span class="en">Moderated Mediation Benchmark</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>實作：Model 7 條件間接效果與 IMM（N = 400，5,000 次 BC Bootstrap）</b>
    <div class="seg">
      <button type="button" class="on" data-tab="lav">R · lavaan</button>
      <button type="button" data-tab="mp">Mplus（期末考必考）</button>
      <button type="button" data-tab="mc">R · modsem + mccimm / momo</button>
      <button type="button" data-tab="cmp">實跑結果對照</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="lav">
      <div class="code-head"><span>R · lavaan Model 7（5,000 次 BC Bootstrap）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>m7 &lt;- '
  M ~ a1*X + a2*W + a3*XW
  Y ~ b*M + c*X
  W ~~ vW*W                         # 抓出 W 的變異數估計值
  imm      := a3*b
  ind_low  := (a1 - a3*sqrt(vW))*b  # W = -1 SD
  ind_mean := a1*b                  # W = 平均
  ind_high := (a1 + a3*sqrt(vW))*b  # W = +1 SD
  diff_hl  := ind_high - ind_low
'
f7 &lt;- sem(m7, data = d7, se = "bootstrap", bootstrap = 5000)
parameterEstimates(f7, boot.ci.type = "bca.simple")</code></pre>
    </div>
    <div data-pane="mp" hidden>
      <div class="code-head"><span>Mplus · Model 7 完整範本（熊欣華期末考模板 2）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>TITLE:    Single-level moderated mediation (Model 7);
DATA:     FILE = m7.dat;
VARIABLE: NAMES = X W M Y;
          USEVARIABLES = X W M Y XW;
DEFINE:   CENTER X W (GRANDMEAN);
          XW = X*W;
ANALYSIS: ESTIMATOR = ML;
          BOOTSTRAP = 5000;
MODEL:    M ON X (a1) W (a2) XW (a3);
          Y ON M (b) X (c);
          W (vW);
          X WITH W XW; W WITH XW;   ! 避免外生變異宣稱造成模型失配
MODEL CONSTRAINT:
          NEW(sdW slope_H slope_L ind_H ind_L diff IMM);
          sdW     = SQRT(vW);
          slope_H = a1 + a3*sdW;
          slope_L = a1 - a3*sdW;
          ind_H   = (a1 + a3*sdW)*b;
          ind_L   = (a1 - a3*sdW)*b;
          diff    = ind_H - ind_L;
          IMM     = a3*b;           ! ★ Index of Moderated Mediation
OUTPUT:   CINTERVAL(BCBOOTSTRAP);</code></pre>
    </div>
    <div data-pane="mc" hidden>
      <div class="code-head"><span>R · 潛在變數調節式中介（modsem + mccimm / momo）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(modsem); library(mccimm); library(ggplot2)
# 1. 先以 modsem 估計含潛在交互作用之結構模型（LMS / QML / RCS）
est &lt;- modsem(model_syntax, data = Data, method = "lms") # 或 method = "qml", rcs = TRUE

# 2. 使用 mccimm 進行 500 萬次 Monte Carlo 模擬計算 IMM、條件間接效果與 JN 圖
mc_res &lt;- mccimm_modsem(est, a1 = "a1", a2 = "a2", z1 = "z1", Z = "Autonomy")
# 若為三向調節中介（加第二調節變數 W 與三向項 zw）：
# mc_3way &lt;- mccimm_modsem(est3, a1="a1", a2="a2", w1="w1", z1="z1", zw1="zw", Z="Lpvtsgm", W="Lstab_s")

# 3. 2026/12 新增：pak::pak("gche935/momo") 套件整合最新調節與調節中介 Monte Carlo 流程</code></pre>
    </div>
    <div data-pane="cmp" hidden>
      <div class="table-wrap"><table>
        <thead><tr><th>參數（N = 400 實跑）</th><th>估計值</th><th>R <code>lavaan</code> 95% BC CI</th><th>Mplus 95% BC CI</th></tr></thead>
        <tbody>
          <tr><td>a₃（X × W → M）</td><td class="num">0.197</td><td class="num">[0.105, 0.292]</td><td class="num">[0.105, 0.295]</td></tr>
          <tr><td>b（M → Y）</td><td class="num">0.360</td><td class="num">[0.255, 0.464]</td><td class="num">[0.255, 0.464]</td></tr>
          <tr><td><strong>IMM = a₃ × b</strong></td><td class="num"><strong>0.071</strong></td><td class="num"><strong>[0.035, 0.116]</strong></td><td class="num"><strong>[0.036, 0.118]</strong></td></tr>
          <tr><td>條件間接效果（−1 SD）</td><td class="num">0.020</td><td class="num">[−0.034, 0.076]（不顯著）</td><td class="num">[−0.037, 0.076]（不顯著）</td></tr>
          <tr><td>條件間接效果（+1 SD）</td><td class="num">0.162</td><td class="num">[0.107, 0.234]（顯著）</td><td class="num">[0.109, 0.238]（顯著）</td></tr>
        </tbody>
      </table></div>
    </div>
  </div>
</div>

<h3>三、三向交互作用（Three-Way Interaction）實務精髓<span class="en">Three-Way Interaction Best Practices</span></h3>
<div class="formula">Y = b₀ + b₁X + b₂Z + b₃W + b₄XZ + b₅XW + b₆ZW + b₇XZW + e</div>
<ul>
  <li><strong>階層式建模（Sequential Model Building）：</strong>必須嚴格依序檢驗：① 僅控制變數 → ② 主效果（X, Z, W）→ ③ <strong>全部三個二向交互項（XZ, XW, ZW）</strong> → ④ 三向交互項（XZW）。缺任一低階項皆會扭曲 b₇！</li>
  <li><strong>繪圖與兩兩斜率比較（Dawson &amp; Richter, 2006）：</strong>產生四條線——<code>(1) Hi-Z, Hi-W</code>、<code>(2) Hi-Z, Lo-W</code>、<code>(3) Lo-Z, Hi-W</code>、<code>(4) Lo-Z, Lo-W</code>。關鍵在於進行 <strong>slope difference test</strong>（比較兩條斜率是否顯著不同）。</li>
  <li><strong>Z 與 W 對調的詮釋技巧（Gordon 副業與財務不安全感案例）：</strong>若原本把 Z 放橫軸分組不易說故事，嘗試<strong>將 Z 與 W 角色互換</strong>繪圖，理論詮釋常豁然開朗！</li>
  <li><strong>雙調節變數之調節中介：</strong>此時不存在單一 IMM，應直接報告四種條件（HH, HL, LH, LL）下的條件間接效果及其兩兩差異之 95% Bias-Corrected CI。</li>
</ul>

<div class="trap-box">
  <h4>高頻觀念地雷（第二次小考 Q7）</h4>
  <ul>
    <li><strong>Moderated Mediation ≠ Mediated Moderation：</strong>Model 7 屬於「調節式中介（調節發生於中介歷程的階段）」；中介式調節是指先有一個顯著的 X×W→Y 交互作用，再尋找解釋「為何該交互作用存在」的中介機制 M。</li>
    <li><strong>PROCESS 用的是 Bootstrap，不是 Monte Carlo</strong>；<code>mccimm</code> 與 <code>momo</code> 才是 Monte Carlo。</li>
    <li><strong>報 Bias-Corrected CI，不只報 p 值！</strong>且 <code>mccimm</code> 跑出的預設圖形標籤必須在 <code>ggplot2</code> 中客製化改寫後才能放進投稿稿件。</li>
  </ul>
</div>
`
  },
  {
    id: "c10b",
    num: "10B",
    level: "l2",
    levelLabel: "中階實戰",
    group: "中階 · SEM 核心與中介調節",
    title: "統計作圖實戰：二向／三向調節圖、Johnson-Neyman 圖與條件間接效果圖",
    en: "Publication-Grade Visualization: 2-Way / 3-Way Moderation Plots, Johnson-Neyman Plots & Conditional Indirect Effect Plots",
    source: "依據：熊欣華《作業一 交互作用圖表_注意事項》、《Simple Slope Figure EXCEL檔中的公式輸入》、《調節式中介效果_推導公式》；Carden et al. (2017) CAHOST；Dawson (2014)；Gordon D2 下午（modsem & mccimm ggplot2 繪圖）",
    papers: ["dawson2014", "carden2017", "aiken1991", "gardner2017", "slupphaug2024"],
    body: `
<div class="key-box">
  <h4>本章要能說明與做到的事</h4>
  <ul>
    <li>掌握<strong>調節交互作用圖（Moderation / Simple Slope Plot）</strong>背後的代數重組公式與「<strong>四個畫圖點（±1 SD）</strong>」精確計算法：<strong>X 與 Mo 必須中心化，但依變數 Y 不需要中心化</strong>（熊老師作業一鐵則）。</li>
    <li>能以 <strong>Excel（Jeremy Dawson / 手動公式）</strong>、<strong>R <code>interactions</code> + <code>ggplot2</code></strong>（觀察變數）與 <strong>R <code>modsem</code> / <code>mccimm</code></strong>（潛在變數 LMS/QML 與三向交互）繪製符合 <em>JAP / AMJ / JOB</em> 出版標準的黑白印刷安全圖表。</li>
    <li>精通 <strong>Johnson-Neyman（JN）圖</strong> 的作法（CAHOST Excel、<code>interactions::johnson_neyman()</code>、<code>modsem::plot_jn()</code>）與四大判讀要素，克服只挑 ±1 SD（pick-a-point）的主觀侷限。</li>
    <li>熟記頂尖期刊審稿人檢查圖表的五大美學與誠實原則（線型區分、線上標註 <code>b, SE, p</code>、Y 軸合理尺度、圖例與註腳規範）。</li>
  </ul>
</div>

<h3>一、二向調節交互作用圖：代數重組與「四個畫圖點」完整公式<span class="en">Algebraic Setup &amp; Four Plotting Points</span></h3>
<p>繪製傳統二向調節圖的核心，是把中心化後的迴歸式依 X 重新整理成「<strong>新截距＋新斜率 × X</strong>」（對應熊欣華老師《Simple Slope Figure EXCEL 檔中的公式輸入》講義）：</p>
<div class="formula">
原始迴歸（X 與 Mo 已中心化；Y 不中心化）：Y = β₀ + β₁·X + β₂·Mo + β₃·(X·Mo)<br>
重組為 X 的直線方程式：Y = <strong>(β₀ + β₂·Mo)</strong><sub>新截距</sub> ＋ <strong>(β₁ + β₃·Mo)</strong><sub>新斜率（Simple Slope）</sub> · X
</div>

<div class="table-wrap"><table>
  <thead><tr><th>畫圖點（以 X 與 Mo 之 ±1 SD 代入）</th><th>數學計算公式</th><th>熊老師 Excel 講義對應格位</th></tr></thead>
  <tbody>
    <tr><td><strong>高 Mo（+1 SD）之簡單斜率</strong></td><td><code>Slope_High = β₁ + β₃ · (+1·SD_Mo)</code></td><td><code>= B4 + B6*1*B10</code>（E3 格）</td></tr>
    <tr><td><strong>低 Mo（−1 SD）之簡單斜率</strong></td><td><code>Slope_Low  = β₁ + β₃ · (−1·SD_Mo)</code></td><td><code>= B4 + B6*(-1)*B10</code>（E4 格）</td></tr>
    <tr><td><strong>點 1：高 X (+1 SD)、高 Mo (+1 SD)</strong></td><td><code>(β₀ + β₂·SD_Mo) + Slope_High · (+SD_X)</code></td><td><code>= (B3 + B5*1*B10) + E3*B9</code>（J3 格）</td></tr>
    <tr><td><strong>點 2：高 X (+1 SD)、低 Mo (−1 SD)</strong></td><td><code>(β₀ − β₂·SD_Mo) + Slope_Low  · (+SD_X)</code></td><td><code>= (B3 + B5*(-1)*B10) + E4*B9</code>（J4 格）</td></tr>
    <tr><td><strong>點 3：低 X (−1 SD)、高 Mo (+1 SD)</strong></td><td><code>(β₀ + β₂·SD_Mo) + Slope_High · (−SD_X)</code></td><td><code>= (B3 + B5*1*B10) + E3*(-1)*B9</code>（I3 格）</td></tr>
    <tr><td><strong>點 4：低 X (−1 SD)、低 Mo (−1 SD)</strong></td><td><code>(β₀ − β₂·SD_Mo) + Slope_Low  · (−SD_X)</code></td><td><code>= (B3 + B5*(-1)*B10) + E4*(-1)*B9</code>（I4 格）</td></tr>
  </tbody>
</table></div>

<div class="trap-box">
  <h4>熊老師作業一實作四個關鍵提醒</h4>
  <ul>
    <li><strong>X 與 Mo 要中心化，但 Y 不需要中心化</strong>（保留 Y 在原本 1–5 或 1–7 分量表上的實質高低位置）。</li>
    <li><strong>盡量使用 Likert 量表的「題目平均分數」而非加總分數</strong>，Y 軸刻度才直覺易讀（例如 1 到 5 分）。</li>
    <li><strong>控制變數的處理會影響 Y 軸截距高低位置：</strong>若控制變數未中心化，截距 β₀ 是控制變數全為 0 時的預期值，可能讓整組線條飄離量表合理區間（建議連續型控制變數亦一併總平均中心化，或使用 PROCESS 自動以控制變數平均數帶入的四個畫圖點）。</li>
    <li><strong>傳統階層迴歸 vs. PROCESS 差異：</strong>用 SPSS 傳統階層迴歸時，必須額外勾選輸出「<strong>迴歸係數共變數矩陣（Coefficient Covariance Matrix）</strong>」填入 Excel 才能算 Simple Slope 的 SE 與 t 值；使用 PROCESS 則會直接印出條件斜率、SE、p 與四個畫圖點。</li>
  </ul>
</div>

<h3>二、Johnson-Neyman（JN）圖：為什麼比 ±1 SD 更專業？怎麼看？<span class="en">Johnson-Neyman Technique &amp; Interpretation</span></h3>
<p>傳統「挑點法（Pick-a-point, ±1 SD）」的盲點在於：±1 SD 只是人為選取的兩個點，可能剛好錯過顯著轉折點，或該數值已超出真實樣本範圍。<button class="cite-link" data-paper="carden2017">Carden et al. (2017)</button> 推廣的 <strong>Johnson-Neyman（JN）技術</strong>直接解出簡單斜率 95% 信賴區間剛好碰到 0 的精確臨界值（regions of significance）：</p>
<ul>
  <li><strong>① 橫軸（X-axis）：</strong>整個調節變數 W 的連續數值範圍——<strong>務必標出實際樣本的觀察範圍（Observed Range, Min–Max）</strong>，避免對樣本外的極端外插值過度詮釋。</li>
  <li><strong>② 縱軸（Y-axis）：</strong>自變數 X 對依變數 Y 的<strong>簡單斜率（Conditional Effect / Simple Slope）</strong>（注意：JN 圖的縱軸是「斜率」，不是 Y 的預測值！）。</li>
  <li><strong>③ 95% 信賴帶形狀：</strong>呈現沙漏／喇叭狀——<strong>在 W 平均數（0）處最窄、往兩端越寬</strong>（因為離平均數越遠，抽樣不確定性越大）。</li>
  <li><strong>④ 顯著區域判讀：</strong>找出上下信賴帶<strong>完全不跨過水平虛線 <code>y = 0</code></strong> 的 W 區間，並在論文文字中明確報告「當 W ≥ 某臨界值時（佔樣本 XX%），X 對 Y 具顯著正向效果」。</li>
</ul>

<div data-lab="lab-mod"></div>

<h3>三、頂尖期刊級作圖程式碼全集（R <code>ggplot2</code> / <code>interactions</code> / <code>modsem</code> / <code>mccimm</code>）<span class="en">Publication-Ready R Plotting Scripts</span></h3>
<div class="impl-box">
  <div class="impl-head">
    <b>直接複製套用：四種論文最常用圖表完整 R 語法</b>
    <div class="seg">
      <button type="button" class="on" data-tab="p2way">1. JAP 規格二向調節圖</button>
      <button type="button" data-tab="jn">2. Johnson-Neyman 圖</button>
      <button type="button" data-tab="p3way">3. 三向交互 / 調節中介圖</button>
      <button type="button" data-tab="plms">4. 潛在變數 modsem 作圖</button>
    </div>
  </div>
  <div class="impl-body">
    <div data-pane="p2way">
      <p>完全復刻 <em>JAP / AMJ</em> 經典黑白雙線風格（實線＝高調節、虛線＝低調節、線上直接標註 <code>b, SE, p</code>、無多餘網格線、300 dpi 高解析匯出）：</p>
      <div class="code-head"><span>R · interactions + ggplot2（二向調節圖，300 dpi 期刊規格）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(interactions); library(ggplot2)

# 1. 先跑中心化調節迴歸（X 與 Mo 中心化，Y 維持原始量表平均分）
d$Xc  &lt;- d$X - mean(d$X, na.rm = TRUE)
d$Moc &lt;- d$Mo - mean(d$Mo, na.rm = TRUE)
fit   &lt;- lm(Y ~ Xc * Moc, data = d)

# 2. 取得 ±1 SD 簡單斜率數值（寫進圖表標註用）
ss &lt;- sim_slopes(fit, pred = Xc, modx = Moc, digits = 2)
print(ss)

# 3. 繪製 APA 7th / JAP 黑白實虛線交互作用圖
p_2way &lt;- interact_plot(
  fit, pred = Xc, modx = Moc,
  modx.values = "plus-minus",                    # 取 -1 SD 與 +1 SD
  modx.labels = c("Lower Moderator (-1 SD)", "Higher Moderator (+1 SD)"),
  pred.labels = c("Lower X (-1 SD)", "Higher X (+1 SD)"),
  line.thickness = 1.1,
  colors = c("#111111", "#111111"),              # 黑白印刷安全：雙黑線靠實/虛線區分
  lty = c("dashed", "solid")
) +
  labs(
    title = NULL,                                # APA 圖標題寫在 Word 圖說，不壓在圖內
    x = "Independent Variable X",
    y = "Dependent Variable Y",
    linetype = "Moderator (Mo)", color = "Moderator (Mo)"
  ) +
  coord_cartesian(ylim = c(2.5, 5.0)) +          # 依量表實際合理區間設定 Y 軸
  # 直接在兩條線旁標註簡單斜率統計量（依實際座標微調 x, y）
  annotate("text", x = 0.6, y = 4.35, label = "b = 0.60, SE = 0.09, p &lt; .001", size = 3.8, fontface = "italic") +
  annotate("text", x = 0.6, y = 3.20, label = "b = 0.21, SE = 0.10, p = .04",  size = 3.8, fontface = "italic") +
  theme_classic(base_size = 12, base_family = "serif") +
  theme(legend.position = "top", legend.title = element_blank())

print(p_2way)
ggsave("Figure1_Moderation_2Way.png", p_2way, width = 16, height = 11, units = "cm", dpi = 300)</code></pre>
    </div>
    <div data-pane="jn" hidden>
      <p>兩種作法：觀察變數用 <code>interactions::johnson_neyman()</code>（幾秒出圖且自動印出臨界值與樣本百分比）；Excel 使用者可用 <button class="cite-link" data-paper="carden2017">Carden et al. (2017)</button> 之 <strong>CAHOST</strong> 活頁簿貼入資料直接產圖。</p>
      <div class="code-head"><span>R · interactions 繪製期刊級 Johnson-Neyman 圖</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(interactions); library(ggplot2)

jn_out &lt;- johnson_neyman(
  model = fit,
  pred = Xc,
  modx = Moc,
  alpha = 0.05,
  control.fdr = FALSE,      # 若需保守多重檢定校正可設 TRUE (Esarey &amp; Sumner, 2018)
  plot = TRUE,
  sig.color = "#1b4d89",    # 顯著區色
  insig.color = "#b42318"   # 不顯著區色
)

# 客製化標題與軸標籤（避免預設變數代號直接進論文！）
p_jn &lt;- jn_out$plot +
  labs(
    title = NULL,
    x = "Moderator (Centered W)",
    y = "Conditional Slope of X on Y"
  ) +
  theme_classic(base_size = 12) +
  theme(legend.position = "bottom")

print(p_jn)
ggsave("Figure2_Johnson_Neyman.png", p_jn, width = 17, height = 11, units = "cm", dpi = 300)</code></pre>
    </div>
    <div data-pane="p3way" hidden>
      <p>三向交互作用圖必須清楚呈現 <strong>4 條線（(1) Hi-Z/Hi-W、(2) Hi-Z/Lo-W、(3) Lo-Z/Hi-W、(4) Lo-Z/Lo-W）</strong>，並以不同線型＋符號（<code>◇ ◆ □ ■</code>）確保黑白列印依然清晰。以下為 Gordon 教授 2026 D2 下午實作之 <code>mccimm</code> 三向調節中介客製化繪圖完整語法：</p>
      <div class="code-head"><span>R · mccimm + ggplot2 客製化三向交互 / 條件間接效果圖（Gordon D2 原版範本）</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(modsem); library(mccimm); library(ggplot2)

# 先由 mccimm_modsem 產出預設圖形物件 p_int
mc_obj &lt;- mccimm_modsem(est_3way, a1 = "a1", a2 = "a2a",
                        w1 = "w1", z1 = "z1", zw1 = "zw",
                        Z = "Lpvtsgm", W = "Lstab_s")

# 務必改寫圖例、線型、顏色與軸標籤（絕不可用預設代號投稿！）
p_3way_pub &lt;- p_int +
  scale_linetype_manual(
    name = "Moderator Levels\n(Hi = +1 SD, Lo = -1 SD)",
    values = c("line1" = "solid", "line2" = "twodash", "line3" = "solid", "line4" = "twodash"),
    labels = c("(1) High Z, High W", "(2) High Z, Low W", "(3) Low Z, High W", "(4) Low Z, Low W")
  ) +
  scale_color_manual(
    name = "Moderator Levels\n(Hi = +1 SD, Lo = -1 SD)",
    values = c("line1" = "black", "line2" = "black", "line3" = "grey50", "line4" = "grey50"),
    labels = c("(1) High Z, High W", "(2) High Z, Low W", "(3) Low Z, High W", "(4) Low Z, Low W")
  ) +
  labs(
    title = NULL,
    x = "Financial Insecurity (X)",
    y = "Indirect Effect on Mental Health via Perceived Control"
  ) +
  theme_classic(base_size = 12) +
  theme(legend.position = "right")

ggsave("Figure3_ThreeWay_ModMed.png", p_3way_pub, width = 22.86, height = 16.51, units = "cm", dpi = 300)</code></pre>
    </div>
    <div data-pane="plms" hidden>
      <p>使用 <code>modsem</code>（LMS / QML / SAM）估計潛在交互作用後，可直接呼叫內建繪圖函式產出潛在調節圖與潛在 JN 圖：</p>
      <div class="code-head"><span>R · modsem 潛在交互作用圖與潛在 Johnson-Neyman 圖</span><button type="button" class="copy-btn">複製</button></div>
<pre><code>library(modsem); library(ggplot2)

est &lt;- modsem(model_lms, data = oneInt, method = "qml")   # 或 "lms" / "sam"

# 1. 潛在調節交互作用圖（回傳 ggplot 物件，可直接接 + theme_classic()）
p_lat_mod &lt;- plot_interaction(x = "X", z = "Z", y = "Y", model = est,
                              vals_z = c(-1, 1), rescale = FALSE) +
  labs(x = "Latent Predictor (X)", y = "Latent Outcome (Y)") +
  theme_classic(base_size = 12)

# 2. 潛在 Johnson-Neyman 圖（掃描 Z 在 -3 SD 到 +3 SD 之顯著區間）
p_lat_jn &lt;- plot_jn(x = "X", z = "Z", y = "Y", model = est, min_z = -3, max_z = 3) +
  labs(x = "Latent Moderator (Z)", y = "Simple Slope of X on Y") +
  theme_classic(base_size = 12)

ggsave("Figure_Latent_Mod.png", p_lat_mod, width = 16, height = 11, units = "cm", dpi = 300)
ggsave("Figure_Latent_JN.png",  p_lat_jn,  width = 16, height = 11, units = "cm", dpi = 300)</code></pre>
    </div>
  </div>
</div>

<h3>四、頂尖期刊作圖自檢清單（APA 7th × 熊老師作業一標準）<span class="en">Publication-Grade Figure Checklist</span></h3>
<div class="table-wrap"><table>
  <thead><tr><th>檢查項目</th><th>頂尖期刊標準做法</th><th>常見扣分地雷</th></tr></thead>
  <tbody>
    <tr><td><strong>圖表編號與標題</strong></td><td>APA 7th 規定「<strong>Figure 1</strong>（粗體）」置於圖上方，下一行斜體寫完整標題；圖內不重複放標題。</td><td>把 Excel 預設標題「圖表標題」或變數代號（<code>Xc_Moc</code>）留在圖上。</td></tr>
    <tr><td><strong>黑白印刷友善</strong></td><td>線條以<strong>實線 vs. 虛線</strong>區分；三向圖搭配 <code>◇ ◆ □ ■</code> 標記；印成黑白影印依然一目了然。</td><td>只用亮紅配亮綠，黑白列印變兩條一樣的灰線。</td></tr>
    <tr><td><strong>線上斜率標註</strong></td><td>直接在每條線旁標出 <code>Simple slope = .13, p &lt; .001</code> 或 <code>b = .02, SE = .01, p &lt; .01</code>。</td><td>只有兩條線卻沒交代哪條線顯著、哪條線不顯著。</td></tr>
    <tr><td><strong>Y 軸尺度誠實性</strong></td><td>設定在有意義的量表區間（例如 5 點量表取 2.5–5.0 或 1–5），避免過度放大微小差距。</td><td>把 3.41–3.49 放大佔滿整張圖，誤導讀者以為差異巨大。</td></tr>
    <tr><td><strong>三向圖 Z/W 對調</strong></td><td>若原本畫法故事不好講，嘗試將 Z 與 W 對調重畫，選擇最貼近理論假設的呈現視角（Gordon D2）。</td><td>硬把四條交叉成一團的線直接放進論文。</td></tr>
  </tbody>
</table></div>

<div class="instructor-box">
  <h4>🎓 授課備課提示：如何教學生 10 分鐘畫出期刊級調節圖？</h4>
  <ul>
    <li>帶學生先在黑板上把 <code>Y = β₀ + β₁X + β₂Mo + β₃X·Mo</code> 拆括號重組為 <code>(β₀ + β₂Mo) + (β₁ + β₃Mo)X</code>，讓他們親手代一次 +1 SD 與 −1 SD 算出四個點，再用 R <code>interact_plot()</code> 與 <code>johnson_neyman()</code> 對照，既懂原理又具即戰力！</li>
  </ul>
</div>
`
  }
];
