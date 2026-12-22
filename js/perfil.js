// Perfil del estudiante: formulario + vista pública en vivo. Guarda en Store "perfil" (forma de DEMO.perfiles).
(function () {
  "use strict";
  const esc = UI.esc;
  const $ = (s, r) => (r || document).querySelector(s);
  const NIVELES = ["Nativo", "C2", "C1", "B2", "B1", "A2", "A1"];
  const CURSOS = ["1.º", "2.º", "3.º", "4.º", "5.º", "Máster", "Doctorado"];
  const INTERESES = ["Branding", "Ilustración", "Emprendimiento", "Producto digital", "Startups", "Software abierto", "Idiomas", "Cultura", "Marketing digital", "Datos", "Finanzas personales", "Energías renovables", "Salud mental joven", "Derecho civil", "Medios independientes", "Movilidad urbana"];

  const vacio = () => ({ id: "yo", nombre: "", apellido: "", universidad: "", carrera: "", curso: "", ciudad: "", pais: "es", titular: "",
    idiomas: [], habilidades: [], experiencia: [], proyectos: [], intereses: [], disponible: true, erasmus: "", cv: "" });
  const completar = (p) => Object.assign(vacio(), JSON.parse(JSON.stringify(p || {})), { id: "yo" });

  let perfil = completar(Store.get("perfil"));
  let chipsInt = null;
  const I = window.IDIOMAS || { t: (x) => x, pais: null, actual: () => "es" };
  // Los textos del perfil de ejemplo se muestran traducidos; lo que escribe la persona, tal cual.
  const DE_EJEMPLO = new Set();
  (function recoger(v) { if (typeof v === "string") DE_EJEMPLO.add(v); else if (v && typeof v === "object") Object.values(v).forEach(recoger); })((DEMO.perfiles || [])[0]);
  const dato = (v) => (perfil.ejemplo && DE_EJEMPLO.has(v) ? I.t(v) : v || "");
  const propio = (v, etiqueta) => "<" + (etiqueta || "span") + " data-sin-traducir>" + esc(v) + "</" + (etiqueta || "span") + ">";

  const nombrePais = (id) => (I.pais ? I.pais(id) : (DEMO.paises.find((p) => p.id === id) || {}).nombre || "");

  function opciones(lista, actual, vacioTxt) {
    return (vacioTxt ? '<option value="">' + esc(vacioTxt) + "</option>" : "") +
      lista.map((o) => { const v = typeof o === "string" ? o : o.id, n = typeof o === "string" ? o : o.nombre; return '<option value="' + esc(v) + '"' + (v === actual ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("");
  }
  function campo(id, etiqueta, valor, extra) {
    extra = extra || {};
    return '<div class="field"><label class="field__label" for="' + id + '">' + esc(etiqueta) + (extra.req ? '<span class="field__req" aria-hidden="true"> *</span>' : ' <span class="field__opt">(opcional)</span>') + "</label>" +
      '<input class="field__input" id="' + id + '" name="' + id + '" data-k="' + esc(extra.k || id.replace("pf-", "")) + '" type="text" value="' + esc(dato(valor)) + '"' + (extra.req ? " required" : "") +
      (extra.min ? ' minlength="' + extra.min + '"' : "") + (extra.ph ? ' placeholder="' + esc(extra.ph) + '"' : "") + (extra.err ? ' data-error="' + esc(extra.err) + '"' : "") + (extra.ac ? ' autocomplete="' + extra.ac + '"' : "") + "></div>";
  }

  function listaIdiomas() {
    return perfil.idiomas.map((x, i) => '<div class="pf-item pf-item--idioma">' +
      '<div class="field"><label class="field__label" for="pf-id-' + i + '">Idioma</label><input class="field__input" id="pf-id-' + i + '" name="idioma' + i + '" data-l="idiomas" data-i="' + i + '" data-f="idioma" value="' + esc(dato(x.idioma)) + '"></div>' +
      '<div class="field"><label class="field__label" for="pf-nv-' + i + '">Nivel</label><select class="field__input" id="pf-nv-' + i + '" name="nivel' + i + '" data-l="idiomas" data-i="' + i + '" data-f="nivel">' + opciones(NIVELES, x.nivel) + "</select></div>" +
      '<button class="btn btn--ghost btn--sm pf-item__x" type="button" data-quitar="idiomas" data-i="' + i + '" aria-label="Quitar idioma ' + esc(x.idioma || i + 1) + '">Quitar</button></div>').join("");
  }
  function listaExp() {
    return perfil.experiencia.map((x, i) => '<div class="pf-item">' +
      '<div class="pf-row2"><div class="field"><label class="field__label" for="pf-ep-' + i + '">Puesto</label><input class="field__input" id="pf-ep-' + i + '" name="puesto' + i + '" data-l="experiencia" data-i="' + i + '" data-f="puesto" value="' + esc(dato(x.puesto)) + '"></div>' +
      '<div class="field"><label class="field__label" for="pf-el-' + i + '">Lugar</label><input class="field__input" id="pf-el-' + i + '" name="lugar' + i + '" data-l="experiencia" data-i="' + i + '" data-f="lugar" value="' + esc(dato(x.lugar)) + '"></div></div>' +
      '<div class="field"><label class="field__label" for="pf-ee-' + i + '">Periodo</label><input class="field__input" id="pf-ee-' + i + '" name="periodo' + i + '" data-l="experiencia" data-i="' + i + '" data-f="periodo" value="' + esc(dato(x.periodo)) + '" placeholder="Jul. a ago. 2025"></div>' +
      '<div class="field"><label class="field__label" for="pf-ed-' + i + '">Qué hiciste</label><textarea data-sin-traducir class="field__input" id="pf-ed-' + i + '" name="expdesc' + i + '" data-l="experiencia" data-i="' + i + '" data-f="descripcion" rows="3">' + esc(dato(x.descripcion)) + "</textarea></div>" +
      '<button class="btn btn--ghost btn--sm pf-item__x" type="button" data-quitar="experiencia" data-i="' + i + '">Quitar experiencia</button></div>').join("");
  }
  function listaProy() {
    return perfil.proyectos.map((x, i) => '<div class="pf-item">' +
      '<div class="field"><label class="field__label" for="pf-pn-' + i + '">Nombre del proyecto</label><input class="field__input" id="pf-pn-' + i + '" name="pnombre' + i + '" data-l="proyectos" data-i="' + i + '" data-f="nombre" value="' + esc(dato(x.nombre)) + '"></div>' +
      '<div class="field"><label class="field__label" for="pf-pd-' + i + '">Descripción</label><textarea data-sin-traducir class="field__input" id="pf-pd-' + i + '" name="pdesc' + i + '" data-l="proyectos" data-i="' + i + '" data-f="descripcion" rows="3">' + esc(dato(x.descripcion)) + "</textarea></div>" +
      '<div class="field"><label class="field__label" for="pf-pe-' + i + '">Enlace <span class="field__opt">(opcional)</span></label><input class="field__input" type="url" id="pf-pe-' + i + '" name="penlace' + i + '" data-l="proyectos" data-i="' + i + '" data-f="enlace" value="' + esc(x.enlace || "") + '" placeholder="https://"></div>' +
      '<button class="btn btn--ghost btn--sm pf-item__x" type="button" data-quitar="proyectos" data-i="' + i + '">Quitar proyecto</button></div>').join("");
  }
  function tagsHab() {
    return perfil.habilidades.map((h, i) => '<li class="pf-tag" data-sin-traducir>' + esc(dato(h)) + '<button type="button" data-quitar="habilidades" data-i="' + i + '" aria-label="' + esc(I.t("Quitar") + " " + dato(h)) + '">' + UI.icon("x") + "</button></li>").join("");
  }

  function formulario() {
    const f = $("#pf-form");
    f.innerHTML =
      '<section class="pf-card" aria-labelledby="pf-h-datos"><h2 id="pf-h-datos">Datos básicos</h2><p class="pf-sub">Lo básico para que te encuentren.</p>' +
      '<div class="pf-row2">' + campo("pf-nombre", "Nombre", perfil.nombre, { req: true, err: "Escribe tu nombre.", ac: "given-name", k: "nombre" }) + campo("pf-apellido", "Apellidos", perfil.apellido, { req: true, err: "Escribe tus apellidos.", ac: "family-name", k: "apellido" }) + "</div>" +
      campo("pf-universidad", "Universidad", perfil.universidad, { req: true, err: "Indica tu universidad.", k: "universidad" }) +
      '<div class="pf-row2">' + campo("pf-carrera", "Carrera", perfil.carrera, { req: true, err: "Indica qué estudias.", k: "carrera" }) +
      '<div class="field"><label class="field__label" for="pf-curso">Curso <span class="field__opt">(opcional)</span></label><select class="field__input" id="pf-curso" name="curso" data-k="curso">' + opciones(CURSOS, perfil.curso, "Elige curso") + "</select></div></div>" +
      '<div class="pf-row2">' + campo("pf-ciudad", "Ciudad", perfil.ciudad, { k: "ciudad", ac: "address-level2" }) +
      '<div class="field"><label class="field__label" for="pf-pais">País</label><select class="field__input" id="pf-pais" name="pais" data-k="pais">' + opciones(DEMO.paises, perfil.pais) + "</select></div></div>" +
      '<div class="field"><label class="field__label" for="pf-titular">Titular<span class="field__req" aria-hidden="true"> *</span></label><input class="field__input" id="pf-titular" name="titular" data-k="titular" required minlength="10" maxlength="140" value="' + esc(dato(perfil.titular)) + '" data-error="Escribe una frase corta sobre ti, de al menos 10 caracteres." placeholder="Ej.: Estudiante de Diseño que hace identidades visuales"><p class="field__hint">Una frase que diga quién eres y qué buscas.</p></div></section>' +

      '<section class="pf-card" aria-labelledby="pf-h-idi"><h2 id="pf-h-idi">Idiomas</h2><p class="pf-sub">Añade los que hablas y con qué nivel.</p><div id="pf-l-idiomas">' + listaIdiomas() + '</div><button class="btn btn--outline btn--sm pf-add" type="button" data-nuevo="idiomas">Añadir idioma</button></section>' +

      '<section class="pf-card" aria-labelledby="pf-h-hab"><h2 id="pf-h-hab">Habilidades</h2><p class="pf-sub">Escribe una y pulsa Intro.</p>' +
      '<div class="pf-addrow"><label class="visually-hidden" for="pf-hab-in">Nueva habilidad</label><input class="field__input" id="pf-hab-in" type="text" maxlength="40" placeholder="Ej.: Figma"><button class="btn btn--outline" type="button" id="pf-hab-add">Añadir</button></div>' +
      '<ul class="pf-tags" id="pf-l-habilidades" aria-label="Tus habilidades">' + tagsHab() + "</ul></section>" +

      '<section class="pf-card" aria-labelledby="pf-h-exp"><h2 id="pf-h-exp">Experiencia</h2><p class="pf-sub">Prácticas, trabajos, voluntariados.</p><div id="pf-l-experiencia">' + listaExp() + '</div><button class="btn btn--outline btn--sm pf-add" type="button" data-nuevo="experiencia">Añadir experiencia</button></section>' +

      '<section class="pf-card" aria-labelledby="pf-h-pro"><h2 id="pf-h-pro">Proyectos y portafolio</h2><p class="pf-sub">Trabajos propios o de clase que puedas enseñar.</p><div id="pf-l-proyectos">' + listaProy() + '</div><button class="btn btn--outline btn--sm pf-add" type="button" data-nuevo="proyectos">Añadir proyecto</button></section>' +

      '<section class="pf-card" id="intereses" aria-labelledby="pf-h-int"><h2 id="pf-h-int">Intereses</h2><p class="pf-sub">Toca los que te representen.</p><div id="pf-chips" aria-label="Intereses"></div></section>' +

      '<section class="pf-card" aria-labelledby="pf-h-dis"><h2 id="pf-h-dis">Disponibilidad, Erasmus y CV</h2>' +
      '<label class="pf-switch"><input type="checkbox" role="switch" id="pf-disp" name="disponible" data-k="disponible"' + (perfil.disponible ? " checked" : "") + '><span>Estoy disponible para prácticas o proyectos</span></label>' +
      '<div class="field" style="margin-top:14px"><label class="field__label" for="pf-erasmus">Erasmus <span class="field__opt">(opcional)</span></label><input class="field__input" id="pf-erasmus" name="erasmus" data-k="erasmus" value="' + esc(dato(perfil.erasmus)) + '" placeholder="Ej.: Lisboa 2025-26"></div>' +
      '<div class="field field--file" id="cv"><label class="field__label" for="pf-cv">CV <span class="field__opt">(opcional)</span></label><input class="pf-file__input" type="file" id="pf-cv" name="cv" accept=".pdf,.doc,.docx"><label class="pf-file" for="pf-cv">' + UI.iconColor("cv", 36) + '<span><strong>Subir mi CV</strong><small>PDF o Word · máx. 5 MB</small></span><span class="btn btn--ghost btn--sm" aria-hidden="true">Elegir archivo</span></label><p class="field__hint">En la demo solo se guarda el nombre del archivo, no el archivo.</p>' +
      '<div class="pf-cv" id="pf-cv-nombre" aria-live="polite"></div></div></section>' +

      '<div class="pf-save form-actions"><button class="btn btn--primary" type="submit">Guardar perfil</button></div>';

    chipsInt = UI.chips($("#pf-chips"), INTERESES.concat(perfil.intereses.filter((i) => !INTERESES.includes(i))).map((n) => ({ id: n, nombre: n })),
      { multiple: true, inicial: perfil.intereses, alCambiar: (v) => { perfil.intereses = v; vista(); } });
    cvNombre();
  }

  function cvNombre() {
    const el = $("#pf-cv-nombre");
    if (!el) return;
    el.innerHTML = perfil.cv ? "<strong>Archivo</strong> " + propio(perfil.cv) + ' <button class="btn btn--ghost btn--sm" type="button" data-quitar-cv>Quitar</button>' : '<span class="pf-file__none">Ningún archivo seleccionado</span>';
  }

  function pct() {
    const p = perfil;
    const hechos = [p.nombre, p.apellido, p.universidad, p.carrera, p.curso, p.ciudad, p.titular, p.idiomas.length, p.habilidades.length, p.experiencia.length, p.proyectos.length, p.intereses.length, p.cv];
    return Math.round((hechos.filter((x) => (typeof x === "string" ? x.trim() : x)).length / hechos.length) * 100);
  }

  function vista() {
    const p = perfil, n = pct();
    const nombre = (p.nombre + " " + p.apellido).trim();
    const lugar = [p.ciudad && dato(p.ciudad), p.pais && nombrePais(p.pais)].filter(Boolean).join(", ");
    const sec = (t, cuerpo, ok) => '<section class="pf-pub__sec"><h3>' + t + "</h3>" + (ok ? cuerpo : '<p class="pf-pub__vacio">Aún sin rellenar.</p>') + "</section>";
    const tags = (l) => '<ul class="tags">' + l.map((x) => '<li class="tag" data-sin-traducir>' + esc(x) + "</li>").join("") + "</ul>";
    const enlaceSeguro = (u) => /^https?:\/\//i.test(u || "");
    $("#pf-preview").innerHTML = '<article class="pf-pub" aria-label="Vista pública de tu perfil">' +
      '<div class="pf-pub__banner">' + UI.sparkle(22).replace('class="sparkle"', 'class="sparkle" style="right:12%;top:18px"') + UI.sparkle(14).replace('class="sparkle"', 'class="sparkle" style="right:28%;top:56px"') + "</div>" +
      '<div class="pf-pub__top">' + (nombre ? UI.avatar(p.nombre, p.apellido, { size: "lg" }) : '<span class="pf-pub__ph" aria-hidden="true">' + UI.icon("user-round") + "</span>") +
      '<h2 class="pf-pub__name">' + (nombre ? propio(nombre) : "Tu nombre") + '</h2><p class="pf-pub__titular">' + (p.titular ? propio(dato(p.titular)) : "Tu titular aparecerá aquí.") + "</p>" +
      '<div class="pf-pub__meta">' + (p.universidad ? '<span class="tag" data-sin-traducir>' + esc(p.universidad) + "</span>" : "") + (p.carrera ? '<span class="tag" data-sin-traducir>' + esc(dato(p.carrera) + (p.curso ? " · " + I.t(p.curso) : "")) + "</span>" : "") +
      (lugar ? '<span class="tag" data-sin-traducir>' + esc(lugar) + "</span>" : "") + (p.disponible ? '<span class="pf-disp">Disponible</span>' : "") + "</div></div>" +
      '<div class="pf-pub__bar"><div class="progress"><div class="progress__head"><span>Completa tu perfil</span><span>' + n + ' %</span></div><div class="progress__track" role="progressbar" aria-valuenow="' + n + '" aria-valuemin="0" aria-valuemax="100" aria-label="Perfil completado"><span class="progress__bar" style="--v:' + n + '%"></span></div></div></div>' +
      sec("Idiomas", tags(p.idiomas.map((i) => dato(i.idioma) + (i.nivel ? " · " + I.t(i.nivel) : ""))), p.idiomas.length) +
      sec("Habilidades", tags(p.habilidades.map(dato)), p.habilidades.length) +
      sec("Experiencia", '<ul class="plain">' + p.experiencia.map((x) => "<li>" + propio(dato(x.puesto), "strong") + '<br><span class="muted" data-sin-traducir>' + esc([x.lugar, x.periodo].filter(Boolean).map(dato).join(" · ")) + "</span>" + (x.descripcion ? propio(dato(x.descripcion), "p") : "") + "</li>").join("") + "</ul>", p.experiencia.length) +
      sec("Proyectos", '<ul class="plain">' + p.proyectos.map((x) => "<li>" + propio(dato(x.nombre), "strong") + (x.descripcion ? propio(dato(x.descripcion), "p") : "") + (enlaceSeguro(x.enlace) ? '<a class="link-arrow" href="' + esc(x.enlace) + '" rel="noopener noreferrer" target="_blank">Ver proyecto</a>' : "") + "</li>").join("") + "</ul>", p.proyectos.length) +
      // Los intereses salen de una lista cerrada: se traducen siempre
      sec("Intereses", tags(p.intereses.map((i) => I.t(i))), p.intereses.length) +
      (p.erasmus ? '<section class="pf-pub__sec"><h3>Erasmus</h3>' + propio(dato(p.erasmus), "p") + "</section>" : "") +
      (p.cv ? '<section class="pf-pub__sec"><h3>CV</h3>' + propio(p.cv, "p") + "</section>" : "") + "</article>";
  }

  // Al cambiar de idioma no se repinta el formulario: solo se actualizan los campos que aún tienen texto de ejemplo.
  function alCambiarIdioma() {
    $("#pf-form").querySelectorAll("[data-k], [data-f]").forEach((c) => {
      if (c.tagName === "SELECT" || c.type === "checkbox") return;
      const v = c.dataset.k ? perfil[c.dataset.k] : ((perfil[c.dataset.l] || [])[+c.dataset.i] || {})[c.dataset.f];
      if (perfil.ejemplo && DE_EJEMPLO.has(v)) c.value = I.t(v);
    });
    repintarLista("habilidades");
    vista();
    // El resumen de errores cita los rótulos: se rehace en el idioma nuevo sin mover el foco
    const f = $("#pf-form");
    if (f.querySelector(".form-summary")) { const foco = document.activeElement; UI.validar(f); if (foco && foco.focus) foco.focus(); }
  }

  function repintarLista(k) {
    const m = { idiomas: listaIdiomas, experiencia: listaExp, proyectos: listaProy, habilidades: tagsHab };
    $("#pf-l-" + k).innerHTML = m[k]();
  }

  function errorCampo(c, mensaje) {
    const field = c.closest(".field");
    let err = field.querySelector(".field__error");
    if (!mensaje) { if (err) err.remove(); field.classList.remove("field--error"); c.removeAttribute("aria-invalid"); return; }
    if (!err) { err = document.createElement("p"); err.className = "field__error"; err.id = c.id + "-err"; err.setAttribute("role", "alert"); field.appendChild(err); }
    err.hidden = false;
    err.innerHTML = UI.icon("circle-alert", "icon icon--sm") + "<span>" + esc(mensaje) + "</span>";
    field.classList.add("field--error");
    c.setAttribute("aria-invalid", "true");
    c.setAttribute("aria-describedby", err.id);
  }
  // Una fila con datos pero sin nombre se perdía al guardar: ahora se pide el nombre
  function exigirNombres(f) {
    [["experiencia", "puesto", "Indica el puesto."], ["proyectos", "nombre", "Ponle un nombre al proyecto."]].forEach(([l, clave, msg]) => {
      f.querySelectorAll('[data-l="' + l + '"][data-f="' + clave + '"]').forEach((c) => {
        const fila = perfil[l][+c.dataset.i];
        c.required = Object.keys(fila).some((k) => k !== clave && String(fila[k] || "").trim());
        c.dataset.error = msg;
      });
    });
  }
  function revisarEnlaces(f) {
    let primero = null;
    f.querySelectorAll('input[type="url"]').forEach((c) => {
      let v = c.value.trim();
      if (v && !/^[a-z][a-z0-9+.-]*:/i.test(v)) v = "https://" + v;
      const mal = v && !/^https?:\/\/[^\s\/]+\.[^\s]{2,}$/i.test(v);
      if (!mal && v !== c.value) { c.value = v; perfil.proyectos[+c.dataset.i].enlace = v; }
      errorCampo(c, mal ? "Escribe un enlace válido, como https://ejemplo.com." : "");
      if (mal && !primero) primero = c;
    });
    if (primero) primero.focus();
    return !primero;
  }
  function elegirCv(input) {
    const archivo = input.files && input.files[0];
    let msg = "";
    if (archivo && !/\.(pdf|docx?)$/i.test(archivo.name)) msg = "El CV tiene que ser un PDF o un documento de Word.";
    else if (archivo && archivo.size > 5 * 1024 * 1024) msg = "El archivo pesa más de 5 MB.";
    if (msg) input.value = ""; else perfil.cv = archivo ? archivo.name : "";
    errorCampo(input, msg);
    cvNombre(); vista();
  }

  function enlazar() {
    const f = $("#pf-form");
    f.addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.k) perfil[t.dataset.k] = t.type === "checkbox" ? t.checked : t.value;
      else if (t.dataset.l) perfil[t.dataset.l][+t.dataset.i][t.dataset.f] = t.value;
      else return;
      vista();
    });
    f.addEventListener("change", (e) => {
      const t = e.target;
      if (t.id === "pf-cv") elegirCv(t);
      else if (t.dataset.k === "curso" || t.dataset.k === "pais" || t.dataset.l) { if (t.dataset.k) perfil[t.dataset.k] = t.value; else perfil[t.dataset.l][+t.dataset.i][t.dataset.f] = t.value; vista(); }
    });
    f.addEventListener("click", (e) => {
      const nuevo = e.target.closest("[data-nuevo]");
      if (nuevo) {
        const k = nuevo.dataset.nuevo;
        perfil[k].push(k === "idiomas" ? { idioma: "", nivel: "B1" } : k === "experiencia" ? { puesto: "", lugar: "", periodo: "", descripcion: "" } : { nombre: "", descripcion: "", enlace: "" });
        repintarLista(k);
        const ult = $("#pf-l-" + k).querySelector(".pf-item:last-child input");
        if (ult) ult.focus();
        vista();
        return;
      }
      const q = e.target.closest("[data-quitar]");
      if (q) {
        const k = q.dataset.quitar;
        perfil[k].splice(+q.dataset.i, 1); repintarLista(k); vista();
        (k === "habilidades" ? $("#pf-hab-in") : f.querySelector('[data-nuevo="' + k + '"]')).focus(); // el foco no se pierde
        return;
      }
      if (e.target.closest("[data-quitar-cv]")) { perfil.cv = ""; $("#pf-cv").value = ""; errorCampo($("#pf-cv"), ""); cvNombre(); vista(); $("#pf-cv").focus(); return; }
      if (e.target.closest("#pf-hab-add")) anadirHab();
    });
    f.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "pf-hab-in") { e.preventDefault(); anadirHab(); } });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      exigirNombres(f);
      if (!UI.validar(f) || !revisarEnlaces(f)) return;
      const limpio = completar(perfil);
      limpio.idiomas = limpio.idiomas.filter((i) => i.idioma.trim());
      limpio.experiencia = limpio.experiencia.filter((i) => i.puesto.trim());
      limpio.proyectos = limpio.proyectos.filter((i) => i.nombre.trim()).map((p) => Object.assign(p, { enlace: p.enlace ? p.enlace : null }));
      limpio.erasmus = limpio.erasmus ? limpio.erasmus : null;
      if (!Store.set("perfil", limpio)) { UI.toast("No se ha podido guardar en este navegador.", "error"); return; }
      perfil = completar(limpio);
      formulario(); vista(); avatarCabecera();
      $('#pf-form [type="submit"]').focus({ preventScroll: true });
      UI.toast("Perfil guardado.", "success");
    });
  }
  function anadirHab() {
    const i = $("#pf-hab-in"), v = i.value.trim();
    if (!v) return;
    if (!perfil.habilidades.some((h) => [h, dato(h)].some((x) => x.toLowerCase() === v.toLowerCase()))) { perfil.habilidades.push(v); repintarLista("habilidades"); vista(); }
    i.value = ""; i.focus();
  }

  function avatarCabecera() {
    const a = $(".topnav__avatar");
    if (a) a.innerHTML = UI.avatar(perfil.nombre || "Tu", perfil.apellido || "Perfil", { size: "md" });
  }
  function ponerEjemplo() {
    perfil = completar(DEMO.perfiles[0]);
    perfil.cv = perfil.cv || "cv-ejemplo.pdf";
    perfil.ejemplo = true;
    formulario(); vista();
    UI.toast("Perfil de ejemplo cargado. Pulsa Guardar si quieres conservarlo.");
  }
  // Si hay algo escrito sin guardar, se pregunta antes de pisarlo
  function cargarEjemplo() {
    if (JSON.stringify(perfil) === JSON.stringify(completar(Store.get("perfil")))) return ponerEjemplo();
    UI.modal({ titulo: "Cargar el perfil de ejemplo", html: "<p>Se sustituirá lo que has escrito y aún no has guardado.</p>", acciones: [
      { texto: "Cancelar", tipo: "ghost", onClick: (c) => c() },
      { texto: "Cargar ejemplo", tipo: "primary", onClick: (c) => { c(); ponerEjemplo(); } }
    ] });
  }
  function borrar() {
    UI.modal({ titulo: "Borrar perfil", html: "<p>Se borrará tu perfil guardado en este navegador. No se puede deshacer.</p>", acciones: [
      { texto: "Cancelar", tipo: "ghost", onClick: (c) => c() },
      { texto: "Borrar perfil", tipo: "primary", onClick: (c) => { Store.remove("perfil"); perfil = vacio(); formulario(); vista(); avatarCabecera(); c(); UI.toast("Perfil borrado."); } }
    ] });
  }

  function iniciar() {
    formulario(); enlazar(); vista();
    const mq = window.matchMedia("(min-width: 1024px)");
    const paneles = [$("#pf-editar"), $("#pf-publica")];
    const mostrarAmbos = () => { if (mq.matches) paneles.forEach((p) => { p.hidden = false; }); };
    const tabs = UI.tabs($("#pf-tabs"), mostrarAmbos);
    mostrarAmbos();
    const alMq = () => { if (mq.matches) mostrarAmbos(); else { const t = document.querySelector('#pf-tabs [role="tab"][aria-selected="true"]'); tabs.seleccionar(t.getAttribute("aria-controls")); } };
    if (mq.addEventListener) mq.addEventListener("change", alMq);
    const irAncla = () => {
      const id = (location.hash || "").slice(1);
      if (id !== "cv" && id !== "intereses") return;
      tabs.seleccionar("pf-editar");
      const el = document.getElementById(id);
      if (el) setTimeout(() => {
        el.scrollIntoView({ block: "center" });
        const c = el.querySelector(id === "cv" ? "#pf-cv" : ".chip");
        if (c) c.focus({ preventScroll: true, focusVisible: true });
      }, 50);
    };
    irAncla();
    window.addEventListener("hashchange", irAncla);
    $("#pf-ejemplo").addEventListener("click", cargarEjemplo);
    $("#pf-borrar").addEventListener("click", borrar);
    document.addEventListener("idioma", alCambiarIdioma);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
