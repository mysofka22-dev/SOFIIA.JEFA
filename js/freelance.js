// freelance.html: mercado de servicios (datos demo + servicios propios guardados en local)
(function () {
  "use strict";
  const D = window.DEMO, esc = UI.esc;
  const HORAS = [1, 2, 3, 5, 7, 9, 12, 18, 26, 40, 60, 80, 110, 150, 200, 260];
  const CATS = D.categoriasFreelance;
  const catNombre = (id) => (CATS.find((c) => c.id === id) || { nombre: id || "Otros" }).nombre;
  const $ = (s, r) => (r || document).querySelector(s);
  const tr = (x) => (window.IDIOMAS ? window.IDIOMAS.t(x) : x);
  // lo que escribe la persona no se traduce
  const libre = (x, propio) => (propio ? "<span data-sin-traducir>" + esc(x) + "</span>" : esc(x));
  // para buscar sin mayúsculas ni tildes
  const normal = (x) => String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  document.querySelectorAll("[data-i]").forEach((el) => { el.innerHTML = UI.icon(el.dataset.i); });

  const estado = { cat: "", q: "", orden: "recientes" };

  function perfilDe(s) {
    if (s.perfilId === "yo") {
      const p = Store.get("perfil");
      return p ? { nombre: p.nombre || "Tú", apellido: p.apellido || "", universidad: p.universidad || "", carrera: p.carrera || "", yo: true, escrito: !!p.nombre }
               : { nombre: "Tú", apellido: "", universidad: "", carrera: "", yo: true };
    }
    return D.perfiles.find((p) => p.id === s.perfilId) || { nombre: "Estudiante", apellido: "", universidad: "", carrera: "" };
  }
  const nombreCompleto = (p) => (p.nombre + " " + (p.apellido || "")).trim();
  const nombreHtml = (p) => libre(nombreCompleto(p), p.escrito);

  function todos() {
    const propios = Store.list("servicios-propios").map((s) => Object.assign({ _propio: true, _h: 0 }, s));
    const demo = D.servicios.map((s, i) => Object.assign({ _h: HORAS[i % HORAS.length] }, s));
    return propios.concat(demo);
  }
  const hace = (s) => (s._propio ? "Ahora" : s._h < 24 ? "Hace " + s._h + "h" : "Hace " + Math.floor(s._h / 24) + "d");

  function rating(s) {
    if (s.valoracion == null) return '<span class="fl-rating fl-rating--new">Nuevo</span>';
    const v = Number(s.valoracion).toFixed(1).replace(".", ",");
    return '<span class="fl-rating" role="img" aria-label="Valoración ' + v + ' de 5">' + UI.icon("star") + "<span>" + v + "</span></span>";
  }

  function filtrar() {
    const q = normal(estado.q.trim());
    let l = todos().filter((s) => (!estado.cat || s.categoria === estado.cat) &&
      (!q || normal([s.titulo].concat(s.etiquetas || [], catNombre(s.categoria), nombreCompleto(perfilDe(s))).map((x) => x + " " + tr(x)).join(" ")).includes(q)));
    const precio = (s) => Number(s.precioDesde) || 0;
    if (estado.orden === "precio-asc") l.sort((a, b) => precio(a) - precio(b));
    else if (estado.orden === "precio-desc") l.sort((a, b) => precio(b) - precio(a));
    else if (estado.orden === "valoracion") l.sort((a, b) => (b.valoracion || 0) - (a.valoracion || 0));
    else l.sort((a, b) => a._h - b._h);
    // lo propio siempre primero
    return l.filter((s) => s._propio).concat(l.filter((s) => !s._propio));
  }

  function tarjeta(s) {
    const p = perfilDe(s), fav = Store.has("favoritos-freelance", s.id);
    return '<li class="card gig-card fl-card">' +
      '<div class="gig-card__top"><span class="tag">' + esc(catNombre(s.categoria)) + "</span>" + (s._propio ? '<span class="tag fl-own">Tuyo</span>' : "") + "</div>" +
      '<h3 class="gig-card__title"><a class="card__link" href="#' + esc(s.id) + '" data-id="' + esc(s.id) + '">' + libre(s.titulo, s._propio) + "</a></h3>" +
      '<div class="fl-seller">' + UI.avatar(p.nombre, p.apellido, { size: "sm" }) + '<span class="fl-seller__name">' + nombreHtml(p) + "</span>" + rating(s) + "</div>" +
      '<div class="gig-card__foot"><span class="gig-card__price">' + UI.euros(s.precioDesde) + '</span><span class="gig-card__time">' + hace(s) + "</span>" +
      '<button class="icon-btn card__save" type="button" data-fav="' + esc(s.id) + '" aria-pressed="' + fav + '" ' + (s._propio ? "data-sin-traducir " : "") + 'aria-label="' + esc(s._propio ? tr(fav ? "Quitar de favoritos" : "Guardar en favoritos") + ": " + s.titulo : (fav ? "Quitar de favoritos" : "Guardar en favoritos") + ": " + s.titulo) + '">' + UI.icon("heart") + "</button></div></li>";
  }

  function pintar() {
    const l = filtrar();
    $("#fl-count").textContent = l.length === 1 ? "1 servicio" : l.length + " servicios";
    $("#fl-rejilla").innerHTML = l.length ? l.map(tarjeta).join("")
      : '<li class="empty"><h3 class="empty__title">No hay servicios con ese filtro</h3><p class="empty__text">Prueba con otra categoría o borra la búsqueda.</p></li>';
  }

  const chips = UI.chips($("#fl-chips"), CATS, { alCambiar(v) { estado.cat = v; pintar(); } });
  $("#fl-buscar").addEventListener("input", (e) => { estado.q = e.target.value; pintar(); });
  $("#fl-orden").addEventListener("change", (e) => { estado.orden = e.target.value; pintar(); });
  $("#fl-vertodos").addEventListener("click", (e) => {
    e.preventDefault();
    estado.cat = ""; estado.q = ""; $("#fl-buscar").value = ""; chips.set("");
    pintar();
    $("#fl-rejilla").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#fl-rejilla").addEventListener("click", (e) => {
    const f = e.target.closest("[data-fav]");
    if (f) {
      const on = Store.toggle("favoritos-freelance", f.dataset.fav);
      // se repinta para que la etiqueta conserve el título y se traduzca
      pintar();
      const nuevo = [...document.querySelectorAll("[data-fav]")].find((x) => x.dataset.fav === f.dataset.fav);
      if (nuevo) nuevo.focus();
      UI.toast(on ? "Guardado en tus favoritos." : "Quitado de tus favoritos.");
      return;
    }
    const a = e.target.closest("a[data-id]");
    if (a) { e.preventDefault(); detalle(a.dataset.id); }
  });

  function avisoPerfil() {
    return Store.get("perfil") ? "" :
      '<p class="fl-profile-note">' + UI.icon("circle-alert", "icon icon--sm") + '<span>Aún no has creado tu perfil. Puedes seguir sin él en la demo.</span><a href="perfil.html">Crear mi perfil</a></p>';
  }

  function detalle(id) {
    const s = todos().find((x) => x.id === id);
    if (!s) return;
    const p = perfilDe(s);
    const com = Math.round((window.CONFIG && CONFIG.comisionFreelance || 0.08) * 100);
    const sub = [p.carrera, p.universidad].filter(Boolean).join(" · ");
    const html =
      '<div class="fl-seller-box">' + UI.avatar(p.nombre, p.apellido, { size: "lg", label: true }) +
      "<div><strong>" + nombreHtml(p) + "</strong><span>" + (sub ? libre(sub, p.yo) : p.yo ? "Aún sin perfil" : "") + "</span><div style=\"margin-top:4px\">" + rating(s) +
      (s.numValoraciones ? ' <span class="muted" style="font-size:var(--fs-xs)">(' + s.numValoraciones + " valoraciones)</span>" : "") + "</div></div></div>" +
      '<div class="tags" style="margin-bottom:14px"><span class="tag">' + esc(catNombre(s.categoria)) + "</span>" + (s.etiquetas || []).map((t) => '<span class="tag">' + libre(t, s._propio) + "</span>").join("") + "</div>" +
      '<dl class="facts"><div><dt>Desde</dt><dd class="fl-price">' + UI.euros(s.precioDesde) + '</dd></div><div><dt>Plazo</dt><dd>' + esc(s.plazoDias) + (Number(s.plazoDias) === 1 ? " día" : " días") + "</dd></div><div><dt>Publicado</dt><dd>" + hace(s) + "</dd></div></dl>" +
      "<h3>Descripción</h3><p>" + libre(s.descripcion, s._propio) + "</p>" +
      ((s.incluye || []).length ? "<h3>Incluye</h3><ul class=\"fl-includes\">" + s.incluye.map((i) => "<li>" + libre(i, s._propio) + "</li>").join("") + "</ul>" : "") +
      (s._propio ? "" : '<p class="fl-commission">oportunidadeslife cobraría un ' + com + " % (orientativo). En esta demo no se paga nada.</p>" +
      '<form class="fl-order" id="fl-form" novalidate><h3>Pedir este servicio</h3>' + avisoPerfil() +
      '<div class="field"><label class="field__label" for="fl-msg">Mensaje <span class="field__req" aria-hidden="true">*</span></label><textarea class="field__input" id="fl-msg" name="mensaje" required minlength="10" data-error="Cuéntale qué necesitas (mínimo 10 caracteres)."></textarea></div>' +
      '<div class="field"><label class="field__label" for="fl-pres">Tu presupuesto en euros <span class="field__opt">(opcional)</span></label><input class="field__input" id="fl-pres" name="presupuesto" type="number" min="0" step="1" inputmode="numeric" placeholder="' + esc(s.precioDesde) + '"></div></form>');
    const m = UI.modal({
      titulo: s.titulo, html,
      acciones: s._propio ? [
        { texto: "Cerrar", tipo: "ghost", onClick: (c) => c() },
        { texto: "Eliminar servicio", tipo: "primary", onClick: (c) => eliminar(s.id, c) }
      ] : [
        { texto: "Cancelar", tipo: "ghost", onClick: (c) => c() },
        { texto: "Pedir este servicio", tipo: "primary", onClick: (c) => enviar(c) }
      ]
    });
    marcarTitulo(m, s._propio);
    if (s._propio) return;
    const form = m.body.querySelector("#fl-form"); m.body.scrollTop = 0;
    form.addEventListener("submit", (e) => { e.preventDefault(); enviar(m.cerrar); });
    function enviar(cerrar) {
      if (!UI.validar(form)) return;
      Store.push("pedidos", { servicioId: s.id, mensaje: form.mensaje.value.trim(), presupuesto: form.presupuesto.value ? Number(form.presupuesto.value) : null });
      cerrar();
      UI.toast("Pedido guardado: en la versión real le llegaría a " + p.nombre + ".");
    }
  }

  // la ventana se reutiliza: el título propio no se traduce, el resto sí
  function marcarTitulo(m, propio) {
    m.dialog.querySelector(".modal__title").toggleAttribute("data-sin-traducir", !!propio);
  }
  function eliminar(id, cerrar) {
    Store.removeFrom("servicios-propios", id);
    cerrar();
    pintar();
    if (location.hash === "#" + id) history.replaceState(null, "", location.pathname + location.search);
    UI.toast("Servicio eliminado.");
    $("#fl-publicar").focus({ preventScroll: true });
  }

  // ----- Publicar un proyecto -----
  $("#fl-publicar").addEventListener("click", () => {
    const html = avisoPerfil() +
      '<form id="fl-pub" novalidate>' +
      '<div class="field"><label class="field__label" for="p-tit">Título <span class="field__req" aria-hidden="true">*</span></label><input class="field__input" id="p-tit" name="titulo" required minlength="8" maxlength="90" data-error="Ponle un título de al menos 8 caracteres." placeholder="Ej.: Diseño de un logotipo moderno"></div>' +
      '<div class="field"><label class="field__label" for="p-cat">Categoría <span class="field__req" aria-hidden="true">*</span></label><select class="field__input" id="p-cat" name="categoria" required data-error="Elige una categoría."><option value="">Elige una categoría</option>' + CATS.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.nombre) + "</option>").join("") + "</select></div>" +
      '<div class="fl-two"><div class="field"><label class="field__label" for="p-pre">Precio desde (€) <span class="field__req" aria-hidden="true">*</span></label><input class="field__input" id="p-pre" name="precio" type="number" min="1" step="1" inputmode="numeric" required data-error="Indica un precio."></div>' +
      '<div class="field"><label class="field__label" for="p-pla">Plazo (días) <span class="field__req" aria-hidden="true">*</span></label><input class="field__input" id="p-pla" name="plazo" type="number" min="1" step="1" inputmode="numeric" required data-error="Indica el plazo en días."></div></div>' +
      '<div class="field"><label class="field__label" for="p-des">Descripción <span class="field__req" aria-hidden="true">*</span></label><textarea class="field__input" id="p-des" name="descripcion" required minlength="20" data-error="Describe el servicio (mínimo 20 caracteres)."></textarea></div>' +
      '<div class="field"><label class="field__label" for="p-inc">Qué incluye <span class="field__opt">(opcional, una cosa por línea)</span></label><textarea class="field__input" id="p-inc" name="incluye" placeholder="2 propuestas&#10;1 ronda de cambios"></textarea></div></form>';
    const m = UI.modal({
      titulo: "Publicar un proyecto", html,
      acciones: [
        { texto: "Cancelar", tipo: "ghost", onClick: (c) => c() },
        { texto: "Publicar servicio", tipo: "primary", onClick: (c) => publicar(c) }
      ]
    });
    marcarTitulo(m, false);
    const form = m.body.querySelector("#fl-pub");
    form.addEventListener("submit", (e) => { e.preventDefault(); publicar(m.cerrar); });
    function publicar(cerrar) {
      if (!UI.validar(form)) return;
      const f = form;
      Store.push("servicios-propios", {
        titulo: f.titulo.value.trim(), categoria: f.categoria.value, perfilId: "yo",
        precioDesde: Number(f.precio.value), plazoDias: Number(f.plazo.value),
        valoracion: null, numValoraciones: 0, descripcion: f.descripcion.value.trim(),
        incluye: f.incluye.value.split("\n").map((x) => x.trim()).filter(Boolean), etiquetas: []
      });
      cerrar();
      estado.cat = ""; estado.q = ""; $("#fl-buscar").value = ""; chips.set("");
      pintar();
      UI.toast("Servicio publicado: aparece el primero de la lista.");
      $("#fl-rejilla").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  pintar();
  // la búsqueda y las etiquetas propias dependen del idioma
  document.addEventListener("idioma", pintar);

  function abrirDesdeHash() {
    let id = (location.hash || "").slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    if (id && todos().some((x) => x.id === id)) detalle(id);
  }
  window.addEventListener("hashchange", abrirDesdeHash);
  abrirDesdeHash();
})();
