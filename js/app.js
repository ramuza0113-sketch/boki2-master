(function () {
  "use strict";

  const STORAGE_KEY = "boki2_master_state_v1";
  const App = window.BokiApp;

  const VIEW_TITLES = {
    home: "ホーム",
    learn: "ステップ学習（全40単元）",
    practice: "テスト・特訓道場",
    review: "スマート復習ボックス",
    mock: "CBT本番模試（90分）"
  };

  const DEFAULT_GIFT_MESSAGE =
    "来年から簿記の勉強をはじめると聞いて、スキマ時間でも使える学習アプリを用意してみました！間違えても自動で復習できるようになっているから、自分のペースで気楽に使ってね。応援してるよ！";

  function defaultState() {
    return {
      theme: "light",
      furigana: true,
      completedLessons: {}, // lessonId -> true
      progress: {}, // questionId -> { status: 'review0'|'review1'|'mastered', consecutiveCorrect, lastConfidence, attempts, lastAnsweredAt }
      mockHistory: [], // [{ date, score, total, passed, sectionScores }]
      memo: "",
      welcomeSeen: false,
      giftCard: {
        recipient: "",
        message: DEFAULT_GIFT_MESSAGE,
        sender: ""
      },
      studyDays: {}, // 'YYYY-MM-DD' -> true
      examDate: "", // 'YYYY-MM-DD'
      celebrated: {} // 'stage-1' -> true, 'all-done' -> true
    };
  }

  function migrateProgressState(st) {
    if (!st || !st.progress) return st;
    let changed = false;
    Object.keys(st.progress).forEach((qid) => {
      const p = st.progress[qid];
      if (p && p.status === "review1" && p.attempts === 1 && p.consecutiveCorrect >= 1 && p.lastConfidence !== "low") {
        p.status = "mastered";
        p.consecutiveCorrect = 2;
        changed = true;
      }
    });
    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      } catch (e) {
        // ignore storage quota errors
      }
    }
    return st;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = Object.assign(base, parsed, {
        giftCard: Object.assign(base.giftCard, parsed.giftCard || {}),
        studyDays: parsed.studyDays || {},
        celebrated: parsed.celebrated || {}
      });
      if (typeof merged.furigana !== "boolean") merged.furigana = true;
      return migrateProgressState(merged);
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function localDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function markStudyToday() {
    state.studyDays = state.studyDays || {};
    state.studyDays[localDateKey()] = true;
    saveState();
  }

  function getStreakDays() {
    const days = state.studyDays || {};
    let count = 0;
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    if (!days[localDateKey(cursor)]) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (days[localDateKey(cursor)]) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function getDaysUntilExam() {
    if (!state.examDate) return null;
    const parts = state.examDate.split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const target = new Date(parts[0], parts[1] - 1, parts[2]);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function encodeGiftHash(gift) {
    const payload = JSON.stringify({
      r: gift.recipient || "",
      m: gift.message || DEFAULT_GIFT_MESSAGE,
      s: gift.sender || ""
    });
    const bytes = new TextEncoder().encode(payload);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return "#gift=" + encodeURIComponent(btoa(bin));
  }

  function tryLoadGiftFromHash() {
    if (!location.hash || !location.hash.startsWith("#gift=")) return;
    try {
      const b64 = decodeURIComponent(location.hash.slice(6));
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      const obj = JSON.parse(json);
      if (obj && typeof obj.m === "string") {
        state.giftCard = {
          recipient: String(obj.r || "").slice(0, 40),
          message: String(obj.m).slice(0, 600),
          sender: String(obj.s || "").slice(0, 40)
        };
        state.welcomeSeen = false;
        saveState();
      }
      if (history.replaceState) {
        history.replaceState(null, "", location.pathname + location.search);
      }
    } catch (e) {
      // ignore invalid hash
    }
  }

  // Runtime UI state
  let currentView = "home";
  let learnFilterStage = "all";
  let practiceFilterStage = "all";
  let dojoCount = 10;
  let activeLessonId = null;
  let activeSlideIndex = 0;

  let reviewFilter = "pending"; // 'pending' | 'review0' | 'review1' | 'mastered'
  let reviewShuffle = true;

  // Active quiz session
  let quizSession = null;
  // { title, mode: 'unit'|'dojo'|'review', lessonId, questions: [resolvedQuestion], index, answers: {}, submitted: {}, shuffle: boolean }

  // Active mock exam session
  let mockSession = null;
  let mockTimerInterval = null;

  // Calculator state
  let calcExpr = "";
  let calcDisplay = "0";
  let calcJustEvaluated = false;
  let calcPendingOp = null;
  let calcRunningVal = null;
  let calcChainHistory = "";
  let lastFocusedAmountInput = null;

  // PWA install / in-app browser state
  let deferredInstallPrompt = null;
  let hideInAppBanner = false;

  function isStandaloneMode() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }

  function detectInstallEnv() {
    const ua = navigator.userAgent || "";
    const isLine = /\bLine\//i.test(ua);
    const isInApp = isLine || /\b(FBAN|FBAV|Instagram)\b/i.test(ua);
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    return { isLine, isInApp, isIOS, isAndroid };
  }

  function syncInstallButtons() {
    const hide = isStandaloneMode() || location.protocol === "file:";
    const wBtn = $("#welcome-install-btn");
    if (wBtn) wBtn.hidden = hide;
  }

  function openInstallModal() {
    const env = detectInstallEnv();
    const body = $("#install-modal-body");
    if (!body) return;
    if (env.isInApp) {
      body.innerHTML = `
        <p class="install-guide-lead">まずは標準ブラウザ（Safari / Chrome）で開きましょう</p>
        <div class="install-guide-steps">
          <div class="install-step-card">
            <div class="install-step-icon">🧭</div>
            <div class="install-step-content">
              <strong>STEP 1：Safari / Chrome で開く</strong>
              <p>画面右下（または右上メニュー）の「<strong>ブラウザで開く</strong>」をタップしてください。<br/>※アプリ内ブラウザのままだと学習記録が引き継がれません。</p>
            </div>
          </div>
          <div class="install-step-card">
            <div class="install-step-icon">📲</div>
            <div class="install-step-content">
              <strong>STEP 2：ホーム画面に追加</strong>
              <p>標準ブラウザで開いたら、もう一度「<strong>📲 ホーム画面に追加</strong>」を押すか、共有ボタン「［↑］」→「<strong>＋ ホーム画面に追加</strong>」をタップすれば完了です！</p>
            </div>
          </div>
        </div>
        <div style="margin-top:12px;">
          <button type="button" class="btn btn-outline btn-sm" id="copy-current-url-btn">🔗 今のURLをコピーする</button>
        </div>
      `;
    } else if (env.isIOS) {
      body.innerHTML = `
        <p class="install-guide-lead">iPhone / iPad はあと2タップで追加できます！</p>
        <div class="install-guide-steps">
          <div class="install-step-card">
            <div class="install-step-icon">↑</div>
            <div class="install-step-content">
              <strong>STEP 1：共有ボタンをタップ</strong>
              <p>画面の下（iPadは右上）にある共有アイコン「<strong>［↑］（四角から上矢印）</strong>」をタップします。</p>
            </div>
          </div>
          <div class="install-step-card">
            <div class="install-step-icon">＋</div>
            <div class="install-step-content">
              <strong>STEP 2：「ホーム画面に追加」を選択</strong>
              <p>メニューを少し下にスクロールして「<strong>ホーム画面に追加</strong>」→ 右上の「<strong>追加</strong>」を押すと、ホーム画面にアイコンが並びます！</p>
            </div>
          </div>
        </div>
      `;
    } else {
      body.innerHTML = `
        <p class="install-guide-lead">ブラウザのメニューからアプリとして追加できます！</p>
        <div class="install-guide-steps">
          <div class="install-step-card">
            <div class="install-step-icon">⋮</div>
            <div class="install-step-content">
              <strong>STEP 1：ブラウザ右上のメニューを開く</strong>
              <p>Chrome / Edge などの右上にある「<strong>⋮</strong>（または <strong>…</strong>）」をタップします。</p>
            </div>
          </div>
          <div class="install-step-card">
            <div class="install-step-icon">📲</div>
            <div class="install-step-content">
              <strong>STEP 2：「ホーム画面に追加」を選択</strong>
              <p>「<strong>アプリをインストール</strong>」または「<strong>ホーム画面に追加</strong>」を押すと、全画面＆オフラインで使えるようになります。</p>
            </div>
          </div>
        </div>
      `;
    }
    $("#install-modal").hidden = false;
  }

  function handleInstallClick() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
        syncInstallButtons();
        if (currentView === "home") renderCurrentView();
      });
    } else {
      openInstallModal();
    }
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    syncInstallButtons();
    if (currentView === "home") renderCurrentView();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    showToast("🎉 ホーム画面にアプリを追加しました！");
    syncInstallButtons();
    if (currentView === "home") renderCurrentView();
  });

  // DOM shortcuts
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(n) {
    return Number(n).toLocaleString("ja-JP");
  }

  function parseNumeric(val) {
    if (val === null || val === undefined) return NaN;
    const norm = String(val)
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/－/g, "-")
      .replace(/−/g, "-")
      .replace(/^[△▲]/, "-")
      .replace(/[,，\s円%]/g, "");
    if (norm === "" || norm === "-") return NaN;
    return Number(norm);
  }

  function showToast(msg) {
    const c = $("#toast-container");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2600);
  }

  function getLessonById(id) {
    return App.lessons.find((l) => l.id === id);
  }

  function getQuestionById(id) {
    return App.questions.find((q) => q.id === id);
  }

  function resolveQuestion(q, useShuffle) {
    const resolved = Object.assign({}, q);
    if (typeof q.generator === "function") {
      const gen = q.generator(!!useShuffle);
      Object.assign(resolved, gen);
    }
    if (resolved.type === "journal") {
      // Guarantee all expected accounts exist in dropdown choices
      const set = new Set(resolved.accountChoices || []);
      (resolved.debit || []).forEach((e) => set.add(e.account));
      (resolved.credit || []).forEach((e) => set.add(e.account));
      resolved.accountChoices = Array.from(set);
    }
    return resolved;
  }

  // Precompiled longest-match furigana regex & verb-conjugation guards
  const FURIGANA_MAP = App.furiganaMap || {};
  const FURIGANA_VERB_GUARDS = {};
  Object.entries(App.furiganaVerbGuards || {}).forEach(([k, pat]) => {
    try {
      FURIGANA_VERB_GUARDS[k] = new RegExp(`^${pat}`);
    } catch (e) {
      // ignore invalid guard pattern
    }
  });
  const FURIGANA_KEYS = Object.keys(FURIGANA_MAP).sort((a, b) => b.length - a.length);
  const FURIGANA_REGEX = FURIGANA_KEYS.length
    ? new RegExp(FURIGANA_KEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g")
    : null;

  function renderFuriganaOnly(text) {
    if (text === null || text === undefined) return "";
    const raw = String(text);
    if (!state.furigana || !FURIGANA_REGEX) {
      return esc(raw).replace(/\n/g, "<br/>");
    }
    FURIGANA_REGEX.lastIndex = 0;
    let out = "";
    let lastIndex = 0;
    let m;
    while ((m = FURIGANA_REGEX.exec(raw)) !== null) {
      const start = m.index;
      const word = m[0];
      const nextChar = raw.charAt(start + word.length);
      const guard = FURIGANA_VERB_GUARDS[word];
      if (guard && nextChar && guard.test(nextChar)) {
        out += esc(raw.slice(lastIndex, start + word.length)).replace(/\n/g, "<br/>");
        lastIndex = start + word.length;
        continue;
      }
      out += esc(raw.slice(lastIndex, start)).replace(/\n/g, "<br/>");
      const reading = FURIGANA_MAP[word];
      out += reading
        ? `<ruby class="boki-ruby">${esc(word)}<rt>${esc(reading)}</rt></ruby>`
        : esc(word);
      lastIndex = start + word.length;
    }
    out += esc(raw.slice(lastIndex)).replace(/\n/g, "<br/>");
    return out;
  }

  function annotateHtmlWithFurigana(html) {
    if (!html) return "";
    if (!state.furigana || !FURIGANA_REGEX) return html;
    return String(html).replace(
      /(<svg[\s\S]*?<\/svg>|<ruby[\s\S]*?<\/ruby>|<button[\s\S]*?<\/button>|<[^>]+>)|([^<]+)/gi,
      (full, tagOrBlock, textNode) => {
        if (tagOrBlock) return tagOrBlock;
        if (!textNode || !/[一-龠々]/.test(textNode)) return textNode;
        // Preserve existing HTML entities while ruby-annotating kanji sequences
        return textNode.replace(/(&[a-zA-Z0-9#]+;)|([^&]+)/g, (seg, ent, plain) => {
          if (ent) return ent;
          return renderFuriganaOnly(plain);
        });
      }
    );
  }

  function formatAccountOptionLabel(acc) {
    if (!state.furigana || !/[一-龠々]/.test(acc)) return esc(acc);
    const reading = (App.accountReadings && App.accountReadings[acc]) || (App.glossary[acc] && App.glossary[acc].reading);
    if (!reading) return esc(acc);
    return `${esc(acc)}（${esc(reading)}）`;
  }

  // Convert [[用語]] into interactive glossary buttons with furigana
  function renderTextWithGlossary(text) {
    if (!text) return "";
    const parts = String(text).split(/(\[\[[^\]]+\]\])/g);
    return parts
      .map((part) => {
        const m = part.match(/^\[\[([^\]]+)\]\]$/);
        if (m) {
          const term = m[1];
          if (App.glossary[term]) {
            return `<button type="button" class="glossary-term" data-term="${esc(term)}">${renderFuriganaOnly(term)}</button>`;
          }
          return `<strong>${renderFuriganaOnly(term)}</strong>`;
        }
        return renderFuriganaOnly(part);
      })
      .join("");
  }

  // Diagram renderer (6 types)
  function renderDiagram(d) {
    if (!d) return "";
    const cap = d.caption ? `<div class="diagram-caption">📊 ${renderFuriganaOnly(d.caption)}</div>` : "";

    if (d.type === "five_boxes") {
      const hl = new Set(d.highlight || []);
      const cls = (k) => (hl.has(k) ? "highlighted" : "");
      return `
        <div class="diagram-box">${cap}
          <div class="five-box-grid">
            <div class="fb-sheet">
              <div class="fb-sheet-title">${renderFuriganaOnly("貸借対照表（B/S）")}</div>
              <div class="fb-cols">
                <div class="fb-item asset ${cls("asset")}">${renderFuriganaOnly("資産")}<small>${renderFuriganaOnly("増 → 左（借方）")}<br/>${renderFuriganaOnly("現金・売掛金・備品")}</small></div>
                <div class="fb-stack">
                  <div class="fb-item liability ${cls("liability")}">${renderFuriganaOnly("負債")}<small>${renderFuriganaOnly("増 → 右（貸方）")}<br/>${renderFuriganaOnly("買掛金・借入金")}</small></div>
                  <div class="fb-item equity ${cls("equity")}">${renderFuriganaOnly("純資産")}<small>${renderFuriganaOnly("増 → 右（貸方）")}<br/>${renderFuriganaOnly("資本金・利益準備金")}</small></div>
                </div>
              </div>
            </div>
            <div class="fb-sheet">
              <div class="fb-sheet-title">${renderFuriganaOnly("損益計算書（P/L）")}</div>
              <div class="fb-cols">
                <div class="fb-item expense ${cls("expense")}">${renderFuriganaOnly("費用")}<small>${renderFuriganaOnly("発生 → 左（借方）")}<br/>${renderFuriganaOnly("仕入・給料・償却費")}</small></div>
                <div class="fb-item revenue ${cls("revenue")}">${renderFuriganaOnly("収益")}<small>${renderFuriganaOnly("発生 → 右（貸方）")}<br/>${renderFuriganaOnly("売上・受取利息")}</small></div>
              </div>
            </div>
          </div>
        </div>`;
    }

    if (d.type === "journal_example") {
      const renderSide = (list) =>
        (list || [])
          .map(
            (r) => `
            <div class="jv-row">
              <div class="jv-acc-wrap">
                ${App.glossary[r.account]
                  ? `<button type="button" class="glossary-term jv-acc-term" data-term="${esc(r.account)}">${renderFuriganaOnly(r.account)}</button>`
                  : `<span>${renderFuriganaOnly(r.account)}</span>`}
                ${r.badge ? `<span class="pill ${esc(r.cat || "concept")}">${renderFuriganaOnly(r.badge)}</span>` : ""}
              </div>
              <span class="jv-amount">${fmtNum(r.amount)}円</span>
            </div>`
          )
          .join("");
      return `
        <div class="diagram-box">${cap}
          <div class="journal-visual">
            <div class="jv-side debit">
              <div class="jv-head"><span>${renderFuriganaOnly("借方（左）")}</span><span>金額</span></div>
              ${renderSide(d.debit)}
            </div>
            <div class="jv-side credit">
              <div class="jv-head"><span>${renderFuriganaOnly("貸方（右）")}</span><span>金額</span></div>
              ${renderSide(d.credit)}
            </div>
          </div>
        </div>`;
    }

    if (d.type === "flow_steps") {
      const items = (d.steps || [])
        .map(
          (s, idx) => `
          ${idx > 0 ? `<div class="flow-arrow" aria-hidden="true">→</div>` : ""}
          <div class="flow-step">
            <div class="flow-step-title">${renderFuriganaOnly(s.title)}</div>
            <div class="flow-step-sub">${renderFuriganaOnly(s.sub || "")}</div>
          </div>`
        )
        .join("");
      return `<div class="diagram-box">${cap}<div class="flow-wrap">${items}</div></div>`;
    }

    if (d.type === "t_box") {
      const cell = (pos, obj) => {
        if (!obj) return `<div class="tbox-cell ${pos}"></div>`;
        const ac = obj.accent ? `accent-${obj.accent}` : "";
        return `
          <div class="tbox-cell ${pos} ${ac}">
            <div class="tbox-label">${renderFuriganaOnly(obj.label || "")}</div>
            <div class="tbox-val">${renderFuriganaOnly(obj.val || "")}</div>
            ${obj.sub ? `<div class="tbox-sub">${renderFuriganaOnly(obj.sub)}</div>` : ""}
          </div>`;
      };
      return `
        <div class="diagram-box">${cap}
          <div class="tbox-wrap">
            <div class="tbox-title">${renderFuriganaOnly(d.title || "")}</div>
            <div class="tbox-grid">
              ${cell("tl", d.tl)}${cell("tr", d.tr)}
              ${cell("bl", d.bl)}${cell("br", d.br)}
            </div>
          </div>
        </div>`;
    }

    if (d.type === "compare_cards") {
      const card = (side, obj) => `
        <div class="compare-card ${side}">
          ${obj.badge ? `<span class="compare-badge pill ${side === "right" ? "primary" : "concept"}">${renderFuriganaOnly(obj.badge)}</span>` : ""}
          <h4>${renderFuriganaOnly(obj.title || "")}</h4>
          <ul>${(obj.items || []).map((it) => `<li>${renderFuriganaOnly(it)}</li>`).join("")}</ul>
        </div>`;
      return `<div class="diagram-box">${cap}<div class="compare-grid">${card("left", d.left)}${card("right", d.right)}</div></div>`;
    }

    if (d.type === "schlatter") {
      return `
        <div class="diagram-box">${cap}
          <div class="schlatter-svg-wrap">
            <svg viewBox="0 0 560 250" role="img" aria-label="標準原価計算のシュラッター図">
              <!-- Axes -->
              <line x1="70" y1="210" x2="520" y2="210" stroke="#64748b" stroke-width="2"/>
              <line x1="70" y1="210" x2="70" y2="20" stroke="#64748b" stroke-width="2"/>
              <!-- Fixed cost horizontal line -->
              <line x1="70" y1="150" x2="480" y2="150" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/>
              <!-- Variable cost diagonal line from fixed origin -->
              <line x1="70" y1="150" x2="460" y2="55" stroke="#2563eb" stroke-width="3"/>
              <!-- Standard applied line (from origin through normal capacity point) -->
              <line x1="70" y1="210" x2="460" y2="55" stroke="#059669" stroke-width="2.5" stroke-dasharray="6,4"/>
              <!-- Actual overhead vertical marker -->
              <line x1="340" y1="210" x2="340" y2="40" stroke="#e11d48" stroke-width="2"/>
              <!-- Standard hours vertical marker -->
              <line x1="290" y1="210" x2="290" y2="96" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>
              <!-- Normal capacity vertical marker -->
              <line x1="460" y1="210" x2="460" y2="55" stroke="#475569" stroke-width="2"/>
              <!-- Points -->
              <circle cx="340" cy="48" r="5" fill="#e11d48"/>
              <circle cx="340" cy="84" r="5" fill="#2563eb"/>
              <circle cx="340" cy="103" r="5" fill="#059669"/>
              <!-- Labels -->
              <text x="15" y="154" font-size="12" fill="#475569" font-weight="700">固定費</text>
              <text x="15" y="185" font-size="11" fill="#475569">予算</text>
              <text x="15" y="110" font-size="12" fill="#2563eb" font-weight="700">変動費</text>
              <text x="350" y="48" font-size="12" fill="#e11d48" font-weight="700">実際発生額</text>
              <text x="350" y="80" font-size="11" fill="#2563eb" font-weight="700">予算許容額</text>
              <text x="348" y="114" font-size="11" fill="#059669" font-weight="700">←予算差異（実際 vs 許容）</text>
              <text x="275" y="232" font-size="11" fill="#059669" font-weight="700" text-anchor="middle">標準時間</text>
              <text x="340" y="232" font-size="11" fill="#e11d48" font-weight="700" text-anchor="middle">実際時間</text>
              <text x="460" y="232" font-size="11" fill="#334155" font-weight="700" text-anchor="middle">基準操業度</text>
              <text x="402" y="138" font-size="11" fill="#d97706" font-weight="700" text-anchor="middle">操業度差異</text>
              <text x="315" y="198" font-size="10.5" fill="#059669" font-weight="700" text-anchor="middle">能率</text>
            </svg>
          </div>
        </div>`;
    }

    return "";
  }

  // Review counts and metrics
  function getStats() {
    const totalLessons = App.lessons.length;
    const completedLessonsCount = App.lessons.filter((l) => state.completedLessons[l.id]).length;
    let review0 = 0;
    let review1 = 0;
    let mastered = 0;
    App.questions.forEach((q) => {
      const p = state.progress[q.id];
      if (!p) return;
      if (p.status === "review0") review0++;
      else if (p.status === "review1") review1++;
      else if (p.status === "mastered") mastered++;
    });
    return {
      totalLessons,
      completedLessonsCount,
      lessonPct: totalLessons ? Math.round((completedLessonsCount / totalLessons) * 100) : 0,
      totalQuestions: App.questions.length,
      review0,
      review1,
      mastered,
      needsReview: review0 + review1,
      masterPct: App.questions.length ? Math.round((mastered / App.questions.length) * 100) : 0
    };
  }

  function updateGlobalChrome() {
    const st = getStats();
    $("#topbar-title").textContent = VIEW_TITLES[currentView] || "簿記2級マスター";
    $("#nav-learn-meta").textContent = `${st.completedLessonsCount}/${st.totalLessons}`;
    $("#sidebar-pct").textContent = `${st.lessonPct}%`;
    $("#sidebar-progress-fill").style.width = `${st.lessonPct}%`;

    const badge = $("#nav-review-badge");
    const bBadge = $("#bottom-review-badge");
    if (st.needsReview > 0) {
      badge.textContent = st.needsReview;
      badge.hidden = false;
      bBadge.textContent = st.needsReview;
      bBadge.hidden = false;
    } else {
      badge.hidden = true;
      bBadge.hidden = true;
    }

    $$(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));
    $$(".bottom-nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));

    document.documentElement.setAttribute("data-theme", state.theme);
    $("#theme-icon").textContent = state.theme === "dark" ? "☀️" : "🌙";

    document.documentElement.setAttribute("data-furigana", state.furigana ? "on" : "off");
    const fgBtn = $("#toggle-furigana-btn");
    if (fgBtn) {
      fgBtn.classList.toggle("active", !!state.furigana);
      fgBtn.setAttribute("aria-pressed", state.furigana ? "true" : "false");
    }
    const fgModal = $("#modal-furigana-toggle");
    if (fgModal) {
      fgModal.checked = !!state.furigana;
    }
  }

  function toggleFurigana(nextVal) {
    state.furigana = typeof nextVal === "boolean" ? nextVal : !state.furigana;
    saveState();
    updateGlobalChrome();
    renderFiveElemList($("#elem-search-input")?.value || "");
    renderCurrentView();
    showToast(state.furigana ? "あ 専門用語のフリガナをONにしました" : "あ 専門用語のフリガナをOFFにしました");
  }

  function navigate(view, opts = {}) {
    currentView = view;
    if (view === "learn" && opts.lessonId) {
      activeLessonId = opts.lessonId;
      activeSlideIndex = 0;
    } else if (view !== "learn") {
      activeLessonId = null;
    }
    if (view === "learn" && opts.stage !== undefined) {
      learnFilterStage = opts.stage;
    }
    if (view !== "practice") {
      // keep quiz session only when actively solving
    }
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderCurrentView() {
    const main = $("#main-content");
    if (currentView === "home") main.innerHTML = renderHomeView();
    else if (currentView === "learn") main.innerHTML = activeLessonId ? renderLessonPlayer() : renderLearnList();
    else if (currentView === "practice") main.innerHTML = quizSession ? renderQuizView() : renderPracticeHub();
    else if (currentView === "review") main.innerHTML = renderReviewView();
    else if (currentView === "mock") main.innerHTML = renderMockView();
  }

  /* ================= HOME VIEW ================= */
  function renderHomeView() {
    const st = getStats();
    const nextLesson = App.lessons.find((l) => !state.completedLessons[l.id]) || App.lessons[0];
    const lastMock = state.mockHistory.length ? state.mockHistory[state.mockHistory.length - 1] : null;

    const stageRows = [1, 2, 3, 4, 5].map((sid) => {
      const s = App.stages.find((x) => x.id === sid);
      const ls = App.lessons.filter((l) => l.stage === sid);
      const done = ls.filter((l) => state.completedLessons[l.id]).length;
      const pct = ls.length ? Math.round((done / ls.length) * 100) : 0;
      return `
        <div class="mastery-bar-row">
          <div class="mastery-bar-head">
            <span>${esc(s.shortName)}（${done}/${ls.length}単元）</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${s.color}" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");

    const stageCards = App.stages.map((s) => {
      const ls = App.lessons.filter((l) => l.stage === s.id);
      const done = ls.filter((l) => state.completedLessons[l.id]).length;
      const pct = s.id === 6 ? (lastMock ? lastMock.score : 0) : (ls.length ? Math.round((done / ls.length) * 100) : 0);
      return `
        <button type="button" class="stage-card" data-open-stage="${s.id}">
          <div class="stage-card-top">
            <span class="stage-num">${esc(s.badge)}</span>
            <span class="pill concept">${esc(s.weight)}</span>
          </div>
          <h3 class="stage-card-title">${esc(s.name)}</h3>
          <p class="stage-card-desc">${esc(s.desc)}</p>
          <div class="stage-card-foot">
            <div class="mastery-bar-head">
              <span>${s.id === 6 ? (lastMock ? `直近模試 ${lastMock.score}点` : "90分・70点合格") : `完了 ${done}/${ls.length}`}</span>
              <span>${s.id === 6 ? (lastMock ? (lastMock.passed ? "合格圏" : "挑戦中") : "未受験") : `${pct}%`}</span>
            </div>
            <div class="progress-track"><div class="progress-fill ${s.color}" style="width:${pct}%"></div></div>
          </div>
        </button>`;
    }).join("");

    const streak = getStreakDays();
    const daysLeft = getDaysUntilExam();
    const countdownText = daysLeft === null
      ? "目標日を設定"
      : daysLeft > 0
        ? `目標試験日まであと ${daysLeft}日`
        : daysLeft === 0
          ? "いよいよ試験当日！"
          : `試験日から ${Math.abs(daysLeft)}日経過`;

    const env = detectInstallEnv();
    const showInAppBanner = env.isInApp && !isStandaloneMode() && !hideInAppBanner;
    const showInstallBtn = !isStandaloneMode() && location.protocol !== "file:";

    return `
      ${showInAppBanner ? `
        <div class="inapp-warn-banner" role="alert">
          <div class="inapp-warn-text">
            <strong>💡 ${env.isLine ? "LINE" : "アプリ"}内ブラウザで開いています。</strong><br/>
            右下の🧭（ブラウザで開く）からSafari / Chromeで開いてホーム画面に追加すると、学習記録がずっと残ります！
          </div>
          <div class="inapp-warn-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-install="1">手順を見る</button>
            <button type="button" class="icon-close-btn" id="dismiss-inapp-warn-btn" aria-label="案内を閉じる">✕</button>
          </div>
        </div>
      ` : ""}

      <section class="hero-banner">
        <div>
          <div class="hero-eyebrow">3級未受験・知識ゼロ対応オールインワン</div>
          <h2 class="hero-title">学ぶ → CBTで解く → 弱点をさかのぼり復習</h2>
          <p class="hero-desc">全${App.lessons.length}単元・200図解スライド・辞書${Object.keys(App.glossary).length}語・${App.questions.length}問・90分CBT模試${App.mockExams.length}回分を1つにまとめました。</p>
        </div>
        <div class="hero-actions">
          <button class="btn hero-btn-white btn-lg" type="button" data-start-lesson="${esc(nextLesson.id)}">
            📘 ${st.completedLessonsCount === 0 ? "1-1からはじめる" : `続き：${esc(nextLesson.id)}へ`}
          </button>
          <button class="btn hero-btn-ghost btn-lg" type="button" data-go-view="mock">
            ⏱️ 90分CBT模試
          </button>
        </div>
      </section>

      <section class="motivation-bar">
        <div class="motivation-items">
          <span class="moti-chip streak">🔥 連続学習 ${streak}日</span>
          <label class="exam-date-inline">
            <span>📅 ${esc(countdownText)}</span>
            <input type="date" id="exam-date-input" value="${esc(state.examDate || "")}" aria-label="目標試験日" />
          </label>
        </div>
        <div class="motivation-actions">
          ${showInstallBtn ? `<button type="button" class="install-app-btn" data-open-install="1">📲 ホーム画面に追加</button>` : ""}
          <button type="button" class="gift-reopen-btn" id="open-welcome-btn">💌 応援カード</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">講義完了単元</div>
          <div class="stat-value primary">${st.completedLessonsCount}<span style="font-size:15px;font-weight:700;color:var(--text-subtle);"> / ${st.totalLessons}</span></div>
          <div class="stat-sub">達成率 ${st.lessonPct}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">要復習（未克服）</div>
          <div class="stat-value ${st.needsReview > 0 ? "danger" : "success"}">${st.needsReview}<span style="font-size:15px;font-weight:700;color:var(--text-subtle);"> 問</span></div>
          <div class="stat-sub">要復習 ${st.review0}問・確認待ち ${st.review1}問</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">マスター済み問題</div>
          <div class="stat-value success">${st.mastered}<span style="font-size:15px;font-weight:700;color:var(--text-subtle);"> / ${st.totalQuestions}</span></div>
          <div class="stat-sub">一発正解 or 復習卒業</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">直近CBT模試</div>
          <div class="stat-value">${lastMock ? `${lastMock.score}点` : "―"}</div>
          <div class="stat-sub">${lastMock ? (lastMock.passed ? "🎉 合格ライン突破！" : "合格まであと" + (70 - lastMock.score) + "点") : "70点以上で合格"}</div>
        </div>
      </section>

      <section class="home-two-col">
        <div class="card review-alert-card ${st.needsReview === 0 ? "clear" : ""}">
          <div>
            <h3 class="section-title">${st.needsReview > 0 ? `🔁 復習対象が ${st.needsReview}問 あります` : "✨ 現在の要復習はゼロです！"}</h3>
            <p class="section-sub">${st.needsReview > 0 ? "数字シャッフルONなら、答えを丸暗記せず本質的に克服できます。" : "新しい単元のステップ学習や、ランダム仕訳道場に挑戦しましょう。"}</p>
          </div>
          <button class="btn ${st.needsReview > 0 ? "btn-primary" : "btn-outline"}" type="button" data-go-view="review">
            ${st.needsReview > 0 ? "今すぐ復習する" : "復習ボックスを見る"}
          </button>
        </div>

        <div class="card">
          <div class="section-header" style="margin-bottom:10px;">
            <h3 class="section-title">ステージ別進捗</h3>
          </div>
          <div class="mastery-bars">${stageRows}</div>
        </div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">全6ステージ・合格ロードマップ</h2>
            <p class="section-sub">Stage 2に得点源の工業簿記（40点）を配置し、挫折を防ぐ最短ルートです。</p>
          </div>
        </div>
        <div class="stages-grid">${stageCards}</div>
      </section>
    `;
  }

  /* ================= LEARN VIEW ================= */
  function renderLearnList() {
    const tabs = [
      { id: "all", label: `すべて（${App.lessons.length}）` },
      { id: 1, label: "Stage 1 超入門" },
      { id: 2, label: "Stage 2 工業簿記" },
      { id: 3, label: "Stage 3 商簿・日常" },
      { id: 4, label: "Stage 4 決算・税効果" },
      { id: 5, label: "Stage 5 連結会計" }
    ];

    const stageIds = learnFilterStage === "all" ? [1, 2, 3, 4, 5] : [Number(learnFilterStage)];
    const blocks = stageIds.map((sid) => {
      const stage = App.stages.find((s) => s.id === sid);
      const lessons = App.lessons.filter((l) => l.stage === sid);
      const cards = lessons.map((l) => {
        const done = !!state.completedLessons[l.id];
        const qCount = App.questions.filter((q) => q.lessonId === l.id).length;
        return `
          <article class="lesson-row-card ${done ? "completed" : ""}">
            <div class="lesson-row-top">
              <span class="lesson-id-badge">${esc(l.id)}</span>
              <div style="display:flex;gap:6px;align-items:center;">
                <span class="pill concept">約${l.estimatedMinutes}分</span>
                ${done ? `<span class="pill success">✓ 学習済み</span>` : ""}
              </div>
            </div>
            <h3 class="lesson-row-title">${renderFuriganaOnly(l.title)}</h3>
            <p class="lesson-row-sub">${renderFuriganaOnly(l.subtitle)}</p>
            <div class="lesson-row-actions">
              <button type="button" class="btn btn-primary btn-sm" data-start-lesson="${esc(l.id)}">
                ${done ? "もう一度学ぶ" : "講義をひらく"}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-start-unit-quiz="${esc(l.id)}">
                確認テスト（${qCount}問）
              </button>
            </div>
          </article>`;
      }).join("");
      return `
        <section class="stage-block">
          <div class="stage-banner">
            <h2>${esc(stage.name)}</h2>
            <span class="pill ${stage.color === "cyan" ? "cost" : stage.color === "green" ? "revenue" : stage.color === "orange" ? "liability" : stage.color === "purple" ? "equity" : "asset"}">${esc(stage.badge)}</span>
          </div>
          <div class="lesson-list">${cards}</div>
        </section>`;
    }).join("");

    return `
      <div class="stage-tabs">
        ${tabs.map((t) => `<button type="button" class="btn-chip ${String(learnFilterStage) === String(t.id) ? "active" : ""}" data-learn-tab="${t.id}">${esc(t.label)}</button>`).join("")}
      </div>
      ${blocks}
    `;
  }

  function renderLessonPlayer() {
    const lesson = getLessonById(activeLessonId);
    if (!lesson) return renderLearnList();
    const slide = lesson.slides[activeSlideIndex] || lesson.slides[0];
    const isLast = activeSlideIndex >= lesson.slides.length - 1;
    const isDone = !!state.completedLessons[lesson.id];

    return `
      <div class="quiz-shell">
        <div class="lesson-player-header">
          <div>
            <button type="button" class="btn btn-ghost btn-sm" id="back-to-learn-list-btn">← 単元一覧に戻る</button>
            <h2 class="lesson-player-title">${esc(lesson.id)} ${renderFuriganaOnly(lesson.title)}</h2>
            <p class="muted-text" style="margin:0;">${renderFuriganaOnly(lesson.subtitle)}（点線の専門用語はタップで解説が出ます）</p>
          </div>
          ${isDone ? `<span class="pill success">✓ 学習済み</span>` : ""}
        </div>

        <div class="slide-dots">
          ${lesson.slides.map((s, i) => `<button type="button" class="slide-dot ${i === activeSlideIndex ? "active" : ""}" data-slide-idx="${i}">スライド ${i + 1}</button>`).join("")}
        </div>

        <article class="slide-card">
          <div class="slide-step-label">STEP ${activeSlideIndex + 1} / ${lesson.slides.length}</div>
          <h3 class="slide-title">${renderFuriganaOnly(slide.title)}</h3>
          ${renderDiagram(slide.diagram)}
          <div class="slide-body">${renderTextWithGlossary(slide.body)}</div>
          <div class="slide-keypoint">💡 ポイント：${renderTextWithGlossary(slide.keyPoint)}</div>
        </article>

        <div class="slide-nav-bar">
          <button type="button" class="btn btn-outline" id="prev-slide-btn" ${activeSlideIndex === 0 ? "disabled" : ""}>← 前のスライド</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!isLast
              ? `<button type="button" class="btn btn-primary" id="next-slide-btn">次のスライドへ →</button>`
              : `<button type="button" class="btn btn-success" id="finish-lesson-btn">✓ 理解した！確認テストへ</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  /* ================= PRACTICE HUB & QUIZ ================= */
  function startUnitQuiz(lessonId, useShuffle = false, lv2Only = false) {
    const lesson = getLessonById(lessonId);
    let rawQs = App.questions.filter((q) => q.lessonId === lessonId);
    if (lv2Only) {
      rawQs = rawQs.filter((q) => q.level === 2);
    }
    if (!rawQs.length) {
      showToast("この単元の問題がありません");
      return;
    }
    quizSession = {
      title: `${lessonId} ${lesson ? lesson.title : ""} ${lv2Only ? "Lv.2実践テスト" : "確認テスト"}`,
      mode: "unit",
      lessonId,
      shuffle: useShuffle,
      questions: rawQs.map((q) => resolveQuestion(q, useShuffle)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startDojo(dojoId) {
    const dojo = App.dojos.find((d) => d.id === dojoId);
    if (!dojo) return;
    const pool = App.questions.filter(dojo.filter).slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, Math.min(dojoCount, pool.length));
    quizSession = {
      title: `${dojo.title}（${chosen.length}問）`,
      mode: "dojo",
      lessonId: null,
      shuffle: true,
      questions: chosen.map((q) => resolveQuestion(q, true)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startReviewSession(questionIds) {
    const rawQs = questionIds.map(getQuestionById).filter(Boolean);
    if (!rawQs.length) {
      showToast("復習対象の問題がありません");
      return;
    }
    quizSession = {
      title: `スマート復習（${rawQs.length}問${reviewShuffle ? "・数字シャッフルON" : ""}）`,
      mode: "review",
      lessonId: null,
      shuffle: reviewShuffle,
      questions: rawQs.map((q) => resolveQuestion(q, reviewShuffle)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderPracticeHub() {
    const dojoCards = App.dojos.map((d) => {
      const poolSize = App.questions.filter(d.filter).length;
      const actualCount = Math.min(dojoCount, poolSize);
      return `
        <div class="dojo-card">
          <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="pill primary">${esc(d.badge)}</span>
            <span class="muted-text" style="font-size:11.5px;">収録 ${poolSize}問</span>
          </div>
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.desc)}</p>
          <button type="button" class="btn btn-primary" data-start-dojo="${esc(d.id)}">道場スタート（${actualCount}問）</button>
        </div>`;
    }).join("");

    const tabs = [
      { id: "all", label: `すべて（${App.questions.length}問）` },
      { id: 1, label: "Stage 1" },
      { id: 2, label: "Stage 2 工簿" },
      { id: 3, label: "Stage 3 商簿①" },
      { id: 4, label: "Stage 4 決算" },
      { id: 5, label: "Stage 5 連結" }
    ];

    const filteredLessons = practiceFilterStage === "all"
      ? App.lessons
      : App.lessons.filter((l) => l.stage === Number(practiceFilterStage));

    const unitCards = filteredLessons.map((l) => {
      const qs = App.questions.filter((q) => q.lessonId === l.id);
      const lv2Count = qs.filter((q) => q.level === 2).length;
      const mastered = qs.filter((q) => state.progress[q.id]?.status === "mastered").length;
      const review0 = qs.filter((q) => state.progress[q.id]?.status === "review0").length;
      return `
        <article class="lesson-row-card">
          <div class="lesson-row-top">
            <span class="lesson-id-badge">${esc(l.id)}</span>
            <div style="display:flex;gap:6px;">
              ${review0 > 0 ? `<span class="pill danger">要復習 ${review0}</span>` : ""}
              <span class="pill ${mastered === qs.length && qs.length > 0 ? "success" : "concept"}">マスター ${mastered}/${qs.length}</span>
            </div>
          </div>
          <h3 class="lesson-row-title">${esc(l.title)}</h3>
          <div class="lesson-row-actions">
            <button type="button" class="btn btn-primary btn-sm" data-start-unit-quiz="${esc(l.id)}">全${qs.length}問</button>
            ${lv2Count > 0 ? `<button type="button" class="btn btn-outline btn-sm" data-start-unit-lv2="${esc(l.id)}">Lv.2のみ（${lv2Count}）</button>` : ""}
            <button type="button" class="btn btn-outline btn-sm" data-start-unit-shuffle="${esc(l.id)}">🔀 シャッフル</button>
          </div>
        </article>`;
    }).join("");

    return `
      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">🔥 分野別ランダム特訓道場（全6種）</h2>
            <p class="section-sub">収録全 ${App.questions.length}問からランダム出題。問題数を切り替えてガッツリ演習できます。</p>
          </div>
          <div class="dojo-count-bar">
            <span class="muted-text" style="font-weight:700;">出題数：</span>
            ${[5, 10, 20].map((n) => `<button type="button" class="btn-chip ${dojoCount === n ? "active" : ""}" data-dojo-count="${n}">${n === 20 ? "20問（鬼特訓）" : `${n}問`}</button>`).join("")}
          </div>
        </div>
        <div class="dojo-grid">${dojoCards}</div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">単元別テスト一覧（全${App.lessons.length}単元・${App.questions.length}問）</h2>
            <p class="section-sub">Lv.1（感覚クイズ）とLv.2（CBT仕訳・計算入力）が各単元6問ずつ入っています。</p>
          </div>
        </div>
        <div class="stage-tabs">
          ${tabs.map((t) => `<button type="button" class="btn-chip ${String(practiceFilterStage) === String(t.id) ? "active" : ""}" data-practice-tab="${t.id}">${esc(t.label)}</button>`).join("")}
        </div>
        <div class="lesson-list">${unitCards}</div>
      </section>
    `;
  }

  function renderJournalInputHTML(prefix, q, savedAns, disabled) {
    const rows = Math.max(q.maxRows || 2, (q.debit || []).length, (q.credit || []).length);
    const debitRows = [];
    const creditRows = [];
    const opts = (selected) =>
      `<option value="">-- 科目を選択 --</option>` +
      q.accountChoices
        .map((acc) => `<option value="${esc(acc)}" ${selected === acc ? "selected" : ""}>${formatAccountOptionLabel(acc)}</option>`)
        .join("");

    for (let i = 0; i < rows; i++) {
      const d = savedAns?.debit?.[i] || { account: "", amount: "" };
      const c = savedAns?.credit?.[i] || { account: "", amount: "" };
      debitRows.push(`
        <div class="ji-row">
          <select class="form-select ji-acc" data-prefix="${esc(prefix)}" data-side="debit" data-idx="${i}" ${disabled ? "disabled" : ""}>
            ${opts(d.account)}
          </select>
          <input type="text" inputmode="numeric" class="form-input amount-input ji-amt" data-prefix="${esc(prefix)}" data-side="debit" data-idx="${i}" value="${esc(d.amount)}" placeholder="金額" ${disabled ? "disabled" : ""} />
        </div>`);
      creditRows.push(`
        <div class="ji-row">
          <select class="form-select ji-acc" data-prefix="${esc(prefix)}" data-side="credit" data-idx="${i}" ${disabled ? "disabled" : ""}>
            ${opts(c.account)}
          </select>
          <input type="text" inputmode="numeric" class="form-input amount-input ji-amt" data-prefix="${esc(prefix)}" data-side="credit" data-idx="${i}" value="${esc(c.amount)}" placeholder="金額" ${disabled ? "disabled" : ""} />
        </div>`);
    }

    const dSum = (savedAns?.debit || []).reduce((s, r) => s + (parseNumeric(r.amount) || 0), 0);
    const cSum = (savedAns?.credit || []).reduce((s, r) => s + (parseNumeric(r.amount) || 0), 0);
    const balanced = dSum > 0 && dSum === cSum;

    return `
      <div class="journal-input-grid" data-journal-prefix="${esc(prefix)}">
        <div class="ji-side">
          <div class="ji-side-head debit"><span>${renderFuriganaOnly("借方（左）")}</span><span>金額（円）</span></div>
          ${debitRows.join("")}
          <div class="ji-total-row"><span>${renderFuriganaOnly("借方合計")}</span><span id="${esc(prefix)}-debit-sum">${fmtNum(dSum)}円</span></div>
        </div>
        <div class="ji-side">
          <div class="ji-side-head credit"><span>${renderFuriganaOnly("貸方（右）")}</span><span>金額（円）</span></div>
          ${creditRows.join("")}
          <div class="ji-total-row"><span>${renderFuriganaOnly("貸方合計")}</span><span id="${esc(prefix)}-credit-sum">${fmtNum(cSum)}円</span></div>
        </div>
      </div>
      <div class="balance-indicator ${balanced ? "ok" : "ng"}" id="${esc(prefix)}-balance">
        ${balanced ? "✓ 貸借一致しています" : dSum === 0 && cSum === 0 ? "勘定科目と金額を入力してください" : `⚠ 差額があります（${fmtNum(Math.abs(dSum - cSum))}円）`}
      </div>
    `;
  }

  function gradeJournal(q, ans) {
    const buildMap = (entries) => {
      const m = new Map();
      (entries || []).forEach((e) => {
        const acc = (e.account || "").trim();
        const amt = parseNumeric(e.amount);
        if (!acc && isNaN(amt)) return;
        if (!acc || isNaN(amt) || amt <= 0) {
          m.set("__INVALID__", -1);
          return;
        }
        m.set(acc, (m.get(acc) || 0) + amt);
      });
      return m;
    };
    const mapsEqual = (a, b) => {
      if (a.has("__INVALID__") || b.has("__INVALID__")) return false;
      if (a.size !== b.size || a.size === 0) return false;
      for (const [k, v] of a.entries()) {
        if (b.get(k) !== v) return false;
      }
      return true;
    };
    const expD = buildMap(q.debit);
    const expC = buildMap(q.credit);
    const usrD = buildMap(ans?.debit);
    const usrC = buildMap(ans?.credit);
    return mapsEqual(expD, usrD) && mapsEqual(expC, usrC);
  }

  function gradeNumber(q, ans) {
    const fields = q.fields || [];
    if (!fields.length) return false;
    return fields.every((f, i) => {
      const v = parseNumeric(ans?.values?.[i]);
      return !isNaN(v) && Math.abs(v - f.answer) < 0.0001;
    });
  }

  function recordProgress(questionId, isCorrect, lowConfidence) {
    const prev = state.progress[questionId] || { status: "unseen", consecutiveCorrect: 0, attempts: 0 };
    const next = {
      status: prev.status,
      consecutiveCorrect: prev.consecutiveCorrect,
      attempts: prev.attempts + 1,
      lastConfidence: lowConfidence ? "low" : "high",
      lastAnsweredAt: new Date().toISOString()
    };

    if (!isCorrect || lowConfidence) {
      next.status = "review0";
      next.consecutiveCorrect = 0;
    } else if (!prev.status || prev.status === "unseen" || prev.status === "mastered") {
      // First-try confident correct answer (or maintaining mastered) goes straight to mastered
      next.status = "mastered";
      next.consecutiveCorrect = Math.max(2, (prev.consecutiveCorrect || 0) + 1);
    } else {
      // Recovering from a previous mistake / low-confidence item requires 2 consecutive confident corrects
      next.consecutiveCorrect = (prev.consecutiveCorrect || 0) + 1;
      if (next.consecutiveCorrect >= 2) {
        next.status = "mastered";
      } else {
        next.status = "review1";
      }
    }
    state.progress[questionId] = next;
    markStudyToday();
    saveState();
    updateGlobalChrome();
    return next;
  }

  function addLessonsToReview(lessonIds) {
    const uniqueLessons = Array.from(new Set((lessonIds || []).filter(Boolean)));
    if (!uniqueLessons.length) return 0;
    let added = 0;
    uniqueLessons.forEach((lid) => {
      const candidates = App.questions.filter((q) => q.lessonId === lid && q.level === 2);
      const targets = candidates.length ? candidates.slice(0, 2) : App.questions.filter((q) => q.lessonId === lid).slice(0, 1);
      targets.forEach((q) => {
        const prev = state.progress[q.id];
        if (!prev || prev.status !== "review0") {
          state.progress[q.id] = {
            status: "review0",
            consecutiveCorrect: 0,
            attempts: prev ? prev.attempts : 0,
            lastConfidence: "low",
            lastAnsweredAt: new Date().toISOString()
          };
          added++;
        }
      });
    });
    saveState();
    updateGlobalChrome();
    return added;
  }

  function renderWelcomeCardData() {
    const g = state.giftCard || defaultState().giftCard;
    const toEl = $("#gift-card-to");
    const bodyEl = $("#gift-card-body");
    const fromEl = $("#gift-card-from");
    if (toEl) {
      toEl.textContent = g.recipient ? `${g.recipient} へ` : "";
      toEl.hidden = !g.recipient;
    }
    if (bodyEl) bodyEl.textContent = g.message || DEFAULT_GIFT_MESSAGE;
    if (fromEl) {
      fromEl.textContent = g.sender ? `from ${g.sender}` : "";
      fromEl.hidden = !g.sender;
    }
    const editTo = $("#gift-edit-to");
    const editBody = $("#gift-edit-body");
    const editFrom = $("#gift-edit-from");
    if (editTo) editTo.value = g.recipient || "";
    if (editBody) editBody.value = g.message || DEFAULT_GIFT_MESSAGE;
    if (editFrom) editFrom.value = g.sender || "";
  }

  function openWelcomeModal() {
    renderWelcomeCardData();
    $("#welcome-edit-panel").hidden = true;
    $("#welcome-modal").hidden = false;
  }

  function closeWelcomeModal() {
    state.welcomeSeen = true;
    saveState();
    $("#welcome-modal").hidden = true;
  }

  function openCelebrationModal(emoji, badge, title, message) {
    $("#celeb-emoji").textContent = emoji || "🎉";
    $("#celeb-badge").textContent = badge || "マイルストーン達成！";
    $("#celeb-title").textContent = title || "おめでとうございます！";
    $("#celeb-message").textContent = message || "";
    $("#celebration-modal").hidden = false;
  }

  function checkAndTriggerStageCelebration(lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    state.celebrated = state.celebrated || {};
    const stageId = lesson.stage;
    const stageLessons = App.lessons.filter((l) => l.stage === stageId);
    const allDoneInStage = stageLessons.length > 0 && stageLessons.every((l) => state.completedLessons[l.id]);
    const allDoneGlobal = App.lessons.every((l) => state.completedLessons[l.id]);

    if (allDoneGlobal && !state.celebrated["all-done"]) {
      state.celebrated["all-done"] = true;
      state.celebrated[`stage-${stageId}`] = true;
      saveState();
      openCelebrationModal(
        "🏆",
        "全単元コンプリート！",
        `全${App.lessons.length}単元を制覇しました！`,
        "知識ゼロからここまでやり切ったのは本当にすごいです！あとは特訓道場と90分CBT模試で自信を固めましょう。"
      );
      return;
    }

    if (allDoneInStage && !state.celebrated[`stage-${stageId}`]) {
      state.celebrated[`stage-${stageId}`] = true;
      saveState();
      const stObj = App.stages.find((s) => s.id === stageId);
      const msgs = {
        1: "基礎の5つの箱と仕訳ルールはバッチリ！次は得点源の工業簿記（Stage 2）に気楽に進んでみよう！",
        2: "配点40点の工業簿記を制覇！大きな武器が手に入りました。この調子で商業簿記もコツコツいこう！",
        3: "商業簿記の日常取引をすべて完走！第1問の仕訳力がグッと伸びています！",
        4: "決算整理・税効果・純資産までクリア！残るはいよいよ連結会計だけ！",
        5: "難所の連結会計を攻略！全単元制覇はもう目の前です！"
      };
      openCelebrationModal(
        "🎉",
        `Stage ${stageId} クリア！`,
        `${stObj ? stObj.shortName : `Stage ${stageId}`} を制覇しました！`,
        msgs[stageId] || "素晴らしいペースです！この調子で次へ進みましょう。"
      );
    }
  }

  function renderPrereqButtons(prereqIds) {
    if (!prereqIds || !prereqIds.length) return "";
    const btns = prereqIds
      .map((id) => {
        const l = getLessonById(id);
        if (!l) return "";
        return `<button type="button" class="btn btn-outline btn-sm" data-open-lesson-modal="${esc(id)}">↩ ${esc(id)} ${renderFuriganaOnly(l.title)}</button>`;
      })
      .join("");
    if (!btns) return "";
    return `<div class="prereq-bar"><span class="prereq-label">土台にさかのぼって確認：</span>${btns}</div>`;
  }

  function renderQuizView() {
    const s = quizSession;
    const q = s.questions[s.index];
    const sub = s.submitted[q.id];
    const ans = s.answers[q.id] || {};
    const isLast = s.index >= s.questions.length - 1;

    let inputHTML = "";
    if (q.type === "choice") {
      inputHTML = `<div class="choice-list">` +
        q.options.map((opt, i) => {
          let cls = "choice-btn";
          if (sub) {
            if (i === q.answerIndex) cls += " correct";
            else if (ans.choiceIndex === i) cls += " wrong";
          } else if (ans.choiceIndex === i) {
            cls += " selected";
          }
          return `<button type="button" class="${cls}" data-select-choice="${i}" ${sub ? "disabled" : ""}>
            <span class="choice-key">${i + 1}</span>
            <span>${renderFuriganaOnly(opt)}</span>
          </button>`;
        }).join("") + `</div>`;
    } else if (q.type === "journal") {
      inputHTML = renderJournalInputHTML("quiz-j", q, ans, !!sub);
    } else if (q.type === "number") {
      inputHTML = `<div class="number-fields-grid">` +
        (q.fields || []).map((f, i) => `
          <div class="num-field-card">
            <label class="num-field-label" for="quiz-num-${i}">${renderFuriganaOnly(f.label)}</label>
            <div class="num-field-input-wrap">
              <button type="button" class="num-sign-btn" data-toggle-sign="quiz-num-${i}" title="プラス／マイナス（△不利差異）切替" aria-label="プラスマイナス切替" ${sub ? "disabled" : ""}>±</button>
              <input id="quiz-num-${i}" type="text" inputmode="decimal" class="form-input amount-input quiz-num-input" data-num-idx="${i}" value="${esc(ans.values?.[i] ?? "")}" placeholder="数値を入力" ${sub ? "disabled" : ""} />
              <span class="num-unit">${esc(f.unit || "")}</span>
            </div>
          </div>`).join("") + `</div>`;
    }

    let resultHTML = "";
    if (sub) {
      const bannerCls = sub.isCorrect ? (sub.lowConfidence ? "caution" : "correct") : "wrong";
      const headline = sub.isCorrect
        ? (sub.lowConfidence ? "△ 正解（自信なしのため復習ボックスへ登録しました）" : "⭕ 正解！お見事です")
        : "✕ 不正解（スマート復習ボックスに登録しました）";
      const statusPill = sub.newStatus === "mastered"
        ? `<span class="pill success">マスター済み 🎉</span>`
        : sub.newStatus === "review1"
          ? `<span class="pill warning">定着確認待ち（あと1回正解でマスター）</span>`
          : `<span class="pill danger">要復習（Lv.0）</span>`;

      let answerReveal = "";
      if (q.type === "journal") {
        answerReveal = renderDiagram({
          type: "journal_example",
          caption: "正解の仕訳",
          debit: q.debit.map((e) => ({ account: e.account, amount: e.amount, cat: "asset", badge: "" })),
          credit: q.credit.map((e) => ({ account: e.account, amount: e.amount, cat: "revenue", badge: "" }))
        });
      } else if (q.type === "number") {
        answerReveal = `<div class="explanation-box"><strong>正解：</strong>${(q.fields || []).map((f) => `${renderFuriganaOnly(f.label)} ＝ <strong>${fmtNum(f.answer)}${esc(f.unit || "")}</strong>`).join(" ／ ")}</div>`;
      }

      resultHTML = `
        <div class="result-banner ${bannerCls}">
          <div class="result-head"><span>${headline}</span>${statusPill}</div>
          ${answerReveal}
          <div class="explanation-box"><strong>解説：</strong>${renderTextWithGlossary(q.explanation)}</div>
          ${q.commonMistake ? `<div class="mistake-callout">⚠️ <strong>よくある間違い：</strong>${renderTextWithGlossary(q.commonMistake)}</div>` : ""}
          ${renderPrereqButtons(q.prerequisiteLessons)}
        </div>`;
    }

    return `
      <div class="quiz-shell">
        <div class="quiz-topbar">
          <div>
            <button type="button" class="btn btn-ghost btn-sm" id="exit-quiz-btn">← 一覧へ戻る</button>
            <div style="font-size:15px;font-weight:800;margin-top:4px;">${esc(s.title)}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-open-scratchpad="1">✏️ 計算メモ</button>
            <span class="pill primary">第 ${s.index + 1} 問 / ${s.questions.length} 問</span>
          </div>
        </div>

        <article class="question-card">
          <div class="q-meta">
            <span class="pill ${q.level === 1 ? "asset" : "liability"}">${q.level === 1 ? "Lv.1 感覚クイズ" : "Lv.2 CBT実践"}</span>
            ${(q.tags || []).map((t) => `<span class="pill concept">${renderFuriganaOnly(t)}</span>`).join("")}
            ${s.shuffle && q.hasShuffle ? `<span class="pill success">🔀 数字シャッフル中</span>` : ""}
          </div>
          <p class="q-prompt">${renderTextWithGlossary(q.question)}</p>
          ${inputHTML}
          <div class="confidence-bar">
            <label class="checkbox-label">
              <input type="checkbox" id="quiz-low-conf" ${ans.lowConfidence ? "checked" : ""} ${sub ? "disabled" : ""} />
              <span>自信なし（正解しても復習リストに残す）</span>
            </label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${!sub
                ? `<button type="button" class="btn btn-primary" id="submit-quiz-answer-btn">解答して採点する</button>`
                : !isLast
                  ? `<button type="button" class="btn btn-primary" id="next-quiz-q-btn">次の問題へ →</button>`
                  : `<button type="button" class="btn btn-success" id="finish-quiz-session-btn">✓ 完了して戻る</button>`
              }
            </div>
          </div>
          ${resultHTML}
        </article>
      </div>
    `;
  }

  /* ================= SMART REVIEW VIEW ================= */
  function renderReviewView() {
    const allWithProgress = App.questions
      .map((q) => ({ q, p: state.progress[q.id] }))
      .filter((x) => x.p);

    const r0Count = allWithProgress.filter((x) => x.p.status === "review0").length;
    const r1Count = allWithProgress.filter((x) => x.p.status === "review1").length;
    const pendingCount = r0Count + r1Count;
    const masteredCount = allWithProgress.filter((x) => x.p.status === "mastered").length;

    const items = allWithProgress.filter((x) => {
      if (reviewFilter === "pending") return x.p.status === "review0" || x.p.status === "review1";
      return x.p.status === reviewFilter;
    });

    const statusOrder = { review0: 0, review1: 1, mastered: 2 };
    items.sort((a, b) => statusOrder[a.p.status] - statusOrder[b.p.status]);

    const actionableIds = items.filter((x) => x.p.status !== "mastered").map((x) => x.q.id);
    const listHtml = items.length
      ? items.map(({ q, p }) => {
          const preview = resolveQuestion(q, false);
          const pill = p.status === "mastered"
            ? `<span class="pill success">マスター卒業</span>`
            : p.status === "review1"
              ? `<span class="pill warning">定着確認・あと1回</span>`
              : `<span class="pill danger">要復習</span>`;
          return `
            <div class="review-item">
              <div class="review-item-main">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  ${pill}
                  <span class="lesson-id-badge">${esc(q.lessonId)}</span>
                  ${p.lastConfidence === "low" ? `<span class="pill warning">自信なし</span>` : ""}
                  <span class="muted-text">挑戦 ${p.attempts}回</span>
                </div>
                <div class="review-item-title">${renderFuriganaOnly(preview.question.slice(0, 72))}${preview.question.length > 72 ? "…" : ""}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" data-open-lesson-modal="${esc(q.lessonId)}">講義を見る</button>
                <button type="button" class="btn btn-primary btn-sm" data-review-single="${esc(q.id)}">解き直す</button>
              </div>
            </div>`;
        }).join("")
      : (reviewFilter !== "mastered" && masteredCount > 0
          ? `<div class="card" style="text-align:center;padding:36px 20px;">
              <div style="font-size:32px;margin-bottom:8px;">✨</div>
              <h3 class="section-title">現在、復習が必要な問題はありません！</h3>
              <p class="muted-text">一発正解した問題や復習を卒業した問題（${masteredCount}問）は「マスター卒業」タブに記録されています。間違えた問題や「自信なし」にチェックした問題だけがここに入ります。</p>
              <button type="button" class="btn btn-primary" data-go-view="practice">新しい問題に挑戦する</button>
            </div>`
          : `<div class="card" style="text-align:center;padding:36px 20px;">
              <div style="font-size:32px;margin-bottom:8px;">🌱</div>
              <h3 class="section-title">該当する復習データはまだありません</h3>
              <p class="muted-text">テストや特訓道場を解くと、間違えた問題や「自信なし」にチェックした問題が自動でここに入ります。</p>
              <button type="button" class="btn btn-primary" data-go-view="practice">テスト・道場を解いてみる</button>
            </div>`);

    return `
      <div class="review-controls">
        <div class="filter-group">
          ${[
            ["pending", `復習対象（${pendingCount}）`],
            ["review0", `要復習（${r0Count}）`],
            ["review1", `定着確認・あと1回（${r1Count}）`],
            ["mastered", `マスター卒業（${masteredCount}）`]
          ].map(([k, lbl]) => `<button type="button" class="btn-chip ${reviewFilter === k ? "active" : ""}" data-review-filter="${k}">${lbl}</button>`).join("")}
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <label class="toggle-switch">
            <input type="checkbox" id="review-shuffle-toggle" ${reviewShuffle ? "checked" : ""} />
            <span>🔀 数字シャッフル再出題</span>
          </label>
          <button type="button" class="btn btn-primary btn-sm" id="start-all-review-btn" ${actionableIds.length === 0 ? "disabled" : ""}>
            未克服をまとめて復習（${actionableIds.length}問）
          </button>
        </div>
      </div>
      <div class="review-list">${listHtml}</div>
    `;
  }

  /* ================= MOCK EXAM CBT VIEW ================= */
  function getActiveExam() {
    if (!mockSession) return App.mockExams[0];
    return App.mockExams.find((m) => m.id === mockSession.examId) || App.mockExams[0];
  }

  function startMockExam(examId) {
    const exam = App.mockExams.find((m) => m.id === examId) || App.mockExams[0];
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockSession = {
      examId: exam.id,
      activeTab: 0,
      remainingSeconds: exam.durationSeconds,
      paused: false,
      flags: {},
      answers: {},
      submitted: false,
      result: null
    };
    mockTimerInterval = setInterval(() => {
      if (!mockSession || mockSession.paused || mockSession.submitted) return;
      mockSession.remainingSeconds = Math.max(0, mockSession.remainingSeconds - 1);
      const tEl = $("#mock-timer");
      if (tEl) {
        tEl.textContent = formatTime(mockSession.remainingSeconds);
        tEl.classList.toggle("warn", mockSession.remainingSeconds <= 600 && mockSession.remainingSeconds > 300);
        tEl.classList.toggle("danger", mockSession.remainingSeconds <= 300);
      }
      if (mockSession.remainingSeconds === 0) {
        submitMockExam();
      }
    }, 1000);
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function submitMockExam() {
    if (!mockSession || mockSession.submitted) return;
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockTimerInterval = null;

    const exam = getActiveExam();
    const sectionScores = [];
    let totalScore = 0;

    exam.sections.forEach((sec) => {
      let secScore = 0;
      let secMax = 0;
      sec.items.forEach((it) => {
        const ans = mockSession.answers[it.id] || {};
        if (it.type === "journal") {
          secMax += it.points;
          if (gradeJournal(it, ans)) secScore += it.points;
        } else if (it.type === "number") {
          (it.fields || []).forEach((f, idx) => {
            secMax += it.points;
            const v = parseNumeric(ans.values?.[idx]);
            if (!isNaN(v) && Math.abs(v - f.answer) < 0.0001) secScore += it.points;
          });
        }
      });
      sectionScores.push({ label: sec.tabLabel, score: secScore, max: secMax });
      totalScore += secScore;
    });

    const passed = totalScore >= exam.passingScore;
    mockSession.submitted = true;
    mockSession.result = { totalScore, passed, sectionScores };
    state.mockHistory.push({
      examId: exam.id,
      examTitle: exam.title,
      date: new Date().toISOString(),
      score: totalScore,
      total: exam.totalPoints,
      passed,
      sectionScores
    });
    saveState();
    markStudyToday();
    updateGlobalChrome();
    renderCurrentView();
    if (passed) {
      openCelebrationModal(
        "🎊",
        "合格ライン突破！",
        `${totalScore}点 / 100点 おめでとう！`,
        `${exam.title} で合格基準（70点以上）を達成しました！この調子なら本番も大丈夫です！`
      );
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderMockView() {
    if (!mockSession) {
      const cardsHtml = App.mockExams.map((ex) => {
        const runs = state.mockHistory.filter((h) => h.examId === ex.id || (!h.examId && ex.id === "mock-cbt-01"));
        const best = runs.length ? Math.max(...runs.map((r) => r.score)) : null;
        return `
          <div class="mock-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="pill primary">${esc(ex.themeBadge || "本番形式")}</span>
              ${best !== null ? `<span class="pill ${best >= ex.passingScore ? "success" : "warning"}">最高 ${best}点（${runs.length}回）</span>` : `<span class="pill concept">未受験</span>`}
            </div>
            <h3>${esc(ex.title)}</h3>
            <p>${esc(ex.summary || "90分・100点満点・70点合格の本番ネット試験準拠セット。")}</p>
            <button type="button" class="btn btn-primary" data-start-mock="${esc(ex.id)}">⏱️ 90分模試を開始する</button>
          </div>`;
      }).join("");

      const histHtml = state.mockHistory.length
        ? `<div class="card" style="margin-top:20px;">
            <h3 class="section-title" style="margin-bottom:10px;">過去の模試結果</h3>
            <table class="exam-data-table">
              <thead><tr><th>模試</th><th>受験日時</th><th class="num">得点</th><th>判定</th></tr></thead>
              <tbody>
                ${state.mockHistory.slice().reverse().map((h) => `
                  <tr>
                    <td>${esc(h.examTitle || "第1回 CBT本番模試")}</td>
                    <td>${new Date(h.date).toLocaleString("ja-JP")}</td>
                    <td class="num"><strong>${h.score} / ${h.total}点</strong></td>
                    <td>${h.passed ? `<span class="pill success">合格</span>` : `<span class="pill warning">あと${70 - h.score}点</span>`}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`
        : "";
      return `
        <div class="section-header">
          <div>
            <h2 class="section-title">⏱️ 日商簿記2級 CBT本番模擬試験（全3回・計300点分）</h2>
            <p class="section-sub">すべて本番ネット試験準拠（90分・100点満点・70点合格）。第1回〜第3回で出題論点を幅広くカバーしています。</p>
          </div>
        </div>
        <div class="mock-grid">${cardsHtml}</div>
        ${histHtml}
      `;
    }

    const activeExam = getActiveExam();
    if (mockSession.submitted && mockSession.result) {
      const r = mockSession.result;
      const missedPrereqSet = new Set();
      const details = activeExam.sections.map((sec) => {
        const itemsHtml = sec.items.map((it) => {
          const ans = mockSession.answers[it.id] || {};
          if (it.type === "journal") {
            const ok = gradeJournal(it, ans);
            if (!ok) (it.prerequisiteLessons || []).forEach((id) => missedPrereqSet.add(id));
            return `
              <div class="card card-compact" style="margin-bottom:10px;border-left:4px solid ${ok ? "var(--success)" : "var(--danger)"};">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                  <strong>${renderFuriganaOnly(it.question)}</strong>
                  <span class="pill ${ok ? "success" : "danger"}">${ok ? `正解 +${it.points}点` : `不正解 0/${it.points}点`}</span>
                </div>
                ${renderDiagram({
                  type: "journal_example",
                  caption: "正解仕訳",
                  debit: it.debit.map((e) => ({ account: e.account, amount: e.amount, cat: "asset" })),
                  credit: it.credit.map((e) => ({ account: e.account, amount: e.amount, cat: "revenue" }))
                })}
                <div class="muted-text">${renderTextWithGlossary(it.explanation)}</div>
                ${renderPrereqButtons(it.prerequisiteLessons)}
                ${!ok && it.prerequisiteLessons?.length ? `<div style="margin-top:8px;"><button type="button" class="btn btn-outline btn-sm" data-add-prereq-review="${esc(it.prerequisiteLessons.join(","))}">＋ この論点の単元問題をスマート復習に追加</button></div>` : ""}
              </div>`;
          }
          let anyWrong = false;
          const fieldRows = (it.fields || []).map((f, idx) => {
            const v = parseNumeric(ans.values?.[idx]);
            const ok = !isNaN(v) && Math.abs(v - f.answer) < 0.0001;
            if (!ok) anyWrong = true;
            return `<tr>
              <td>${renderFuriganaOnly(f.label)}</td>
              <td class="num">${isNaN(v) ? "未入力" : `${fmtNum(v)}${esc(f.unit || "")}`}</td>
              <td class="num"><strong>${fmtNum(f.answer)}${esc(f.unit || "")}</strong></td>
              <td>${ok ? `<span class="pill success">+${it.points}点</span>` : `<span class="pill danger">0点</span>`}</td>
            </tr>`;
          }).join("");
          if (anyWrong) (it.prerequisiteLessons || []).forEach((id) => missedPrereqSet.add(id));
          return `
            <div class="card card-compact" style="margin-bottom:10px;">
              <strong>${renderFuriganaOnly(it.question)}</strong>
              <table class="exam-data-table">
                <thead><tr><th>項目</th><th class="num">あなたの解答</th><th class="num">正解</th><th>判定</th></tr></thead>
                <tbody>${fieldRows}</tbody>
              </table>
              <div class="muted-text">${renderTextWithGlossary(it.explanation)}</div>
              ${renderPrereqButtons(it.prerequisiteLessons)}
              ${anyWrong && it.prerequisiteLessons?.length ? `<div style="margin-top:8px;"><button type="button" class="btn btn-outline btn-sm" data-add-prereq-review="${esc(it.prerequisiteLessons.join(","))}">＋ この論点の単元問題をスマート復習に追加</button></div>` : ""}
            </div>`;
        }).join("");
        return `<section style="margin-bottom:20px;"><h3 class="section-title" style="margin-bottom:10px;">${renderFuriganaOnly(sec.title)}</h3>${itemsHtml}</section>`;
      }).join("");

      const missedLessonsList = Array.from(missedPrereqSet);
      return `
        <div class="exam-score-hero ${r.passed ? "pass" : "fail"}">
          <div style="font-size:13px;font-weight:700;opacity:0.85;margin-bottom:4px;">${esc(activeExam.title)}</div>
          <div style="font-size:14px;font-weight:800;margin-bottom:6px;">${r.passed ? "🎉 合格ライン突破！" : "💪 もう一歩！間違えた単元を復習しよう"}</div>
          <div class="exam-score-big">${r.totalScore}<span style="font-size:20px;"> / 100点</span></div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
            ${r.sectionScores.map((s) => `<span class="pill concept">${esc(s.label)}: ${s.score}/${s.max}点</span>`).join("")}
          </div>
          <div style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            ${missedLessonsList.length ? `<button type="button" class="btn btn-success" data-add-prereq-review="${esc(missedLessonsList.join(","))}">🔁 間違えた論点をスマート復習に一括追加（${missedLessonsList.length}単元）</button>` : ""}
            <button type="button" class="btn btn-primary" data-start-mock="${esc(activeExam.id)}">もう一度受験する</button>
            <button type="button" class="btn btn-outline" id="exit-mock-btn">模試一覧へ戻る</button>
          </div>
        </div>
        ${details}
      `;
    }

    const sec = activeExam.sections[mockSession.activeTab];
    const tabs = activeExam.sections.map((s, i) => `
      <button type="button" class="exam-tab ${i === mockSession.activeTab ? "active" : ""} ${mockSession.flags[s.id] ? "flagged" : ""}" data-mock-tab="${i}">
        ${esc(s.tabLabel)}
      </button>`).join("");

    const itemsHtml = sec.items.map((it) => {
      const ans = mockSession.answers[it.id] || {};
      let body = "";
      if (it.type === "journal") {
        body = renderJournalInputHTML(`mock-${it.id}`, it, ans, false);
      } else {
        body = `<div class="number-fields-grid">` +
          (it.fields || []).map((f, idx) => `
            <div class="num-field-card">
              <label class="num-field-label" for="mock-${esc(it.id)}-${idx}">${renderFuriganaOnly(f.label)}</label>
              <div class="num-field-input-wrap">
                <button type="button" class="num-sign-btn" data-toggle-sign="mock-${esc(it.id)}-${idx}" title="プラス／マイナス（△不利差異）切替" aria-label="プラスマイナス切替">±</button>
                <input id="mock-${esc(it.id)}-${idx}" type="text" inputmode="decimal" class="form-input amount-input mock-num-input" data-item-id="${esc(it.id)}" data-num-idx="${idx}" value="${esc(ans.values?.[idx] ?? "")}" placeholder="金額・数値" />
                <span class="num-unit">${esc(f.unit || "")}</span>
              </div>
            </div>`).join("") + `</div>`;
      }
      return `
        <article class="question-card" style="margin-bottom:14px;">
          <p class="q-prompt">${renderTextWithGlossary(it.question)}</p>
          ${body}
        </article>`;
    }).join("");

    return `
      <div class="mock-topbar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <span class="timer-display" id="mock-timer">${formatTime(mockSession.remainingSeconds)}</span>
          <button type="button" class="btn btn-outline btn-sm" id="toggle-mock-pause-btn">${mockSession.paused ? "▶ 再開" : "⏸ 一時停止"}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="toggle-mock-flag-btn">${mockSession.flags[sec.id] ? "🚩 見直しフラグ解除" : "🏳 この大問にフラグ"}</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" data-open-scratchpad="1">✏️ 計算メモ</button>
          <button type="button" class="btn btn-success btn-sm" id="submit-mock-btn">採点して提出する</button>
        </div>
      </div>
      <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">受験中：${esc(activeExam.title)}</div>
      <div class="exam-tabs">${tabs}</div>
      <div class="card" style="margin-bottom:14px;">
        <h2 class="section-title">${renderFuriganaOnly(sec.title)}</h2>
        <p class="section-sub">${renderFuriganaOnly(sec.intro)}</p>
        ${annotateHtmlWithFurigana(sec.referenceHtml || "")}
      </div>
      ${itemsHtml}
    `;
  }

  /* ================= AUXILIARY PANELS ================= */
  function renderFiveElemList(query = "") {
    const q = query.trim();
    const qHira = q.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    const entries = Object.entries(App.glossary).filter(([term, data]) => {
      if (!q) return true;
      return (
        term.includes(q) ||
        (data.reading && data.reading.includes(qHira)) ||
        data.short.includes(q) ||
        data.badge.includes(q)
      );
    });
    $("#elem-account-list").innerHTML = entries
      .map(
        ([term, data]) => `
        <div class="elem-acc-card">
          <div class="elem-acc-top">
            <div class="elem-acc-term-stack">
              ${state.furigana && data.reading && /[一-龠々]/.test(term) ? `<span class="elem-acc-reading">${esc(data.reading)}</span>` : ""}
              <strong>${esc(term)}</strong>
            </div>
            <span class="pill ${esc(data.category)}">${esc(data.badge)}</span>
          </div>
          <div class="elem-acc-short">${renderFuriganaOnly(data.short)}</div>
        </div>`
      )
      .join("") || `<p class="muted-text">該当する科目が見つかりません。</p>`;
  }

  function openGlossaryPopover(term, anchorEl) {
    const data = App.glossary[term];
    if (!data) return;
    const pop = $("#glossary-popover");
    const readingEl = $("#glossary-pop-reading");
    if (readingEl) {
      if (data.reading && /[一-龠々]/.test(term)) {
        readingEl.textContent = data.reading;
        readingEl.hidden = false;
      } else {
        readingEl.textContent = "";
        readingEl.hidden = true;
      }
    }
    $("#glossary-pop-term").textContent = term;
    const badge = $("#glossary-pop-badge");
    badge.textContent = data.badge;
    badge.className = `glossary-badge pill ${data.category}`;
    $("#glossary-pop-short").innerHTML = renderFuriganaOnly(data.short);
    $("#glossary-pop-detail").innerHTML = renderFuriganaOnly(data.detail);
    pop.hidden = false;

    const rect = anchorEl.getBoundingClientRect();
    const top = Math.min(window.innerHeight - 230, Math.max(12, rect.bottom + 8));
    const left = Math.min(window.innerWidth - 332, Math.max(12, rect.left));
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
  }

  function openLessonModal(lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    $("#lesson-modal-title").innerHTML = `${esc(lesson.id)} ${renderFuriganaOnly(lesson.title)}`;
    $("#lesson-modal-body").innerHTML = lesson.slides
      .map(
        (s, i) => `
        <div class="slide-card" style="margin-bottom:14px;">
          <div class="slide-step-label">STEP ${i + 1} / ${lesson.slides.length}</div>
          <h3 class="slide-title" style="font-size:17px;">${renderFuriganaOnly(s.title)}</h3>
          ${renderDiagram(s.diagram)}
          <div class="slide-body" style="font-size:14px;">${renderTextWithGlossary(s.body)}</div>
          <div class="slide-keypoint">💡 ${renderTextWithGlossary(s.keyPoint)}</div>
        </div>`
      )
      .join("");
    $("#lesson-modal").hidden = false;
  }

  /* ================= CALCULATOR ================= */
  function updateCalcUI() {
    $("#calc-history").textContent = calcExpr || "\u00a0";
    $("#calc-display").textContent = calcDisplay;
  }

  function evalCalcPair(a, op, b) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b === 0 ? Infinity : a / b;
    return b;
  }

  function handleCalcKey(k) {
    if (k === "C") {
      calcExpr = "";
      calcDisplay = "0";
      calcJustEvaluated = false;
      calcPendingOp = null;
      calcRunningVal = null;
      calcChainHistory = "";
    } else if (k === "BS") {
      if (calcJustEvaluated) {
        calcDisplay = "0";
        calcJustEvaluated = false;
      } else {
        calcDisplay = calcDisplay.length > 1 ? calcDisplay.slice(0, -1) : "0";
      }
    } else if (["+", "-", "*", "/"].includes(k)) {
      if (calcDisplay === "エラー") return;
      const cur = parseFloat(calcDisplay);
      if (calcPendingOp !== null && calcRunningVal !== null) {
        if (calcJustEvaluated) {
          // Consecutive operator press: switch operator without doubling operand
          calcPendingOp = k;
          calcExpr = `${calcChainHistory} ${k} `;
        } else {
          const nextVal = evalCalcPair(calcRunningVal, calcPendingOp, cur);
          if (!isFinite(nextVal)) {
            calcDisplay = "エラー";
            calcExpr = "";
            calcPendingOp = null;
            calcRunningVal = null;
            calcChainHistory = "";
          } else {
            calcRunningVal = Number(nextVal.toPrecision(12));
            calcDisplay = String(calcRunningVal);
            calcChainHistory = `${calcChainHistory} ${calcPendingOp} ${cur}`;
            calcPendingOp = k;
            calcExpr = `${calcChainHistory} ${k} `;
          }
        }
      } else {
        calcRunningVal = isNaN(cur) ? 0 : cur;
        calcChainHistory = String(calcRunningVal);
        calcPendingOp = k;
        calcExpr = `${calcChainHistory} ${k} `;
      }
      calcJustEvaluated = true;
    } else if (k === "%") {
      const num = parseFloat(calcDisplay);
      if (!isNaN(num)) {
        calcDisplay = String(Number((num / 100).toPrecision(12)));
      }
    } else if (k === "=") {
      if (calcPendingOp === null || calcRunningVal === null || calcDisplay === "エラー") return;
      const cur = parseFloat(calcDisplay);
      const full = `${calcChainHistory} ${calcPendingOp} ${isNaN(cur) ? 0 : cur}`;
      const result = evalCalcPair(calcRunningVal, calcPendingOp, isNaN(cur) ? 0 : cur);
      if (isFinite(result)) {
        calcExpr = `${full} =`;
        calcDisplay = String(Number(result.toPrecision(12)));
      } else {
        calcExpr = "";
        calcDisplay = "エラー";
      }
      calcPendingOp = null;
      calcRunningVal = null;
      calcChainHistory = "";
      calcJustEvaluated = true;
    } else {
      if (calcJustEvaluated || calcDisplay === "エラー") {
        if (calcPendingOp === null) calcExpr = "";
        calcDisplay = k === "." ? "0." : (k === "00" || k === "000" ? "0" : k);
        calcJustEvaluated = false;
      } else {
        if (k === "." && calcDisplay.includes(".")) return;
        if (calcDisplay === "0" && k !== ".") {
          calcDisplay = k === "00" || k === "000" ? "0" : k;
        } else {
          calcDisplay += k;
        }
      }
    }
    updateCalcUI();
  }

  /* ================= EVENTS ================= */
  function syncJournalStateFromInput(el) {
    const prefix = el.dataset.prefix;
    const side = el.dataset.side;
    const idx = Number(el.dataset.idx);
    let targetObj = null;
    if (prefix === "quiz-j" && quizSession) {
      const q = quizSession.questions[quizSession.index];
      quizSession.answers[q.id] = quizSession.answers[q.id] || { debit: [], credit: [] };
      targetObj = quizSession.answers[q.id];
    } else if (prefix.startsWith("mock-") && mockSession) {
      const itemId = prefix.slice(5);
      mockSession.answers[itemId] = mockSession.answers[itemId] || { debit: [], credit: [] };
      targetObj = mockSession.answers[itemId];
    }
    if (!targetObj) return;
    targetObj[side] = targetObj[side] || [];
    targetObj[side][idx] = targetObj[side][idx] || { account: "", amount: "" };
    if (el.classList.contains("ji-acc")) targetObj[side][idx].account = el.value;
    else targetObj[side][idx].amount = el.value;

    const dSum = (targetObj.debit || []).reduce((s, r) => s + (parseNumeric(r?.amount) || 0), 0);
    const cSum = (targetObj.credit || []).reduce((s, r) => s + (parseNumeric(r?.amount) || 0), 0);
    const dEl = document.getElementById(`${prefix}-debit-sum`);
    const cEl = document.getElementById(`${prefix}-credit-sum`);
    const bEl = document.getElementById(`${prefix}-balance`);
    if (dEl) dEl.textContent = `${fmtNum(dSum)}円`;
    if (cEl) cEl.textContent = `${fmtNum(cSum)}円`;
    if (bEl) {
      const ok = dSum > 0 && dSum === cSum;
      bEl.className = `balance-indicator ${ok ? "ok" : "ng"}`;
      bEl.textContent = ok
        ? "✓ 貸借一致しています"
        : dSum === 0 && cSum === 0
          ? "勘定科目と金額を入力してください"
          : `⚠ 差額があります（${fmtNum(Math.abs(dSum - cSum))}円）`;
    }
  }

  document.addEventListener("focusin", (e) => {
    if (e.target.matches(".amount-input")) {
      lastFocusedAmountInput = e.target;
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches(".ji-amt")) syncJournalStateFromInput(t);
    else if (t.matches(".quiz-num-input") && quizSession) {
      const q = quizSession.questions[quizSession.index];
      quizSession.answers[q.id] = quizSession.answers[q.id] || { values: [] };
      quizSession.answers[q.id].values = quizSession.answers[q.id].values || [];
      quizSession.answers[q.id].values[Number(t.dataset.numIdx)] = t.value;
    } else if (t.matches(".mock-num-input") && mockSession) {
      const id = t.dataset.itemId;
      mockSession.answers[id] = mockSession.answers[id] || { values: [] };
      mockSession.answers[id].values = mockSession.answers[id].values || [];
      mockSession.answers[id].values[Number(t.dataset.numIdx)] = t.value;
    } else if (t.id === "elem-search-input") {
      renderFiveElemList(t.value);
    } else if (t.id === "memo-textarea") {
      state.memo = t.value;
      saveState();
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches(".ji-acc")) syncJournalStateFromInput(t);
    else if (t.id === "quiz-low-conf" && quizSession) {
      const q = quizSession.questions[quizSession.index];
      quizSession.answers[q.id] = quizSession.answers[q.id] || {};
      quizSession.answers[q.id].lowConfidence = t.checked;
    } else if (t.id === "review-shuffle-toggle") {
      reviewShuffle = t.checked;
      showToast(reviewShuffle ? "数字シャッフルをONにしました" : "数字シャッフルをOFFにしました");
    } else if (t.id === "modal-furigana-toggle") {
      toggleFurigana(t.checked);
    } else if (t.id === "exam-date-input") {
      state.examDate = t.value || "";
      saveState();
      renderCurrentView();
      if (state.examDate) showToast(`目標試験日を ${state.examDate} に設定しました`);
    } else if (t.id === "import-data-input" && t.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          state = migrateProgressState(Object.assign(defaultState(), imported));
          saveState();
          $("#memo-textarea").value = state.memo || "";
          updateGlobalChrome();
          renderCurrentView();
          const msg = $("#data-status-msg");
          msg.textContent = "✓ 学習データを復元しました。";
          msg.hidden = false;
        } catch (err) {
          const msg = $("#data-status-msg");
          msg.textContent = "✕ JSONファイルの読み込みに失敗しました。";
          msg.hidden = false;
        }
      };
      reader.readAsText(t.files[0]);
    }
  });

  document.addEventListener("focusout", (e) => {
    const t = e.target;
    if (t.matches(".amount-input") && t.value.trim() !== "") {
      const num = parseNumeric(t.value);
      if (!isNaN(num)) {
        t.value = num.toLocaleString("ja-JP");
        if (t.matches(".ji-amt")) syncJournalStateFromInput(t);
      }
    }
  });

  document.addEventListener("click", (e) => {
    // Close glossary popover when clicking outside
    const pop = $("#glossary-popover");
    if (!pop.hidden && !e.target.closest("#glossary-popover") && !e.target.closest(".glossary-term")) {
      pop.hidden = true;
    }

    const gTerm = e.target.closest(".glossary-term");
    if (gTerm) {
      openGlossaryPopover(gTerm.dataset.term, gTerm);
      return;
    }

    const navBtn = e.target.closest("[data-view]");
    if (navBtn) {
      if (navBtn.dataset.view === "practice") quizSession = null;
      navigate(navBtn.dataset.view);
      return;
    }

    const goView = e.target.closest("[data-go-view]");
    if (goView) {
      navigate(goView.dataset.goView);
      return;
    }

    const scratchBtn = e.target.closest("[data-open-scratchpad]");
    if (scratchBtn) {
      if (window.BokiHandwriting) window.BokiHandwriting.toggle();
      return;
    }

    const openStage = e.target.closest("[data-open-stage]");
    if (openStage) {
      const sid = Number(openStage.dataset.openStage);
      if (sid === 6) navigate("mock");
      else navigate("learn", { stage: sid });
      return;
    }

    const learnTab = e.target.closest("[data-learn-tab]");
    if (learnTab) {
      learnFilterStage = learnTab.dataset.learnTab;
      renderCurrentView();
      return;
    }

    const startLesson = e.target.closest("[data-start-lesson]");
    if (startLesson) {
      navigate("learn", { lessonId: startLesson.dataset.startLesson });
      return;
    }

    const slideDot = e.target.closest("[data-slide-idx]");
    if (slideDot) {
      activeSlideIndex = Number(slideDot.dataset.slideIdx);
      renderCurrentView();
      return;
    }

    const startQuiz = e.target.closest("[data-start-unit-quiz]");
    if (startQuiz) {
      startUnitQuiz(startQuiz.dataset.startUnitQuiz, false);
      return;
    }

    const toggleSignBtn = e.target.closest("[data-toggle-sign]");
    if (toggleSignBtn) {
      const targetId = toggleSignBtn.dataset.toggleSign;
      const inp = document.getElementById(targetId);
      if (inp && !inp.disabled) {
        const v = String(inp.value || "").trim().replace(/^[△▲−－]/, "-");
        if (v === "" || v === "0") inp.value = "-";
        else if (v.startsWith("-")) inp.value = v.slice(1);
        else inp.value = "-" + v;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.focus();
      }
      return;
    }

    const startQuizShuf = e.target.closest("[data-start-unit-shuffle]");
    if (startQuizShuf) {
      startUnitQuiz(startQuizShuf.dataset.startUnitShuffle, true, false);
      return;
    }

    const startQuizLv2 = e.target.closest("[data-start-unit-lv2]");
    if (startQuizLv2) {
      startUnitQuiz(startQuizLv2.dataset.startUnitLv2, false, true);
      return;
    }

    const practiceTab = e.target.closest("[data-practice-tab]");
    if (practiceTab) {
      practiceFilterStage = practiceTab.dataset.practiceTab;
      renderCurrentView();
      return;
    }

    const dojoCountBtn = e.target.closest("[data-dojo-count]");
    if (dojoCountBtn) {
      dojoCount = Number(dojoCountBtn.dataset.dojoCount);
      renderCurrentView();
      return;
    }

    const installBtn = e.target.closest("[data-open-install]");
    if (installBtn) {
      handleInstallClick();
      return;
    }

    const addPrereqBtn = e.target.closest("[data-add-prereq-review]");
    if (addPrereqBtn) {
      const ids = addPrereqBtn.dataset.addPrereqReview.split(",").filter(Boolean);
      const count = addLessonsToReview(ids);
      showToast(count > 0 ? `🔁 スマート復習ボックスに ${count}問 追加しました！` : "すでに対象の問題は要復習に入っています");
      return;
    }

    const startMockBtn = e.target.closest("[data-start-mock]");
    if (startMockBtn) {
      startMockExam(startMockBtn.dataset.startMock);
      return;
    }

    const dojoBtn = e.target.closest("[data-start-dojo]");
    if (dojoBtn) {
      startDojo(dojoBtn.dataset.startDojo);
      return;
    }

    const modalLessonBtn = e.target.closest("[data-open-lesson-modal]");
    if (modalLessonBtn) {
      openLessonModal(modalLessonBtn.dataset.openLessonModal);
      return;
    }

    const choiceBtn = e.target.closest("[data-select-choice]");
    if (choiceBtn && quizSession) {
      const q = quizSession.questions[quizSession.index];
      if (quizSession.submitted[q.id]) return;
      quizSession.answers[q.id] = quizSession.answers[q.id] || {};
      quizSession.answers[q.id].choiceIndex = Number(choiceBtn.dataset.selectChoice);
      renderCurrentView();
      return;
    }

    const revFilter = e.target.closest("[data-review-filter]");
    if (revFilter) {
      reviewFilter = revFilter.dataset.reviewFilter;
      renderCurrentView();
      return;
    }

    const revSingle = e.target.closest("[data-review-single]");
    if (revSingle) {
      startReviewSession([revSingle.dataset.reviewSingle]);
      return;
    }

    const mockTab = e.target.closest("[data-mock-tab]");
    if (mockTab && mockSession) {
      mockSession.activeTab = Number(mockTab.dataset.mockTab);
      renderCurrentView();
      return;
    }

    const calcBtn = e.target.closest("[data-calc]");
    if (calcBtn) {
      handleCalcKey(calcBtn.dataset.calc);
      return;
    }

    const tplBtn = e.target.closest("[data-memo-tpl]");
    if (tplBtn) {
      const ta = $("#memo-textarea");
      const tpls = {
        t_account: "\n[勘定名]\n----------｜----------\n          ｜          \n          ｜          \n",
        box: "\n[原価ボックス]\n月初:    ( )｜完成:    ( )\n投入:    ( )｜月末:    ( )\n",
        timetable: "\n[連結タイムテーブル]\n獲得日 → 1年目末 → 2年目末\n資本金:   \n利益剰余: \nのれん:   \n非支配:   \n"
      };
      ta.value += tpls[tplBtn.dataset.memoTpl] || "";
      state.memo = ta.value;
      saveState();
      ta.focus();
      return;
    }

    // Specific ID actions (use closest so clicks on child <span> icons/labels work reliably)
    const idTarget = e.target.closest("button[id], #five-elem-backdrop");
    switch (idTarget ? idTarget.id : "") {
      case "back-to-learn-list-btn":
        activeLessonId = null;
        renderCurrentView();
        break;
      case "prev-slide-btn":
        activeSlideIndex = Math.max(0, activeSlideIndex - 1);
        renderCurrentView();
        break;
      case "next-slide-btn":
        activeSlideIndex++;
        renderCurrentView();
        break;
      case "finish-lesson-btn":
        if (activeLessonId) {
          const doneId = activeLessonId;
          state.completedLessons[doneId] = true;
          markStudyToday();
          saveState();
          updateGlobalChrome();
          showToast(`✓ 単元 ${doneId} を完了しました！`);
          startUnitQuiz(doneId, false);
          checkAndTriggerStageCelebration(doneId);
        }
        break;
      case "exit-quiz-btn":
      case "finish-quiz-session-btn":
        const backMode = quizSession?.mode;
        quizSession = null;
        if (backMode === "review") navigate("review");
        else renderCurrentView();
        break;
      case "submit-quiz-answer-btn": {
        if (!quizSession) break;
        const q = quizSession.questions[quizSession.index];
        const ans = quizSession.answers[q.id] || {};
        let isCorrect = false;
        if (q.type === "choice") isCorrect = ans.choiceIndex === q.answerIndex;
        else if (q.type === "journal") isCorrect = gradeJournal(q, ans);
        else if (q.type === "number") isCorrect = gradeNumber(q, ans);
        const lowConf = !!ans.lowConfidence;
        const updated = recordProgress(q.id, isCorrect, lowConf);
        quizSession.submitted[q.id] = { isCorrect, lowConfidence: lowConf, newStatus: updated.status };
        renderCurrentView();
        break;
      }
      case "next-quiz-q-btn":
        if (quizSession) {
          quizSession.index++;
          renderCurrentView();
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        break;
      case "start-all-review-btn": {
        const ids = App.questions
          .filter((q) => {
            const p = state.progress[q.id];
            if (!p || p.status === "mastered") return false;
            return reviewFilter === "pending" || reviewFilter === "all" || p.status === reviewFilter;
          })
          .map((q) => q.id);
        startReviewSession(ids);
        break;
      }
      case "start-mock-btn":
      case "retry-mock-btn":
        startMockExam();
        break;
      case "exit-mock-btn":
        if (mockTimerInterval) clearInterval(mockTimerInterval);
        mockSession = null;
        renderCurrentView();
        break;
      case "toggle-mock-pause-btn":
        if (mockSession) {
          mockSession.paused = !mockSession.paused;
          renderCurrentView();
        }
        break;
      case "toggle-mock-flag-btn":
        if (mockSession) {
          const sid = getActiveExam().sections[mockSession.activeTab].id;
          mockSession.flags[sid] = !mockSession.flags[sid];
          renderCurrentView();
        }
        break;
      case "submit-mock-btn":
        submitMockExam();
        break;
      case "toggle-five-elem-btn": {
        const dr = $("#five-elem-drawer");
        const bd = $("#five-elem-backdrop");
        const open = dr.hidden;
        dr.hidden = !open;
        bd.hidden = !open;
        if (open) renderFiveElemList($("#elem-search-input").value);
        break;
      }
      case "close-five-elem-btn":
      case "five-elem-backdrop":
        $("#five-elem-drawer").hidden = true;
        $("#five-elem-backdrop").hidden = true;
        break;
      case "toggle-calc-btn": {
        const p = $("#calc-panel");
        p.hidden = !p.hidden;
        e.target.closest(".tool-btn")?.classList.toggle("active", !p.hidden);
        break;
      }
      case "close-calc-btn":
        $("#calc-panel").hidden = true;
        $("#toggle-calc-btn").classList.remove("active");
        break;
      case "calc-insert-btn":
        if (lastFocusedAmountInput && !lastFocusedAmountInput.disabled && calcDisplay !== "エラー") {
          const n = parseNumeric(calcDisplay);
          if (!isNaN(n)) {
            lastFocusedAmountInput.value = n.toLocaleString("ja-JP");
            lastFocusedAmountInput.dispatchEvent(new Event("input", { bubbles: true }));
            showToast(`金額欄へ ${n.toLocaleString("ja-JP")} を転記しました`);
          }
        } else {
          showToast("先に金額の入力欄をクリックしてください");
        }
        break;
      case "toggle-draw-btn":
        if (window.BokiHandwriting) window.BokiHandwriting.toggle();
        break;
      case "clear-memo-btn":
        $("#memo-textarea").value = "";
        state.memo = "";
        saveState();
        break;
      case "toggle-furigana-btn":
        toggleFurigana();
        break;
      case "toggle-theme-btn":
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        updateGlobalChrome();
        break;
      case "close-glossary-btn":
        $("#glossary-popover").hidden = true;
        break;
      case "close-lesson-modal-btn":
        $("#lesson-modal").hidden = true;
        break;
      case "open-data-modal-btn":
      case "topbar-data-modal-btn":
        $("#data-status-msg").hidden = true;
        $("#data-modal").hidden = false;
        break;
      case "open-welcome-btn":
        openWelcomeModal();
        break;
      case "close-welcome-modal-btn":
      case "welcome-start-btn":
        closeWelcomeModal();
        break;
      case "toggle-gift-edit-btn": {
        const panel = $("#welcome-edit-panel");
        panel.hidden = !panel.hidden;
        if (!panel.hidden) {
          renderWelcomeCardData();
        }
        break;
      }
      case "save-gift-card-btn":
        state.giftCard = {
          recipient: ($("#gift-edit-to").value || "").trim(),
          message: ($("#gift-edit-body").value || "").trim() || DEFAULT_GIFT_MESSAGE,
          sender: ($("#gift-edit-from").value || "").trim()
        };
        saveState();
        renderWelcomeCardData();
        $("#welcome-edit-panel").hidden = true;
        showToast("💌 応援メッセージを保存しました！");
        break;
      case "copy-gift-url-btn": {
        const draft = {
          recipient: ($("#gift-edit-to").value || "").trim(),
          message: ($("#gift-edit-body").value || "").trim() || DEFAULT_GIFT_MESSAGE,
          sender: ($("#gift-edit-from").value || "").trim()
        };
        const giftUrl = location.origin + location.pathname + encodeGiftHash(draft);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(giftUrl)
            .then(() => showToast("🔗 メッセージ入りURLをコピーしました！"))
            .catch(() => showToast("コピーできない環境です。Web公開後に利用できます"));
        } else {
          showToast("コピーできない環境です");
        }
        break;
      }
      case "close-celeb-modal-btn":
        $("#celebration-modal").hidden = true;
        break;
      case "welcome-install-btn":
        handleInstallClick();
        break;
      case "close-install-modal-btn":
      case "ok-install-modal-btn":
        $("#install-modal").hidden = true;
        break;
      case "dismiss-inapp-warn-btn":
        hideInAppBanner = true;
        renderCurrentView();
        break;
      case "copy-current-url-btn":
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(location.href)
            .then(() => showToast("🔗 URLをコピーしました！Safari等に貼り付けてね"))
            .catch(() => showToast("アドレスバーからURLをコピーしてください"));
        } else {
          showToast("アドレスバーからURLをコピーしてください");
        }
        break;
      case "close-data-modal-btn":
        $("#data-modal").hidden = true;
        break;
      case "export-data-btn": {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "boki2-master-backup.json";
        a.click();
        URL.revokeObjectURL(url);
        const msg = $("#data-status-msg");
        msg.textContent = "✓ バックアップJSONを書き出しました。";
        msg.hidden = false;
        break;
      }
      case "reset-data-btn":
        if (confirm("学習履歴・復習ボックス・メモをすべて初期化しますか？")) {
          state = defaultState();
          saveState();
          $("#memo-textarea").value = "";
          updateGlobalChrome();
          renderCurrentView();
          const msg = $("#data-status-msg");
          msg.textContent = "✓ 学習データを初期化しました。";
          msg.hidden = false;
        }
        break;
    }
  });

  // Initialize
  tryLoadGiftFromHash();
  syncInstallButtons();
  $("#memo-textarea").value = state.memo || "";
  renderFiveElemList("");
  updateGlobalChrome();
  renderCurrentView();
  if (!state.welcomeSeen) {
    openWelcomeModal();
  }
  if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
