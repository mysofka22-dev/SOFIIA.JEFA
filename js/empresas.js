// Empresas: publicar oferta (Store "ofertas-empresa", forma de DEMO.practicas) y contacto de universidades.
(function () {
  "use strict";
  const esc = UI.esc;
  const $ = (s) => document.querySelector(s);

  const VENTAJAS = [
    { i: "users", t: "Talento de toda Europa", d: "Estudiantes de distintas carreras y países que buscan su primera experiencia." },
    { i: "clock", t: "Publicar es rápido", d: "Un formulario corto y tu oferta está visible junto a las demás." },
    { i: "graduation-cap", t: "Cerca de las universidades", d: "Un mismo sitio para prácticas, encargos y movilidad internacional." }
  ];
  const PLANES = [
    { n: "Básico", d: "Para empezar a publicar.", f: ["Publicar ofertas de prácticas", "Recibir solicitudes de estudiantes", "Ver los perfiles de quienes solicitan"] },
    { n: "Destacado", d: "Para que tus ofertas se vean más.", f: ["Todo lo del plan Básico", "Oferta destacada en el listado", "Aparecer en la portada"], d2: true },
    { n: "Universidades", d: "Para servicios de empleo y relaciones internacionales.", f: ["Acceso para tu universidad", "Seguimiento de tu alumnado", "Contacto directo con el equipo"] }
  ];

  function iconoSeguro(n, c) { return window.ICONS && window.ICONS[n] ? UI.icon(n, c) : UI.icon("check", c); }

  function pintarEstatico() {
    document.querySelectorAll("[data-i]").forEach((e) => { e.innerHTML = UI.icon(e.dataset.i); });
    const c = $("#em-crown"); if (c && window.ICONS && ICONS.crown) c.innerHTML = ICONS.crown;
    $("#em-ventajas").innerHTML = VENTAJAS.map((v) => '<li class="em-tile">' + UI.iconBox(window.ICONS && ICONS[v.i] ? v.i : "briefcase") + "<h3>" + esc(v.t) + "</h3><p>" + esc(v.d) + "</p></li>").join("");
    $("#em-plans").innerHTML = PLANES.map((p, i) => '<article class="em-plan' + (p.d2 ? " em-plan--destacado" : "") + '"><h3 id="em-plan-' + i + '">' + esc(p.n) + "</h3><p class=\"muted\" style=\"margin:0\">" + esc(p.d) + '</p><p class="em-plan__precio">Próximamente</p><ul class="checklist">' +
      p.f.map((x) => "<li>" + esc(x) + "</li>").join("") + '</ul><button class="btn ' + (p.d2 ? "btn--primary" : "btn--outline") + '" type="button" data-plan="' + esc(p.n) + '" aria-describedby="em-plan-' + i + '">Avísame cuando esté</button></article>').join("");
    const f = UI.foto("hero", 1);
    $("#em-hero-art").innerHTML = f ? '<img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '">' : "";
    const u = UI.foto("universidades", 0);
    $("#em-uni-foto").innerHTML = u ? '<img src="' + esc(u.src) + '" alt="' + esc(u.alt) + '" loading="lazy">' : "";
  }

  function opts(lista, sel) { return lista.map((o) => '<option value="' + esc(o.id) + '"' + (o.id === sel ? " selected" : "") + ">" + esc(o.nombre) + "</option>").join(""); }
  const req = '<span class="field__req" aria-hidden="true"> *</span>';

  function formulario() {
    $("#em-form").innerHTML =
      '<div class="field"><label class="field__label" for="of-empresa">Nombre de tu empresa' + req + '</label><input class="field__input" id="of-empresa" name="empresa" required data-error="Escribe el nombre de tu empresa."></div>' +
      '<div class="field"><label class="field__label" for="of-titulo">Título de la oferta' + req + '</label><input class="field__input" id="of-titulo" name="titulo" required minlength="8" placeholder="Ej.: Prácticas de diseño gráfico" data-error="Escribe un título de al menos 8 caracteres."></div>' +
      '<div class="em-row"><div class="field"><label class="field__label" for="of-sector">Sector</label><select class="field__input" id="of-sector" name="sector">' + opts(DEMO.sectores, "tecnologia") + "</select></div>" +
      '<div class="field"><label class="field__label" for="of-modalidad">Modalidad</label><select class="field__input" id="of-modalidad" name="modalidad"><option value="presencial">Presencial</option><option value="hibrido">Híbrido</option><option value="remoto">Remoto</option></select></div></div>' +
      '<div class="em-row"><div class="field"><label class="field__label" for="of-pais">País</label><select class="field__input" id="of-pais" name="pais">' + opts(DEMO.paises, "es") + "</select></div>" +
      '<div class="field"><label class="field__label" for="of-ciudad">Ciudad' + req + '</label><input class="field__input" id="of-ciudad" name="ciudad" required data-error="Indica la ciudad."></div></div>' +
      '<div class="em-row"><div class="field"><label class="field__label" for="of-duracion">Duración (meses)' + req + '</label><input class="field__input" id="of-duracion" name="duracionMeses" type="number" min="1" max="12" value="3" required data-error="Indica la duración en meses."></div>' +
      '<div class="field"><label class="field__label" for="of-jornada">Jornada</label><select class="field__input" id="of-jornada" name="jornada"><option value="parcial">Parcial</option><option value="completa">Completa</option></select></div></div>' +
      '<div class="em-row"><div class="field"><label class="field__label" for="of-ayuda">Ayuda mensual en euros <span class="field__opt">(opcional)</span></label><input class="field__input" id="of-ayuda" name="ayudaMensual" type="number" min="0" step="1" placeholder="Ej.: 400"></div>' +
      '<div class="field"><label class="field__label" for="of-plazo">Plazo para solicitar' + req + '</label><input class="field__input" id="of-plazo" name="plazo" type="date" required min="' + esc(CONFIG.hoy) + '" data-error="Indica una fecha límite."></div></div>' +
      '<div class="field"><label class="field__label" for="of-idiomas">Idiomas <span class="field__opt">(separados por comas)</span></label><input class="field__input" id="of-idiomas" name="idiomas" value="Español" placeholder="Español, Inglés B2"></div>' +
      '<div class="field"><label class="field__label" for="of-desc">Descripción' + req + '</label><textarea class="field__input" id="of-desc" name="descripcion" required minlength="30" data-error="Cuéntanos un poco más (30 caracteres como mínimo)."></textarea></div>' +
      '<div class="field"><label class="field__label" for="of-tareas">Tareas <span class="field__opt">(una por línea)</span></label><textarea class="field__input" id="of-tareas" name="tareas" rows="3"></textarea></div>' +
      '<div class="field"><label class="field__label" for="of-req">Requisitos <span class="field__opt">(uno por línea)</span></label><textarea class="field__input" id="of-req" name="requisitos" rows="3"></textarea></div>' +
      '<div class="form-actions"><button class="btn btn--primary btn--pill" type="submit">Publicar oferta</button></div>';
  }

  const lineas = (v) => String(v || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

  const tr = (t) => (window.IDIOMAS ? window.IDIOMAS.t(t) : t);
  // Los idiomas por defecto se escriben en el idioma elegido, pero se guardan en español como el resto de datos.
  const canonico = (x) => ["Español", "Inglés B2", "Inglés"].find((o) => tr(o).toLowerCase() === x.toLowerCase()) || x;

  // Valor por defecto del campo de idiomas y países en orden alfabético del idioma elegido.
  function traducirFormulario() {
    const campo = $("#of-idiomas");
    const sinTocar = campo.value === campo.defaultValue;
    campo.defaultValue = tr("Español");
    if (sinTocar) campo.value = campo.defaultValue;
    campo.placeholder = tr("Español") + ", " + tr("Inglés B2");
    const sp = $("#of-pais"), sel = sp.value, lengua = window.IDIOMAS ? window.IDIOMAS.actual() : "es";
    const lista = DEMO.paises.slice().sort((a, b) => tr(a.nombre).localeCompare(tr(b.nombre), lengua));
    sp.innerHTML = opts(lista, sel);
    // La opción elegida pasa a ser también la que vuelve al vaciar el formulario si es España.
    sp.querySelectorAll("option").forEach((o) => { o.defaultSelected = o.value === "es"; });
    sp.value = sel;
  }

  // Al cambiar de idioma se rehacen los errores que ya estuvieran a la vista.
  function alCambiarIdioma() {
    traducirFormulario();
    const foco = document.activeElement;
    document.querySelectorAll("#em-form, #em-contacto").forEach((f) => { if (f.querySelector(".form-summary")) UI.validar(f); });
    if (foco && foco.focus) foco.focus();
  }

  function publicar(e) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!UI.validar(f)) return;
    const v = (n) => f.elements[n].value.trim();
    const ayuda = parseInt(v("ayudaMensual"), 10);
    const oferta = {
      titulo: v("titulo"), empresaId: "mi-empresa", empresaNombre: v("empresa"), sector: v("sector"), pais: v("pais"), ciudad: v("ciudad"),
      modalidad: v("modalidad"), duracionMeses: parseInt(v("duracionMeses"), 10) || 1, jornada: v("jornada"),
      remunerada: ayuda > 0, ayudaMensual: ayuda > 0 ? ayuda : null, publicada: CONFIG.hoy, plazo: v("plazo"),
      idiomas: v("idiomas").split(",").map((s) => s.trim()).filter(Boolean).map(canonico), requisitos: lineas(v("requisitos")), tareas: lineas(v("tareas")), descripcion: v("descripcion")
    };
    Store.push("ofertas-empresa", oferta);
    f.reset();
    traducirFormulario();
    const ok = $("#em-ok");
    ok.hidden = false;
    ok.innerHTML = '<p><strong>Oferta publicada.</strong> <span data-sin-traducir>«' + esc(oferta.titulo) + '»</span> <span>ya está en tu navegador.</span></p><p><a class="link-arrow" href="practicas.html">Ver tu oferta en Prácticas ' + UI.icon("arrow-right") + "</a></p>";
    ok.scrollIntoView({ block: "nearest", behavior: "smooth" });
    UI.toast("Oferta publicada.", "success");
  }

  function contacto(e) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!UI.validar(f)) return;
    Store.push("contactos-universidades", { nombre: f.elements.nombre.value.trim(), universidad: f.elements.universidad.value.trim(), email: f.elements.email.value.trim(), mensaje: f.elements.mensaje.value.trim() });
    f.reset();
    UI.toast("Mensaje guardado. En la demo no se envía a nadie.", "success");
  }

  function iniciar() {
    pintarEstatico();
    formulario();
    traducirFormulario();
    document.addEventListener("idioma", alCambiarIdioma);
    // Las secciones se rellenan al cargar: se vuelve a colocar el enlace #publicar, #planes o #universidades.
    const ancla = location.hash && document.getElementById(location.hash.slice(1));
    if (ancla) window.addEventListener("load", () => ancla.scrollIntoView());
    $("#em-form").addEventListener("submit", publicar);
    $("#em-contacto").addEventListener("submit", contacto);
    $("#em-plans").addEventListener("click", (e) => {
      const b = e.target.closest("[data-plan]");
      if (!b) return;
      UI.modal({ titulo: "Plan " + b.dataset.plan, html: "<p>Los planes todavía no están disponibles. En esta demo no se puede contratar nada ni hay pagos, y no se guarda ningún aviso.</p>", acciones: [{ texto: "Entendido", tipo: "primary", onClick: (c) => c() }] });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
