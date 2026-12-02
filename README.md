# Sitio Capítulo 82 Chile

Sitio estático de `capitulo82chile.cl`. No requiere proceso de compilación: publicar el contenido de esta carpeta respetando las rutas relativas.

## Analítica y privacidad

`js/analytics.js` implementa Google Analytics 4 directamente con `gtag.js` y el ID `G-CYK5VNGGPW`.

- El script de Google no se solicita hasta una aceptación explícita de analítica. Rechazo y revocación mantienen `analytics_storage` denegado y borran las cookies `_ga` accesibles desde el navegador.
- Se usa Consent Mode básico. Los consentimientos de publicidad, datos de usuario y personalización permanecen en `denied`.
- GA4 se configura con Google Signals y señales de personalización desactivadas, procesamiento restringido y `send_page_view: false`; el código envía un solo `page_view` manual por carga aceptada. No agregar IDs de usuario ni datos de formularios, correos o cualquier dato identificable a eventos o parámetros.
- La elección se guarda en `localStorage` bajo `cap82-analytics-consent`, no en una cookie analítica. El vínculo **Privacidad y cookies** permite cambiarla o revocarla.
- Cloudflare Web Analytics no se modifica y continúa separado de GA4.

## Content Security Policy de Cloudflare

Mantener las directivas estrictas existentes, sin `unsafe-inline`, `unsafe-eval` ni `blob:`. Para que la carga consentida de GA4 funcione, añadir únicamente estos orígenes:

```http
script-src 'self' https://www.googletagmanager.com;
img-src 'self' https://www.googletagmanager.com https://*.google-analytics.com;
connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com;
```

Si la política usa `script-src-elem`, añadir también `https://www.googletagmanager.com` allí; de lo contrario basta con `script-src`. Incorporar los valores a las listas existentes, sin sustituir sus restricciones. La carga del worker de la escena requiere conservar `worker-src 'self'`. No se requieren orígenes de Google en `style-src`, `frame-src` ni `font-src`, ni dominios de Google Ads/DoubleClick: las funciones publicitarias están desactivadas.

La CSP se configura en Cloudflare (por ejemplo, mediante una regla de transformación de cabeceras) y no se incluye como meta etiqueta para evitar duplicarla o debilitar la política de origen.
Las fuentes permitidas corresponden al perfil de Google Analytics sin funciones de Ads descrito en la [guía de CSP de Google](https://developers.google.com/tag-platform/security/guides/csp).

## Comprobaciones locales

```bash
node --check js/main.js
node --check js/analytics.js
python3 -m http.server 8000
```

En el navegador, comprobar que no hay petición a `googletagmanager.com` antes de aceptar, que existe una sola petición de `page_view` al aceptar, y que al revocar se eliminan las cookies `_ga` y no aparecen nuevos eventos analíticos.
