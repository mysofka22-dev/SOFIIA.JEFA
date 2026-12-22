// Lógica de la página de muestra componentes.html (también sirve de ejemplo de uso de UI.*).
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const D = window.DEMO || { empresas: [], practicas: [], servicios: [] };

  // Iconos declarativos
  document.querySelectorAll("[data-i]").forEach((el) => { el.outerHTML = UI.icon(el.dataset.i, el.dataset.iClass || "icon"); });
  document.querySelectorAll("[data-i-btn]").forEach((el) => { el.innerHTML = UI.icon(el.dataset.iBtn, "icon icon--lg"); });

  // Paleta
  const pal = { primary: "#4F3BE5", "primary-soft": "#ECEAFF", "surface-tint": "#F3F1FF", text: "#14123A", muted: "#6B6A8A", success: "#1E8E5A", danger: "#D23B3B" };
  $("#swatches").innerHTML = Object.entries(pal).map(([n, c]) => '<div class="swatch"><i style="background:' + c + '"></i>' + n + "</div>").join("");

  // Guardar
  document.querySelectorAll("[data-guardar]").forEach((b) => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    UI.toast(on ? "Guardada en tus favoritas." : "Quitada de guardadas.");
  }));

  // Chips
  const sectores = (D.sectores || [{ id: "a", nombre: "Marketing" }, { id: "b", nombre: "Diseño" }]).slice(0, 7);
  UI.chips($("#chips-uno"), sectores, { alCambiar: (s) => { $("#chips-out").textContent = "Selección: " + (s || "Todos"); } });
  UI.chips($("#chips-multi"), sectores, { multiple: true });

  // Identidad
  const emp = D.empresas.slice(0, 5);
  $("#demo-id").innerHTML = emp.map((e) => UI.logo(e.nombre)).join("") +
    UI.logo("Nordkai Systems", { size: 52 }) +
    UI.avatar("Lucía", "Ferrer", { size: "sm" }) + UI.avatar("Marta", "Ruiz") + UI.avatar("Diego", "Soler", { size: "lg", label: true }) +
    UI.stamp("practicas", { size: 64, label: false }) + UI.stamp("freelance", { size: 64, label: false });
  $("#demo-icons").innerHTML = ["briefcase", "laptop", "users", "landmark", "graduation-cap", "globe"].map((n) => UI.iconBox(n)).join("") +
    '<span style="position:relative;display:inline-block;width:40px;height:40px;background:var(--primary);border-radius:10px">' + UI.sparkle(22).replace('class="sparkle"', 'class="sparkle" style="left:9px;top:9px"') + "</span>";
  $("#demo-stack").outerHTML = '<div class="row"><div class="avatar-stack">' + ["Ana Gil", "Marc Pons", "Eva Ríos", "Leo Sanz"].map((n) => UI.avatar(n.split(" ")[0], n.split(" ")[1])).join("") + '<span class="avatar-stack__more">+12</span></div><a class="btn btn--outline btn--sm" href="#">Unirme al grupo ' + UI.icon("arrow-right") + "</a></div>";

  // Filas de oferta
  $("#demo-jobs").innerHTML = D.practicas.slice(0, 3).map((p) => {
    const e = D.empresas.find((x) => x.id === p.empresaId) || { nombre: "Empresa de ejemplo" };
    return '<article class="job-row">' + UI.logo(e.nombre) +
      '<div class="job-row__body"><h3 class="job-row__title"><a class="job-row__link" href="#">' + UI.esc(p.titulo || p.puesto || "Prácticas") + "</a></h3>" +
      '<p class="job-row__org">' + UI.esc(e.nombre) + " · " + UI.esc(p.modalidad || "Remoto") + '</p><ul class="tags"><li class="tag">Marketing</li><li class="tag">Remoto</li></ul></div>' +
      '<div class="job-row__side"><span class="job-row__time">' + UI.hace(p.publicada) + '</span><div class="job-row__actions"><button class="icon-btn icon-btn--soft" type="button" aria-pressed="false" aria-label="Guardar">' + UI.icon("bookmark") + '</button><button class="btn btn--primary btn--sm" type="button">Solicitar</button></div></div></article>';
  }).join("");

  // Servicios
  $("#demo-gigs").innerHTML = D.servicios.slice(0, 3).map((s, i) =>
    '<article class="card gig-card"><span class="tag">' + UI.esc(s.categoria || "Diseño") + '</span><h3 class="gig-card__title"><a class="card__link" href="#">' + UI.esc(s.titulo || "Servicio") + "</a></h3>" +
    '<div class="gig-card__foot"><span class="gig-card__price">' + UI.euros(s.precio || s.precioDesde || 150) + '</span><span class="gig-card__time">' + UI.hace(s.publicado || s.publicada || "2026-12-20") + '</span><button class="icon-btn card__save" type="button" aria-pressed="false" aria-label="Me gusta">' + UI.icon("heart") + "</button></div></article>").join("");

  // Mosaicos
  const tiles = [["briefcase", "Buscar prácticas"], ["laptop", "Mercado de servicios freelance"], ["users", "Conectar con otros estudiantes"], ["landmark", "Encontrar colaboraciones"]];
  $("#demo-tiles").innerHTML = tiles.map((t) => '<li><a class="tile" href="#">' + UI.iconBox(t[0]) + '<span class="tile__title">' + t[1] + '</span><span class="tile__go">' + UI.icon("arrow-right") + "</span></a></li>").join("");

  // Hero y promo
  $("#demo-hero").innerHTML = '<div class="app-hero__text"><h2 class="app-hero__title">Mercado de servicios freelance</h2><p class="app-hero__lead">Ofrece tus habilidades o encuentra talento entre estudiantes.</p><button class="btn btn--primary" type="button">Publicar un proyecto ' + UI.icon("arrow-right") + '</button></div>' +
    '<div class="app-hero__art"><img src="img/ilustraciones/freelance-portatil.png" alt="" width="820" height="416">' + UI.sparkle(22).replace('class="sparkle"', 'class="sparkle" style="right:6%;top:6%"') + "</div>";
  $("#demo-promo").innerHTML = '<div><svg class="promo__crown" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true">' + window.ICONS.crown + '</svg><h3>Desbloquea tu potencial</h3><p>Accede a funciones exclusivas y aumenta tus oportunidades.</p><a class="btn btn--white btn--sm" href="#">Hazte Premium ' + UI.icon("arrow-right") + '</a></div><img class="promo__art" src="img/ilustraciones/premium-estrella.png" alt="" width="290" height="270">';

  // Vacío
  $("#demo-empty").innerHTML = UI.icon("search", "icon icon--lg empty__art") + '<h3 class="empty__title">No hay prácticas con esos filtros</h3><p class="empty__text">Prueba con otro país o quita algún filtro.</p><button class="btn btn--ghost" type="button">Borrar filtros</button>';

  // Fotos
  const f = UI.photo("hero", 0, { credit: true });
  $("#demo-blob").innerHTML = (UI.foto("hero", 0) ? '<img src="' + UI.foto("hero", 0).src + '" alt="' + UI.esc(UI.foto("hero", 0).alt) + '">' : "");
  $("#demo-strip").innerHTML = [0, 1, 2].map((i) => UI.photo("practicas", i)).join("");

  // Filtros plegables
  UI.filtrosPlegables($("#f-toggle"), $("#f-panel"));
  $("#f-aplicar").addEventListener("click", () => { UI.filtrosPlegables.contar($("#f-toggle"), 2); UI.toast("Filtros aplicados."); });

  // Formulario
  $("#demo-form").addEventListener("submit", (e) => { e.preventDefault(); if (UI.validar(e.target)) UI.toast("Solicitud guardada en este navegador."); });

  // Modal y toast
  $("#b-modal").addEventListener("click", () => {
    UI.modal({
      titulo: "Prácticas en Marketing Digital",
      html: '<dl class="facts"><div><dt>País</dt><dd>España</dd></div><div><dt>Duración</dt><dd>6 meses</dd></div></dl><p>Contenido del detalle. El formulario se conecta en <code>body</code>.</p><div class="field"><label class="field__label" for="m-msg">Mensaje</label><textarea class="field__input" id="m-msg"></textarea></div>',
      acciones: [
        { texto: "Cancelar", tipo: "ghost", onClick: (cerrar) => cerrar() },
        { texto: "Enviar solicitud", tipo: "primary", onClick: (cerrar) => { cerrar(); UI.toast("Solicitud guardada en este navegador."); } }
      ]
    });
  });
  $("#b-toast").addEventListener("click", () => UI.toast("Perfil guardado."));
  $("#b-toast-err").addEventListener("click", () => UI.toast("No se pudo guardar.", "error"));

  UI.tabs($("#demo-tabs"));
})();
