/* ==========================================================================
   R 與 Mplus 雙線實戰語法庫 ＋ Mplus 深度語法解析專區（含熊老師 Models 1–11 逐行白話拆解）
   ========================================================================== */

window.OB_SYNTAX_CHEATSHEET = [
  { concept: "潛在變數測量（因素負荷）", r: "F1 =~ x1 + x2 + x3", mplus: "F1 BY x1 x2 x3;", note: "兩套軟體預設皆固定第一題負荷為 1" },
  { concept: "結構迴歸路徑（因果/預測）", r: "Y ~ b*M + c*X", mplus: "Y ON M (b) X (c);", note: "lavaan 用 * 命名；Mplus 用括號 (名稱)" },
  { concept: "共變數 / 殘差相關", r: "M1 ~~ M2; x1 ~~ x1", mplus: "M1 WITH M2; x1;", note: "平行中介務必加中介殘差共變" },
  { concept: "截距 / 潛在平均數", r: "x1 ~ 1; F1 ~ 1", mplus: "[x1]; [F1];", note: "Mplus 中括號 [] 代表平均數或截距" },
  { concept: "固定參數值 / 自由估計", r: "Lx =~ 1*x; x ~~ 0*x", mplus: "Lx BY x@1; x@0; F BY x1*;", note: "Mplus 用 @ 固定數值、用 * 強制自由估計" },
  { concept: "自訂參數（間接效果 / IMM）", r: "ind := a*b; imm := a3*b", mplus: "MODEL CONSTRAINT: NEW(ind); ind = a*b;", note: "搭配 Bootstrap 或 Monte Carlo CI 檢定" },
  { concept: "潛在交互作用項", r: "Y ~ X + Z + X:Z (modsem)", mplus: "XZ | X XWITH Z; Y ON X Z XZ;", note: "R 用 modsem (LMS/QML/SAM)；Mplus 須 TYPE=RANDOM" },
  { concept: "巢套標準誤校正（單層理論）", r: 'sem(m, d, cluster="grp", estimator="MLR")', mplus: "CLUSTER = grp; TYPE = COMPLEX;", note: "僅校正 SE，不拆解 L1/L2" },
  { concept: "兩層隨機斜率（跨層調節）", r: "lmer(Y ~ Xc + (1+Xc|G)) / lavaan level:1/2", mplus: "TYPE=TWOLEVEL RANDOM; %WITHIN% s | Y ON X; %BETWEEN% s ON Z;", note: "L1 預測變數先組平均中心化（GROUPMEAN）" }
];

window.OB_MPLUS_GUIDE = {
  rules: [
    "每個指令敘述必須以<strong>英文分號 <code>;</code></strong> 結尾——漏寫分號是 Mplus 第一名報錯原因。",
    "每行最多 <strong>90 個字元</strong>（含空白），超過會被截斷報錯，務必適時換行。",
    "<strong><code>!</code> 驚嘆號</strong>之後到該行結束皆為註解（不執行）；指令與變數名<strong>不分大小寫</strong>。",
    "輸入資料檔（<code>.dat</code> 或無標題 <code>.csv</code>）<strong>絕對不能有第一列欄位名稱（header）</strong>，只能有純數字；欄位順序必須與 <code>NAMES =</code> 一一對應。",
    "變數名稱建議用英文、<strong>8 個字元以內</strong>（避免輸出截斷或舊版報錯），不可使用中文或空白。",
    "在 <code>DEFINE:</code> 新創造的變數（如交互項 <code>Inter = JA*SL;</code> 或組平均 <code>SLm = CLUSTER_MEAN(SL);</code>），必須寫在 <code>USEVARIABLES</code> 清單的<strong>最後面</strong>！"
  ],
  symbols: [
    { sym: "BY", name: "Measured BY（測量指標）", syntax: "F1 BY x1-x4;", meaning: "定義潛在構念 F1 由觀察題項 x1 至 x4 反映（CFA 測量模型）。x1-x4 是連字號簡寫，依 NAMES 順序展開。", pitfall: "預設固定第一個指標負荷為 1；若想改固定潛在變異為 1，寫成 F1 BY x1* x2-x4; F1@1;。" },
    { sym: "ON", name: "Regressed ON（迴歸預測）", syntax: "Y ON M (b) X (c);", meaning: "依變數在左、預測變數在右，讀作「Y 被 M 與 X 預測」。", pitfall: "方向千萬別寫反！X ON Y 代表 Y 預測 X。" },
    { sym: "WITH", name: "Correlated WITH（共變/相關）", syntax: "M1 WITH M2;", meaning: "估計兩變數（或其殘差）之間的共變數。", pitfall: "在 MODEL 中手動提及某外生變數的變異數（如 SL (varSL);）後，會把 SL 帶入模型，記得補寫它與其他外生變數的 WITH，否則預設共變為 0 會導致模型失配！" },
    { sym: "[ ]", name: "Mean / Intercept（平均數與截距）", syntax: "[x3 x7];  [slope1] (a1);", meaning: "中括號表示觀察變數的截距、或潛在變數／隨機斜率的平均數。", pitfall: "多群組部分純量恆等時，在第二組區塊寫 [x3 x7]; 即代表放開這兩題截距跨組相等限制。" },
    { sym: "@ 與 *", name: "Fixed (@) 與 Free (*)", syntax: "JAc BY JA@1; JA@0.25;", meaning: "@ 將參數固定為指定數值（如 RCS 固定誤差變異）；* 解除預設固定讓參數自由估計。", pitfall: "不要把 @ 寫成 = ；等號只在 VARIABLE/ANALYSIS/MODEL CONSTRAINT 使用。" },
    { sym: "(label)", name: "Parameter Label（參數命名與等值限制）", syntax: "NSA ON JA (a1);", meaning: "為該路徑係數命名為 a1，供 MODEL CONSTRAINT 計算 a1*b1；若兩條路徑給相同名稱即強迫兩者相等。", pitfall: "名稱勿與資料變數名重複，建議用 a1, b1, c1, a_w, a_b 等清晰前綴。" },
    { sym: "|", name: "Random Slope / Growth / XWITH 豎線", syntax: "s1 | Y ON X;  i s | t1@0 t2@1;", meaning: "定義「隨機效應」或「潛在斜率／交互項」：多層次隨機斜率、潛在成長曲線（LGM）與潛在交互（XWITH）皆用 |。", pitfall: "使用隨機斜率時，ANALYSIS 必須寫 TYPE = TWOLEVEL RANDOM;；使用 XWITH 必須寫 TYPE = RANDOM; ALGORITHM = INTEGRATION;。" },
    { sym: "XWITH", name: "Latent Interaction（潛在變數相乘）", syntax: "JASL | JA XWITH SL;", meaning: "以 LMS（Latent Moderated Structural Equations）數值積分估計兩潛在構念之交互作用項。", pitfall: "LMS 不輸出傳統 CFI/RMSEA/SRMR，必須依 Cheung et al. (2021) 先跑無交互作用 H0 模型確認適配，再比較 Loglikelihood！" },
    { sym: "%WITHIN% / %BETWEEN%", name: "Two-Level Blocks（組內與組間區塊）", syntax: "%WITHIN% Y ON X;\n%BETWEEN% Y ON Z;", meaning: "多層次模型必備分層標籤：%WITHIN% 寫個體層（L1）關係，%BETWEEN% 寫群組層（L2）關係。", pitfall: "宣告 WITHIN = X; 代表 X 只存在組內（無組間變異）；若想讓 Mplus 自動拆解 X 的組內與組間（MSEM），不要把 X 寫進 WITHIN 或 BETWEEN！" }
  ],
  hsiungModels: [
    {
      num: "Model 1", name: "單層次基本描述統計（Basic Statistics）", level: "單層次",
      diff: "檢查資料是否正確讀入、樣本數、平均數、變異數、相關與遺漏模式（建模前第一步）。",
      code: `TITLE: Individual-level basic statistics;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  missing = all (-99);
  usevariables = x1-x3;
ANALYSIS: type = basic;`,
      notes: "看到 TYPE = BASIC 即不做模型估計，只印出樣本敘述統計與相關矩陣，用來核對 .dat 欄位順序是否完全沒錯位。"
    },
    {
      num: "Model 2", name: "一階驗證性因素分析（First-Order CFA）", level: "單層次",
      diff: "使用 BY 建立測量模型，搭配 STDYX 與 MOD 檢查因素負荷、CR/AVE 與修正指標。",
      code: `TITLE: The first-order CFA;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  missing = all (-99);
  usevariables = x1-x3 y1-y3;
ANALYSIS: type = general; estimator = ML;
MODEL:
  F1 BY x1 x2 x3;
  F2 BY y1 y2 y3;
OUTPUT: sampstat STDYX MOD;`,
      notes: "Mplus 預設自動讓所有外生潛在因素（F1 與 F2）彼此共變（F1 WITH F2），且預設固定第一題 x1、y1 的負荷為 1。"
    },
    {
      num: "Model 3", name: "單層次路徑分析（Single-Level Path Analysis + 中介）", level: "單層次",
      diff: "以觀察變數（加總分數）用 ON 估計結構路徑；若加 (a)(b) 與 BOOTSTRAP = 5000 即為中介模型。",
      code: `TITLE: Single-level path analysis with mediation;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X M Y Z;
  missing = all (-99);
  usevariables = x1 x2 M y1 y2;
ANALYSIS: type = general; estimator = ML; bootstrap = 5000;
MODEL:
  M  ON x1 (a) x2;
  y1 ON M (b) x1;
  y2 ON y1 (c);
MODEL CONSTRAINT:
  NEW(path1); path1 = a*b*c;
OUTPUT: sampstat cinterval(bcbootstrap);`,
      notes: "這裡示範序列中介（x1 → M → y1 → y2），以 NEW(path1); path1 = a*b*c; 搭配 CINTERVAL(BCBOOTSTRAP) 取得 95% 偏誤校正拔靴信賴區間。"
    },
    {
      num: "Model 4", name: "單層次完整結構方程模型（Full SEM）", level: "單層次",
      diff: "同時在 MODEL 寫 BY（測量模型）與 ON（結構模型），將測量誤差納入結構估計。",
      code: `TITLE: Single-level full SEM;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  missing = all (-99);
  usevariables = x1-x3 y1-y3;
ANALYSIS: type = general; estimator = ML;
MODEL:
  K BY x1 x2 x3;
  E BY y1 y2 y3;
  E ON K;
OUTPUT: sampstat standardized;`,
      notes: "Full SEM = Model 2 (CFA) + Model 3 (Path)。因為 E ON K 估計的是潛在構念間的關係，不受測量誤差衰減影響。"
    },
    {
      num: "Model 5", name: "兩層次基本統計（Two-Level Basic + ICC）", level: "多層次",
      diff: "加入 CLUSTER = group; 與 TYPE = TWOLEVEL BASIC;，直接印出組數、平均組大小與各變數的 ICC(1)。",
      code: `TITLE: Two-level basic statistics;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  missing = all (-99);
  usevariables = X Y;
  cluster = group;
ANALYSIS: type = twolevel basic;`,
      notes: "進入多層次分析的第一個診斷指令：確認 Cluster 數目、平均每組人數及各變數的 Estimated Intraclass Correlations。"
    },
    {
      num: "Model 6", name: "空模型（Null Model Analysis）", level: "多層次",
      diff: "不放任何預測變數，單純拆解依變數 Y 的組內變異 σ² 與組間變異 τ₀₀，驗證 ICC(1) 與組間變異顯著性。",
      code: `TITLE: Null Model Analysis;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  usevariables = Y;
  cluster = group;
ANALYSIS: type = twolevel;
OUTPUT: sampstat;`,
      notes: "輸出中 %WITHIN% 的 Y Variances 即 σ²，%BETWEEN% 的 Y Variances 即 τ₀₀；ICC(1) = τ₀₀ / (τ₀₀ + σ²)。"
    },
    {
      num: "Model 7", name: "多層次共變數分析（ANCOVA：隨機截距、固定斜率）", level: "多層次",
      diff: "放入 L1 預測變數 X（總平均中心化），截距隨組變、但斜率在各組固定相同（平行線）。",
      code: `TITLE: ANCOVA Model (Random Intercept, Fixed Slope);
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  usevariables = X Y;
  cluster = group;
  within = X;
DEFINE:   center X (grandmean);
ANALYSIS: type = twolevel;
MODEL:
  %within%
    Y ON X;
OUTPUT: sampstat stdyx;`,
      notes: "注意沒有寫 TYPE = TWOLEVEL RANDOM，也沒有用 | 符號，表示斜率固定不變（即熊老師第四次小考 Q3 的平行線圖）。"
    },
    {
      num: "Model 8", name: "隨機係數模型（Random Coefficients：檢驗隨機斜率變異）", level: "多層次",
      diff: "改用 TYPE = TWOLEVEL RANDOM 與 slope | Y ON X;，並將 X 改為組平均中心化（groupmean），檢驗斜率是否跨組顯著不同。",
      code: `TITLE: Random Coefficients Model;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  usevariables = X Y;
  cluster = group;
  within = X;
DEFINE:   center X (groupmean);
ANALYSIS: type = twolevel random;
MODEL:
  %within%
    slope | Y ON X;
  %between%
    Y;
    slope;
    slope WITH Y;
OUTPUT: sampstat;`,
      notes: "檢驗 %BETWEEN% 中 slope 的變異數（τ₁₁）是否顯著：唯有斜率跨組顯著變異，後續探討高層變數 Z 的「跨層調節」才有意義！"
    },
    {
      num: "Model 9", name: "平均數為結果模型（Means-as-Outcomes：2→1 主效果）", level: "多層次",
      diff: "宣告 BETWEEN = Z;，在 %BETWEEN% 用組層變數 Z 預測各組的截距（組平均 Y）。",
      code: `TITLE: Means-as-Outcomes Model;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  usevariables = Z Y;
  cluster = group;
  between = Z;
DEFINE:   center Z (grandmean);
ANALYSIS: type = twolevel;
MODEL:
  %between%
    Y ON Z;
OUTPUT: sampstat;`,
      notes: "因為 Z 是組層變數，必須宣告在 BETWEEN = Z; 並採總平均中心化（grandmean）；此路徑只寫在 %BETWEEN%。"
    },
    {
      num: "Model 10", name: "截距為結果模型（Intercepts-as-Outcomes）", level: "多層次",
      diff: "同時放入 L1 的 X（%WITHIN%）與 L2 的 Z（%BETWEEN%）預測 Y，但不含跨層交互作用（斜率仍固定）。",
      code: `TITLE: Intercepts-as-Outcomes Model;
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  usevariables = X Z Y;
  cluster = group;
  within = X;
  between = Z;
DEFINE:   center X (grandmean); center Z (grandmean);
ANALYSIS: type = twolevel;
MODEL:
  %within%   Y ON X;
  %between%  Y ON Z;
OUTPUT: sampstat;`,
      notes: "在控制 L1 的 X 後，檢驗組層 Z 對各組調整後截距的主效果。"
    },
    {
      num: "Model 11", name: "截距與斜率為結果模型（Intercepts-and-Slopes-as-Outcomes：跨層調節！）", level: "多層次",
      diff: "最完整多層次調節模型：X 組平均中心化、Z 總平均中心化，用高層 Z 同時預測截距 Y 與隨機斜率 slope1！",
      code: `TITLE: Intercepts-and-Slopes-as-Outcomes (Cross-Level Moderation);
DATA:  File is OBD1.dat;
VARIABLE:
  names = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
  usevariables = X Z Y;
  cluster = group;
  within = X;
  between = Z;
DEFINE:   center X (groupmean); center Z (grandmean);
ANALYSIS: type = twolevel random; estimator = ML;
MODEL:
  %within%
    slope1 | Y ON X;
  %between%
    Y ON Z;
    slope1 ON Z;          ! ★ 跨層交互作用（γ11）！
    Y WITH slope1;
OUTPUT: sampstat;`,
      notes: "核心判讀點就是 %BETWEEN% 裡面的 slope1 ON Z（γ₁₁）：若顯著，代表高層變數 Z 顯著調節了低層 X → Y 的關係！"
    }
  ],
  errors: [
    { err: "ERROR in DATA command / 樣本數比預期多 1 筆", cause: ".dat / .csv 檔案忘記刪除第一列變數名稱標題，或檔名路徑含中文。", fix: "從 R 匯出時設 col.names = FALSE；.dat 與 .inp 放在同一個純英文資料夾。" },
    { err: "Syntax error / Unexpected end of input", cause: "某一行指令漏寫分號 ;，或單行字數超過 90 字元被切斷。", fix: "由上往下逐條檢查每個敘述結尾的分號，將過長變數清單分行。" },
    { err: "Variable in USEVARIABLES is unknown / DEFINE order error", cause: "在 DEFINE 創造的新變數（如 Inter = X*W）沒放到 USEVARIABLES 的最尾端。", fix: "永遠把 DEFINE 產生的變數寫在 USEVARIABLES 清單最後面。" },
    { err: "THE RESIDUAL COVARIANCE MATRIX (THETA) / PSI IS NOT POSITIVE DEFINITE", cause: "出現 Heywood case（負殘差變異數）、兩變數完全共線、或模型識別不足。", fix: "檢查輸出中殘差變異數為負或相關 > 1 的項目；檢查是否過度參數化或樣本太小。" },
    { err: "RMSEA 異常變差（原本應該是飽和迴歸卻 df > 0）", cause: "在 MODEL 中為了抓變異數寫了 W (vW);，導致 Mplus 把 W 與其他外生變數共變預設為 0。", fix: "補上外生變數間的共變：X WITH W XW; W WITH XW; 即可恢復飽和迴歸。" },
    { err: "BOOTSTRAP cannot be used with TYPE = TWOLEVEL / MLR", cause: "Mplus 規定多層次與 MLR 皆不支援傳統重抽 Bootstrap。", fix: "多層次改用 OUTPUT: TECH3; 搭配 R 的 mccimm / momo 做 Monte Carlo CI；單層做 Bootstrap 時將 ESTIMATOR 改回 ML。" },
    { err: "Model exceeded the Demo version limit", cause: "使用了免費試用版（限 6 個 Y、2 個 X）。", fix: "需使用正式授權版 Mplus，或直接改用免費開源的 R lavaan / modsem / LOOP！" }
  ]
};

window.OB_CODE_TEMPLATES = [
  {
    id: "code-cfa-mq",
    title: "CFA 測量模型、信效度四步驟與 measureQ（對應熊 Model 2 & Gordon Day 4）",
    category: "測量模型與 CFA",
    lang: "dual",
    chapter: "c07",
    desc: "檢驗一階／二階 CFA 適配度、CR / ω_H、AVE、標準化負荷與區辨效度（含 Cheung et al., 2024 90% CI 三級判準）。",
    rCode: `library(lavaan); library(measureQ)

# 1. 定義測量模型（含一階、觀察控制變數單一指標、與二階因素範例）
model_cfa <- '
  WFC     =~ x1 + x2 + x3
  Burnout =~ m1 + m2 + m3
  Vigor   =~ y1 + y2 + y3
  Dedi    =~ y4 + y5 + y6
  Absorp  =~ y7 + y8 + y9
  Engage  =~ Vigor + Dedi + Absorp     # 二階因素：measureQ 會自動計算 ω_H
  Salary  =~ 1*SAL; SAL ~~ 0*SAL       # 觀察變數轉單一指標潛在變數
'

# 2. 一鍵執行四步驟檢核並自動輸出 Excel（Table 1 負荷, Table 2 潛在相關, Table 3 觀察相關）
set.seed(2026)
measureQ(model_cfa, Data, b.no = 2000)
# 若資料具巢狀結構，加參數：measureQ(model_cfa, Data, cluster = "leader", b.no = 2000)`,
    mplusCode: `TITLE:    Model 2 - First-order CFA (Hsiung Demo);
DATA:     FILE = OBD1.dat;
VARIABLE: NAMES = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
          MISSING = ALL (-99);
          USEVARIABLES = x1-x3 y1-y3;
ANALYSIS: TYPE = GENERAL;
          ESTIMATOR = MLR;
MODEL:    F1 BY x1 x2 x3;
          F2 BY y1 y2 y3;
OUTPUT:   SAMPSTAT STDYX MODINDICES(10);`,
    mplusExplain: [
      { line: "NAMES = ...; MISSING = ALL (-99);", explain: "依 .dat 欄位順序宣告所有變數名，並告訴 Mplus 數值 -99 代表遺漏值（預設自動以 FIML 處理）。" },
      { line: "USEVARIABLES = x1-x3 y1-y3;", explain: "只挑選本次 CFA 需要的 6 個觀察題項，避免把沒用到的變數混入估計。" },
      { line: "ESTIMATOR = MLR;", explain: "採用穩健最大概似法（抗輕度非常態），產生 Yuan-Bentler 校正卡方與穩健標準誤。" },
      { line: "F1 BY x1 x2 x3; F2 BY y1 y2 y3;", explain: "BY 宣告潛在構念與指標；Mplus 預設固定 x1、y1 負荷為 1，且自動估計 F1 WITH F2 的潛在相關。" },
      { line: "OUTPUT: SAMPSTAT STDYX MODINDICES(10);", explain: "SAMPSTAT 印出樣本統計；STDYX 印出完全標準化負荷（用於算 CR/AVE）；MODINDICES(10) 只列出 MI ≥ 10 的修正建議。" }
    ]
  },
  {
    id: "code-med-boot",
    title: "單層路徑與潛在變數中介效果（Bootstrap 5,000 次 vs. MCCIMM）",
    category: "中介效果",
    lang: "dual",
    chapter: "c08",
    desc: "含平行中介殘差共變、路徑差異檢定（diff）、直接效果保留 c'，並提供 lavaan BC Bootstrap、mccimm Monte Carlo 與 Mplus 範本。",
    rCode: `library(lavaan); library(mccimm)

model_med <- '
  M1 ~ a1*X + age + tenure
  M2 ~ a2*X + age + tenure
  Y  ~ b1*M1 + b2*M2 + c*X + age + tenure   # 務必估計直接效果 c
  M1 ~~ M2                                   # 平行中介殘差相關
  ind1 := a1*b1
  ind2 := a2*b2
  diff := ind1 - ind2                        # 檢驗兩條間接路徑是否顯著不同
  tot  := c + a1*b1 + a2*b2
'

# 做法 A：Bias-Corrected Bootstrap 5,000 次（使用 ML + 平行運算）
set.seed(2026)
fit_boot <- sem(model_med, data = d, estimator = "ML", se = "bootstrap",
                bootstrap = 5000, parallel = "snow",
                ncpus = max(1L, parallel::detectCores() - 1L))
parameterEstimates(fit_boot, boot.ci.type = "bca.simple", standardized = TRUE)

# 做法 B：MLR + Monte Carlo CI（500 萬次模擬，極快且支援複雜模型）
fit_mlr <- sem(model_med, data = d, estimator = "MLR", missing = "fiml")
mccimm_lavaan(fit_mlr, a1 = "a1", a2 = "b1")`,
    mplusCode: `TITLE:    Single-level Mediation with BC Bootstrap (Hsiung Demo);
DATA:     FILE = OBwsD2.dat;
VARIABLE: NAMES = sex age orgten JA SV NSA NSC JP;
          USEVARIABLES = sex age orgten JA SV NSA NSC JP;
          MISSING = ALL (-999);
ANALYSIS: TYPE = GENERAL;
          ESTIMATOR = ML;
          BOOTSTRAP = 5000;
MODEL:    NSA ON JA (a1) sex age orgten;
          NSC ON SV (a2) sex age orgten;
          JP  ON NSA (b1) NSC (b2) JA (c1) SV (c2) sex age orgten;
          NSA WITH NSC;
MODEL CONSTRAINT:
          NEW(path1 path2 diff);
          path1 = a1*b1;
          path2 = a2*b2;
          diff  = path1 - path2;
OUTPUT:   SAMPSTAT STDYX CINTERVAL(BCBOOTSTRAP);`,
    mplusExplain: [
      { line: "ESTIMATOR = ML; BOOTSTRAP = 5000;", explain: "執行拔靴重抽 5,000 次時估計法必須設為 ML（不可設 MLR）。" },
      { line: "NSA ON JA (a1) ...; JP ON NSA (b1) ... JA (c1);", explain: "括號 (a1)(b1) 替係數命名以便計算乘積；務必保留直接路徑 JA (c1) 以免間接效果灌水。" },
      { line: "NSA WITH NSC;", explain: "平行中介變數之間應允許殘差共變，反映未觀測共同成因。" },
      { line: "MODEL CONSTRAINT: NEW(path1 path2 diff); diff = path1 - path2;", explain: "定義兩條間接效果與其差異檢定；結果出現在 .out 的 New/Additional Parameters。" },
      { line: "OUTPUT: CINTERVAL(BCBOOTSTRAP);", explain: "輸出偏誤校正拔靴信賴區間（95% CI 看 Lower 2.5% 與 Upper 2.5% 兩欄是否含 0）。" }
    ]
  },
  {
    id: "code-mod-lms-qml-sam",
    title: "潛在調節結構方程：modsem（LMS / QML / SAM / RCS）與 Mplus XWITH（含 2026/12 最新）",
    category: "調節與潛在交互",
    lang: "dual",
    chapter: "c09",
    desc: "完整示範 Cheung et al. (2021) 四步驟、2026/12 Workshop 2 新增之 QML 與 lavaan SAM 估計法、Simple Slopes 與 Johnson-Neyman 繪圖。",
    rCode: `library(lavaan); library(modsem)

# Step 2：先跑無交互作用之線性 SEM（取得整體適配指標 CFI/RMSEA/SRMR）
m_h0 <- '
  X =~ x1 + x2 + x3; Z =~ z1 + z2 + z3; Y =~ y1 + y2 + y3
  Y ~ X + Z
'
fit_h0 <- sem(m_h0, data = oneInt, estimator = "MLR")
fitMeasures(fit_h0, c("chisq", "df", "cfi", "tli", "rmsea", "srmr"))

# Step 3：加入潛在交互作用 X:Z（三種當代前沿估計法任選）
m_h1 <- '
  X =~ x1 + x2 + x3; Z =~ z1 + z2 + z3; Y =~ y1 + y2 + y3
  Y ~ X + Z + X:Z
'
est_lms <- modsem(m_h1, data = oneInt, method = "lms")  # 標準 LMS（Cheung et al., 2021）
est_qml <- modsem(m_h1, data = oneInt, method = "qml")  # 2026/12 新增：QML 快速穩健
est_sam <- modsem(m_h1, data = oneInt, method = "sam")  # 2026/12 新增：lavaan SAM 兩階段
est_rcs <- modsem(m_h1, data = oneInt, method = "lms", rcs = TRUE) # RCS-LMS（複雜模型用）
summary(est_lms)

# Step 4：Simple Slopes 與 Johnson-Neyman 圖
simple_slopes(x = "X", z = "Z", y = "Y", model = est_lms, vals_z = c(-1, 0, 1))
plot_interaction(x = "X", z = "Z", y = "Y", model = est_lms, vals_z = c(-1, 1))
plot_jn(x = "X", z = "Z", y = "Y", model = est_lms)`,
    mplusCode: `TITLE:    Latent Moderated Structural Equations (LMS & RCSLMS);
DATA:     FILE = ob_data.dat;
VARIABLE: NAMES = JA1-JA3 SL1-SL7 NSA1-NSA4 JP1-JP4;
          USEVARIABLES = JA1-JA3 SL1-SL7 NSA1-NSA4 JP1-JP4;
ANALYSIS: TYPE = RANDOM;
          ALGORITHM = INTEGRATION;
          ESTIMATOR = MLR;
          PROCESSORS = 8;
MODEL:    JA  BY JA1-JA3;
          SL  BY SL1-SL7;
          NSA BY NSA1-NSA4;
          JP  BY JP1-JP4;
          JASL | JA XWITH SL;        ! ★ 潛在交互作用項
          NSA ON JA SL JASL;
          JP  ON NSA JA;
OUTPUT:   STDYX TECH1 TECH8;

! 若為 RCSLMS（信度校正單一指標），把測量模型改寫為：
! JAc BY JA@1; JA@(var*(1-CR));
! SLc BY SL@1; SL@(var*(1-CR));
! JAcSLc | JAc XWITH SLc;`,
    mplusExplain: [
      { line: "TYPE = RANDOM; ALGORITHM = INTEGRATION; PROCESSORS = 8;", explain: "LMS 須透過數值積分估計潛在交互作用，必須同時宣告這兩行；PROCESSORS 開多核心大幅加速運算。" },
      { line: "JASL | JA XWITH SL;", explain: "定義潛在交互作用項 JASL（JA 乘上 SL），不須先計算觀察乘積，徹底消除測量誤差衰減。" },
      { line: "NSA ON JA SL JASL;", explain: "同時放入主效果 JA、SL 與潛在交互項 JASL 預測中介變數 NSA。" },
      { line: "JAc BY JA@1; JA@(var*(1-CR));", explain: "RCSLMS 精簡法：用平均分數 JA 當單一指標，把測量誤差變異精確固定為「樣本變異 × (1 − 組合信度 CR)」。" }
    ]
  },
  {
    id: "code-modmed-m7-3way",
    title: "調節式中介（Model 7 / 14）與三向交互 RCS-LMS（mccimm / momo / Mplus）",
    category: "調節式中介與三向交互",
    lang: "dual",
    chapter: "c10",
    desc: "計算條件間接效果、IMM = a3*b（Model 7）或 a*b3（Model 14）、高低差檢定，以及 Gordon Example C2 三向調節中介寫法。",
    rCode: `library(modsem); library(mccimm); library(ggplot2)
# 1. 潛在三向調節式中介（Gordon Example C2：採 RCS + Double-Centering / QML）
Data$age10 <- Data$age / 10   # 年齡縮放避免共變矩陣尺度差異過大
est_3way <- modsem(Model_C2_4, data = Data, rcs = TRUE, method = "dblcent",
                   rcs.res.cov.xz = TRUE, rcs.mc.reps = 2e7,
                   missing = "fiml", estimator = "mlr")
summary(est_3way, fit = TRUE, standardized = TRUE, rsq = TRUE)

# 2. 計算三向條件間接效果（500 萬次 Monte Carlo CI，自動產生 p_int 圖物件）
mc_obj <- mccimm_modsem(est_3way, a1 = "a1", a2 = "a2a",
                        w1 = "w1", z1 = "z1", zw1 = "zw",
                        Z = "Lpvtsgm", W = "Lstab_s")

# 3. 客製化期刊級三向交互圖並存檔
p_int + labs(title = "Three-Way Moderated Mediation", x = "X", y = "Indirect Effect") +
  theme_classic()
ggsave("ThreeWay_ModMed.png", width = 22.86, height = 16.51, units = "cm")`,
    mplusCode: `TITLE:    Single-level Moderated Mediation (PROCESS Model 7);
DATA:     FILE = OBwsD2.dat;
VARIABLE: NAMES = sex age orgten JA SL NSA JP;
          USEVARIABLES = sex age orgten JA SL NSA JP Inter;
DEFINE:   CENTER JA SL (GRANDMEAN);
          Inter = JA*SL;
ANALYSIS: TYPE = GENERAL; ESTIMATOR = ML; BOOTSTRAP = 5000;
MODEL:    NSA ON JA (a1) SL (a2) Inter (a3) sex age orgten;
          JP  ON NSA (b) JA (c) sex age orgten;
          SL (varSL);
          JA WITH SL Inter; SL WITH Inter;
MODEL CONSTRAINT:
          NEW(stdSL slope_H slope_L CIND_H CIND_L diff IMM);
          stdSL   = SQRT(varSL);
          slope_H = a1 + a3*stdSL;
          slope_L = a1 - a3*stdSL;
          CIND_H  = (a1 + a3*stdSL)*b;
          CIND_L  = (a1 - a3*stdSL)*b;
          diff    = CIND_H - CIND_L;
          IMM     = a3*b;            ! ★ Model 14 改為 IMM = a*b3
OUTPUT:   SAMPSTAT CINTERVAL(BCBOOTSTRAP);`,
    mplusExplain: [
      { line: "DEFINE: CENTER JA SL (GRANDMEAN); Inter = JA*SL;", explain: "先將自變數 JA 與調節變數 SL 做總平均中心化，再相乘產生交互項 Inter（並置於 USEVARIABLES 最後）。" },
      { line: "SL (varSL);  JA WITH SL Inter; SL WITH Inter;", explain: "抓出 SL 的變異數以便算 ±1 SD；切記補上 WITH，否則外生變數預設無共變會導致 RMSEA 爆炸失配！" },
      { line: "CIND_H = (a1 + a3*stdSL)*b;  IMM = a3*b;", explain: "直接同步輸出高/低 SL 條件間接效果、兩者差異 diff 與核心判準 IMM（Index of Moderated Mediation）的 95% BC Bootstrap CI。" }
    ]
  },
  {
    id: "code-mei-suite",
    title: "測量恆等性全套件 MEI：跨群組、縱貫、配對、多層次與跨組路徑比較（2026 ORM）",
    category: "測量恆等性",
    lang: "dual",
    chapter: "c11",
    desc: "Cheung, Hu, & Zubielevitch (2026) MEI 套件全系列函式（自動直接比較法 + PFDR 校正 + 修正基準模型 CFI）與 Mplus 多群組捷徑。",
    rCode: `library(MEI)
Model.B1 <- '
  WorkLifeConflict =~ R45a + R45b + R45c + R45d + R45e
  Engagement       =~ R90a + R90b + R90c
  Wellbeing        =~ R87a + R87b + R87c + R87d + R87e
'
# === 1. 跨群組（Cross-Group）===
Full_MEI(Model.B1, Example.B1, "Region")
CompareLoadings(Model.B1, Example.B1, Groups = "Region", Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")
CompareMeans(PMI.Model.R, Example.B1, Groups = "Region", Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")

# 跨組比較結構路徑與間接效果：
model_dp <- '
  Wellbeing ~ Xb1*Engagement + Xc1*WorkLifeConflict
  Engagement ~ Xa1*WorkLifeConflict
  IndirectP := Xa1*Xb1
'
CompareParameters(PMI.Model.R, model_dp, Example.B1, Groups = "Region")

# === 2. 縱貫（Longitudinal，欄位須有 _T1, _T2, _T3）===
LGCompareLoadings(Model.B2, Example.B2, no.waves = 3, Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")
LGCompareMeans(PMI.Model.R, Example.B2, no.waves = 3, Type1 = 0.05, Type1Adj = "PFDR", BMSC = "SRMR")

# === 3. 一致性 / 配對（Congruence / Dyadic）===
PAIRCompareLoadings(Model.B3, Example.B3, Type1 = 0.01, Type1Adj = "PFDR", BMSC = "SRMR")
PAIRCompareMeans(PMI.Model.R, Example.B3, Type1 = 0.01, Type1Adj = "PFDR", BMSC = "SRMR")`,
    mplusCode: `TITLE:    Multiple-Group Measurement Invariance (Mplus 7.1+ Shortcut);
DATA:     FILE = hs_group.dat;
VARIABLE: NAMES = sch x1-x9;
          USEVARIABLES = x1-x9;
          GROUPING = sch (1 = Pasteur 2 = GrantWhite);
ANALYSIS: ESTIMATOR = MLR;
          MODEL = CONFIGURAL METRIC SCALAR;
MODEL:    visual  BY x1-x3;
          textual BY x4-x6;
          speed   BY x7-x9;

! 建立部分純量恆等（移除 MODEL= 捷徑，在特定組別放開非恆等截距）：
! MODEL GrantWhite:
!   [x3 x7];`,
    mplusExplain: [
      { line: "GROUPING = sch (1 = Pasteur 2 = GrantWhite);", explain: "指定分組變數 sch 並替各編碼命名，後續可用 MODEL 組名: 撰寫組別專屬設定。" },
      { line: "MODEL = CONFIGURAL METRIC SCALAR;", explain: "Mplus 7.1 以上內建捷徑：一次自動跑完形態、度量、純量三個模型並印出卡方差異檢定（ΔCFI 須自己相減）。" },
      { line: "MODEL GrantWhite: [x3 x7];", explain: "移除捷徑後 Mplus 預設為完全純量恆等；在第二組區塊點名 [x3 x7]; 即放開這兩題截距建立部分純量恆等模型。" }
    ]
  },
  {
    id: "code-loop-longitudinal",
    title: "縱貫面板分析全流程：流失偏誤、LGCM、CLPM (lag 1/2)、RI-CLPM 與 LGCMSR（LOOP 套件）",
    category: "縱貫面板模型",
    lang: "r",
    chapter: "c12",
    desc: "Gordon Cheung 2026 LOOP 套件完整工作流，涵蓋關鍵變數流失偏誤檢定、線性/非線性成長曲線與各類交叉落後面板模型。",
    rCode: `library(MEI); library(LOOP)
Data <- read.csv("Example D1.csv")

# 1. 受訪者流失偏誤檢定（注意：放「模型關鍵變數」，不要放性別年齡！）
attrition.bias.test(data.source = Data, variables = c("mTrust", "mLonely", "mLS"), no.waves = 6)

# 2. 潛在成長曲線模型（LGCM：linear / quadratic / unspecified）
LGCM(data.source = Data, no.waves = 6, slope = "linear",      Type1 = 0.05, Type1Adj = "BON", X = "mTrust", Y = "mLonely", Z = "mLS")
LGCM(data.source = Data, no.waves = 6, slope = "unspecified", Type1 = 0.05, Type1Adj = "BON", X = "mTrust", Y = "mLonely", Z = "mLS")

# 含部分純量恆等測量模型之 LGCM（採 RCS 節省樣本需求）：
LGCM(measurement.model = PSI.Model.R, rcs = TRUE, data.source = Data, no.waves = 4,
     slope = "linear", Type1 = 0.05, Type1Adj = "BON", X = "Lonely", Y = "LS")

# 3. 交叉落後面板模型（比較 lag = 1 與 lag = 2）
CLPM(data.source = Data, no.waves = 6, lag = 1, Type1 = 0.05, Type1Adj = "BON", X = "mTrust", Y = "mLonely")
CLPM(data.source = Data, no.waves = 6, lag = 2, Type1 = 0.05, Type1Adj = "BON", X = "mTrust", Y = "mLonely")

# 4. 隨機截距交叉落後模型（RI-CLPM）與帶結構殘差之成長模型（LGCMSR）
RICLPM(data.source = Data, no.waves = 4, lag = 1, Type1 = 0.05, Type1Adj = "BON", X = "mLonely", Y = "mLS")
LGCMSR(data.source = Data, no.waves = 6, lag = 1, slope = "linear", X = "mTrust", Y = "mLonely", Z = "mLS")`
  },
  {
    id: "code-multilevel-agg",
    title: "多層次聚合指標（ICC1, ICC2, rwg(j)）與 Mplus 跨層調節（Model 11）",
    category: "多層次與 MSEM",
    lang: "dual",
    chapter: "c13",
    desc: "結合熊老師作業 4（R multilevel 套件）與 Mplus Model 11（Intercepts-and-Slopes-as-Outcomes 跨層調節）。",
    rCode: `library(multilevel)
OBD1r <- read.csv("OBD1r.csv")

# 1. 單因子 ANOVA 計算 ICC(1) 與 ICC(2)
DJicc <- aov(indZ ~ as.factor(Group), data = OBD1r)
ICC1(DJicc)     # 組間變異比例（熊 > .12 / Gordon >= .10）
ICC2(DJicc)     # 組平均信度（> .70）

# 2. 多題組內一致性 rwg(j)（5點量表 ranvar = 2；7點量表 ranvar = 4）
DJrwgj <- rwg.j(OBD1r[, c("z1", "z2", "z3")], OBD1r$Group, ranvar = 2)
summary(DJrwgj) # 檢視平均數與中位數是否 > .70`,
    mplusCode: `TITLE:    Model 11 - Intercepts-and-Slopes-as-Outcomes (Cross-Level Moderation);
DATA:     FILE = OBD1.dat;
VARIABLE: NAMES = id group x1-x3 z1-z3 y1-y3 X indZ Y Z;
          USEVARIABLES = X Z Y;
          CLUSTER = group;
          WITHIN = X;
          BETWEEN = Z;
DEFINE:   CENTER X (GROUPMEAN);
          CENTER Z (GRANDMEAN);
ANALYSIS: TYPE = TWOLEVEL RANDOM;
          ESTIMATOR = MLR;
MODEL:
  %WITHIN%
    slope1 | Y ON X;
  %BETWEEN%
    Y ON Z;
    slope1 ON Z;          ! ★ 跨層交互作用（Z 調節 X→Y）
    Y WITH slope1;
OUTPUT:   SAMPSTAT;`,
    mplusExplain: [
      { line: "CLUSTER = group; WITHIN = X; BETWEEN = Z;", explain: "宣告群組識別碼為 group；X 純屬個體層變數、Z 純屬組層變數；Y 不宣告代表兩層皆有變異。" },
      { line: "CENTER X (GROUPMEAN); CENTER Z (GRANDMEAN);", explain: "依 Enders & Tofighi (2007)：欲估跨層調節，L1 預測變數 X 必用組平均中心化，L2 調節變數 Z 用總平均中心化。" },
      { line: "TYPE = TWOLEVEL RANDOM;", explain: "只要 %WITHIN% 有定義隨機斜率（| 符號），ANALYSIS 必須加上 RANDOM。" },
      { line: "slope1 | Y ON X;  (in %BETWEEN%) slope1 ON Z;", explain: "先在組內讓 X→Y 的斜率成為隨機變數 slope1，再到組間用高層 Z 去預測 slope1，該係數即為跨層調節效果！" }
    ]
  },
  {
    id: "code-msem-111-211",
    title: "多層次 SEM 與日記研究（1-1-1 / 2-1-1 / 跨層調節中介）：lavaan + LOOP + mccimm vs. Mplus",
    category: "多層次與 MSEM",
    lang: "dual",
    chapter: "c13",
    desc: "涵蓋 2026/12 Workshop 3 主軸（lavaan 兩層中介與跨層調節中介）、LOOP::ML 比較 ESM/MSEM/MLM，以及 Mplus 跨層隨機斜率調節中介。",
    rCode: `library(lavaan); library(LOOP); library(mccimm)

# === 1. 1-1-1 日記研究三法對照（ESM / MSEM / MLM）===
m111 <- 'D_M ~ D_X; D_Y ~ D_M + D_X'
ESM  <- ML(model = m111, data.source = Example.E2, Cluster = "id", L2 = FALSE)
MSEM <- ML(model = m111, data.source = Example.E2, Cluster = "id", L2 = TRUE)
MLM  <- ML(model = m111, data.source = Example.E2, Cluster = "id", L2 = TRUE,
           mL2.variables = c("D_X", "D_M", "D_Y"))

# Monte Carlo CI（多層次不可用一般 bootstrap！）
mccimm_lavaan(MSEM, a1 = "L1p1", a2 = "L1p2")   # Within 間接效果
mccimm_lavaan(MSEM, a1 = "L2p1", a2 = "L2p2")   # Between 間接效果
mccimm_lavaan_fun(MSEM, Sfunction = "L2p1*L2p2 - L1p1*L1p2")

# === 2. lavaan 原生 2-1-1 多層次中介（G_X 在組層）===
m211 <- '
  level: 1
    D_Y ~ L1p1*D_M
  level: 2
    D_M ~ L2p3*G_X
    D_Y ~ L2p1*D_M + L2p2*G_X
'
fit_211 <- sem(m211, data = Example.E2, cluster = "id", estimator = "MLR", information = "observed")
mccimm_lavaan(fit_211, a1 = "L2p3", a2 = "L2p1")             # L2 間接效果
mccimm_lavaan_fun(fit_211, Sfunction = "L2p3*L2p1 + L2p2")   # L2 總效果`,
    mplusCode: `TITLE:    Cross-Level Moderated Mediation (Hsiung Final Template 5);
DATA:     FILE = OBwsD2.dat;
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
    slope1 | NSA ON JA;       ! 隨機斜率（第一階段 a 路徑）
    JP ON NSA (b);
    JP ON JA;
  %BETWEEN%
    NSA ON tSL (a2);
    slope1 ON tSL (a3);       ! 高層 tSL 調節第一階段斜率
    [slope1] (a1);
MODEL CONSTRAINT:
    NEW(IMM);
    IMM = a3*b;               ! 跨層調節式中介指標
OUTPUT:   SAMPSTAT TECH3;`,
    mplusExplain: [
      { line: "slope1 | NSA ON JA;  JP ON NSA (b);", explain: "在個人層定義第一階段路徑 JA → NSA 為隨機斜率 slope1，第二階段路徑 NSA → JP 標記為 (b)。" },
      { line: "slope1 ON tSL (a3);  [slope1] (a1);", explain: "在團隊層以高層變數 tSL 預測隨機斜率（命名為 a3），並將平均斜率截距命名為 a1。" },
      { line: "MODEL CONSTRAINT: NEW(IMM); IMM = a3*b;", explain: "計算跨層調節式中介指標 IMM = a3 × b（因多層次不能跑 Bootstrap，加 OUTPUT: TECH3; 輸出共變矩陣供 R/線上計算器跑 Monte Carlo CI）。" }
    ]
  },
  {
    id: "code-plotting-apa",
    title: "期刊級視覺化作圖（二向／三向調節圖 & JN 圖）＋ APA 相關表與 CFA 替代模型比較表",
    category: "作圖與 APA 報告",
    lang: "r",
    chapter: "c10b",
    desc: "一鍵產出 JAP/AMJ 黑白雙線調節圖、Johnson-Neyman 圖（interactions / modsem）、measureQ 相關表與 lavaan Satorra-Bentler CFA 替代模型比較表。",
    rCode: `library(interactions); library(ggplot2); library(lavaan); library(measureQ)

# === 1. JAP 規格二向調節圖（黑白實虛線 + 300 dpi）===
d$Xc <- d$X - mean(d$X); d$Moc <- d$Mo - mean(d$Mo)
fit_lm <- lm(Y ~ Xc * Moc, data = d)
p_mod <- interact_plot(fit_lm, pred = Xc, modx = Moc,
                       colors = c("#111111", "#111111"), lty = c("dashed", "solid"),
                       modx.labels = c("Lower Mo (-1 SD)", "Higher Mo (+1 SD)")) +
  labs(x = "Independent Variable (X)", y = "Outcome (Y)") +
  theme_classic(base_size = 12)
ggsave("Figure1_Moderation.png", p_mod, width = 16, height = 11, units = "cm", dpi = 300)

# === 2. Johnson-Neyman（JN）顯著區間圖 ===
p_jn <- johnson_neyman(fit_lm, pred = Xc, modx = Moc, alpha = 0.05)$plot +
  labs(title = NULL, x = "Centered Moderator (Mo)", y = "Simple Slope of X on Y") +
  theme_classic(base_size = 12)
ggsave("Figure2_JN.png", p_jn, width = 17, height = 11, units = "cm", dpi = 300)

# === 3. CFA 替代模型比較表（MLR + Satorra-Bentler Δχ²）===
f4 <- cfa(m4, data = d, estimator = "MLR")
f3 <- cfa(m3_combine_highest_r, data = d, estimator = "MLR")
f1 <- cfa(m1_one_factor, data = d, estimator = "MLR")
idx <- c("chisq.scaled","df.scaled","cfi.scaled","tli.scaled","rmsea.scaled","srmr")
round(rbind(M4 = fitMeasures(f4, idx), M3 = fitMeasures(f3, idx), M1 = fitMeasures(f1, idx)), 3)
lavTestLRT(f4, f3); lavTestLRT(f4, f1)`
  }
];
