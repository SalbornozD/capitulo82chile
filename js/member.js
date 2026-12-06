/*
 * Validación de miembros: botón en la portada + <dialog> que consulta /api/validar-miembro.php.
 * - Todo el contenido recibido se inserta con textContent (nunca innerHTML) para evitar XSS.
 * - Compatible con la CSP estricta: sin estilos ni scripts en línea; la petición es al mismo origen (connect-src 'self').
 * - ?miembro=123456 abre el modal y consulta automáticamente (credenciales QR).
 * - No enviar nombres, números ni consultas a la analítica.
 */
(() => {
  "use strict";

  const ENDPOINT = "/api/validar-miembro.php";
  const PARAM = "miembro";
  /* Reglas del backend: nombre ≥ 4 letras; número de 1 a 30 dígitos; ≤ 200 bytes (UTF-8) tras normalizar; ≤ 5 resultados. */
  const MIN_LETTERS = 4;
  const MAX_DIGITS = 30;
  const MAX_BYTES = 200;
  const MAX_RESULTS = 5;
  /* Mensajes exactos del backend para respuestas 200 sin resultados (no hay otro campo que los distinga). */
  const MSG_NONE = "No se encontraron coincidencias.";
  const MSG_REFINE = "Demasiadas coincidencias. Ingrese un nombre más específico.";
  const TIMEOUT_MS = 15000;
  const DEFAULT_RETRY_S = 60;
  const MAX_RETRY_S = 600;

  const TEXT = {
    es: {
      title: "Validar miembro", close: "Cerrar",
      intro: "Consulta si una persona es miembro del Capítulo 82 Chile. Ingresa el nombre o el número de miembro.",
      label: "Nombre o número de miembro", hint: "Nombre (al menos 4 letras) o número de miembro (solo dígitos, hasta 30). Por ejemplo: Juan Pérez o 123456.", submit: "Consultar",
      loading: "Consultando…", number: "Número", state: "Estado",
      count1: "1 coincidencia encontrada.", countN: "{n} coincidencias encontradas.",
      none: MSG_NONE, refine: MSG_REFINE,
      nameShort: "Para buscar por nombre ingresa al menos " + MIN_LETTERS + " letras; para buscar por número, solo dígitos.",
      numberLong: "El número de miembro admite entre 1 y " + MAX_DIGITS + " dígitos.",
      tooLong: "La consulta supera el largo máximo permitido. Acórtala e inténtalo nuevamente.",
      challenge: "Cloudflare necesita verificar tu navegador. Recarga la página y vuelve a intentarlo.",
      rate: "Se realizaron demasiadas consultas en poco tiempo. Espera {s} y vuelve a intentarlo.",
      blocked: "La consulta fue bloqueada por el sistema de seguridad. Recarga la página e inténtalo nuevamente.",
      invalid: "No se pudo procesar la consulta. Revisa los datos ingresados.",
      server: "El servicio de validación no está disponible en este momento. Intenta más tarde.",
      network: "No fue posible conectar con el servicio. Revisa tu conexión e inténtalo nuevamente.",
      timeout: "La consulta tardó demasiado en responder. Inténtalo nuevamente.",
      seconds1: "1 segundo", secondsN: "{n} segundos", minutes: "{n} min",
      note: "La información se entrega solo para verificar la membresía."
    },
    en: {
      title: "Verify member", close: "Close",
      intro: "Check whether a person is a member of Chapter 82 Chile. Enter the member's name or number.",
      label: "Member name or number", hint: "Name (at least 4 letters) or member number (digits only, up to 30). For example: Juan Pérez or 123456.", submit: "Search",
      loading: "Searching…", number: "Number", state: "Status",
      count1: "1 match found.", countN: "{n} matches found.",
      none: "No matches found.", refine: "Too many matches. Please enter a more specific name.",
      nameShort: "To search by name, enter at least " + MIN_LETTERS + " letters; to search by number, use digits only.",
      numberLong: "Member numbers must have between 1 and " + MAX_DIGITS + " digits.",
      tooLong: "The search exceeds the maximum allowed length. Please shorten it and try again.",
      challenge: "Cloudflare needs to verify your browser. Reload the page and try again.",
      rate: "Too many searches in a short time. Please wait {s} and try again.",
      blocked: "The request was blocked by the security system. Reload the page and try again.",
      invalid: "The search could not be processed. Please check what you entered.",
      server: "The verification service is currently unavailable. Please try again later.",
      network: "Could not reach the service. Check your connection and try again.",
      timeout: "The search took too long to respond. Please try again.",
      seconds1: "1 second", secondsN: "{n} seconds", minutes: "{n} min",
      note: "This information is provided only to verify membership."
    }
  };
  /* Estados válidos del backend: Activo e Inactivo. La clase sale de esta lista, nunca del texto recibido;
     cualquier otro valor se muestra tal cual con estilo neutro. */
  const STATES = { activo: { cls: "ok", en: "Active" }, inactivo: { cls: "off", en: "Inactive" } };

  const dialog = document.getElementById("memberDialog");
  const form = document.getElementById("memberForm");
  const input = document.getElementById("memberQuery");
  const submitBtn = document.getElementById("memberSubmit");
  const statusEl = document.getElementById("memberStatus");
  const loadingEl = document.getElementById("memberLoading");
  const listEl = document.getElementById("memberResults");
  const errorEl = document.getElementById("memberError");
  if (!dialog || !form || !input || !submitBtn || !statusEl || !loadingEl || !listEl || !errorEl) return;

  let busy = false;
  let controller = null;
  let cooldownUntil = 0;
  let cooldownTimer = 0;
  let last = null; /* último estado mostrado, para volver a pintarlo al cambiar de idioma */

  const lang = () => document.documentElement.lang.startsWith("en") ? "en" : "es";
  const t = (key, vars) => {
    let s = TEXT[lang()][key];
    if (vars) for (const k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
    return s;
  };
  const clean = v => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  const short = (v, n) => { const s = clean(v); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  const fold = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const normalize = v => clean(v).normalize("NFC");
  const byteLength = s => new TextEncoder().encode(s).length;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function updateCopy() {
    document.querySelectorAll("[data-member-i]").forEach(node => {
      const key = node.dataset.memberI;
      if (TEXT[lang()][key]) node.textContent = t(key);
    });
    document.querySelectorAll("[data-member-close]").forEach(b => b.setAttribute("aria-label", t("close")));
    if (last) render(last);
  }

  function setBusy(on) {
    busy = on;
    loadingEl.hidden = !on;
    listEl.setAttribute("aria-busy", on ? "true" : "false");
    if (on) statusEl.textContent = t("loading");
    refreshSubmit();
  }
  /* aria-disabled en lugar de disabled: el botón conserva el foco mientras se consulta */
  function refreshSubmit() { submitBtn.setAttribute("aria-disabled", busy || Date.now() < cooldownUntil ? "true" : "false"); }

  function formatWait(sec) {
    if (sec >= 120) return t("minutes", { n: Math.ceil(sec / 60) });
    return sec === 1 ? t("seconds1") : t("secondsN", { n: sec });
  }

  /* Un único punto de pintura: el estado se describe como datos y se convierte en nodos con textContent. */
  function render(state) {
    last = state;
    listEl.replaceChildren();
    errorEl.textContent = "";
    statusEl.textContent = busy ? t("loading") : "";
    input.removeAttribute("aria-invalid");

    if (state.kind === "error") {
      let msg;
      if (state.key === "rate") msg = t("rate", { s: formatWait(Math.max(1, Math.ceil((cooldownUntil - Date.now()) / 1000))) });
      else msg = state.message || t(state.key);
      errorEl.textContent = msg;
      if (state.field) input.setAttribute("aria-invalid", "true");
      return;
    }
    if (state.kind !== "results") return;

    const items = state.items;
    statusEl.textContent = items.length === 1 ? t("count1") : t("countN", { n: state.total });
    items.forEach(m => {
      const li = el("li", "member-item");
      li.append(el("p", "member-name", m.nombre));
      const dl = el("dl", "member-data");
      const row = (label, value, cls) => {
        const d = el("div");
        const dd = el("dd");
        if (cls) dd.append(el("span", cls, value)); else dd.textContent = value;
        d.append(el("dt", null, label), dd);
        dl.append(d);
      };
      row(t("number"), m.numero || "—");
      const st = STATES[fold(m.estado)];
      row(t("state"), (st && lang() === "en" ? st.en : m.estado) || "—", "member-state member-state-" + (st ? st.cls : "other"));
      li.append(dl);
      listEl.append(li);
    });
  }

  /* Mismas reglas que el backend: solo dígitos → número (1–30); en otro caso, nombre con ≥ 4 letras. */
  function validate(q) {
    if (byteLength(q) > MAX_BYTES) return "tooLong";
    if (/^[0-9]+$/.test(q)) return q.length <= MAX_DIGITS ? null : "numberLong";
    return (q.match(/\p{L}/gu) || []).length >= MIN_LETTERS ? null : "nameShort";
  }

  function retryAfter(res) {
    const h = res.headers.get("Retry-After");
    let s = NaN;
    if (h) {
      s = /^\d+$/.test(h.trim()) ? parseInt(h, 10) : Math.ceil((Date.parse(h) - Date.now()) / 1000);
    }
    if (!isFinite(s) || s <= 0) s = DEFAULT_RETRY_S;
    return Math.min(s, MAX_RETRY_S);
  }

  function startCooldown(sec) {
    cooldownUntil = Date.now() + sec * 1000;
    clearInterval(cooldownTimer);
    refreshSubmit();
    cooldownTimer = setInterval(() => {
      if (Date.now() >= cooldownUntil) {
        clearInterval(cooldownTimer);
        cooldownUntil = 0;
        refreshSubmit();
        if (last && last.key === "rate") render({ kind: "idle" });
      }
    }, 1000); /* sin cuenta regresiva visible: reescribir un role=alert cada segundo lo volvería a anunciar */
  }

  function normalizeResults(data) {
    const raw = Array.isArray(data && data.resultados) ? data.resultados : [];
    const items = [];
    for (const r of raw) {
      if (!r || typeof r !== "object") continue;
      const m = { nombre: short(r.nombre, 160), numero: short(r.numero, 40), estado: short(r.estado, 60) };
      if (m.nombre || m.numero) items.push(m);
    }
    return items;
  }

  async function search(query) {
    if (busy) return;
    const q = normalize(query);
    input.value = q;
    const bad = validate(q);
    if (bad) { render({ kind: "error", key: bad, field: true }); input.focus(); return; }
    if (Date.now() < cooldownUntil) { render({ kind: "error", key: "rate" }); return; }

    controller = new AbortController();
    const timer = setTimeout(() => controller.abort("timeout"), TIMEOUT_MS);
    setBusy(true);
    render({ kind: "idle" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ consulta: q }),
        credentials: "same-origin",
        cache: "no-store",
        redirect: "error",
        referrerPolicy: "same-origin",
        signal: controller.signal
      });
      /* El 429 de Cloudflare suele venir en HTML: se evalúa el estado antes de intentar leer JSON. */
      if (res.status === 429) { startCooldown(retryAfter(res)); render({ kind: "error", key: "rate" }); return; }
      /* Desafío gestionado de Cloudflare: fetch no puede resolverlo; una recarga de página sí. */
      if (res.headers.get("cf-mitigated") === "challenge") { render({ kind: "error", key: "challenge" }); return; }
      let data = null;
      if ((res.headers.get("Content-Type") || "").includes("json")) { try { data = await res.json(); } catch (_) { data = null; } }
      const serverMsg = data && data.success === false && typeof data.message === "string" ? short(data.message, 240) : "";
      if (!res.ok) {
        if (res.status === 403) render({ kind: "error", key: "blocked" });
        else if (res.status === 400 || res.status === 422) render({ kind: "error", key: "invalid", message: serverMsg, field: true });
        else render({ kind: "error", key: "server" });
        return;
      }
      if (!data || data.success !== true) {
        render(serverMsg ? { kind: "error", key: "invalid", message: serverMsg } : { kind: "error", key: "server" });
        return;
      }
      const all = normalizeResults(data);
      const msg = clean(data.message);
      if (!all.length) {
        /* Sin campos adicionales: el caso «más de 5» se distingue solo por el mensaje exacto. */
        render({ kind: "error", key: msg === MSG_REFINE ? "refine" : "none" });
        return;
      }
      if (all.length > MAX_RESULTS) { render({ kind: "error", key: "refine" }); return; } /* defensivo: el backend nunca envía más de 5 */
      render({ kind: "results", items: all, total: all.length });
    } catch (err) {
      if (controller.signal.aborted && controller.signal.reason === "close") return;
      render({ kind: "error", key: controller.signal.aborted ? "timeout" : "network" });
    } finally {
      clearTimeout(timer);
      controller = null;
      setBusy(false);
      if (statusEl.textContent === t("loading")) statusEl.textContent = "";
    }
  }

  function open() {
    if (typeof dialog.showModal === "function") { if (!dialog.open) dialog.showModal(); }
    else dialog.setAttribute("open", "");
    input.focus();
  }
  function close() {
    if (controller) controller.abort("close");
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  }

  form.addEventListener("submit", e => { e.preventDefault(); search(input.value); });
  input.addEventListener("input", () => { if (last && last.kind === "error" && last.field) render({ kind: "idle" }); });
  document.querySelectorAll("[data-member-open]").forEach(b => b.addEventListener("click", open));
  document.querySelectorAll("[data-member-close]").forEach(b => b.addEventListener("click", close));
  /* clic en el fondo (fuera de la caja del diálogo) */
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  dialog.addEventListener("close", () => { if (controller) controller.abort("close"); });
  document.addEventListener("site:languagechange", updateCopy);
  updateCopy();

  /* Enlace directo / QR: ?miembro=123456. Se quita de la URL para no repetir la consulta al recargar. */
  let initial = null;
  try {
    const params = new URLSearchParams(location.search);
    if (params.has(PARAM)) {
      initial = clean(String(params.get(PARAM)).slice(0, 1000));
      params.delete(PARAM);
      const qs = params.toString();
      history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    }
  } catch (_) { initial = null; }
  if (initial !== null) {
    open();
    if (initial) search(initial);
  }
})();
