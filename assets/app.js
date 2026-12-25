/* ==========================================================================
   組織行為量化研究方法互動平台 — Core Engine & 13 Interactive Labs
   Zero-dependency vanilla ES6+, offline & GitHub Pages ready
   ========================================================================== */

(function () {
  "use strict";

  const CHAPTERS = [
    ...(window.OB_CHAPTERS_PART1 || []),
    ...(window.OB_CHAPTERS_PART2 || []),
    ...(window.OB_CHAPTERS_PART3 || []),
    ...(window.OB_CHAPTERS_PART4 || []) // 預留未來擴充接口
  ];
  const PAPERS = window.OB_PAPERS || [];
  const PAPER_MAP = Object.fromEntries(PAPERS.map(p => [p.id, p]));
  const PAPER_GUIDES = window.OB_PAPER_GUIDES || {};
  const GLOSSARY = window.OB_GLOSSARY || [];
  const CODE_TEMPLATES = window.OB_CODE_TEMPLATES || [];
  const CHEATSHEET = window.OB_SYNTAX_CHEATSHEET || [];
  const MPLUS_GUIDE = window.OB_MPLUS_GUIDE || null;
  const QUIZ_SETS = window.OB_QUIZ_SETS || [];
  const FLASHCARDS = window.OB_FLASHCARDS || [];
  const QA_ENGINE = window.OB_QA_ENGINE || null;
  const QA_PROMPTS = window.OB_QA_PROMPTS || [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const store = {
    get(k, fallback) {
      try {
        const v = localStorage.getItem("obrm_" + k);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(k, v) {
      try { localStorage.setItem("obrm_" + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  const state = {
    view: store.get("view", "handbook"),
    chapterId: store.get("chapterId", CHAPTERS[0] ? CHAPTERS[0].id : "c00"),
    theme: store.get("theme", "light"),
    fs: store.get("fs", "m"),
    instructor: store.get("instructor", "on"),
    done: new Set(store.get("done", [])),
    bookmarks: new Set(store.get("bookmarks", [])),
    wrongQs: new Set(store.get("wrongQs", [])),
    railFilter: "all",
    glossaryAlpha: "ALL"
  };

  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));

  const f3 = x => (Math.round(x * 1000) / 1000).toFixed(3).replace(/^(-?)0\./, "$1.");
  const fx = (x, d = 3) => Number(x).toFixed(d);
  const cssVar = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  function paperScholarUrl(p) {
    const q = p.scholar || `${p.cite} ${p.title}`;
    return "https://scholar.google.com/scholar?q=" + encodeURIComponent(q);
  }

  function sourceBadge(src) {
    const map = {
      hsiung: ["hsiung", "熊欣華課綱"],
      gordon: ["gordon", "Gordon SEM"],
      dec2026: ["dec2026", "2026/12 新增"],
      both: ["both", "雙課共同核心"]
    };
    const [cls, lbl] = map[src] || ["", src];
    return `<span class="badge ${cls}">${lbl}</span>`;
  }

  function typeLabel(t) {
    return { method: "方法論經典", package: "套件 / 演算法", empirical: "實證 / 範例", book: "教科書 / 專書" }[t] || t;
  }

  /* ========================================================================
     13 SCOPED INTERACTIVE LABS (work both inside chapters & in Labs Hub)
     ======================================================================== */
  const LAB_DEFS = [
    {
      id: "lab-pick",
      short: "選方法小幫手",
      title: "選方法小幫手：研究問題 → 推薦統計模型與套件",
      sub: "回答三個問題，立即定位最佳分析策略與對應章節",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>1. 核心研究假設類型</label>
            <select data-el="q">
              <option value="rel">主效果：X 與 Y 關聯</option>
              <option value="med">中介效果：X 透過 M 影響 Y</option>
              <option value="mod">調節效果：W 改變 X → Y 強度/方向</option>
              <option value="mm">調節式中介 / 三向交互作用</option>
              <option value="grp">跨群組 / 跨來源比較（平均或路徑）</option>
              <option value="time">縱貫追蹤：成長軌跡或互惠關係</option>
            </select>
          </div>
          <div class="ctrl"><label>2. 變數測量型態</label>
            <select data-el="m">
              <option value="lat">多題量表（潛在構念，有測量誤差）</option>
              <option value="obs">單題 / 客觀檔案指標</option>
            </select>
          </div>
          <div class="ctrl"><label>3. 資料巢套與時間結構</label>
            <select data-el="n">
              <option value="flat">單層次獨立樣本（一人一筆）</option>
              <option value="nest">員工巢套於團隊 / 主管 / 公司</option>
              <option value="diary">日記 / 經驗抽樣 ESM（人 × 天）</option>
              <option value="panel">同一群人多波追蹤（3 波以上）</option>
            </select>
          </div>
        </div>
        <div class="verdict ok" data-el="out"></div>
      `,
      init(root) {
        const q = $('[data-el="q"]', root), m = $('[data-el="m"]', root), n = $('[data-el="n"]', root), out = $('[data-el="out"]', root);
        function update() {
          const lat = m.value === "lat";
          const recs = [];
          const base = {
            rel: lat ? "<strong>CFA 四步驟（<code>measureQ</code>）→ 完整 SEM（<code>lavaan</code> / Mplus）</strong>（第 06、07 章）" : "<strong>多元迴歸或路徑分析（MLR 穩健估計）</strong>（第 06 章）",
            med: lat ? "<strong>完整 SEM＋保留直接效果 c'</strong>；間接效果用 5,000 次 BC Bootstrap（ML）或 <code>mccimm</code> Monte Carlo CI（第 08 章）" : "<strong>路徑分析 / PROCESS Model 4 + 5,000 次 BC Bootstrap</strong>，看 95% CI 是否含 0（第 08 章）",
            mod: lat ? "<strong>潛在調節結構方程：<code>modsem</code>（LMS / QML / SAM）或 Mplus <code>XWITH</code></strong>；複雜模型改用 RCS-LMS（第 09 章）" : "<strong>中心化調節迴歸 + Simple Slopes + Johnson-Neyman（<code>interactions</code>）</strong>（第 09 章）",
            mm: lat ? "<strong><code>modsem</code>（LMS / QML / RCS-LMS）＋ <code>mccimm</code> / <code>momo</code>（500 萬次 Monte Carlo CI）</strong>檢驗 IMM 與條件間接效果（第 10 章）" : "<strong>Mplus / PROCESS Model 7（第一階段）或 Model 14（第二階段）</strong>，看 IMM 之 95% BC Bootstrap CI（第 10 章）",
            grp: "<strong>先執行測量恆等性（<code>MEI</code> 套件：Configural → Metric → Scalar，支援二階因素）</strong>；比較路徑需（部分）Metric，比較潛在平均需（部分）Scalar（第 11 章）",
            time: "<strong><code>LOOP</code> 套件：</strong>先檢定關鍵變數流失偏誤＋縱貫恆等性；成長軌跡用 LGCM，互惠關係用 CLPM (lag 1/2) 或個體內 RI-CLPM（第 12 章）"
          };
          recs.push(base[q.value]);
          if (n.value === "nest") recs.push("<strong>巢套資料：</strong>若理論只在單層，用 <code>cluster =</code>（Mplus <code>TYPE=COMPLEX</code>）校正 SE；若涉及團隊構念先報 ICC(1)、ICC(2)、r<sub>wg(j)</sub>，並依組數（≥100 且每組≥10）選擇 <strong>MSEM</strong> 或 <strong>MLM</strong>；跨層間接效果用 Monte Carlo CI（第 13 章）。");
          if (n.value === "diary") recs.push("<strong>日記 / ESM：</strong>以 <code>lavaan</code> 兩層 MSEM 或 <code>LOOP::ML()</code> 拆解個人內（L1）與個人間（L2）；L1 勿放性別年齡；間接效果務必用 <code>mccimm</code>（不可用一般 bootstrap）（第 13 章）。");
          if (n.value === "panel" && q.value !== "time") recs.push("<strong>多波段設計：</strong>建議 T1 測 X 與所有控制變數 → T2 測 M → T3 測 Y（他評），降低共同方法變異（第 02、03 章）。");
          if (lat) recs.push("<strong>前置必做：</strong>依 Cheung et al. (2024) 用 <code>measureQ</code> 依序報告「適配 → CR/ω<sub>H</sub> → λ/AVE → 區辨效度」（第 07 章），並依 Becker et al. (2016) 併跑有無控制變數穩健性檢查（第 04 章）。");
          out.innerHTML = "<strong>🎯 建議分析路線：</strong><ul style='margin:.35rem 0 0;padding-left:1.25rem'>" + recs.map(r => `<li>${r}</li>`).join("") + "</ul>";
        }
        [q, m, n].forEach(el => el.addEventListener("change", update));
        update();
      }
    },
    {
      id: "lab-atten",
      short: "測量誤差衰減",
      title: "互動實驗室：測量誤差吃掉多少相關與交互作用信度？",
      sub: "r_obs = r_true × √(ρxx·ρyy)；ρ(XZ) ≈ ρx·ρz",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>真實相關 r<sub>true</sub> <output data-el="ro">0.50</output></label><input type="range" data-el="r" min="0" max="1" step="0.01" value="0.50"></div>
          <div class="ctrl"><label>X 的信度 ρ<sub>xx</sub> <output data-el="xo">0.70</output></label><input type="range" data-el="x" min="0.3" max="1" step="0.01" value="0.70"></div>
          <div class="ctrl"><label>Y / Z 的信度 ρ<sub>yy</sub> <output data-el="yo">0.70</output></label><input type="range" data-el="y" min="0.3" max="1" step="0.01" value="0.70"></div>
        </div>
        <div class="readout">
          <div class="stat-card"><div class="k">觀察到的相關 r<sub>obs</sub></div><div class="v" data-el="obs">—</div></div>
          <div class="stat-card"><div class="k">相關被吃掉比例</div><div class="v" data-el="loss">—</div></div>
          <div class="stat-card"><div class="k">交互項 XZ 信度（r<sub>XZ</sub>=0）</div><div class="v" data-el="xz">—</div></div>
        </div>
        <div class="verdict mid" data-el="msg"></div>
      `,
      init(root) {
        const r = $('[data-el="r"]', root), x = $('[data-el="x"]', root), y = $('[data-el="y"]', root);
        function update() {
          const rv = +r.value, xv = +x.value, yv = +y.value;
          $('[data-el="ro"]', root).textContent = fx(rv, 2);
          $('[data-el="xo"]', root).textContent = fx(xv, 2);
          $('[data-el="yo"]', root).textContent = fx(yv, 2);
          const obs = rv * Math.sqrt(xv * yv);
          const xz = xv * yv;
          $('[data-el="obs"]', root).textContent = f3(obs);
          $('[data-el="loss"]', root).textContent = rv > 0 ? Math.round((1 - obs / rv) * 100) + "%" : "—";
          $('[data-el="xz"]', root).textContent = f3(xz);
          const msg = $('[data-el="msg"]', root);
          msg.className = "verdict " + (xz < 0.6 ? "no" : xz < 0.75 ? "mid" : "ok");
          msg.textContent = xz < 0.6
            ? `警戒！兩變數信度各 ${fx(xv, 2)} 與 ${fx(yv, 2)} 時，乘積交互項信度暴跌至 ${f3(xz)}（熊老師第二次小考 Q5 經典例：.70×.70=.49）。這就是為何必須改用潛在調節模型（LMS / QML / SAM）而非傳統迴歸！`
            : `觀察相關衰減為 ${f3(obs)}；交互項信度約 ${f3(xz)}。信度越高，衰減損失越小。`;
        }
        [r, x, y].forEach(el => el.addEventListener("input", update));
        update();
      }
    },
    {
      id: "lab-content",
      short: "Colquitt 內容效度",
      title: "互動實驗室：Colquitt et al. (2019, JAP) 量化內容效度評估器",
      sub: "依 112 篇組織行為量表統合常模判定 p_sa（定義對應度）與 c_sv（定義區辨度）",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>p<sub>sa</sub>（定義對應度，0–1） <output data-el="psao">0.87</output></label><input type="range" data-el="psa" min="0.50" max="1.00" step="0.01" value="0.87"></div>
          <div class="ctrl"><label>c<sub>sv</sub>（定義區辨度，−1 至 +1） <output data-el="csvo">0.76</output></label><input type="range" data-el="csv" min="-0.20" max="1.00" step="0.01" value="0.76"></div>
        </div>
        <div class="readout">
          <div class="stat-card"><div class="k">定義對應度等級（p<sub>sa</sub>）</div><div class="v" data-el="psa-g" style="font-size:1rem">—</div></div>
          <div class="stat-card"><div class="k">定義區辨度等級（c<sub>sv</sub>）</div><div class="v" data-el="csv-g" style="font-size:1rem">—</div></div>
        </div>
        <div class="verdict" data-el="out"></div>
      `,
      init(root) {
        const psa = $('[data-el="psa"]', root), csv = $('[data-el="csv"]', root);
        function gradePsa(v) {
          if (v >= 0.91) return ["Very Strong（極強）", "ok"];
          if (v >= 0.87) return ["Strong（強）", "ok"];
          if (v >= 0.82) return ["Moderate（中等）", "mid"];
          if (v >= 0.72) return ["Weak（偏弱）", "no"];
          return ["Very Weak（極弱）", "no"];
        }
        function gradeCsv(v) {
          if (v >= 0.81) return ["Very Strong（極強）", "ok"];
          if (v >= 0.76) return ["Strong（強）", "ok"];
          if (v >= 0.66) return ["Moderate（中等）", "mid"];
          if (v >= 0.45) return ["Weak（偏弱）", "no"];
          return ["Very Weak（極弱）", "no"];
        }
        function update() {
          const p = +psa.value, c = +csv.value;
          $('[data-el="psao"]', root).textContent = fx(p, 2);
          $('[data-el="csvo"]', root).textContent = fx(c, 2);
          const [pg, pc] = gradePsa(p), [cg, cc] = gradeCsv(c);
          $('[data-el="psa-g"]', root).textContent = pg;
          $('[data-el="csv-g"]', root).textContent = cg;
          const out = $('[data-el="out"]', root);
          const cls = (pc === "no" || cc === "no") ? "no" : (pc === "mid" || cc === "mid") ? "mid" : "ok";
          out.className = "verdict " + cls;
          out.textContent = cls === "ok"
            ? "兩項指標皆達 Colquitt et al. (2019, Table 5) 之 Strong 以上水準（p_sa ≥ .87 且 c_sv ≥ .76），符合頂尖期刊（JAP / AMJ）對新開發或改編量表的內容效度要求。"
            : cls === "mid"
            ? "處於 Moderate 區間：量表具基本內容效度，但若欲投稿 JAP，建議檢視與「軌道構念（orbiting constructs）」容易混淆的題項並微調措辭。"
            : "偏弱或極弱！題項與目標定義貼合度不足或無法區辨鄰近構念，發放正式問卷前必須修改題項或重新界定構念邊界。";
        }
        [psa, csv].forEach(el => el.addEventListener("input", update));
        update();
      }
    },
    {
      id: "lab-cv",
      short: "控制變數三情境",
      title: "互動實驗室：控制變數 C 的三種因果結構（Confounder / Suppressor / Collider）",
      sub: "真實效果 X → Y = 0.50（本機 R 模擬 N = 1,000）",
      html: () => `
        <div class="seg" data-el="seg">
          <button type="button" class="on" data-k="conf">① C 是混淆變數（Confounder）</button>
          <button type="button" data-k="supp">② C 是抑制變數（Suppressor）</button>
          <button type="button" data-k="coll">③ C 是共同結果（Collider 誤控！）</button>
        </div>
        <svg class="pd" data-el="svg" viewBox="0 0 540 165" role="img" aria-label="控制變數因果圖"></svg>
        <div class="readout">
          <div class="stat-card"><div class="k">不控制 C 的 b<sub>X</sub></div><div class="v" data-el="wo">—</div></div>
          <div class="stat-card"><div class="k">控制 C 後的 b<sub>X</sub></div><div class="v" data-el="w">—</div></div>
          <div class="stat-card"><div class="k">何者接近真實 0.50？</div><div class="v" data-el="which" style="font-size:1rem">—</div></div>
        </div>
        <div class="verdict" data-el="note"></div>
      `,
      init(root) {
        const CV = {
          conf: { wo: 0.718, w: 0.457, which: "控制 C 後 ✓", cls: "ok", cx: "+", cy: "+", dir: "cause",
            note: "C 同時影響 X 與 Y。不控制時，C 的效果混進 X，導致係數嚴重高估為 .718；納入控制後回到 .457（接近真實 .50）。這正是放入控制變數唯一站得住腳的理由：排除理論替代解釋。" },
          supp: { wo: 0.245, w: 0.472, which: "控制 C 後 ✓", cls: "ok", cx: "+", cy: "−", dir: "cause",
            note: "C 與 X 正相關、與 Y 負相關，兩條路徑互相抵銷，不控制時 X 的效果被壓低至 .245；控制 C 後真相浮現（.472）。抑制變數即使零階相關不高也應依理論納入控制。" },
          coll: { wo: 0.498, w: 0.162, which: "不控制 C 才對！", cls: "no", cx: "+", cy: "+", dir: "result",
            note: "⚠️ 碰撞偏誤（Collider Bias / Wrong Control）！C 是 X 與 Y 的共同結果。不控制時估計精準（.498）；一旦手癢把 C 放進控制變數，反而打通假路徑把係數摧毀到 .162（Gordon 投影片中甚至翻轉為 −.144）！" }
        };
        const seg = $('[data-el="seg"]', root), svg = $('[data-el="svg"]', root);
        const uid = "ahcv" + Math.random().toString(36).slice(2, 7);
        function draw(k) {
          const d = CV[k];
          $$("button", seg).forEach(b => b.classList.toggle("on", b.dataset.k === k));
          $('[data-el="wo"]', root).textContent = f3(d.wo);
          $('[data-el="w"]', root).textContent = f3(d.w);
          $('[data-el="which"]', root).textContent = d.which;
          const n = $('[data-el="note"]', root);
          n.className = "verdict " + d.cls;
          n.textContent = d.note;
          const isRes = d.dir === "result";
          svg.innerHTML = `<defs><marker id="${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ink)"/></marker></defs>` +
            `<rect class="node" x="24" y="106" width="84" height="40" rx="6"/><text class="lbl" x="66" y="131" text-anchor="middle">X</text>` +
            `<rect class="node" x="432" y="106" width="84" height="40" rx="6"/><text class="lbl" x="474" y="131" text-anchor="middle">Y</text>` +
            `<rect class="node" x="228" y="12" width="84" height="40" rx="6" style="stroke:var(--accent);stroke-width:2"/><text class="lbl" x="270" y="37" text-anchor="middle">C（控制）</text>` +
            `<line class="arrow" x1="108" y1="126" x2="430" y2="126" marker-end="url(#${uid})"/><text class="coef" x="270" y="148" text-anchor="middle">真實效果 = +0.50</text>` +
            (isRes
              ? `<line class="arrow" x1="106" y1="108" x2="226" y2="44" marker-end="url(#${uid})"/><line class="arrow" x1="434" y1="108" x2="314" y2="44" marker-end="url(#${uid})"/>`
              : `<line class="arrow" x1="228" y1="44" x2="108" y2="108" marker-end="url(#${uid})"/><line class="arrow" x1="312" y1="44" x2="432" y2="108" marker-end="url(#${uid})"/>`) +
            `<text class="coef" x="148" y="68">${d.cx}0.50</text><text class="coef" x="380" y="68">${d.cy}0.50</text>`;
        }
        $$("button", seg).forEach(b => b.addEventListener("click", () => draw(b.dataset.k)));
        draw("conf");
      }
    },
    {
      id: "lab-id",
      short: "模型識別與尺度設定",
      title: "互動實驗室：模型識別（df 計算）與潛在變數尺度設定（Scale Setting）",
      sub: "切換題數與尺度設定法，直覺看懂「為何 df > 0 才能檢驗適配」與「為何固定 λ₁=1 或 Var(F)=1 不會改變模型結果」",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>1. 選擇 CFA 模型結構</label>
            <select data-el="m">
              <option value="1f2">單因素 2 題（p = 2）→ 不足識別！</option>
              <option value="1f3">單因素 3 題（p = 3）→ 恰好識別（飽和）</option>
              <option value="1f4" selected>單因素 4 題（p = 4）→ 過度識別（單因素推薦）</option>
              <option value="2f3">雙因素各 3 題（p = 6，因素相關）→ 過度識別</option>
              <option value="2f4">雙因素各 4 題（p = 8，因素相關）→ 過度識別</option>
            </select>
          </div>
          <div class="ctrl"><label>2. 潛在變數尺度設定法（Scale Setting）</label>
            <select data-el="sc">
              <option value="marker" selected>① 標記變數法：固定第一題 λ₁ = 1（lavaan / Mplus 預設）</option>
              <option value="var">② 固定因素變異數法：Var(F) = 1（標準化潛在尺度）</option>
              <option value="ec">③ 效果編碼法：mean(λ) = 1（Gordon / Little 2006 推薦）</option>
            </select>
          </div>
        </div>
        <svg class="pd" data-el="svg" viewBox="0 0 680 215" role="img" aria-label="模型識別與尺度設定路徑圖"></svg>
        <div class="readout">
          <div class="stat-card"><div class="k">已知共變資訊 p(p+1)/2</div><div class="v" data-el="s">—</div></div>
          <div class="stat-card"><div class="k">自由估計參數 q</div><div class="v" data-el="q">—</div></div>
          <div class="stat-card"><div class="k">自由度 df = 已知 − 未知</div><div class="v" data-el="df">—</div></div>
          <div class="stat-card"><div class="k">模型識別狀態</div><div class="v" data-el="st" style="font-size:.98rem">—</div></div>
        </div>
        <div class="verdict" data-el="v"></div>
        <div class="worked-box" style="margin:.4rem 0 0" data-el="scalebox"></div>
      `,
      init(root) {
        const MODELS = {
          "1f2": { k: 1, m: 2, p: 2, title: "單因素 2 題" },
          "1f3": { k: 1, m: 3, p: 3, title: "單因素 3 題" },
          "1f4": { k: 1, m: 4, p: 4, title: "單因素 4 題" },
          "2f3": { k: 2, m: 3, p: 6, title: "雙因素各 3 題" },
          "2f4": { k: 2, m: 4, p: 8, title: "雙因素各 4 題" }
        };
        const BASE_L = [0.44, 0.88, 0.66, 0.88]; // Gordon 課堂經典數值
        const mSel = $('[data-el="m"]', root), scSel = $('[data-el="sc"]', root), svg = $('[data-el="svg"]', root);
        const uid = "ahid" + Math.random().toString(36).slice(2, 7);

        function update() {
          const cfg = MODELS[mSel.value];
          const sc = scSel.value;
          const p = cfg.p, k = cfg.k, m = cfg.m;
          const s = (p * (p + 1)) / 2;
          const fcov = (k * (k - 1)) / 2;
          const freeLoad = sc === "var" ? p : (p - k);
          const freeFVar = sc === "var" ? 0 : k;
          const freeErr = p;
          const q = freeLoad + freeFVar + freeErr + fcov;
          const df = s - q;

          $('[data-el="s"]', root).textContent = `${s} 個`;
          $('[data-el="q"]', root).textContent = `${q} 個`;
          $('[data-el="df"]', root).textContent = df > 0 ? `+${df}` : String(df);

          const stEl = $('[data-el="st"]', root);
          const vEl = $('[data-el="v"]', root);
          if (df < 0) {
            stEl.textContent = "❌ 不足識別 (df < 0)";
            vEl.className = "verdict no";
            vEl.innerHTML = `<strong>無解！</strong>已知樣本共變資訊只有 <strong>${s} 個</strong>，卻要解 <strong>${q} 個</strong>未知數（就像「a + b = 10」一條方程式解兩個未知數，有無限多組解）。R / Mplus 會報錯無法收斂！解方：補到至少 3 題，或把本因素放進多因素 CFA 借用跨因素共變資訊。`;
          } else if (df === 0) {
            stEl.textContent = "⚠️ 恰好識別 (df = 0)";
            vEl.className = "verdict mid";
            vEl.innerHTML = `<strong>唯一解，但無法檢驗好壞！</strong>已知 <strong>${s} 個</strong>剛好等於未知 <strong>${q} 個</strong>（飽和模型 Saturated Model），模型會完美複製樣本矩陣，導致 <strong>χ² = 0、CFI = 1.000、RMSEA = 0.000 永遠成立</strong>——即使題目亂寫一通也永遠「完美適配」，沒有檢驗力！`;
          } else {
            stEl.textContent = `✅ 過度識別 (df = +${df})`;
            vEl.className = "verdict ok";
            vEl.innerHTML = `<strong>科學可檢驗模型！</strong>已知 <strong>${s} 個</strong>大於未知 <strong>${q} 個</strong>，多出的 <strong>df = ${df}</strong> 就是用來檢驗「理論模型 Σ(θ) 與真實資料 S 差多少」的剩餘資訊（算出 χ²、CFI、RMSEA、SRMR）。自由度參數拆解：自由負荷 ${freeLoad} ＋ 自由誤差變異 ${freeErr} ＋ 自由因素變異 ${freeFVar}${fcov ? ` ＋ 因素共變 ${fcov}` : ""} ＝ ${q}。`;
          }

          // Compute rescaled loadings for Factor 1 using Gordon's exact numbers
          const base = BASE_L.slice(0, m);
          const avg = base.reduce((a, b) => a + b, 0) / base.length;
          let unstd, fvar, scaleDesc;
          if (sc === "marker") {
            unstd = base.map(v => v / base[0]);
            fvar = base[0] * base[0];
            scaleDesc = `固定第 1 題 <code>λ₁ = 1.00</code>（給潛在變數一把「以第 1 題為 1 單位」的尺）：其餘負荷量全部除以 <code>${fx(base[0], 2)}</code> 變成 <strong>[${unstd.map(v => fx(v, 2)).join(", ")}]</strong>，因素變異數變成 <strong>Var(F₁) = ${fx(base[0], 2)}² = ${fx(fvar, 4)}</strong>。`;
          } else if (sc === "var") {
            unstd = base.slice();
            fvar = 1.0;
            scaleDesc = `固定因素變異數 <code>Var(F₁) = 1.00</code>（把潛在變數當成標準常態 Z 分數）：所有負荷量全部自由估計，得到 <strong>[${unstd.map(v => fx(v, 2)).join(", ")}]</strong>。缺點是跨組比較（ME/I）時無法檢驗兩組潛在變異是否相等。`;
          } else {
            unstd = base.map(v => v / avg);
            fvar = avg * avg;
            scaleDesc = `限制所有負荷量平均為 1（<code>mean(λ) = 1.00</code>，本例原平均 ${fx(avg, 3)}）：負荷量等比縮放為 <strong>[${unstd.map(v => fx(v, 2)).join(", ")}]</strong>，因素變異數為 <strong>Var(F₁) = ${fx(fvar, 4)}</strong>。好處是不依賴「挑哪一題當參考題」，這正是 Gordon 的 <code>MEI</code> 套件採用的預設法！`;
          }
          $('[data-el="scalebox"]', root).innerHTML = `
            <h4>📏 即時尺度換算示範（對應第 06 章 Gordon 課堂數值例）</h4>
            <p style="margin:0 0 .35rem">${scaleDesc}</p>
            <p style="margin:0;font-size:.86rem;color:var(--ink-soft)">💡 <strong>最關鍵的結論：</strong>無論你選哪一種尺度設定法，<strong>自由度 df（永遠 = ${df}）、χ²、CFI、RMSEA、SRMR 以及標準化負荷（${base.map(v => fx(v, 2)).join(", ")}）全部一模一樣</strong>！就像同一段距離用公里（1.0）、公尺（1000）或步行分鐘（12）量測，物理距離從未改變。</p>
          `;

          // Draw SVG path diagram (show Factor 1, or Factor 1 + Factor 2)
          const W = 680, H = 215;
          let els = `<defs><marker id="${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ink)"/></marker></defs>`;
          const drawFactor = (fIdx, xStart, xEnd) => {
            const cx = (xStart + xEnd) / 2, fy = 52;
            const fLbl = `F${fIdx + 1}`;
            const fvTxt = sc === "var" ? "Var=1 (固定)" : "Var=?";
            const fvColor = sc === "var" ? "var(--accent)" : "var(--primary)";
            els += `<ellipse cx="${cx}" cy="${fy}" rx="50" ry="26" style="fill:var(--surface);stroke:${fvColor};stroke-width:${sc === "var" ? 2.4 : 1.8}"/>`;
            els += `<text class="lbl" x="${cx}" y="${fy - 2}" text-anchor="middle">${fLbl}</text>`;
            els += `<text x="${cx}" y="${fy + 14}" text-anchor="middle" style="font-size:10.5px;fill:${fvColor};font-family:var(--f-mono);font-weight:700">${fvTxt}</text>`;
            if (sc === "ec") {
              els += `<text x="${cx}" y="17" text-anchor="middle" style="font-size:10.5px;fill:var(--accent);font-family:var(--f-mono);font-weight:700">限制：mean(λ)=1</text>`;
            }
            const span = xEnd - xStart;
            const step = span / m;
            for (let i = 0; i < m; i++) {
              const bx = xStart + step * (i + 0.5), by = 148;
              const isFixedLoad = (sc === "marker" && i === 0);
              const strokeCol = isFixedLoad ? "var(--accent)" : "var(--primary)";
              const loadTxt = isFixedLoad ? "λ=1 (固定)" : (fIdx === 0 ? `λ=${fx(unstd[i], 2)} (?)` : `λ${i + 1}=?`);
              els += `<line x1="${cx}" y1="${fy + 26}" x2="${bx}" y2="${by - 20}" style="stroke:${strokeCol};stroke-width:${isFixedLoad ? 2.2 : 1.5}" marker-end="url(#${uid})"/>`;
              const mx = (cx + bx) / 2 + (i < m / 2 ? -10 : 10), my = (fy + 26 + by - 20) / 2;
              els += `<text x="${mx}" y="${my}" text-anchor="middle" style="font-size:10px;fill:${strokeCol};font-family:var(--f-mono);font-weight:700">${loadTxt}</text>`;
              els += `<rect class="node" x="${bx - 28}" y="${by - 18}" width="56" height="32" rx="5"/>`;
              els += `<text class="lbl" x="${bx}" y="${by + 3}" text-anchor="middle">${fIdx === 0 ? "x" : "y"}${i + 1}</text>`;
              els += `<line x1="${bx}" y1="${by + 36}" x2="${bx}" y2="${by + 16}" style="stroke:var(--muted);stroke-width:1.2" marker-end="url(#${uid})"/>`;
              els += `<text x="${bx}" y="${by + 48}" text-anchor="middle" style="font-size:10px;fill:var(--muted);font-family:var(--f-mono)">e${i + 1} (?)</text>`;
            }
          };
          if (k === 1) {
            drawFactor(0, 110, 570);
          } else {
            drawFactor(0, 18, 322);
            drawFactor(1, 358, 662);
            // Double-headed curved covariance arrow between F1 and F2
            els += `<path d="M220,42 Q340,6 460,42" style="fill:none;stroke:var(--primary);stroke-width:1.6;stroke-dasharray:4 2"/>`;
            els += `<text x="340" y="18" text-anchor="middle" style="font-size:10.5px;fill:var(--primary);font-family:var(--f-mono);font-weight:700">Cov(F1, F2) = ?</text>`;
          }
          svg.innerHTML = els;
        }
        [mSel, scSel].forEach(el => el.addEventListener("change", update));
        update();
      }
    },
    {
      id: "lab-fit",
      short: "SEM 適配計算器",
      title: "互動實驗室：從 χ² 親手計算 RMSEA、CFI 與 TLI",
      sub: "預設值為 HS1939 三因子 CFA 實跑輸出（試著把 N 乘 10 觀察 χ² 膨脹！）",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>模型 χ²</label><input type="number" data-el="chi" value="85.306" step="0.1"></div>
          <div class="ctrl"><label>模型 df</label><input type="number" data-el="df" value="24" step="1"></div>
          <div class="ctrl"><label>樣本數 N</label><input type="number" data-el="n" value="301" step="10"></div>
          <div class="ctrl"><label>基線模型 χ²<sub>B</sub></label><input type="number" data-el="bchi" value="918.852" step="0.1"></div>
          <div class="ctrl"><label>基線模型 df<sub>B</sub></label><input type="number" data-el="bdf" value="36" step="1"></div>
        </div>
        <div class="readout">
          <div class="stat-card"><div class="k">RMSEA（門檻 &lt; .08）</div><div class="v" data-el="rmsea">—</div></div>
          <div class="stat-card"><div class="k">CFI（門檻 ≥ .90）</div><div class="v" data-el="cfi">—</div></div>
          <div class="stat-card"><div class="k">TLI（與 CFI 比較）</div><div class="v" data-el="tli">—</div></div>
        </div>
        <div class="verdict" data-el="v"></div>
      `,
      init(root) {
        const els = ["chi", "df", "n", "bchi", "bdf"].map(k => $(`[data-el="${k}"]`, root));
        function update() {
          const [c, df, n, bc, bd] = els.map(e => +e.value);
          if (!(df > 0 && n > 1 && bd > 0)) return;
          const rm = Math.sqrt(Math.max(c - df, 0) / (df * (n - 1)));
          const num = Math.max(c - df, 0), den = Math.max(bc - bd, c - df, 0);
          const cfi = den > 0 ? 1 - num / den : 1;
          const tli = (bc / bd - 1) > 0 ? ((bc / bd) - (c / df)) / ((bc / bd) - 1) : 1;
          $('[data-el="rmsea"]', root).textContent = f3(rm);
          $('[data-el="cfi"]', root).textContent = f3(cfi);
          $('[data-el="tli"]', root).textContent = f3(tli);
          const okR = rm < 0.08, okC = cfi >= 0.90;
          const v = $('[data-el="v"]', root);
          v.className = "verdict " + (okR && okC ? "ok" : "no");
          v.textContent = (okR && okC ? "RMSEA 與 CFI 均通過門檻（搭配 SRMR < .08 即可進入參數解讀）。" : `未過關：${okR ? "" : "RMSEA ≥ .08 "}${okC ? "" : "CFI < .90"}—依 Gordon 鐵則，模型整體未適配，結構係數暫不可解讀！`) +
            (cfi - tli > 0.03 ? " ⚠️ 注意：TLI 明顯低於 CFI（差距 > .03），是模型過度複雜或存在局部誤設的警訊。" : "");
        }
        els.forEach(e => e.addEventListener("input", update));
        update();
      }
    },
    {
      id: "lab-cr",
      short: "CR / AVE 計算器",
      title: "互動實驗室：輸入標準化因素負荷 λ，即時計算 CR、AVE 與 √AVE",
      sub: "點選預設範例快速體驗 HS1939 各因素品質差異",
      html: () => `
        <div class="ctrl"><label>標準化因素負荷 λ（以逗號分隔）</label><input type="text" data-el="in" value="0.772, 0.424, 0.581"></div>
        <div class="seg" data-el="presets">
          <button type="button" data-v="0.772, 0.424, 0.581">HS1939: visual（不過）</button>
          <button type="button" data-v="0.852, 0.855, 0.838">HS1939: textual（優良）</button>
          <button type="button" data-v="0.570, 0.723, 0.665">HS1939: speed（偏低）</button>
          <button type="button" data-v="0.78, 0.81, 0.74, 0.83">理想 4 題量表</button>
        </div>
        <div class="readout">
          <div class="stat-card"><div class="k">組合信度 CR（≥ .70 / .80）</div><div class="v" data-el="cr">—</div></div>
          <div class="stat-card"><div class="k">聚斂效度 AVE（≥ .50）</div><div class="v" data-el="ave">—</div></div>
          <div class="stat-card"><div class="k">√AVE（Fornell-Larcker 區辨比對）</div><div class="v" data-el="sq">—</div></div>
        </div>
        <div class="verdict" data-el="v"></div>
      `,
      init(root) {
        const inp = $('[data-el="in"]', root), v = $('[data-el="v"]', root);
        function update() {
          const ls = inp.value.split(/[,，\s]+/).map(Number).filter(x => x > 0 && x < 1);
          if (ls.length < 2) { v.className = "verdict mid"; v.textContent = "請輸入至少 2 個介於 0 與 1 之間的標準化負荷量。"; return; }
          const s = ls.reduce((a, b) => a + b, 0);
          const s2 = ls.reduce((a, b) => a + b * b, 0);
          const th = ls.reduce((a, b) => a + (1 - b * b), 0);
          const CR = (s * s) / (s * s + th);
          const AVE = s2 / ls.length;
          $('[data-el="cr"]', root).textContent = f3(CR);
          $('[data-el="ave"]', root).textContent = f3(AVE);
          $('[data-el="sq"]', root).textContent = f3(Math.sqrt(AVE));
          const low = ls.filter(x => x < 0.5).length;
          const msgs = [
            CR >= 0.8 ? "CR ≥ .80（信度優良）" : CR >= 0.7 ? "CR ≥ .70（信度可接受）" : "CR < .70（信度不足）",
            AVE >= 0.5 ? "AVE ≥ .50（聚斂效度成立）" : "AVE < .50（聚斂效度不足）"
          ];
          if (low) msgs.push(`有 ${low} 題標準化負荷 < .50`);
          v.className = "verdict " + (CR >= 0.7 && AVE >= 0.5 && !low ? "ok" : (CR < 0.7 || AVE < 0.45) ? "no" : "mid");
          v.textContent = msgs.join("；") + "。正式論文建議用 measureQ 計算 90% Bootstrap CI 評估抽樣誤差。";
        }
        inp.addEventListener("input", update);
        $$('[data-el="presets"] button', root).forEach(b => b.addEventListener("click", () => { inp.value = b.dataset.v; update(); }));
        update();
      }
    },
    {
      id: "lab-boot",
      short: "Bootstrap vs Sobel 模擬",
      title: "互動實驗室：瀏覽器即時 Bootstrap 重抽 vs. Sobel z 檢定",
      sub: "試著設 a = 0.15, b = 0.15, N = 70，親眼見證 a×b 抽樣分配偏斜！",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>母體路徑 a <output data-el="ao">0.30</output></label><input type="range" data-el="a" min="0" max="0.8" step="0.05" value="0.30"></div>
          <div class="ctrl"><label>母體路徑 b <output data-el="bo">0.30</output></label><input type="range" data-el="b" min="0" max="0.8" step="0.05" value="0.30"></div>
          <div class="ctrl"><label>樣本數 N <output data-el="no">100</output></label><input type="range" data-el="n" min="30" max="400" step="10" value="100"></div>
          <div class="ctrl"><label>重抽次數 R</label><select data-el="r"><option value="1000">1,000 次</option><option value="2000" selected>2,000 次</option><option value="5000">5,000 次</option></select></div>
        </div>
        <div><button type="button" class="btn primary" data-el="go">🎲 產生隨機樣本並執行 Bootstrap 重抽</button></div>
        <canvas data-el="cv" width="680" height="215" style="width:100%;max-width:680px;height:auto;border:1px solid var(--line);border-radius:6px"></canvas>
        <div class="readout">
          <div class="stat-card"><div class="k">樣本間接效果 a × b</div><div class="v" data-el="ab">—</div></div>
          <div class="stat-card"><div class="k">Bootstrap 95% CI</div><div class="v" data-el="ci" style="font-size:1rem">—</div></div>
          <div class="stat-card"><div class="k">Sobel z 值</div><div class="v" data-el="z">—</div></div>
        </div>
        <div class="verdict mid" data-el="v">點擊上方按鈕立即在瀏覽器裡跑一次真實的 Bootstrap 抽樣分配模擬！紅線為 0，橘線為樣本點估計，藍色長條為 95% CI。</div>
      `,
      init(root) {
        function rnorm() {
          let u = 0, v = 0;
          while (!u) u = Math.random();
          while (!v) v = Math.random();
          return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
        }
        function ols(xs, ys) {
          const n = xs.length; let mx = 0, my = 0;
          for (let i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; }
          mx /= n; my /= n; let sxx = 0, sxy = 0;
          for (let i = 0; i < n; i++) { sxx += (xs[i] - mx) ** 2; sxy += (xs[i] - mx) * (ys[i] - my); }
          return sxy / sxx;
        }
        function ols2(X, M, Y) {
          const n = X.length; let mx = 0, mm = 0, my = 0;
          for (let i = 0; i < n; i++) { mx += X[i]; mm += M[i]; my += Y[i]; }
          mx /= n; mm /= n; my /= n;
          let sxx = 0, smm = 0, sxm = 0, sxy = 0, smy = 0;
          for (let i = 0; i < n; i++) {
            const x = X[i] - mx, m = M[i] - mm, y = Y[i] - my;
            sxx += x * x; smm += m * m; sxm += x * m; sxy += x * y; smy += m * y;
          }
          const det = sxx * smm - sxm * sxm;
          return { b: (sxx * smy - sxm * sxy) / det, c: (smm * sxy - sxm * smy) / det };
        }
        let dist = null, ab = 0, ci = null;
        const cv = $('[data-el="cv"]', root);
        function draw() {
          const g = cv.getContext("2d"), W = cv.width, H = cv.height;
          g.clearRect(0, 0, W, H);
          g.fillStyle = cssVar("--muted");
          g.font = "12px " + cssVar("--f-mono");
          if (!dist) { g.fillText("點擊上方按鈕產生 Bootstrap 經驗分配圖", W / 2 - 125, H / 2); return; }
          const lo = Math.min(dist[0], 0), hi = Math.max(dist[dist.length - 1], 0.01);
          const pad = 34, nb = 48, bw = (hi - lo) / nb;
          const bins = new Array(nb).fill(0);
          dist.forEach(v => { let k = Math.floor((v - lo) / bw); if (k >= nb) k = nb - 1; if (k < 0) k = 0; bins[k]++; });
          const mxb = Math.max(...bins) || 1;
          const sx = v => pad + (v - lo) / (hi - lo) * (W - 2 * pad);
          for (let k = 0; k < nb; k++) {
            const x0 = lo + k * bw, x1 = x0 + bw;
            const inCI = x1 >= ci[0] && x0 <= ci[1];
            g.fillStyle = inCI ? cssVar("--primary") : cssVar("--line-strong");
            const h = bins[k] / mxb * (H - 52);
            g.fillRect(sx(x0) + 1, H - 26 - h, Math.max(sx(x1) - sx(x0) - 2, 1), h);
          }
          g.strokeStyle = cssVar("--bad"); g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(sx(0), 10); g.lineTo(sx(0), H - 26); g.stroke();
          g.strokeStyle = cssVar("--accent"); g.lineWidth = 2;
          g.beginPath(); g.moveTo(sx(ab), 10); g.lineTo(sx(ab), H - 26); g.stroke();
          g.fillStyle = cssVar("--muted");
          g.fillText("0", sx(0) - 4, H - 8);
          g.fillText(f3(lo), pad - 10, H - 8);
          g.fillText(f3(hi), W - pad - 24, H - 8);
          g.fillStyle = cssVar("--accent");
          g.fillText("a×b=" + f3(ab), Math.min(sx(ab) + 5, W - 85), 22);
        }
        function run() {
          const a = +$('[data-el="a"]', root).value, b = +$('[data-el="b"]', root).value, n = +$('[data-el="n"]', root).value, R = +$('[data-el="r"]', root).value;
          const X = [], M = [], Y = [];
          for (let i = 0; i < n; i++) { const x = rnorm(), m = a * x + rnorm(), y = b * m + 0.1 * x + rnorm(); X.push(x); M.push(m); Y.push(y); }
          const ah = ols(X, M), r2 = ols2(X, M, Y), bh = r2.b; ab = ah * bh;
          const mx = X.reduce((p, q) => p + q, 0) / n, mm = M.reduce((p, q) => p + q, 0) / n, my = Y.reduce((p, q) => p + q, 0) / n;
          let sxx = 0, rssA = 0, rssB = 0, smm = 0, sxm = 0;
          for (let i = 0; i < n; i++) sxx += (X[i] - mx) ** 2;
          const ia = mm - ah * mx;
          for (let i = 0; i < n; i++) rssA += (M[i] - ia - ah * X[i]) ** 2;
          const seA = Math.sqrt(rssA / (n - 2) / sxx);
          for (let i = 0; i < n; i++) {
            const e = (Y[i] - my) - r2.b * (M[i] - mm) - r2.c * (X[i] - mx);
            rssB += e * e; smm += (M[i] - mm) ** 2; sxm += (X[i] - mx) * (M[i] - mm);
          }
          const seB = Math.sqrt(rssB / (n - 3) * sxx / (sxx * smm - sxm * sxm));
          const z = ab / Math.sqrt(bh * bh * seA * seA + ah * ah * seB * seB);
          const d = [], xs = new Array(n), ms = new Array(n), ys = new Array(n);
          for (let r = 0; r < R; r++) {
            for (let i = 0; i < n; i++) { const k = (Math.random() * n) | 0; xs[i] = X[k]; ms[i] = M[k]; ys[i] = Y[k]; }
            d.push(ols(xs, ms) * ols2(xs, ms, ys).b);
          }
          d.sort((p, q) => p - q);
          dist = d; ci = [d[Math.floor(R * 0.025)], d[Math.ceil(R * 0.975) - 1]];
          $('[data-el="ab"]', root).textContent = f3(ab);
          $('[data-el="ci"]', root).textContent = `[${f3(ci[0])}, ${f3(ci[1])}]`;
          $('[data-el="z"]', root).textContent = fx(z, 2);
          const sigB = ci[0] > 0 || ci[1] < 0, sigS = Math.abs(z) > 1.96;
          const v = $('[data-el="v"]', root);
          v.className = "verdict " + (sigB ? "ok" : "mid");
          v.textContent = `Bootstrap：${sigB ? "95% CI 不含 0（顯著）" : "95% CI 含 0（不顯著）"}。Sobel：${sigS ? "|z| > 1.96（顯著）" : "|z| ≤ 1.96（不顯著）"}。` +
            (sigB !== sigS ? " ★ 兩者結論出現分歧！這正是乘積分配偏斜導致 Sobel 失準的實例。" : " 藍色區段即為 95% 信賴區間。");
          draw();
        }
        ["a", "b", "n"].forEach(k => {
          const el = $(`[data-el="${k}"]`, root);
          el.addEventListener("input", () => { $(`[data-el="${k}o"]`, root).textContent = k === "n" ? el.value : fx(+el.value, 2); });
        });
        $('[data-el="go"]', root).addEventListener("click", run);
        draw();
        root._redraw = draw;
      }
    },
    {
      id: "lab-mod",
      short: "Simple Slope & JN 圖",
      title: "互動實驗室：Simple Slopes 與 Johnson-Neyman（JN）顯著區間繪圖器",
      sub: "預設為表 9 中心化模型真實係數與變異—共變數矩陣；綠區 = X 的斜率顯著 (p < .05)",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>β₁（W=平均時 X 的斜率） <output data-el="b1o">0.405</output></label><input type="range" data-el="b1" min="-0.6" max="0.8" step="0.005" value="0.405"></div>
          <div class="ctrl"><label>β₃（交互作用係數） <output data-el="b3o">0.192</output></label><input type="range" data-el="b3" min="-0.4" max="0.4" step="0.002" value="0.192"></div>
          <div class="ctrl"><label>SE 倍率（模擬樣本變小） <output data-el="seo">1.0×</output></label><input type="range" data-el="se" min="0.5" max="3" step="0.1" value="1"></div>
        </div>
        <svg data-el="svg" viewBox="0 0 680 275" style="width:100%;height:auto" role="img" aria-label="Johnson-Neyman 圖"></svg>
        <div class="readout">
          <div class="stat-card"><div class="k">W = −1 SD 簡單斜率</div><div class="v" data-el="lo">—</div></div>
          <div class="stat-card"><div class="k">W = +1 SD 簡單斜率</div><div class="v" data-el="hi">—</div></div>
          <div class="stat-card"><div class="k">Gardner (2017) 調節型態</div><div class="v" data-el="type" style="font-size:.98rem">—</div></div>
        </div>
        <div class="verdict mid" data-el="jn"></div>
      `,
      init(root) {
        const V = { b1: 0.005016296, b3: 0.004127382, c13: -0.000845460 }, SDZ = 1.009735;
        const b1El = $('[data-el="b1"]', root), b3El = $('[data-el="b3"]', root), seEl = $('[data-el="se"]', root), svg = $('[data-el="svg"]', root);
        function draw() {
          const b1 = +b1El.value, b3 = +b3El.value, m = +seEl.value;
          $('[data-el="b1o"]', root).textContent = fx(b1, 3);
          $('[data-el="b3o"]', root).textContent = fx(b3, 3);
          $('[data-el="seo"]', root).textContent = fx(m, 1) + "×";
          const v1 = V.b1 * m * m, v3 = V.b3 * m * m, c = V.c13 * m * m, t = 1.968;
          const se = z => Math.sqrt(Math.max(v1 + 2 * z * c + z * z * v3, 0));
          const W = 680, H = 275, L = 52, R = 20, T = 20, B = 40, z0 = -3, z1 = 3;
          const pts = [];
          for (let i = 0; i <= 120; i++) {
            const z = z0 + (z1 - z0) * i / 120, s = b1 + b3 * z, e = se(z);
            pts.push([z, s, s - t * e, s + t * e]);
          }
          let ymin = Math.min(0, ...pts.map(p => p[2])), ymax = Math.max(0, ...pts.map(p => p[3]));
          const padY = (ymax - ymin) * 0.08 || 0.2; ymin -= padY; ymax += padY;
          const sx = z => L + (z - z0) / (z1 - z0) * (W - L - R);
          const sy = y => T + (ymax - y) / (ymax - ymin) * (H - T - B);
          let sig = "", inSig = false, startZ = null; const segs = [];
          pts.forEach(p => {
            const s = p[2] > 0 || p[3] < 0;
            if (s && !inSig) { inSig = true; startZ = p[0]; }
            if (!s && inSig) { inSig = false; segs.push([startZ, p[0]]); }
          });
          if (inSig) segs.push([startZ, z1]);
          segs.forEach(sg => { sig += `<rect x="${sx(sg[0])}" y="${T}" width="${sx(sg[1]) - sx(sg[0])}" height="${H - T - B}" style="fill:var(--ok-soft)"/>`; });
          const band = "M" + pts.map(p => `${sx(p[0])},${sy(p[3])}`).join(" L") + " L" + pts.slice().reverse().map(p => `${sx(p[0])},${sy(p[2])}`).join(" L") + " Z";
          const line = "M" + pts.map(p => `${sx(p[0])},${sy(p[1])}`).join(" L");
          let ticks = "";
          for (let z = -3; z <= 3; z++) {
            ticks += `<line class="ax" x1="${sx(z)}" x2="${sx(z)}" y1="${H - B}" y2="${H - B + 4}"/><text x="${sx(z)}" y="${H - B + 16}" text-anchor="middle">${z}</text>`;
          }
          const yt = [ymin, (ymin + ymax) / 2, ymax].map(y => `<text x="${L - 6}" y="${sy(y) + 4}" text-anchor="end">${fx(y, 2)}</text>`).join("");
          const obs = `<line x1="${sx(-2.68)}" x2="${sx(2.50)}" y1="${H - B - 3}" y2="${H - B - 3}" style="stroke:var(--accent);stroke-width:3"/>`;
          svg.innerHTML = sig + `<path d="${band}" style="fill:var(--primary-soft);stroke:none;opacity:.92"/>` +
            `<line class="ax" x1="${L}" x2="${W - R}" y1="${sy(0)}" y2="${sy(0)}" style="stroke:var(--bad);stroke-dasharray:4 3"/>` +
            `<path d="${line}" style="fill:none;stroke:var(--primary);stroke-width:2.2"/>` +
            `<line class="ax" x1="${L}" x2="${L}" y1="${T}" y2="${H - B}"/><line class="ax" x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}"/>` +
            ticks + yt + obs +
            `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">中心化調節變數 W（橘底線為樣本觀察範圍 [-2.68, 2.50]）</text>` +
            `<text x="12" y="${T - 4}">X 的簡單斜率</text>`;
          const lo = b1 - b3 * SDZ, hi = b1 + b3 * SDZ;
          $('[data-el="lo"]', root).textContent = fx(lo, 2) + (Math.abs(lo / se(-SDZ)) > t ? " *" : " (n.s.)");
          $('[data-el="hi"]', root).textContent = fx(hi, 2) + (Math.abs(hi / se(SDZ)) > t ? " *" : " (n.s.)");
          let ty;
          if (Math.abs(b3) < 0.01) ty = "幾乎無調節";
          else if (Math.sign(b1) === Math.sign(b3)) ty = "強化（Enhancing / 同號）";
          else ty = Math.abs(b1 / b3) < 2.8 ? "削弱並反轉（Reversing）" : "削弱／緩衝（Buffering / 異號）";
          $('[data-el="type"]', root).textContent = ty;
          $('[data-el="jn"]', root).textContent = segs.length
            ? "Johnson-Neyman 顯著區間（綠底，p < .05）：" + segs.map(s => `W ∈ [${fx(s[0], 2)}, ${s[1] >= z1 ? "+3 以上" : fx(s[1], 2)}]`).join("、") + "。注意 CI 在 W=0 最窄、兩端最寬！"
            : "在 W ∈ [-3, +3] 範圍內，X 的簡單斜率均未達顯著。";
        }
        [b1El, b3El, seEl].forEach(el => el.addEventListener("input", draw));
        draw();
        root._redraw = draw;
      }
    },
    {
      id: "lab-cind",
      short: "條件間接效果 & IMM",
      title: "互動實驗室：調節式中介之條件間接效果與 IMM（Model 7 / Model 14）",
      sub: "IMM 即條件間接效果直線的斜率（W 每增 1 單位，間接效果改變量）",
      html: () => `
        <div class="seg" data-el="seg">
          <button type="button" class="on" data-k="7">PROCESS Model 7（第一階段調節 a）</button>
          <button type="button" data-k="14">PROCESS Model 14（第二階段調節 b）</button>
        </div>
        <div class="ctrls">
          <div class="ctrl"><label>路徑 1（a₁ 或 a） <output data-el="p1o"></output></label><input type="range" data-el="p1" min="-0.6" max="0.8" step="0.01" value="0.25"></div>
          <div class="ctrl"><label>交互作用（a₃ 或 b₃） <output data-el="p3o"></output></label><input type="range" data-el="p3" min="-0.5" max="0.5" step="0.01" value="0.20"></div>
          <div class="ctrl"><label>路徑 2（b 或 b₁） <output data-el="p2o"></output></label><input type="range" data-el="p2" min="-0.6" max="0.8" step="0.01" value="0.36"></div>
        </div>
        <svg data-el="svg" viewBox="0 0 680 235" style="width:100%;height:auto" role="img" aria-label="條件間接效果圖"></svg>
        <div class="readout">
          <div class="stat-card"><div class="k" data-el="imml">IMM = a₃ × b</div><div class="v" data-el="imm">—</div></div>
          <div class="stat-card"><div class="k">W = −1 SD 間接效果</div><div class="v" data-el="lo">—</div></div>
          <div class="stat-card"><div class="k">W = +1 SD 間接效果</div><div class="v" data-el="hi">—</div></div>
        </div>
      `,
      init(root) {
        let mod = "7";
        const DEF = { "7": { p1: 0.253, p3: 0.197, p2: 0.360 }, "14": { p1: 0.35, p3: 0.18, p2: 0.40 } };
        const p1El = $('[data-el="p1"]', root), p2El = $('[data-el="p2"]', root), p3El = $('[data-el="p3"]', root), svg = $('[data-el="svg"]', root);
        function draw() {
          const p1 = +p1El.value, p2 = +p2El.value, p3 = +p3El.value;
          $('[data-el="p1o"]', root).textContent = fx(p1, 2);
          $('[data-el="p2o"]', root).textContent = fx(p2, 2);
          $('[data-el="p3o"]', root).textContent = fx(p3, 2);
          const f = w => mod === "7" ? (p1 + p3 * w) * p2 : p1 * (p2 + p3 * w);
          const imm = mod === "7" ? p3 * p2 : p1 * p3;
          $('[data-el="imml"]', root).textContent = mod === "7" ? "IMM = a₃ × b" : "IMM = a × b₃";
          $('[data-el="imm"]', root).textContent = f3(imm);
          $('[data-el="lo"]', root).textContent = f3(f(-1));
          $('[data-el="hi"]', root).textContent = f3(f(1));
          const W = 680, H = 235, L = 52, R = 20, T = 20, B = 36;
          const vals = [-2, -1, 0, 1, 2].map(f);
          let ymin = Math.min(0, ...vals), ymax = Math.max(0, ...vals);
          const pd = (ymax - ymin) * 0.12 || 0.1; ymin -= pd; ymax += pd;
          const sx = w => L + (w + 2) / 4 * (W - L - R);
          const sy = y => T + (ymax - y) / (ymax - ymin) * (H - T - B);
          const tk = [-2, -1, 0, 1, 2].map(w => `<text x="${sx(w)}" y="${H - B + 16}" text-anchor="middle">${w === 0 ? "平均" : (w > 0 ? "+" : "") + w + " SD"}</text>`).join("");
          const yt = [ymin, 0, ymax].map(y => `<text x="${L - 6}" y="${sy(y) + 4}" text-anchor="end">${fx(y, 2)}</text>`).join("");
          svg.innerHTML = `<line class="ax" x1="${L}" x2="${W - R}" y1="${sy(0)}" y2="${sy(0)}" style="stroke:var(--bad);stroke-dasharray:4 3"/>` +
            `<line class="ax" x1="${L}" x2="${L}" y1="${T}" y2="${H - B}"/>` +
            `<line x1="${sx(-2)}" y1="${sy(f(-2))}" x2="${sx(2)}" y2="${sy(f(2))}" style="stroke:var(--accent);stroke-width:2.6"/>` +
            [-1, 0, 1].map(w => `<circle cx="${sx(w)}" cy="${sy(f(w))}" r="5" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.2"/>`).join("") +
            tk + yt + `<text x="12" y="${T - 4}">條件間接效果</text><text x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">調節變數 W</text>`;
        }
        function setM(k) {
          mod = k;
          $$('[data-el="seg"] button', root).forEach(b => b.classList.toggle("on", b.dataset.k === k));
          p1El.value = DEF[k].p1; p2El.value = DEF[k].p2; p3El.value = DEF[k].p3;
          draw();
        }
        $$('[data-el="seg"] button', root).forEach(b => b.addEventListener("click", () => setM(b.dataset.k)));
        [p1El, p2El, p3El].forEach(el => el.addEventListener("input", draw));
        setM("7");
        root._redraw = draw;
      }
    },
    {
      id: "lab-mi",
      short: "ME/I ΔCFI 決策器",
      title: "互動實驗室：測量恆等性 ΔCFI 與部分恆等決策器",
      sub: "依據 Cheung & Rensvold (2002) ΔCFI ≥ −.01 與半數題項原則",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>Configural CFI</label><input type="number" data-el="c" value="0.923" step="0.001"></div>
          <div class="ctrl"><label>Metric CFI</label><input type="number" data-el="m" value="0.921" step="0.001"></div>
          <div class="ctrl"><label>Scalar CFI</label><input type="number" data-el="s" value="0.882" step="0.001"></div>
          <div class="ctrl"><label>非恆等題數 / 總題數</label><input type="text" data-el="k" value="2/9"></div>
        </div>
        <div class="verdict" data-el="out"></div>
      `,
      init(root) {
        const els = ["c", "m", "s", "k"].map(k => $(`[data-el="${k}"]`, root));
        function update() {
          const c = +els[0].value, m = +els[1].value, s = +els[2].value;
          const kk = els[3].value.split("/").map(Number);
          const dm = m - c, ds = s - m, okM = dm >= -0.01, okS = ds >= -0.01;
          let msg = `ΔCFI (Metric − Configural) = ${fx(dm, 3)}（${okM ? "度量恆等通過 ✓" : "度量恆等未過 ✗"}）。ΔCFI (Scalar − Metric) = ${fx(ds, 3)}（${okS ? "純量恆等通過 ✓" : "純量恆等未過 ✗"}）。`;
          let cls = "ok";
          if (okM && okS) {
            msg += " ✅ 完全度量與純量恆等成立：可自由比較跨組路徑係數、間接效果與潛在平均數！";
          } else if (okM) {
            const ratio = (kk.length === 2 && kk[1] > 0) ? kk[0] / kk[1] : NaN;
            if (ratio <= 0.5) {
              msg += ` ⚠️ 非恆等截距為 ${kk[0]}/${kk[1]}（≤ 50%）：請用 MEI 套件放開這些非恆等題截距建立部分純量模型（PSI），再次確認 ΔCFI ≥ −.01 後即可比較潛在平均數。`;
              cls = "mid";
            } else {
              msg += " ❌ 非恆等題超過半數（> 50%）：停止比較潛在平均數，僅能比較路徑係數與相關！";
              cls = "no";
            }
          } else {
            msg += " ❌ 度量恆等未通過：先以 MEI::CompareLoadings() 定位非恆等負荷建立部分度量模型（PMI）；若超過半數負荷不同，連路徑係數皆不宜直接比較。";
            cls = "no";
          }
          const out = $('[data-el="out"]', root);
          out.className = "verdict " + cls;
          out.textContent = msg;
        }
        els.forEach(e => e.addEventListener("input", update));
        update();
      }
    },
    {
      id: "lab-icc",
      short: "ICC & rwg(j) 計算器",
      title: "互動實驗室：ICC(1)、組人數 k 與 ICC(2)（Spearman-Brown）＋ r_wg(j) 計算器",
      sub: "拖拉組大小 k，體驗為何 bh1996 的 ICC(1)=.043 卻有 ICC(2)=.772",
      html: () => `
        <div class="ctrls">
          <div class="ctrl"><label>ICC(1)（組間變異比例） <output data-el="i1o">0.12</output></label><input type="range" data-el="i1" min="0.01" max="0.60" step="0.01" value="0.12"></div>
          <div class="ctrl"><label>每組平均人數 k <output data-el="ko">8</output></label><input type="range" data-el="k" min="2" max="80" step="1" value="8"></div>
        </div>
        <div class="readout">
          <div class="stat-card"><div class="k">ICC(2)（門檻 &gt; .70）</div><div class="v" data-el="i2">—</div></div>
          <div class="stat-card"><div class="k">要使 ICC(2) ≥ .70 至少每組</div><div class="v" data-el="need">—</div></div>
        </div>
        <div class="verdict" data-el="v"></div>
        <h4 style="margin:.4rem 0 0">組內一致性 r<sub>wg(j)</sub> 計算器</h4>
        <div class="ctrls">
          <div class="ctrl"><label>量表點數 A</label><select data-el="a"><option value="5" selected>5 點量表（σ²_EU = 2.0）</option><option value="7">7 點量表（σ²_EU = 4.0）</option></select></div>
          <div class="ctrl"><label>某團隊成員回答分數（逗號分隔）</label><input type="text" data-el="x" value="4, 4, 5, 3, 4, 4"></div>
          <div class="ctrl"><label>量表題數 j <output data-el="jo">3</output></label><input type="range" data-el="j" min="1" max="10" step="1" value="3"></div>
        </div>
        <div class="readout">
          <div class="stat-card"><div class="k">觀察組內變異 s²</div><div class="v" data-el="s">—</div></div>
          <div class="stat-card"><div class="k">隨機均勻變異 σ²<sub>EU</sub></div><div class="v" data-el="e">—</div></div>
          <div class="stat-card"><div class="k">r<sub>wg(j)</sub>（門檻 &gt; .70）</div><div class="v" data-el="r">—</div></div>
        </div>
      `,
      init(root) {
        const i1 = $('[data-el="i1"]', root), k = $('[data-el="k"]', root);
        function upIcc() {
          const v1 = +i1.value, vk = +k.value;
          $('[data-el="i1o"]', root).textContent = fx(v1, 2);
          $('[data-el="ko"]', root).textContent = vk + " 人";
          const v2 = (vk * v1) / (1 + (vk - 1) * v1);
          const need = Math.ceil((0.7 * (1 - v1)) / (v1 * 0.3));
          $('[data-el="i2"]', root).textContent = f3(v2);
          $('[data-el="need"]', root).textContent = need + " 人 / 組";
          const v = $('[data-el="v"]', root);
          v.className = "verdict " + (v2 >= 0.7 && v1 >= 0.1 ? "ok" : "mid");
          v.textContent = `${v2 >= 0.7 ? "ICC(2) ≥ .70（組平均夠可靠）" : "ICC(2) < .70（組平均信度不足，需增加每組人數）"}；ICC(1) = ${fx(v1, 2)}（${v1 > 0.12 ? "過熊老師 .12 門檻" : v1 >= 0.10 ? "達 Gordon 最低 .10，未達熊老師 .12" : "低於兩位老師門檻"}）。`;
        }
        const a = $('[data-el="a"]', root), x = $('[data-el="x"]', root), j = $('[data-el="j"]', root);
        function upRwg() {
          const A = +a.value, J = +j.value;
          $('[data-el="jo"]', root).textContent = J + " 題";
          const xs = x.value.split(/[,，\s]+/).map(Number).filter(n => !isNaN(n) && n > 0);
          if (xs.length < 2) { $('[data-el="r"]', root).textContent = "—"; return; }
          const mean = xs.reduce((p, q) => p + q, 0) / xs.length;
          const s2 = xs.reduce((p, q) => p + (q - mean) ** 2, 0) / (xs.length - 1);
          const eu = (A * A - 1) / 12;
          const raw = J === 1 ? (1 - s2 / eu) : (J * (1 - s2 / eu)) / (J * (1 - s2 / eu) + s2 / eu);
          const r = Math.max(0, Math.min(1, raw));
          $('[data-el="s"]', root).textContent = f3(s2);
          $('[data-el="e"]', root).textContent = fx(eu, 1);
          $('[data-el="r"]', root).textContent = f3(r) + (r > 0.7 ? " ✓" : " (偏低)");
        }
        [i1, k].forEach(el => el.addEventListener("input", upIcc));
        [a, x, j].forEach(el => el.addEventListener("input", upRwg));
        upIcc(); upRwg();
      }
    }
  ];

  // Also add an interactive Mplus ↔ R Syntax Translator Lab (#11)
  LAB_DEFS.push({
    id: "lab-trans",
    short: "R ↔ Mplus 語法翻譯器",
    title: "互動實驗室：常見研究架構 R (lavaan/modsem) ↔ Mplus 即時語法對照",
    sub: "選擇目標分析模型，立即並排檢視兩套軟體的標準骨架",
    html: () => `
      <div class="ctrl"><label>選擇模型類型</label>
        <select data-el="sel">
          <option value="cfa">1. 驗證性因素分析（CFA）</option>
          <option value="med">2. 中介模型（保留直接效果 c' + 間接效果）</option>
          <option value="lms">3. 潛在交互作用（LMS / XWITH）</option>
          <option value="m7">4. 調節式中介（PROCESS Model 7 + IMM）</option>
          <option value="msem">5. 多層次跨層調節（隨機斜率）</option>
        </select>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.8rem">
        <div><div class="code-head"><span>R（lavaan / modsem）</span><button type="button" class="copy-btn">複製</button></div><pre><code data-el="rc"></code></pre></div>
        <div><div class="code-head"><span>Mplus</span><button type="button" class="copy-btn">複製</button></div><pre><code data-el="mc"></code></pre></div>
      </div>
    `,
    init(root) {
      const D = {
        cfa: [
          `m <- 'F1 =~ x1 + x2 + x3\n      F2 =~ y1 + y2 + y3'\nfit <- cfa(m, data = d, estimator = "MLR")\nsummary(fit, fit.measures = TRUE, standardized = TRUE)`,
          `ANALYSIS: ESTIMATOR = MLR;\nMODEL:    F1 BY x1-x3;\n          F2 BY y1-y3;\nOUTPUT:   SAMPSTAT STDYX MODINDICES(10);`
        ],
        med: [
          `m <- 'M ~ a*X\n      Y ~ b*M + c*X\n      ind := a*b'\nfit <- sem(m, data = d, se = "bootstrap", bootstrap = 5000)\nparameterEstimates(fit, boot.ci.type = "bca.simple")`,
          `ANALYSIS: ESTIMATOR = ML; BOOTSTRAP = 5000;\nMODEL:    M ON X (a); Y ON M (b) X (c);\nMODEL CONSTRAINT:\n          NEW(ind); ind = a*b;\nOUTPUT:   CINTERVAL(BCBOOTSTRAP);`
        ],
        lms: [
          `library(modsem)\nm <- 'X =~ x1+x2+x3; Z =~ z1+z2+z3; Y =~ y1+y2+y3\n      Y ~ X + Z + X:Z'\nest <- modsem(m, data = d, method = "lms") # 或 "qml" / "sam"`,
          `ANALYSIS: TYPE = RANDOM; ALGORITHM = INTEGRATION;\nMODEL:    X BY x1-x3; Z BY z1-z3; Y BY y1-y3;\n          XZ | X XWITH Z;\n          Y ON X Z XZ;`
        ],
        m7: [
          `m7 <- 'M ~ a1*X + a2*W + a3*XW\n       Y ~ b*M + c*X\n       imm := a3*b'\nsem(m7, data = d, se = "bootstrap", bootstrap = 5000)`,
          `DEFINE:   CENTER X W (GRANDMEAN); XW = X*W;\nMODEL:    M ON X (a1) W (a2) XW (a3);\n          Y ON M (b) X (c);\nMODEL CONSTRAINT: NEW(imm); imm = a3*b;`
        ],
        msem: [
          `library(lme4)\nd$X_cwc <- d$X - ave(d$X, d$GRP)\nlmer(Y ~ X_cwc * Z_gm + (1 + X_cwc | GRP), data = d)`,
          `VARIABLE: CLUSTER = GRP; WITHIN = X; BETWEEN = Z;\nDEFINE:   CENTER X (GROUPMEAN); CENTER Z (GRANDMEAN);\nANALYSIS: TYPE = TWOLEVEL RANDOM; ESTIMATOR = MLR;\nMODEL:\n  %WITHIN%  s | Y ON X;\n  %BETWEEN% Y ON Z; s ON Z; Y WITH s;`
        ]
      };
      const sel = $('[data-el="sel"]', root), rc = $('[data-el="rc"]', root), mc = $('[data-el="mc"]', root);
      function update() { const [r, m] = D[sel.value]; rc.textContent = r; mc.textContent = m; }
      sel.addEventListener("change", update);
      update();
    }
  });

  const LAB_MAP = Object.fromEntries(LAB_DEFS.map(l => [l.id, l]));

  function mountLab(container, labId) {
    const def = LAB_MAP[labId];
    if (!def || !container) return;
    container.innerHTML = `<div class="lab"><div class="lab-h"><span>🧪 ${def.title}</span><small>${def.sub}</small></div><div class="lab-b">${def.html()}</div></div>`;
    const box = $(".lab", container);
    def.init(box);
    bindCopyButtons(box);
  }

  /* ========================================================================
     SHARED INTERACTIVE HELPERS
     ======================================================================== */
  function bindCopyButtons(root = document) {
    $$(".copy-btn", root).forEach(btn => {
      if (btn._bound) return;
      btn._bound = true;
      btn.addEventListener("click", () => {
        const pre = btn.closest(".code-head").nextElementSibling;
        const txt = pre ? pre.innerText : "";
        const done = () => { btn.textContent = "✓ 已複製"; setTimeout(() => { btn.textContent = "複製"; }, 1300); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(done).catch(() => fallbackCopy(txt, done));
        } else { fallbackCopy(txt, done); }
      });
    });
  }

  function fallbackCopy(txt, cb) {
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); cb(); } catch (e) {}
    ta.remove();
  }

  function bindImplTabs(root = document) {
    $$(".impl-box", root).forEach(box => {
      const btns = $$(".impl-head .seg button", box).filter(b => b.style.display !== "none");
      const panes = $$(".impl-body [data-pane]", box);
      const show = k => {
        btns.forEach(b => b.classList.toggle("on", b.dataset.tab === k));
        panes.forEach(p => { p.hidden = p.dataset.pane !== k; });
      };
      btns.forEach(b => b.addEventListener("click", () => show(b.dataset.tab)));
      if (btns[0]) show(btns[0].dataset.tab);
    });
  }

  function bindPanesWidget(root = document) {
    const PANES = {
      src: "左上 Source 編輯器：撰寫與儲存 .R 腳本的主戰場。永遠把分析寫在這裡，按 Ctrl+Enter 送到 Console 執行，才能完整留存研究紀錄與重現性。",
      env: "右上 Environment / History：檢視目前記憶體中的資料框與模型物件（點資料框可像 Excel 預覽）；History 記錄執行過的指令。",
      con: "左下 Console 主控台：R 實際執行運算與輸出結果的地方。提示符 > 表示就緒；若出現 + 表示括號或引號還沒關好（按 Esc 取消）。",
      files: "右下 Files / Plots / Packages / Help：檔案瀏覽、高解析圖表匯出（Plots → Export）、套件清單與 ?函式 官方文件。"
    };
    $$("[data-panes-widget]", root).forEach(w => {
      const out = w.nextElementSibling;
      const btns = $$("button", w);
      const show = k => {
        btns.forEach(b => b.classList.toggle("on", b.dataset.paneKey === k));
        if (out) out.textContent = PANES[k];
      };
      btns.forEach(b => b.addEventListener("click", () => show(b.dataset.paneKey)));
      show("src");
    });
  }

  function bindInlineMcqs(root = document) {
    $$("[data-inline-mcq]", root).forEach(card => {
      const ans = +card.dataset.ans;
      const opts = $$(".mcq-opt", card);
      const fb = $(".mcq-fb", card);
      opts.forEach((o, i) => {
        o.addEventListener("click", () => {
          opts.forEach(x => x.classList.remove("right", "wrong"));
          o.classList.add(i === ans ? "right" : "wrong");
          if (i !== ans) opts[ans].classList.add("right");
          if (fb) fb.hidden = false;
        });
      });
    });
  }

  /* ========================================================================
     HANDBOOK VIEW
     ======================================================================== */
  function renderRail() {
    const rail = $("#chapter-rail-list");
    const mobileSel = $("#mobile-chapter-select");
    const filter = state.railFilter;

    const filtered = CHAPTERS.filter(c => {
      if (filter === "all") return true;
      if (filter === "bookmarked") return state.bookmarks.has(c.id);
      return c.level === filter;
    });

    const groups = [];
    const seen = new Map();
    filtered.forEach(c => {
      if (!seen.has(c.group)) {
        seen.set(c.group, []);
        groups.push(c.group);
      }
      seen.get(c.group).push(c);
    });

    if (!filtered.length) {
      rail.innerHTML = `<div class="supp-box" style="font-size:.84rem">目前篩選條件無章節（可先在章節右上角點擊「⭐ 收藏」）。</div>`;
    } else {
      rail.innerHTML = groups.map(g => {
        const items = seen.get(g).map(c => {
          const active = c.id === state.chapterId ? "active" : "";
          const marks = (state.done.has(c.id) ? "✅" : "") + (state.bookmarks.has(c.id) ? "⭐" : "");
          return `<button type="button" class="rail-btn ${active}" data-ch-id="${c.id}">
            <span class="rail-num">${esc(c.num)}</span>
            <span>${esc(c.title.replace(/：.*$/, ""))}</span>
            <span class="rail-marks">${marks}</span>
          </button>`;
        }).join("");
        return `<div class="rail-group-label">${esc(g)}</div>${items}`;
      }).join("");
    }

    $$(".rail-btn", rail).forEach(b => b.addEventListener("click", () => openChapter(b.dataset.chId)));

    mobileSel.innerHTML = CHAPTERS.map(c =>
      `<option value="${c.id}" ${c.id === state.chapterId ? "selected" : ""}>${c.num} · ${esc(c.title)}</option>`
    ).join("");
  }

  function renderChapter() {
    const ch = CHAPTERS.find(c => c.id === state.chapterId) || CHAPTERS[0];
    if (!ch) return;
    state.chapterId = ch.id;
    store.set("chapterId", ch.id);

    const idx = CHAPTERS.findIndex(c => c.id === ch.id);
    const isDone = state.done.has(ch.id);
    const isBm = state.bookmarks.has(ch.id);

    const relatedPapers = (ch.papers || []).map(pid => PAPER_MAP[pid]).filter(Boolean);
    const papersHtml = relatedPapers.length ? `
      <div class="ch-papers-strip">
        <h3>📎 本章推薦文獻白話深度導讀（點擊展開白話案例與課堂延伸，也可直達論文原文）</h3>
        <div class="paper-guide-list">
          ${relatedPapers.map(p => renderPaperAccordion(p)).join("")}
        </div>
      </div>` : "";

    const stage = $("#chapter-stage");
    stage.innerHTML = `
      <div class="ch-header">
        <div class="ch-meta-row">
          <div class="ch-badges">
            <span class="ch-num-badge">CH ${esc(ch.num)}</span>
            <span class="lv-chip ${ch.level}">${esc(ch.levelLabel)}</span>
            <span class="badge">${esc(ch.group)}</span>
          </div>
          <div class="ch-actions">
            <button type="button" class="tool-btn ${isBm ? "active" : ""}" id="ch-bm-btn">${isBm ? "⭐ 已收藏" : "☆ 收藏"}</button>
            <button type="button" class="tool-btn" id="ch-print-btn" title="列印或另存 PDF">🖨️ 列印/PDF</button>
          </div>
        </div>
        <h2 class="ch-title">${esc(ch.title)}<span class="ch-en">${esc(ch.en)}</span></h2>
        <p class="ch-source">${esc(ch.source)}</p>
      </div>
      <div class="chapter-body">${ch.body}</div>
      ${papersHtml}
      <div class="ch-done-row">
        <label class="done-label"><input type="checkbox" id="ch-done-chk" ${isDone ? "checked" : ""}> 我已精讀並掌握本章核心概念與實作</label>
        <span style="font-size:.82rem;color:var(--muted)">進度自動儲存於本機瀏覽器</span>
      </div>
    `;

    // Hydrate interactive pieces inside chapter
    $$("[data-lab]", stage).forEach(el => mountLab(el, el.dataset.lab));
    $$("[data-jump-ch]", stage).forEach(el => el.addEventListener("click", () => openChapter(el.dataset.jumpCh)));
    $$("[data-paper]", stage).forEach(el => el.addEventListener("click", () => openPaperModal(el.dataset.paper)));
    bindImplTabs(stage);
    bindPanesWidget(stage);
    bindCopyButtons(stage);
    bindInlineMcqs(stage);

    $("#ch-bm-btn").addEventListener("click", () => {
      if (state.bookmarks.has(ch.id)) state.bookmarks.delete(ch.id); else state.bookmarks.add(ch.id);
      store.set("bookmarks", [...state.bookmarks]);
      renderChapter();
      renderRail();
    });
    $("#ch-print-btn").addEventListener("click", () => window.print());
    $("#ch-done-chk").addEventListener("change", e => {
      if (e.target.checked) state.done.add(ch.id); else state.done.delete(ch.id);
      store.set("done", [...state.done]);
      updateProgressUI();
      renderRail();
    });

    // Update pager
    const prevBtn = $("#prev-chapter-btn"), nextBtn = $("#next-chapter-btn");
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= CHAPTERS.length - 1;
    prevBtn.textContent = idx > 0 ? `← ${CHAPTERS[idx - 1].num} ${CHAPTERS[idx - 1].title.slice(0, 14)}…` : "← 已是第一章";
    nextBtn.textContent = idx < CHAPTERS.length - 1 ? `${CHAPTERS[idx + 1].num} ${CHAPTERS[idx + 1].title.slice(0, 14)}… →` : "已是最終章 →";
    prevBtn.onclick = () => { if (idx > 0) openChapter(CHAPTERS[idx - 1].id); };
    nextBtn.onclick = () => { if (idx < CHAPTERS.length - 1) openChapter(CHAPTERS[idx + 1].id); };

    renderRail();
  }

  function openChapter(chId) {
    switchView("handbook");
    state.chapterId = chId;
    renderChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     INTERACTIVE LABS HUB VIEW
     ======================================================================== */
  let labsBuilt = false;
  function renderLabsHub() {
    if (labsBuilt) return;
    labsBuilt = true;
    const bar = $("#labs-jump-bar");
    const grid = $("#labs-hub-container");
    bar.innerHTML = LAB_DEFS.map(l => `<button type="button" class="chip-btn" data-jump-lab="hub-${l.id}">🧪 ${esc(l.short)}</button>`).join("");
    grid.innerHTML = LAB_DEFS.map(l => `<div id="hub-${l.id}" data-hub-lab="${l.id}"></div>`).join("");
    $$("[data-hub-lab]", grid).forEach(el => mountLab(el, el.dataset.hubLab));
    $$("[data-jump-lab]", bar).forEach(b => b.addEventListener("click", () => {
      const target = document.getElementById(b.dataset.jumpLab);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }

  /* ========================================================================
     LITERATURE LIBRARY VIEW & MODAL (WITH DEEP PLAIN-LANGUAGE PAPER GUIDES)
     ======================================================================== */
  function renderPaperGuideBlocks(p) {
    const g = PAPER_GUIDES[p.id];
    if (g) {
      return `
        <div class="pg-block hook"><div class="pg-block-label">💡 一句話看懂這篇論文</div><div>${g.hook}</div></div>
        <div class="pg-block"><div class="pg-block-label">🎯 解決什麼研究痛點？</div><div>${g.pain}</div></div>
        <div class="pg-example"><div class="pg-block-label">🔎 白話案例與原文重點實例</div><div>${g.example}</div></div>
        <div class="pg-block deep"><div class="pg-block-label">🎓 課堂延伸與實戰應用（補足課堂未細講之處）</div><div>${g.beyond}</div></div>
      `;
    }
    return `
      <div class="pg-block hook"><div class="pg-block-label">💡 核心研究問題</div><div>${esc(p.question)}</div></div>
      <div class="pg-block"><div class="pg-block-label">🔎 關鍵方法發現</div><div>${p.findings}</div></div>
      <div class="pg-block deep"><div class="pg-block-label">🎓 課程定位與應用建議</div><div>${esc(p.takeaway)}</div></div>
    `;
  }

  function renderPaperAccordion(p) {
    const g = PAPER_GUIDES[p.id];
    return `
      <details class="paper-guide-acc">
        <summary>
          <div class="pg-head-left">
            <div class="pg-cite">${esc(p.cite)} ${sourceBadge(p.source)} ${g ? `<span class="badge" style="background:var(--ok-soft);color:var(--ok)">✨ 白話深度導讀</span>` : ""}</div>
            <div class="pg-hook">${g ? g.hook : esc(p.title)}</div>
          </div>
          <span class="pg-toggle-hint">📖 展開導讀 ▾</span>
        </summary>
        <div class="pg-body">
          <div style="font-size:.84rem;color:var(--muted)"><strong>${esc(p.title)}</strong> — <em>${esc(p.journal)}</em></div>
          ${renderPaperGuideBlocks(p)}
          <div class="mp-links" style="margin-top:.2rem">
            ${p.doi ? `<a class="ext-link" href="${esc(p.doi)}" target="_blank" rel="noopener">🔗 DOI 原文 ↗</a>` : ""}
            <a class="ext-link sec" href="${paperScholarUrl(p)}" target="_blank" rel="noopener">🎓 Google Scholar ↗</a>
            <button type="button" class="ext-link sec" data-paper="${p.id}">🔎 完整視窗檢視</button>
          </div>
        </div>
      </details>
    `;
  }

  function initPapersView() {
    const topics = [...new Set(PAPERS.map(p => p.topic))];
    $("#paper-topic-filter").innerHTML = `<option value="all">全部主題（${topics.length} 類）</option>` +
      topics.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
    ["#paper-search", "#paper-topic-filter", "#paper-source-filter", "#paper-type-filter"].forEach(sel => {
      $(sel).addEventListener("input", renderPapersGrid);
      $(sel).addEventListener("change", renderPapersGrid);
    });
    renderPapersGrid();
  }

  function renderPapersGrid() {
    const q = ($("#paper-search").value || "").trim().toLowerCase();
    const tp = $("#paper-topic-filter").value;
    const src = $("#paper-source-filter").value;
    const ty = $("#paper-type-filter").value;

    const list = PAPERS.filter(p => {
      if (tp !== "all" && p.topic !== tp) return false;
      if (src !== "all" && p.source !== src && !(src === "gordon" && (p.source === "dec2026" || p.source === "both")) && !(src === "hsiung" && p.source === "both")) return false;
      if (ty !== "all" && p.type !== ty) return false;
      if (q) {
        const g = PAPER_GUIDES[p.id];
        const gTxt = g ? `${g.hook} ${g.pain} ${g.example} ${g.beyond}` : "";
        const hay = `${p.cite} ${p.title} ${p.journal} ${p.topic} ${p.question} ${p.findings} ${p.takeaway} ${gTxt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const guidedCount = list.filter(p => !!PAPER_GUIDES[p.id]).length;
    $("#paper-count-label").textContent = `顯示 ${list.length} / ${PAPERS.length} 篇課程核心文獻（其中 ${guidedCount} 篇附✨白話深度導讀）`;
    const grid = $("#papers-grid");
    if (!list.length) {
      grid.innerHTML = `<div class="supp-box">找不到符合條件的文獻，請嘗試清除搜尋或調整篩選器。</div>`;
      return;
    }
    grid.innerHTML = list.map(p => {
      const g = PAPER_GUIDES[p.id];
      return `
      <article class="paper-card" id="paper-card-${p.id}">
        <div class="paper-top">
          <h3 class="paper-cite-key">${esc(p.cite)}</h3>
          <div class="paper-tags">
            ${g ? `<span class="badge" style="background:var(--ok-soft);color:var(--ok)">✨ 白話深度導讀</span>` : ""}
            ${sourceBadge(p.source)}
            <span class="badge">${esc(typeLabel(p.type))}</span>
          </div>
        </div>
        <div class="paper-full-cite"><strong>${esc(p.title)}</strong><br><em>${esc(p.journal)}</em></div>
        ${g ? `
          <div class="pg-block hook" style="margin:.45rem 0 .5rem"><div class="pg-block-label">💡 一句話白話精髓</div><div>${g.hook}</div></div>
          <details class="paper-guide-acc" style="margin:0 0 .65rem">
            <summary style="padding:.52rem .75rem;font-size:.86rem">
              <span>📖 展開白話深度導讀（痛點・原文實例・課堂延伸）</span>
              <span class="pg-toggle-hint">▾</span>
            </summary>
            <div class="pg-body">
              <div class="pg-block"><div class="pg-block-label">🎯 解決什麼研究痛點？</div><div>${g.pain}</div></div>
              <div class="pg-example"><div class="pg-block-label">🔎 白話案例與原文重點實例</div><div>${g.example}</div></div>
              <div class="pg-block deep"><div class="pg-block-label">🎓 課堂延伸與實戰應用</div><div>${g.beyond}</div></div>
            </div>
          </details>
        ` : `
          <dl class="paper-dl">
            <dt>核心問題</dt><dd>${esc(p.question)}</dd>
            <dt>重點發現</dt><dd>${p.findings}</dd>
            <dt>課程定位</dt><dd>${esc(p.takeaway)}</dd>
          </dl>
        `}
        <div class="paper-actions">
          <button type="button" class="ext-link sec" data-paper="${p.id}">🔎 完整導讀視窗</button>
          ${p.doi ? `<a class="ext-link" href="${esc(p.doi)}" target="_blank" rel="noopener">🔗 DOI / 期刊原文 ↗</a>` : ""}
          <a class="ext-link sec" href="${paperScholarUrl(p)}" target="_blank" rel="noopener">🎓 Google Scholar ↗</a>
          ${(p.chapters || []).map(cid => {
            const c = CHAPTERS.find(x => x.id === cid);
            return c ? `<button type="button" class="ext-link sec" data-jump-ch="${cid}">📖 Ch ${esc(c.num)}</button>` : "";
          }).join("")}
        </div>
      </article>
    `;
    }).join("");

    $$("[data-jump-ch]", grid).forEach(b => b.addEventListener("click", () => openChapter(b.dataset.jumpCh)));
    $$("[data-paper]", grid).forEach(b => b.addEventListener("click", () => openPaperModal(b.dataset.paper)));
  }

  function openPaperModal(pid) {
    const p = PAPER_MAP[pid];
    if (!p) return;
    const g = PAPER_GUIDES[p.id];
    $("#paper-modal-title").textContent = p.cite;
    $("#paper-modal-body").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.65rem">
        ${g ? `<span class="badge" style="background:var(--ok-soft);color:var(--ok)">✨ 白話深度導讀</span>` : ""}
        ${sourceBadge(p.source)} <span class="badge">${esc(p.topic)}</span> <span class="badge">${esc(typeLabel(p.type))}</span>
      </div>
      <p style="margin:0 0 .35rem;font-weight:700">${esc(p.title)}</p>
      <p style="margin:0 0 .9rem;color:var(--muted);font-style:italic;font-size:.9rem">${esc(p.journal)}</p>
      <div style="display:grid;gap:.65rem;margin-bottom:1rem">
        ${renderPaperGuideBlocks(p)}
      </div>
      ${g ? `
        <details style="margin-bottom:1rem;font-size:.86rem;color:var(--ink-soft)">
          <summary style="cursor:pointer;font-weight:600;color:var(--muted)">📋 查看精簡方法摘要與統計指標</summary>
          <dl class="paper-dl" style="gap:.4rem .8rem;margin-top:.5rem">
            <dt>核心問題</dt><dd>${esc(p.question)}</dd>
            <dt>關鍵發現</dt><dd>${p.findings}</dd>
            <dt>授課/研究</dt><dd>${esc(p.takeaway)}</dd>
          </dl>
        </details>
      ` : ""}
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;padding-top:.8rem;border-top:1px solid var(--line)">
        ${p.doi ? `<a class="ext-link" href="${esc(p.doi)}" target="_blank" rel="noopener">🔗 前往 DOI 原文 ↗</a>` : ""}
        <a class="ext-link sec" href="${paperScholarUrl(p)}" target="_blank" rel="noopener">🎓 在 Google Scholar 檢索 ↗</a>
        <button type="button" class="ext-link sec" id="modal-goto-lib">📚 在文獻庫中檢視</button>
      </div>
    `;
    $("#paper-modal").hidden = false;
    $("#modal-goto-lib").onclick = () => {
      $("#paper-modal").hidden = true;
      switchView("papers");
      $("#paper-search").value = p.cite.split("(")[0].trim();
      renderPapersGrid();
    };
  }

  /* ========================================================================
     CODE VAULT VIEW
     ======================================================================== */
  function initCodeVault() {
    $("#syntax-cheatsheet").innerHTML = `
      <h3 style="margin:0 0 .5rem;font-size:1.08rem">⚡ R（<code>lavaan / modsem</code>）↔ Mplus 核心語法速查對照表</h3>
      <div class="table-wrap" style="margin:.4rem 0 0"><table>
        <thead><tr><th>分析概念</th><th>R 語法</th><th>Mplus 語法</th><th>關鍵備註</th></tr></thead>
        <tbody>
          ${CHEATSHEET.map(r => `<tr><td><strong>${esc(r.concept)}</strong></td><td><code>${esc(r.r)}</code></td><td><code>${esc(r.mplus)}</code></td><td style="font-size:.84rem;color:var(--muted)">${esc(r.note)}</td></tr>`).join("")}
        </tbody>
      </table></div>
    `;
    const cats = [...new Set(CODE_TEMPLATES.map(c => c.category))];
    $("#code-cat-filter").innerHTML = `<option value="all">全部類別</option>` + cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    ["#code-search", "#code-lang-filter", "#code-cat-filter"].forEach(s => {
      $(s).addEventListener("input", renderCodeVault);
      $(s).addEventListener("change", renderCodeVault);
    });
    $$("#code-subtabs .seg-btn").forEach(b => b.addEventListener("click", () => {
      switchCodeSubtab(b.dataset.ctab);
    }));
    renderMplusGuide();
    renderCodeVault();
  }

  function switchCodeSubtab(tab) {
    $$("#code-subtabs .seg-btn").forEach(b => b.classList.toggle("active", b.dataset.ctab === tab));
    $("#code-vault-pane").hidden = tab !== "vault";
    $("#code-filter-bar").hidden = tab !== "vault";
    $("#mplus-guide-pane").hidden = tab !== "mplus-guide";
  }

  function renderMplusGuide() {
    const pane = $("#mplus-guide-pane");
    if (!pane || !MPLUS_GUIDE) return;
    pane.innerHTML = `
      <div class="chapter-stage" style="margin-bottom:1.25rem">
        <h3 style="margin-top:0">1️⃣ Mplus 六大不可違反的語法鐵則（防踩坑清單）</h3>
        <ol class="steps-list">
          ${MPLUS_GUIDE.rules.map(r => `<li><div>${r}</div></li>`).join("")}
        </ol>

        <h3>2️⃣ Mplus 九大核心符號語意與常見陷阱全解</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>符號</th><th>英文與意義</th><th>範例語法</th><th>精解與常見地雷</th></tr></thead>
          <tbody>
            ${MPLUS_GUIDE.symbols.map(s => `
              <tr>
                <td><strong style="font-family:var(--f-mono);color:var(--primary)">${esc(s.sym)}</strong></td>
                <td><strong>${esc(s.name)}</strong></td>
                <td><code>${esc(s.syntax)}</code></td>
                <td>${esc(s.meaning)}<br><span style="color:var(--warn);font-size:.84rem">⚠️ ${esc(s.pitfall)}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table></div>

        <h3>3️⃣ 熊欣華教授 Mplus Models 1–11 完整進階階梯（從描述統計到跨層調節）</h3>
        <p style="color:var(--ink-soft)">每個模型皆清楚標示「與前一模型的關鍵語法差異」及逐行判讀重點，可直接對照複習或改寫為論文語法：</p>
        <div class="mplus-model-grid">
          ${MPLUS_GUIDE.hsiungModels.map(m => `
            <div class="mplus-model-card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.4rem;margin-bottom:.4rem">
                <h4 style="margin:0;color:var(--primary)">${esc(m.num)} · ${esc(m.name)}</h4>
                <span class="badge ${m.level === "多層次" ? "both" : "hsiung"}">${esc(m.level)}</span>
              </div>
              <p style="margin:0 0 .5rem;font-size:.88rem;color:var(--ink-soft)"><strong>關鍵差異與目的：</strong>${esc(m.diff)}</p>
              <div class="code-head"><span>Mplus .inp 完整語法</span><button type="button" class="copy-btn">複製</button></div>
              <pre><code>${esc(m.code)}</code></pre>
              <div class="verdict ok" style="font-size:.86rem">💡 <strong>語法判讀重點：</strong>${esc(m.notes)}</div>
            </div>
          `).join("")}
        </div>

        <h3>4️⃣ Mplus 常見報錯（ERROR / WARNING）排錯急救表</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>常見報錯 / 異常現象</th><th>根本原因</th><th>立即解法</th></tr></thead>
          <tbody>
            ${MPLUS_GUIDE.errors.map(e => `
              <tr>
                <td><code style="color:var(--bad)">${esc(e.err)}</code></td>
                <td>${esc(e.cause)}</td>
                <td><strong>${esc(e.fix)}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table></div>
      </div>
    `;
    bindCopyButtons(pane);
  }

  function renderMplusExplain(list) {
    if (!list || !list.length) return "";
    return `<div class="mplus-explain-box">
      <div class="mplus-explain-title">📘 Mplus 逐行語法說明</div>
      <ul class="mplus-explain-list">
        ${list.map(x => `<li><code>${esc(x.line)}</code><span>${esc(x.explain)}</span></li>`).join("")}
      </ul>
    </div>`;
  }

  function renderCodeVault() {
    const q = ($("#code-search").value || "").trim().toLowerCase();
    const lang = $("#code-lang-filter").value;
    const cat = $("#code-cat-filter").value;

    const list = CODE_TEMPLATES.filter(t => {
      if (cat !== "all" && t.category !== cat) return false;
      if (lang === "dual" && t.lang !== "dual") return false;
      if (lang === "r" && !t.rCode) return false;
      if (lang === "mplus" && !t.mplusCode) return false;
      if (q) {
        const hay = `${t.title} ${t.category} ${t.desc} ${t.rCode || ""} ${t.mplusCode || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const wrap = $("#code-vault-list");
    if (!list.length) { wrap.innerHTML = `<div class="supp-box">無符合條件之語法範本。</div>`; return; }
    wrap.innerHTML = list.map(t => {
      const ch = CHAPTERS.find(c => c.id === t.chapter);
      const hasBoth = t.rCode && t.mplusCode;
      return `
        <article class="code-card">
          <div class="code-card-head">
            <h3 class="code-card-title">${esc(t.title)}</h3>
            <div style="display:flex;gap:.4rem;align-items:center;flex-wrap:wrap">
              <span class="badge gordon">${esc(t.category)}</span>
              ${ch ? `<button type="button" class="ext-link sec" data-jump-ch="${ch.id}">📖 Ch ${esc(ch.num)}</button>` : ""}
            </div>
          </div>
          <div class="code-card-body">
            <p class="code-card-desc">${esc(t.desc)}</p>
            ${hasBoth ? `
              <div class="impl-box" style="margin:.4rem 0 0">
                <div class="impl-head">
                  <b>切換語法版本</b>
                  <div class="seg">
                    <button type="button" class="on" data-tab="r">R 語法</button>
                    <button type="button" data-tab="m">Mplus 語法</button>
                  </div>
                </div>
                <div class="impl-body">
                  <div data-pane="r"><div class="code-head"><span>R Script</span><button type="button" class="copy-btn">複製</button></div><pre><code>${esc(t.rCode)}</code></pre></div>
                  <div data-pane="m" hidden><div class="code-head"><span>Mplus .inp</span><button type="button" class="copy-btn">複製</button></div><pre><code>${esc(t.mplusCode)}</code></pre>${renderMplusExplain(t.mplusExplain)}</div>
                </div>
              </div>
            ` : `
              <div class="code-head"><span>${t.rCode ? "R Script" : "Mplus .inp"}</span><button type="button" class="copy-btn">複製</button></div>
              <pre><code>${esc(t.rCode || t.mplusCode)}</code></pre>
              ${t.mplusExplain ? renderMplusExplain(t.mplusExplain) : ""}
            `}
          </div>
        </article>
      `;
    }).join("");

    bindImplTabs(wrap);
    bindCopyButtons(wrap);
    $$("[data-jump-ch]", wrap).forEach(b => b.addEventListener("click", () => openChapter(b.dataset.jumpCh)));
  }

  /* ========================================================================
     BILINGUAL GLOSSARY VIEW
     ======================================================================== */
  function initGlossary() {
    const cats = [...new Set(GLOSSARY.map(g => g.cat))];
    $("#glossary-cat-filter").innerHTML = `<option value="all">全部分類（${cats.length} 類）</option>` + cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    const letters = ["ALL", ...[...new Set(GLOSSARY.map(g => g.en[0].toUpperCase()))].sort()];
    $("#glossary-alpha-bar").innerHTML = letters.map(L => `<button type="button" class="chip-btn ${L === "ALL" ? "active" : ""}" data-alpha="${L}">${L === "ALL" ? "全部" : L}</button>`).join("");
    $$("[data-alpha]", $("#glossary-alpha-bar")).forEach(b => b.addEventListener("click", () => {
      state.glossaryAlpha = b.dataset.alpha;
      $$("[data-alpha]", $("#glossary-alpha-bar")).forEach(x => x.classList.toggle("active", x.dataset.alpha === state.glossaryAlpha));
      renderGlossary();
    }));
    $("#glossary-search").addEventListener("input", renderGlossary);
    $("#glossary-cat-filter").addEventListener("change", renderGlossary);
    renderGlossary();
  }

  function renderGlossary() {
    const q = ($("#glossary-search").value || "").trim().toLowerCase();
    const cat = $("#glossary-cat-filter").value;
    const alpha = state.glossaryAlpha;
    const list = GLOSSARY.filter(g => {
      if (cat !== "all" && g.cat !== cat) return false;
      if (alpha !== "ALL" && g.en[0].toUpperCase() !== alpha) return false;
      if (q) {
        const hay = `${g.en} ${g.abbr} ${g.zh} ${g.def} ${g.cat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.en.localeCompare(b.en));

    $("#glossary-count-label").textContent = `顯示 ${list.length} / ${GLOSSARY.length} 個專有名詞`;
    $("#glossary-table-wrap").innerHTML = list.length ? `<table>
      <thead><tr><th>English 原文</th><th>縮寫</th><th>繁體中文</th><th>核心定義與實務門檻</th><th>分類</th><th>章節</th></tr></thead>
      <tbody>
        ${list.map(g => {
          const ch = CHAPTERS.find(c => c.id === g.ch);
          return `<tr>
            <td><strong>${esc(g.en)}</strong></td>
            <td style="font-family:var(--f-mono);font-size:.82rem">${esc(g.abbr)}</td>
            <td><strong>${esc(g.zh)}</strong></td>
            <td>${esc(g.def)}</td>
            <td><span class="badge">${esc(g.cat)}</span></td>
            <td>${ch ? `<button type="button" class="ext-link sec" data-jump-ch="${ch.id}">Ch ${esc(ch.num)}</button>` : "—"}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table>` : `<div style="padding:1rem;color:var(--muted)">找不到相符術語。</div>`;

    $$("[data-jump-ch]", $("#glossary-table-wrap")).forEach(b => b.addEventListener("click", () => openChapter(b.dataset.jumpCh)));
  }

  /* ========================================================================
     QUIZZES & FLASHCARDS VIEW
     ======================================================================== */
  function initQuizzes() {
    const totalQs = QUIZ_SETS.reduce((s, set) => s + set.questions.length, 0);
    $("#cnt-quizzes").textContent = totalQs;

    const bank = $("#quiz-bank-pane");
    bank.innerHTML = QUIZ_SETS.map(set => `
      <div class="chapter-stage" style="margin-bottom:1.25rem;padding:1.3rem 1.5rem">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem">
          <h3 style="margin:0;font-size:1.15rem">${esc(set.title)}</h3>
          <span class="badge gordon">${esc(set.badge)}</span>
        </div>
        ${set.questions.map((q, qi) => renderMcqCard(q, qi + 1)).join("")}
      </div>
    `).join("");
    bindQuizCards(bank);

    const fcPane = $("#quiz-flashcards-pane");
    fcPane.innerHTML = `
      <div style="margin-bottom:.85rem;display:flex;gap:.5rem;flex-wrap:wrap">
        <button type="button" class="btn" id="fc-open-all">全部翻開檢視</button>
        <button type="button" class="btn" id="fc-close-all">全部蓋上測驗</button>
      </div>
      <div class="flashcard-grid">
        ${FLASHCARDS.map(f => `
          <button type="button" class="flashcard">
            <span class="fc-meta">${esc(f.tag)} · 點擊翻卡</span>
            <span class="fc-front">${esc(f.front)}</span>
            <span class="fc-back">${esc(f.back)}</span>
          </button>
        `).join("")}
      </div>
    `;
    $$(".flashcard", fcPane).forEach(b => b.addEventListener("click", () => b.classList.toggle("open")));
    $("#fc-open-all").onclick = () => $$(".flashcard", fcPane).forEach(b => b.classList.add("open"));
    $("#fc-close-all").onclick = () => $$(".flashcard", fcPane).forEach(b => b.classList.remove("open"));

    $$("#quiz-subtabs .seg-btn").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.qtab;
      $$("#quiz-subtabs .seg-btn").forEach(x => x.classList.toggle("active", x.dataset.qtab === k));
      $("#quiz-bank-pane").hidden = k !== "bank";
      $("#quiz-flashcards-pane").hidden = k !== "flashcards";
      $("#quiz-wrong-pane").hidden = k !== "wrong";
      if (k === "wrong") renderWrongPane();
    }));

    updateWrongCount();
  }

  function renderMcqCard(q, num) {
    return `
      <div class="mcq-card" data-qid="${q.id}" data-ans="${q.ans}">
        <div class="mcq-q">Q${num}. ${esc(q.q)}</div>
        <div class="mcq-opts">
          ${q.opts.map((o, i) => `<button type="button" class="mcq-opt" data-idx="${i}">(${String.fromCharCode(65 + i)}) ${esc(o)}</button>`).join("")}
        </div>
        <div class="mcq-fb" hidden><strong>解析：</strong>${esc(q.exp)}</div>
      </div>
    `;
  }

  function bindQuizCards(root) {
    $$(".mcq-card", root).forEach(card => {
      const qid = card.dataset.qid, ans = +card.dataset.ans;
      const opts = $$(".mcq-opt", card), fb = $(".mcq-fb", card);
      opts.forEach((btn, i) => {
        btn.addEventListener("click", () => {
          opts.forEach(x => x.classList.remove("right", "wrong"));
          if (i === ans) {
            btn.classList.add("right");
            state.wrongQs.delete(qid);
          } else {
            btn.classList.add("wrong");
            opts[ans].classList.add("right");
            state.wrongQs.add(qid);
          }
          store.set("wrongQs", [...state.wrongQs]);
          updateWrongCount();
          if (fb) fb.hidden = false;
        });
      });
    });
  }

  function updateWrongCount() {
    $("#wrong-count").textContent = state.wrongQs.size;
  }

  function renderWrongPane() {
    const pane = $("#quiz-wrong-pane");
    const allQs = QUIZ_SETS.flatMap(s => s.questions);
    const wrongList = allQs.filter(q => state.wrongQs.has(q.id));
    if (!wrongList.length) {
      pane.innerHTML = `<div class="chapter-stage"><p style="margin:0;color:var(--ok);font-weight:600">🎉 目前錯題本是空的！你在作答過程中答錯的題目會自動收錄於此，答對後自動移除。</p></div>`;
      return;
    }
    pane.innerHTML = `<div class="chapter-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem">
        <h3 style="margin:0">⚠️ 待加強錯題（共 ${wrongList.length} 題，答對即自動移出）</h3>
        <button type="button" class="btn" id="clear-wrong-btn">清空錯題本</button>
      </div>
      ${wrongList.map((q, i) => renderMcqCard(q, i + 1)).join("")}
    </div>`;
    bindQuizCards(pane);
    $("#clear-wrong-btn").onclick = () => {
      state.wrongQs.clear();
      store.set("wrongQs", []);
      updateWrongCount();
      renderWrongPane();
    };
  }

  /* ========================================================================
     OFFLINE Q&A GUIDED ASSISTANT VIEW
     ======================================================================== */
  function initQaAssistant() {
    const chips = $("#qa-prompt-chips");
    if (!chips || !QA_ENGINE) return;
    chips.innerHTML = QA_PROMPTS.map(p => `<button type="button" class="chip-btn" data-qa-prompt="${esc(p)}">${esc(p)}</button>`).join("");
    $$("[data-qa-prompt]", chips).forEach(b => b.addEventListener("click", () => {
      $("#qa-input").value = b.dataset.qaPrompt;
      submitQaQuestion(b.dataset.qaPrompt);
    }));

    $("#qa-form").addEventListener("submit", e => {
      e.preventDefault();
      const val = ($("#qa-input").value || "").trim();
      if (!val) return;
      submitQaQuestion(val);
      $("#qa-input").value = "";
    });

    $("#qa-clear-btn").addEventListener("click", () => {
      renderQaWelcome();
    });

    $("#fab-qa").addEventListener("click", () => {
      switchView("qa");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => $("#qa-input").focus(), 180);
    });

    renderQaWelcome();
  }

  function renderQaWelcome() {
    const thread = $("#qa-thread");
    thread.innerHTML = `
      <div class="qa-turn">
        <div class="qa-bot-a">
          <h4>👋 嗨！我是你的組織行為研究方法導覽助手</h4>
          <p style="margin:.3rem 0 .6rem;color:var(--ink-soft)">你可以像問助教或教授一樣直接輸入問題（支援中文、英文與縮寫），我會<strong>直接給你重點解答＋程式碼骨架</strong>，並幫你精準導覽到對應的講義章節、互動實驗室、Mplus 解析與原文論文 DOI！</p>
          <ul style="margin:0;color:var(--ink-soft)">
            <li>概念定義類：<code>何謂 SEM</code>、<code>什麼是形成性構念</code>、<code>Collider 偏誤</code>、<code>Colquitt 內容效度</code></li>
            <li>實作操作類：<code>我要怎麼用 R 做跨層次研究</code>、<code>Mplus 怎麼寫 Model 7</code>、<code>QML 和 SAM 怎麼用</code></li>
            <li>審稿決策類：<code>何時用 RI-CLPM</code>、<code>ICC1 和 rwg 門檻是多少</code>、<code>為什麼不能用 Sobel</code></li>
          </ul>
        </div>
      </div>
    `;
  }

  function submitQaQuestion(query) {
    const res = QA_ENGINE.ask(query, {
      chapters: CHAPTERS,
      papers: PAPERS,
      glossary: GLOSSARY,
      codes: CODE_TEMPLATES
    });

    const kb = res.matchedKb;
    const chIds = [...new Set([...(kb ? kb.chapters : []), ...res.chapters.map(c => c.id)])].slice(0, 4);
    const labIds = [...new Set(kb ? kb.labs : [])];
    const codeIds = [...new Set([...(kb ? kb.codes : []), ...res.codes.map(c => c.id)])].slice(0, 3);
    const paperIds = [...new Set([...(kb ? kb.papers : []), ...res.papers.map(p => p.id)])].slice(0, 5);

    let mainAnswerHtml = "";
    if (kb) {
      mainAnswerHtml = `<h4>🎯 ${esc(kb.title)}</h4><div>${kb.answer}</div>`;
      if (kb.miniCode) {
        mainAnswerHtml += `<div class="code-head"><span>精簡實作語法參考</span><button type="button" class="copy-btn">複製</button></div><pre><code>${esc(kb.miniCode)}</code></pre>`;
      }
      if (res.secondaryKb.length) {
        mainAnswerHtml += `<div style="margin-top:.65rem;font-size:.85rem;color:var(--muted)">延伸相關主題：${res.secondaryKb.map(s => `<button type="button" class="cite-link" data-ask-again="${esc(s.title)}">${esc(s.title)}</button>`).join(" · ")}</div>`;
      }
    } else if (chIds.length || paperIds.length || res.glossary.length) {
      mainAnswerHtml = `<h4>🔎 根據全站講義與詞彙庫，為你整理「${esc(query)}」最相關的資料內容：</h4>`;
      if (res.glossary.length) {
        mainAnswerHtml += `<ul>${res.glossary.map(g => `<li><strong>${esc(g.en)}（${esc(g.zh)}）</strong>：${esc(g.def)}</li>`).join("")}</ul>`;
      }
      if (res.papers.length && !res.glossary.length) {
        mainAnswerHtml += `<ul>${res.papers.slice(0, 3).map(p => `<li><strong>${esc(p.cite)}</strong>：${p.findings}</li>`).join("")}</ul>`;
      }
    } else {
      mainAnswerHtml = `<h4>🤔 目前沒有直接對應到「${esc(query)}」的專條</h4><p style="margin:.3rem 0">建議改用更精確的中英文關鍵字（如 <code>SEM</code>、<code>CFA</code>、<code>measureQ</code>、<code>跨層次</code>、<code>Mplus</code>、<code>RI-CLPM</code>、<code>MEI</code>、<code>QML</code>、<code>SAM</code>、<code>控制變數</code>），或直接點擊上方快速提問範例！</p>`;
    }

    const linksParts = [];
    if (chIds.length) {
      linksParts.push(`<div class="qa-link-row"><span class="qa-link-label">📖 推薦章節</span>${chIds.map(id => {
        const c = CHAPTERS.find(x => x.id === id);
        return c ? `<button type="button" class="ext-link" data-qa-ch="${c.id}">CH ${esc(c.num)} · ${esc(c.title.replace(/：.*$/, ""))} →</button>` : "";
      }).join("")}</div>`);
    }
    if (labIds.length) {
      linksParts.push(`<div class="qa-link-row"><span class="qa-link-label">🧪 互動實驗室</span>${labIds.map(id => {
        const l = LAB_MAP[id];
        return l ? `<button type="button" class="ext-link sec" data-qa-lab="${l.id}">🧪 ${esc(l.short)} →</button>` : "";
      }).join("")}</div>`);
    }
    if (codeIds.length || query.toLowerCase().includes("mplus")) {
      linksParts.push(`<div class="qa-link-row"><span class="qa-link-label">💻 語法與解析</span>` +
        (query.toLowerCase().includes("mplus") ? `<button type="button" class="ext-link" data-qa-mplus-guide>📘 開啟 Mplus 語法完全解析（Models 1–11）→</button>` : "") +
        codeIds.map(id => {
          const ct = CODE_TEMPLATES.find(x => x.id === id);
          return ct ? `<button type="button" class="ext-link sec" data-qa-code="${esc(ct.category)}">💻 ${esc(ct.title.slice(0, 26))}… →</button>` : "";
        }).join("") + `</div>`);
    }
    if (paperIds.length) {
      linksParts.push(`<div class="qa-link-row"><span class="qa-link-label">📚 必讀文獻</span>${paperIds.map(id => {
        const p = PAPER_MAP[id];
        return p ? `<button type="button" class="ext-link sec" data-qa-paper="${p.id}">📄 ${esc(p.cite)}</button>` : "";
      }).join("")}</div>`);
    }

    const turn = document.createElement("article");
    turn.className = "qa-turn";
    turn.innerHTML = `
      <div class="qa-user-q"><span>🙋 你問：</span><span>${esc(query)}</span></div>
      <div class="qa-bot-a">
        ${mainAnswerHtml}
        ${linksParts.length ? `<div class="qa-links-grid">${linksParts.join("")}</div>` : ""}
      </div>
    `;

    const thread = $("#qa-thread");
    // Prepend newest answer at top so user never has to scroll down past old turns
    thread.insertBefore(turn, thread.firstChild);
    bindCopyButtons(turn);
    $$("[data-qa-ch]", turn).forEach(b => b.onclick = () => openChapter(b.dataset.qaCh));
    $$("[data-qa-lab]", turn).forEach(b => b.onclick = () => {
      switchView("labs");
      setTimeout(() => {
        const t = document.getElementById("hub-" + b.dataset.qaLab);
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    });
    $$("[data-qa-mplus-guide]", turn).forEach(b => b.onclick = () => {
      switchView("code");
      switchCodeSubtab("mplus-guide");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $$("[data-qa-code]", turn).forEach(b => b.onclick = () => {
      switchView("code");
      switchCodeSubtab("vault");
      $("#code-cat-filter").value = b.dataset.qaCode;
      renderCodeVault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $$("[data-qa-paper]", turn).forEach(b => b.onclick = () => openPaperModal(b.dataset.qaPaper));
    $$("[data-ask-again]", turn).forEach(b => b.onclick = () => submitQaQuestion(b.dataset.askAgain));
  }

  /* ========================================================================
     GLOBAL SEARCH ACROSS CHAPTERS, PAPERS, GLOSSARY & CODE
     ======================================================================== */
  function runGlobalSearch(raw) {
    const q = raw.trim().toLowerCase();
    const panel = $("#search-results-panel");
    $("#search-clear").hidden = !q;
    if (q.length < 2) { panel.hidden = true; return; }

    const chHits = CHAPTERS.filter(c => `${c.num} ${c.title} ${c.en} ${c.body}`.toLowerCase().includes(q)).slice(0, 6);
    const pHits = PAPERS.filter(p => {
      const g = PAPER_GUIDES[p.id];
      const gTxt = g ? `${g.hook} ${g.pain} ${g.example} ${g.beyond}` : "";
      return `${p.cite} ${p.title} ${p.findings} ${p.takeaway} ${p.topic} ${gTxt}`.toLowerCase().includes(q);
    }).slice(0, 6);
    const gHits = GLOSSARY.filter(g => `${g.en} ${g.abbr} ${g.zh} ${g.def}`.toLowerCase().includes(q)).slice(0, 6);
    const cHits = CODE_TEMPLATES.filter(c => `${c.title} ${c.desc} ${c.rCode || ""} ${c.mplusCode || ""}`.toLowerCase().includes(q)).slice(0, 4);

    const total = chHits.length + pHits.length + gHits.length + cHits.length;
    $("#search-results-summary").textContent = `搜尋「${raw}」共命中 ${total} 筆結果`;
    const body = $("#search-results-body");
    if (!total) {
      body.innerHTML = `<div style="color:var(--muted);padding:.5rem 0">沒有找到相符內容，試試英文縮寫（如 AVE, IMM, LMS, QML, SAM, MEI, ICC）或中文關鍵字。</div>`;
    } else {
      let html = "";
      if (chHits.length) {
        html += `<div class="sr-group-title">📖 講義章節 (${chHits.length})</div>` +
          chHits.map(c => `<button type="button" class="sr-item" data-sr-ch="${c.id}"><div class="sr-item-title">CH ${esc(c.num)} · ${esc(c.title)}</div><div class="sr-item-sub">${esc(c.en)}</div></button>`).join("");
      }
      if (pHits.length) {
        html += `<div class="sr-group-title">📚 文獻知識庫 (${pHits.length})</div>` +
          pHits.map(p => `<button type="button" class="sr-item" data-sr-paper="${p.id}"><div class="sr-item-title">${esc(p.cite)}</div><div class="sr-item-sub">${esc(p.title)}</div></button>`).join("");
      }
      if (gHits.length) {
        html += `<div class="sr-group-title">🔤 中英詞彙表 (${gHits.length})</div>` +
          gHits.map(g => `<button type="button" class="sr-item" data-sr-gloss="${esc(g.en)}"><div class="sr-item-title">${esc(g.en)} (${esc(g.abbr)}) — ${esc(g.zh)}</div><div class="sr-item-sub">${esc(g.def)}</div></button>`).join("");
      }
      if (cHits.length) {
        html += `<div class="sr-group-title">💻 R / Mplus 語法庫 (${cHits.length})</div>` +
          cHits.map(c => `<button type="button" class="sr-item" data-sr-code="${esc(c.category)}"><div class="sr-item-title">${esc(c.title)}</div><div class="sr-item-sub">${esc(c.desc)}</div></button>`).join("");
      }
      body.innerHTML = html;
      $$("[data-sr-ch]", body).forEach(b => b.onclick = () => { panel.hidden = true; openChapter(b.dataset.srCh); });
      $$("[data-sr-paper]", body).forEach(b => b.onclick = () => { panel.hidden = true; openPaperModal(b.dataset.srPaper); });
      $$("[data-sr-gloss]", body).forEach(b => b.onclick = () => {
        panel.hidden = true; switchView("glossary");
        $("#glossary-search").value = b.dataset.srGloss; renderGlossary();
      });
      $$("[data-sr-code]", body).forEach(b => b.onclick = () => {
        panel.hidden = true; switchView("code");
        $("#code-search").value = raw; renderCodeVault();
      });
    }
    panel.hidden = false;
  }

  /* ========================================================================
     NAVIGATION, THEME, FONT & INITIALIZATION
     ======================================================================== */
  function switchView(v) {
    state.view = v;
    store.set("view", v);
    $$(".nav-tab").forEach(t => t.classList.toggle("active", t.dataset.view === v));
    $$(".view-panel").forEach(p => p.classList.toggle("active", p.id === "view-" + v));
    if (v === "labs") renderLabsHub();
    redrawCanvasLabs();
  }

  function redrawCanvasLabs() {
    $$(".lab").forEach(l => { if (typeof l._redraw === "function") l._redraw(); });
  }

  function applySettings() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-fs", state.fs);
    document.documentElement.setAttribute("data-instructor", state.instructor);
    $("#theme-toggle").textContent = state.theme === "dark" ? "☀️ 淺色" : "🌙 深色";
    $$("[data-fs]").forEach(b => b.classList.toggle("active", b.dataset.fs === state.fs));
    const instBtn = $("#instructor-toggle");
    instBtn.classList.toggle("active", state.instructor === "on");
    instBtn.textContent = state.instructor === "on" ? "🎓 授課提示：開" : "🎓 授課提示：關";
  }

  function updateProgressUI() {
    $("#header-progress").textContent = `已讀 ${state.done.size} / ${CHAPTERS.length}`;
  }

  function init() {
    $("#cnt-chapters").textContent = CHAPTERS.length;
    $("#cnt-papers").textContent = PAPERS.length;
    $("#cnt-code").textContent = CODE_TEMPLATES.length;
    $("#cnt-glossary").textContent = GLOSSARY.length;

    applySettings();
    updateProgressUI();

    // Top controls
    $$("[data-fs]").forEach(b => b.addEventListener("click", () => {
      state.fs = b.dataset.fs; store.set("fs", state.fs); applySettings();
    }));
    $("#theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      store.set("theme", state.theme); applySettings(); redrawCanvasLabs();
    });
    $("#instructor-toggle").addEventListener("click", () => {
      state.instructor = state.instructor === "on" ? "off" : "on";
      store.set("instructor", state.instructor); applySettings();
    });

    // Main tabs
    $$(".nav-tab").forEach(t => t.addEventListener("click", () => switchView(t.dataset.view)));

    // Rail & mobile chapter selector
    $("#rail-level-filter").addEventListener("change", e => {
      state.railFilter = e.target.value; renderRail();
    });
    $("#mobile-chapter-select").addEventListener("change", e => openChapter(e.target.value));
    $("#scroll-top-btn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Search
    const searchInput = $("#global-search");
    searchInput.addEventListener("input", e => runGlobalSearch(e.target.value));
    $("#search-clear").addEventListener("click", () => {
      searchInput.value = ""; $("#search-clear").hidden = true; $("#search-results-panel").hidden = true;
    });
    $("#close-search-panel").addEventListener("click", () => { $("#search-results-panel").hidden = true; });

    // Modal close & Esc key
    $$("[data-close-modal]").forEach(el => el.addEventListener("click", () => { $("#paper-modal").hidden = true; }));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        $("#paper-modal").hidden = true;
        $("#search-results-panel").hidden = true;
      }
    });

    // Scroll reading progress bar
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
      $("#read-progress-bar").style.width = Math.min(100, Math.max(0, pct)) + "%";
    }, { passive: true });

    // Render all modules
    renderChapter();
    initQaAssistant();
    initPapersView();
    initCodeVault();
    initGlossary();
    initQuizzes();
    switchView(state.view);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
