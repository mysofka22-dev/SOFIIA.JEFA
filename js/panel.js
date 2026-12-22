// panel.html: panel del estudiante. Todo con datos de ejemplo y guardado local (Store).
(function () {
  "use strict";
  const U = window.UI, S = window.Store, D = window.DEMO || {}, CFG = window.CONFIG || {};
  const esc = (t) => U.esc(t);
  const ic = (n, c) => U.icon(n, c || "icon");
  const $ = (s, r) => (r || document).querySelector(s);
  const flecha = ic("arrow-right");
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");

  const MOD = { remoto: "Remoto", hibrido: "Híbrido", presencial: "Presencial" };
  const porId = (lista, id) => (lista || []).find((x) => x.id === id);
  const perfil = () => { try { return S.get("perfil"); } catch (e) { return null; } };
  const tieneDatos = (p) => !!(p && (p.nombre || p.carrera || p.universidad));
  const I = window.IDIOMAS || { t: (x) => x, actual: () => "es" };
  const sinPerfil = '<span class="pn-user__ph" aria-hidden="true">' + U.icon("user-round", "icon") + "</span>";

  // ---------- Barra superior ----------
  $("#pn-search-ico").outerHTML = ic("search", "icon searchbar__icon");
  $("#pn-search").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#pn-q").value.trim();
    location.href = "practicas.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });

  function avisos() {
    const p = perfil();
    const pct = progreso(p).pct;
    return [
      { icono: "user-round", titulo: pct < 100 ? "Tu perfil está al " + pct + " %" : "Tu perfil está completo", texto: pct < 100 ? "Complétalo para que las empresas te encuentren antes." : "Buen trabajo: ya puedes solicitar prácticas.", href: "perfil.html" },
      { icono: "briefcase", titulo: "Hay prácticas nuevas en tu área", texto: "Revisa las últimas ofertas de ejemplo publicadas.", href: "practicas.html" },
      { icono: "globe", titulo: "Plazo de una beca internacional", texto: "Una oportunidad de ejemplo cierra pronto. No la dejes para el final.", href: "internacional.html" }
    ];
  }
  function avisosHTML() {
    return '<p class="pn-pop__title">Avisos <span class="tag">Ejemplo</span></p><ul class="pn-avisos__list">' +
      avisos().map((a) => '<li><a href="' + a.href + '">' + U.iconBox(a.icono) + "<span><strong>" + esc(a.titulo) + "</strong><small>" + esc(a.texto) + "</small></span></a></li>").join("") + "</ul>";
  }

  const bell = $("#pn-bell"), avisosEl = $("#pn-avisos"), userBtn = $("#pn-user"), menuEl = $("#pn-menu");
  bell.innerHTML = ic("bell", "icon icon--lg") + '<span class="icon-btn__dot" aria-hidden="true"></span>';
  avisosEl.innerHTML = avisosHTML();
  const p0 = perfil();
  userBtn.innerHTML = (p0 && p0.nombre ? U.avatar(p0.nombre, p0.apellido, { size: "md" }) : sinPerfil) + ic("chevron-down", "icon pn-user__chev");
  menuEl.innerHTML = '<ul role="none"><li role="none"><a role="menuitem" href="perfil.html">' + ic("user-round") + 'Mi perfil</a></li>' +
    '<li role="none"><button role="menuitem" type="button" id="pn-borrar">' + ic("trash-2") + "Borrar datos</button></li></ul>";

  function cerrarPops(salvo) {
    [[bell, avisosEl], [userBtn, menuEl]].forEach(([b, p]) => { if (p !== salvo) { p.hidden = true; b.setAttribute("aria-expanded", "false"); } });
  }
  function conectarPop(btn, panel) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const abrir = panel.hidden;
      cerrarPops(abrir ? panel : null);
      panel.hidden = !abrir;
      btn.setAttribute("aria-expanded", String(abrir));
      if (abrir) { const f = panel.querySelector("a,button"); if (f && e.detail === 0) f.focus(); }
    });
    panel.addEventListener("click", (e) => e.stopPropagation());
  }
  conectarPop(bell, avisosEl);
  conectarPop(userBtn, menuEl);
  document.addEventListener("click", () => cerrarPops(null));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const abierto = !avisosEl.hidden ? bell : !menuEl.hidden ? userBtn : null;
    cerrarPops(null);
    if (abierto) abierto.focus();
  });

  function confirmarBorrado() {
    U.modal({
      titulo: "Borrar tus datos de prueba",
      html: "<p>Se borrarán de este navegador tu perfil, tus favoritos y todo lo que hayas guardado en la demostración. No se puede deshacer.</p>",
      acciones: [
        { texto: "Cancelar", tipo: "ghost", onClick: (c) => c() },
        { texto: "Borrar datos", tipo: "primary", onClick: () => { S.resetDemo(); location.reload(); } }
      ]
    });
  }
  $("#pn-borrar").addEventListener("click", () => { cerrarPops(null); confirmarBorrado(); });

  // Campana de la cabecera móvil (la pinta layout.js)
  const campanaMovil = $(".panel-mobile-head button");
  if (campanaMovil) campanaMovil.addEventListener("click", () => {
    U.modal({ titulo: "Avisos", html: avisosHTML(), acciones: [{ texto: "Cerrar", tipo: "ghost", onClick: (c) => c() }] });
  });

  // ---------- Modal de planes ----------
  function abrirPlanes(e) {
    if (e) e.preventDefault();
    U.modal({
      titulo: "Planes de oportunidadeslife",
      html: '<div class="pn-plans">' +
        '<div class="pn-plan"><h3>Gratis</h3><p>Perfil, prácticas, freelance, comunidad y oportunidades internacionales.</p><span class="tag">Lo que ya tienes</span></div>' +
        '<div class="pn-plan pn-plan--pro"><h3>' + U.iconColor("premium", 24) + " Premium</h3><p>Herramientas extra para destacar tu perfil y encontrar oportunidades antes.</p><span class=\"tag tag--solid\">Próximamente</span></div></div>" +
        '<p class="muted">Todavía no hay planes de pago: esto es una demostración y no se cobra nada.</p>',
      acciones: [{ texto: "Entendido", tipo: "primary", onClick: (c) => c() }]
    });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".sidebar__premium a");
    if (a) abrirPlanes(e);
  });

  // ---------- Hero con carrusel ----------
  const slides = [
    { a: "Conecta. Aprende.", b: "Trabaja.", lead: "Tu plataforma todo en uno para estudiantes: prácticas, trabajos freelance y mucho más.", cta: "Explorar oportunidades", href: "practicas.html" },
    { a: "Tu talento,", b: "tu proyecto.", lead: "Ofrece lo que sabes hacer o encuentra talento entre otros estudiantes en el mercado freelance.", cta: "Ver servicios freelance", href: "freelance.html" },
    { a: "Estudia fuera,", b: "crece más.", lead: "Erasmus, becas y estancias en el extranjero: descubre qué hay para ti.", cta: "Ver internacional", href: "internacional.html" }
  ];
  const slidesEl = $("#pn-slides"), dotsEl = $("#pn-dots");
  slidesEl.innerHTML = slides.map((s, i) => {
    const T = i === 0 ? "h1" : "h2";
    return '<div class="pn-slide" role="group" aria-roledescription="diapositiva" aria-label="' + (i + 1) + " de " + slides.length + '"' + (i ? " inert" : "") + ' data-i="' + i + '">' +
      "<" + T + ' class="pn-hero__title"><span class="pn-hero__a">' + esc(s.a) + "</span> <span>" + esc(s.b) + "</span></" + T + ">" +
      '<p class="app-hero__lead">' + esc(s.lead) + '</p><a class="btn btn--primary btn--pill" href="' + s.href + '">' + esc(s.cta) + " " + flecha + "</a></div>";
  }).join("");
  dotsEl.innerHTML = slides.map((s, i) => '<button type="button" data-i="' + i + '" aria-label="Diapositiva ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + "><span></span></button>").join("") + '<span class="pn-play-wrap" id="pn-play-wrap"></span>';
  [["#pn-sp1", "left:47%;top:12%", 26], ["#pn-sp2", "left:24%;top:38%", 16], ["#pn-sp3", "right:6%;bottom:22%", 18]].forEach(([id, st, tam]) => {
    $(id).outerHTML = U.sparkle(tam).replace('class="sparkle"', 'class="sparkle" style="' + st + '"');
  });

  let actual = 0, timer = null, pausado = false, detenido = false;
  function ir(n) {
    actual = (n + slides.length) % slides.length;
    slidesEl.querySelectorAll(".pn-slide").forEach((el, i) => {
      const on = i === actual;
      el.classList.toggle("is-active", on);
      if (on) el.removeAttribute("inert"); else el.setAttribute("inert", "");
    });
    dotsEl.querySelectorAll("button").forEach((b, i) => { if (i === actual) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
  }
  function arrancar() {
    parar();
    if (reducir.matches || pausado || detenido) return;
    timer = setInterval(() => ir(actual + 1), 6000);
  }
  function parar() { if (timer) { clearInterval(timer); timer = null; } }
  slidesEl.querySelector(".pn-slide").classList.add("is-active");
  dotsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    ir(Number(b.dataset.i));
    arrancar();
  });
  // Botón de pausa: se sustituye entero para que su nombre accesible se traduzca bien
  function pintarPlay() {
    $("#pn-play-wrap").innerHTML = '<button type="button" class="pn-play" id="pn-play" aria-label="' + (detenido ? "Reanudar el carrusel" : "Pausar el carrusel") + '"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="' + (detenido ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z") + '"/></svg></button>';
  }
  pintarPlay();
  $("#pn-play-wrap").addEventListener("click", () => { detenido = !detenido; pintarPlay(); $("#pn-play").focus(); arrancar(); });
  const hero = $("#pn-hero");
  hero.addEventListener("keydown", (e) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const enDiapo = slidesEl.contains(document.activeElement);
    ir(actual + paso);
    const destino = enDiapo ? slidesEl.querySelector(".is-active a") : dotsEl.querySelector('button[data-i="' + actual + '"]');
    if (destino) setTimeout(() => destino.focus(), 30);
  });
  const pausa = (v) => { pausado = v; v ? parar() : arrancar(); };
  hero.addEventListener("mouseenter", () => pausa(true));
  hero.addEventListener("mouseleave", () => pausa(!!hero.querySelector(":focus-visible")));
  hero.addEventListener("focusin", () => { if (hero.querySelector(":focus-visible")) pausa(true); });
  hero.addEventListener("focusout", () => { if (!hero.matches(":hover")) pausa(false); });
  dotsEl.addEventListener("click", () => { if (!hero.matches(":hover") && !hero.querySelector(":focus-visible")) pausa(false); });
  document.addEventListener("visibilitychange", () => (document.hidden ? parar() : arrancar()));
  reducir.addEventListener("change", arrancar);
  ir(0);
  arrancar();

  // ---------- Mosaicos ----------
  const tiles = [
    ["practicas", "Buscar prácticas", "practicas.html"],
    ["freelance", "Mercado de servicios freelance", "freelance.html"],
    ["comunidad", "Conectar con otros estudiantes", "socios.html"],
    ["colaboraciones", "Encontrar colaboraciones", "socios.html#so-anuncios"],
    ["universidades", "Explorar universidades", "internacional.html"]
  ];
  $("#pn-tiles").innerHTML = tiles.map((t) => '<li><a class="tile" href="' + t[2] + '">' + '<span class="tile__ico">' + U.iconColor(t[0], 48) + '</span><span class="tile__title">' + esc(t[1]) + '</span><span class="tile__go" aria-hidden="true">' + flecha + "</span></a></li>").join("");
  $("#pn-ver-todas").insertAdjacentHTML("beforeend", flecha);

  // ---------- Próximas oportunidades ----------
  $("#pn-ico-cal").outerHTML = '<span class="pn-h-ico">' + U.iconColor("calendario", 32) + "</span>";
  $("#pn-ver-cal").insertAdjacentHTML("beforeend", flecha);
  function mesCorto(d) {
    const l = I.actual();
    const m = d.toLocaleDateString(l === "en" ? "en-GB" : l, { day: "numeric", month: "short" }).replace(/[\d.]/g, "").trim();
    return m.charAt(0).toUpperCase() + m.slice(1, 4);
  }
  function proxima() {
    const hoy = CFG.hoy || "2026-12-20";
    const futuras = (D.internacional || []).filter((x) => x.plazo && x.plazo >= hoy).sort((a, b) => (a.plazo < b.plazo ? -1 : a.plazo > b.plazo ? 1 : 0));
    const x = futuras[0];
    if (x) {
      const pais = porId(D.paises, x.pais);
      return { id: x.id, fecha: x.plazo, titulo: x.titulo, sub: x.organizacion || "", lugar: [x.ciudad, pais && pais.nombre].filter(Boolean).join(", "), plazo: true, ejemplo: false };
    }
    return { id: "feria-ejemplo", fecha: "2026-12-25", titulo: "Feria de empleo universitaria (ejemplo)", sub: "Conecta con las mejores empresas.", lugar: "Online", plazo: false, ejemplo: true };
  }
  const ev = proxima();
  const dt = new Date(ev.fecha + "T12:00:00");
  function pintarProxima() {
    const on = S.has("agenda", ev.id);
    $("#pn-next").innerHTML = '<div class="date-box" role="img" aria-label="' + esc(U.fecha(ev.fecha)) + '"><strong>' + dt.getDate() + '</strong><span data-sin-traducir>' + esc(mesCorto(dt)) + "</span></div>" +
      '<div class="pn-next__info"><h3>' + (ev.ejemplo ? esc(ev.titulo) : '<a href="internacional.html#' + esc(ev.id) + '">' + esc(ev.titulo) + "</a>") + "</h3>" +
      (ev.sub ? '<p class="pn-next__sub">' + esc(ev.sub) + "</p>" : "") +
      '<p class="pn-next__meta">' + ic("map-pin") + "<span><span>" + esc(ev.lugar) + "</span>" + (ev.plazo ? " · <span>Plazo</span>: <span>" + esc(U.plazo(ev.fecha)) + "</span>" : "") + "</span></p></div>" +
      '<button class="btn btn--outline pn-next__btn" type="button" id="pn-apuntar" aria-pressed="' + on + '">' + (on ? ic("check") + " Apuntado" : "Apuntarme " + flecha) + "</button>";
    $("#pn-apuntar").addEventListener("click", () => {
      const ahora = S.toggle("agenda", ev.id);
      pintarProxima();
      U.toast(ahora ? "Te hemos apuntado. Queda guardado en este navegador." : "Has quitado esta oportunidad de tu lista.");
      $("#pn-apuntar").focus();
    });
  }
  pintarProxima();

  // ---------- Comunidad ----------
  $("#pn-ico-users").outerHTML = '<span class="pn-h-ico">' + U.iconColor("comunidad", 32) + "</span>";
  const perfiles = D.perfiles || [];
  const mostrados = perfiles.slice(0, 4);
  const resto = Math.max(0, perfiles.length - mostrados.length);
  $("#pn-comm").innerHTML = '<div class="avatar-stack" aria-hidden="true">' + mostrados.map((q) => U.avatar(q.nombre, q.apellido)).join("") + (resto ? '<span class="avatar-stack__more">+' + resto + "</span>" : "") + "</div>" +
    '<p class="pn-comm__text">Estudiantes de tu campus ya están dentro.</p>' +
    '<a class="btn btn--outline btn--sm" href="socios.html">Unirme al grupo ' + flecha + "</a>";

  // ---------- Tu perfil ----------
  function progreso(p) {
    const q = p || {};
    const lleno = (v) => (Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim()));
    const cv = !!(q.cv || q.cvNombre || q.cvArchivo);
    // Los mismos 13 campos que perfil.js, para que el porcentaje coincida en las dos páginas
    const campos = [lleno(q.nombre), lleno(q.apellido), lleno(q.universidad), lleno(q.carrera), lleno(q.curso), lleno(q.ciudad), lleno(q.titular), lleno(q.idiomas), lleno(q.habilidades), lleno(q.experiencia), lleno(q.proyectos), lleno(q.intereses), cv];
    const hechos = campos.filter(Boolean).length;
    let conecta = false;
    try { conecta = S.list("contactos-socios").length > 0 || S.list("anuncios-socios").length > 0; } catch (e) { /* sin guardado */ }
    return { pct: Math.round((hechos / campos.length) * 100), cv, intereses: lleno(q.intereses), conecta };
  }
  function pintarPerfil() {
    const p = perfil(), pr = progreso(p), hay = tieneDatos(p);
    const lista = [
      [pr.cv, "Añade tu CV", "perfil.html#cv"],
      [pr.intereses, "Selecciona tus intereses", "perfil.html#intereses"],
      [pr.conecta, "Conecta con otros estudiantes", "socios.html"]
    ];
    const cabecera = hay
      ? '<div class="pn-profile__who">' + (p.nombre ? U.avatar(p.nombre, p.apellido, { size: "lg" }) : "") +
        '<div><p class="pn-profile__name" data-sin-traducir>' + esc([p.nombre, p.apellido].filter(Boolean).join(" ")) + "</p>" +
        '<p class="pn-profile__role"><span>Estudiante</span>' + (p.carrera ? ' · <span data-sin-traducir>' + esc(p.ejemplo ? I.t(p.carrera) : p.carrera) + "</span>" : "") + "</p>" +
        (p.universidad ? '<span class="tag pn-profile__uni" data-sin-traducir>' + esc(p.universidad) + "</span>" : "") + "</div></div>"
      : '<div class="pn-profile__who pn-profile__who--empty"><span class="pn-profile__ph" aria-hidden="true">' + ic("user-round", "icon icon--lg") + "</span>" +
        '<div><p class="pn-profile__name">Crea tu perfil</p><p class="pn-profile__role">Cuéntanos quién eres y te enseñamos lo que encaja contigo.</p>' +
        '<a class="btn btn--primary btn--sm" href="perfil.html">Crear mi perfil ' + flecha + "</a></div></div>";
    $("#pn-profile").innerHTML = '<div class="panel-card__head"><h2 id="pn-t-perfil">Tu perfil</h2><a class="link-arrow" href="perfil.html">Ver perfil ' + flecha + "</a></div>" + cabecera +
      '<div class="progress"><div class="progress__head"><span>Completa tu perfil</span><span>' + pr.pct + ' %</span></div>' +
      '<div class="progress__track" role="progressbar" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Perfil completado"><span class="progress__bar" style="--v:' + pr.pct + '%"></span></div></div>' +
      '<ul class="checklist">' + lista.map((l) => '<li' + (l[0] ? "" : ' data-done="false"') + '><a href="' + l[2] + '">' + esc(l[1]) + (l[0] ? '<span class="visually-hidden"> (hecho)</span>' : "") + "</a></li>").join("") + "</ul>";
  }
  pintarPerfil();

  // ---------- Oportunidades destacadas ----------
  $("#pn-ico-flame").outerHTML = '<span class="pn-h-ico pn-h-ico--flame">' + ic("flame", "icon icon--lg") + "</span>";
  $("#pn-ver-feat").insertAdjacentHTML("beforeend", flecha);
  const destacadas = (D.practicas || []).slice().sort((a, b) => (a.publicada < b.publicada ? 1 : a.publicada > b.publicada ? -1 : 0)).slice(0, 3);
  function pintarDestacadas() {
    $("#pn-feat").innerHTML = destacadas.map((p) => {
      const e = porId(D.empresas, p.empresaId) || { nombre: "Empresa de ejemplo" };
      const sec = porId(D.sectores, p.sector);
      const pais = porId(D.paises, p.pais);
      const lugar = p.modalidad === "remoto" ? "Remoto" : [p.ciudad, pais && pais.nombre].filter(Boolean).join(", ");
      const tags = [sec && sec.nombre, MOD[p.modalidad]].filter(Boolean);
      const guardada = S.has("favoritos-practicas", p.id);
      return '<li class="pn-job" data-id="' + esc(p.id) + '">' + U.logo(e.nombre, { size: 52 }) +
        '<div class="pn-job__body"><h3 class="pn-job__title"><a href="practicas.html?q=' + encodeURIComponent(p.titulo) + '">' + esc(p.titulo) + "</a></h3>" +
        '<p class="pn-job__org">' + esc(e.nombre) + " · " + esc(lugar) + "</p>" +
        '<ul class="tags">' + tags.map((t) => '<li class="tag">' + esc(t) + "</li>").join("") + "</ul></div>" +
        '<div class="pn-job__side"><span class="pn-job__time">' + esc(U.hace(p.publicada)) + "</span>" +
        '<button class="icon-btn" type="button" data-guardar="' + esc(p.id) + '" aria-pressed="' + guardada + '" aria-label="' + (guardada ? "Quitar de guardadas: " : "Guardar: ") + esc(p.titulo) + '">' + ic("bookmark", "icon") + "</button></div></li>";
    }).join("");
  }
  pintarDestacadas();
  $("#pn-feat").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-guardar]");
    if (!b) return;
    const id = b.dataset.guardar;
    const on = S.toggle("favoritos-practicas", id);
    pintarDestacadas(); // se repinta para que el nombre del botón salga en el idioma activo
    $('#pn-feat button[data-guardar="' + id + '"]').focus();
    U.toast(on ? "Guardada en tus favoritas." : "Quitada de tus favoritas.");
  });

  // ---------- Promo premium ----------
  $("#pn-promo").innerHTML = '<div><span class="promo__crown">' + U.iconColor("premium", 40) + "</span>" +
    '<h2 id="pn-t-promo">Desbloquea tu potencial</h2><p>Accede a funciones exclusivas y aumenta tus oportunidades.</p>' +
    '<button class="btn btn--white btn--sm" type="button" id="pn-premium">Hazte Premium ' + flecha + "</button></div>" +
    '<img class="promo__art" src="img/ilustraciones/premium-estrella.png" alt="" width="290" height="270" loading="lazy">';
  $("#pn-premium").addEventListener("click", abrirPlanes);

  // Lo que depende del idioma y no sale del diccionario
  document.addEventListener("idioma", () => { pintarProxima(); pintarPerfil(); });
})();
