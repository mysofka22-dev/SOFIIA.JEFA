// practicas.html — listado, filtros, detalle y solicitud
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const FAV = "favoritos-practicas";
  const MODALIDAD = { remoto: "Remoto", presencial: "Presencial", hibrido: "Híbrido" };
  const JORNADA = { completa: "Jornada completa", parcial: "Media jornada" };
  const pais = (id) => (DEMO.paises.find((p) => p.id === id) || {}).nombre || "";
  const sector = (id) => (DEMO.sectores.find((s) => s.id === id) || {}).nombre || "";

  document.querySelectorAll("[data-i]").forEach((el) => { el.outerHTML = UI.icon(el.dataset.i, el.dataset.iClass || "icon"); });

  const refs = {
    lista: $("#pr-lista"), vacio: $("#pr-vacio"), count: $("#pr-count"), q: $("#pr-q"),
    pais: $("#pr-pais"), sector: $("#pr-sector"), dur: $("#pr-dur"), rem: $("#pr-rem"),
    orden: $("#pr-orden"), toggle: $("#pr-toggle"), panel: $("#pr-filtros"),
    chipT: $("#pr-chip-todas"), chipG: $("#pr-chip-guardadas"),
  };
  const tipos = Array.from(document.querySelectorAll('input[name="tipo"]'));
  let soloGuardadas = false;

  // ---------- datos ----------
  function todas() {
    const propias = Store.list("ofertas-empresa").map((o) => Object.assign({}, o, { _propia: true })).reverse();
    return propias.concat(DEMO.practicas);
  }
  function empresaDe(p) {
    const e = DEMO.empresas.find((x) => x.id === p.empresaId);
    return e ? e.nombre : p.empresa || p.empresaNombre || "Tu empresa";
  }
  const fechaPub = (p) => p.publicada || (p.creado ? String(p.creado).slice(0, 10) : CONFIG.hoy);
  const solicitada = (id) => Store.list("solicitudes").some((s) => s.practicaId === id);
  const cerrada = (p) => !!p.plazo && p.plazo < CONFIG.hoy;
  const tr = (texto) => (window.IDIOMAS ? IDIOMAS.t(texto) : texto);
  const nombrePais = (id) => (id && window.IDIOMAS ? IDIOMAS.pais(id) : pais(id));
  const idioma = () => (window.IDIOMAS ? IDIOMAS.actual() : "es");
  const llano = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Lo que escribe la persona en su oferta no se traduce
  const tuyo = (p) => (p._propia ? " data-sin-traducir" : "");
  // Las ofertas propias se fechan con la hora real; las de ejemplo, con la fecha de referencia
  function antiguedad(p) {
    if (!p._propia || !p.creado) return UI.hace(fechaPub(p));
    const h = Math.floor((Date.now() - new Date(p.creado)) / 3600000);
    return h < 1 ? "Ahora mismo" : h < 24 ? "Hace " + h + "h" : "Hace " + Math.floor(h / 24) + "d";
  }

  // ---------- filtros ----------
  function pintarPaises() {
    const elegido = refs.pais.value;
    const lista = DEMO.paises.map((p) => ({ id: p.id, nombre: nombrePais(p.id) })).sort((a, b) => a.nombre.localeCompare(b.nombre, idioma()));
    refs.pais.innerHTML = '<option value="">Todos los países</option>' + lista.map((p) => '<option value="' + UI.esc(p.id) + '">' + UI.esc(p.nombre) + "</option>").join("");
    refs.pais.value = elegido;
  }
  let delPanel = null; // búsqueda que llega en ?q=, para mostrarla en el idioma elegido
  function init() {
    pintarPaises();
    refs.sector.innerHTML = '<option value="">Todos los sectores</option>' + DEMO.sectores.map((s) => '<option value="' + UI.esc(s.id) + '">' + UI.esc(s.nombre) + "</option>").join("");
    UI.filtrosPlegables(refs.toggle, refs.panel);
    const q = new URLSearchParams(location.search).get("q");
    if (q) { refs.q.value = tr(q); delPanel = { original: q, puesto: refs.q.value }; }
  }
  function modalidadesMarcadas() { return tipos.filter((t) => t.checked && t.value !== "todas").map((t) => t.value); }
  function filtrosActivos() {
    let n = modalidadesMarcadas().length;
    if (refs.pais.value) n++;
    if (refs.sector.value) n++;
    if (refs.dur.value) n++;
    if (refs.rem.checked) n++;
    return n;
  }
  function pasa(p) {
    const mods = modalidadesMarcadas();
    if (mods.length && !mods.includes(p.modalidad)) return false;
    if (refs.pais.value && p.pais !== refs.pais.value) return false;
    if (refs.sector.value && p.sector !== refs.sector.value) return false;
    if (refs.rem.checked && !p.remunerada) return false;
    if (refs.dur.value) {
      const [a, b] = refs.dur.value.split("-").map(Number);
      const d = Number(p.duracionMeses) || 0;
      if (d < a || d > b) return false;
    }
    if (soloGuardadas && !Store.has(FAV, p.id)) return false;
    const q = llano(refs.q.value.trim());
    if (q) {
      const campos = [p.titulo, sector(p.sector), p.ciudad, MODALIDAD[p.modalidad]].filter(Boolean);
      const txt = llano(campos.concat(campos.map(tr), empresaDe(p), pais(p.pais), nombrePais(p.pais)).join(" "));
      if (!q.split(/\s+/).every((w) => txt.includes(w))) return false;
    }
    return true;
  }
  function ordenar(arr) {
    const o = refs.orden.value;
    const propias = arr.filter((p) => p._propia), resto = arr.filter((p) => !p._propia);
    const hoy = CONFIG.hoy;
    if (o === "recientes") resto.sort((a, b) => fechaPub(b).localeCompare(fechaPub(a)));
    else if (o === "plazo") resto.sort((a, b) => {
      const pa = (a.plazo || "9999") < hoy, pb = (b.plazo || "9999") < hoy;
      if (pa !== pb) return pa ? 1 : -1;
      return (a.plazo || "9999").localeCompare(b.plazo || "9999");
    });
    else if (o === "ayuda") resto.sort((a, b) => (b.ayudaMensual || 0) - (a.ayudaMensual || 0));
    return propias.concat(resto);
  }

  // ---------- pintado ----------
  function fila(p) {
    const emp = empresaDe(p), guardada = Store.has(FAV, p.id), hecha = solicitada(p.id), propia = tuyo(p);
    const tags = [sector(p.sector), MODALIDAD[p.modalidad]].filter(Boolean).map((t) => '<li class="tag">' + UI.esc(t) + "</li>").join("");
    return '<li class="job-row" data-id="' + UI.esc(p.id) + '">' + UI.logo(emp) +
      '<div class="job-row__body"><h3 class="job-row__title"><a class="job-row__link" href="#' + UI.esc(p.id) + '" data-abrir="' + UI.esc(p.id) + '"' + propia + ">" + UI.esc(p.titulo) + "</a>" +
      (p._propia ? ' <span class="tag tag--solid pr-own">Tuya</span>' : "") + "</h3>" +
      '<p class="job-row__org"><span' + propia + ">" + UI.esc(emp) + "</span> · <span>" + UI.esc(MODALIDAD[p.modalidad] || "") + '</span></p><ul class="tags">' + tags + "</ul></div>" +
      '<div class="job-row__side"><span class="job-row__time">' + UI.esc(antiguedad(p)) + '</span><div class="job-row__actions">' +
      '<button class="icon-btn icon-btn--soft" type="button" data-guardar="' + UI.esc(p.id) + '" aria-pressed="' + guardada + '" aria-label="' + (guardada ? "Quitar de guardadas" : "Guardar") + ': ' + UI.esc(p.titulo) + '">' + UI.icon("bookmark") + "</button>" +
      (hecha ? '<span class="pr-done">' + UI.icon("check") + "Solicitada</span>"
             : cerrada(p) ? '<span class="pr-closed">Plazo cerrado</span>'
             : '<button class="btn btn--primary btn--sm" type="button" data-solicitar="' + UI.esc(p.id) + '" aria-label="Solicitar: ' + UI.esc(p.titulo) + '">Solicitar</button>') +
      "</div></div></li>";
  }
  function pintar() {
    const todo = todas();
    const res = ordenar(todo.filter(pasa));
    const nGuard = todo.filter((p) => Store.has(FAV, p.id)).length;
    refs.chipG.textContent = "Guardadas (" + nGuard + ")";
    UI.filtrosPlegables.contar(refs.toggle, filtrosActivos());
    refs.count.textContent = res.length === 1 ? "1 resultado" : res.length + " resultados";
    refs.lista.innerHTML = res.map(fila).join("");
    refs.lista.hidden = !res.length;
    refs.vacio.hidden = !!res.length;
    if (!res.length) {
      const g = soloGuardadas && !filtrosActivos() && !refs.q.value.trim();
      const sinPais = !soloGuardadas && refs.pais.value && !todo.some((p) => p.pais === refs.pais.value);
      if (sinPais) refs.vacio.innerHTML = UI.icon("search", "icon icon--lg empty__art") +
        '<h3 class="empty__title">' + UI.esc("Todavía no hay prácticas de ejemplo en " + pais(refs.pais.value)) + "</h3>" +
        '<p class="empty__text">En Internacional tienes ofertas de ejemplo de todos los países de Europa.</p>' +
        '<a class="btn btn--primary" href="internacional.html">Ver ofertas en Internacional</a> ' +
        '<button class="btn btn--ghost" type="button" id="pr-borrar">Borrar filtros</button>';
      else refs.vacio.innerHTML = UI.icon("search", "icon icon--lg empty__art") +
        '<h3 class="empty__title">' + (g ? "Aún no has guardado ninguna práctica" : "No hay prácticas con esos filtros") + "</h3>" +
        '<p class="empty__text">' + (g ? "Pulsa el marcador de una oferta para guardarla y la verás aquí." : "Prueba con otro país o sector, o quita algún filtro.") + "</p>" +
        '<button class="btn btn--ghost" type="button" id="pr-borrar">' + (g ? "Ver todas" : "Borrar filtros") + "</button>";
      $("#pr-borrar").addEventListener("click", borrar);
    }
  }
  function borrar() {
    tipos.forEach((t) => { t.checked = t.value === "todas"; });
    refs.pais.value = ""; refs.sector.value = ""; refs.dur.value = ""; refs.rem.checked = false; refs.q.value = "";
    poner(false);
    pintar();
  }
  function poner(g) {
    soloGuardadas = g;
    refs.chipT.setAttribute("aria-pressed", String(!g));
    refs.chipG.setAttribute("aria-pressed", String(g));
  }

  // ---------- modales ----------
  const buscar = (id) => todas().find((p) => p.id === id);

  function detalle(id) {
    const p = buscar(id); if (!p) return;
    const emp = empresaDe(p), e = DEMO.empresas.find((x) => x.id === p.empresaId);
    const ciudad = p.ciudad || (e && e.ciudad);
    const lugar = [ciudad && "<span" + tuyo(p) + ">" + UI.esc(ciudad) + "</span>", "<span>" + UI.esc(pais(p.pais || (e && e.pais))) + "</span>"].filter(Boolean).join(", ");
    const ayuda = p.remunerada ? UI.euros(p.ayudaMensual) + " al mes" : "No remunerada";
    const lista = (a) => (a && a.length ? '<ul class="pr-list"' + tuyo(p) + ">" + a.map((x) => "<li>" + UI.esc(x) + "</li>").join("") + "</ul>" : "");
    const html =
      '<div class="pr-head">' + UI.logo(emp) + '<div><p class="pr-head__name"' + tuyo(p) + ">" + UI.esc(emp) + '</p><p class="pr-head__loc">' + lugar + "</p></div></div>" +
      '<dl class="facts">' +
      "<div><dt>Modalidad</dt><dd>" + UI.esc(MODALIDAD[p.modalidad] || "") + "</dd></div>" +
      "<div><dt>Duración</dt><dd>" + (p.duracionMeses ? UI.esc(p.duracionMeses + (p.duracionMeses === 1 ? " mes" : " meses")) : "A convenir") + "</dd></div>" +
      "<div><dt>Jornada</dt><dd>" + UI.esc(JORNADA[p.jornada] || "A convenir") + "</dd></div>" +
      "<div><dt>Ayuda</dt><dd>" + UI.esc(ayuda) + "</dd></div>" +
      "<div><dt>Plazo</dt><dd>" + (p.plazo ? UI.esc(UI.plazo(p.plazo)) : "Abierto") + "</dd></div>" +
      "<div><dt>Idiomas</dt><dd>" + ((p.idiomas || []).length ? "<span" + tuyo(p) + ">" + UI.esc(p.idiomas.join(", ")) + "</span>" : "No se piden") + "</dd></div></dl>" +
      (p.descripcion ? '<h3 class="pr-sec">Sobre la práctica</h3><p' + tuyo(p) + ">" + UI.esc(p.descripcion) + "</p>" : "") +
      (p.tareas && p.tareas.length ? '<h3 class="pr-sec">Tareas</h3>' + lista(p.tareas) : "") +
      (p.requisitos && p.requisitos.length ? '<h3 class="pr-sec">Requisitos</h3>' + lista(p.requisitos) : "") +
      (e && e.descripcion ? '<h3 class="pr-sec">Sobre la empresa</h3><p>' + UI.esc(e.descripcion) + "</p>" : "");
    const g = Store.has(FAV, id);
    const acciones = [{ texto: g ? "Quitar de guardadas" : "Guardar", tipo: "ghost", onClick: (c) => { c(); alternar(id); enfocar(id, "[data-guardar]"); } }];
    if (solicitada(id)) acciones.push({ texto: "Ya la has solicitada", tipo: "ghost", onClick: (c) => c() });
    else if (!cerrada(p)) acciones.push({ texto: "Solicitar", tipo: "primary", onClick: () => formulario(id) });
    ventana(p, { html, acciones });
  }

  // Ventana común: protege el título propio y, al cerrar, quita el #id para que el mismo enlace vuelva a abrirla
  function ventana(p, op, prefijo) {
    const nombre = p._propia || !prefijo ? p.titulo : tr(p.titulo);
    const m = UI.modal(Object.assign({ seccion: "practicas" }, op, { titulo: prefijo ? tr(prefijo) + ": " + nombre : p.titulo }));
    m.dialog.querySelector(".modal__title").toggleAttribute("data-sin-traducir", !!(p._propia || prefijo));
    if (!m.dialog.dataset.pr) {
      m.dialog.dataset.pr = "1";
      m.dialog.addEventListener("close", () => { if (location.hash && !m.dialog.open) history.replaceState(null, "", location.pathname + location.search); });
    }
    return m;
  }

  function formulario(id) {
    const p = buscar(id); if (!p || solicitada(id) || cerrada(p)) return;
    const sinPerfil = !Store.get("perfil");
    const html =
      '<p class="pr-resumen"><span' + tuyo(p) + ">" + UI.esc(empresaDe(p)) + "</span> · <span>" + UI.esc(MODALIDAD[p.modalidad] || "") + "</span></p>" +
      (sinPerfil ? '<p class="pr-note">Aún no has creado tu perfil. Puedes continuar con la demo, pero las empresas lo verán mejor con él: <a href="perfil.html">crea tu perfil</a>.</p>' : "") +
      '<form id="pr-form-sol" novalidate>' +
      '<div class="field"><label class="field__label" for="sol-msg">Mensaje para la empresa <span class="field__req" aria-hidden="true">*</span></label><textarea class="field__input" id="sol-msg" name="mensaje" required minlength="20" data-error="Cuéntales en unas líneas (mínimo 20 caracteres) por qué te interesa."></textarea></div>' +
      '<div class="field field--file"><label class="field__label" for="sol-cv">CV <span class="field__req" aria-hidden="true">*</span></label><div class="pr-file"><input id="sol-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required data-error="Adjunta tu CV en PDF o Word."><span class="pr-file__btn" aria-hidden="true">Elegir archivo</span><span class="pr-file__name" aria-live="polite">Ningún archivo elegido</span></div><p class="field__hint">En esta demo solo se guarda el nombre del archivo en tu navegador.</p></div>' +
      '<label class="check"><input type="checkbox" name="Consentimiento" required data-error="Acepta para poder enviar la solicitud."> Acepto que la empresa vea mi solicitud (es una demostración).</label>' +
      "</form>";
    const m = ventana(p, {
      html,
      acciones: [
        { texto: "Volver", tipo: "ghost", onClick: () => detalle(id) },
        { texto: "Enviar solicitud", tipo: "primary", onClick: () => enviar() },
      ],
    }, "Solicitar");
    const form = m.body.querySelector("form");
    const cv = form.elements.cv, nombre = form.querySelector(".pr-file__name");
    cv.addEventListener("change", () => {
      const f = cv.files[0], vale = !!f && /\.(pdf|docx?)$/i.test(f.name);
      if (f && !vale) { cv.value = ""; UI.toast("Adjunta tu CV en PDF o Word.", "error"); }
      nombre.toggleAttribute("data-sin-traducir", vale);
      nombre.textContent = vale ? f.name : "Ningún archivo elegido";
    });
    form.addEventListener("submit", (e) => { e.preventDefault(); enviar(); });
    function enviar() {
      if (solicitada(id) || !UI.validar(form)) return;
      const f = cv.files[0];
      Store.push("solicitudes", { practicaId: id, mensaje: form.elements.mensaje.value.trim(), cvNombre: f ? f.name : "" });
      m.cerrar();
      UI.toast("Solicitud enviada a " + empresaDe(p) + ".", "success");
      pintar();
      enfocar(id);
    }
  }

  // La lista se repinta: devolvemos el foco a la fila de la oferta
  function enfocar(id, selector) {
    const fila = refs.lista.querySelector('.job-row[data-id="' + CSS.escape(id) + '"]');
    const destino = fila && fila.querySelector(selector || ".job-row__link");
    if (destino) destino.focus();
  }

  function alternar(id) {
    const ahora = Store.toggle(FAV, id);
    UI.toast(ahora ? "Práctica guardada." : "Quitada de guardadas.", "success");
    pintar();
    return ahora;
  }

  // ---------- eventos ----------
  refs.lista.addEventListener("click", (e) => {
    const g = e.target.closest("[data-guardar]");
    if (g) { alternar(g.dataset.guardar); const nuevo = refs.lista.querySelector('[data-guardar="' + CSS.escape(g.dataset.guardar) + '"]'); if (nuevo) nuevo.focus(); return; }
    const s = e.target.closest("[data-solicitar]");
    if (s) { formulario(s.dataset.solicitar); return; }
    const a = e.target.closest("[data-abrir]");
    if (a) { e.preventDefault(); detalle(a.dataset.abrir); }
  });
  // Clic en cualquier parte de la fila (el enlace cubre la fila con ::after; esto cubre también el logo y los huecos)
  refs.lista.addEventListener("click", (e) => {
    if (e.target.closest("button, a, .pr-done")) return;
    const li = e.target.closest(".job-row");
    if (li) detalle(li.dataset.id);
  });
  tipos.forEach((t) => t.addEventListener("change", () => {
    if (t.value === "todas") { if (t.checked) tipos.forEach((o) => { if (o !== t) o.checked = false; }); }
    else if (t.checked) tipos[0].checked = false;
    if (!modalidadesMarcadas().length) tipos[0].checked = true;
    pintar();
  }));
  [refs.pais, refs.sector, refs.dur, refs.rem, refs.orden].forEach((c) => c.addEventListener("change", pintar));
  refs.q.addEventListener("input", pintar);
  $("#pr-form").addEventListener("submit", (e) => { e.preventDefault(); pintar(); });
  $("#pr-aplicar").addEventListener("click", () => {
    pintar();
    const x = refs.panel.querySelector(".filters__close");
    if (x && getComputedStyle(x).display !== "none") x.click();
    $(".list-area").scrollIntoView({ block: "start" });
  });
  $("#pr-reset-lateral").addEventListener("click", borrar);
  refs.chipT.addEventListener("click", () => { poner(false); pintar(); });
  refs.chipG.addEventListener("click", () => { poner(true); pintar(); });

  function porHash() {
    let h = "";
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    if (h && buscar(h)) detalle(h);
  }
  window.addEventListener("hashchange", porHash);
  document.addEventListener("idioma", () => {
    pintarPaises();
    if (delPanel && refs.q.value === delPanel.puesto) refs.q.value = delPanel.puesto = tr(delPanel.original);
    pintar();
  });
  // Otra pestaña puede haber cambiado guardados, solicitudes u ofertas
  window.addEventListener("storage", pintar);

  init();
  pintar();
  porHash();
})();
