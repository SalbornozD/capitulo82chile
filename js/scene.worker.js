/* ============ escena: render cinematográfico (WebGL) ============
   La escena se pinta cuadro a cuadro en un fragment shader (scene.frag, incrustado en #fsrc).
   Rendimiento:
   - El motor (sceneEngine) corre en un Web Worker con OffscreenCanvas cuando el navegador lo permite:
     la compilación del shader y el costo de cada cuadro quedan fuera del hilo principal, que solo
     envía el progreso P, el tamaño y la visibilidad. Sin soporte, el mismo motor corre en el hilo principal.
   - La compilación usa KHR_parallel_shader_compile cuando existe (no bloquea).
   - La resolución se adapta al costo real por cuadro (revisión cada 10 cuadros, con techo para no oscilar).
   - Con WebGL por software (SwiftShader, llvmpipe: equipos sin GPU) se parte en resolución baja y se
     limita a ~30 cps, porque ahí cada píxel lo calcula la CPU.
   - Se detiene fuera del viewport, con la pestaña oculta y en modo estático.
   Este archivo sirve a la vez como Web Worker (js/scene.worker.js) y como script clásico para el
   respaldo en el hilo principal; sceneEngine debe ser autocontenido (no usa nada del documento).
   Para sustituirla por material real: dibujar en #gl una secuencia de imágenes o un <video>
   mapeando el progreso P (0–1) a un frame o a currentTime. */
function sceneEngine(canvas, fsrc, post){
  const clamp = (v,a,b) => Math.min(b, Math.max(a, v)), seg = (p,a,b) => clamp((p-a)/(b-a), 0, 1);
  const ease = t => t*t*(3-2*t), lerp = (a,b,t) => a + (b-a)*t, ss = (a,b,x) => ease(seg(x,a,b));
  const raf = typeof requestAnimationFrame === "function" ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16);
  let gl = null;
  try { gl = canvas.getContext("webgl", {antialias:false, alpha:false, depth:false, powerPreference:"high-performance"}); } catch(e) {}
  if(!gl){ post({t:"fail"}); return null; }
  let soft = false;
  try { const di = gl.getExtension("WEBGL_debug_renderer_info"); soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(di ? di.UNMASKED_RENDERER_WEBGL : gl.RENDERER))); } catch(e) {}
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const vs = sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"), fs = sh(gl.FRAGMENT_SHADER, fsrc);
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  const par = gl.getExtension("KHR_parallel_shader_compile");
  const U = {}, STATIC_P = .69;
  let ready = false, dead = false;
  let W = 2, H = 2, dpr = 1, mobile = false, portrait = false, P = 0, vis = true, stat = false;
  /* resolución adaptativa: gQ escala el presupuesto de píxeles; ceil evita volver a un nivel que ya fue lento */
  const QMIN = soft ? .3 : .42, GAP = soft ? 31 : 0, SLOW = soft ? 40 : 1000/48, FAST = soft ? 36 : 19;
  let gQ = soft ? .45 : 1, ceil = 1, gW = 2, gH = 2, running = false, fresh = true, lastDraw = 0, acc = 0, n = 0, good = 0;
  function size(){
    const maxPix = (mobile ? 3.6e5 : 9.5e5) * gQ * gQ;
    const s = Math.min(dpr, Math.sqrt(maxPix / (W*H)));
    gW = Math.max(2, Math.round(W*s)); gH = Math.max(2, Math.round(H*s));
    if(canvas.width !== gW || canvas.height !== gH){ canvas.width = gW; canvas.height = gH; }
    gl.viewport(0, 0, gW, gH);
  }
  /* cámara virtual: [p, foco x, posición en pantalla x, ancho visible, suelo desde abajo] */
  const CAML = [[0,.02,.66,2.5,.2],[.17,.04,.65,2.25,.2],[.38,-.04,.62,2.3,.22],[.53,-.52,.56,2.2,.22],[.67,-.5,.6,1.7,.2],[.85,-.45,.58,1.42,.19],[1,-.45,.58,1.38,.19]];
  const CAMP = [[0,0,.5,1.45,.2],[.17,.02,.5,1.35,.2],[.38,0,.5,1.4,.2],[.53,-.78,.5,1.25,.22],[.67,-.6,.5,1.0,.22],[.85,-.5,.5,.85,.22],[1,-.5,.5,.82,.22]];
  function cam(p, t){
    const K = portrait ? CAMP : CAML; let i = 0;
    while(i < K.length-2 && p > K[i+1][0]) i++;
    const a = K[i], b = K[i+1], u = ease(seg(p, a[0], b[0]));
    const fx = lerp(a[1],b[1],u), sx = lerp(a[2],b[2],u), ww = lerp(a[3],b[3],u), gy = lerp(a[4],b[4],u);
    const vh = ww / (gW/gH);
    const hx = .0016*ww*(Math.sin(t*.63) + .6*Math.sin(t*1.37+2.1)), hy = .0012*ww*(Math.sin(t*.81+.7) + .5*Math.sin(t*1.9));
    return [fx + (.5-sx)*ww + hx, vh*(.5-gy) + hy, vh];
  }
  const TR0 = -3.4, TR1 = -1.2, TRS = .0795, IV0 = -.82, IV1 = -.5;
  let flashT = -9, prevP = 0;
  function draw(p, t){
    const f = 1 - ss(.13,.32,p), d = ss(.16,.4,p);
    const ta = seg(p,.40,.55), te = 1 - (1-ta)**3, tx = lerp(TR0, TR1, te);
    const bounce = ta < 1 ? ss(.8,1,ta) : Math.exp(-(p-.55)*40) * Math.cos((p-.55)*90);
    const wheelA = -((tx-TR0)/TRS)/.385;
    const wa = seg(p,.555,.67), ix = lerp(IV0, IV1, ease(wa));
    const amt = Math.min(1, wa*6, (1-wa)*6);
    for(const th of [.725,.795]) if((prevP-th)*(p-th) < 0) flashT = t;
    prevP = p;
    const c = cam(p, t);
    gl.uniform2f(U.uR, gW, gH); gl.uniform1f(U.uT, t % 1000);
    gl.uniform3f(U.uCam, c[0], c[1], c[2]);
    gl.uniform1f(U.uFire, f); gl.uniform1f(U.uDawn, d);
    gl.uniform1f(U.uSmoke, f + (1-f)*.5*(1-ss(.36,.62,p)));
    gl.uniform1f(U.uBeam, ta > 0 ? 1 - ss(.56,.61,p) : 0);
    gl.uniform3f(U.uTruck, tx, bounce, wheelA);
    gl.uniform3f(U.uInv, ix, seg(p,.548,.566), amt);
    gl.uniform1f(U.uWalk, ((ix-IV0)/.0755)*3.4);
    gl.uniform1f(U.uRaise, ss(.675,.715,p));
    gl.uniform1f(U.uFlash, Math.exp(-(t-flashT)*14));
    gl.uniform1f(U.uTape, ss(.58,.68,p));
    gl.uniform3f(U.uMk, ss(.63,.66,p), ss(.66,.69,p), ss(.69,.72,p));
    gl.uniform1f(U.uFocus, ss(.6,.8,p));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now){
    if(!running) return;
    if(!vis || stat || dead){ running = false; return; }
    raf(frame);
    const dt = now - lastDraw;
    if(dt < GAP) return;
    lastDraw = now;
    draw(P, now/1000);
    if(fresh){ fresh = false; return; }
    acc += dt; n++;
    if(n >= 10){
      const avg = acc/n; acc = 0; n = 0;
      if(avg > SLOW && gQ > QMIN){ ceil = gQ*.92; gQ = Math.max(QMIN, gQ*.75); good = 0; size(); }
      else if(avg < FAST && gQ < ceil){ if(++good >= 3){ gQ = Math.min(ceil, gQ*1.12); good = 0; size(); } }
      else good = 0;
    }
  }
  function update(redraw){
    if(!ready || dead) return;
    if(stat){ if(redraw){ prevP = STATIC_P; draw(STATIC_P, 14); } return; }
    if(vis && !running){ running = true; fresh = true; acc = 0; n = 0; raf(frame); }
  }
  function link(){
    if(dead) return;
    if(!gl.getProgramParameter(pr, gl.LINK_STATUS)){ console.warn(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(pr)); dead = true; post({t:"fail"}); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const al = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    ["uR","uT","uCam","uFire","uDawn","uSmoke","uBeam","uWalk","uRaise","uFlash","uTape","uFocus","uTruck","uInv","uMk"].forEach(k => U[k] = gl.getUniformLocation(pr, k));
    ready = true; size(); post({t:"ready", soft}); update(true);
  }
  if(par){ const poll = () => { if(!dead) gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR) ? link() : setTimeout(poll, 50); }; setTimeout(poll, 0); }
  else setTimeout(link, 0);
  if(canvas.addEventListener) canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); dead = true; running = false; post({t:"lost"}); });
  return { msg(m){
    if(m.t === "size"){ W = m.w; H = m.h; dpr = m.dpr; mobile = m.mobile; portrait = m.portrait; if(ready && !dead) size(); update(true); }
    else if(m.t === "p"){ P = m.p; update(false); }
    else if(m.t === "vis"){ vis = m.v; update(false); }
    else if(m.t === "static"){ stat = m.on; update(true); }
  }};
}

/* arranque como worker: recibe el OffscreenCanvas y el código del shader, luego mensajes de estado */
if(typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope){
  let E = null;
  self.onmessage = e => {
    const m = e.data;
    if(m.t === "init") E = sceneEngine(m.canvas, m.fsrc, x => self.postMessage(x));
    else if(E) E.msg(m);
  };
}
