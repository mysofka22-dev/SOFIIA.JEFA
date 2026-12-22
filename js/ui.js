// Ayudantes de interfaz compartidos. API global: window.UI (contrato con las páginas; no cambiar nombres ni firmas).
// Requiere js/icons.js (window.ICONS). window.FOTOS y window.CONFIG son opcionales.
(function () {
  "use strict";

  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const GRADIENTES = [
    ["#2A55E0", "#1035B4"], ["#1E63C8", "#0B3E8F"], ["#3B63E5", "#1B3FBF"],
    ["#0F6FA8", "#0A4A78"], ["#4A5FA8", "#2B3C7A"], ["#96660A", "#7A5206"]
  ];
  const COLORES_LOGO = ["#4285F4", "#EA4335", "#34A853", "#F4B400", "#7B61FF", "#0F9D8A", "#E8710A"];
  const SELLOS = {
    practicas: ["briefcase", "PRÁCTICAS"], freelance: ["palette", "FREELANCE"], socios: ["handshake", "SOCIOS"],
    internacional: ["globe", "INTERNACIONAL"], perfil: ["user-round", "PERFIL"],
    empresas: ["building-2", "EMPRESAS"], universidades: ["graduation-cap", "UNIVERSIDADES"]
  };

  function hash(texto) {
    let h = 0;
    const s = String(texto || "");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function hoy() {
    const h = window.CONFIG && window.CONFIG.hoy;
    return h ? new Date(h + "T12:00:00") : new Date();
  }
  function parseFecha(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  // ---------- Iconos y decoración ----------
  function icon(nombre, clase = "icon") {
    const interior = window.ICONS && window.ICONS[nombre];
    if (!interior) {
      if (window.console) console.warn("UI.icon: no existe el icono «" + nombre + "»");
      return "";
    }
    return '<svg class="' + esc(clase) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + interior + "</svg>";
  }
  function iconBox(nombre, clase = "") {
    return '<span class="icon-box' + (clase ? " " + esc(clase) : "") + '">' + icon(nombre, "icon") + "</span>";
  }
  // Icono de color (duotono) de window.ICONOS_COLOR; cada inserción lleva ids de degradado propios.
  function iconColor(nombre, size = 48) {
    const base = window.ICONOS_COLOR && window.ICONOS_COLOR[nombre];
    if (!base) {
      if (window.console) console.warn("UI.iconColor: no existe el icono «" + nombre + "»");
      return "";
    }
    const sufijo = Math.random().toString(36).slice(2, 8);
    return base.split("ic-" + nombre + "-").join("ic-" + nombre + "-" + sufijo + "-")
      .replace(/^<svg /, '<svg aria-hidden="true" focusable="false" class="icon-color" ')
      .replace(/width="48" height="48"/, 'width="' + size + '" height="' + size + '"');
  }
  function sparkle(size = 20) {
    return '<svg class="sparkle" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C12 6.6 17.4 12 24 12 17.4 12 12 17.4 12 24 12 17.4 6.6 12 0 12 6.6 12 12 6.6 12 0Z"/></svg>';
  }

  // ---------- Personas y empresas de ejemplo ----------
  function avatar(nombre, apellido, opciones = {}) {
    const { size = "md", label = false } = opciones;
    const partes = String(nombre || "").trim().split(/\s+/);
    let ap = String(apellido || "").trim();
    if (!ap && partes.length > 1) ap = partes[1];
    const ini = ((partes[0] || "?").charAt(0) + (ap.charAt(0) || "")).toUpperCase();
    const g = GRADIENTES[hash(nombre + " " + apellido) % GRADIENTES.length];
    const cls = "avatar" + (size === "sm" ? " avatar--sm" : size === "lg" ? " avatar--lg" : "");
    const accesible = label
      ? 'role="img" aria-label="' + esc((String(nombre || "") + " " + String(apellido || "")).trim()) + ' (ejemplo)"'
      : 'aria-hidden="true"';
    return '<span class="' + cls + '" ' + accesible + ' style="--avatar-bg:linear-gradient(135deg,' + g[0] + "," + g[1] + ')">' + esc(ini) + "</span>";
  }
  function logo(nombreEmpresa, opciones = {}) {
    const { size = 64 } = opciones;
    const logos = window.LOGOS_EMPRESAS;
    const src = logos && Object.prototype.hasOwnProperty.call(logos, nombreEmpresa) ? logos[nombreEmpresa] : "";
    if (src) {
      const lado = Math.round(size * 0.7);
      return '<span class="logo-box" role="img" aria-label="Logo de ' + esc(nombreEmpresa) + ' (empresa de ejemplo)" style="--logo-size:' + size + 'px"><img src="' + esc(src) + '" alt="" width="' + lado + '" height="' + lado + '"></span>';
    }
    const palabras = String(nombreEmpresa || "?").trim().split(/\s+/);
    const letras = palabras.length > 1 ? palabras[0].charAt(0) + palabras[1].charAt(0) : (palabras[0] || "?").slice(0, 2);
    const color = COLORES_LOGO[hash(nombreEmpresa) % COLORES_LOGO.length];
    const letra = letras.charAt(0).toUpperCase() + letras.slice(1).toLowerCase();
    return '<span class="logo-box" role="img" aria-label="Logo de ejemplo de ' + esc(nombreEmpresa) + '" style="--logo-size:' + size + "px;color:" + color + '">' + esc(letra) + "</span>";
  }
  function stamp(seccion, opciones = {}) {
    const { size = 96, label = true, rotate = -4 } = opciones;
    const def = SELLOS[seccion];
    if (!def) return "";
    const interior = (window.ICONS && window.ICONS[def[0]]) || "";
    const nombre = def[1].charAt(0) + def[1].slice(1).toLowerCase();
    const acc = label ? 'role="img" aria-label="Sello de ' + esc(nombre) + '"' : 'aria-hidden="true"';
    return '<svg class="stamp" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" ' + acc + ' style="color:var(--sec-' + seccion + ",var(--primary));transform:rotate(" + rotate + 'deg)">' +
      '<circle cx="50" cy="50" r="47" fill="#fff" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="41" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<g transform="translate(36 24) scale(1.1667)" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + interior + "</g>" +
      '<text x="50" y="70" text-anchor="middle" font-size="' + (def[1].length > 10 ? 8 : 10) + '" font-weight="800" letter-spacing=".5" fill="currentColor">' + esc(def[1]) + "</text></svg>";
  }

  // ---------- Fotos ----------
  function foto(categoria, indice = 0) {
    const lista = window.FOTOS && window.FOTOS[categoria];
    if (!lista || !lista.length) return null;
    const f = lista[((indice % lista.length) + lista.length) % lista.length];
    return { src: f.src, alt: f.alt || "", credito: f.credito || "" };
  }
  function photo(categoria, indice = 0, opciones = {}) {
    const { tilt = "", tape = false, credit = true, clase = "" } = opciones;
    const f = foto(categoria, indice);
    if (!f) return "";
    const cls = "photo" + (tilt ? " photo--tilt-" + tilt : "") + (clase ? " " + clase : "");
    return '<figure class="' + esc(cls) + '">' + (tape ? '<span class="photo__tape" aria-hidden="true"></span>' : "") +
      '<img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" loading="lazy">' +
      (credit && f.credito ? '<figcaption class="photo__credit">Foto: ' + esc(f.credito) + "</figcaption>" : "") + "</figure>";
  }
  function media(categoria, indice = 0) {
    const f = foto(categoria, indice);
    if (!f) return "";
    return '<div class="card__media"><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" loading="lazy"></div>';
  }

  // ---------- Formato ----------
  function fecha(iso) {
    const d = parseFecha(iso);
    return d ? d.getDate() + " " + MESES[d.getMonth()] + " " + d.getFullYear() : "";
  }
  function plazo(iso) {
    const d = parseFecha(iso);
    if (!d) return "";
    const h = hoy();
    const base = new Date(h.getFullYear(), h.getMonth(), h.getDate());
    const dias = Math.round((d - base) / 86400000);
    if (dias < 0) return "Plazo cerrado";
    if (dias === 0) return "Cierra hoy";
    return dias === 1 ? "Queda 1 día" : "Quedan " + dias + " días";
  }
  function euros(n) {
    const v = Math.round(Number(n) || 0);
    return String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".").replace(/^/, v < 0 ? "-" : "") + "\u00A0€";
  }
  function hace(iso) {
    let s = String(iso || "");
    if (!s) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s += "T09:00:00";
    const t = new Date(s);
    if (isNaN(t)) return "";
    // Lo que crea la persona lleva la hora real, posterior a la fecha de referencia de la demo
    const ref = t > hoy() ? Date.now() : hoy();
    if (ref - t < 3600000 && t > hoy()) return "Ahora mismo";
    const horas = Math.max(1, Math.floor((ref - t) / 3600000));
    if (horas < 24) return "Hace " + horas + "h";
    const dias = Math.floor(horas / 24);
    if (dias < 14) return "Hace " + dias + "d";
    const sem = Math.floor(dias / 7);
    if (sem < 9) return "Hace " + sem + " sem";
    const meses = Math.floor(dias / 30);
    return "Hace " + meses + (meses === 1 ? " mes" : " meses");
  }

  // ---------- Toast ----------
  function toast(mensaje, tipo = "success") {
    let region = document.querySelector(".toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "toast-region";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "true");
      document.body.appendChild(region);
    }
    const t = document.createElement("div");
    t.className = "toast toast--" + (tipo === "error" ? "error" : "success");
    t.setAttribute("role", "status");
    t.innerHTML = '<span class="toast__icon">' + icon(tipo === "error" ? "circle-alert" : "check", "icon") + "</span><p>" + esc(mensaje) + "</p>";
    region.appendChild(t);
    let restante = 4000, inicio = Date.now(), reloj;
    const quitar = () => { t.setAttribute("data-saliendo", ""); setTimeout(() => t.remove(), 200); };
    const armar = () => { inicio = Date.now(); reloj = setTimeout(quitar, restante); };
    const pausar = () => { clearTimeout(reloj); restante -= Date.now() - inicio; };
    t.addEventListener("mouseenter", pausar);
    t.addEventListener("mouseleave", armar);
    t.addEventListener("focusin", pausar);
    t.addEventListener("focusout", armar);
    armar();
    return t;
  }

  // ---------- Modal reutilizable ----------
  let disparador = null;
  function modal(opciones = {}) {
    const { titulo = "", html = "", acciones = [], seccion = "" } = opciones;
    let dialog = document.getElementById("ui-modal");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "ui-modal";
      dialog.className = "modal";
      dialog.setAttribute("aria-labelledby", "ui-modal-title");
      dialog.innerHTML =
        '<div class="modal__panel"><header class="modal__head"><h2 class="modal__title" id="ui-modal-title" tabindex="-1"></h2>' +
        '<button class="modal__close" type="button" aria-label="Cerrar">' + icon("x") + '</button></header>' +
        '<div class="modal__body"></div><footer class="modal__foot"></footer></div>';
      document.body.appendChild(dialog);
      dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
      dialog.querySelector(".modal__close").addEventListener("click", () => dialog.close());
      dialog.addEventListener("close", () => {
        const d = disparador; disparador = null;
        if (d && document.contains(d)) d.focus();
        else { const m = document.getElementById("main"); if (m) { m.tabIndex = -1; m.focus({ preventScroll: true }); } } // el botón se ha repintado
      });
    }
    if (!dialog.open) disparador = document.activeElement;
    dialog.className = "modal" + (seccion ? " sec-" + seccion : "");
    const titleEl = dialog.querySelector(".modal__title");
    const body = dialog.querySelector(".modal__body");
    const foot = dialog.querySelector(".modal__foot");
    titleEl.textContent = titulo;
    body.innerHTML = html;
    body.scrollTop = 0;
    foot.innerHTML = "";
    const cerrar = () => { if (dialog.open) dialog.close(); };
    acciones.forEach((a) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn " + (a.tipo === "primary" ? "btn--primary" : "btn--ghost");
      b.textContent = a.texto;
      b.addEventListener("click", () => a.onClick && a.onClick(cerrar));
      foot.appendChild(b);
    });
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    }
    const primero = body.querySelector("input:not([type=hidden]),select,textarea");
    (primero || titleEl).focus();
    return { dialog, body, foot, cerrar };
  }

  // ---------- Validación ----------
  function etiquetaDe(campo) {
    const f = campo.closest(".field");
    const l = (f && f.querySelector("label")) || (campo.id && document.querySelector('label[for="' + campo.id + '"]'));
    return l ? l.textContent.replace(/\*|\([^)]*\)\s*$/g, "").trim() : (campo.name || "Campo");
  }
  function errorDe(campo) {
    const v = campo.value.trim();
    if (campo.type === "checkbox" || campo.type === "radio") {
      return campo.required && !campo.checked ? campo.dataset.error || "Este campo es obligatorio." : "";
    }
    if (campo.type === "file") {
      return campo.required && !(campo.files && campo.files.length) ? campo.dataset.error || "Adjunta un archivo." : "";
    }
    if (campo.required && !v) return campo.dataset.error || "Este campo es obligatorio.";
    if (v && campo.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return campo.dataset.error || "Escribe un correo válido, como nombre@ejemplo.com.";
    const min = parseInt(campo.getAttribute("minlength"), 10);
    if (v && min && v.length < min) return campo.dataset.error || "Escribe al menos " + min + " caracteres.";
    const val = campo.validity;
    if (val && campo.type === "url" && val.typeMismatch) return "Escribe un enlace completo, como https://ejemplo.com.";
    if (val && val.badInput) return "Escribe un valor válido.";
    if (val && val.rangeUnderflow) return campo.type === "date" ? "La fecha ya ha pasado." : "El valor mínimo es " + campo.min + ".";
    if (val && val.rangeOverflow) return campo.type === "date" ? "La fecha es demasiado lejana." : "El valor máximo es " + campo.max + ".";
    if (val && val.stepMismatch) return "Escribe un valor válido.";
    return "";
  }
  function pintarCampo(campo, mensaje) {
    const field = campo.closest(".field");
    if (!campo.id) campo.id = "c-" + Math.random().toString(36).slice(2, 8);
    if (!field) { campo.setAttribute("aria-invalid", mensaje ? "true" : "false"); return; }
    let err = field.querySelector(".field__error");
    if (mensaje) {
      if (!err) {
        err = document.createElement("p");
        err.className = "field__error";
        err.id = campo.id + "-err";
        err.setAttribute("role", "alert");
        field.appendChild(err);
      }
      err.hidden = false;
      err.innerHTML = icon("circle-alert", "icon icon--sm") + "<span>" + esc(mensaje) + "</span>";
      field.classList.add("field--error");
      campo.setAttribute("aria-invalid", "true");
      const ids = (campo.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      if (err.id && !ids.includes(err.id)) { ids.push(err.id); campo.setAttribute("aria-describedby", ids.join(" ")); }
    } else {
      if (err) { err.hidden = true; err.innerHTML = ""; }
      field.classList.remove("field--error");
      campo.removeAttribute("aria-invalid");
    }
  }
  function validar(form) {
    const campos = Array.from(form.elements).filter((c) => c.name !== undefined && !c.disabled && c.type !== "submit" && c.type !== "button" && c.tagName !== "FIELDSET" && c.type !== "hidden");
    const fallos = [];
    campos.forEach((c) => {
      const msg = errorDe(c);
      pintarCampo(c, msg);
      if (msg) fallos.push({ campo: c, msg });
      if (!c.dataset.uiValidar) {
        c.dataset.uiValidar = "1";
        c.addEventListener("input", () => { if (c.getAttribute("aria-invalid") === "true" && !errorDe(c)) pintarCampo(c, ""); });
        c.addEventListener("change", () => { if (c.getAttribute("aria-invalid") === "true" && !errorDe(c)) pintarCampo(c, ""); });
      }
    });
    let resumen = form.querySelector(".form-summary");
    if (!fallos.length) { if (resumen) resumen.remove(); return true; }
    if (!resumen) {
      resumen = document.createElement("div");
      resumen.className = "form-summary";
      resumen.setAttribute("role", "alert");
      resumen.tabIndex = -1;
      form.insertBefore(resumen, form.firstChild);
    }
    resumen.innerHTML = '<p class="form-summary__title">Revisa ' + (fallos.length === 1 ? "este campo" : "estos " + fallos.length + " campos") + "</p><ul>" +
      fallos.map((f) => '<li><a href="#' + esc(f.campo.id) + '" data-campo="' + esc(f.campo.id) + '">' + esc(etiquetaDe(f.campo)) + ": " + esc(f.msg) + "</a></li>").join("") + "</ul>";
    resumen.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const c = document.getElementById(a.dataset.campo);
      if (c) c.focus();
    }));
    resumen.focus();
    return false;
  }

  // ---------- Chips ----------
  function chips(contenedor, opciones, cfg = {}) {
    const { multiple = false, alCambiar, inicial } = cfg;
    const lista = multiple ? opciones.slice() : [{ id: "", nombre: "Todos" }].concat(opciones);
    let sel = multiple ? (Array.isArray(inicial) ? inicial.slice() : []) : (inicial != null ? inicial : "");
    if (!contenedor.getAttribute("role")) contenedor.setAttribute("role", "group");
    contenedor.classList.add("chips");
    contenedor.innerHTML = lista.map((o) => '<button class="chip" type="button" data-id="' + esc(o.id) + '" aria-pressed="false">' + esc(o.nombre) + "</button>").join("");
    const botones = Array.from(contenedor.querySelectorAll(".chip"));
    function pintar() {
      botones.forEach((b) => {
        const on = multiple ? sel.includes(b.dataset.id) : sel === b.dataset.id;
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    contenedor.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b || !contenedor.contains(b) || b.disabled) return;
      const id = b.dataset.id;
      if (multiple) sel = sel.includes(id) ? sel.filter((x) => x !== id) : sel.concat(id);
      else sel = id;
      pintar();
      if (alCambiar) alCambiar(multiple ? sel.slice() : sel);
    });
    pintar();
    return {
      get: () => (multiple ? sel.slice() : sel),
      set(v) { sel = multiple ? (v || []).slice() : (v == null ? "" : v); pintar(); }
    };
  }

  // ---------- Filtros plegables (móvil) ----------
  function filtrosPlegables(boton, panel) {
    if (!boton || !panel) return;
    if (!panel.id) panel.id = "filtros-" + Math.random().toString(36).slice(2, 6);
    boton.setAttribute("aria-controls", panel.id);
    boton.classList.add("filters-toggle");
    boton.innerHTML = icon("sliders-horizontal") + '<span data-filtros-texto>Filtros</span>' + icon("chevron-down");
    if (!panel.querySelector(".filters__close")) {
      const x = document.createElement("button");
      x.type = "button";
      x.className = "icon-btn icon-btn--soft filters__close";
      x.setAttribute("aria-label", "Cerrar filtros");
      x.innerHTML = icon("x");
      panel.insertBefore(x, panel.firstChild);
      x.addEventListener("click", () => poner(false, true));
    }
    function poner(abierto, devolverFoco) {
      panel.setAttribute("data-collapsed", abierto ? "false" : "true");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
      if (!abierto && devolverFoco) boton.focus();
    }
    poner(false);
    boton.addEventListener("click", () => poner(boton.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") poner(false, true);
    });
  }
  filtrosPlegables.contar = function (boton, n) {
    const t = boton && boton.querySelector("[data-filtros-texto]");
    if (t) t.textContent = n > 0 ? "Filtros (" + n + ")" : "Filtros";
  };

  // ---------- Extra: pestañas accesibles ----------
  // UI.tabs(contenedor): contenedor con .tabs [role=tablist] > .tabs__tab[aria-controls] y paneles .tabs__panel. Devuelve { seleccionar(id) }.
  function tabs(contenedor, alCambiar) {
    const lista = contenedor.querySelector('[role="tablist"]');
    const pestanas = Array.from(lista.querySelectorAll('[role="tab"]'));
    function sel(tab, foco) {
      pestanas.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        const p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (foco) tab.focus();
      if (alCambiar) alCambiar(tab.getAttribute("aria-controls"));
    }
    pestanas.forEach((t, i) => {
      t.addEventListener("click", () => sel(t));
      t.addEventListener("keydown", (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (e.key === "Home") { e.preventDefault(); sel(pestanas[0], true); }
        else if (e.key === "End") { e.preventDefault(); sel(pestanas[pestanas.length - 1], true); }
        else if (k) { e.preventDefault(); sel(pestanas[(i + k + pestanas.length) % pestanas.length], true); }
      });
    });
    sel(pestanas.find((t) => t.getAttribute("aria-selected") === "true") || pestanas[0]);
    return { seleccionar: (id) => { const t = pestanas.find((x) => x.getAttribute("aria-controls") === id); if (t) sel(t); } };
  }

  window.UI = { icon, esc, avatar, logo, stamp, foto, photo, media, toast, modal, fecha, plazo, euros, hace, validar, chips, filtrosPlegables, sparkle, iconBox, tabs, iconColor };
})();
