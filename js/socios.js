// socios.html (Comunidad): anuncios de socios y perfiles disponibles
(function () {
  "use strict";
  const D = window.DEMO, esc = UI.esc;
  const $ = (s, r) => (r || document).querySelector(s);
  const tr = (x) => (window.IDIOMAS ? window.IDIOMAS.t(x) : x);
  // lo que escribe la persona no se traduce
  const libre = (x, propio) => (propio ? "<span data-sin-traducir>" + esc(x) + "</span>" : esc(x));
  const FASES = [{ id: "idea", nombre: "Idea" }, { id: "prototipo", nombre: "Prototipo" }, { id: "primeros-clientes", nombre: "Primeros clientes" }];
  const faseNombre = (id) => (FASES.find((f) => f.id === id) || { nombre: id }).nombre;
  const TIPO = { "busco-socio": "Busco socio", "me-uno": "Me uno a un proyecto" };
  const DEDIC = ["pocas horas", "media jornada", "a tope"];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  document.querySelectorAll("[data-i]").forEach((el) => { el.innerHTML = UI.icon(el.dataset.i); });
  // socios-3: tres estudiantes riendo con un portátil (la 0 era vertical y se veía rara)
  const foto = UI.foto("socios", 2);
  if (foto) $("#so-art").innerHTML = '<img src="' + esc(foto.src) + '" alt="' + esc(foto.alt) + '" width="800" height="600">' + '<span class="destello" aria-hidden="true"></span>';

  // habilidades más pedidas en los anuncios demo
  const cuenta = {};
  D.socios.forEach((s) => (s.busca || []).forEach((b) => { cuenta[b] = (cuenta[b] || 0) + 1; }));
  const HAB = Object.keys(cuenta).filter((k) => cuenta[k] >= 2).sort((a, b) => cuenta[b] - cuenta[a]).slice(0, 8);
  const habOpc = (HAB.length ? HAB : ["Programación", "Diseño", "Marketing"]).map((h) => ({ id: h, nombre: h }));

  const estado = { tipo: "", fase: "", busca: [], remoto: false };

  function perfilDe(a) {
    if (a.perfilId === "yo") {
      const p = Store.get("perfil");
      return p ? { id: "yo", yo: true, escrito: !!p.nombre, nombre: p.nombre || "Tú", apellido: p.apellido || "", universidad: p.universidad || "", carrera: p.carrera || "" }
               : { id: "yo", yo: true, nombre: "Tú", apellido: "", universidad: "", carrera: "" };
    }
    return D.perfiles.find((p) => p.id === a.perfilId) || { nombre: "Estudiante", apellido: "", universidad: "", carrera: "" };
  }
  const nombre = (p) => (p.nombre + " " + (p.apellido || "")).trim();
  const sub = (p) => [p.carrera, p.universidad].filter(Boolean).join(" · ");
  const todos = () => Store.list("anuncios-socios").map((a) => Object.assign({ _propio: true }, a)).concat(D.socios);

  function filtrar() {
    return todos().filter((a) => (!estado.tipo || a.tipo === estado.tipo) && (!estado.fase || a.fase === estado.fase) &&
      (!estado.remoto || a.remoto) && (!estado.busca.length || estado.busca.some((h) => (a.busca || []).some((b) => [h, tr(h)].some((x) => x.toLowerCase() === b.toLowerCase())))));
  }

  function tags(lista, clase, propio) { return '<ul class="tags">' + (lista || []).map((t) => '<li class="tag ' + (clase || "") + '">' + libre(t, propio) + "</li>").join("") + "</ul>"; }
  function fechaAnuncio(a) { return a._propio ? "Ahora" : UI.hace(a.publicada); }

  function tarjeta(a) {
    const p = perfilDe(a);
    return '<li class="card so-card">' +
      '<div class="so-card__top">' + UI.avatar(p.nombre, p.apellido, { size: "md" }) + '<div class="so-card__who"><strong>' + libre(nombre(p), p.escrito) + "</strong><span>" + (sub(p) ? libre(sub(p), p.yo) : p.yo ? "Aún sin perfil" : "Perfil de ejemplo") + "</span></div></div>" +
      '<h3 class="so-card__title">' + libre(a.titulo, a._propio) + "</h3>" +
      '<div class="so-card__badges"><span class="tag">' + esc(faseNombre(a.fase)) + '</span><span class="tag tag--tipo">' + esc(TIPO[a.tipo] || "") + "</span>" + (a._propio ? '<span class="tag tag--own">Tuyo</span>' : "") + "</div>" +
      '<div class="so-row"><span class="so-row__label">Busca:</span>' + tags(a.busca, "", a._propio) + "</div>" +
      '<div class="so-row"><span class="so-row__label">Aporta:</span>' + tags(a.aporta, "tag--soft", a._propio) + "</div>" +
      '<div class="so-meta"><span>' + UI.icon("clock") + esc(cap(a.dedicacion || "")) + "</span><span>" + UI.icon("map-pin") + (a.ciudad ? libre(a.ciudad, a._propio) + (a.remoto ? "<span>· remoto</span>" : "") : a.remoto ? "Remoto" : "Presencial") + "</span></div>" +
      '<div class="so-card__foot"><span class="so-hace">' + fechaAnuncio(a) + "</span>" +
      (a._propio ? '<button class="btn btn--ghost btn--sm" type="button" data-borrar="' + esc(a.id) + '">Eliminar anuncio</button>'
                 : '<button class="btn btn--primary btn--sm" type="button" data-contactar="' + esc(a.id) + '">Contactar ' + UI.icon("arrow-right") + "</button>") + "</div></li>";
  }

  function pintar() {
    const l = filtrar();
    $("#so-count").textContent = l.length === 1 ? "1 anuncio" : l.length + " anuncios";
    $("#so-lista").innerHTML = l.length ? l.map(tarjeta).join("")
      : '<li class="empty"><h3 class="empty__title">Ningún anuncio con esos filtros</h3><p class="empty__text">Quita algún filtro o publica tú el primero.</p></li>';
  }

  document.querySelectorAll("#so-tipo button").forEach((b) => b.addEventListener("click", () => {
    estado.tipo = b.dataset.tipo;
    document.querySelectorAll("#so-tipo button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    pintar();
  }));
  const chFase = UI.chips($("#so-fase"), FASES, { alCambiar(v) { estado.fase = v; pintar(); } });
  const chBusca = UI.chips($("#so-busca"), habOpc, { multiple: true, alCambiar(v) { estado.busca = v; pintar(); } });
  $("#so-remoto").addEventListener("change", (e) => { estado.remoto = e.target.checked; pintar(); });

  $("#so-lista").addEventListener("click", (e) => {
    const c = e.target.closest("[data-contactar]"), d = e.target.closest("[data-borrar]");
    if (c) {
      const a = todos().find((x) => x.id === c.dataset.contactar);
      if (a) contactar(a.id, perfilDe(a), saludo(a), a);
    } else if (d) {
      Store.removeFrom("anuncios-socios", d.dataset.borrar);
      pintar();
      UI.toast("Anuncio eliminado.");
      $("#so-publicar").focus({ preventScroll: true });
    }
  });

  // el mensaje propuesto se escribe ya en el idioma elegido
  function saludo(a) {
    return tr("Hola {nombre}, he visto tu anuncio «{titulo}» y me gustaría hablar contigo.")
      .replace("{nombre}", () => perfilDe(a).nombre).replace("{titulo}", () => tr(a.titulo));
  }

  function avisoPerfil() {
    return Store.get("perfil") ? "" : '<p class="so-note"><span>Aún no has creado tu perfil. Puedes seguir sin él en la demo.</span> <a href="perfil.html">Crear mi perfil</a></p>';
  }

  function contactar(anuncioId, p, previo, anuncio) {
    const html = '<div class="so-prof-head">' + UI.avatar(p.nombre, p.apellido, { size: "lg", label: true }) + "<div><strong>" + esc(nombre(p)) + "</strong><span>" + esc(sub(p)) + "</span></div></div>" +
      (anuncio ? '<div class="so-note"><strong>' + esc(anuncio.titulo) + "</strong><br>" + esc(anuncio.descripcion || "") + "</div>" : "") + avisoPerfil() +
      '<form id="so-form" novalidate><div class="field"><label class="field__label" for="so-msg">Tu mensaje <span class="field__req" aria-hidden="true">*</span></label>' +
      '<textarea class="field__input" data-sin-traducir id="so-msg" name="mensaje" required minlength="10" data-error="Escribe un mensaje de al menos 10 caracteres.">' + esc(previo || "") + "</textarea>" +
      '<p class="field__hint">Cuenta quién eres y qué te gustaría aportar.</p></div></form>';
    const m = UI.modal({
      titulo: "Contactar con " + p.nombre, html,
      acciones: [{ texto: "Cancelar", tipo: "ghost", onClick: (c) => c() }, { texto: "Enviar mensaje", tipo: "primary", onClick: () => enviar() }]
    });
    const form = m.body.querySelector("#so-form"); m.body.scrollTop = 0;
    form.addEventListener("submit", (e) => { e.preventDefault(); enviar(); });
    function enviar() {
      if (!UI.validar(form)) return;
      Store.push("contactos-socios", { anuncioId, mensaje: form.mensaje.value.trim() });
      m.cerrar();
      UI.toast("Mensaje guardado: en la versión real le llegaría a " + p.nombre + ".");
    }
  }

  // ----- Perfiles que buscan proyecto -----
  const disponibles = D.perfiles.filter((p) => p.disponible).slice(0, 4);
  $("#so-plist").innerHTML = disponibles.map((p) =>
    "<li>" + UI.avatar(p.nombre, p.apellido, { size: "md" }) + '<div class="so-plist__who"><strong>' + esc(nombre(p)) + "</strong><span>" + esc(p.carrera) + "</span></div>" +
    tags((p.habilidades || []).slice(0, 3)) +
    '<button class="btn btn--outline btn--sm" type="button" data-perfil="' + esc(p.id) + '">Contactar</button></li>').join("");
  $("#so-plist").addEventListener("click", (e) => {
    const b = e.target.closest("[data-perfil]");
    if (!b) return;
    const p = D.perfiles.find((x) => x.id === b.dataset.perfil);
    if (p) contactar("perfil-" + p.id, p, tr("Hola {nombre}, tengo un proyecto en el que podrías encajar. ¿Hablamos?").replace("{nombre}", () => p.nombre));
  });
  $("#so-ver-perfiles").addEventListener("click", (e) => {
    e.preventDefault();
    $("#so-perfiles").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ----- Publicar anuncio -----
  $("#so-publicar").addEventListener("click", () => {
    const html = avisoPerfil() + '<form id="so-pub" novalidate>' +
      '<fieldset class="field" style="border:0;padding:0;margin:0 0 18px"><legend class="field__label">Qué quieres hacer</legend><div class="so-radios">' +
      '<label class="check"><input type="radio" name="tipo" value="busco-socio" checked> Busco socio</label><label class="check"><input type="radio" name="tipo" value="me-uno"> Me uno a un proyecto</label></div></fieldset>' +
      '<div class="field"><label class="field__label" for="a-tit">Título <span class="field__req" aria-hidden="true">*</span></label><input class="field__input" id="a-tit" name="titulo" required minlength="10" maxlength="120" data-error="Ponle un título de al menos 10 caracteres." placeholder="Ej.: Busco diseñador para una app de apuntes"></div>' +
      '<div class="so-two"><div class="field"><label class="field__label" for="a-fase">Fase <span class="field__req" aria-hidden="true">*</span></label><select class="field__input" id="a-fase" name="fase" required data-error="Elige la fase.">' + FASES.map((f) => '<option value="' + f.id + '">' + f.nombre + "</option>").join("") + "</select></div>" +
      '<div class="field"><label class="field__label" for="a-ded">Dedicación <span class="field__req" aria-hidden="true">*</span></label><select class="field__input" id="a-ded" name="dedicacion" required>' + DEDIC.map((d) => '<option value="' + d + '">' + cap(d) + "</option>").join("") + "</select></div></div>" +
      '<div class="field"><label class="field__label" for="a-bus">Qué buscas <span class="field__req" aria-hidden="true">*</span></label><input class="field__input" id="a-bus" name="busca" required data-error="Indica al menos una habilidad." placeholder="Programación, Diseño"><p class="field__hint">Separa con comas.</p></div>' +
      '<div class="field"><label class="field__label" for="a-apo">Qué aportas <span class="field__req" aria-hidden="true">*</span></label><input class="field__input" id="a-apo" name="aporta" required data-error="Indica qué aportas." placeholder="Marketing, Finanzas"></div>' +
      '<div class="field"><label class="field__label" for="a-ciu">Ciudad <span class="field__opt">(opcional)</span></label><input class="field__input" id="a-ciu" name="ciudad" autocomplete="address-level2"></div>' +
      '<label class="check" style="margin-bottom:14px"><input type="checkbox" name="remoto" checked> Se puede trabajar en remoto</label>' +
      '<div class="field"><label class="field__label" for="a-des">Descripción <span class="field__req" aria-hidden="true">*</span></label><textarea class="field__input" id="a-des" name="descripcion" required minlength="30" data-error="Cuéntalo con al menos 30 caracteres."></textarea></div></form>';
    const m = UI.modal({
      titulo: "Publicar anuncio", html,
      acciones: [{ texto: "Cancelar", tipo: "ghost", onClick: (c) => c() }, { texto: "Publicar anuncio", tipo: "primary", onClick: () => publicar() }]
    });
    const f = m.body.querySelector("#so-pub");
    f.addEventListener("submit", (e) => { e.preventDefault(); publicar(); });
    const lista = (t) => t.split(",").map((x) => x.trim()).filter(Boolean);
    function publicar() {
      // «, ,» no cuenta como habilidad
      [f.busca, f.aporta].forEach((c) => { c.value = lista(c.value).join(", "); });
      if (!UI.validar(f)) return;
      Store.push("anuncios-socios", {
        tipo: f.tipo.value, titulo: f.titulo.value.trim(), perfilId: "yo", fase: f.fase.value, sector: "",
        busca: lista(f.busca.value), aporta: lista(f.aporta.value), dedicacion: f.dedicacion.value,
        ciudad: f.ciudad.value.trim(), remoto: f.remoto.checked, publicada: CONFIG.hoy, descripcion: f.descripcion.value.trim()
      });
      m.cerrar();
      estado.tipo = ""; estado.fase = ""; estado.busca = []; estado.remoto = false;
      document.querySelectorAll("#so-tipo button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.tipo === ""));
      chFase.set(""); chBusca.set([]);
      $("#so-remoto").checked = false;
      pintar();
      UI.toast("Anuncio publicado: aparece el primero de la lista.");
      $("#so-lista").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  pintar();

  function abrirDesdeHash() {
    let id = (location.hash || "").slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    const a = id && todos().find((x) => x.id === id);
    if (a && !a._propio) contactar(a.id, perfilDe(a), saludo(a), a);
  }
  window.addEventListener("hashchange", abrirDesdeHash);
  abrirDesdeHash();
})();
