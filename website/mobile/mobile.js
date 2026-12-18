/* J.A.R.V.I.S. Mobile — offline-capable PWA client (vanilla JS, no dependencies).
 * Keys and chat history never leave this device except in requests sent
 * directly to the provider the user chose. */
(() => {
  "use strict";

  const APP_VERSION = "2.8.1";
  const SETTINGS_KEY = "jarvis.mobile.settings.v1";
  const HISTORY_KEY = "jarvis.mobile.history.v1";
  const MAX_HISTORY = 60;
  const HISTORY_FOR_REQUEST = 24;
  const MAX_PROMPT = 4000;
  const REQUEST_TIMEOUT_MS = 90_000;

  const PROVIDERS = {
    openrouter: {
      label: "OpenRouter",
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      defaultModel: "openrouter/free",
      suggestions: ["openrouter/free"],
      keyPlaceholder: "sk-or-v1-…",
      attribution: true,
    },
    gemini: {
      label: "Google Gemini",
      endpoint: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      defaultModel: "gemini-3.5-flash-lite",
      suggestions: ["gemini-3.5-flash-lite", "gemini-3.8-flash"],
      keyPlaceholder: "AIza…",
    },
    groq: {
      label: "Groq",
      endpoint: "https://api.groq.com/openai/v1/chat/completions",
      defaultModel: "openai/gpt-oss-20b",
      suggestions: ["openai/gpt-oss-20b", "openai/gpt-oss-120b", "qwen/qwen3.8-27b"],
      keyPlaceholder: "gsk_…",
    },
    deepseek: {
      label: "DeepSeek",
      endpoint: "https://api.deepseek.com/v1/chat/completions",
      defaultModel: "deepseek-chat",
      suggestions: ["deepseek-chat"],
      keyPlaceholder: "sk-…",
    },
    cerebras: {
      label: "Cerebras",
      endpoint: "https://api.cerebras.ai/v1/chat/completions",
      defaultModel: "llama-3.3-70b",
      suggestions: ["llama-3.3-70b"],
      keyPlaceholder: "csk-…",
    },
    mistral: {
      label: "Mistral",
      endpoint: "https://api.mistral.ai/v1/chat/completions",
      defaultModel: "mistral-small-latest",
      suggestions: ["mistral-small-latest"],
      keyPlaceholder: "Ключ Mistral",
    },
    together: {
      label: "Together",
      endpoint: "https://api.together.xyz/v1/chat/completions",
      defaultModel: "meta-llama/Llama-3.3-70B-Instruct-Turbo-Free",
      suggestions: ["meta-llama/Llama-3.3-70B-Instruct-Turbo-Free"],
      keyPlaceholder: "Ключ Together",
    },
  };

  const MODES = {
    chat: {
      label: "Розмова",
      instruction:
        "Пиши як у месенджері: живо, просто, по-людськи. Коротка репліка краща за довгий абзац; без офіційного тону.",
      maxTokens: 1100,
      temperature: 0.6,
    },
    coder: {
      label: "Кодер",
      instruction:
        "Ти працюєш у режимі досвідченого програміста. Не вигадуй файлів, бібліотек чи результатів запуску. " +
        "Пиши найменшу цілісну зміну й пояснюй, що і чому змінено. Для нового коду називай мову, залежності й спосіб запуску. " +
        "Думай про помилки, безпеку, крайові випадки та сумісність. Не стверджуй, що код перевірено, якщо його не запускав; " +
        "чітко вказуй, що ще потрібно перевірити. Пиши зрозуміло й по суті, код оформлюй у блоках з мовою. " +
        "Якщо бракує критичної вимоги, постав одне конкретне запитання.",
      maxTokens: 2400,
      temperature: 0.3,
    },
    homework: {
      label: "ДЗ",
      instruction:
        "Ти — помічник із домашніх завдань, передусім з української літератури та мови. " +
        "Спершу визнач тип завдання із запиту й одразу пиши готову роботу, а не поради, як її робити. " +
        "Реферат: тема, план, вступ, основна частина з розділами, висновок і список джерел (якщо доречно); " +
        "навчальний стиль без води; обсяг — за запитом, інакше орієнтовно 1–2 сторінки. " +
        "Переказ тексту: переказуй наданий текст, зберігаючи сюжет, головну думку, послідовність подій, " +
        "імена та ключові деталі; не додавай фактів, яких немає в тексті; якщо вид переказу не вказано — " +
        "зроби стислий, а для докладного збережи більше деталей і цитат. " +
        "Конспект: структуровані тези з підзаголовками, ключовими термінами, датами, іменами й прикладами; " +
        "коротко, щоб зручно переписати в зошит, без довгих абзаців. " +
        "Література: аналізуй твір — тема, ідея, сюжет, композиція, герої, художні засоби; " +
        "підкріплюй думки цитатами з наданого тексту або загальновідомими фактами; не вигадуй цитат, дат чи назв. " +
        "Якщо бракує теми, тексту, твору чи класу — постав одне коротке уточнення замість здогадок. " +
        "Відповідай українською мовою, зрозуміло для школяра, без моралізаторства й зайвих дисклеймерів.",
      maxTokens: 2400,
      temperature: 0.6,
    },
  };

  const BASE_PROMPT = [
    "Ти — J.A.R.V.I.S., особистий асистент у мобільному застосунку. Спілкуйся живо, просто й по-людськи, без канцеляриту та офіційщини.",
    "Відповідай тією ж мовою, якою пише користувач; якщо мова неочевидна — українською.",
    "Не вигадуй фактів, джерел, посилань і результатів дій; чітко відрізняй факт від припущення й прямо кажи, якщо чогось не знаєш.",
    "У тебе немає доступу до ПК, файлів, камери, мікрофона чи інтернету — не обіцяй виконати дії на пристрої й не вдавай, що щось запустив.",
    "Код оформлюй у блоках ```мова. Формули пиши звичайним текстом, без LaTeX-обгорток. Списки й заголовки вживай лише тоді, коли без них справді важко.",
  ].join(" ");

  const els = {};
  let toastTimer = 0;

  const state = {
    settings: null,
    history: [],
    busy: false,
    stopRequested: false,
    abortController: null,
    lastNotice: null,
    installPrompt: null,
    draft: null,
    standalone: isStandalone(),
    isIos: isIosDevice(),
  };

  class ApiError extends Error {}

  /* ── Small helpers ─────────────────────────────────────────────────────── */

  function $(id) {
    return document.getElementById(id);
  }

  function isIosDevice() {
    const ua = navigator.userAgent || "";
    if (/iphone|ipad|ipod/i.test(ua)) return true;
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  function isStandalone() {
    return (
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true
    );
  }

  function pluralUk(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  }

  /* ── Persistence ───────────────────────────────────────────────────────── */

  function defaultSettings() {
    return { provider: "openrouter", keys: {}, models: {}, mode: "chat" };
  }

  function loadSettings() {
    const base = defaultSettings();
    try {
      const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (raw && typeof raw === "object") {
        if (typeof raw.provider === "string" && PROVIDERS[raw.provider]) base.provider = raw.provider;
        if (typeof raw.mode === "string" && MODES[raw.mode]) base.mode = raw.mode;
        if (raw.keys && typeof raw.keys === "object") {
          for (const [id, key] of Object.entries(raw.keys)) {
            if (PROVIDERS[id] && typeof key === "string") base.keys[id] = key.slice(0, 400);
          }
        }
        if (raw.models && typeof raw.models === "object") {
          for (const [id, model] of Object.entries(raw.models)) {
            if (PROVIDERS[id] && typeof model === "string" && model.trim()) {
              base.models[id] = model.trim().slice(0, 160);
            }
          }
        }
      }
    } catch (_) {
      /* corrupted storage falls back to defaults */
    }
    return base;
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch (_) {
      showToast("Не вдалося зберегти налаштування в цьому браузері.");
    }
  }

  function loadHistory() {
    try {
      const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw
        .filter(
          (item) =>
            item &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.content === "string" &&
            item.content.trim()
        )
        .slice(-MAX_HISTORY)
        .map((item) => ({
          role: item.role,
          content: item.content.slice(0, 20_000),
          ts: Number.isFinite(item.ts) ? item.ts : Date.now(),
        }));
    } catch (_) {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history));
    } catch (_) {
      showToast("Не вдалося зберегти історію: сховище браузера переповнене.");
    }
  }

  function trimHistory() {
    if (state.history.length > MAX_HISTORY) state.history = state.history.slice(-MAX_HISTORY);
    while (state.history.length && state.history[0].role !== "user") state.history.shift();
  }

  function currentModel(providerId = state.settings.provider) {
    const provider = PROVIDERS[providerId] || PROVIDERS.openrouter;
    return state.settings.models[providerId] || provider.defaultModel;
  }

  function currentKey(providerId = state.settings.provider) {
    return (state.settings.keys[providerId] || "").trim();
  }

  /* ── Markdown rendering (DOM-only, never innerHTML) ────────────────────── */

  function buildCodeBlock(code, lang) {
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    const pre = document.createElement("pre");
    if (lang) {
      const label = document.createElement("span");
      label.className = "code-lang";
      label.textContent = lang;
      pre.appendChild(label);
    }
    const codeEl = document.createElement("code");
    codeEl.textContent = code;
    pre.appendChild(codeEl);
    wrap.appendChild(pre);
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "copy-code";
    copy.dataset.action = "copy-code";
    copy.textContent = "Копіювати";
    copy.setAttribute("aria-label", "Скопіювати код");
    wrap.appendChild(copy);
    return wrap;
  }

  function appendLink(parent, label, url) {
    let safe = "";
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") safe = parsed.href;
    } catch (_) {
      safe = "";
    }
    if (!safe) {
      parent.appendChild(document.createTextNode(label));
      return;
    }
    const link = document.createElement("a");
    link.href = safe;
    link.target = "_blank";
    link.rel = "noopener noreferrer nofollow";
    link.textContent = label;
    parent.appendChild(link);
  }

  function appendAutoLink(parent, rawUrl) {
    let url = rawUrl;
    let trailing = "";
    while (/[.,;:!?]$/.test(url)) {
      trailing = url.slice(-1) + trailing;
      url = url.slice(0, -1);
    }
    while (url.endsWith(")") && (url.match(/\)/g) || []).length > (url.match(/\(/g) || []).length) {
      trailing = ")" + trailing;
      url = url.slice(0, -1);
    }
    appendLink(parent, url, url);
    if (trailing) parent.appendChild(document.createTextNode(trailing));
  }

  function renderInline(parent, text) {
    let buffer = "";
    const flush = () => {
      if (buffer) {
        parent.appendChild(document.createTextNode(buffer));
        buffer = "";
      }
    };

    let i = 0;
    while (i < text.length) {
      const ch = text[i];

      if (ch === "\n") {
        flush();
        parent.appendChild(document.createElement("br"));
        i += 1;
        continue;
      }

      if (ch === "`") {
        const end = text.indexOf("`", i + 1);
        if (end > i + 1) {
          flush();
          const code = document.createElement("code");
          code.textContent = text.slice(i + 1, end);
          parent.appendChild(code);
          i = end + 1;
          continue;
        }
      }

      if (ch === "*" && text[i + 1] === "*") {
        const end = text.indexOf("**", i + 2);
        const inner = end > i + 2 ? text.slice(i + 2, end) : "";
        if (inner && !/^\s|\s$/.test(inner) && !inner.includes("\n")) {
          flush();
          const strong = document.createElement("strong");
          renderInline(strong, inner);
          parent.appendChild(strong);
          i = end + 2;
          continue;
        }
      }

      if (ch === "*" && text[i + 1] !== "*" && text[i + 1] !== " " && text[i - 1] !== "*") {
        const end = text.indexOf("*", i + 1);
        const inner = end > i + 1 ? text.slice(i + 1, end) : "";
        if (inner && !/^\s|\s$/.test(inner) && !inner.includes("\n") && inner[0] !== "*") {
          flush();
          const em = document.createElement("em");
          renderInline(em, inner);
          parent.appendChild(em);
          i = end + 1;
          continue;
        }
      }

      if (ch === "[") {
        const match = /^\[([^\]\n]+)\]\(([^()\s]+)\)/.exec(text.slice(i));
        if (match) {
          flush();
          appendLink(parent, match[1], match[2]);
          i += match[0].length;
          continue;
        }
      }

      if (
        ch === "h" &&
        (i === 0 || /[\s(]/.test(text[i - 1])) &&
        (text.startsWith("https://", i) || text.startsWith("http://", i))
      ) {
        const match = /^https?:\/\/[^\s<>"'`]+/.exec(text.slice(i));
        if (match) {
          flush();
          appendAutoLink(parent, match[0]);
          i += match[0].length;
          continue;
        }
      }

      buffer += ch;
      i += 1;
    }
    flush();
  }

  function isFence(line) {
    return /^\s*(```|~~~)/.test(line);
  }

  function isBlockStart(line) {
    return (
      isFence(line) ||
      /^(#{1,6})\s+/.test(line) ||
      /^\s*>\s?/.test(line) ||
      /^\s*[-*+•]\s+/.test(line) ||
      /^\s*\d+[.)]\s+/.test(line)
    );
  }

  function renderMarkdown(container, source) {
    const lines = String(source || "").replace(/\r\n?/g, "\n").split("\n");
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];

      if (isFence(line)) {
        const marker = line.trim().slice(0, 3);
        const lang = line.trim().slice(3).trim().slice(0, 24);
        const codeLines = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith(marker)) {
          codeLines.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) i += 1;
        container.appendChild(buildCodeBlock(codeLines.join("\n"), lang));
        continue;
      }

      if (!line.trim()) {
        i += 1;
        continue;
      }

      const heading = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
      if (heading) {
        const level = Math.min(3, heading[1].length);
        const node = document.createElement("h" + level);
        renderInline(node, heading[2]);
        container.appendChild(node);
        i += 1;
        continue;
      }

      if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(line)) {
        container.appendChild(document.createElement("hr"));
        i += 1;
        continue;
      }

      if (/^\s*[-*+•]\s+/.test(line)) {
        const ul = document.createElement("ul");
        while (i < lines.length && /^\s*[-*+•]\s+/.test(lines[i])) {
          const li = document.createElement("li");
          renderInline(li, lines[i].replace(/^\s*[-*+•]\s+/, ""));
          ul.appendChild(li);
          i += 1;
        }
        container.appendChild(ul);
        continue;
      }

      if (/^\s*\d+[.)]\s+/.test(line)) {
        const ol = document.createElement("ol");
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
          const li = document.createElement("li");
          renderInline(li, lines[i].replace(/^\s*\d+[.)]\s+/, ""));
          ol.appendChild(li);
          i += 1;
        }
        container.appendChild(ol);
        continue;
      }

      if (/^\s*>\s?/.test(line)) {
        const quote = document.createElement("blockquote");
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          const p = document.createElement("p");
          renderInline(p, lines[i].replace(/^\s*>\s?/, ""));
          quote.appendChild(p);
          i += 1;
        }
        container.appendChild(quote);
        continue;
      }

      const para = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
        para.push(lines[i]);
        i += 1;
      }
      const p = document.createElement("p");
      renderInline(p, para.join("\n"));
      container.appendChild(p);
    }
  }

  /* ── Chat view ─────────────────────────────────────────────────────────── */

  function isNearBottom() {
    const c = els.chat;
    return c.scrollHeight - c.scrollTop - c.clientHeight < 160;
  }

  function scrollToBottom() {
    els.chat.scrollTop = els.chat.scrollHeight;
    els.scrollBottom.hidden = true;
  }

  function updateScrollButton() {
    els.scrollBottom.hidden = !(state.history.length > 0 && !isNearBottom());
  }

  function buildMessage(msg) {
    const article = document.createElement("article");
    article.className = `msg ${msg.role}`;

    const head = document.createElement("div");
    head.className = "msg-head";
    head.textContent = `${msg.role === "user" ? "Ви" : "JARVIS"} · ${formatTime(msg.ts)}`;

    const body = document.createElement("div");
    body.className = "msg-body";
    if (msg.role === "user") body.textContent = msg.content;
    else renderMarkdown(body, msg.content);

    article.append(head, body);
    return article;
  }

  function buildTyping() {
    const article = document.createElement("article");
    article.className = "msg assistant";
    article.setAttribute("aria-label", "Jarvis друкує");

    const head = document.createElement("div");
    head.className = "msg-head";
    head.textContent = "JARVIS · друкує";

    const body = document.createElement("div");
    body.className = "msg-body";
    const dots = document.createElement("span");
    dots.className = "typing";
    dots.setAttribute("aria-hidden", "true");
    for (let n = 0; n < 3; n += 1) dots.appendChild(document.createElement("i"));
    body.appendChild(dots);

    article.append(head, body);
    return article;
  }

  function buildNotice(notice) {
    if (!notice.retryable) {
      const article = document.createElement("article");
      article.className = "msg system";
      const body = document.createElement("div");
      body.className = "msg-body";
      body.textContent = notice.text;
      article.appendChild(body);
      return article;
    }

    const article = document.createElement("article");
    article.className = "msg assistant error";
    const head = document.createElement("div");
    head.className = "msg-head";
    head.textContent = "JARVIS · помилка";

    const body = document.createElement("div");
    body.className = "msg-body";
    const text = document.createElement("p");
    text.textContent = notice.text;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "btn btn-ghost";
    retry.dataset.action = "retry";
    retry.textContent = "Спробувати ще";
    body.append(text, retry);
    article.append(head, body);
    return article;
  }

  function renderMessages({ forceScroll = false } = {}) {
    const nearBottom = isNearBottom();
    els.messages.replaceChildren();

    const empty = state.history.length === 0 && !state.busy;
    els.welcome.hidden = !empty;
    els.messages.hidden = empty;

    if (!empty) {
      for (const msg of state.history) els.messages.appendChild(buildMessage(msg));
      if (state.busy) els.messages.appendChild(buildTyping());
      else if (state.lastNotice) els.messages.appendChild(buildNotice(state.lastNotice));
    }

    els.newChatBtn.hidden = state.history.length === 0;
    updateKeyCallout();

    if (forceScroll || nearBottom) scrollToBottom();
    updateScrollButton();
  }

  function updateKeyCallout() {
    els.keyCallout.hidden = Boolean(currentKey());
  }

  function updateStorageInfo() {
    const count = state.history.length;
    els.storageInfo.textContent = `Історія: ${count} ${pluralUk(count, "повідомлення", "повідомлення", "повідомлень")}`;
  }

  /* ── Composer / request cycle ──────────────────────────────────────────── */

  function autoGrowPrompt() {
    const ta = els.prompt;
    ta.style.height = "auto";
    const next = Math.max(44, Math.min(ta.scrollHeight, 144));
    ta.style.height = `${next}px`;
  }

  function syncComposer() {
    els.sendBtn.hidden = state.busy;
    els.stopBtn.hidden = !state.busy;
    if (state.busy) els.status.textContent = "Думаю…";
    else if (!navigator.onLine) els.status.textContent = "Офлайн";
    else els.status.textContent = "Готовий";
  }

  function updateOnlineState() {
    els.offlineBar.hidden = Boolean(navigator.onLine);
    if (!state.busy) syncComposer();
  }

  function buildSystemPrompt(mode) {
    return `${BASE_PROMPT}\n\nРежим відповіді — «${mode.label}»: ${mode.instruction}`;
  }

  function messagesForRequest() {
    const recent = state.history.slice(-HISTORY_FOR_REQUEST);
    let start = 0;
    while (start < recent.length - 1 && recent[start].role !== "user") start += 1;
    return recent.slice(start).map(({ role, content }) => ({ role, content }));
  }

  function providerErrorMessage(data, raw) {
    if (data && typeof data === "object") {
      const err = data.error;
      if (typeof err === "string") return err;
      if (err && typeof err === "object" && typeof err.message === "string") return err.message;
      if (typeof data.message === "string") return data.message;
      if (typeof data.detail === "string") return data.detail;
    }
    const text = String(raw || "").replace(/\s+/g, " ").trim();
    return text && text.length <= 300 && !text.startsWith("<") ? text : "";
  }

  function describeHttpError(status, data, raw) {
    const details = providerErrorMessage(data, raw).slice(0, 300);
    let base;
    if (status === 400) base = "Провайдер відхилив запит (400). Можливо, модель недоступна для цього ключа.";
    else if (status === 401) base = "API-ключ не підійшов (401). Перевір ключ у налаштуваннях.";
    else if (status === 402) base = "Недостатньо коштів або квоти на балансі провайдера (402). Спробуй безкоштовну модель.";
    else if (status === 403) base = "Доступ заборонено (403). Перевір ключ, модель і обмеження акаунта.";
    else if (status === 404) base = "Модель або endpoint не знайдено (404). Перевір назву моделі.";
    else if (status === 408) base = "Провайдер не дочекався запиту (408). Спробуй ще раз.";
    else if (status === 413) base = "Запит завеликий для цієї моделі (413). Очисти історію або почни новий чат.";
    else if (status === 422) base = "Провайдер не прийняв параметри запиту (422). Перевір назву моделі.";
    else if (status === 429) base = "Перевищено ліміт запитів (429). Зачекай хвилину або зміни модель чи провайдера.";
    else if (status >= 500) base = `Провайдер тимчасово недоступний (${status}). Спробуй ще раз трохи пізніше.`;
    else base = `Помилка провайдера (HTTP ${status}).`;
    return details ? `${base} Відповідь: ${details}` : base;
  }

  function extractReply(content) {
    if (typeof content === "string") return content.trim();
    if (Array.isArray(content)) {
      return content
        .map((part) => {
          if (typeof part === "string") return part;
          if (part && typeof part.text === "string") return part.text;
          return "";
        })
        .join("")
        .trim();
    }
    return "";
  }

  async function callProvider({ provider, key, body, signal }) {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    };
    if (provider.attribution) {
      headers["HTTP-Referer"] = `${location.origin}/`;
      headers["X-Title"] = "JARVIS Mobile";
    }
    const response = await fetch(provider.endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal,
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      referrerPolicy: "no-referrer",
    });
    if (response.status === 204) {
      throw new ApiError("Модель повернула порожню відповідь. Спробуй іншу модель або провайдера.");
    }
    const raw = await response.text();
    let data = null;
    try {
      data = raw ? JSON.parse(raw) : null;
    } catch (_) {
      data = null;
    }
    if (!response.ok) throw new ApiError(describeHttpError(response.status, data, raw));
    if (!data || typeof data !== "object") {
      throw new ApiError(`${provider.label} повернув відповідь не у форматі JSON. Спробуй ще раз або іншу модель.`);
    }
    const choice = Array.isArray(data.choices) ? data.choices[0] : null;
    const content = choice ? (choice.message ? choice.message.content : choice.text) : "";
    const reply = extractReply(content);
    if (!reply) throw new ApiError("Модель повернула порожню відповідь. Спробуй іншу модель або провайдера.");
    return reply;
  }

  async function runRequest() {
    const providerId = state.settings.provider;
    const provider = PROVIDERS[providerId];
    const modeId = MODES[state.settings.mode] ? state.settings.mode : "chat";
    const mode = MODES[modeId];
    const key = currentKey(providerId);
    if (!key) {
      openSettings();
      return;
    }

    state.busy = true;
    state.stopRequested = false;
    state.abortController = new AbortController();
    const controller = state.abortController;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    syncComposer();
    renderMessages({ forceScroll: true });

    const body = {
      model: currentModel(providerId),
      messages: [{ role: "system", content: buildSystemPrompt(mode) }, ...messagesForRequest()],
      temperature: mode.temperature,
      max_tokens: mode.maxTokens,
    };

    try {
      const reply = await callProvider({ provider, key, body, signal: controller.signal });
      state.history.push({ role: "assistant", content: reply, ts: Date.now() });
      trimHistory();
      saveHistory();
      state.lastNotice = null;
    } catch (err) {
      if (state.stopRequested) {
        state.lastNotice = { text: "Генерацію зупинено.", retryable: false };
      } else if (err instanceof ApiError) {
        state.lastNotice = { text: err.message, retryable: true };
      } else if (timedOut) {
        state.lastNotice = {
          text: "Час очікування вичерпано (90 с). Перевір з’єднання або спробуй іншу модель.",
          retryable: true,
        };
      } else if (!navigator.onLine) {
        state.lastNotice = { text: "Немає з’єднання. Перевір інтернет і спробуй ще раз.", retryable: true };
      } else {
        state.lastNotice = {
          text: "Не вдалося з’єднатися з провайдером. Перевір інтернет, VPN або спробуй інший браузер.",
          retryable: true,
        };
      }
    } finally {
      clearTimeout(timer);
      state.abortController = null;
      state.busy = false;
      state.stopRequested = false;
      syncComposer();
      renderMessages({ forceScroll: true });
    }
  }

  async function sendPrompt(rawText) {
    const text = String(rawText || "").trim();
    if (!text || state.busy) return;
    if (text.length > MAX_PROMPT) {
      showToast(`Запит задовгий: максимум ${MAX_PROMPT} символів.`);
      return;
    }
    const provider = PROVIDERS[state.settings.provider];
    if (!currentKey()) {
      showToast(`Додай API-ключ для ${provider.label}.`);
      openSettings();
      return;
    }
    if (!navigator.onLine) {
      showToast("Немає мережі — запит не надіслано.");
      return;
    }

    state.lastNotice = null;
    state.history.push({ role: "user", content: text, ts: Date.now() });
    trimHistory();
    saveHistory();
    els.prompt.value = "";
    autoGrowPrompt();
    await runRequest();
  }

  async function retryLast() {
    if (state.busy) return;
    const last = state.history[state.history.length - 1];
    if (!last || last.role !== "user") {
      state.lastNotice = null;
      renderMessages();
      return;
    }
    if (!navigator.onLine) {
      showToast("Немає мережі — спробуй, коли з’явиться з’єднання.");
      return;
    }
    if (!currentKey()) {
      state.lastNotice = null;
      renderMessages();
      openSettings();
      return;
    }
    state.lastNotice = null;
    await runRequest();
  }

  function clearConversation() {
    state.history = [];
    state.lastNotice = null;
    saveHistory();
    renderMessages({ forceScroll: true });
    updateStorageInfo();
    syncComposer();
  }

  /* ── Toasts & clipboard ────────────────────────────────────────────────── */

  function showToast(message, ms = 3200) {
    // A modal <dialog> lives in the top layer, so the toast must be hosted
    // inside it while it is open; otherwise it would render behind the sheet.
    const host = els.settingsDialog && els.settingsDialog.open ? els.settingsDialog : document.body;
    if (els.toast.parentElement !== host) host.appendChild(els.toast);
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, ms);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      /* fall back below */
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  /* ── Settings sheet ────────────────────────────────────────────────────── */

  function populateProviderSelect() {
    if (els.providerSelect.options.length) return;
    for (const [id, provider] of Object.entries(PROVIDERS)) {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = provider.label;
      els.providerSelect.appendChild(option);
    }
  }

  function populateModelSuggestions(providerId) {
    els.modelSuggestions.replaceChildren();
    for (const model of PROVIDERS[providerId].suggestions) {
      const option = document.createElement("option");
      option.value = model;
      els.modelSuggestions.appendChild(option);
    }
  }

  function updateInstallSection() {
    const installed = state.standalone;
    els.installedNote.hidden = !installed;
    els.installIos.hidden = installed || !state.isIos;
    els.installAndroid.hidden = installed || state.isIos;
    els.installHelpBtn.hidden = installed;
    els.installHelpBtn.textContent = state.installPrompt ? "Встановити застосунок" : "Як встановити?";
  }

  function syncSettingsForm() {
    const draft = state.draft;
    if (!draft) return;
    const provider = PROVIDERS[draft.provider];
    els.providerSelect.value = draft.provider;
    els.modelInput.value = draft.models[draft.provider] || provider.defaultModel;
    els.modelInput.placeholder = provider.defaultModel;
    els.apiKeyInput.value = draft.keys[draft.provider] || "";
    els.apiKeyInput.placeholder = provider.keyPlaceholder || "Встав ключ провайдера";
    els.apiKeyInput.type = "password";
    els.toggleKeyBtn.textContent = "👁";
    els.toggleKeyBtn.setAttribute("aria-pressed", "false");
    els.toggleKeyBtn.setAttribute("aria-label", "Показати ключ");
    populateModelSuggestions(draft.provider);
    updateStorageInfo();
    updateInstallSection();
  }

  function stashDraftInputs() {
    const draft = state.draft;
    if (!draft) return;
    draft.models[draft.provider] = els.modelInput.value.trim().slice(0, 160);
    draft.keys[draft.provider] = els.apiKeyInput.value.trim().slice(0, 400);
  }

  function openSettings() {
    state.draft = {
      provider: state.settings.provider,
      keys: { ...state.settings.keys },
      models: { ...state.settings.models },
    };
    populateProviderSelect();
    syncSettingsForm();
    if (!els.settingsDialog.open) els.settingsDialog.showModal();
  }

  function refreshProviderUi() {
    const provider = PROVIDERS[state.settings.provider];
    const model = currentModel();
    els.modelChip.textContent = model;
    els.modelChip.title = `${provider.label} · ${model}`;
    els.modelChip.setAttribute("aria-label", `Модель: ${model} (${provider.label}). Змінити`);
    updateKeyCallout();
    updateStorageInfo();
  }

  function saveSettingsFromForm() {
    const draft = state.draft;
    if (!draft) return;
    stashDraftInputs();
    const provider = PROVIDERS[draft.provider];
    if (!draft.models[draft.provider]) draft.models[draft.provider] = provider.defaultModel;
    state.settings.provider = draft.provider;
    state.settings.keys = { ...draft.keys };
    state.settings.models = { ...draft.models };
    saveSettings();
    if (els.settingsDialog.open) els.settingsDialog.close("save");
    refreshProviderUi();
    renderMessages();
    showToast("Збережено");
  }

  async function promptInstall() {
    if (state.standalone) {
      showToast("Застосунок уже встановлено на цьому пристрої.");
      return;
    }
    if (state.installPrompt) {
      const deferred = state.installPrompt;
      state.installPrompt = null;
      els.installBtn.hidden = true;
      try {
        deferred.prompt();
        const choice = await deferred.userChoice;
        if (choice && choice.outcome === "accepted") showToast("Встановлюємо застосунок…");
        else showToast("Встановлення скасовано. Можна повторити з меню браузера.");
      } catch (_) {
        showToast("Не вдалося відкрити вікно встановлення. Скористайся меню браузера.");
      }
      updateInstallSection();
      return;
    }
    showInstallHint();
  }

  function showInstallHint() {
    if (state.isIos) {
      showToast("Safari: кнопка «Поділитися» → «На екран “Домівки”» → «Додати».", 5200);
    } else {
      showToast("Chrome: меню ⋮ → «Встановити застосунок» або «Додати на головний екран».", 4600);
    }
  }

  /* ── Viewport (soft keyboard on iOS) ───────────────────────────────────── */

  function setupViewport() {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;
    let frame = 0;
    const apply = () => {
      frame = 0;
      const keyboardOpen = window.innerHeight - vv.height > 120;
      if (keyboardOpen) root.style.setProperty("--app-height", `${Math.round(vv.height)}px`);
      else root.style.removeProperty("--app-height");
      if (keyboardOpen && isNearBottom()) scrollToBottom();
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    vv.addEventListener("resize", schedule);
    vv.addEventListener("scroll", schedule);
    window.addEventListener("orientationchange", schedule);
  }

  /* ── Wiring ────────────────────────────────────────────────────────────── */

  function bindEvents() {
    els.composer.addEventListener("submit", (event) => {
      event.preventDefault();
      sendPrompt(els.prompt.value);
    });

    els.prompt.addEventListener("input", autoGrowPrompt);

    els.prompt.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
      event.preventDefault();
      sendPrompt(els.prompt.value);
    });

    els.stopBtn.addEventListener("click", () => {
      if (!state.abortController || !state.busy) return;
      state.stopRequested = true;
      state.abortController.abort();
      els.status.textContent = "Зупиняю…";
    });

    els.chat.addEventListener("scroll", updateScrollButton, { passive: true });
    els.scrollBottom.addEventListener("click", scrollToBottom);

    els.messages.addEventListener("click", async (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const copyBtn = target.closest(".copy-code");
      if (copyBtn) {
        const codeEl = copyBtn.closest(".code-wrap")?.querySelector("code");
        const ok = await copyText(codeEl ? codeEl.textContent : "");
        if (ok) {
          copyBtn.textContent = "Готово";
          showToast("Код скопійовано");
          window.setTimeout(() => {
            copyBtn.textContent = "Копіювати";
          }, 1500);
        } else {
          showToast("Не вдалося скопіювати. Виділи код вручну.");
        }
        return;
      }

      if (target.closest('[data-action="retry"]')) retryLast();
    });

    document.querySelectorAll(".suggestion").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.mode;
        if (mode && MODES[mode]) {
          state.settings.mode = mode;
          els.modeSelect.value = mode;
          saveSettings();
        }
        const prompt = button.dataset.prompt || "";
        els.prompt.value = prompt;
        autoGrowPrompt();
        els.prompt.focus();
        try {
          els.prompt.setSelectionRange(prompt.length, prompt.length);
        } catch (_) {
          /* not all browsers support selection on textarea */
        }
      });
    });

    els.modeSelect.addEventListener("change", () => {
      const next = els.modeSelect.value;
      if (!MODES[next]) return;
      state.settings.mode = next;
      saveSettings();
      showToast(`Режим: ${MODES[next].label}`);
    });

    els.modelChip.addEventListener("click", openSettings);
    els.settingsBtn.addEventListener("click", openSettings);
    els.keyCalloutBtn.addEventListener("click", openSettings);

    els.newChatBtn.addEventListener("click", () => {
      if (!state.history.length) return;
      if (state.busy) {
        showToast("Спершу зупини генерацію.");
        return;
      }
      if (!window.confirm("Почати новий чат? Поточна історія очиститься.")) return;
      clearConversation();
      showToast("Новий чат");
    });

    els.providerSelect.addEventListener("change", () => {
      if (!state.draft) return;
      stashDraftInputs();
      const next = els.providerSelect.value;
      if (!PROVIDERS[next]) return;
      state.draft.provider = next;
      syncSettingsForm();
    });

    els.toggleKeyBtn.addEventListener("click", () => {
      const show = els.apiKeyInput.type === "password";
      els.apiKeyInput.type = show ? "text" : "password";
      els.toggleKeyBtn.textContent = show ? "🙈" : "👁";
      els.toggleKeyBtn.setAttribute("aria-pressed", String(show));
      els.toggleKeyBtn.setAttribute("aria-label", show ? "Приховати ключ" : "Показати ключ");
    });

    els.clearHistoryBtn.addEventListener("click", () => {
      if (!state.history.length) {
        showToast("Історія вже порожня");
        return;
      }
      if (!window.confirm("Очистити історію чату на цьому пристрої?")) return;
      clearConversation();
      showToast("Історію очищено");
    });

    els.clearKeyBtn.addEventListener("click", () => {
      const draft = state.draft;
      if (!draft) return;
      stashDraftInputs();
      const provider = PROVIDERS[draft.provider];
      if (!draft.keys[draft.provider] && !(state.settings.keys[draft.provider] || "")) {
        showToast(`Ключ ${provider.label} і так не збережено`);
        return;
      }
      if (!window.confirm(`Видалити API-ключ ${provider.label} з цього пристрою?`)) return;
      delete draft.keys[draft.provider];
      delete state.settings.keys[draft.provider];
      saveSettings();
      els.apiKeyInput.value = "";
      refreshProviderUi();
      showToast(`Ключ ${provider.label} видалено`);
    });

    els.settingsForm.addEventListener("submit", (event) => {
      const submitter = event.submitter;
      if (submitter && submitter.value === "save") {
        event.preventDefault();
        saveSettingsFromForm();
      }
    });

    els.settingsForm.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
        event.preventDefault();
        saveSettingsFromForm();
      }
    });

    els.settingsDialog.addEventListener("close", () => {
      state.draft = null;
      if (els.toast.parentElement !== document.body) document.body.appendChild(els.toast);
      updateInstallSection();
    });

    els.installBtn.addEventListener("click", promptInstall);
    els.installHelpBtn.addEventListener("click", () => {
      if (state.installPrompt) {
        saveSettingsFromForm();
        promptInstall();
      } else {
        showInstallHint();
      }
    });

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      state.installPrompt = event;
      els.installBtn.hidden = state.standalone;
      updateInstallSection();
    });

    window.addEventListener("appinstalled", () => {
      state.installPrompt = null;
      els.installBtn.hidden = true;
      showToast("Застосунок встановлено");
    });

    window.addEventListener("online", () => {
      updateOnlineState();
      showToast("З’єднання відновлено");
    });
    window.addEventListener("offline", updateOnlineState);
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        /* Offline mode is unavailable (for example, file:// preview). */
      });
    });
  }

  function init() {
    [
      "chat", "welcome", "messages", "composer", "prompt", "sendBtn", "stopBtn", "status",
      "modeSelect", "modelChip", "settingsBtn", "newChatBtn", "installBtn", "offlineBar",
      "scrollBottom", "keyCallout", "keyCalloutBtn", "settingsDialog", "settingsForm",
      "closeSettingsBtn", "saveSettingsBtn", "providerSelect", "modelInput", "modelSuggestions",
      "apiKeyInput", "toggleKeyBtn", "clearHistoryBtn", "clearKeyBtn", "storageInfo",
      "installAndroid", "installIos", "installHelpBtn", "installedNote", "toast", "versionLabel",
    ].forEach((id) => {
      els[id] = $(id);
    });

    state.settings = loadSettings();
    state.history = loadHistory();
    trimHistory();

    els.versionLabel.textContent = APP_VERSION;
    document.querySelectorAll(".js-version").forEach((node) => {
      node.textContent = APP_VERSION;
    });

    populateProviderSelect();
    els.modeSelect.value = state.settings.mode;

    bindEvents();
    refreshProviderUi();
    updateOnlineState();
    syncComposer();
    autoGrowPrompt();
    renderMessages({ forceScroll: true });
    setupViewport();
    registerServiceWorker();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
