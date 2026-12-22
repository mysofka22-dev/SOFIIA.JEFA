// Buscador de países de la portada: tipo de oportunidad + país → ofertas de ejemplo.
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s), I = window.IDIOMAS, esc = UI.esc;
  const TIPOS = [["", "Todo"], ["practicas-internacionales", "Prácticas"], ["intercambio", "Intercambios"], ["movilidad", "Voluntariado"], ["empleo-remoto", "Trabajo remoto"]];
  const ETIQUETA = { erasmus: "Erasmus+", "practicas-internacionales": "Prácticas", intercambio: "Intercambio", "empleo-remoto": "Trabajo remoto", competicion: "Competición", beca: "Beca", movilidad: "Movilidad" };
  const TITULOS = new Set();
  let tipo = "", pais = "";
  const plano = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const grupo = (o) => (o.tipo === "erasmus" ? "intercambio" : o.tipo);
  // En la portada solo salen las ofertas que tienen traducción; el resto está en Internacional.
  DEMO.internacional.forEach((o) => { if (/^eu-/.test(o.id)) TITULOS.add(o.id); });

  function chips() {
    $("#pa-tipos").innerHTML = TIPOS.map(([id, n]) => '<button type="button" class="ficha" data-tipo="' + id + '" aria-pressed="' + (id === tipo) + '">' + esc(n) + "</button>").join("");
  }
  function lista() {
    const q = plano($("#pa-buscar").value.trim());
    const ps = DEMO.paises.map((p) => ({ id: p.id, n: I.pais(p.id), es: p.nombre })).filter((p) => !q || plano(p.n).includes(q) || plano(p.es).includes(q)).sort((a, b) => a.n.localeCompare(b.n, I.actual()));
    $("#pa-lista").innerHTML = (q ? "" : '<button type="button" class="ficha" data-pais="" aria-pressed="' + !pais + '">Toda Europa</button>') +
      ps.map((p) => '<button type="button" class="ficha" data-sin-traducir data-pais="' + p.id + '" aria-pressed="' + (p.id === pais) + '">' + esc(p.n) + "</button>").join("") +
      (ps.length ? "" : "<p>Ningún país coincide. Prueba con otro nombre.</p>");
  }
  function ofertas() {
    const r = DEMO.internacional.filter((o) => TITULOS.has(o.id) && (!tipo || grupo(o) === tipo) && (!pais || o.pais === pais)).sort((a, b) => a.plazo.localeCompare(b.plazo));
    $("#pa-total").innerHTML = "<span>Ofertas de ejemplo: " + r.length + "</span>";
    $("#pa-ofertas").innerHTML = r.slice(0, pais ? 8 : 4).map((o) =>
      '<article class="card pais-card"><span class="tag">' + esc(ETIQUETA[o.tipo] || "") + '</span><h3 class="gig-card__title"><a class="card__link" href="internacional.html#' + encodeURIComponent(o.id) + '">' + esc(o.titulo) + "</a></h3><p><span data-sin-traducir>" + esc(I.pais(o.pais)) + "</span><span> · " + "</span><span>" + esc(o.duracion) + '</span></p><p class="pais-card__plazo">' + esc(UI.plazo(o.plazo)) + "</p></article>").join("");
  }
  function marcar(caja, attr, v) { caja.querySelectorAll(".ficha").forEach((b) => b.setAttribute("aria-pressed", b.dataset[attr] === v)); }
  $("#pa-tipos").addEventListener("click", (e) => { const b = e.target.closest(".ficha"); if (b) { tipo = b.dataset.tipo; marcar($("#pa-tipos"), "tipo", tipo); ofertas(); } });
  $("#pa-lista").addEventListener("click", (e) => { const b = e.target.closest(".ficha"); if (b) { pais = b.dataset.pais; marcar($("#pa-lista"), "pais", pais); ofertas(); } });
  $("#pa-buscar").addEventListener("input", lista);
  document.addEventListener("idioma", () => { lista(); ofertas(); });
  chips(); lista(); ofertas();
})();
