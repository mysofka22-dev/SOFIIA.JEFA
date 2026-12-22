// Completa los datos de ejemplo con el resto de países de Europa: cuatro ofertas ficticias por país.
// Se carga después de data.js.
(function () {
  "use strict";
  const P = "al|Albania|Tirana,ad|Andorra|Andorra la Vieja,at|Austria|Viena,be|Bélgica|Bruselas,ba|Bosnia y Herzegovina|Sarajevo,bg|Bulgaria|Sofía,ch|Suiza|Berna,cy|Chipre|Nicosia,cz|Chequia|Praga,de|Alemania|Berlín,dk|Dinamarca|Copenhague,ee|Estonia|Tallin,es|España|Madrid,fi|Finlandia|Helsinki,fr|Francia|París,gb|Reino Unido|Londres,gr|Grecia|Atenas,hr|Croacia|Zagreb,hu|Hungría|Budapest,ie|Irlanda|Dublín,is|Islandia|Reikiavik,it|Italia|Roma,li|Liechtenstein|Vaduz,lt|Lituania|Vilna,lu|Luxemburgo|Luxemburgo,lv|Letonia|Riga,mc|Mónaco|Mónaco,md|Moldavia|Chisináu,me|Montenegro|Podgorica,mk|Macedonia del Norte|Skopie,mt|Malta|La Valeta,nl|Países Bajos|Ámsterdam,no|Noruega|Oslo,pl|Polonia|Varsovia,pt|Portugal|Lisboa,ro|Rumanía|Bucarest,rs|Serbia|Belgrado,se|Suecia|Estocolmo,si|Eslovenia|Liubliana,sk|Eslovaquia|Bratislava,sm|San Marino|San Marino,ua|Ucrania|Kyiv,va|Ciudad del Vaticano|Ciudad del Vaticano,xk|Kosovo|Pristina".split(",").map((x) => x.split("|"));
  const practicas = ["Prácticas de marketing digital", "Prácticas de diseño gráfico", "Prácticas de desarrollo web", "Prácticas en turismo y eventos", "Prácticas de análisis de datos"];
  P.forEach(([id, nombre, ciudad], i) => {
    if (!DEMO.paises.some((p) => p.id === id)) DEMO.paises.push({ id, nombre });
    const alta = (k, tipo, titulo, duracion, dirigidoA, descripcion) => {
      const d = new Date(Date.UTC(2027, 0, 20 + (i * 7 + k * 23) % 110));
      DEMO.internacional.push({ id: "eu-" + id + "-" + k, tipo, titulo, organizacion: "Organización de ejemplo", pais: id, ciudad: tipo === "empleo-remoto" ? "" : ciudad, plazo: d.toISOString().slice(0, 10), duracion, dirigidoA, dotacion: "Por confirmar (ejemplo)", descripcion: descripcion + " Oferta ficticia, creada para probar la web.", requisitos: ["Ser estudiante", "Inglés B1 o superior"] });
    };
    alta(1, "practicas-internacionales", practicas[i % 5], i % 2 ? "3 meses" : "6 meses", "Estudiantes de grado y máster", "Prácticas con tutor en un equipo pequeño.");
    alta(2, "intercambio", i % 3 ? "Semestre de intercambio universitario" : "Curso de verano internacional", i % 3 ? "Un semestre" : "4 semanas", "Estudiantes universitarios", "Clases en inglés y actividades para conocer a otros estudiantes.");
    alta(3, "movilidad", i % 2 ? "Voluntariado con jóvenes" : "Voluntariado medioambiental", "2 meses", "Jóvenes de 18 a 30 años", "Proyecto de voluntariado con una asociación local.");
    alta(4, "empleo-remoto", i % 2 ? "Traducción de textos en remoto" : "Redes sociales en remoto", "3 meses", "Estudiantes con unas horas libres a la semana", "Trabajo por proyecto, desde casa y con horario flexible.");
  });
  DEMO.paises.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
})();
