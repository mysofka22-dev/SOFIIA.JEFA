// Portada nueva: las dos escenas 3D (birrete con portátil y globo).
// Sin módulos ni archivos 3D externos, para que funcione con doble clic.
(function () {
  "use strict";

  // ---------- 3D ----------
  const T = window.THREE;
  if (!T) return;
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
  const AZUL = 0x1035b4;

  // Prepara lienzo, tamaño y bucle. Solo dibuja mientras la escena está a la vista.
  function escena(caja, fov, montar) {
    let r;
    try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const s = new T.Scene(), cam = new T.PerspectiveCamera(fov, 1, .1, 100);
    const raton = { x: 0, y: 0 };
    const paso = montar(s, cam, r, raton);
    caja.appendChild(r.domElement);
    caja.classList.add("con-3d");
    let visible = false, id = 0, antes = 0, t = 0;
    const pinta = (dt) => { t += dt; paso.mover(t, dt); r.render(s, cam); };
    const bucle = (ahora) => { id = requestAnimationFrame(bucle); pinta(Math.min((ahora - antes) / 1000, .05)); antes = ahora; };
    const revisar = () => {
      cancelAnimationFrame(id); id = 0;
      if (visible && !document.hidden && !quieto.matches) { antes = performance.now(); id = requestAnimationFrame(bucle); } else pinta(0);
    };
    new ResizeObserver(() => {
      const w = caja.clientWidth, h = caja.clientHeight;
      if (!w || !h) return;
      r.setSize(w, h, false); cam.aspect = w / h; paso.encuadrar(w / h); cam.updateProjectionMatrix(); pinta(0);
    }).observe(caja);
    new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; revisar(); }).observe(caja);
    document.addEventListener("visibilitychange", revisar);
    quieto.addEventListener("change", revisar);
    window.addEventListener("pointermove", (e) => { raton.x = e.clientX / innerWidth * 2 - 1; raton.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    r.domElement.addEventListener("webglcontextlost", () => { cancelAnimationFrame(id); caja.classList.remove("con-3d"); r.domElement.remove(); });
  }

  // Estudio de luz hecho con paneles, para que los materiales tengan reflejos.
  function estudio(r) {
    const s = new T.Scene(); s.background = new T.Color(0x8d9cc9);
    const panel = (c, f, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(f), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    panel(0xffffff, 5, 6, 3, 0, 7, 2); panel(0xffffff, 3, 2, 7, -7, 1, 3); panel(0xbfd0ff, 3, 2, 7, 7, 2, 1); panel(0x0a2788, 1, 14, 14, 0, -7, 0);
    const g = new T.PMREMGenerator(r), t = g.fromScene(s, .03).texture; g.dispose(); return t;
  }
  function placa(w, h, grosor, radio, bisel) {
    const s = new T.Shape(), x = w / 2 - bisel, y = h / 2 - bisel, q = radio;
    s.moveTo(-x + q, -y); s.lineTo(x - q, -y); s.quadraticCurveTo(x, -y, x, -y + q); s.lineTo(x, y - q); s.quadraticCurveTo(x, y, x - q, y); s.lineTo(-x + q, y); s.quadraticCurveTo(-x, y, -x, y - q); s.lineTo(-x, -y + q); s.quadraticCurveTo(-x, -y, -x + q, -y);
    const g = new T.ExtrudeGeometry(s, { depth: grosor, bevelEnabled: true, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 4, curveSegments: 10 });
    g.translate(0, 0, -grosor / 2); return g;
  }
  function pantalla() {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 640;
    const x = c.getContext("2d"), caja = (a, b, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); x.fill(); };
    caja(0, 0, 1024, 640, 0, "#1035b4");
    x.fillStyle = "#fff"; const tr = window.IDIOMAS ? IDIOMAS.t : (v) => v, letra = (peso, tam, txt, ancho) => { do { x.font = peso + " " + tam + "px " + (peso > 700 ? "Unbounded" : "Onest") + ", Arial, sans-serif"; tam -= 2; } while (x.measureText(txt).width > ancho); };
    letra(800, 96, "oportunidades", 600); x.fillText("oportunidades", 64, 178); x.fillStyle = "#f6be2c"; x.fillText("life", 64, 250); x.fillStyle = "#fff";
    const lema = tr("Conecta. Aprende. Trabaja."); letra(500, 30, lema, 460); x.fillText(lema, 220, 246);
    ["Prácticas", "Freelance", "Comunidad"].forEach((n, i) => { const a = 64 + i * 306; caja(a, 320, 284, 230, 24, "#eceef4"); caja(a + 28, 350, 70, 70, 35, "#1035b4"); x.fillStyle = "#0b1b52"; n = tr(n); letra(700, 36, n, 232); x.fillText(n, a + 28, 474); caja(a + 28, 500, 170, 12, 6, "#aab6da"); });
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function estrella(mat, tam) {
    const s = new T.Shape(); s.moveTo(0, 1);
    s.quadraticCurveTo(.1, .1, 1, 0); s.quadraticCurveTo(.1, -.1, 0, -1); s.quadraticCurveTo(-.1, -.1, -1, 0); s.quadraticCurveTo(-.1, .1, 0, 1);
    const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .04, bevelEnabled: true, bevelSize: .03, bevelThickness: .07, bevelSegments: 3, curveSegments: 14 }), mat);
    m.scale.setScalar(tam); return m;
  }

  function montarInicio(s, cam, r, raton) {
    s.environment = estudio(r);
    const luz = new T.DirectionalLight(0xffffff, 2.2); luz.position.set(-3, 6, 5); s.add(luz);
    const azul = new T.MeshPhysicalMaterial({ color: 0x0b2aa0, roughness: .5, envMapIntensity: .6, clearcoat: .35, clearcoatRoughness: .3 });
    const plata = new T.MeshStandardMaterial({ color: 0xd9deea, metalness: .75, roughness: .28 });
    const blanco = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .45 });
    const cromo = new T.MeshStandardMaterial({ color: 0xc9d6ff, metalness: 1, roughness: .1 });
    const todo = new T.Group(); s.add(todo);

    // Portátil
    const pc = new T.Group(); pc.position.set(0, -1.55, 0); todo.add(pc);
    const base = new T.Mesh(placa(4.2, 2.8, .06, .2, .05), plata); base.rotation.x = -Math.PI / 2; pc.add(base);
    const teclas = new T.InstancedMesh(placa(.29, .24, .02, .04, .012), azul, 48), m4 = new T.Matrix4(), giro = new T.Matrix4().makeRotationX(-Math.PI / 2);
    for (let i = 0; i < 48; i++) teclas.setMatrixAt(i, m4.makeTranslation(-1.8 + (i % 12) * .327, .1, -.95 + Math.floor(i / 12) * .3).multiply(giro));
    pc.add(teclas);
    const tactil = new T.Mesh(placa(1.3, .75, .01, .08, .01), blanco); tactil.rotation.x = -Math.PI / 2; tactil.position.set(0, .085, .82); pc.add(tactil);
    const tapa = new T.Group(); tapa.position.set(0, .08, -1.36); tapa.rotation.x = -.3; pc.add(tapa);
    const marco = new T.Mesh(placa(4.2, 2.7, .04, .2, .05), plata); marco.position.y = 1.35; tapa.add(marco);
    const textura = new T.MeshBasicMaterial({ map: pantalla() });
    const cristal = new T.Mesh(new T.PlaneGeometry(3.94, 2.46), textura); cristal.position.set(0, 1.35, .078); tapa.add(cristal);
    const repintar = () => { textura.map.dispose(); textura.map = pantalla(); textura.needsUpdate = true; };
    document.addEventListener("idioma", repintar);
    if (document.fonts) document.fonts.ready.then(repintar);
    const oro = new T.MeshStandardMaterial({ color: 0xf0b429, metalness: .85, roughness: .24 });

    // Birrete
    const gorro = new T.Group(); todo.add(gorro);
    const copa = new T.Mesh(new T.CylinderGeometry(.86, .95, .72, 48, 1, true), azul.clone()); copa.material.side = T.DoubleSide; copa.position.y = -.4; gorro.add(copa);
    const tabla = new T.Mesh(placa(2.75, 2.75, .05, .1, .04), azul); tabla.rotation.set(-Math.PI / 2, 0, Math.PI / 4); gorro.add(tabla);
    const boton = new T.Mesh(new T.SphereGeometry(.12, 20, 14), oro); boton.scale.y = .6; boton.position.y = .09; gorro.add(boton);
    const cordon = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0, .1, 0], [.6, .1, .3], [1.3, .1, .6], [1.47, -.04, .68], [1.48, -.6, .68]].map((p) => new T.Vector3(...p))), 40, .035, 8), oro); gorro.add(cordon);
    const borla = new T.Group(); borla.position.set(1.48, -.6, .68); gorro.add(borla);
    const nudo = new T.Mesh(new T.SphereGeometry(.09, 16, 12), oro); borla.add(nudo);
    const flecos = new T.Mesh(new T.CylinderGeometry(.07, .15, .55, 18), oro); flecos.position.y = -.32; borla.add(flecos);

    // Purpurina pegada a la tabla del birrete
    const n = 420, pp = new Float32Array(n * 3), fase = [], motas = new T.InstancedMesh(new T.CircleGeometry(.017, 5), new T.MeshBasicMaterial({ color: 0xffffff }), n), mo = new T.Object3D(), tonos = [0xffffff, 0xf6cf5a, 0x9db4ff];
    for (let i = 0; i < n; i++) { const u = (Math.random() - .5) * 2.6, v = (Math.random() - .5) * 2.6; pp[i * 3] = (u + v) * .7071; pp[i * 3 + 1] = .072; pp[i * 3 + 2] = (u - v) * .7071; fase.push(Math.random() * 6.3); motas.setColorAt(i, new T.Color(tonos[i % 3])); }
    motas.frustumCulled = false; gorro.add(motas);
    const centellear = (t) => { for (let i = 0; i < n; i++) { mo.position.set(pp[i * 3], pp[i * 3 + 1], pp[i * 3 + 2]); mo.rotation.set(-Math.PI / 2, 0, 0); mo.scale.setScalar(.25 + 1.1 * Math.pow(.5 + .5 * Math.sin(t * 2.4 + fase[i]), 3)); mo.updateMatrix(); motas.setMatrixAt(i, mo.matrix); } motas.instanceMatrix.needsUpdate = true; };

    // Destellos con su órbita
    const e1 = estrella(oro, .55), e2 = estrella(oro, .32); e1.position.set(-2.35, 1.75, .2); e2.position.set(2.5, .3, 1); todo.add(e1, e2);
    const aro = new T.Mesh(new T.TorusGeometry(2.75, .018, 8, 120), cromo); aro.rotation.set(1.38, .22, 0); aro.position.y = .75; todo.add(aro);

    let gx = 0, gy = 0;
    return {
      encuadrar(a) { cam.position.set(0, 1.3, Math.max(12.2, 11.2 / a)); cam.lookAt(0, .35, 0); },
      mover(t, dt) {
        const k = 1 - Math.exp(-dt * 4); gx += (raton.x - gx) * k; gy += (raton.y - gy) * k;
        todo.rotation.set(.08 + gy * .1, -.42 + gx * .3 + Math.sin(t * .5) * .06, 0);
        gorro.position.set(.1, 2.05 + Math.sin(t * 1.1) * .1, .1);
        gorro.rotation.set(.32 + Math.sin(t * .9) * .04, .35 + Math.sin(t * .6) * .12, -.16);
        borla.rotation.z = Math.sin(t * 1.6) * .12; centellear(t);
        e1.rotation.y = t * .8; e2.rotation.y = -t; aro.rotation.z = t * .15;
      }
    };
  }

  const CIUDADES = { "A Coruña": [43.4, -8.4], Barcelona: [41.4, 2.2], Bruselas: [50.8, 4.4], Colonia: [50.9, 7], Cracovia: [50.1, 19.9], Delft: [52, 4.4], Estrasburgo: [48.6, 7.8], Florencia: [43.8, 11.3], Gotemburgo: [57.7, 12], Graz: [47.1, 15.4], Limerick: [52.7, -8.6], Lisboa: [38.7, -9.1], Lovaina: [50.9, 4.7], Nantes: [47.2, -1.6], "Róterdam": [51.9, 4.5], Sevilla: [37.4, -6], "Turín": [45.1, 7.7], Valladolid: [41.7, -4.7], Viena: [48.2, 16.4], Zaragoza: [41.6, -.9], Berlín: [52.5, 13.4], Praga: [50.1, 14.4], Roma: [41.9, 12.5], "Ámsterdam": [52.4, 4.9] };
  function enEsfera(la, lo, r) { const a = la * Math.PI / 180, o = lo * Math.PI / 180; return new T.Vector3(r * Math.cos(a) * Math.sin(o), r * Math.sin(a), r * Math.cos(a) * Math.cos(o)); }

  function montarGlobo(s, cam, r, raton) {
    const eje = new T.Group(), bola = new T.Group(); eje.add(bola); s.add(eje);
    bola.add(new T.Mesh(new T.SphereGeometry(1.98, 64, 40), new T.MeshBasicMaterial({ color: 0x0a2788 })));
    const p = window.GLOBO_PUNTOS || [], n = p.length / 2, o = new T.Object3D();
    const tierra = new T.InstancedMesh(new T.CircleGeometry(.021, 8), new T.MeshBasicMaterial({ color: 0x9db4ff }), n);
    for (let i = 0; i < n; i++) { o.position.copy(enEsfera(p[i * 2] / 10, p[i * 2 + 1] / 10, 2)); o.lookAt(o.position.clone().multiplyScalar(2)); o.updateMatrix(); tierra.setMatrixAt(i, o.matrix); }
    bola.add(tierra);
    const blanco = new T.MeshBasicMaterial({ color: 0xffffff }), linea = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75 });
    const con = new Set((window.DEMO && DEMO.internacional || []).map((x) => x.ciudad)), madrid = enEsfera(40.4, -3.7, 2.01);
    Object.keys(CIUDADES).filter((c) => con.has(c)).forEach((c) => {
      const v = enEsfera(CIUDADES[c][0], CIUDADES[c][1], 2.02), m = new T.Mesh(new T.SphereGeometry(.032, 12, 8), blanco); m.position.copy(v); bola.add(m);
      const medio = v.clone().add(madrid).normalize().multiplyScalar(2.02 + v.distanceTo(madrid) * .45);
      bola.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(madrid, medio, v), 24, .006, 5), linea));
    });
    const aro = new T.Mesh(new T.TorusGeometry(2.45, .01, 6, 140), linea); aro.rotation.set(1.3, .3, 0); s.add(aro);
    let gx = 0, gy = 0;
    return {
      encuadrar(a) { cam.position.set(0, 0, Math.max(9.4, 9.2 / a)); cam.lookAt(0, 0, 0); },
      // Se balancea alrededor de Europa en vez de dar la vuelta entera: las ofertas quedan siempre a la vista.
      mover(t, dt) { const k = 1 - Math.exp(-dt * 4); gx += (raton.x - gx) * k; gy += (raton.y - gy) * k; bola.rotation.y = -.12 + Math.sin(t * .25) * .45 + gx * .3; eje.rotation.x = .62 + gy * .12; aro.rotation.z = t * .1; }
    };
  }

  const a = document.getElementById("escena-inicio"), b = document.getElementById("escena-globo");
  if (a) escena(a, 30, montarInicio);
  if (b) escena(b, 32, montarGlobo);
})();
