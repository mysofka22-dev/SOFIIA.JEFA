// Pinta la navegación y el pie comunes según <body data-layout="landing|app|panel"> y data-section.
// Funciona abriendo con doble clic (file://): sin módulos ni fetch.
// La página crea su propio <div class="shell"> con su <main id="main">; aquí se inserta la navegación
// al principio del shell (si existe) y el pie al final del <body>.
(function () {
  "use strict";
  const CFG = window.CONFIG || {};
  const U = window.UI;
  const MARCA = CFG.marca || "oportunidadeslife";
  const body = document.body;
  const layout = body.dataset.layout || "app";
  const seccion = body.dataset.section || "";
  const archivo = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const esc = (t) => U.esc(t);
  const ic = (n, c) => U.icon(n, c);

  const navApp = CFG.navApp || [];
  const navLanding = CFG.navLanding || [];

  function activo(item) {
    if (item.href && item.href.toLowerCase() === archivo) return true;
    if (item.seccion && item.seccion === seccion) return true;
    return false;
  }
  const cur = (item) => (activo(item) ? ' aria-current="page"' : "");

  function marca(href) {
    return '<a class="brand" href="' + (href || "index.html") + '" aria-label="' + esc(MARCA) + ', inicio">' +
      '<img class="brand__mark" src="img/marca/oportunidadeslife-simbolo.svg" alt="" width="38" height="38">' +
      '<span class="brand__name">' + (CFG.marcaPartes ? "<span>" + esc(CFG.marcaPartes[0]) + '</span><span class="brand__life">' + esc(CFG.marcaPartes[1]) + "</span>" : esc(MARCA)) + "</span></a>";
  }
  if (!document.querySelector('link[rel~="icon"]')) {
    const fav = document.createElement("link");
    fav.rel = "icon";
    fav.type = "image/svg+xml";
    fav.href = "img/marca/oportunidadeslife-favicon.svg";
    document.head.appendChild(fav);
  }

  function perfil() {
    try { return window.Store ? window.Store.get("perfil") : null; } catch (e) { return null; }
  }
  function avatarUsuario(tam) {
    const p = perfil();
    if (!p || !p.nombre) return '<span class="avatar" aria-hidden="true" style="--avatar-bg:#1035B4">' + ic("user-round") + "</span>";
    return U.avatar(p.nombre, p.apellido || "", { size: tam || "md" });
  }
  function etiquetaPerfil() {
    const p = perfil();
    return p && p.nombre ? "Mi perfil, " + p.nombre : "Mi perfil";
  }

  function bannerDemo() {
    const div = document.createElement("div");
    div.className = "demo-banner";
    div.setAttribute("role", "note");
    div.innerHTML = '<div class="demo-banner__inner">' + ic("info") + "<p>Versión de demostración · datos de ejemplo" +
      '<span class="demo-banner__long"> · Las ofertas, personas y empresas no son reales.</span></p></div>';
    return div;
  }

  const botonMenu = '<button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu">' + ic("menu", "icon icon--lg") + '<span class="visually-hidden">Abrir menú</span></button>';

  // ---------- Navegación según layout ----------
  function navLandingHTML() {
    const enlaces = navLanding.map((i) => '<li><a class="landing-nav__link" href="' + i.href + '"' + cur(i) + ">" + esc(i.nombre) + "</a></li>").join("");
    const nav = document.createElement("header");
    nav.className = "landing-nav";
    nav.innerHTML = marca() + '<nav aria-label="Principal"><ul class="landing-nav__links">' + enlaces + "</ul></nav>" +
      '<div class="landing-nav__actions"><a class="btn btn--ghost" href="panel.html">Iniciar sesión</a><a class="btn btn--primary" href="perfil.html">Registrarse</a></div>' + botonMenu;
    return nav;
  }
  function navAppHTML() {
    const principales = navApp.filter((i) => i.seccion !== "perfil");
    const enlaces = principales.map((i) => '<li><a class="topnav__link" href="' + i.href + '"' + cur(i) + ">" + esc(i.corto && i.seccion === "practicas" ? i.nombre : i.nombre) + "</a></li>").join("");
    const nav = document.createElement("header");
    nav.className = "topnav";
    nav.innerHTML = marca("panel.html") + '<nav aria-label="Principal"><ul class="topnav__links">' + enlaces + "</ul></nav>" +
      '<div class="topnav__actions">' +
      '<a class="icon-btn" href="practicas.html" aria-label="Buscar">' + ic("search", "icon icon--lg") + "</a>" +
      '<button class="icon-btn" type="button" aria-label="Notificaciones: sin novedades en la demostración">' + ic("bell", "icon icon--lg") + "</button>" +
      '<a class="topnav__avatar" href="perfil.html" aria-label="' + esc(etiquetaPerfil()) + '"' + (seccion === "perfil" ? ' aria-current="page"' : "") + ">" + avatarUsuario("md") + "</a>" +
      botonMenu + "</div>";
    return nav;
  }
  function sidebarHTML() {
    const el = document.createElement("aside");
    el.className = "sidebar";
    el.setAttribute("aria-label", "Navegación del panel");
    const items = navApp.map((i) => {
      let li = '<li><a class="sidebar__link" href="' + i.href + '"' + cur(i) + (i.corto ? ' title="' + esc(i.nombre) + '"' : "") + ">" + ic(i.icono, "icon") + '<span class="sidebar__label">' + esc(i.corto || i.nombre) + "</span></a></li>";
      if (i.seccion === "socios") {
        li += '<li><button class="sidebar__link sidebar__btn" type="button" data-mensajes title="Mensajes" aria-haspopup="dialog">' + ic("message-square", "icon") + '<span class="sidebar__label">Mensajes</span><span class="sidebar__badge" aria-label="3 mensajes sin leer">3</span></button></li>';
      }
      return li;
    }).join("");
    el.innerHTML = marca("panel.html") + '<nav aria-label="Principal"><ul class="sidebar__nav">' + items + "</ul></nav>" +
      '<div class="sidebar__premium"><span class="sidebar__crown">' + (U.iconColor ? U.iconColor("premium", 36) : ic("crown")) + "</span><h2>Hazte Premium</h2><p>Accede a más oportunidades y herramientas exclusivas.</p>" +
      '<a class="btn btn--primary btn--sm" href="empresas.html#planes">Ver planes ' + ic("arrow-right") + "</a></div>" +
      '<a class="sidebar__link sidebar__out" href="index.html" title="Cerrar sesión">' + ic("log-out") + '<span class="sidebar__label">Cerrar sesión</span></a>';
    return el;
  }
  function cabeceraPanelMovil() {
    const d = document.createElement("div");
    d.className = "panel-mobile-head";
    d.innerHTML = marca("panel.html") + '<div class="panel-mobile-head__actions"><button class="icon-btn" type="button" aria-label="Notificaciones: sin novedades en la demostración">' + ic("bell", "icon icon--lg") + "</button>" +
      '<a class="topnav__avatar" href="perfil.html" aria-label="' + esc(etiquetaPerfil()) + '">' + avatarUsuario("md") + "</a></div>";
    return d;
  }
  function bottomNavHTML() {
    const orden = ["panel", "practicas", "freelance", "socios", "perfil"];
    const items = orden.map((s) => navApp.find((i) => i.seccion === s)).filter(Boolean);
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Navegación inferior");
    nav.innerHTML = '<ul class="bottom-nav">' + items.map((i) => '<li><a class="bottom-nav__link" href="' + i.href + '"' + cur(i) + ">" + ic(i.icono, "icon") + "<span>" + esc(i.corto || i.nombre) + "</span></a></li>").join("") + "</ul>";
    return nav;
  }

  // ---------- Menú móvil a pantalla completa (landing y app) ----------
  function menuMovil() {
    const lista = layout === "landing" ? navLanding.map((i) => ({ href: i.href, nombre: i.nombre, icono: null })) : navApp;
    const m = document.createElement("div");
    m.className = "mobile-menu";
    m.id = "mobile-menu";
    m.hidden = true;
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-label", "Menú");
    const items = lista.map((i) => '<li><a class="mobile-menu__link" href="' + i.href + '"' + cur(i) + ">" + (i.icono ? ic(i.icono) : "") + esc(i.nombre) + "</a></li>").join("");
    const acciones = layout === "landing"
      ? '<a class="btn btn--ghost btn--pill" href="panel.html">Iniciar sesión</a><a class="btn btn--primary btn--pill" href="perfil.html">Registrarse</a>'
      : ""; // en las páginas interiores «Mi perfil» ya está en la lista
    m.innerHTML = '<div class="mobile-menu__head">' + marca(layout === "landing" ? "index.html" : "panel.html") +
      '<button class="icon-btn" type="button" data-cerrar-menu>' + ic("x", "icon icon--lg") + '<span class="visually-hidden">Cerrar menú</span></button></div>' +
      '<nav aria-label="Menú móvil"><ul class="mobile-menu__list">' + items + '</ul></nav><div class="mobile-menu__actions">' + acciones + "</div>";
    return m;
  }
  function conectarMenu(toggle, menu) {
    function abrir(v) {
      menu.hidden = !v;
      toggle.setAttribute("aria-expanded", v ? "true" : "false");
      toggle.querySelector(".visually-hidden").textContent = v ? "Cerrar menú" : "Abrir menú";
      body.classList.toggle("menu-open", v);
      if (v) menu.querySelector("[data-cerrar-menu]").focus(); else toggle.focus();
    }
    toggle.addEventListener("click", () => abrir(menu.hidden));
    menu.querySelector("[data-cerrar-menu]").addEventListener("click", () => abrir(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) abrir(false); });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.hidden = true; body.classList.remove("menu-open"); } });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); body.classList.remove("menu-open"); } });
  }

  // ---------- Pie ----------
  function pie() {
    const f = document.createElement("footer");
    f.className = "site-footer";
    const sec = [["Inicio", "index.html"], ["Panel", "panel.html"], ["Oportunidades", "practicas.html"], ["Freelance", "freelance.html"], ["Comunidad", "socios.html"]];
    const mas = [["Internacional", "internacional.html"], ["Mi perfil", "perfil.html"], ["Empresas", "empresas.html"], ["Universidades", "empresas.html#universidades"], ["Créditos de imágenes", "img/CREDITOS.md"]];
    const lista = (a) => '<ul class="site-footer__list">' + a.map((x) => '<li><a href="' + x[1] + '">' + esc(x[0]) + "</a></li>").join("") + "</ul>";
    f.innerHTML = '<div class="container site-footer__inner">' +
      '<div class="site-footer__brand">' + marca() + "<p>" + esc(CFG.lema || "") + "</p></div>" +
      '<nav aria-label="Secciones"><p class="site-footer__title">Secciones</p>' + lista(sec) + "</nav>" +
      '<nav aria-label="Más"><p class="site-footer__title">Más</p>' + lista(mas) + "</nav>" +
      '<div class="site-footer__legal"><p>Proyecto en desarrollo · Datos de demostración · © <span data-year>' + new Date().getFullYear() + "</span> " + esc(MARCA) + '.</p>' +
      (CFG.creadores ? '<p class="site-footer__creadores"><span>Creado por</span> <strong>' + esc(CFG.creadores) + "</strong></p>" : "") +
      '<button class="btn btn--ghost btn--sm" type="button" data-reset>Borrar mis datos de prueba</button></div></div>';
    f.querySelector("[data-reset]").addEventListener("click", () => {
      if (window.Store) window.Store.resetDemo();
      location.reload();
    });
    return f;
  }

  // ---------- Montaje ----------
  function montar() {
    const skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "Saltar al contenido";
    body.insertBefore(skip, body.firstChild);
    body.insertBefore(bannerDemo(), skip.nextSibling);

    const shell = document.querySelector(".shell");
    const destino = (el) => { if (shell) shell.insertBefore(el, shell.firstChild); else body.insertBefore(el, body.querySelector("main") || null); };

    if (layout === "panel") {
      const mov = cabeceraPanelMovil();
      // orden en el shell: barra lateral, (cabecera móvil, contenido)
      destino(mov);
      destino(sidebarHTML());
      body.appendChild(bottomNavHTML());
    } else {
      const nav = layout === "landing" ? navLandingHTML() : navAppHTML();
      destino(nav);
      const menu = menuMovil();
      body.appendChild(menu);
      conectarMenu(nav.querySelector(".nav-toggle"), menu);
    }
    body.appendChild(pie());
    const btnMsg = document.querySelector("[data-mensajes]");
    if (btnMsg) btnMsg.addEventListener("click", abrirMensajes);
  }

  // ---------- Mensajes (modal de ejemplo) ----------
  function abrirMensajes() {
    const D = window.DEMO || {};
    const ps = (D.perfiles || []).slice(1, 4);
    const frases = ["¿Te apuntas al proyecto de branding del jueves?", "Gracias por compartir la oferta, la miro hoy mismo.", "Genial, quedamos para revisar el portfolio juntas."];
    const horas = ["10:24", "Ayer", "Lun"];
    const filas = ps.map((p, i) => '<li class="msg-item"><span class="msg-item__av">' + U.avatar(p.nombre, (p.apellido || "").split(" ")[0]) + '</span>' +
      '<div class="msg-item__txt"><strong>' + esc(p.nombre + " " + (p.apellido || "").split(" ")[0]) + "</strong><span>" + esc(frases[i]) + "</span></div>" +
      '<time class="msg-item__time">' + horas[i] + "</time>" + (i === 0 ? '<span class="msg-item__dot" aria-label="Sin leer"></span>' : "") + "</li>").join("");
    U.modal({ titulo: "Mensajes", html: '<ul class="msg-list">' + filas + '</ul><p class="msg-note">En la demo los mensajes no se envían.</p>', acciones: [{ texto: "Cerrar", tipo: "ghost", onClick: (c) => c() }] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
