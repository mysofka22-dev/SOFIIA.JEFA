// Guardado local (localStorage). Nada sale del navegador.
// Uso: Store.get("perfil"), Store.set("perfil", obj), Store.push("solicitudes", item),
//      Store.toggle("favoritos", id) -> devuelve true si queda marcado, Store.has("favoritos", id)
(function () {
  const PREFIJO = "unitalent:";

  function leer(clave, porDefecto) {
    try {
      const crudo = localStorage.getItem(PREFIJO + clave);
      return crudo === null ? porDefecto : JSON.parse(crudo);
    } catch (e) {
      return porDefecto;
    }
  }

  function escribir(clave, valor) {
    try {
      localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
      return true;
    } catch (e) {
      return false; // almacenamiento lleno o bloqueado (modo privado)
    }
  }

  function id(prefijo) {
    return (prefijo || "x") + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  window.Store = {
    get: (clave, porDefecto = null) => leer(clave, porDefecto),
    set: (clave, valor) => escribir(clave, valor),
    remove: (clave) => localStorage.removeItem(PREFIJO + clave),

    // Listas: añade al principio, con id y fecha si no los trae
    push(clave, item) {
      const lista = leer(clave, []);
      const nuevo = Object.assign({ id: id(clave), creado: new Date().toISOString() }, item);
      lista.unshift(nuevo);
      escribir(clave, lista);
      return nuevo;
    },
    list: (clave) => leer(clave, []),
    removeFrom(clave, itemId) {
      escribir(clave, leer(clave, []).filter((x) => x.id !== itemId));
    },

    // Conjuntos de ids (favoritos, guardados)
    has: (clave, valor) => leer(clave, []).includes(valor),
    toggle(clave, valor) {
      const lista = leer(clave, []);
      const i = lista.indexOf(valor);
      if (i === -1) lista.push(valor); else lista.splice(i, 1);
      escribir(clave, lista);
      return i === -1;
    },

    // Borra todo lo de la demo
    resetDemo() {
      localStorage.removeItem("oportunidadeslife:idioma");
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIJO))
        .forEach((k) => localStorage.removeItem(k));
    }
  };
})();
