/*
 * GA4 se carga únicamente después de una aceptación explícita.
 * No agregar identificadores de personas, correos, formularios ni eventos con contenido del usuario.
 */
(() => {
  "use strict";

  const MEASUREMENT_ID = "G-CYK5VNGGPW";
  const CONSENT_KEY = "cap82-analytics-consent";
  const ANALYTICS_SCRIPT_ID = "ga4-library";
  const DENIED = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
  };
  const GRANTED_ANALYTICS = {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  };
  const TEXT = {
    es: {
      privacyLink: "Privacidad y cookies", consentKicker: "Privacidad", consentTitle: "Tus decisiones sobre analítica",
      consentText: "Usamos Google Analytics 4 únicamente para medir el uso general del sitio. No se cargará hasta que lo aceptes. Cloudflare Web Analytics continúa funcionando sin cookies.",
      consentMore: "Leer la política de privacidad", accept: "Aceptar analítica", reject: "Rechazar", revoke: "Revocar consentimiento", close: "Cerrar",
      privacyTitle: "Política de privacidad y cookies", privacyIntro: "Esta política explica cómo capitulo82chile.cl utiliza analítica web.",
      privacyDataTitle: "Datos y finalidad", privacyDataText: "Con tu aceptación, Google Analytics 4 mide de forma agregada páginas vistas, interacción básica, tipo de dispositivo, navegador y procedencia aproximada. Lo usamos para entender el rendimiento y mejorar el sitio. No enviamos nombres, correos, identificadores de miembros, formularios ni otros datos de identificación personal.",
      privacyCookiesTitle: "Cookies y proveedores", privacyCookiesText: "GA4 puede crear cookies analíticas de primera parte, como _ga, solo después de tu aceptación. Google actúa como proveedor de analítica. Cloudflare Web Analytics se mantiene para métricas sin cookies. Las funciones publicitarias, la personalización de anuncios y Google Signals están desactivadas.",
      privacyChoiceTitle: "Tu elección", privacyChoiceText: "Puedes aceptar o rechazar la analítica. Puedes revocar una aceptación en cualquier momento: se deniega el almacenamiento analítico y se eliminan, cuando el navegador lo permite, las cookies de GA4 de este sitio. Guardamos tu elección localmente para no volver a preguntar en cada visita.",
      privacyNote: "No uses campos de contacto para enviar información sensible. Para consultas sobre privacidad, escribe a presidente@capitulo82chile.cl."
    },
    en: {
      privacyLink: "Privacy and cookies", consentKicker: "Privacy", consentTitle: "Your analytics choices",
      consentText: "We use Google Analytics 4 only to measure general use of this website. It will not load until you accept it. Cloudflare Web Analytics continues to operate without cookies.",
      consentMore: "Read the privacy policy", accept: "Accept analytics", reject: "Reject", revoke: "Withdraw consent", close: "Close",
      privacyTitle: "Privacy and cookie policy", privacyIntro: "This policy explains how capitulo82chile.cl uses web analytics.",
      privacyDataTitle: "Data and purpose", privacyDataText: "With your consent, Google Analytics 4 measures aggregated page views, basic interaction, device type, browser and approximate source. We use this to understand performance and improve the website. We do not send names, email addresses, member identifiers, form data or other personally identifiable information.",
      privacyCookiesTitle: "Cookies and providers", privacyCookiesText: "GA4 may create first-party analytics cookies, such as _ga, only after you accept. Google acts as the analytics provider. Cloudflare Web Analytics remains enabled for cookieless metrics. Advertising features, ad personalization and Google Signals are disabled.",
      privacyChoiceTitle: "Your choice", privacyChoiceText: "You can accept or reject analytics. You can withdraw consent at any time: analytics storage is denied and GA4 cookies for this site are deleted where the browser permits it. We store your choice locally so that we do not ask again on every visit.",
      privacyNote: "Please do not use contact fields to send sensitive information. For privacy questions, email presidente@capitulo82chile.cl."
    }
  };

  const banner = document.getElementById("analyticsConsent");
  const dialog = document.getElementById("privacyDialog");
  let pageViewSent = false;
  let libraryRequested = false;
  let libraryLoaded = false;
  let analyticsAllowed = false;
  let initialized = false;
  let configured = false;

  function language() { return document.documentElement.lang.startsWith("en") ? "en" : "es"; }
  function updateCopy() {
    const copy = TEXT[language()];
    document.querySelectorAll("[data-analytics-i]").forEach(element => {
      const key = element.dataset.analyticsI;
      if (copy[key]) element.textContent = copy[key];
    });
    const close = document.querySelector("[data-analytics-close]");
    if (close) close.setAttribute("aria-label", copy.close);
  }
  function storedConsent() {
    try {
      const value = localStorage.getItem(CONSENT_KEY);
      return value === "granted" || value === "denied" ? value : null;
    } catch (_) { return null; }
  }
  function storeConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (_) { /* El sitio sigue funcionando sin almacenamiento local. */ }
  }
  function gtag() { window.dataLayer.push(arguments); }
  function setDisabled(disabled) { window["ga-disable-" + MEASUREMENT_ID] = disabled; }
  /* Sin query ni hash: GA4 nunca recibe ?miembro= (credenciales QR) ni otros parámetros, aunque js/member.js no se haya ejecutado. */
  function sanitizePageLocation() { return location.origin + location.pathname; }

  function deleteAnalyticsCookies() {
    const host = location.hostname;
    const domains = ["", "; Domain=" + host, "; Domain=." + host];
    document.cookie.split(";").map(value => value.trim().split("=")[0]).filter(name => name === "_ga" || name.startsWith("_ga_"))
      .forEach(name => domains.forEach(domain => {
        document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax" + domain;
      }));
  }
  function hideBanner() { if (banner) banner.hidden = true; }
  function showBanner() { if (banner) banner.hidden = false; }
  function closeDialog() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  }
  function openDialog() {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") { if (!dialog.open) dialog.showModal(); }
    else dialog.setAttribute("open", "");
  }
  function sendSinglePageView() {
    if (!analyticsAllowed || pageViewSent) return;
    pageViewSent = true;
    gtag("event", "page_view", {
      page_location: sanitizePageLocation(),
      page_path: location.pathname,
      page_title: document.title
    });
  }
  function configureAnalytics() {
    if (!analyticsAllowed) return;
    if (!configured) {
      configured = true;
      gtag("config", MEASUREMENT_ID, {
        page_location: sanitizePageLocation(),
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        restricted_data_processing: true
      });
    }
    sendSinglePageView();
  }
  function loadAnalytics() {
    if (libraryRequested) {
      if (libraryLoaded) configureAnalytics();
      return;
    }
    libraryRequested = true;
    if (!initialized) {
      initialized = true;
      gtag("set", "send_page_view", false);
      /* Valor global: lo heredan también los eventos automáticos (user_engagement, medición mejorada, etc.). */
      gtag("set", {page_location: sanitizePageLocation()});
      gtag("js", new Date());
    }
    configureAnalytics();
    const existing = document.getElementById(ANALYTICS_SCRIPT_ID);
    if (existing) { libraryLoaded = true; configureAnalytics(); return; }
    const script = document.createElement("script");
    script.id = ANALYTICS_SCRIPT_ID;
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(MEASUREMENT_ID);
    script.addEventListener("load", () => { libraryLoaded = true; }, {once: true});
    script.addEventListener("error", () => { libraryRequested = false; script.remove(); }, {once: true});
    document.head.appendChild(script);
  }
  function accept() {
    storeConsent("granted");
    analyticsAllowed = true;
    setDisabled(false);
    gtag("consent", "update", GRANTED_ANALYTICS);
    hideBanner();
    closeDialog();
    loadAnalytics();
  }
  function deny() {
    storeConsent("denied");
    analyticsAllowed = false;
    gtag("consent", "update", DENIED);
    setDisabled(true);
    deleteAnalyticsCookies();
    hideBanner();
    closeDialog();
  }

  // Consent Mode starts denied before the GA library can be requested.
  window.dataLayer = window.dataLayer || [];
  gtag("consent", "default", DENIED);
  setDisabled(true);
  updateCopy();
  document.addEventListener("site:languagechange", updateCopy);
  document.querySelectorAll("[data-analytics-open]").forEach(button => button.addEventListener("click", openDialog));
  document.querySelectorAll("[data-analytics-close]").forEach(button => button.addEventListener("click", closeDialog));
  document.querySelectorAll("[data-analytics-accept]").forEach(button => button.addEventListener("click", accept));
  document.querySelectorAll("[data-analytics-reject], [data-analytics-revoke]").forEach(button => button.addEventListener("click", deny));

  if (storedConsent() === "granted") accept();
  else if (storedConsent() === "denied") deny();
  else showBanner();
})();
