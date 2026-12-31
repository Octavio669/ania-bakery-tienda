/* Lógica de la tienda. Los datos (WhatsApp, precios, productos) están en catalogo.js */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icono = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const usd = n => "$" + n.toFixed(2);

  const NUMERO = WHATSAPP_NUMBER.replace(/\D/g, "");
  // typeof: evita un error si el navegador aún guarda un catalogo.js anterior
  const verTodos = typeof MOSTRAR_SIN_FOTO !== "undefined" && MOSTRAR_SIN_FOTO;
  const productos = PRODUCTOS.filter(p => p.foto || verTodos);
  const categorias = CATEGORIAS.filter(c => productos.some(p => p.cat === c.id));
  const producto = id => productos.find(p => p.id === id);
  const precioDe = p => (Number.isFinite(p.precio) && p.precio > 0 ? p.precio : null);
  const esSF = p => p.cat === "sugar-free" || !!p.sf;

  /* ---------- Estado (se recuerda en este navegador) ---------- */
  const CLAVE = "ania.pedido.v1";
  let carrito = []; // { id, cant }
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE));
    if (Array.isArray(g)) carrito = g.filter(l => l && producto(l.id) && Number.isInteger(l.cant) && l.cant > 0);
  } catch { /* sin almacenamiento: el pedido vive solo en esta visita */ }

  const linea = id => carrito.find(l => l.id === id);
  const unidades = () => carrito.reduce((s, l) => s + l.cant, 0);
  function textoTotal() {
    let centavos = 0, pendientes = 0;
    for (const l of carrito) {
      const p = precioDe(producto(l.id));
      if (p === null) pendientes += l.cant; else centavos += Math.round(p * 100) * l.cant;
    }
    if (!centavos && pendientes) return "Por consultar";
    return usd(centavos / 100) + (pendientes ? ` + ${pendientes} por consultar` : "");
  }

  /* ---------- Piezas ---------- */
  const texto = p => esc(p.desc) + (p.ingr ? `<span class="ingr"><b>Ingredientes:</b> ${esc(p.ingr)}</span>` : "");
  const foto = (p, carga = "lazy") => `<div class="foto${p.llena ? " llena" : ""}"><img src="img/${p.foto}" alt="${esc(p.nombre)}" width="640" height="640" loading="${carga}"></div>`;
  const precioHTML = p => precioDe(p) === null ? `<span class="precio pend">Consultar</span>` : `<span class="precio">${usd(p.precio)}</span>`;
  const sello = p => esSF(p) ? `<span class="sello">Sugar Free</span>` : "";
  const paso = (attr, cant, nombre, min = 0) => `<div class="paso">
      <button type="button" ${attr} data-d="-1" ${cant <= min ? "disabled" : ""} aria-label="Quitar uno: ${esc(nombre)}">${icono("minus")}</button>
      <output>${cant}</output>
      <button type="button" ${attr} data-d="1" aria-label="Agregar uno: ${esc(nombre)}">${icono("plus")}</button>
    </div>`;

  const tarjeta = (p, ancha) => `
    <article class="card${ancha ? " ancha" : ""}" data-card="${p.id}">
      ${foto(p)}${sello(p)}
      <div class="info">
        <h4><button data-ver="${p.id}">${esc(p.nombre)}</button></h4>
        <p>${texto(p)}</p>
        <div class="pie"></div>
      </div>
    </article>`;
  const renglon = p => `
    <article class="fila" data-card="${p.id}">
      <div class="info"><h4>${esc(p.nombre)}</h4>${sello(p)}<p>${texto(p)}</p></div>
      <div class="pie"></div>
    </article>`;

  /* ---------- Catálogo y filtros ---------- */
  let filtro = "todos";

  function bloque(lista, titulo, nota) {
    const con = lista.filter(p => p.foto), sin = lista.filter(p => !p.foto), n = con.length;
    // En escritorio, las primeras tarjetas crecen para que ninguna fila quede coja
    const cols = n % 3 === 0 ? "tres" : n % 4 === 3 ? "destaca" : n % 4 === 2 && n > 2 ? "destaca dobles" : n % 3 === 2 && n % 4 ? "tres destaca" : "";
    return `${titulo ? `<h3 class="sub">${esc(titulo)}</h3>` : ""}${nota ? `<p class="nota">${esc(nota)}</p>` : ""}
      <div class="bloque ${con.length && con.length < 3 && sin.length ? (con.length === 2 ? "pocas dos" : "pocas") : ""}">
        ${con.length ? `<div class="grid ${cols}">${con.map((p, i) => tarjeta(p, i < (cols.includes("dobles") ? 2 : cols.includes("destaca") ? 1 : 0))).join("")}</div>` : ""}
        ${sin.length ? `<div class="carta ${sin.length % 2 ? "impar" : ""} ${sin.length < 5 ? "corta" : ""}">${sin.map(renglon).join("")}</div>` : ""}
      </div>`;
  }

  function pintarCatalogo() {
    $(".filtros").innerHTML = [{ id: "todos", nombre: "Todos" }, ...categorias]
      .map(c => `<button data-filtro="${c.id}" aria-pressed="${c.id === filtro}">${c.nombre}</button>`).join("");
    $("#catalogo").innerHTML = categorias.filter(c => filtro === "todos" || c.id === filtro).map(c => {
      const lista = productos.filter(p => p.cat === c.id), subs = [...new Set(lista.map(p => p.sub))];
      return `<div class="grupo"><div class="in">
        <header><h2>${c.nombre}</h2><p>${c.texto}</p></header>
        ${subs.map(s => bloque(lista.filter(p => p.sub === s), s, c.notas?.[s])).join("")}
      </div></div>`;
    }).join("");
    pintarTarjetas();
  }

  function pintarTarjetas() {
    document.querySelectorAll("[data-card]").forEach(card => {
      const p = producto(card.dataset.card), l = linea(p.id);
      card.classList.toggle("on", !!l);
      $(".pie", card).innerHTML = precioHTML(p) + (l ? paso(`data-linea="${p.id}"`, l.cant, p.nombre)
        : `<button class="add" data-agregar="${p.id}" aria-label="Agregar ${esc(p.nombre)}">${icono("plus")}</button>`);
    });
  }

  function filtrar(id, bajar) {
    filtro = id;
    pintarCatalogo();
    const activo = $(`[data-filtro="${id}"]`), barra = $(".filtros");
    barra.scrollLeft = activo.offsetLeft - (barra.clientWidth - activo.offsetWidth) / 2;
    const menu = $("#menu");
    if (bajar || menu.getBoundingClientRect().top < 0) menu.scrollIntoView();
  }

  /* ---------- Carrito ---------- */
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch { /* opcional */ }
    pintarTarjetas();
    pintarCarrito();
  }
  function agregar(id, cant = 1) {
    const l = linea(id);
    if (l) l.cant += cant; else carrito.push({ id, cant });
    guardar();
    avisar(`${producto(id).nombre} está en tu pedido`);
  }
  function cambiar(id, d) {
    const l = linea(id);
    if (!l) return;
    l.cant += d;
    if (l.cant < 1) carrito = carrito.filter(x => x !== l);
    guardar();
  }

  function pintarCarrito() {
    const n = unidades();
    $("[data-contador]").textContent = n;
    $(".cart-btn").setAttribute("aria-label", `Tu pedido, ${n} ${n === 1 ? "producto" : "productos"}`);
    const flot = $(".flotante");
    flot.hidden = !n;
    flot.innerHTML = `<span>Ver tu pedido (${n})</span><span>${textoTotal()}</span>`;

    $("#datos").hidden = $(".car-pie").hidden = !n;
    $("#lineas").innerHTML = n ? carrito.map(l => {
      const p = producto(l.id), precio = precioDe(p);
      return `<div class="linea ${p.foto ? "" : "sin"}">
        ${p.foto ? foto(p) : ""}
        <div>
          <div class="t"><h3>${esc(p.nombre)}</h3><span class="precio ${precio === null ? "pend" : ""}">${precio === null ? "Consultar" : usd(precio * l.cant)}</span></div>
          ${sello(p)}
          <div class="b">${paso(`data-linea="${p.id}"`, l.cant, p.nombre)}
            <button class="quitar" data-quitar="${p.id}" aria-label="Eliminar ${esc(p.nombre)}">${icono("trash")}</button></div>
        </div></div>`;
    }).join("") : `<div class="vacio"><svg class="hoja" aria-hidden="true"><use href="#logo"/></svg><h3>Todavía no hay nada aquí</h3>
        <p>Elige tu primer antojo del menú y lo guardamos.</p><button class="btn choco" data-cerrar data-ir="todos">Ver el menú</button></div>`;

    $("#total").textContent = textoTotal();
    $("#ayuda-total").textContent = [
      carrito.some(l => producto(l.id).cat === "encargo") && "Llevas productos por encargo: las tortas se piden con un día de anticipación.",
      metodo() === "delivery" && "El costo del delivery se confirma por WhatsApp.",
    ].filter(Boolean).join(" ");
    prepararEnvio();
  }

  /* ---------- Entrega y WhatsApp ---------- */
  const metodo = () => $("[name=metodo]:checked").value;

  function mensaje() {
    const v = id => $("#" + id).value.trim();
    const delivery = metodo() === "delivery";
    return [
      "¡Hola, Ania Bakery! Quiero hacer este pedido:", "",
      ...carrito.map(l => {
        const p = producto(l.id), precio = precioDe(p);
        // La categoría distingue productos con nombre parecido (p. ej. tequeños congelados y del Deli)
        const tipo = (esSF(p) && !/sugar free/i.test(p.nombre) ? " (Sugar Free)" : "") + ({ congelados: " (Congelado)", deli: " (Menú Deli)", encargo: " (Por encargo)" }[p.cat] || "");
        const cont = /^(Paquete de )?\d+ unidades/.test(p.desc) ? `, ${p.desc.match(/\d+/)[0]} und` : "";
        return `• ${l.cant} x ${p.nombre}${cont}${tipo}: ${precio === null ? "por consultar" : usd(precio * l.cant)}`;
      }), "",
      `*Total:* ${textoTotal()}${delivery ? " + delivery" : ""}`, "",
      `*Entrega:* ${delivery ? "Delivery" : "Recoger en tienda (Santa Mónica)"}`,
      delivery && `*Dirección:* ${v("direccion")}`,
      !!v("nombre") && `*Nombre:* ${v("nombre")}`,
      !!v("nota") && `*Nota:* ${v("nota")}`, "",
      "¿Me confirman disponibilidad y datos de pago? ¡Gracias!",
    ].filter(x => x !== false).filter((x, i, a) => x || a[i - 1]).join("\n");
  }

  function prepararEnvio() {
    $("#enviar").href = NUMERO ? `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje())}` : WHATSAPP_LINK;
    $("#copia").hidden = !!NUMERO;
    $("#copia pre").textContent = mensaje();
  }

  // Copia síncrona: funciona dentro del navegador de Instagram y antes de cambiar de app.
  function copiar(texto) {
    const t = document.createElement("textarea");
    t.value = texto; t.readOnly = true; t.className = "oculto";
    $("#carrito").append(t);
    t.select(); t.setSelectionRange(0, texto.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* se intenta abajo */ }
    t.remove();
    if (!ok && navigator.clipboard) { navigator.clipboard.writeText(texto).catch(() => {}); ok = true; }
    return ok;
  }

  function direccionMal(mal) {
    $("#direccion").setAttribute("aria-invalid", mal);
    $("#e-direccion").hidden = !mal;
    return mal;
  }
  function pintarMetodo() {
    const d = metodo() === "delivery";
    $("#c-direccion").hidden = !d;
    $("#ayuda-metodo").textContent = d ? "" : "Calle Ramón Méndez, diagonal a la Clínica Nueva Caracas, Santa Mónica.";
    if (!d) direccionMal(false);
    pintarCarrito();
  }

  $("#datos").addEventListener("submit", e => e.preventDefault());
  $("#datos").addEventListener("input", e => {
    if (e.target.name === "metodo") return pintarMetodo();
    if (e.target.id === "direccion" && e.target.value.trim()) direccionMal(false);
    prepararEnvio();
  });
  $("#enviar").addEventListener("click", e => {
    if (!carrito.length) return e.preventDefault();
    if (metodo() === "delivery" && direccionMal(!$("#direccion").value.trim())) {
      e.preventDefault();
      $("#direccion").focus({ preventScroll: true });
      $("#c-direccion").scrollIntoView({ block: "center" });
      return;
    }
    prepararEnvio();
    if (!NUMERO) $("#copia p").textContent = copiar(mensaje())
      ? "Pedido copiado. Pégalo en el chat de WhatsApp y envíalo."
      : "No pudimos copiarlo. Abre el mensaje aquí abajo y cópialo a mano.";
  });

  /* ---------- Detalle de producto ---------- */
  const detalle = $("#detalle");
  let sel = null; // { p, cant }

  function abrirDetalle(id) {
    const p = producto(id), cat = CATEGORIAS.find(c => c.id === p.cat);
    sel = { p, cant: 1 };
    detalle.innerHTML = `
      <button class="ico" data-cerrar aria-label="Cerrar">${icono("x")}</button>
      ${foto(p, "eager")}
      <div class="cuerpo">
        ${sello(p) || `<span class="cat">${cat.nombre}</span>`}
        <h2>${esc(p.nombre)}</h2><p class="desc">${texto(p)}</p>${precioHTML(p)}
        <p class="ayuda">Libre de gluten. Si tienes otra alergia, escríbela en la nota del pedido.</p>
      </div>
      <div class="accion"><div id="d-cant"></div><button class="btn choco" id="d-ok"></button></div>`;
    pintarDetalle();
    detalle.showModal();
  }
  function pintarDetalle() {
    const { p, cant } = sel, precio = precioDe(p);
    $("#d-cant").innerHTML = paso("data-cant", cant, p.nombre, 1);
    $("#d-ok").textContent = "Agregar" + (precio === null ? "" : " · " + usd(precio * cant));
  }

  /* ---------- Abierto ahora ---------- */
  function pintarEstado() {
    const f = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Caracas", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(f.weekday), min = +f.hour * 60 + +f.minute;
    const hora = m => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;
    const [abre, cierra] = HORARIO[dia], abierto = min >= abre && min < cierra, el = $("#estado");
    el.classList.toggle("abierto", abierto);
    el.textContent = abierto ? `Abierto ahora, hasta las ${hora(cierra)}`
      : min < abre ? `Cerrado. Abrimos hoy a las ${hora(abre)}` : `Cerrado. Abrimos mañana a las ${hora(HORARIO[(dia + 1) % 7][0])}`;
    el.hidden = false;
  }

  /* ---------- Avisos ---------- */
  let reloj;
  function avisar(t) {
    const el = $(".toast");
    el.textContent = t; el.classList.add("ver");
    clearTimeout(reloj); reloj = setTimeout(() => el.classList.remove("ver"), 1800);
  }

  /* ---------- Menú móvil ---------- */
  // Catering: abre WhatsApp con la consulta ya escrita
  if (NUMERO && $("#cotizar")) $("#cotizar").href = `https://wa.me/${NUMERO}?text=${encodeURIComponent("¡Hola, Ania Bakery! Quiero cotizar el servicio de Catering Gluten Free para un evento.\n\n*Fecha:* \n*Lugar:* \n*Cantidad de personas:* \n\n¿Me confirman disponibilidad y precios? ¡Gracias!")}`;

  const nav = $(".top nav"), hamb = $(".hamb");
  function menuMovil(abrir) { nav.classList.toggle("ver", abrir); hamb.setAttribute("aria-expanded", abrir); }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("ver")) { menuMovil(false); hamb.focus(); } });

  /* ---------- Clics ---------- */
  // Al volver a dibujar un botón se conserva el foco del teclado en su reemplazo.
  function conFoco(s, zona, accion) {
    accion();
    (zona.isConnected ? zona : document).querySelector(s)?.focus({ preventScroll: true });
  }
  document.addEventListener("click", e => {
    if (e.target instanceof HTMLDialogElement) { // toque fuera del panel
      const r = e.target.getBoundingClientRect();
      if (e.detail && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) e.target.close();
      return;
    }
    if (e.target.closest(".hamb")) return menuMovil(!nav.classList.contains("ver"));
    menuMovil(false);
    const b = e.target.closest("button,[data-ir]");
    if (!b) return;
    const d = b.dataset, zona = b.closest("dialog,[data-card]") || document;
    if (d.cerrar !== undefined) b.closest("dialog").close();
    if (d.ir) { e.preventDefault(); filtrar(d.ir, true); }
    else if (d.filtro) { filtrar(d.filtro); $(`[data-filtro="${d.filtro}"]`).focus({ preventScroll: true }); }
    else if (d.agregar) conFoco('[data-d="1"]', zona, () => agregar(d.agregar));
    else if (d.ver) abrirDetalle(d.ver);
    else if (d.linea) conFoco(`[data-linea="${d.linea}"][data-d="${d.d}"],[data-agregar="${d.linea}"]`, zona, () => cambiar(d.linea, +d.d));
    else if (d.quitar) { carrito = carrito.filter(l => l.id !== d.quitar); guardar(); }
    else if (d.cant !== undefined) conFoco(`[data-cant][data-d="${d.d}"]`, zona, () => { sel.cant = Math.max(1, sel.cant + +d.d); pintarDetalle(); });
    else if (b.id === "d-ok") { detalle.close(); agregar(sel.p.id, sel.cant); }
    else if (d.abrirCarrito !== undefined) { pintarCarrito(); $("#carrito").showModal(); }
  });

  // Con "reducir movimiento" activado se muestra solo la foto fija del pan.
  const video = $(".escena video");
  if (video && matchMedia("(prefers-reduced-motion:reduce)").matches) { video.removeAttribute("autoplay"); video.pause(); }

  pintarCatalogo();
  pintarMetodo();
  pintarEstado();
  setInterval(pintarEstado, 60000);
})();
