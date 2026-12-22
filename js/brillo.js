// Purpurina: textura para letras y logo, y destellos que parpadean detrás del contenido de cada lámina.
(function () {
  "use strict";
  // ---------- Adornos planos ----------
  document.querySelectorAll(".destello").forEach((el) => {
    el.innerHTML = '<svg viewBox="0 0 150 92" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="75" cy="46" rx="70" ry="17" transform="rotate(-12 75 46)"/><ellipse cx="75" cy="46" rx="46" ry="11" transform="rotate(-12 75 46)"/></g><path fill="currentColor" d="M75 4C77 36 82 44 116 46 82 48 77 56 75 88 73 56 68 48 34 46 68 44 73 36 75 4Z"/></svg>';
  });
  document.querySelectorAll("[data-malla]").forEach((el) => {
    let d = "";
    for (let i = 0; i < 26; i++) {
      const t = i / 25, p = [];
      for (let x = 0; x <= 24; x++) {
        const u = x / 24;
        const y = 260 + Math.sin(u * 5.2 + t * 2.4) * (40 + 170 * Math.abs(t - .5)) + (t - .5) * 300 * Math.cos(u * 2.6);
        p.push((u * 720).toFixed(0) + " " + y.toFixed(1));
      }
      d += "M" + p.join("L");
    }
    const lado = el.dataset.malla === "izquierda" ? "left:-260px;bottom:-140px" : "right:-160px;top:-90px";
    el.insertAdjacentHTML("afterbegin", '<svg class="malla" style="' + lado + '" viewBox="0 0 720 520" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width=".8"/></svg>');
  });

  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
  const movil = window.matchMedia("(max-width: 640px)"); // en pantalla pequeña: más destellos, más grandes y más vivos
  function textura(fondo, motas) {
    const c = document.createElement("canvas"); c.width = c.height = 160; const x = c.getContext("2d");
    x.fillStyle = fondo; x.fillRect(0, 0, 160, 160);
    for (let i = 0; i < 2600; i++) { x.globalAlpha = .35 + Math.random() * .65; x.fillStyle = motas[i % motas.length]; const t = .6 + Math.random() * 1.5; x.fillRect(Math.random() * 160, Math.random() * 160, t, t); }
    return "url(" + c.toDataURL() + ")";
  }
  const raiz = document.documentElement.style;
  raiz.setProperty("--purpurina-azul", textura("#1035b4", ["#0a2788", "#2a55e0", "#0a2788", "#5f86ff", "#1035b4", "#c9d6ff"]));
  raiz.setProperty("--purpurina-oro", textura("#c98a12", ["#a86f08", "#e9b53a", "#8f5c05", "#f7d77c", "#c98a12", "#fff3c9"]));

  document.querySelectorAll(".lamina, .app-hero, [data-brillo]").forEach((l) => {
    const azul = l.matches(".lamina--azul, .promo, [data-brillo=azul]"), colores = azul ? ["#ffffff", "#f5c542", "#bcd0ff"] : ["#1035b4", "#d99a16", "#6f8ff0"];
    const c = document.createElement("canvas"), x = c.getContext("2d"); c.className = "purpurina"; c.setAttribute("aria-hidden", "true"); l.prepend(c);
    let w = 0, h = 0, p = [], estela = [], id = 0, antes = 0, visible = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const nueva = () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() < (movil.matches ? .3 : .2) ? (movil.matches ? 6 : 5) + Math.random() * 7 : (movil.matches ? 1.2 : .8) + Math.random() * 1.7, f: Math.random() * 6.3, v: .8 + Math.random() * 1.8, c: colores[Math.floor(Math.random() * 3)] });
    function punto(q, a) {
      x.globalAlpha = a; x.fillStyle = q.c;
      if (q.r > 3) { const r = q.r * (.6 + a * .4), k = r * .12; x.beginPath(); x.moveTo(q.x, q.y - r); x.quadraticCurveTo(q.x + k, q.y - k, q.x + r, q.y); x.quadraticCurveTo(q.x + k, q.y + k, q.x, q.y + r); x.quadraticCurveTo(q.x - k, q.y + k, q.x - r, q.y); x.quadraticCurveTo(q.x - k, q.y - k, q.x, q.y - r); x.fill(); }
      else { x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.3); x.fill(); }
    }
    function pintar(t) {
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
      p.forEach((q) => punto(q, (movil.matches ? .3 : .12) + (movil.matches ? .7 : .78) * Math.pow(.5 + .5 * Math.sin(t * q.v * (movil.matches ? 1.5 : 1) + q.f), 3)));
      estela = estela.filter((q) => t - q.t < .9);
      estela.forEach((q) => { q.y += .5; punto(q, 1 - (t - q.t) / .9); });
    }
    const bucle = (ms) => { id = requestAnimationFrame(bucle); if (ms - antes < 33) return; antes = ms; pintar(ms / 1000); };
    const revisar = () => { cancelAnimationFrame(id); if (visible && !document.hidden && !quieto.matches) id = requestAnimationFrame(bucle); else if (w) pintar(1); };
    new ResizeObserver(() => { if (w === l.clientWidth && h === l.clientHeight) return; w = l.clientWidth; h = l.clientHeight; c.width = w * dpr; c.height = h * dpr; p = Array.from({ length: Math.min(movil.matches ? 520 : 340, Math.round(w * h / (movil.matches ? 1200 : 2500))) }, nueva); pintar(1); }).observe(l);
    new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; revisar(); }).observe(l);
    document.addEventListener("visibilitychange", revisar); quieto.addEventListener("change", revisar);
    l.addEventListener("pointermove", (e) => {
      if (quieto.matches || estela.length > 50) return; const b = l.getBoundingClientRect();
      estela.push(Object.assign(nueva(), { x: e.clientX - b.left + (Math.random() - .5) * 26, y: e.clientY - b.top + (Math.random() - .5) * 26, r: Math.random() < .4 ? 4 + Math.random() * 5 : 1.6, t: performance.now() / 1000 }));
    }, { passive: true });
    // Con el dedo: al tocar o arrastrar salta un puñado de destellos
    const dedo = (e) => {
      if (quieto.matches || estela.length > 60) return; const b = l.getBoundingClientRect(), d = e.touches[0];
      for (let i = 0; i < 4; i++) estela.push(Object.assign(nueva(), { x: d.clientX - b.left + (Math.random() - .5) * 70, y: d.clientY - b.top + (Math.random() - .5) * 70, r: 4 + Math.random() * 6, t: performance.now() / 1000 }));
    };
    l.addEventListener("touchstart", dedo, { passive: true });
    l.addEventListener("touchmove", dedo, { passive: true });
  });
})();
