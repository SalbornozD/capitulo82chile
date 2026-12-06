// Pruebas E2E de "Validar miembro" con Chrome headless vía CDP. Sin dependencias: Node ≥ 22, PHP ≥ 8 y Chrome/Chromium.
//   node tests/e2e/member.test.mjs
// Variables opcionales: CHROME_BIN (por defecto google-chrome), HTTP_PORT (8099), CDP_PORT (9339), SHOTS_DIR (capturas).
// Arranca tests/e2e/mock-server.php, que simula el backend con datos ficticios. Los temporales van al directorio temporal del sistema.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, rmSync, mkdtempSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const TMP = mkdtempSync(join(tmpdir(), "vm-e2e-"));
const LOG = join(TMP, "requests.log");
const SHOTS = process.env.SHOTS_DIR || "";
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const HTTP_PORT = +(process.env.HTTP_PORT || 8099);
const BASE = `http://127.0.0.1:${HTTP_PORT}`;
const PORT = +(process.env.CDP_PORT || 9339);
const sleep = ms => new Promise(r => setTimeout(r, ms));
writeFileSync(LOG, "");
const php = spawn("php", ["-S", `127.0.0.1:${HTTP_PORT}`, join(HERE, "mock-server.php")], { cwd: ROOT, stdio: "ignore", env: { ...process.env, VM_LOG: LOG, PHP_CLI_SERVER_WORKERS: "4" } });
for (let i = 0; i < 50; i++) { try { await fetch(BASE + "/robots.txt"); break; } catch { await sleep(100); } }
const chrome = spawn(process.env.CHROME_BIN || "google-chrome", ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(TMP, "profile")}`, "--no-first-run", "--no-default-browser-check", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });

let ws, id = 0;
const pending = new Map(), events = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find(t => t.type === "page"); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {}
    await sleep(200);
  }
  await new Promise(r => ws.addEventListener("open", r, { once: true }));
  ws.addEventListener("message", e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } else { events.push(m); if (m.method === "Fetch.requestPaused") onPaused(m.params); } });
}
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, m => m.error ? rej(new Error(method + ": " + m.error.message)) : res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
async function ev(expr) { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error("eval: " + JSON.stringify(r.exceptionDetails)); return r.result.value; }
async function waitFor(expr, ms = 8000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(expr)) return true; await sleep(100); } throw new Error("timeout waiting: " + expr); }

/* Peticiones a Google: nunca salen a la red; se responde un gtag.js vacío (solo interesa el dataLayer).
   blockMember=true simula que js/member.js no carga, para probar que analytics.js limpia la URL por sí solo. */
let blockMember = false; const gaRequests = [];
function onPaused(p) {
  const u = p.request.url;
  if (/googletagmanager\.com|google-analytics\.com/.test(u)) { gaRequests.push(u); send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: "Content-Type", value: "text/javascript" }], body: Buffer.from("/* stub */").toString("base64") }); }
  else if (blockMember && /member\.js/.test(u)) send("Fetch.failRequest", { requestId: p.requestId, errorReason: "BlockedByClient" });
  else send("Fetch.continueRequest", { requestId: p.requestId });
}
let pass = 0, fail = 0;
const results = [];
function check(name, cond, info) { if (cond) { pass++; results.push("PASS " + name); } else { fail++; results.push("FAIL " + name + (info !== undefined ? " -> " + JSON.stringify(info) : "")); } }

async function load(url, w = 1366, h = 800, mobile = false) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
  await send("Page.navigate", { url });
  await waitFor("document.readyState === 'complete' && !!window.__vmReady");
  await waitFor("!document.getElementById('loader')", 5000); // la pantalla de carga tapa la portada hasta ~2 s
  await sleep(100);
}
async function clickSel(sel) {
  const r = await ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); const b = e.getBoundingClientRect(); return {x: b.left + b.width/2, y: b.top + b.height/2}; })()`);
  for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: r.x, y: r.y, button: "left", clickCount: 1 });
  return r;
}
async function typeQuery(q) {
  await ev(`(() => { const i = document.getElementById('memberQuery'); i.focus(); i.select(); })()`);
  await send("Input.insertText", { text: q });
}
async function submitQuery(q) {
  await typeQuery(q);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r" });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  await sleep(50);
  await waitFor(`document.getElementById('memberResults').getAttribute('aria-busy') === 'false' && !document.getElementById('memberStatus').textContent.includes('Consultando') && !document.getElementById('memberStatus').textContent.includes('Searching')`, 25000);
}
const S = `(() => ({ open: document.getElementById('memberDialog').open, status: document.getElementById('memberStatus').textContent, error: document.getElementById('memberError').textContent,
  items: [...document.querySelectorAll('#memberResults .member-item')].map(li => ({ name: li.querySelector('.member-name').textContent, dd: [...li.querySelectorAll('dd')].map(d => d.textContent), cls: li.querySelector('.member-state').className, dt: [...li.querySelectorAll('dt')].map(d => d.textContent) })),
  more: (document.querySelector('.member-more') || {}).textContent || '', invalid: document.getElementById('memberQuery').getAttribute('aria-invalid'), btn: document.getElementById('memberSubmit').getAttribute('aria-disabled'),
  active: document.activeElement && document.activeElement.id, injected: document.querySelectorAll('#memberResults img, #memberResults script, #memberResults b').length, xss: window.__xss || 0 }))()`;
const reqLog = () => readFileSync(LOG, "utf8").trim().split("\n").filter(Boolean).map(l => JSON.parse(l));
const clearLog = () => writeFileSync(LOG, "");
async function shot(name) { if (!SHOTS) return; const { data } = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(join(SHOTS, name + ".png"), Buffer.from(data, "base64")); }

try {
  await connect();
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable"); await send("Network.enable");
  await send("Fetch.enable", { patterns: [{ urlPattern: "*googletagmanager.com*" }, { urlPattern: "*google-analytics.com*" }, { urlPattern: "*member.js*" }] });
  // marca de lectura + registro de violaciones de CSP (se inyecta vía CDP, no le afecta la CSP)
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+e.blockedURI));window.alert=()=>{window.__xss=99};addEventListener('load',()=>setTimeout(()=>window.__vmReady=1,0));try{localStorage.setItem('cap82-analytics-consent',location.search.includes('ga=1')?'granted':'denied');localStorage.removeItem('iaai82-lang')}catch(e){}` });

  // 1. Botón en la portada y apertura del modal
  clearLog();
  await load(BASE + "/");
  await sleep(1400); // pantalla de carga
  const btn = await ev(`(() => { const b0 = document.querySelector('[data-member-open]'); const r0 = b0.getBoundingClientRect(); window.__top = (document.elementFromPoint(r0.left + r0.width/2, r0.top + r0.height/2) || {}).outerHTML?.slice(0,80); const b = document.querySelector('[data-member-open]'); const r = b.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2); return { text: b.textContent.trim(), visible: r.width > 0 && r.height > 0 && getComputedStyle(b).visibility === 'visible', hit: b.contains(top), top: window.__top, w: r.width, h: r.height }; })()`);
  check("botón visible en portada con texto ES", btn.visible && btn.text.startsWith("Validar miembro"), btn);
  check("botón recibe el clic (no tapado por otras capas)", btn.hit, btn);
  check("objetivo táctil ≥ 44px de alto", btn.h >= 44, btn);
  await shot("01-hero-desktop");
  await clickSel("[data-member-open]");
  await sleep(200);
  let s = await ev(S);
  check("modal abierto al hacer clic", s.open, s);
  check("foco en el campo de búsqueda", s.active === "memberQuery", s);
  check("modal es modal (showModal, top layer)", await ev(`document.getElementById('memberDialog').matches(':modal')`));

  // 2. Validación cliente
  const tryLocal = async (q) => { await typeQuery(q); await ev(`document.getElementById('memberForm').requestSubmit()`); await sleep(100); return ev(S); };
  s = await tryLocal("abc");
  check("nombre con 3 letras: error y aria-invalid sin petición", s.error.includes("al menos 4 letras") && s.invalid === "true" && reqLog().length === 0, s);
  s = await tryLocal("ab 12");
  check("mezcla con < 4 letras: rechazada sin petición", s.error.includes("al menos 4 letras") && reqLog().length === 0, s.error);
  s = await tryLocal("   ");
  check("solo espacios: rechazada sin petición", s.error.includes("al menos 4 letras") && reqLog().length === 0, s.error);
  s = await tryLocal("1".repeat(31));
  check("número de 31 dígitos: error sin petición", s.error.includes("entre 1 y 30 dígitos") && reqLog().length === 0, s.error);
  s = await tryLocal("ñ".repeat(101));
  check("> 200 bytes UTF-8 (101 × ñ = 202 B): error sin petición", s.error.includes("largo máximo") && reqLog().length === 0, s.error);
  check("maxlength del campo = 200", await ev(`document.getElementById('memberQuery').maxLength`) === 200);
  const okCases = [["José", "4 letras con tilde"], ["1", "número de 1 dígito"], ["1234567890".repeat(3), "número de 30 dígitos"], ["  José  ", "espacios alrededor se recortan"]];
  for (const [q, label] of okCases) {
    clearLog(); await submitQuery(q);
    const r = reqLog();
    check("válida: " + label, r.length === 1 && JSON.parse(r[0].body).consulta === q.trim(), r);
  }
  check("ñ×100 = 200 B se acepta (límite exacto)", (await (async () => { clearLog(); await submitQuery("ñ".repeat(100)); return reqLog().length; })()) === 1);

  // 3. Coincidencia única + forma de la solicitud
  await submitQuery("Juan Pérez");
  s = await ev(S);
  const req = reqLog().at(-1);
  check("POST JSON {consulta} al endpoint", req && req.method === "POST" && req.ct.includes("application/json") && JSON.parse(req.body).consulta === "Juan Pérez", req);
  check("1 resultado con nombre, número y estado", s.items.length === 1 && s.items[0].name === "Juan Pérez" && s.items[0].dd[0] === "123456" && s.items[0].dd[1] === "Activo", s);
  check("estado Activo con clase ok", s.items[0] && s.items[0].cls.includes("member-state-ok"), s);
  check("anuncio de estado '1 coincidencia'", s.status === "1 coincidencia encontrada.", s);

  // 4. Múltiples coincidencias + intento de XSS + datos malformados
  await submitQuery("Pérez");
  s = await ev(S);
  await shot("02-dialog-results-desktop");
  check("múltiples coincidencias (descarta entradas inválidas)", s.items.length === 4, s.items.length);
  check("XSS: HTML recibido se muestra como texto, sin nodos inyectados", s.injected === 0 && s.xss === 0 && s.items[1].name.startsWith("<img"), s.items[1]);
  check("Inactivo → 'off'; estado fuera de Activo/Inactivo → neutro; ACTIVO (mayúsculas) → 'ok'", s.items[1].cls.includes("member-state-off") && s.items[2].cls.includes("member-state-other") && s.items[3].cls.includes("member-state-ok"), s.items.map(i => i.cls));
  check("número no textual se convierte a texto y nombre nulo no rompe", s.items[3].dd[0] === "999", s.items[3]);
  check("estado anuncia el total", s.status === "4 coincidencias encontradas.", s.status);

  // 5. Más de 5 coincidencias (arreglo vacío + mensaje del backend) vs. sin coincidencias
  await submitQuery("Juan");
  s = await ev(S);
  check("más de 5: mensaje exacto de precisar búsqueda", s.items.length === 0 && s.error === "Demasiadas coincidencias. Ingrese un nombre más específico.", s.error);
  await shot("07-refine");
  await submitQuery("nadie");
  s = await ev(S);
  check("sin coincidencias: mensaje exacto, distinto del anterior", s.items.length === 0 && s.error === "No se encontraron coincidencias.", s.error);
  await submitQuery("seisx");
  s = await ev(S);
  check("defensivo: si llegan > 5 resultados no se listan y se pide precisar", s.items.length === 0 && s.error.startsWith("Demasiadas coincidencias"), s);

  // 7. Errores HTTP
  await submitQuery("bloqueo"); s = await ev(S); check("403 de Cloudflare (HTML): mensaje de bloqueo", s.error.includes("bloqueada"), s.error);
  await submitQuery("challenge"); s = await ev(S); check("desafío de Cloudflare (cf-mitigated): pide recargar", s.error.includes("Recarga la página") && s.error.includes("verificar"), s.error);
  await submitQuery("error"); s = await ev(S); check("500: servicio no disponible", s.error.includes("no está disponible"), s.error);
  await submitQuery("malo");  s = await ev(S); check("400 JSON: muestra mensaje del servidor", s.error === "La consulta es inválida." && s.invalid === "true", s);
  await submitQuery("html200"); s = await ev(S); check("200 no JSON: error genérico", s.error.includes("no está disponible"), s.error);

  // 8. 429 con Retry-After
  clearLog();
  await submitQuery("rate");
  s = await ev(S);
  check("429: mensaje con espera de Retry-After", s.error.includes("Espera 30 segundos"), s.error);
  check("429: botón queda aria-disabled", s.btn === "true", s.btn);
  await submitQuery("Juan Pérez");
  s = await ev(S);
  check("429: durante la espera no se envían nuevas peticiones", reqLog().length === 1 && s.error.includes("demasiadas consultas"), { n: reqLog().length, e: s.error });

  // 9. 429 sin Retry-After (recarga para limpiar el enfriamiento)
  await load(BASE + "/");
  await clickSel("[data-member-open]"); await sleep(100);
  await submitQuery("rate-nohdr");
  s = await ev(S);
  check("429 sin Retry-After: espera por defecto 60 s", s.error.includes("60 segundos"), s.error);

  // 10. Sin conexión
  await load(BASE + "/");
  await clickSel("[data-member-open]"); await sleep(100);
  await send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await submitQuery("Juan Pérez");
  s = await ev(S);
  check("error de red: mensaje de conexión", s.error.includes("No fue posible conectar"), s.error);
  await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

  // 11. Indicador de carga y tiempo de espera agotado (15 s)
  await typeQuery("lento");
  await ev(`document.getElementById('memberForm').requestSubmit()`);
  await sleep(300);
  const ld = await ev(`({ bar: getComputedStyle(document.getElementById('memberLoading')).display !== 'none', st: document.getElementById('memberStatus').textContent, busy: document.getElementById('memberResults').getAttribute('aria-busy'), btn: document.getElementById('memberSubmit').getAttribute('aria-disabled') })`);
  check("indicador de carga visible y anunciado", ld.bar && ld.st === "Consultando…" && ld.busy === "true" && ld.btn === "true", ld);
  await shot("03-loading");
  await waitFor(`document.getElementById('memberError').textContent.includes('demasiado')`, 20000);
  s = await ev(S);
  check("timeout: mensaje y botón reactivado", s.error.includes("tardó demasiado") && s.btn === "false", s);
  check("barra de carga oculta al terminar (estilo computado)", await ev(`getComputedStyle(document.getElementById('memberLoading')).display === 'none'`));

  // 12. Idioma EN
  await submitQuery("Juan Pérez");
  await ev(`document.getElementById('memberDialog').close()`);
  await clickSel('.lang button[data-l="en"]'); await sleep(200);
  const en = await ev(`document.querySelector('[data-member-open]').textContent.trim()`);
  check("botón traducido (EN)", en.startsWith("Verify member"), en);
  await clickSel("[data-member-open]"); await sleep(100);
  s = await ev(S);
  const enTitle = await ev(`document.getElementById('memberTitle').textContent + '|' + document.querySelector('[data-member-close]').getAttribute('aria-label')`);
  check("modal y resultados re-traducidos (EN)", enTitle === "Verify member|Close" && s.items[0].dt.join() === "Number,Status" && s.status === "1 match found.", { enTitle, s });
  check("estado traducido (Activo → Active)", s.items[0].dd[1] === "Active", s.items[0]);
  await submitQuery("Juan");
  check("más de 5 traducido (EN)", (await ev(S)).error === "Too many matches. Please enter a more specific name.");
  await submitQuery("nadie");
  check("sin coincidencias traducido (EN)", (await ev(S)).error === "No matches found.");
  await clickSel('[data-member-close]'); await sleep(100);
  await clickSel('.lang button[data-l="es"]'); await sleep(200);

  // 13. Cerrar con Escape y con clic en el fondo; foco vuelve al botón
  await clickSel("[data-member-open]"); await sleep(100);
  await send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await sleep(150);
  check("Escape cierra el modal", !(await ev(`document.getElementById('memberDialog').open`)));
  check("el foco vuelve al botón que lo abrió", await ev(`document.activeElement === document.querySelector('[data-member-open]')`));
  await clickSel("[data-member-open]"); await sleep(100);
  for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: 8, y: 8, button: "left", clickCount: 1 });
  await sleep(150);
  check("clic en el fondo cierra el modal", !(await ev(`document.getElementById('memberDialog').open`)));

  // 14. Enlace QR ?miembro=
  clearLog();
  await load(BASE + "/?miembro=123456#directiva");
  await waitFor(`document.querySelectorAll('#memberResults .member-item').length === 1`);
  s = await ev(S);
  const loc = await ev(`location.search + '|' + location.hash`);
  check("?miembro abre el modal y consulta automáticamente", s.open && s.items[0].dd[0] === "123456" && JSON.parse(reqLog()[0].body).consulta === "123456", s);
  check("parámetro retirado de la URL y hash preservado", loc === "|#directiva", loc);
  await shot("04-qr-autoload");
  await load(BASE + "/?miembro=" + encodeURIComponent('"><img src=x onerror=alert(1)>'));
  await sleep(500);
  s = await ev(S);
  check("?miembro con HTML: se trata como texto", s.xss === 0 && (await ev(`document.getElementById('memberQuery').value`)).startsWith('">'), s);
  await load(BASE + "/?miembro=");
  check("?miembro vacío: abre el modal sin consultar", (await ev(S)).open && reqLog().length === 2);
  await load(BASE + "/?miembro=abc");
  s = await ev(S);
  check("?miembro inválido: error de validación sin petición", s.open && s.error.includes("al menos 4 letras") && reqLog().length === 2, s);

  // 14b. GA4 no registra ?miembro (con consentimiento aceptado)
  const gaCheck = async (label) => {
    await sleep(300);
    const d = await ev(`JSON.stringify((window.dataLayer || []).map(a => Array.from(a)))`);
    const locs = [...d.matchAll(/"page_location":"([^"]*)"/g)].map(m => m[1]);
    const pv = JSON.parse(d).find(a => a[0] === "event" && a[1] === "page_view");
    check(label + ": page_view inicial enviado una vez con page_location limpia", pv && pv[2].page_location === BASE + "/" && JSON.parse(d).filter(a => a[0] === "event" && a[1] === "page_view").length === 1, pv);
    check(label + ": page_location global (set + config) sin query", locs.length >= 3 && locs.every(l => l === BASE + "/"), locs);
    check(label + ": 'miembro' y el número no aparecen en dataLayer ni en URLs a Google", !/miembro|123456/.test(d) && gaRequests.every(u => !/miembro|123456/.test(u)), { d: d.slice(0, 300), gaRequests });
  };
  gaRequests.length = 0;
  await load(BASE + "/?miembro=123456&ga=1#directiva");
  await waitFor(`document.querySelectorAll('#memberResults .member-item').length === 1`);
  check("GA4 cargado tras consentimiento (petición a gtag interceptada)", gaRequests.some(u => u.includes("gtag/js")), gaRequests);
  await gaCheck("GA4 con member.js");
  blockMember = true; gaRequests.length = 0;
  await load(BASE + "/?miembro=123456&ga=1");
  check("member.js bloqueado: la URL conserva ?miembro (escenario adverso real)", (await ev(`location.search`)).includes("miembro=123456"));
  await gaCheck("GA4 sin member.js");
  blockMember = false;

  // 15. Móvil
  await load(BASE + "/", 390, 844, true);
  await sleep(1400);
  const mb = await ev(`(() => { const b = document.querySelector('[data-member-open]'); const r = b.getBoundingClientRect(); return { hit: b.contains(document.elementFromPoint(r.left + r.width/2, r.top + r.height/2)), right: r.right, vw: innerWidth, scrollW: document.documentElement.scrollWidth }; })()`);
  check("móvil: botón visible, clicable y sin desborde horizontal", mb.hit && mb.right <= mb.vw && mb.scrollW <= mb.vw, mb);
  await shot("05-hero-mobile");
  await clickSel("[data-member-open]"); await sleep(100);
  await submitQuery("Pérez");
  const md = await ev(`(() => { const d = document.getElementById('memberDialog').getBoundingClientRect(); const b = document.getElementById('memberSubmit').getBoundingClientRect(); return { dw: d.width, vw: innerWidth, bw: b.width, bh: b.height, ih: document.getElementById('memberQuery').getBoundingClientRect().height, fs: getComputedStyle(document.getElementById('memberQuery')).fontSize }; })()`);
  check("móvil: modal cabe en pantalla, botón a ancho completo, input ≥16px (sin zoom iOS)", md.dw <= md.vw && md.bw > 300 && md.bh >= 44 && md.ih >= 44 && md.fs === "16px", md);
  await shot("06-dialog-mobile");

  // 16. Modo estático (prefers-reduced-motion)
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await load(BASE + "/", 1366, 800);
  await sleep(1400);
  const st = await ev(`(() => { const b = document.querySelector('[data-member-open]'); const r = b.getBoundingClientRect(); return { stat: document.documentElement.classList.contains('static'), hit: b.contains(document.elementFromPoint(r.left + r.width/2, r.top + r.height/2)) }; })()`);
  check("modo estático/reduced-motion: botón visible y clicable", st.stat && st.hit, st);
  await send("Emulation.setEmulatedMedia", { features: [] });

  // 17. CSP y consola
  const csp = await ev(`window.__csp`);
  check("sin violaciones de CSP en la última carga", csp.length === 0, csp);
  const errs = events.filter(e => (e.method === "Runtime.exceptionThrown") || (e.method === "Log.entryAdded" && e.params.entry.level === "error" && !/Failed to load resource|ERR_INTERNET_DISCONNECTED|status of (4|5)\d\d/.test(e.params.entry.text)) || (e.method === "Runtime.consoleAPICalled" && e.params.type === "error"));
  check("sin excepciones JS ni errores de consola inesperados en toda la sesión", errs.length === 0, errs.map(e => JSON.stringify(e.params).slice(0, 300)));
  const cspAll = events.filter(e => e.method === "Log.entryAdded" && /Content Security Policy/i.test(e.params.entry.text));
  check("sin avisos de CSP en toda la sesión", cspAll.length === 0, cspAll.map(e => e.params.entry.text));
} catch (e) {
  fail++; results.push("ERROR " + e.stack);
} finally {
  console.log(results.join("\n"));
  console.log(`\n${pass} passed, ${fail} failed`);
  try { ws.close(); } catch {}
  chrome.kill(); php.kill();
  await sleep(300);
  rmSync(TMP, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
}
