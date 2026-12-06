# Sitio Capítulo 82 Chile

Sitio estático de `capitulo82chile.cl`. No requiere proceso de compilación: publicar los archivos del sitio respetando las rutas relativas (ver *Publicación*). La carpeta `tests/` y la documentación no se publican.

## Analítica y privacidad

`js/analytics.js` implementa Google Analytics 4 directamente con `gtag.js` y el ID `G-CYK5VNGGPW`.

- El script de Google no se solicita hasta una aceptación explícita de analítica. Rechazo y revocación mantienen `analytics_storage` denegado y borran las cookies `_ga` accesibles desde el navegador.
- Se usa Consent Mode básico. Los consentimientos de publicidad, datos de usuario y personalización permanecen en `denied`.
- GA4 se configura con Google Signals y señales de personalización desactivadas, procesamiento restringido y `send_page_view: false`; el código envía un solo `page_view` manual por carga aceptada. `page_location` se fija sin query ni hash (ver *Validar miembro*). No agregar IDs de usuario ni datos de formularios, correos o cualquier dato identificable a eventos o parámetros.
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

## Validar miembro

El botón **Validar miembro** de la portada abre el diálogo `#memberDialog`, implementado en `js/member.js` (módulo independiente, igual que `js/analytics.js`). El backend (`/api/validar-miembro.php`) no forma parte de este repositorio; el frontend replica sus reglas para no enviar consultas que el servidor rechazaría.

- **Solicitud**: `POST /api/validar-miembro.php` con `{"consulta":"…"}` (mismo origen: basta `connect-src 'self'`).
- **Validación previa** (sobre el texto normalizado: espacios recortados y colapsados, Unicode NFC):
  - solo dígitos → búsqueda por número, de 1 a 30 dígitos;
  - cualquier otro texto → búsqueda por nombre, con al menos 4 letras;
  - en ambos casos, como máximo 200 bytes en UTF-8 (el campo limita además a 200 caracteres).
- **Resultados**: nombre, número y estado; el backend entrega como máximo 5. Estados válidos: `Activo` (verde) e `Inactivo` (naranja); en inglés se muestran como *Active* / *Inactive*. Cualquier otro valor se muestra tal cual con estilo neutro. La clase de color sale de una lista fija (`STATES`), nunca del texto recibido; todo dato se inserta con `textContent`.
- **Respuestas 200 con `resultados: []`**: se distinguen solo por el `message` exacto del backend (constantes `MSG_NONE` y `MSG_REFINE` en `js/member.js`; si el backend cambia esos textos, actualizarlas):
  - `No se encontraron coincidencias.` → sin resultados (EN: *No matches found.*);
  - `Demasiadas coincidencias. Ingrese un nombre más específico.` → más de 5 coincidencias, se pide precisar (EN: *Too many matches. Please enter a more specific name.*).
- **Errores**: 429 (incluido el de Cloudflare en HTML; respeta `Retry-After` o espera 60 s, sin reenviar mientras tanto), desafío de Cloudflare (`cf-mitigated: challenge`: se pide recargar la página, que sí puede resolverlo), otros 403, 400/422 (muestra el `message` del backend), 5xx, respuestas no JSON, sin conexión y tiempo de espera de 15 s.
- **Enlace QR**: `https://capitulo82chile.cl/?miembro=123456` abre el diálogo y consulta automáticamente (con la misma validación). `js/member.js` retira el parámetro de la URL con `history.replaceState`, conservando el `#hash`.
- **Privacidad / GA4**: no se envían consultas, nombres ni números a ninguna analítica. Además, `js/analytics.js` fija `page_location` = origen + ruta (sin query ni hash) de forma global (`gtag("set")` y `config`) y en el `page_view` manual, por lo que GA4 nunca registra `?miembro=` —tampoco en la vista inicial ni en eventos automáticos— aunque `js/member.js` no llegue a ejecutarse.

### Cloudflare

No se requieren excepciones: mantener WAF, Bot Fight Mode / desafíos y la CSP tal como están. En particular, **no** crear reglas de omisión (*skip*) generales para `/api/*`. Si una protección desafía una consulta, el usuario ve un mensaje para recargar la página. Opcionalmente, una regla de *rate limiting* acotada a `POST /api/validar-miembro.php` protege el endpoint; si se define, conviene que la respuesta incluya `Retry-After`. Cloudflare no almacena en caché peticiones `POST`, así que no hace falta una regla de caché.

## Comprobaciones locales

```bash
node --check js/main.js
node --check js/analytics.js
node --check js/member.js
python3 -m http.server 8000
```

### Pruebas automatizadas de «Validar miembro»

```bash
node tests/e2e/member.test.mjs                      # requiere Node ≥ 22, PHP ≥ 8 y Chrome/Chromium
SHOTS_DIR=/tmp/capturas node tests/e2e/member.test.mjs   # además guarda capturas
```

69 pruebas end-to-end en Chrome headless (vía CDP, sin dependencias). `tests/e2e/mock-server.php` sirve el sitio con una CSP estricta y simula el backend con **datos ficticios** (incluidos los mensajes exactos de «sin coincidencias» y «demasiadas coincidencias», 429/403/500, desafío de Cloudflare, respuestas lentas y cargas XSS). Cubren validación, resultados, errores, accesibilidad del diálogo, móvil, modo estático, idioma EN, enlaces `?miembro=` y que GA4 no registre ese parámetro. Variables opcionales: `CHROME_BIN`, `HTTP_PORT`, `CDP_PORT`.

El servidor simulado solo responde bajo `php -S` y `tests/.htaccess` deniega el acceso, pero aun así **`tests/` no debe subirse al hosting**.

## Publicación (Ferozo)

Subir a la raíz pública del dominio (`public_html/`), con el Administrador de archivos del panel o por FTP/SFTP, **solo**:

```
index.html  robots.txt  sitemap.xml  css/  js/  fonts/  img/
```

No subir `tests/`, `README.md`, `FUENTES.md`, `.git/` ni archivos ocultos locales. No tocar `api/` (backend y su archivo JSON privado viven solo en el servidor). Los recursos llevan `?v=` en `index.html`, por lo que basta con reemplazar los archivos; si Cloudflare tiene caché de HTML, purgar `https://capitulo82chile.cl/`.

En el navegador, comprobar que no hay petición a `googletagmanager.com` antes de aceptar, que existe una sola petición de `page_view` al aceptar, y que al revocar se eliminan las cookies `_ga` y no aparecen nuevos eventos analíticos.
