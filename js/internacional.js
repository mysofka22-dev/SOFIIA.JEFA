// Oportunidades internacionales. Datos: DEMO.internacional. Guardado: favoritos-internacional.
(function () {
  "use strict";
  const CLAVE = "favoritos-internacional";
  const TIPOS = [
    { id: "erasmus", nombre: "Erasmus" },
    { id: "practicas-internacionales", nombre: "Prácticas internacionales" },
    { id: "intercambio", nombre: "Intercambio" },
    { id: "empleo-remoto", nombre: "Empleo remoto" },
    { id: "competicion", nombre: "Competición" },
    { id: "beca", nombre: "Beca" },
    { id: "movilidad", nombre: "Movilidad" }
  ];
  const NOMBRE_TIPO = Object.fromEntries(TIPOS.map((t) => [t.id, t.nombre]));
  const PAISES = Object.fromEntries(DEMO.paises.map((p) => [p.id, p.nombre]));
  const $ = (s) => document.querySelector(s);
  const quitar = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const esc = UI.esc;
  const tr = (t) => (window.IDIOMAS ? window.IDIOMAS.t(t) : t);
  const idioma = () => (window.IDIOMAS ? window.IDIOMAS.actual() : "es");

  const estado = { tipo: "", pais: "", orden: "plazo", guardadas: false };
  const datos = DEMO.internacional.slice();

  // Fotos: la de la ciudad si la hay; si no, la genérica que lleve más tiempo sin salir.
  // Se reparten según el orden en pantalla, para que no salgan iguales seguidas.
  const SEPARACION = 6;
  const asignadas = new Map();
  function repartirFotos(lista) {
    const fotos = (window.FOTOS && FOTOS.internacional) || [];
    const genericas = fotos.filter((f) => !f.ciudad).concat(["hero", "universidades", "practicas", "socios"].flatMap((c) => (window.FOTOS && FOTOS[c]) || []));
    const ultima = new Map();
    const hace = (f) => (ultima.has(f.src) ? ultima.get(f.src) : -1000);
    lista.forEach((x, i) => {
      let f = x.ciudad && fotos.find((o) => o.ciudad && quitar(o.ciudad) === quitar(x.ciudad));
      if (!f || i - hace(f) < SEPARACION) f = genericas.reduce((a, b) => (hace(b) < hace(a) ? b : a), genericas[0]);
      if (!f) return;
      ultima.set(f.src, i);
      asignadas.set(x.id, f);
    });
  }
  const lugar = (it) => [it.ciudad === PAISES[it.pais] ? "" : it.ciudad, PAISES[it.pais]].filter(Boolean).join(", ") || "A distancia";
  function dias(iso) {
    const d = new Date(iso + "T12:00:00"), h = new Date(CONFIG.hoy + "T12:00:00");
    return Math.round((d - h) / 864e5);
  }

  function collage() {
    const lista = (window.FOTOS && FOTOS.internacional) || [];
    const orden = [0, 3, 4].map((i) => lista[i % lista.length]).filter(Boolean);
    const el = $("#in-collage");
    el.innerHTML = orden.map((f) => '<figure><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" loading="eager"></figure>').join("") +
      UI.sparkle(26).replace('class="sparkle"', 'class="sparkle" style="right:2%;bottom:6%;z-index:5"') +
      UI.sparkle(16).replace('class="sparkle"', 'class="sparkle" style="left:2%;top:0;z-index:5"') +
      UI.sparkle(14).replace('class="sparkle"', 'class="sparkle" style="left:46%;top:-6px;z-index:5"');
  }

  function filtrar() {
    let r = datos.filter((x) => (!estado.tipo || x.tipo === estado.tipo) && (!estado.pais || x.pais === estado.pais) &&
      (!estado.guardadas || Store.has(CLAVE, x.id)));
    r.sort((a, b) => estado.orden === "titulo" ? tr(a.titulo).localeCompare(tr(b.titulo), idioma()) : a.plazo.localeCompare(b.plazo));
    return r;
  }

  function tarjeta(x) {
    const f = asignadas.get(x.id);
    const guardada = Store.has(CLAVE, x.id);
    const d = dias(x.plazo);
    const plazoCls = d >= 0 && d <= 45 ? " in-plazo--urgente" : "";
    return '<li class="card in-card" data-id="' + esc(x.id) + '">' +
      (f ? '<div class="card__media"><img src="' + esc(f.src) + '" alt="" loading="lazy"></div>' : "") +
      '<div class="in-card__head"><span class="tag">' + esc(NOMBRE_TIPO[x.tipo] || x.tipo) + "</span>" +
      '<button class="icon-btn in-card__save" type="button" data-guardar="' + esc(x.id) + '" aria-pressed="' + guardada + '" aria-label="Guardar: ' + esc(x.titulo) + '">' + UI.icon("bookmark") + "</button></div>" +
      '<h3 class="in-card__title"><button type="button" data-abrir="' + esc(x.id) + '">' + esc(x.titulo) + "</button></h3>" +
      '<p class="in-card__meta">' + esc(x.organizacion) + "<br>" + esc(lugar(x)) + "</p>" +
      '<div class="in-card__foot"><span class="in-plazo' + plazoCls + '">' + UI.icon("calendar") + esc(UI.plazo(x.plazo)) + "</span>" +
      (x.dotacion ? '<span class="in-dot">' + esc(x.dotacion) + "</span>" : "") + "</div></li>";
  }

  function contarGuardadas() { $("#in-guardadas").textContent = "Guardadas (" + datos.filter((x) => Store.has(CLAVE, x.id)).length + ")"; }

  // Se enseñan de 24 en 24; al cambiar un filtro se vuelve al principio.
  const TANDA = 24;
  let tope = TANDA;
  // modo: "mas" enseña otra tanda, "igual" repinta sin perder lo ya visto, nada vuelve al principio.
  function pintar(modo) {
    if (modo === "mas") tope += TANDA; else if (modo !== "igual") tope = TANDA;
    const r = filtrar();
    repartirFotos(r);
    const sinGuardadas = estado.guardadas && !datos.some((x) => Store.has(CLAVE, x.id));
    $("#in-lista").innerHTML = r.length ? r.slice(0, tope).map(tarjeta).join("") :
      '<li class="empty" role="status"><p><strong>No hay nada con esos filtros.</strong></p><p class="muted">' + (sinGuardadas ? "Aún no has guardado ninguna oportunidad." : "Prueba con otro tipo o país.") + "</p></li>";
    $("#in-n").textContent = r.length + (r.length === 1 ? " oportunidad" : " oportunidades");
    $("#in-mas").hidden = r.length <= tope;
    contarGuardadas();
  }

  // Guarda o quita y actualiza el marcador de su tarjeta. Devuelve el botón que debe quedarse con el foco.
  function alternar(id) {
    const on = Store.toggle(CLAVE, id);
    UI.toast(on ? "Guardada en tu lista." : "Quitada de tu lista.");
    const sel = '#in-lista [data-guardar="' + id + '"]';
    let boton = $(sel);
    if (estado.guardadas) {
      const pos = [...document.querySelectorAll("#in-lista [data-guardar]")].indexOf(boton);
      pintar("igual");
      const resto = document.querySelectorAll("#in-lista [data-guardar]");
      boton = $(sel) || resto[Math.min(Math.max(pos, 0), resto.length - 1)] || $("#in-guardadas");
    } else {
      if (boton) boton.setAttribute("aria-pressed", on);
      contarGuardadas();
    }
    return boton;
  }

  function detalle(id) {
    const x = datos.find((d) => d.id === id);
    if (!x) return;
    if (!asignadas.has(id)) repartirFotos(filtrar().concat(x));
    const f = asignadas.get(id);
    const html = (f ? '<img class="in-modal-img" src="' + esc(f.src) + '" alt="">' : "") +
      '<ul class="tags" style="margin-bottom:12px"><li class="tag">' + esc(NOMBRE_TIPO[x.tipo]) + "</li></ul>" +
      '<p class="muted" style="margin-top:0">' + esc(x.organizacion) + " · " + esc(lugar(x)) + "</p>" +
      '<dl class="facts"><div><dt>Plazo</dt><dd>' + esc(UI.fecha(x.plazo)) + " (" + esc(UI.plazo(x.plazo)) + ")</dd></div>" +
      "<div><dt>Duración</dt><dd>" + esc(x.duracion) + "</dd></div>" +
      (x.dotacion ? "<div><dt>Dotación</dt><dd>" + esc(x.dotacion) + "</dd></div>" : "") +
      "<div><dt>Dirigido a</dt><dd>" + esc(x.dirigidoA) + "</dd></div></dl>" +
      "<p>" + esc(x.descripcion) + "</p><h3>Requisitos</h3>" +
      '<ul class="in-modal-list">' + (x.requisitos || []).map((r) => "<li>" + esc(r) + "</li>").join("") + "</ul>" +
      '<p class="muted" style="font-size:var(--fs-sm)">Oportunidad de ejemplo de la versión de demostración.</p>';
    UI.modal({
      titulo: x.titulo, html, seccion: "internacional",
      acciones: [
        { texto: "Cerrar", tipo: "ghost", onClick: (c) => c() },
        { texto: Store.has(CLAVE, id) ? "Quitar de mi lista" : "Guardar en mi lista", tipo: "primary", onClick: (c) => {
          c();
          const b = alternar(id);
          // Si la tarjeta se ha repintado, el foco se pone a mano.
          if (estado.guardadas && b) setTimeout(() => b.focus(), 0);
        } }
      ]
    });
  }

  // Países en orden alfabético del idioma elegido.
  function paises() {
    const sp = $("#in-pais");
    const usados = new Set(datos.map((d) => d.pais));
    const lista = DEMO.paises.filter((p) => usados.has(p.id)).sort((a, b) => tr(a.nombre).localeCompare(tr(b.nombre), idioma()));
    sp.innerHTML = '<option value="">Todos los países</option>' + lista.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.nombre) + "</option>").join("");
    sp.value = estado.pais;
  }

  function iniciar() {
    collage();
    document.querySelectorAll("[data-i]").forEach((e) => { e.innerHTML = UI.icon(e.dataset.i); });
    UI.chips($("#in-chips"), TIPOS, { alCambiar: (v) => { estado.tipo = v; pintar(); } });
    paises();
    $("#in-pais").addEventListener("change", (e) => { estado.pais = e.target.value; pintar(); });
    document.addEventListener("idioma", () => { paises(); pintar("igual"); });
    $("#in-orden").addEventListener("change", (e) => { estado.orden = e.target.value; pintar(); });
    $("#in-guardadas").addEventListener("click", (e) => {
      estado.guardadas = !estado.guardadas;
      e.currentTarget.setAttribute("aria-pressed", estado.guardadas);
      pintar();
    });
    $("#in-lista").addEventListener("click", (e) => {
      const g = e.target.closest("[data-guardar]");
      if (g) { const b = alternar(g.dataset.guardar); if (b && b !== g) b.focus(); return; }
      const a = e.target.closest("[data-abrir]");
      const li = e.target.closest(".in-card");
      if (a) detalle(a.dataset.abrir); else if (li) detalle(li.dataset.id);
    });
    $("#in-mas").addEventListener("click", () => {
      const n = tope; pintar("mas");
      const sig = document.querySelectorAll("#in-lista [data-abrir]")[n]; if (sig) sig.focus();
    });
    pintar();
    abrirDesdeHash();
    window.addEventListener("hashchange", abrirDesdeHash);
  }
  function abrirDesdeHash() {
    const id = decodeURIComponent((location.hash || "").slice(1));
    if (id && datos.some((d) => d.id === id)) detalle(id);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
