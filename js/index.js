// Portada de UniLink: mosaicos, destellos y bloques destacados con datos de ejemplo.
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const D = window.DEMO || {};
  const esc = UI.esc;
  const MODALIDAD = { remoto: "Remoto", hibrido: "Híbrido", presencial: "Presencial" };
  const SECTOR = {}; (D.sectores || []).forEach((s) => { SECTOR[s.id] = s.nombre; });
  const CATEG = {}; (D.categoriasFreelance || []).forEach((c) => { CATEG[c.id] = c.nombre; });
  const PAIS = {}; (D.paises || []).forEach((p) => { PAIS[p.id] = p.nombre; });
  const TIPO_INT = { erasmus: "Erasmus+", "practicas-internacionales": "Prácticas internacionales", intercambio: "Intercambio", "empleo-remoto": "Empleo remoto", competicion: "Competición", beca: "Beca", movilidad: "Movilidad" };

  // Iconos declarativos
  document.querySelectorAll("[data-i]").forEach((el) => { el.outerHTML = UI.icon(el.dataset.i, el.dataset.iClass || "icon"); });
  const crown = $("#promo-crown"); if (crown) crown.outerHTML = '<span class="promo__crown">' + UI.iconColor("premium", 40) + "</span>";

  // Destellos
  const sp = (id, size, css) => { const el = $(id); if (el) el.outerHTML = UI.sparkle(size).replace('class="sparkle"', 'class="sparkle" style="' + css + '"'); };
  sp("#sp1", 30, "right:4%;top:4%");
  sp("#sp2", 16, "left:6%;top:44%");
  sp("#sp3", 14, "right:24%;bottom:8%");

  // Texto sin cifra inventada
  const n = (D.perfiles || []).length;
  $("#hero-note").textContent = n ? "Ya hay " + n + " perfiles de ejemplo para que lo veas por dentro." : "";

  // Mosaicos
  const tiles = [["practicas", "Prácticas profesionales", "practicas.html"], ["freelance", "Freelance Marketplace", "freelance.html"], ["comunidad", "Conecta con otros estudiantes", "socios.html"], ["colaboraciones", "Encuentra colaboraciones", "socios.html"]];
  $("#home-tiles").innerHTML = tiles.map((t) => '<li><a class="tile tile--center" href="' + t[2] + '">' + '<span class="tile__ico">' + UI.iconColor(t[0], 56) + '</span><span class="tile__title">' + esc(t[1]) + "</span></a></li>").join("");

  // Foto en mancha
  const fh = UI.foto("hero", 0);
  $("#home-blob").innerHTML = fh ? '<img src="' + esc(fh.src) + '" alt="' + esc(fh.alt) + '">' : "";

  // Prácticas
  const empresa = (id) => (D.empresas || []).find((e) => e.id === id) || { nombre: "Empresa de ejemplo" };
  $("#home-jobs").innerHTML = (D.practicas || []).slice(0, 4).map((p) => {
    const e = empresa(p.empresaId);
    const href = "practicas.html#" + encodeURIComponent(p.id);
    return '<article class="job-row">' + UI.logo(e.nombre) +
      '<div class="job-row__body"><h3 class="job-row__title"><a class="job-row__link" href="' + href + '">' + esc(p.titulo) + "</a></h3>" +
      '<p class="job-row__org">' + esc(e.nombre) + " · " + esc(MODALIDAD[p.modalidad] || p.modalidad || "") + (p.ciudad ? ", " + esc(p.ciudad) : "") + "</p>" +
      '<ul class="tags"><li class="tag">' + esc(SECTOR[p.sector] || "Prácticas") + '</li><li class="tag">' + esc(MODALIDAD[p.modalidad] || "") + "</li></ul></div>" +
      '<div class="job-row__side"><span class="job-row__time">' + esc(UI.hace(p.publicada)) + '</span><div class="job-row__actions"><button class="icon-btn icon-btn--soft" type="button" data-guardar aria-pressed="false" aria-label="Guardar práctica">' + UI.icon("bookmark") + '</button><a class="btn btn--primary btn--sm" href="' + href + '">Solicitar</a></div></div></article>';
  }).join("");

  // Servicios freelance
  $("#home-gigs").innerHTML = (D.servicios || []).slice(0, 3).map((s) =>
    '<article class="card gig-card"><span class="tag">' + esc(CATEG[s.categoria] || "Servicio") + '</span><h3 class="gig-card__title"><a class="card__link" href="freelance.html#' + encodeURIComponent(s.id) + '">' + esc(s.titulo) + "</a></h3>" +
    '<div class="gig-card__foot"><span class="gig-card__price">' + UI.euros(s.precioDesde) + '</span><span class="gig-card__time">' + esc(s.plazoDias) + ' días</span><button class="icon-btn card__save" type="button" data-guardar aria-pressed="false" aria-label="Me gusta">' + UI.icon("heart") + "</button></div></article>").join("");

  // Socios
  $("#home-socios").innerHTML = (D.socios || []).slice(0, 3).map((a) => {
    const href = "socios.html#" + encodeURIComponent(a.id);
    return '<article class="card socio-card"><span class="tag">' + esc(a.tipo === "busco-socio" ? "Busca socio" : "Ofrece colaborar") + '</span>' +
      '<h3 class="socio-card__title"><a class="card__link" href="' + href + '">' + esc(a.titulo) + "</a></h3>" +
      '<p class="socio-card__text">' + esc(a.descripcion) + "</p>" +
      '<p class="socio-card__meta">' + esc(a.ciudad) + (a.remoto ? " · Remoto posible" : "") + " · " + esc(a.dedicacion) + "</p>" +
      '<div class="socio-card__foot"><span class="gig-card__time">' + esc(UI.hace(a.publicada)) + '</span><a class="btn btn--outline btn--sm" href="' + href + '">Ver anuncio ' + UI.icon("arrow-right") + "</a></div></article>";
  }).join("");

  // Internacional: una oferta por tarjeta con la foto del país (Lisboa, Países Bajos, Alemania)
  const sel = [["i2", 0], ["i4", 1], ["i1", 3]];
  $("#home-int").innerHTML = sel.map(([id, fi]) => {
    const o = (D.internacional || []).find((x) => x.id === id); const f = o && ((window.FOTOS && FOTOS.internacional) || []).find((x) => x.ciudad === o.ciudad) || UI.foto("internacional", fi);
    if (!o) return "";
    const href = "internacional.html#" + encodeURIComponent(o.id);
    return '<article class="card int-card">' + (f ? '<div class="int-card__img"><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '"></div>' : "") +
      '<div class="int-card__body"><span class="tag">' + esc(TIPO_INT[o.tipo] || "Internacional") + '</span><h3 class="int-card__title"><a class="card__link" href="' + href + '">' + esc(o.titulo) + "</a></h3>" +
      '<p class="int-card__meta">' + esc(o.ciudad || "") + (PAIS[o.pais] ? ", " + esc(PAIS[o.pais]) : "") + " · " + esc(o.duracion || "") + "</p>" +
      '<div class="int-card__foot"><span>' + esc(UI.plazo(o.plazo)) + '</span><span class="link-arrow">Ver más ' + UI.icon("arrow-right") + "</span></div></div></article>";
  }).join("");

  // Foto de empresas
  const fe = UI.foto("practicas", 1);
  $("#home-b2b-photo").innerHTML = fe ? '<img src="' + esc(fe.src) + '" alt="' + esc(fe.alt) + '">' : "";

  // Banda de perfil: cohete de color con destellos
  const rk = $("#promo-rocket");
  if (rk) rk.innerHTML = '<span class="promo__halo"></span>' + UI.iconColor("cohete", 128) + UI.sparkle(22).replace('class="sparkle"', 'class="sparkle" style="right:6%;top:4%"') + UI.sparkle(14).replace('class="sparkle"', 'class="sparkle" style="left:8%;bottom:14%"');

  // Guardar / me gusta
  document.querySelectorAll("[data-guardar]").forEach((b) => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    UI.toast(on ? "Guardado en este navegador." : "Quitado de guardados.");
  }));
})();
