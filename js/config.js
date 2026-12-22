// Ajustes generales. Cambia aquí el nombre de la marca y se actualiza en toda la web.
window.CONFIG = {
  marca: "oportunidadeslife",
  marcaPartes: ["oportunidades", "life"], // la segunda parte va en dorado en el logo
  creadores: "Sofiia y Mohammed",
  lema: "Conecta. Aprende. Trabaja.",
  comisionFreelance: 0.08, // orientativa: la idea contempla entre el 5 % y el 10 %
  esDemo: true,
  hoy: "2026-12-20", // fecha de referencia para «Hace 2h», plazos, etc.
  // Navegación de la portada y páginas públicas
  navLanding: [
    { href: "practicas.html", nombre: "Oportunidades" },
    { href: "freelance.html", nombre: "Freelance" },
    { href: "socios.html", nombre: "Comunidad" },
    { href: "internacional.html", nombre: "Universidades" }
  ],
  // Navegación de la app (topnav y barra lateral/inferior del panel)
  navApp: [
    { href: "panel.html", nombre: "Inicio", seccion: "panel", icono: "house" },
    { href: "practicas.html", nombre: "Oportunidades", corto: "Prácticas", seccion: "practicas", icono: "briefcase" },
    { href: "freelance.html", nombre: "Freelance", seccion: "freelance", icono: "laptop" },
    { href: "socios.html", nombre: "Comunidad", seccion: "socios", icono: "users" },
    { href: "internacional.html", nombre: "Internacional", seccion: "internacional", icono: "globe" },
    { href: "perfil.html", nombre: "Mi perfil", corto: "Perfil", seccion: "perfil", icono: "user-round" }
  ]
};
