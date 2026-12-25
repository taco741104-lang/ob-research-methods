/* ==========================================================================
   離線智慧問答與研究導覽引擎（OB Research Methods Guided Q&A Assistant）
   結合「專業意圖知識卡」＋「全站語意檢索（章節 / Mplus / R語法 / 文獻 / 詞彙 / 實驗室）」
   完全零 API 依賴，支援本機與 GitHub Pages 離線自然語言發問！
   ========================================================================== */

window.OB_QA_PROMPTS = [
  "何謂 SEM？它和傳統迴歸差在哪？",
  "模型識別（Identification）、自由度 df 與潛在變數尺度設定是什麼？為何重要？",
  "我要怎麼用 R 做跨層次研究與日記研究（ESM）？",
  "如何畫二向／三向調節圖與 Johnson-Neyman（JN）圖？",
  "論文 Results 怎麼呈現相關係數表、CFA 比較表與研究架構公式？",
  "Mplus 的 BY、ON、WITH、|、XWITH 語法怎麼看？",
  "怎麼用 R 跑潛在交互作用與調節式中介（modsem / QML / SAM / mccimm）？",
  "什麼時候該用 CLPM，什麼時候用 RI-CLPM？",
  "如何檢驗測量恆等性（ME/I）與使用 MEI 套件？",
  "控制變數怎麼選？什麼是 Collider 偏誤？",
  "如何檢驗 CFA 信效度四步驟（measureQ）與 Colquitt 內容效度？",
  "為什麼中介不能用 Sobel 與 Baron & Kenny？怎麼寫 Model 7？",
  "多層次分析什麼時候用組平均中心化（CWC）？ICC1 / ICC2 / rwg 門檻是多少？"
];

window.OB_QA_KB = [
  {
    id: "qa-identification-df",
    title: "模型識別（Identification）、自由度 df 與潛在變數尺度設定是什麼？為何重要？",
    keywords: ["模型識別", "識別", "identification", "自由度", "df", "過度識別", "恰好識別", "不足識別", "尺度設定", "scale setting", "標記變數", "效果編碼", "固定為1", "為何固定"],
    answer: `用國中聯立方程式就能一次秒懂 SEM 最核心的兩個基礎概念（詳見 <strong>CH 06</strong> 步驟拆解與 <strong>Lab #13 互動實驗室</strong>）：
<ul>
  <li><strong>① 什麼是模型識別與自由度（df = 已知共變元素 p(p+1)/2 − 未知自由參數 q）？</strong>
    <br>・<strong>不足識別（df &lt; 0）</strong>：像「<code>a + b = 10</code>」一條式子解兩個未知數，有無限多解，軟體直接報錯無法收斂（例如單因素只有 2 題）。
    <br>・<strong>恰好識別（df = 0，飽和模型）</strong>：像「<code>a + b = 10, a − b = 2</code>」雖有唯一解，但沒有剩餘資訊可檢驗模型好壞，<strong>χ²=0、CFI=1、RMSEA=0 永遠成立</strong>（單因素 3 題就是如此）。
    <br>・<strong>過度識別（df &gt; 0，科學模型必要條件）</strong>：像多給第三條式子「<code>2a + b = 16</code>」來對質！<strong>多出來的 df 就是讓 χ²、CFI、RMSEA、SRMR 檢驗「理論模型和真實資料差多少」的籌碼</strong>（單因素至少 4 題，或雙因素各 3 題）。
  </li>
  <li><strong>② 為什麼要設定潛在變數尺度（Scale Setting）？</strong>
    <br>潛在構念（如工作投入）沒有物理單位，不給它一把「尺」，程式不知道要寫成「0.44 × 1」還是「0.88 × 0.5」。三種給尺方法——<strong>固定第一題 λ₁=1（預設）</strong>、<strong>固定 Var(F)=1</strong>、<strong>效果編碼 mean(λ)=1（Gordon 推薦）</strong>——只是在公里／公尺之間等比例換算，<strong>自由度 df、模型適配與標準化係數完全一模一樣</strong>！
  </li>
</ul>`,
    miniCode: `# lavaan 三種潛在變數尺度設定（df 與 χ²/CFI/RMSEA 完全相同！）
fit_marker <- cfa(m, data = d)                 # ① 預設：固定每因素第 1 題 λ1 = 1
fit_stdlv  <- cfa(m, data = d, std.lv = TRUE)  # ② 固定因素變異數 Var(F) = 1
fit_ec     <- cfa(m, data = d, effect.coding = TRUE) # ③ 效果編碼：mean(λ) = 1`,
    chapters: ["c06", "c07"],
    labs: ["lab-id", "lab-fit"],
    codes: ["code-cfa-mq"],
    papers: ["cheung1999", "cheung2023_ch", "cheung2024"]
  },
  {
    id: "qa-what-sem",
    title: "何謂結構方程模型（SEM）？為什麼組織行為研究要使用 SEM？",
    keywords: ["何謂sem", "什麼是sem", "sem是什麼", "結構方程", "structural equation", "sem與迴歸", "sem和迴歸", "路徑分析與sem", "為何用sem", "測量誤差"],
    answer: `<strong>結構方程模型（Structural Equation Modeling, SEM）</strong> ＝ <strong>測量模型（Measurement Model，即 CFA）＋ 結構模型（Structural Model，即潛在構念間的路徑迴歸）</strong>。
<ul>
  <li><strong>核心運作邏輯：</strong>透過反覆調整未知參數，讓「模型隱含共變數矩陣 Σ(θ)」盡可能逼近「樣本觀察共變數矩陣 S」。</li>
  <li><strong>相較傳統迴歸的最大優勢：</strong>傳統迴歸假設變數沒有測量誤差，但心理量表皆含隨機誤差，會讓相關與迴歸係數<strong>衰減（attenuation）</strong>（多元迴歸中偏誤方向甚至無法預測）；SEM 明確將測量誤差分離出來，並可同時估計多個依變數與複雜中介／調節。</li>
  <li><strong>Gordon 適配鐵則：</strong>一定要 <strong>CFI ≥ .90（理想 .95）、RMSEA &lt; .08（理想 .06）、SRMR &lt; .08 三者全過</strong>才可解讀係數；χ² 只報不評。</li>
</ul>`,
    miniCode: `# R lavaan 快速骨架（對照 Mplus：=~ 對應 BY，~ 對應 ON，~~ 對應 WITH）
model <- '
  F1 =~ x1 + x2 + x3
  F2 =~ y1 + y2 + y3
  F2 ~ F1
'
fit <- sem(model, data = d, estimator = "MLR", missing = "fiml")
summary(fit, fit.measures = TRUE, standardized = TRUE, rsquare = TRUE)`,
    chapters: ["c00", "c06", "c07"],
    labs: ["lab-fit", "lab-atten"],
    codes: ["code-cfa-mq"],
    papers: ["cheung2023_ch", "cheung2024", "rosseel2023"]
  },
  {
    id: "qa-r-multilevel",
    title: "如何用 R 做跨層次研究（多層次 MLM / MSEM / 日記 ESM）？",
    keywords: ["用r做跨層", "r做跨層", "r多層次", "跨層次研究", "跨層", "多層次", "日記研究", "esm", "經驗抽樣", "msem", "multilevel", "lavaan多層次", "2-1-1", "1-1-1"],
    answer: `用 R 執行跨層次／多層次研究，依<strong>理論層次與資料結構</strong>分成四條清晰路線（整合熊欣華課程＋Gordon 2026/06 &amp; 2026/12 Workshop 3）：
<ol>
  <li><strong>前置聚合檢定（若含團隊共享構念）：</strong>用 <code>multilevel</code> 套件算 <code>ICC1()</code>（熊 &gt; .12 / Gordon ≥ .10）、<code>ICC2()</code>（&gt; .70）與 <code>rwg.j(..., ranvar = 2)</code>（&gt; .70）。</li>
  <li><strong>若理論只在單層、只是資料巢套：</strong>不需要跑兩層模型，直接在 <code>lavaan::sem(..., cluster = "group", estimator = "MLR")</code> 校正標準誤即可。</li>
  <li><strong>傳統多層次隨機斜率（跨層調節）：</strong>將 L1 預測變數<strong>組平均中心化（CWC）</strong>、L2 變數總平均中心化（GMC），用 <code>lme4::lmer(Y ~ X_cwc * Z_gm + (1 + X_cwc | GRP))</code>。</li>
  <li><strong>多層次 SEM（1-1-1 / 2-1-1 / 跨層中介，2026/12 Workshop 3 主軸）：</strong>用 <code>lavaan</code> 的 <code>level: 1</code> / <code>level: 2</code> 語法或 Gordon 的 <code>LOOP::ML()</code> 自動拆解組內與組間潛在成分（需組數 ≥ 100、每組 ≥ 10、ICC ≥ .10；日記 ESM 最適合），並<strong>務必用 <code>mccimm_lavaan()</code> 算 Monte Carlo CI</strong>（多層次不可用一般 bootstrap！）。</li>
</ol>`,
    miniCode: `library(lavaan); library(LOOP); library(mccimm); library(multilevel)
# 1. 聚合指標：ICC1(aov(Y ~ as.factor(GRP), d)); rwg.j(d[, c("z1","z2","z3")], d$GRP, ranvar=2)
# 2. 1-1-1 日記 MSEM：
MSEM <- ML(model = 'D_M ~ D_X; D_Y ~ D_M + D_X', data.source = d, Cluster = "id", L2 = TRUE)
mccimm_lavaan(MSEM, a1 = "L1p1", a2 = "L1p2")  # Within 間接效果 Monte Carlo CI

# 3. lavaan 原生 2-1-1 跨層中介（G_X 在組層）：
m211 <- '
  level: 1
    D_Y ~ bw*D_M
  level: 2
    D_M ~ ab*G_X
    D_Y ~ bb*D_M + cb*G_X
'
fit211 <- sem(m211, data = d, cluster = "id", estimator = "MLR")
mccimm_lavaan(fit211, a1 = "ab", a2 = "bb")`,
    chapters: ["c13"],
    labs: ["lab-icc", "lab-pick"],
    codes: ["code-multilevel-agg", "code-msem-111-211"],
    papers: ["preacher2010", "ludtke2008", "fisher2012", "gonzalezroma2017", "enders2007", "lau2021"]
  },
  {
    id: "qa-mplus-syntax",
    title: "Mplus 語法完全入門：八大區塊、核心符號與 Models 1–11 怎麼看？",
    keywords: ["mplus", "by", "on", "with", "xwith", "model constraint", "inp", "out", "語法說明", "mplus怎麼寫", "隨機斜率", "twolevel"],
    answer: `Mplus 輸入檔（<code>.inp</code>）由八大區塊組成（<code>TITLE → DATA → VARIABLE → DEFINE → ANALYSIS → MODEL → MODEL CONSTRAINT → OUTPUT</code>），掌握五大核心符號就能讀懂 95% 的組織行為模型：
<ul>
  <li><strong><code>BY</code></strong>：潛在變數測量指標（CFA），例 <code>F1 BY x1-x3;</code></li>
  <li><strong><code>ON</code></strong>：迴歸路徑（依變數在左），例 <code>Y ON M (b) X (c);</code></li>
  <li><strong><code>WITH</code></strong>：共變數／殘差相關，例 <code>M1 WITH M2;</code></li>
  <li><strong><code>[ ]</code></strong>：平均數或截距，例 <code>[x3];</code>、<code>[slope1] (a1);</code></li>
  <li><strong><code>|</code> 豎線</strong>：宣告隨機斜率（<code>slope1 | Y ON X;</code>）、成長曲線（<code>i s | t1@0 t2@1;</code>）與潛在交互（<code>XZ | X XWITH Z;</code>）。</li>
</ul>
<p style="margin:.4rem 0 0">👉 點下方「<strong>💻 打開 Mplus 深度語法解析專區</strong>」即可查看完整符號表、熊老師 <strong>Models 1–11 逐行白話拆解</strong>與 7 大常見報錯排除！</p>`,
    miniCode: `! Mplus 核心守則：每行結尾加分號 ;、每行 <= 90 字元、.dat 不可有標題列
ANALYSIS: TYPE = TWOLEVEL RANDOM; ESTIMATOR = MLR;
MODEL:
  %WITHIN%   slope1 | NSA ON JA;  JP ON NSA (b);
  %BETWEEN%  slope1 ON tSL (a3);  [slope1] (a1);
MODEL CONSTRAINT: NEW(IMM); IMM = a3*b;
OUTPUT:   SAMPSTAT STDYX TECH3;`,
    chapters: ["cpre", "c06", "c13"],
    labs: ["lab-trans"],
    codes: ["code-cfa-mq", "code-modmed-m7-3way", "code-multilevel-agg", "code-msem-111-211"],
    papers: ["hofmann1997", "cheung2021"]
  },
  {
    id: "qa-latent-mod-qml-sam",
    title: "如何做調節效果與潛在交互作用（LMS / QML / SAM / Johnson-Neyman）？",
    keywords: ["調節", "交互作用", "moderation", "lms", "qml", "sam", "modsem", "johnson-neyman", "jn", "simple slope", "簡單斜率", "中心化", "三向"],
    answer: `檢驗調節效果依變數是否為潛在構念分為兩層次：
<ul>
  <li><strong>觀察變數調節迴歸：</strong>先 <strong>Mean-Centering</strong>（降共線、讓主效果可解釋，<strong>不改變 β₃ 顯著性</strong>），再用係數變異共變數矩陣算 Simple Slopes 與 <strong>Johnson-Neyman（JN）圖</strong>；同號（β₁ 與 β₃ 同正或同負）＝強化、異號＝削弱或反轉（Gardner et al., 2017）。</li>
  <li><strong>潛在變數調節（Cheung et al., 2021 四步驟 &amp; 2026/12 Workshop 2）：</strong>因乘積項信度會崩跌（.70 × .70 = .49），頂尖期刊推薦在 R <code>modsem</code> 中使用 <strong><code>method = "lms"</code></strong>、最新高速穩健的 <strong><code>method = "qml"</code></strong>（Quasi-Maximum Likelihood），或 <code>lavaan</code> 兩階段的 <strong><code>method = "sam"</code></strong>（Structural After Measurement，防結構誤設污染測量模型）。複雜模型或三向交互改加 <code>rcs = TRUE</code>（RCS-LMS）。</li>
</ul>`,
    miniCode: `library(modsem)
mi <- 'X =~ x1+x2+x3; Z =~ z1+z2+z3; Y =~ y1+y2+y3; Y ~ X + Z + X:Z'
est_lms <- modsem(mi, data = d, method = "lms")  # 或 "qml" / "sam" / rcs = TRUE
simple_slopes(x = "X", z = "Z", y = "Y", model = est_lms, vals_z = c(-1, 0, 1))
plot_jn(x = "X", z = "Z", y = "Y", model = est_lms)`,
    chapters: ["c09", "c10"],
    labs: ["lab-mod", "lab-atten"],
    codes: ["code-mod-lms-qml-sam", "code-modmed-m7-3way"],
    papers: ["cheung2021", "slupphaug2024", "gardner2017", "dawson2014", "carden2017"]
  },
  {
    id: "qa-mediation-modmed",
    title: "如何檢驗中介效果與調節式中介（Model 7 / Model 14 / IMM / Bootstrap / mccimm / momo）？",
    keywords: ["中介", "mediation", "調節式中介", "moderated mediation", "model 7", "model 14", "imm", "sobel", "bootstrap", "拔靴", "mccimm", "momo", "baron", "process", "條件間接"],
    answer: `<ul>
  <li><strong>為何淘汰 Baron &amp; Kenny 與 Sobel？</strong>間接效果是乘積 <code>a × b</code>，其抽樣分配<strong>偏斜非常態</strong>，因此 Sobel/t 檢定不準；現代主流採 <strong>5,000 次偏誤校正拔靴法（BC Bootstrap）</strong>或 <strong>Monte Carlo 模擬（<code>mccimm</code> / <code>momo</code>）</strong>，看 95% CI 是否含 0。且<strong>務必保留直接效果 c'</strong>！</li>
  <li><strong>Model 7 vs. Model 14 核心公式：</strong>
    <br>・<strong>Model 7（第一階段 W 調 a）：</strong>條件間接 = <code>(a₁ + a₃W)·b</code>，<strong>IMM = a₃ × b</strong>。
    <br>・<strong>Model 14（第二階段 W 調 b）：</strong>條件間接 = <code>a·(b₁ + b₃W)</code>，<strong>IMM = a × b₃</strong>。
  </li>
  <li><strong>關鍵判準：</strong>唯有 <strong>IMM 的 95% Bias-Corrected CI 不含 0</strong>，才能宣稱中介效果顯著被調節！</li>
</ul>`,
    miniCode: `# R lavaan / mccimm 範例（Mplus 則寫在 MODEL CONSTRAINT: IMM = a3*b;）
m7 <- 'M ~ a1*X + a2*W + a3*XW; Y ~ b*M + c*X; imm := a3*b'
fit <- sem(m7, data = d, se = "bootstrap", bootstrap = 5000)
parameterEstimates(fit, boot.ci.type = "bca.simple")`,
    chapters: ["c08", "c10"],
    labs: ["lab-boot", "lab-cind"],
    codes: ["code-med-boot", "code-modmed-m7-3way"],
    papers: ["cheung2017", "baron1986", "aguinis2017", "wayne2017", "du2018"]
  },
  {
    id: "qa-cfa-measureq",
    title: "如何檢驗 CFA、信度、聚斂效度與區辨效度（四步驟與 measureQ）？",
    keywords: ["cfa", "信效度", "信度", "效度", "ave", "cr", "omega", "measureq", "聚斂", "區辨", "htmt", "二階", "打包", "parceling"],
    answer: `依 <strong>Cheung et al. (2024, APJM)</strong>，測量模型報告有<strong>不可跳躍的四步驟</strong>（前一步不過，後面數字都失真）：
<ol>
  <li><strong>① 整體適配：</strong>CFI ≥ .90（.95）、RMSEA &lt; .08（.06）、SRMR &lt; .08 三者全過。</li>
  <li><strong>② 信度：</strong>一階潛在構念報 <strong>CR（McDonald's ω）≥ .70/.80</strong>；<strong>二階因素必報 ω<sub>H</sub></strong>（報 Cronbach's α 是錯的）。</li>
  <li><strong>③ 聚斂效度：</strong>標準化負荷 λ ≥ .50（理想 .70），<strong>AVE ≥ .50</strong>（注意：AVE 是聚斂效度，不是信度！）。</li>
  <li><strong>④ 區辨效度：</strong>構念間相關 r &lt; .70（重大警戒 &gt; .85），且 AVE &gt; 共享變異 r²。</li>
</ol>
<p style="margin:.4rem 0 0"><code>measureQ</code> 透過 2,000 次 bootstrap 的 <strong>90% 百分位 CI</strong>考量抽樣誤差，輸出報表若「沒有下標記號」即代表無疑慮！且 Gordon 強烈反對題目打包（item parceling）。</p>`,
    miniCode: `library(measureQ)
set.seed(2026)
measureQ(model_cfa, Data, b.no = 2000) # 自動產出 Table 1/2/3 Excel 與三級疑慮標記`,
    chapters: ["c07"],
    labs: ["lab-cr", "lab-fit"],
    codes: ["code-cfa-mq"],
    papers: ["cheung2024"]
  },
  {
    id: "qa-mei",
    title: "何謂測量恆等性（ME/I）？如何使用 MEI 套件檢驗跨組、縱貫、配對、多層次與二階因素？",
    keywords: ["測量恆等", "測量不變", "等值性", "mei", "invariance", "configural", "metric", "scalar", "strict", "部分恆等", "delta cfi", "Δcfi", "效果編碼", "二階因素"],
    answer: `<strong>測量恆等性（ME/I）</strong>確認不同群體、時間點或評分來源使用的是「同一把心理量尺」（不能拿公里跟英里直接比大小）：
<ul>
  <li><strong>四層次：</strong>Configural（形態）→ <strong>Metric（度量：負荷 λ，成立可比路徑/相關）</strong>→ <strong>Scalar（純量：截距 τ，成立才可比潛在平均）</strong>→ Strict（殘差）。</li>
  <li><strong>判準：</strong><strong>ΔCFI ≥ −.01</strong>（Cheung &amp; Rensvold, 2002）；若建立部分恆等（PMI / PSI），非恆等題不可超過該構念題數的 <strong>50%</strong>。</li>
  <li><strong>2026 前沿（Cheung et al., 2026, ORM）：</strong><code>MEI</code> 套件結合<strong>效果編碼＋直接比較法＋PFDR 多重校正＋修正基準模型 CFI</strong>，涵蓋跨群組（<code>CompareLoadings/Means</code>）、縱貫（<code>LGCompare*</code>）、配對一致性（<code>PAIRCompare*</code>）、多層次（<code>MLCompareLoadings</code>）與 <strong>2026/12 新增之二階因素 ME/I</strong>。</li>
</ul>`,
    miniCode: `library(MEI)
CompareLoadings(m, Data, Groups = "Region", Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")
CompareMeans(PMI.Model.R, Data, Groups = "Region", Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")`,
    chapters: ["c11"],
    labs: ["lab-mi"],
    codes: ["code-mei-suite"],
    papers: ["cheung2026mei", "cheung2012", "cheung2002", "cheung1999", "vandenberg2000"]
  },
  {
    id: "qa-longitudinal",
    title: "縱貫面板研究怎麼選模型？（LGCM vs. CLPM vs. RI-CLPM vs. LGCMSR 與 LOOP 套件）",
    keywords: ["縱貫", "longitudinal", "lgcm", "clpm", "ri-clpm", "riclpm", "lgcmsr", "alt", "loop", "流失偏誤", "attrition", "成長曲線", "交叉落後"],
    answer: `真正縱貫研究（所有時間點重複測相同變數）前置必做：① <strong>流失偏誤檢定（比核心研究變數，非性別年齡！）</strong>與 ② <strong>縱貫測量恆等性</strong>。選模型口訣：
<ul>
  <li>想看「<strong>個體隨時間的成長軌跡與個別差異</strong>」→ <strong>LGCM</strong>（linear / quadratic / unspecified）。</li>
  <li>想看「<strong>X 與 Y 跨時互惠影響（不拆穩定特質）</strong>」→ <strong>CLPM</strong>（記得檢驗 <code>lag = 1</code> vs <code>lag = 2</code>！）。</li>
  <li>想看「<strong>純個體內波動（比自己平常高時，下波是否變化）</strong>」→ <strong>RI-CLPM</strong>（至少 3 波；隨機截距吸收穩定個體間差異，但 SE 變大且移除個體間假設）。</li>
  <li>同時關注「<strong>長期成長＋短期殘差互惠</strong>」→ <strong>LGCMSR</strong> 或 <strong>ALT</strong>。</li>
</ul>`,
    miniCode: `library(LOOP)
attrition.bias.test(data.source = Data, variables = c("mTrust", "mLonely"), no.waves = 6)
LGCM(data.source = Data, no.waves = 6, slope = "linear", X = "mTrust", Y = "mLonely")
CLPM(data.source = Data, no.waves = 6, lag = 2, X = "mTrust", Y = "mLonely")
RICLPM(data.source = Data, no.waves = 3, lag = 1, X = "mTrust", Y = "mLonely")`,
    chapters: ["c12"],
    labs: ["lab-pick"],
    codes: ["code-loop-longitudinal"],
    papers: ["mulder2021", "usami2019"]
  },
  {
    id: "qa-control-vars",
    title: "控制變數要怎麼選？什麼是 Confounder、Suppressor 與 Collider？",
    keywords: ["控制變數", "control variable", "confounder", "suppressor", "collider", "碰撞", "混淆", "抑制", "becker", "bernerth", "過度控制", "無效控制"],
    answer: `「控制變數越多越保守」是徹底錯誤的都市傳說！
<ul>
  <li><strong>混淆變數（Confounder，同時影響 X 與 Y）：</strong>應該控制，可消除高估偏誤。</li>
  <li><strong>抑制變數（Suppressor，與 X、Y 反向）：</strong>應該控制，可還原被壓低的真實效果。</li>
  <li><strong>碰撞變數（Collider，X 與 Y 的共同結果）：</strong><strong>絕對不能控制！</strong>放進去反而打通假路徑、摧毀真實係數（在互動實驗室裡真實 .50 會被扭曲到 .16）。</li>
  <li><strong>Becker et al. (2016) 鐵則：</strong>有清楚理論理由才放、潛在控制須符合相同信效度標準、<strong>一律於 T1 測量</strong>、<strong>同時執行並報告「有控制」與「無控制」兩套分析</strong>做穩健性檢查！</li>
</ul>`,
    chapters: ["c04"],
    labs: ["lab-cv"],
    codes: [],
    papers: ["becker2016", "bernerth2016", "spector2011", "carlson2011"]
  },
  {
    id: "qa-scale-content-cmv",
    title: "量表怎麼發展？反映性 vs. 形成性、Colquitt 內容效度與 CMV 怎麼處理？",
    keywords: ["量表", "問卷", "內容效度", "colquitt", "psa", "csv", "hinkin", "反映性", "形成性", "reflective", "formative", "cmv", "共同方法", "雙重問題", "double-barreled"],
    answer: `<ul>
  <li><strong>Hinkin (2005) 六步驟：</strong>演繹（從定義/文獻）或歸納（從訪談）產題 → 內容效度 → 施測（Likert 5–7 點、避開一題兩問 double-barreled）→ EFA 縮減（每構念最終 <strong>4–6 題</strong>）→ 獨立樣本 CFA → 重複驗證。</li>
  <li><strong>Colquitt et al. (2019, JAP) 量化內容效度：</strong>計算 <strong>p<sub>sa</sub>（定義對應度，Strong ≥ .87）</strong>與 <strong>c<sub>sv</sub>（定義區辨度，Strong ≥ .76）</strong>，可用本平台互動評估器直接判定等級。</li>
  <li><strong>Reflective vs. Formative：</strong>反映性＝構念→指標（高相關、可算 CR/AVE）；形成性＝指標→構念（如 SES，無信度概念、不可用 α 刪題）。</li>
  <li><strong>共同方法變異（CMV，Podsakoff et al., 2003）：</strong><strong>事前程序控制（多來源配對＋時間分隔 T1/T2/T3）永遠優先</strong>；Harman 單因子法已過時，事後應採 CFA Marker Variable 法。</li>
</ul>`,
    chapters: ["c03"],
    labs: ["lab-content", "lab-atten"],
    codes: [],
    papers: ["hinkin2005", "colquitt2019", "jarvis2003", "diamantopoulos2006", "podsakoff2003"]
  },
  {
    id: "qa-icc-centering",
    title: "ICC(1)、ICC(2)、r_wg(j) 門檻是多少？多層次中心化（CWC vs. GMC）怎麼選？",
    keywords: ["icc", "icc1", "icc2", "rwg", "聚合", "組平均", "總平均", "cwc", "gmc", "centering", "團隊構念", "chan"],
    answer: `<ul>
  <li><strong>三大聚合指標（共享構念必要條件，如團隊氣候）：</strong>
    <br>・<strong>ICC(1)</strong>（組間變異比例，判斷是否需要多層次）：熊老師 &gt; <strong>.12</strong>；Gordon ≥ <strong>.10</strong>。
    <br>・<strong>ICC(2)</strong>（組平均信度，受每組人數 k 影響大）：&gt; <strong>.70</strong>。
    <br>・<strong>r<sub>wg(j)</sub></strong>（組內成員一致性，5 點量表 σ²<sub>EU</sub>=2、7 點=4）：&gt; <strong>.70</strong>。
    <br>※ 注意：公司規模、性別比例等客觀加總不需 ICC(2)！
  </li>
  <li><strong>中心化黃金準則（Enders &amp; Tofighi, 2007）：</strong>要得純粹的 Level-1 組內效果或檢驗<strong>跨層交互作用</strong> → L1 預測變數必用<strong>組平均中心化（CWC / GROUPMEAN）</strong>，L2 變數用<strong>總平均中心化（GMC / GRANDMEAN）</strong>。</li>
</ul>`,
    chapters: ["c13"],
    labs: ["lab-icc"],
    codes: ["code-multilevel-agg"],
    papers: ["james1993", "bliese2000", "enders2007", "chan2019"]
  },
  {
    id: "qa-plotting-jn-mod",
    title: "如何畫二向／三向調節圖與 Johnson-Neyman（JN）圖？（Excel / R ggplot2 / modsem）",
    keywords: ["作圖", "畫圖", "繪圖", "調節圖", "交互作用圖", "jn圖", "johnson-neyman圖", "四個畫圖點", "dawson", "cahost", "ggplot", "plot_jn", "interact_plot"],
    answer: `我們已增設獨立章節 <strong>CH 10B（統計作圖實戰）</strong>完整涵蓋四種期刊級圖表作法：
<ul>
  <li><strong>① 代數重組與四個畫圖點（Excel / Dawson）：</strong>X 與 Mo 中心化、<strong>Y 不中心化</strong>，改寫為 <code>Y = (β₀ + β₂Mo) + (β₁ + β₃Mo)X</code>，代入 X、Mo 之 ±1 SD 算出四個點（傳統階層迴歸須額外查係數共變數矩陣算 SE；PROCESS 直接給四點）。</li>
  <li><strong>② 觀察變數二向調節與 JN 圖（R <code>interactions</code> + <code>ggplot2</code>）：</strong>用 <code>interact_plot()</code> 畫黑白實虛線（線上標註 <code>b, SE, p</code>），用 <code>johnson_neyman()</code> 或 Excel <strong>CAHOST</strong> 畫 JN 顯著區間圖（橫軸 W 全觀察範圍、縱軸簡單斜率、標示臨界轉折點與佔比）。</li>
  <li><strong>③ 潛在變數調節與三向調節中介圖（R <code>modsem</code> / <code>mccimm</code>）：</strong>用 <code>plot_interaction()</code>、<code>plot_jn()</code> 及 <code>p_int + scale_linetype_manual(...)</code> 輸出 300 dpi <em>JAP / AMJ</em> 規格圖檔。</li>
</ul>`,
    miniCode: `library(interactions); library(ggplot2)
fit <- lm(Y ~ Xc * Moc, data = d)
interact_plot(fit, pred = Xc, modx = Moc, colors = c("#111","#111"), lty = c("dashed","solid")) + theme_classic()
johnson_neyman(fit, pred = Xc, modx = Moc)$plot + theme_classic()`,
    chapters: ["c10b", "c09", "c10"],
    labs: ["lab-mod", "lab-cind"],
    codes: ["code-plotting-apa"],
    papers: ["dawson2014", "carden2017", "aiken1991", "slupphaug2024"]
  },
  {
    id: "qa-results-tables-equations",
    title: "論文研究結果（Results）怎麼寫？相關係數表、CFA 比較表與研究架構公式大全",
    keywords: ["研究結果", "results", "相關係數表", "相關表", "如何呈現cfa", "cfa表", "替代模型", "架構公式", "研究架構公式", "數學公式", "推導公式", "三線表", "apa表格"],
    answer: `<strong>CH 14</strong> 已完整收錄可直接套用的出版級表格、中英段落與六大架構公式：
<ul>
  <li><strong>① Table 1 相關係數表：</strong>APA 三線無直線、小數點兩位、r/α/CR 不寫前導零、對角線括號放信度（SEM 用 <code>measureQ</code> Table 2 潛在相關＋CR/AVE；迴歸用 Table 3 觀察相關＋α）、註腳必交代 <em>N</em> 與虛擬變數 0/1 編碼。</li>
  <li><strong>② Table 2 CFA 替代模型比較表：</strong>由上而下呈現「假設完整模型 → 合併相關最高兩構念 → 合併同源/同時點構念 → 單因子模型」，報 χ², df, Satorra-Bentler Δχ²(Δdf), CFI, TLI, RMSEA [90% CI], SRMR。</li>
  <li><strong>③ 研究架構數學公式大全：</strong>完整收錄中介、二向調節與 Simple Slope SE、<strong>熊老師調節式中介推導（Model 7 第一階段、Model 14 第二階段、Model 58 雙階段二次函數）</strong>、三向交互、SEM 矩陣式（x = τ + Λξ + δ）與多層次 Level-1/Level-2/MSEM 方程式！</li>
</ul>`,
    chapters: ["c14", "c10b", "c07"],
    labs: ["lab-pick"],
    codes: ["code-plotting-apa", "code-cfa-mq"],
    papers: ["dorobantu2024", "cheung2024", "becker2016"]
  },
  {
    id: "qa-slr-writing",
    title: "如何做系統性文獻回顧（SPAR-4-SLR）與撰寫 APA 7th Results / AMJ Canvas？",
    keywords: ["文獻回顧", "slr", "spar-4-slr", "tccm", "results", "apa", "報告撰寫", "amj", "canvas", "論文寫作", "家具型錄"],
    answer: `<ul>
  <li><strong>系統性文獻回顧（第 05 章）：</strong>採 Paul et al. (2021) <strong>SPAR-4-SLR</strong> 三階段（Assembling 彙集 → Arranging 整理淨化 → Assessing 評估報告），並以 <strong>TCCM（Theory, Context, Characteristics, Methodology）</strong>統整領域缺口，避免寫成「家具型錄」。</li>
  <li><strong>實證論文對齊與 Results 撰寫（第 14 章）：</strong>先用 <strong>AMJ Management Research Canvas（Dorobantu et al., 2024）</strong>檢核九大模組一致性；Results 依序報告「敘述相關表 → 測量模型四步驟 → 結構適配 → 假設檢定（係數、SE、95% CI、ΔR²）→ 有無控制變數穩健性檢查」。第 14 章已提供中英兩套可直接複製修改的 APA 7th 模板！</li>
</ul>`,
    chapters: ["c05", "c14"],
    labs: ["lab-pick"],
    codes: [],
    papers: ["paul2021", "dorobantu2024"]
  },
  {
    id: "qa-install-r-mplus",
    title: "R 套件（measureQ / MEI / modsem / LOOP / momo）安裝報錯怎麼排除？",
    keywords: ["安裝", "rtools", "pak", "github", "gche935", "install", "報錯", "00lock", "rstudio"],
    answer: `依 2026/12 工作坊清單，安裝順序為：<strong>R → RStudio → Rtools → CRAN 套件 → Gordon GitHub 套件（<code>measureQ</code>, <code>MEI</code>, <code>momo</code>, <code>LOOP</code>, <code>mccimm</code>）</strong>。
<ul>
  <li>若 Windows 執行 <code>pak::pak("gche935/MEI")</code> 出現 <code>Could not find tools necessary to compile a package</code>，代表未裝 Rtools——請前往「<strong>安裝指南章</strong>」切換至「<strong>方法 B：免 Rtools 原始碼安裝腳本</strong>」直接複製執行即可成功！</li>
  <li>若出現 <code>00LOCK</code> 鎖定錯誤，至 <code>.libPaths()[1]</code> 刪除 <code>00LOCK-*</code> 資料夾即可。</li>
</ul>`,
    chapters: ["csetup", "cpre"],
    labs: [],
    codes: [],
    papers: ["rosseel2023"]
  },
  {
    id: "qa-theory-design",
    title: "研究問題、概念定義（Podsakoff 2016）、因果三條件、抽樣與實驗設計",
    keywords: ["研究問題", "概念定義", "構念氾濫", "家族相似", "因果", "內效度", "外效度", "隨機分派", "田野實驗", "分層抽樣", "集群抽樣", "系統抽樣", "樣本數"],
    answer: `<ul>
  <li><strong>好研究問題與概念定義（第 01 章）：</strong>好問題＝重要性＋缺口；依 Podsakoff et al. (2016) 明確區分必要充分條件 vs. 家族相似結構，防範構念氾濫傷害區辨效度；因果須同時滿足「共變＋時序＋排除替代解釋」。</li>
  <li><strong>效度與抽樣（第 02 章）：</strong>內效度靠<strong>隨機分派</strong>、外效度看跨情境推論性；<strong>分層抽樣</strong>＝層內同質、每層都抽；<strong>集群抽樣</strong>＝群內異質、抽整群；系統抽樣小心週期性偏誤。</li>
  <li><strong>樣本數經驗法則：</strong>迴歸 100–200+、SEM ≥ 200、多層次 Level-2 ≥ 30–50 群（MSEM 建議 ≥ 100 群且 ≥ 10 人/群）。</li>
</ul>`,
    chapters: ["c01", "c02"],
    labs: ["lab-pick"],
    codes: [],
    papers: ["podsakoff2016", "aguinis2014", "eden2017", "zickar2023", "wu2008"]
  }
];

/* ==========================================================================
   HYBRID QUERY ENGINE: Intent Matching + Full-Corpus Bilingual Search
   ========================================================================== */
window.OB_QA_ENGINE = {
  tokenize(text) {
    const clean = String(text || "").toLowerCase()
      .replace(/(請問|何謂|什麼是|甚麼是|我要怎麼|要怎麼|怎麼用|如何用|怎麼寫|怎麼做|如何做|可以|告訴我|幫我找|幫我查|的差別|有什麼|為什麼|為何|嗎|呢|？|\?|,|，|。|！|!)/g, " ");
    const eng = clean.match(/[a-z0-9_.\-]+/g) || [];
    const zhSeqs = clean.match(/[\u4e00-\u9fff]{2,}/g) || [];
    const zhTokens = [];
    zhSeqs.forEach(seq => {
      zhTokens.push(seq);
      for (let i = 0; i < seq.length - 1; i++) zhTokens.push(seq.slice(i, i + 2));
      if (seq.length >= 3) {
        for (let i = 0; i < seq.length - 2; i++) zhTokens.push(seq.slice(i, i + 3));
      }
    });
    return [...new Set([...eng.filter(t => t.length >= 2 || t === "r"), ...zhTokens])];
  },

  ask(rawQuery, corpus) {
    const q = String(rawQuery || "").trim();
    const qLow = q.toLowerCase();
    const tokens = this.tokenize(q);

    // 1. Score Curated Knowledge Base cards
    const kbScored = (window.OB_QA_KB || []).map(item => {
      let score = 0;
      item.keywords.forEach(kw => {
        const k = kw.toLowerCase();
        if (qLow.includes(k)) score += (k.length >= 4 ? 14 : 9);
      });
      const hay = (item.title + " " + item.keywords.join(" ") + " " + item.answer).toLowerCase();
      tokens.forEach(t => {
        if (t.length === 1 && t !== "r") return;
        if (item.title.toLowerCase().includes(t)) score += 4;
        else if (hay.includes(t)) score += 1.5;
      });
      // Boost specific software intents
      if ((qLow.includes("mplus") || qLow.includes("by") || qLow.includes("xwith")) && item.id === "qa-mplus-syntax") score += 6;
      if ((qLow.includes("r") || qLow.includes("lavaan") || qLow.includes("loop")) && (qLow.includes("跨層") || qLow.includes("多層") || qLow.includes("日記") || qLow.includes("esm")) && item.id === "qa-r-multilevel") score += 12;
      return { item, score };
    }).filter(x => x.score >= 4).sort((a, b) => b.score - a.score);

    // 2. Score Full Corpus (Chapters, Papers, Glossary, Code, Mplus Models)
    const chHits = (corpus.chapters || []).map(c => {
      const titleLow = (c.num + " " + c.title + " " + c.en).toLowerCase();
      const bodyLow = c.body.replace(/<[^>]+>/g, " ").toLowerCase();
      let sc = 0;
      if (qLow.length >= 2 && titleLow.includes(qLow)) sc += 15;
      tokens.forEach(t => {
        if (titleLow.includes(t)) sc += 5;
        if (bodyLow.includes(t)) sc += 1.5;
      });
      return { c, sc };
    }).filter(x => x.sc >= 3).sort((a, b) => b.sc - a.sc).slice(0, 4);

    const guides = window.OB_PAPER_GUIDES || {};
    const pHits = (corpus.papers || []).map(p => {
      const g = guides[p.id];
      const gTxt = g ? `${g.hook} ${g.pain} ${g.example} ${g.beyond}` : "";
      const hay = `${p.cite} ${p.title} ${p.topic} ${p.question} ${p.findings} ${p.takeaway} ${gTxt}`.toLowerCase();
      let sc = 0;
      tokens.forEach(t => { if (hay.includes(t)) sc += (p.cite.toLowerCase().includes(t) || p.topic.toLowerCase().includes(t)) ? 4 : 1.5; });
      return { p, sc };
    }).filter(x => x.sc >= 3).sort((a, b) => b.sc - a.sc).slice(0, 4);

    const gHits = (corpus.glossary || []).map(g => {
      const hay = `${g.en} ${g.abbr} ${g.zh} ${g.def}`.toLowerCase();
      let sc = 0;
      if (qLow.includes(g.en.toLowerCase()) || (g.abbr !== "—" && qLow.includes(g.abbr.toLowerCase()))) sc += 10;
      tokens.forEach(t => { if (hay.includes(t)) sc += (g.zh.toLowerCase().includes(t) || g.en.toLowerCase().includes(t)) ? 4 : 1.5; });
      return { g, sc };
    }).filter(x => x.sc >= 3.5).sort((a, b) => b.sc - a.sc).slice(0, 4);

    const cHits = (corpus.codes || []).map(ct => {
      const hay = `${ct.title} ${ct.category} ${ct.desc} ${ct.rCode || ""} ${ct.mplusCode || ""}`.toLowerCase();
      let sc = 0;
      tokens.forEach(t => { if (hay.includes(t)) sc += (ct.title.toLowerCase().includes(t) ? 4 : 1.5); });
      return { ct, sc };
    }).filter(x => x.sc >= 3).sort((a, b) => b.sc - a.sc).slice(0, 3);

    const topKb = kbScored.length ? kbScored[0].item : null;
    return {
      query: q,
      matchedKb: topKb,
      secondaryKb: kbScored.slice(1, 3).map(x => x.item),
      chapters: chHits.map(x => x.c),
      papers: pHits.map(x => x.p),
      glossary: gHits.map(x => x.g),
      codes: cHits.map(x => x.ct)
    };
  }
};
