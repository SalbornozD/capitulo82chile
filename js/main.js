{
/* ============ CONTENIDO (separado de la presentación) ============
   Al migrar a React/TS: mover cada bloque a /content/*.ts y tiparlo. */
const CONTENT = {
  scene: {
    // Para sustituir la ilustración: indicar una secuencia (frames) o un video por escena.
    // El motor entrega el progreso p (0–1); cada recurso puede mapear p a frame o currentTime.
    assets: { sequence: null, video: null }
  },
  eras: [
    {id:"origenes", y:"1949–2015", t:"Orígenes", d:"La IAAI y el primer capítulo en español."},
    {id:"formacion", y:"2016–2020", t:"Formación", d:"De una propuesta a la fundación del capítulo chileno."},
    {id:"reconocimiento", y:"2021–2022", t:"Reconocimiento", d:"La IAAI acepta y acredita al Capítulo 82."},
    {id:"crecimiento", y:"2022–hoy", t:"Crecimiento", d:"Conferencias anuales y una comunidad que se consolida."}
  ],
  timeline: [
    {era:"origenes", yr:"1949", t:"Nace la IAAI", d:"A fines de 1949, el presidente George Parker presenta la solicitud de incorporación. La IAAI recibe su acta constitutiva el 4 de diciembre de 1951 en Louisville, Kentucky, como organización sin fines de lucro."},
    {era:"origenes", yr:"Mayo 2015", t:"Capítulo 79 Hispanoamericano", d:"Tras la solicitud presentada en 2014 por investigadores latinoamericanos, se funda en Chicago el Capítulo 79, con 41 miembros de diez países. El presidente de la IAAI, Peter Mansi, plantea que cada país forme su propio capítulo: ahí nace la idea del capítulo chileno. Por Chile participan Genoveva Marchant, Juan Segura y Cristian Chereau.", img:"2015-chicago-peter-mansi", cap:"Peter Mansi, presidente de la IAAI, en Chicago, 2015.", key:true},
    {era:"formacion", yr:"2016", t:"La propuesta", d:"Genoveva Marchant Morales, jefa del Departamento de Investigación de Incendios del Cuerpo de Bomberos de Quintero, propone formar el Capítulo Chile. Los chilenos del Capítulo 79 eran nueve, así que se decide sumar primero más investigadores."},
    {era:"formacion", yr:"Septiembre 2018", t:"Convocatoria", d:"Comienza la búsqueda de investigadores interesados en crear el capítulo."},
    {era:"formacion", yr:"Julio 2019", t:"Directiva provisoria y reglamento", d:"Con 28 chilenos ya en el Capítulo 79, se elige una directiva provisoria: Cristian Chereau, presidente; Leonardo Mello, vicepresidente, y Sebastián Sierra, secretario. Se redacta el reglamento, revisado por una comisión y aprobado por la asamblea general."},
    {era:"formacion", yr:"22 de abril de 2020", t:"Fundación del capítulo", d:"En marzo se decide fundar oficialmente el capítulo. El 22 de abril, sus 12 miembros eligen la directiva de fundación, presidida por Cristian Chereau.", key:true},
    {era:"reconocimiento", yr:"Octubre 2021", t:"Capítulo 82", d:"Tras el proceso de postulación iniciado en 2020, la IAAI acepta al capítulo chileno y le asigna el número 82.", key:true},
    {era:"reconocimiento", yr:"5 de diciembre de 2021", t:"Asamblea General", d:"Asamblea híbrida en dependencias de la Municipalidad de Vitacura, con aforo restringido por la pandemia.", img:"2021-asamblea-vitacura", cap:"Asamblea General, Vitacura, 2021."},
    {era:"reconocimiento", yr:"2022", t:"Acreditación en Jacksonville", d:"La IAAI acredita oficialmente al capítulo en el marco de sus conferencias en Jacksonville, Estados Unidos. Asisten Leonardo Mello, presidente; Cristian Chereau, Carlos Molina, Sebastián Sierra y Ricardo Soto.", img:"2022-acreditacion", cap:"Ceremonia de acreditación del Capítulo 82."},
    {era:"crecimiento", yr:"2022 – 2026", t:"Conferencias nacionales", d:"Cada año, el capítulo reúne a investigadores de todo el país en una región distinta.", confs:[["2022","Concepción"],["2023","La Serena"],["2024","Punta Arenas"],["2025","Cuncumén"],["2026","Villa Alemana"]], key:true},
    {era:"crecimiento", yr:"Septiembre 2026", t:"Nueva presidencia", d:"Genoveva Marchant Morales asume la presidencia del capítulo para el período 2026–2027."},
    {era:"crecimiento", yr:"Hoy", t:"68 miembros", d:"Poco más de seis años después de su fundación, el capítulo reúne a 68 miembros, cinco de ellos vitalicios."}
  ],
  certs: [
    {code:"IAAI-CFI®", name:"Certified Fire Investigator", d:"La credencial de investigador de incendios certificado de la IAAI. Exige un proceso extenso de formación documentada y la aprobación de un examen.", url:"https://www.firearson.com/credentials/iaai-cfi/"},
    {code:"IAAI-FIT®", name:"Fire Investigation Technician", d:"Credencial de técnico en investigación de incendios, con requisitos de formación propios y examen.", url:"https://www.firearson.com/credentials/iaai-fit/"},
    {code:"IAAI-ECT®", name:"Evidence Collection Technician", d:"Técnico en recolección de evidencia: combina experiencia, formación y una evaluación práctica.", url:"https://www.firearson.com/credentials/iaai-ect/"},
    {code:"IAAI-CI®", name:"Certified Instructor", d:"Instructor certificado en investigación de incendios: exige experiencia en el área, formación, experiencia docente y examen.", url:"https://www.firearson.com/credentials/iaai-ci/"},
    {code:"CFITrainer", name:"CFITrainer.Net® · formación en línea", d:"Plataforma de capacitación en línea asociada a la IAAI. Complementa la formación de los investigadores; no es una certificación.", url:"https://www.cfitrainer.net/"}
  ],
  chapter: [
    {t:"Conferencias nacionales", d:"Un encuentro anual en una región distinta del país, con expositores nacionales e internacionales."},
    {t:"Capacitación", d:"Capacitaciones internas y las organizadas por la Comisión de Capacitaciones del capítulo."},
    {t:"Red profesional", d:"Unir a los investigadores de incendios de Chile y apoyarse mutuamente."},
    {t:"Acceso a la IAAI", d:"Quienes se incorporan a la organización internacional acceden a las capacitaciones en línea de CFITrainer y pueden certificarse con la IAAI."}
  ],
  events: [
    {city:"Concepción", when:"Noviembre de 2022 · Primeras conferencias", t:"1ª Conferencia de Entrenamiento en Investigación de Incendios", feat:true, img:"2022-concepcion", alt:"Asistentes a las primeras conferencias del capítulo en Concepción, 2022",
     d:"Organizada por el Capítulo 82 Chile, con el patrocinio de los Cuerpos de Bomberos de Concepción, Talcahuano y Hualpén, las Facultades de Medicina y Ciencias Químicas de la Universidad de Concepción y el Departamento de Electromecánica de INACAP Concepción.",
     topics:["Análisis criminal","Toxicidad de los materiales de la combustión","Recolección de muestras y análisis de acelerantes","Homologación y acreditación de investigadores"], src:"https://www.dictuc.cl/novedades/noticia-general/dictuc-participa-en-la-1-conferencia-de-entrenamiento-en-investigacion-de-incendios", srcName:"Dictuc"},
    {city:"La Serena", when:"Noviembre de 2023", t:"Segundas conferencias", img:"2023-la-serena", alt:"Asistentes a las segundas conferencias en La Serena, 2023"},
    {city:"Punta Arenas", when:"Noviembre de 2024", t:"Terceras conferencias", img:"2024-punta-arenas", alt:"Mesa de las terceras conferencias en Punta Arenas, 2024"},
    {city:"Cuncumén", when:"Noviembre de 2025", t:"Cuartas conferencias", img:"2025-cuncumen", alt:"Sesión de trabajo de las cuartas conferencias en Cuncumén, 2025"},
    {city:"Villa Alemana", when:"2026", t:"Quintas conferencias", img:"2026-villa-alemana", alt:"Asistentes a las quintas conferencias en Villa Alemana, 2026"}
  ],
  extra: [
    {img:"2026-cena-gala", cap:"Cena de gala, quintas conferencias, Villa Alemana 2026."},
    {img:"2026-asamblea", cap:"Asamblea General, quintas conferencias, Villa Alemana 2026."}
  ],
  board: [
    {n:"Genoveva Marchant Morales", r:"Presidenta", lead:true, mail:"presidente@capitulo82chile.cl", img:"genoveva-marchant"},
    {n:"Humberto Ulloa Iturra", r:"Primer Vicepresidente", mail:"primervicepresidente@capitulo82chile.cl", img:"humberto-ulloa"},
    {n:"José Ordenes Mieres", r:"Segundo Vicepresidente", mail:"segundovicepresidente@capitulo82chile.cl", img:"jose-ordenes"},
    {n:"Cristian Rojas Pinto", r:"Presidente Pasado", mail:"presidentepasado@capitulo82chile.cl", img:"cristian-rojas"},
    {n:"Mauricio Pinochet Salgado", r:"Tesorero", mail:"tesoreria@capitulo82chile.cl", img:"mauricio-pinochet"},
    {n:"Patricio Eriza Acuña", r:"Secretario", mail:"secretaria@capitulo82chile.cl", img:"patricio-eriza"},
    {n:"Cristian Chereau Morales", r:"Director", img:"cristian-chereau"},
    {n:"Alfredo Tobon Salas", r:"Director", img:"alfredo-tobon"},
    {n:"Paulina Müller Ugarte", r:"Directora", img:"paulina-muller"},
    {n:"Juan Pasmiño Toledo", r:"Director", img:"juan-pasmino"},
    {n:"Jorge Miranda Nuñez", r:"Director", img:"jorge-miranda"},
  ],
  presidents: [
    {y:"2020", n:"Cristian Chereau Morales", note:"Desde la fundación, por tres meses"},
    {y:"2020–2021", n:"Sebastián Sierra Torreblanca"},
    {y:"2021–2022", n:"Leonardo Mello Melo"},
    {y:"2022–2023", n:"Cristian Chereau Morales"},
    {y:"2023–2024", n:"Carlos Molina Lisboa"},
    {y:"2024–2025", n:"Cristian Rojas Pinto"},
    {y:"2025–2026", n:"Sebastián Sierra Torreblanca", note:"Hasta junio de 2026"},
    {y:"2026–2027", n:"Genoveva Marchant Morales", note:"Desde septiembre de 2026", now:true}
  ],
  founding: [
    {n:"Cristian Chereau Morales", r:"Presidente"},
    {n:"Sebastián Sierra Torreblanca", r:"Primer Vicepresidente"},
    {n:"Leonardo Mello Melo", r:"Segundo Vicepresidente"},
    {n:"Carlos Molina Lisboa", r:"Secretario"},
    {n:"Christian Arellano Vega", r:"Tesorero"},
    {n:"Arturo Oelckers Sepúlveda", r:"Director"},
    {n:"Pablo Portilla Alarcón", r:"Director"},
    {n:"Cristian Rojas Pinto", r:"Director"},
    {n:"Ricardo Soto Salinas", r:"Director"},
    {n:"Pedro Sáez Martínez", r:"Director"},
    {n:"Genoveva Marchant Morales", r:"Comité de Ética"},
    {n:"Leonardo Tapia Ferreira", r:"Comité de Ética"}
  ]
};

/* ============ idiomas (ES predeterminado / EN) ============
   Textos fijos: atributo data-i en el HTML + diccionario I18N_STATIC.
   Contenido: CONTENT (español) + CONTENT_EN (solo los campos traducidos, mismo orden). */
const I18N_STATIC = {"skip": "Skip to content", "brand": "<small>IAAI</small> Chapter 82 Chile", "menu": "Menu", "n0": "About", "n1": "History", "n2": "Training", "n3": "Conferences", "n4": "Board", "n5": "Community", "vf": "Scene photograph", "plabel": "Scene record", "h1": "Where the fire ends, the investigation begins.", "c1p": "Fire origin and cause investigators in Chile, part of the International Association of Arson Investigators.", "hint": "Scroll to follow the scene", "vmb": "Verify member", "c2k": "After the fire", "c2h": "At dawn, the structure begins to speak.", "c2p": "When the smoke clears, the damage patterns remain. That is where an origin and cause investigation begins.", "c3k": "The investigation", "c3h": "Observe, document, preserve.", "c3p": "The investigator walks the scene with scientific method: securing the area, photographing, recording and preserving the evidence.", "c4k": "Knowledge", "c4h": "Every scene becomes learning.", "c4p": "What is documented feeds the training, conferences and archive of a professional community.", "r0": "The fire", "r1": "After the fire", "r2": "The investigation", "r3": "Knowledge", "skips": "Skip the sequence", "tnos": "Fire investigators in Chile, united by one method.", "nos1": "Chapter 82 Chile is the Chilean chapter of the International Association of Arson Investigators (IAAI), the international professional association of fire investigators.", "nos2": "Its purpose is to bring Chile's fire investigators together, support one another and provide training, both internally and through its Training Committee.", "nos3": "The IAAI was formed in 1949 and formally incorporated in Kentucky (United States) in 1951. Today it brings together more than 11,000 professionals and more than 75 chapters worldwide. Chile appears in its official directory as chapter number 82.", "nos4": "Sources: chapter institutional history (2026) · <a href=\"https://www.firearson.com/about/mission-history/\">IAAI, mission &amp; history</a> · <a href=\"https://www.firearson.com/about/chapters/\">chapter directory</a>", "mis": "Mission", "misq": "IAAI Chapter 82 Chile will actively support fire, arson and explosion investigation professionals through leadership in education, training, professional development, certification, networking, advocacy and the provision of resources.", "vis": "Vision", "visq": "To become a national and international reference in fire origin and cause investigation.", "kb0": "Year founded", "kd0": "On April 22, with 12 founding members.", "kb1": "National conferences", "kd1": "Concepción, La Serena, Punta Arenas, Cuncumén and Villa Alemana.", "kb2": "Chapter members", "kd2": "Five of them are life members.", "this": "Our history", "pres": "Chapter presidents", "fund": "Founding board", "fsub": "April 22, 2020 · 12 founding members", "tfor": "Training and certifications", "forl": "Training that connects an international community: IAAI credentials and the activities the chapter organizes in Chile.", "cert": "IAAI international certifications", "certn": "Credentials administered by IAAI International; Chapter 82 does not grant them. The IAAI also offers specialized endorsements for vehicle and marine fires. Current requirements at <a href=\"https://www.firearson.com/\">firearson.com</a>.", "act": "Chapter activities", "actn": "Activities organized by Chapter 82 Chile.", "tcon": "Conferences and activities", "conl": "Gatherings where the community shares cases, methods and advances in fire investigation.", "fotos": "Photographs: Chapter 82 Chile archive.", "tjun": "Board of Directors", "junl": "Investigators with experience across different cities in Chile.", "tcom": "Community and contact", "big": "Do you investigate fires? Join Chapter 82.", "jl": "Membership is open to those who fit one of these profiles:", "rq0": "Fire investigators, at any stage of the investigation.", "rq1": "Professionals or trades directly related to fire investigation.", "jn": "To join, write to <a href=\"mailto:presidente@capitulo82chile.cl\">presidente@capitulo82chile.cl</a> and we will guide you through the process.", "iaai": "IAAI International", "l0": "firearson.com<small>Official IAAI website</small>", "l1": "IAAI chapters<small>More than 75 worldwide</small>", "l2": "CFITrainer.Net<small>IAAI online training</small>", "intg": "Chapter members", "wml": "Webmail or email access<small>Institutional email @capitulo82chile.cl</small>", "ft1": "Chapter 82 Chile of the International Association of Arson Investigators.", "ft2": "© 2026 Chapter 82 Chile · IAAI", "ft3": "Website by <a href=\"https://www.linkedin.com/in/salbornozdiaz/\" target=\"_blank\" rel=\"noopener\">Sebastián Albornoz Díaz</a>"};
const CONTENT_EN = {"eras": [{"t": "Origins", "d": "The IAAI and the first Spanish-speaking chapter."}, {"t": "Formation", "d": "From a proposal to the founding of the Chilean chapter."}, {"t": "Recognition", "d": "The IAAI accepts and accredits Chapter 82."}, {"y": "2022–today", "t": "Growth", "d": "Annual conferences and a growing community."}], "timeline": [{"t": "The IAAI is founded", "d": "In late 1949, president George Parker filed the application for incorporation. The IAAI received its charter on December 4, 1951, in Louisville, Kentucky, as a non-profit organization."}, {"yr": "May 2015", "t": "Hispanic-American Chapter 79", "d": "Following a 2014 application by Latin American investigators, Chapter 79 was founded in Chicago with 41 members from ten countries. IAAI president Peter Mansi encouraged each country to form its own chapter, and the idea of a Chilean chapter was born. Genoveva Marchant, Juan Segura and Cristian Chereau represented Chile.", "cap": "Peter Mansi, IAAI president, in Chicago, 2015."}, {"t": "The proposal", "d": "Genoveva Marchant Morales, head of the Fire Investigation Department of the Quintero Fire Department, proposed forming a Chilean chapter. Chile then had nine members in Chapter 79, so the group decided to recruit more investigators first."}, {"yr": "September 2018", "t": "Outreach", "d": "The search begins for investigators interested in creating the chapter."}, {"yr": "July 2019", "t": "Provisional board and bylaws", "d": "With 28 Chileans already in Chapter 79, a provisional board is elected: Cristian Chereau, president; Leonardo Mello, vice president; and Sebastián Sierra, secretary. The bylaws are drafted, reviewed by a committee and approved by the general assembly."}, {"yr": "April 22, 2020", "t": "The chapter is founded", "d": "In March the group decides to formally found the chapter. On April 22, its 12 members elect the founding board, chaired by Cristian Chereau."}, {"yr": "October 2021", "t": "Chapter 82", "d": "After an application process that began in 2020, the IAAI accepts the Chilean chapter and assigns it number 82."}, {"yr": "December 5, 2021", "t": "General Assembly", "d": "A hybrid assembly held at the Municipality of Vitacura, with limited attendance due to the pandemic.", "cap": "General Assembly, Vitacura, 2021."}, {"t": "Accreditation in Jacksonville", "d": "The IAAI officially accredits the chapter during its conference in Jacksonville, United States. Attending: Leonardo Mello, president; Cristian Chereau, Carlos Molina, Sebastián Sierra and Ricardo Soto.", "cap": "Chapter 82 accreditation ceremony."}, {"t": "National conferences", "d": "Every year, the chapter brings together investigators from across the country in a different region."}, {"yr": "September 2026", "t": "New presidency", "d": "Genoveva Marchant Morales takes office as chapter president for the 2026–2027 term."}, {"yr": "Today", "t": "68 members", "d": "Just over six years after its founding, the chapter has 68 members, five of them life members."}], "certs": [{"d": "The IAAI's certified fire investigator credential. It requires an extensive, documented training process and passing an exam."}, {"d": "Fire investigation technician credential, with its own training requirements and exam."}, {"d": "Evidence collection technician: combines experience, training and a practical evaluation."}, {"d": "Certified instructor in fire investigation: requires field experience, training, teaching experience and an exam."}, {"name": "CFITrainer.Net® · online training", "d": "Online training platform associated with the IAAI. It complements investigators' training; it is not a certification."}], "chapter": [{"t": "National conferences", "d": "An annual gathering in a different region of the country, with national and international speakers."}, {"t": "Training", "d": "Internal training and courses organized by the chapter's Training Committee."}, {"t": "Professional network", "d": "Bringing Chile's fire investigators together to support one another."}, {"t": "Access to the IAAI", "d": "Those who join the international organization gain access to CFITrainer online training and can become IAAI certified."}], "events": [{"when": "November 2022 · First conferences", "t": "1st Fire Investigation Training Conference", "d": "Organized by Chapter 82 Chile and sponsored by the Concepción, Talcahuano and Hualpén Fire Departments, the Schools of Medicine and Chemical Sciences of the University of Concepción, and the Electromechanical Department of INACAP Concepción.", "topics": ["Criminal analysis", "Toxicity of combustion products", "Sample collection and accelerant analysis", "Standardization and accreditation of investigators"], "alt": "Attendees at the chapter's first conferences in Concepción, 2022"}, {"when": "November 2023", "t": "Second conferences", "alt": "Attendees at the second conferences in La Serena, 2023"}, {"when": "November 2024", "t": "Third conferences", "alt": "Panel at the third conferences in Punta Arenas, 2024"}, {"when": "November 2025", "t": "Fourth conferences", "alt": "Working session at the fourth conferences in Cuncumén, 2025"}, {"when": "2026", "t": "Fifth conferences", "alt": "Attendees at the fifth conferences in Villa Alemana, 2026"}], "extra": [{"cap": "Gala dinner, fifth conferences, Villa Alemana 2026."}, {"cap": "General Assembly, fifth conferences, Villa Alemana 2026."}], "board": [{"r": "President"}, {"r": "First Vice President"}, {"r": "Second Vice President"}, {"r": "Past President"}, {"r": "Treasurer"}, {"r": "Director"}, {"r": "Director"}, {"r": "Director"}, {"r": "Director"}, {"r": "Director"}, {"n": "Secretary", "r": "Position currently vacant"}], "presidents": [{"note": "From the founding, for three months"}, {}, {}, {}, {}, {}, {"note": "Until June 2026"}, {"note": "Since September 2026"}]};
const UI = {
  es:{srcTl:"Fuente: historia institucional del capítulo (2026).",see:"Ver en el sitio de la IAAI",src:"Fuente:",photo:"Fotografía: archivo del capítulo",portrait:"Retrato de",presTerm:"Preside el Capítulo 82 Chile desde septiembre de 2026.",g1:"Mesa directiva",g2:"Directores",g3:"Comité de Ética",roles:{},
      title:"IAAI Capítulo 82 Chile",desc:"Capítulo 82 Chile de la International Association of Arson Investigators (IAAI): investigadores de origen y causa de incendios. Formación, certificación, conferencias y comunidad profesional.",
      aria:{hero:"Inicio: del incendio a la investigación",rail:"Escenas",eras:"Etapas de la historia",foot:"Pie de página",home:"IAAI Capítulo 82 Chile, ir al inicio"}},
  en:{srcTl:"Source: chapter institutional history (2026).",see:"View on the IAAI website",src:"Source:",photo:"Photo: chapter archive",portrait:"Portrait of",presTerm:"Chair of Chapter 82 Chile since September 2026.",g1:"Executive board",g2:"Directors",g3:"Ethics Committee",
      roles:{"Presidente":"President","Primer Vicepresidente":"First Vice President","Segundo Vicepresidente":"Second Vice President","Secretario":"Secretary","Tesorero":"Treasurer","Director":"Director","Comité de Ética":"Ethics Committee"},
      title:"IAAI Chapter 82 Chile",desc:"Chapter 82 Chile of the International Association of Arson Investigators (IAAI): fire origin and cause investigators. Training, certification, conferences and professional community.",
      aria:{hero:"Home: from the fire to the investigation",rail:"Scenes",eras:"History stages",foot:"Footer",home:"IAAI Chapter 82 Chile, go to top"}}
};
let LANG = "es", booted = false;
try { if(localStorage.getItem("iaai82-lang") === "en") LANG = "en"; } catch(e) {}
const mergeArr = (a, b) => a.map((x,i) => Object.assign({}, x, (b && b[i]) || {}));
function D(){
  if(LANG !== "en") return CONTENT;
  const o = Object.assign({}, CONTENT);
  for(const k in CONTENT_EN) o[k] = mergeArr(CONTENT[k], CONTENT_EN[k]);
  return o;
}
const U = k => UI[LANG][k];

/* ============ utilidades ============ */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const seg = (p,a,b) => clamp((p-a)/(b-a), 0, 1);
const ease = t => t*t*(3-2*t);
const lerp = (a,b,t) => a + (b-a)*t;
const initials = n => n.split(" ").filter(w => w.length > 2).slice(0,2).map(w => w[0]).join("");
const NS = "http://www.w3.org/2000/svg";
const html = document.documentElement;

/* ============ componentes de contenido ============ */
function renderTimeline(){
  const C = D();
  const item = i => {
    const body = `<span class="iy">${esc(i.yr)}</span><h4>${esc(i.t)}</h4><p>${esc(i.d)}</p>
      ${i.confs?`<ul class="tags">${i.confs.map(c=>`<li><a href="#actividades"><b>${esc(c[0])}</b>${esc(c[1])}</a></li>`).join("")}</ul>`:""}
      ${i.pend?`<p><span class="pend">${esc(i.pend)}</span></p>`:""}`;
    return `<li class="st${i.key?" key":""}">${i.img?`<div class="sx"><div>${body}</div><figure><img src="img/${esc(i.img)}.webp" alt="${esc(i.cap)}" loading="lazy" decoding="async"><figcaption>${esc(i.cap)}</figcaption></figure></div>`:body}</li>`;
  };
  $("#tl").innerHTML = C.eras.map(e => `<section class="era" id="era-${esc(e.id)}" aria-labelledby="eh-${esc(e.id)}">
    <div class="eh"><span class="er">${esc(e.y)}</span><h3 id="eh-${esc(e.id)}">${esc(e.t)}</h3><p>${esc(e.d)}</p></div>
    <ol class="steps">${C.timeline.filter(i=>i.era===e.id).map(item).join("")}</ol></section>`).join("")
    + `<p class="src mt28">${U("srcTl")}</p>`;
  $("#eras").innerHTML = C.eras.map(e => `<a href="#era-${esc(e.id)}"><span>${esc(e.y)}</span>${esc(e.t)}</a>`).join("");
}
/* lectura de medidas (sin escrituras); force=false omite el cálculo si la línea de tiempo está lejos del viewport */
function readTl(force){
  const tlEl = $("#tl"); if(!tlEl) return null;
  const vh = innerHeight;
  if(!force && !isStatic){ const r = tlEl.getBoundingClientRect(); if(r.bottom < -vh || r.top > vh*2) return null; }
  const mark = vh*.62, ols = [];
  tlEl.querySelectorAll(".steps").forEach(ol => {
    const r = ol.getBoundingClientRect();
    ols.push([ol, isStatic ? 1 : clamp((mark - r.top)/Math.max(1, r.height), 0, 1), [...ol.querySelectorAll(".st")].map(st => [st, isStatic || st.getBoundingClientRect().top + 12 < mark])]);
  });
  let cur = null;
  tlEl.querySelectorAll(".era").forEach(e => { if(e.getBoundingClientRect().top < vh*.45) cur = e.id; });
  return {ols, cur};
}
function writeTl(o){
  o.ols.forEach(([ol, p, sts]) => { ol.style.setProperty("--p", p); sts.forEach(([st, on]) => st.classList.toggle("on", on)); });
  document.querySelectorAll("#eras a").forEach(a => {
    const on = a.getAttribute("href") === "#"+o.cur;
    if(a.dataset.on === (on ? "1" : "0")) return;
    a.setAttribute("aria-current", on);
    if(on){ a.parentNode.scrollTo({left: a.offsetLeft - 20, behavior:"smooth"}); }
    a.dataset.on = on ? "1" : "0";
  });
}
function tlProgress(){ const o = readTl(true); if(o) writeTl(o); }

function renderCerts(){
  const C = D(), acc = $("#acc");
  acc.innerHTML = C.certs.map((c,k) => `<div>
    <button aria-expanded="${k===0}" aria-controls="pn${k}" id="cb${k}"><span class="code">${esc(c.code)}</span><span class="nm">${esc(c.name)}</span><span class="pl" aria-hidden="true"></span></button>
    <div class="pn${k===0?" open":""}" id="pn${k}" role="region" aria-labelledby="cb${k}"><div><p>${esc(c.d)}</p><a href="${esc(c.url)}">${U("see")}</a></div></div></div>`).join("");
  $("#chapList").innerHTML = C.chapter.map(c => `<li><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></li>`).join("");
}

function renderEvents(){
  const C = D(), [f, ...rest] = C.events;
  $("#arch").innerHTML = `<article class="ev feat" data-rv>
    <figure class="eph"><img src="img/${esc(f.img)}.webp" alt="${esc(f.alt)}" loading="lazy" decoding="async"></figure>
    <p class="when">${esc(f.when)}</p>
    <h3>${esc(f.city)}</h3>
    <p>${esc(f.t)}</p><p>${esc(f.d)}</p>
    <ul>${f.topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
    <p class="src">${U("src")} <a href="${esc(f.src)}">${esc(f.srcName)}</a> · ${U("photo")}</p></article>
    <div class="sedes2" data-rv>
    ${rest.map(e=>`<article class="sd"><figure class="eph"><img src="img/${esc(e.img)}.webp" alt="${esc(e.alt)}" loading="lazy" decoding="async"></figure>
      <p class="when">${esc(e.when)}</p><h3>${esc(e.city)}</h3><p>${esc(e.t)}</p></article>`).join("")}
    </div>`;
  $("#va").innerHTML = C.extra.map(e=>`<figure><img src="img/${esc(e.img)}.webp" alt="${esc(e.cap)}" loading="lazy" decoding="async"><figcaption>${esc(e.cap)}</figcaption></figure>`).join("");
}

function renderBoard(){
  const C = D(), lead = C.board.find(b => b.lead);
  const por = (b, cls) => b.img ? `<div class="por ${cls||""}"><img src="img/${esc(b.img)}.webp" alt="${U("portrait")} ${esc(b.n)}" loading="lazy" decoding="async"></div>` : `<div class="por" aria-hidden="true"><b>—</b></div>`;
  $("#pres").innerHTML = `${por(lead)}
    <div><span class="role">${esc(lead.r)} · 2026–2027</span><h3>${esc(lead.n)}</h3><p>${U("presTerm")}</p>${lead.mail?`<a class="bm" href="mailto:${esc(lead.mail)}">${esc(lead.mail)}</a>`:""}</div>`;
  $("#team").innerHTML = C.board.filter(b => !b.lead).map(b => `<li class="${b.vac?"vac":""}" data-rv>
    ${por(b)}<div><strong>${esc(b.n)}</strong><span>${esc(b.r)}</span>${b.mail?`<a class="bm" href="mailto:${esc(b.mail)}">${esc(b.mail)}</a>`:""}</div></li>`).join("");
  $("#presList").innerHTML = C.presidents.map(p => `<li${p.now?' class="now"':""}><span>${esc(p.y)}</span><div>${esc(p.n)}${p.note?`<small>${esc(p.note)}</small>`:""}</div></li>`).join("");
  const F = CONTENT.founding, mesa = F.filter(p => p.r!=="Director" && p.r!=="Comité de Ética");
  const grp = (t, html) => `<div class="fg"><h4>${t}</h4>${html}</div>`;
  $("#fundList").innerHTML = grp(U("g1"), `<ul class="pl">${mesa.map(p=>`<li><div>${esc(p.n)}</div><span>${esc(U("roles")[p.r]||p.r)}</span></li>`).join("")}</ul>`)
    + grp(U("g2"), `<ul class="names">${F.filter(p=>p.r==="Director").map(p=>`<li>${esc(p.n)}</li>`).join("")}</ul>`)
    + grp(U("g3"), `<ul class="names">${F.filter(p=>p.r==="Comité de Ética").map(p=>`<li>${esc(p.n)}</li>`).join("")}</ul>`);
}

$("#acc").addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b) return;
  const open = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", open);
  document.getElementById(b.getAttribute("aria-controls")).classList.toggle("open", open);
});
function setLang(l, save){
  LANG = l === "en" ? "en" : "es";
  if(save){ try { localStorage.setItem("iaai82-lang", LANG); } catch(e) {} }
  html.lang = LANG === "en" ? "en" : "es-CL";
  document.querySelectorAll("[data-i]").forEach(el => {
    if(el.dataset.es === undefined) el.dataset.es = el.innerHTML;
    const en = I18N_STATIC[el.dataset.i];
    const v = LANG === "en" && en ? en : el.dataset.es;
    if(el.innerHTML !== v) el.innerHTML = v; /* sin reescrituras redundantes (evita repintar el h1 al arrancar) */
  });
  const A = U("aria");
  const sa = (sel, v) => { const el = document.querySelector(sel); if(el) el.setAttribute("aria-label", v); };
  sa("#inicio", A.hero); sa("#rail", A.rail); sa("#eras", A.eras); sa("footer nav", A.foot);
  document.querySelectorAll(".mark").forEach(m => m.setAttribute("aria-label", A.home));
  document.title = U("title");
  const md = document.querySelector('meta[name="description"]'); if(md) md.setAttribute("content", U("desc"));
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === LANG));
  document.dispatchEvent(new CustomEvent("site:languagechange", {detail:{language: LANG}}));
  renderTimeline(); renderCerts(); renderEvents(); renderBoard();
  if(booted) tlProgress();
}
setLang(LANG, false);
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { if(b.dataset.l !== LANG) setLang(b.dataset.l, true); }));

/* ============ escena: render cinematográfico (WebGL) ============
   El motor (sceneEngine) vive en js/scene.worker.js: se usa como Web Worker con OffscreenCanvas
   y, si no hay soporte, el mismo archivo se carga como script en el hilo principal. */
const hero = $("#inicio"), frame = $("#frame"), caps = [...document.querySelectorAll(".cap")], railB = [...document.querySelectorAll("#rail button")];
const FSRC = $("#fsrc").textContent;
let glc = $("#gl"), GLOK = true, SC = null, scRetried = false;
let portrait = false;
const scLast = {};
function scSend(m){ scLast[m.t] = m; if(SC) SC(m); }
/* ?v=: subir junto con los de index.html en cada cambio de JS/CSS, para invalidar la caché */
const WORKER_URL = "js/scene.worker.js?v=20261201";
function scStart(useWorker){
  const onMsg = m => { if(m.t === "fail" || m.t === "lost") scFail(m.t); };
  if(useWorker){
    try {
      const off = glc.transferControlToOffscreen();
      const w = new Worker(WORKER_URL);
      w.onmessage = e => onMsg(e.data);
      w.onerror = e => { if(e.preventDefault) e.preventDefault(); scFail("fail"); };
      w.postMessage({t:"init", canvas:off, fsrc:FSRC}, [off]);
      SC = m => w.postMessage(m); SC.w = w;
      for(const k in scLast) SC(scLast[k]);
      return;
    } catch(e){ SC = null; }
  }
  /* respaldo en el hilo principal: el mismo archivo del worker, cargado como script clásico */
  const run = () => {
    if(!GLOK) return;
    const E2 = sceneEngine(glc, FSRC, onMsg);
    if(E2 && GLOK){ SC = m => E2.msg(m); for(const k in scLast) SC(scLast[k]); }
  };
  if(typeof sceneEngine === "function") return run();
  const sc = document.createElement("script");
  sc.src = WORKER_URL; sc.onload = run; sc.onerror = () => scFail("lost");
  document.head.appendChild(sc);
}
function scFail(kind){
  const w = SC && SC.w; SC = null;
  if(w) w.terminate();
  /* p. ej. navegadores con OffscreenCanvas pero sin WebGL en workers: reintentar en el hilo principal con un canvas nuevo */
  if(w && kind === "fail" && !scRetried){ scRetried = true; const c = glc.cloneNode(false); glc.replaceWith(c); glc = c; scStart(false); return; }
  if(!GLOK) return;
  GLOK = false; glc.style.display = "none"; $("#scene").style.display = ""; buildSVG(); apply(P);
}
$("#scene").style.display = "none";

/* ============ escena SVG de respaldo (sin WebGL) ============ */
let seed = 82;
const rnd = () => (seed = seed*16807 % 2147483647) / 2147483647;
const add = (parent, tag, attrs) => { const el = document.createElementNS(NS, tag); for(const k in attrs) el.setAttribute(k, attrs[k]); parent.appendChild(el); return el; };
const mk = [];
function buildSVG(){
  if(mk.length) return;
  const stars = $("#stars");
  for(let i=0;i<90;i++) add(stars,"circle",{cx:(rnd()*1600).toFixed(0), cy:(rnd()*430).toFixed(0), r:(rnd()*1.6+.4).toFixed(1), opacity:(rnd()*.6+.3).toFixed(2)});
  const trees = $("#trees");
  [[120,770,1.3],[260,768,.9],[380,772,1.1],[1140,770,1.2],[1360,768,1.5],[1500,770,1],[1580,772,1.2],[20,772,1]].forEach(([x,y,s]) => add(trees,"use",{href:"#tree", transform:`translate(${x},${y}) scale(${s})`}));
  const fence = $("#fence");
  for(let x=1040;x<1600;x+=22) add(fence,"rect",{x, y:742, width:10, height:30});
  const flames = $("#flames");
  [[812,505,1.7],[842,498,2.1],[874,508,1.5],[790,492,1.2],[720,452,.9],[612,606,.85],[787,606,.95],[895,610,.8],[980,602,.7],[700,506,.6]].forEach(([x,y,s],k) => {
    const g = add(flames,"g",{transform:`translate(${x},${y}) scale(${s})`});
    const u = add(g,"use",{href:"#flame", class:"fl"}); u.style.animationDelay = (-k*.37)+"s";
  });
  const markers = $("#markers");
  [[700,800],[812,806],[955,798]].forEach(([x,y]) => { const g = add(markers,"g",{transform:`translate(${x},${y}) scale(0)`}); add(g,"polygon",{points:"-13,0 0,-28 13,0", fill:"#ff5a1f"}); mk.push({g,x,y}); });
}
const E = id => document.getElementById(id);
const L = {skyD:E("skyD"), sun:E("sun"), veil:E("veil"), stars:E("stars"), glow:E("glow"), wash:E("wash"), winGlow:E("winGlow"), flames:E("flames"), charred:E("charred"), truck:E("truck"), beam:E("beam"), inv:E("inv"), tapeRect:E("tapeRect"), vf:E("vf"), flash:E("flash"), paperbg:E("paperbg"), bar:E("bar"), plabel:E("plabel")};
function applySVG(p){
  const fire = 1 - seg(p,.15,.3), dawn = ease(seg(p,.17,.37));
  L.skyD.setAttribute("opacity", dawn); L.sun.setAttribute("opacity", dawn*.9);
  L.veil.setAttribute("opacity", .62*(1-dawn)); L.stars.setAttribute("opacity", 1-seg(p,.15,.3));
  L.glow.setAttribute("opacity", fire); L.wash.setAttribute("opacity", .18*fire);
  L.winGlow.setAttribute("opacity", fire*.9); L.flames.setAttribute("opacity", fire);
  L.charred.setAttribute("opacity", .35+.65*dawn);
  L.truck.setAttribute("transform", `translate(${lerp(-460, portrait?500:250, ease(seg(p,.4,.54)))},0)`);
  L.beam.setAttribute("opacity", 1-seg(p,.55,.62));
  L.inv.setAttribute("opacity", seg(p,.52,.55));
  L.inv.setAttribute("transform", `translate(${lerp(portrait?778:528, portrait?900:640, ease(seg(p,.52,.64)))},812)`);
  L.tapeRect.setAttribute("width", 560*ease(seg(p,.58,.67)));
  mk.forEach((m,k) => m.g.setAttribute("transform", `translate(${m.x},${m.y}) scale(${ease(seg(p,.63+k*.03,.66+k*.03))})`));
}

/* ============ capas de texto y transiciones ============ */
const railEl = $("#rail"), skipEl = $(".skipstory");
let railCur = -1;
const WIN = [[-1,0,.12,.18],[.22,.27,.36,.41],[.44,.49,.64,.69],[.74,.79,.89,.94]];
function apply(p){
  if(!GLOK) applySVG(p);
  const v = seg(p,.74,.8)*(1-seg(p,.9,.93));
  L.vf.style.opacity = v; L.vf.style.transform = `scale(${1.06-.06*seg(p,.74,.8)})`;
  L.flash.style.opacity = Math.max(0, 1-Math.abs(p-.875)/.03)*.9;
  const e = ease(seg(p,.89,1));
  frame.style.transform = `scale(${1-.38*e})`;
  frame.style.boxShadow = e>0 ? `0 0 0 ${14*e}px #f2ede4` : "none";
  L.paperbg.style.opacity = e; L.plabel.style.opacity = seg(p,.95,1);
  let best = 0, bv = -1;
  caps.forEach((c,k) => {
    const [a,b,cc,d] = WIN[k], o = seg(p,a,b)*(1-seg(p,cc,d));
    c.style.opacity = o; c.style.transform = `translateY(${(1-o)*22}px)`; c.style.visibility = o<.01?"hidden":"visible";
    if(o>bv){bv=o;best=k}
  });
  if(best !== railCur){ railCur = best; railB.forEach((b,k) => b.setAttribute("aria-current", k===best ? "step" : "false")); }
  const chrome = 1-seg(p,.86,.9); railEl.style.opacity = chrome; skipEl.style.opacity = chrome;
  L.bar.style.transform = `scaleX(${p})`;
}

let P = 0, inView = true, isStatic = false, animating = false, lastT = 0, heroTop = 0, heroTotal = 1;
const STATIC_P = .69;
/* medidas del hero en caché: leerlas en cada cuadro tras escribir estilos forzaba un reflow */
function measureHero(){ heroTop = hero.offsetTop; heroTotal = hero.offsetHeight - innerHeight; }
function progress(){ return heroTotal > 0 ? clamp((scrollY - heroTop)/heroTotal, 0, 1) : 0; }
function sendSize(){ scSend({t:"size", w: frame.clientWidth || innerWidth, h: frame.clientHeight || innerHeight, dpr: devicePixelRatio || 1, mobile: innerWidth < 700, portrait}); }
function sendVis(){ scSend({t:"vis", v: inView && !document.hidden}); }
const heroObs = new IntersectionObserver(es => { inView = es[0].isIntersecting; html.classList.toggle("paused", !inView); sendVis(); }, {threshold:0});
heroObs.observe(hero);
document.addEventListener("visibilitychange", sendVis);

/* Un único bucle de rAF para el DOM, activo solo mientras hay scroll o el progreso P converge.
   Primero se leen todas las medidas y luego se escribe, para no forzar layouts síncronos. */
let ticking = false, lastY = -1;
function schedule(){ if(!ticking){ ticking = true; requestAnimationFrame(tick); } }
function tick(now){
  ticking = false;
  const y = scrollY, moved = y !== lastY; lastY = y;
  const nv = moved ? readNav() : undefined, tl = moved ? readTl(false) : null;
  let anim = false;
  if(!isStatic){
    const target = progress();
    if(Math.abs(target-P) > 1e-5){
      const dt = animating ? Math.min(.05, (now-lastT)/1000) : 1/60;
      P += (target-P)*(1-Math.exp(-dt*6.5)); if(Math.abs(target-P) < 1e-4) P = target;
      apply(P); scSend({t:"p", p:P}); anim = true;
    }
  }
  animating = anim; lastT = now;
  navSolid(); if(nv !== undefined) writeNav(nv); if(tl) writeTl(tl);
  if(anim) schedule();
}

function setStatic(on){
  isStatic = on; html.classList.toggle("static", on);
  measureHero(); sendSize(); scSend({t:"static", on});
  if(on){
    P = STATIC_P; apply(P);
    frame.style.transform = "none"; frame.style.boxShadow = "none"; L.paperbg.style.opacity = 0; L.vf.style.opacity = 0; L.flash.style.opacity = 0;
    caps.forEach(c => { c.style.opacity=""; c.style.transform=""; c.style.visibility=""; });
    document.querySelectorAll(".rv").forEach(el => el.classList.add("in"));
  } else {
    P = progress(); apply(P); scSend({t:"p", p:P});
  }
}

/* ============ navegación ============ */
const nav = $("#nav"), links = [...document.querySelectorAll("#links a")], secs = links.map(a => document.querySelector(a.getAttribute("href")));
let navCur = null;
function navSolid(){ nav.classList.toggle("solid", (!isStatic && P > .86) || scrollY > heroTop + heroTotal - innerHeight*.05 || isStatic && scrollY > 40); }
function readNav(){ let cur = null; const lim = innerHeight*.4; secs.forEach((s,i) => { if(s && s.getBoundingClientRect().top < lim) cur = links[i]; }); return cur; }
function writeNav(cur){ if(cur === navCur) return; navCur = cur; links.forEach(a => a.setAttribute("aria-current", a===cur)); }
function navState(){ navSolid(); writeNav(readNav()); }
addEventListener("scroll", schedule, {passive:true});
$("#menuBtn").addEventListener("click", e => { const o = e.currentTarget.getAttribute("aria-expanded") !== "true"; e.currentTarget.setAttribute("aria-expanded", o); $("#links").classList.toggle("open", o); });
links.forEach(a => a.addEventListener("click", () => { $("#links").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded","false"); }));
railB.forEach(b => b.addEventListener("click", () => { measureHero(); scrollTo({top: heroTop + heroTotal*(+b.dataset.p), behavior:"smooth"}); }));

/* ============ aparición progresiva ============ */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const revObs = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){ en.target.classList.add("in"); revObs.unobserve(en.target); } }), {rootMargin:"0px 0px -8% 0px"});

/* ============ pantalla de carga ============ */
{
  const ld = document.getElementById("loader");
  if(ld){
    const hide = () => setTimeout(() => { ld.classList.add("done"); setTimeout(() => ld.remove(), 900); }, Math.max(0, 1100 - performance.now()));
    if(document.readyState === "complete") hide(); else addEventListener("load", hide, {once:true});
  }
}

/* ============ cifras animadas ============ */
const cifras = $(".cifras");
function countUp(){
  cifras.querySelectorAll("strong[data-to]").forEach((el,k) => {
    const to = +el.dataset.to, from = +el.dataset.from, t0 = performance.now() + k*150, dur = 1400;
    el.textContent = from;
    const step = now => { const u = clamp((now - t0)/dur, 0, 1), e = 1 - (1-u)**4; el.textContent = Math.round(from + (to-from)*e); if(u < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ============ arranque ============ */
function measure(){
  portrait = innerWidth/innerHeight < .85; measureHero(); sendSize();
  apply(isStatic ? STATIC_P : P); schedule();
}
addEventListener("resize", measure);
if(typeof ResizeObserver === "function") new ResizeObserver(() => { measureHero(); sendSize(); schedule(); }).observe(hero);
measure();
const lowPower = (navigator.connection && navigator.connection.saveData) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
setStatic(reduce || !!lowPower);
sendVis();
scStart(typeof glc.transferControlToOffscreen === "function" && typeof Worker === "function" && typeof OffscreenCanvas === "function");
if(!isStatic && !reduce){
  document.querySelectorAll("[data-rv]").forEach(el => { if(el.getBoundingClientRect().top > innerHeight){ el.classList.add("rv"); revObs.observe(el); } });
}
if(cifras && !isStatic && !reduce){
  cifras.classList.add("anim");
  const cifObs = new IntersectionObserver(es => { if(es[0].isIntersecting){ cifras.classList.add("go"); countUp(); cifObs.disconnect(); } }, {threshold:.35});
  cifObs.observe(cifras);
}
booted = true;
navState(); tlProgress();
}
