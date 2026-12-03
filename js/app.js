/* ── Datos de respaldo (si falla todo fetch) ──────────────────────────────── */
const CSV_RESPALDO = `tipo,clave,valor,nombre,descripcion,presentacion,precio,foto_url,activo
config,nombre_productor,Café de los Altos,,,,,,
config,historia,"Somos tres generaciones de la misma familia en las montañas de Chiapas. Nuestro café crece bajo la sombra, entre árboles frutales y milpa. Cada bolsa se tuesta en casa el mismo día que se empaca.",,,,,,
config,whatsapp,5215550000001,,,,,,
config,ubicacion,"San Cristóbal de las Casas, Chiapas",,,,,,
config,horario,"Lunes a sábado, 9 am a 5 pm",,,,,,
config,color_principal,#5D4037,,,,,,
config,como_pagar,"Transferencia SPEI: te mandamos la cuenta y la CLABE por WhatsApp una vez que confirmes tu pedido.",,,,,,
config,marca_strivark,sí,,,,,,
config,modo_demo,sí,,,,,,
producto,,,Café de Altura,Notas cítricas y suaves,"250g molido",180,https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400,sí
producto,,,Café de Altura,Notas cítricas y suaves,"1kg grano entero",650,https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400,sí
producto,,,Café Natural Honey,Dulce y ligeramente afrutado,"250g molido",200,https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400,sí
producto,,,Café de Mezcla,Equilibrado y versátil,"250g molido",160,https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400,sí`;

/* ── Parser CSV mínimo (maneja comillas dobles y comas dentro de campos) ── */
function parsearCSV(texto) {
  const lineas = texto.trim().split(/\r?\n/);
  if (lineas.length < 2) return [];
  const encabezados = parsearFila(lineas[0]);
  const filas = [];
  for (let i = 1; i < lineas.length; i++) {
    const valores = parsearFila(lineas[i]);
    if (valores.every(v => v === "")) continue;
    const fila = {};
    encabezados.forEach((h, idx) => { fila[h.trim()] = (valores[idx] || "").trim(); });
    filas.push(fila);
  }
  return filas;
}

function parsearFila(linea) {
  const campos = [];
  let actual = "";
  let dentroComillas = false;
  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if (c === '"' && !dentroComillas) { dentroComillas = true; continue; }
    if (c === '"' && dentroComillas) {
      if (linea[i + 1] === '"') { actual += '"'; i++; continue; }
      dentroComillas = false;
      continue;
    }
    if (c === "," && !dentroComillas) { campos.push(actual); actual = ""; continue; }
    actual += c;
  }
  campos.push(actual);
  return campos;
}

/* ── Google Drive: extrae el ID del enlace de compartir ──────────────────── */
function extraerIdDrive(url) {
  if (!url) return null;
  let m = url.match(/\/d\/([a-zA-Z0-9_-]+)/);       // /file/d/ID/view
  if (!m) m = url.match(/[?&]id=([a-zA-Z0-9_-]+)/); // open?id=ID
  return m ? m[1] : null;
}

/* Convierte cualquier enlace de Drive al formato thumbnail.
   Si la URL no es de Drive, la devuelve sin cambios. */
function normalizarFotoUrl(url) {
  const id = extraerIdDrive(url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w800` : (url || "");
}

/* ── Normalizar número de WhatsApp ─────────────────────────────────────────── */
function normalizarNumeroWA(raw) {
  let num = String(raw || "").replace(/\D/g, "");
  if (num.length === 10) num = "52" + num; // número sin código de país → México
  return num;
}

/* Número válido: 12 dígitos (52 + 10) o 13 (521 + 10).
   "52XXXXXXXXXX" → strip → "52" → inválido → se pide al productor que complete su hoja. */
function numeroWAValido(num) {
  return num.length === 12 || num.length === 13;
}

/* Acepta "si" y "sí" sin importar mayúsculas ni acento. */
function esSi(val) {
  const v = String(val || "").toLowerCase();
  return v === "si" || v === "sí";
}

/* Quita $ y comas antes de convertir a número: "1,200" y "$1,200" dan 1200. */
function sanitizarPrecio(raw) {
  return String(raw || "").replace(/[$,\s]/g, "");
}

/* ── Cargar datos ─────────────────────────────────────────────────────────── */
async function cargarDatos() {
  if (typeof HOJA_URL === "string" && HOJA_URL.trim() !== "") {
    try {
      const r = await fetch(HOJA_URL, { cache: "no-cache" });
      if (r.ok) return { csv: await r.text(), fuente: "hoja" };
    } catch (_) { /* sigue */ }
  }
  try {
    const r = await fetch("./datos/ejemplo.csv", { cache: "no-cache" });
    if (r.ok) return { csv: await r.text(), fuente: "archivo" };
  } catch (_) { /* sigue */ }
  return { csv: CSV_RESPALDO, fuente: "incrustado" };
}

/* ── Estado de la aplicación ──────────────────────────────────────────────── */
let carrito = {};
let productos = [];
let configuracion = {};

/* ── Inicializar (solo en navegador) ──────────────────────────────────────── */
if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", async () => {
  const { csv, fuente } = await cargarDatos();
  const filas = parsearCSV(csv);

  if (filas.length === 0) {
    document.getElementById("cargando").innerHTML =
      '<p>No se pudieron cargar los datos. Por favor recarga la página.</p>';
    return;
  }

  filas.forEach(f => {
    if (f.tipo === "config" && f.clave) {
      configuracion[f.clave.trim()] = f.valor || "";
    } else if (f.tipo === "producto" && f.nombre) {
      const precio = parseFloat(sanitizarPrecio(f.precio));
      if (!isNaN(precio) && precio >= 0) {
        productos.push({
          nombre: f.nombre,
          descripcion: f.descripcion || "",
          presentacion: f.presentacion || "",
          precio,
          foto_url: normalizarFotoUrl(f.foto_url || ""),
          foto_fallback: extraerIdDrive(f.foto_url || "")
            ? `https://lh3.googleusercontent.com/d/${extraerIdDrive(f.foto_url)}` : "",
          activo: esSi(f.activo)
        });
      }
    }
  });

  productos = productos.filter(p => p.activo);

  const urlFueConfigurada = typeof HOJA_URL === "string" && HOJA_URL.trim() !== "";
  const esDemo = esSi(configuracion.modo_demo);
  // Si la URL estaba configurada pero la carga falló → aviso azul (aunque el respaldo diga demo)
  if (urlFueConfigurada && fuente !== "hoja") {
    document.body.classList.add("datos-respaldo");
  } else if (esDemo) {
    // Sin URL o carga exitosa con modo_demo=sí → franja amarilla
    document.body.classList.add("modo-demo");
  }

  aplicarConfiguracion();
  renderizarCatalogo();
  document.getElementById("cargando").remove();
  document.getElementById("app-contenido").hidden = false;
  actualizarResumen();
});

/* ── Aplicar configuración visual ────────────────────────────────────────── */
function aplicarConfiguracion() {
  const nombre = configuracion.nombre_productor || "Tienda de café";
  document.title = nombre;
  document.getElementById("portada-nombre").textContent = nombre;

  if (configuracion.foto_portada) {
    document.getElementById("portada").style.backgroundImage =
      `url("${normalizarFotoUrl(configuracion.foto_portada)}")`;
  }

  const hEl = document.getElementById("historia-texto");
  if (configuracion.historia) {
    hEl.textContent = configuracion.historia;
  } else {
    document.getElementById("historia").hidden = true;
  }

  const pEl = document.getElementById("como-pagar-texto");
  if (configuracion.como_pagar) {
    pEl.textContent = configuracion.como_pagar;
  } else {
    document.getElementById("como-pagar").hidden = true;
  }

  const ubEl = document.getElementById("pie-ubicacion");
  const hoEl = document.getElementById("pie-horario");
  if (configuracion.ubicacion) ubEl.textContent = "📍 " + configuracion.ubicacion;
  if (configuracion.horario) hoEl.textContent = "🕐 " + configuracion.horario;

  const marca = document.getElementById("strivark-marca");
  if (!esSi(configuracion.marca_strivark)) {
    if (marca) marca.hidden = true;
  }

  if (configuracion.color_principal && /^#[0-9a-fA-F]{3,8}$/.test(configuracion.color_principal)) {
    document.documentElement.style.setProperty("--acento", configuracion.color_principal);
    document.documentElement.style.setProperty("--acento-oscuro", configuracion.color_principal);
  }
}

/* ── Renderizar catálogo ──────────────────────────────────────────────────── */
function renderizarCatalogo() {
  const lista = document.getElementById("catalogo-lista");
  if (productos.length === 0) {
    lista.innerHTML = '<li style="padding:1rem;color:#777">No hay productos disponibles por el momento.</li>';
    return;
  }
  lista.innerHTML = "";
  productos.forEach((p, i) => {
    const li = document.createElement("li");
    li.className = "tarjeta";
    li.dataset.idx = i;

    const onerror = p.foto_fallback
      ? ` onerror="if(this.dataset.tried){this.style.display='none';}else{this.dataset.tried=1;this.src='${escaparAtributo(p.foto_fallback)}';}"`
      : "";

    const fotoHTML = p.foto_url
      ? `<img class="tarjeta-foto" src="${escaparAtributo(p.foto_url)}" alt="${escaparAtributo(p.nombre)}" loading="lazy" width="100" height="100"${onerror}>`
      : `<div class="tarjeta-foto-vacia" role="img" aria-label="${escaparAtributo(p.nombre)}">☕</div>`;

    li.innerHTML = `
      ${fotoHTML}
      <div class="tarjeta-info">
        <span class="tarjeta-nombre">${escaparHTML(p.nombre)}</span>
        <span class="tarjeta-presentacion">${escaparHTML(p.presentacion)}</span>
        ${p.descripcion ? `<span class="tarjeta-desc" style="font-size:.82rem;color:#666">${escaparHTML(p.descripcion)}</span>` : ""}
        <span class="tarjeta-precio">$${p.precio.toLocaleString("es-MX")}</span>
        <div class="tarjeta-contador" role="group" aria-label="Cantidad de ${escaparAtributo(p.nombre)}">
          <button class="btn-contador" data-accion="restar" data-idx="${i}"
            aria-label="Quitar uno de ${escaparAtributo(p.nombre)}">−</button>
          <span class="contador-num" id="cnt-${i}" aria-live="polite">0</span>
          <button class="btn-contador" data-accion="sumar" data-idx="${i}"
            aria-label="Agregar uno de ${escaparAtributo(p.nombre)}">+</button>
        </div>
      </div>`;
    lista.appendChild(li);
  });

  lista.addEventListener("click", e => {
    const btn = e.target.closest(".btn-contador");
    if (!btn) return;
    const idx = parseInt(btn.dataset.idx, 10);
    const accion = btn.dataset.accion;
    if (accion === "sumar") {
      carrito[idx] = (carrito[idx] || 0) + 1;
    } else if (accion === "restar") {
      carrito[idx] = Math.max(0, (carrito[idx] || 0) - 1);
      if (carrito[idx] === 0) delete carrito[idx];
    }
    document.getElementById(`cnt-${idx}`).textContent = carrito[idx] || 0;
    actualizarResumen();
  });
}

/* ── Actualizar resumen y visibilidad ────────────────────────────────────── */
function actualizarResumen() {
  const indices = Object.keys(carrito).map(Number);
  const hayProductos = indices.length > 0;

  document.getElementById("resumen").classList.toggle("visible", hayProductos);
  document.getElementById("formulario").classList.toggle("visible", hayProductos);
  document.getElementById("btn-flotante").classList.toggle("visible", hayProductos);

  if (!hayProductos) return;

  const lista = document.getElementById("resumen-lista");
  lista.innerHTML = "";
  let total = 0;
  indices.forEach(idx => {
    const p = productos[idx];
    const cant = carrito[idx];
    const subtotal = p.precio * cant;
    total += subtotal;
    const li = document.createElement("li");
    li.innerHTML = `<span>${escaparHTML(p.nombre)} ${escaparHTML(p.presentacion)} x${cant}</span>
                    <span>$${subtotal.toLocaleString("es-MX")}</span>`;
    lista.appendChild(li);
  });

  document.getElementById("resumen-total").textContent = `Total: $${total.toLocaleString("es-MX")}`;
  document.getElementById("btn-flotante").textContent =
    `Ver pedido · $${total.toLocaleString("es-MX")}`;
}

/* ── Calcular total (exportada para pruebas) ─────────────────────────────── */
function calcularTotal(carritoLocal, productosLocal) {
  return Object.entries(carritoLocal).reduce((acc, [idx, cant]) => {
    const p = productosLocal[parseInt(idx, 10)];
    return acc + (p ? p.precio * cant : 0);
  }, 0);
}

/* ── Armar mensaje de WhatsApp ───────────────────────────────────────────── */
function armarMensajeWA(carritoLocal, productosLocal, nombre, zona, tipoEntrega) {
  const lineas = ["Hola 👋 vengo de la tienda en línea", "", "📦 MI PEDIDO:"];
  let total = 0;
  Object.entries(carritoLocal).forEach(([idx, cant]) => {
    const p = productosLocal[parseInt(idx, 10)];
    if (!p) return;
    const sub = p.precio * cant;
    total += sub;
    lineas.push(`- ${p.nombre} ${p.presentacion} x${cant} — $${sub.toLocaleString("es-MX")}`);
  });
  lineas.push("");
  lineas.push(`💰 Total: $${total.toLocaleString("es-MX")}`);
  lineas.push("");
  lineas.push(`👤 Nombre: ${nombre}`);
  lineas.push(`📍 Colonia/municipio: ${zona}`);
  lineas.push(`🚚 Entrega: ${tipoEntrega}`);
  lineas.push("");
  lineas.push("Gracias 🙏");
  return lineas.join("\n");
}

/* En modo demo, el botón abre WhatsApp sin número para que nadie reciba
   mensajes de prueba por error. El usuario elige a quién mandarlo.
   Devuelve null si el número existe pero es inválido (p. ej. aún tiene las X de la plantilla). */
function construirEnlaceWA(mensaje) {
  const esBrowser = typeof document !== "undefined";
  const esDemo = esBrowser && document.body.classList.contains("modo-demo");
  const num = normalizarNumeroWA(configuracion.whatsapp || "");
  if (esDemo) {
    return `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
  }
  if (!num || !numeroWAValido(num)) {
    return null; // vacío o incompleto → aviso en lugar de enlace roto
  }
  return `https://wa.me/${num}?text=${encodeURIComponent(mensaje)}`;
}

/* ── Inicialización del DOM (solo en navegador) ───────────────────────────── */
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btn-flotante").addEventListener("click", () => {
      document.getElementById("formulario").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("form-pedido").addEventListener("submit", e => {
      e.preventDefault();
      const nombre = document.getElementById("campo-nombre").value.trim();
      const zona = document.getElementById("campo-zona").value.trim();
      const entrega = document.querySelector('input[name="entrega"]:checked');
      const tipoEntrega = entrega ? entrega.value : "por confirmar";

      if (!nombre || !zona) {
        alert("Por favor llena tu nombre y colonia o municipio.");
        return;
      }
      if (Object.keys(carrito).length === 0) {
        alert("Agrega al menos un producto antes de pedir.");
        return;
      }

      const mensaje = armarMensajeWA(carrito, productos, nombre, zona, tipoEntrega);
      const enlace = construirEnlaceWA(mensaje);
      if (enlace === null) {
        alert("Falta configurar el número de WhatsApp en tu hoja.");
        return;
      }
      window.open(enlace, "_blank", "noopener");
    });
  });
}

/* ── Vista de prueba (Playwright) ────────────────────────────────────────── */
function obtenerMensajeDecodificado() {
  const nombre = document.getElementById("campo-nombre").value.trim() || "visitante";
  const zona   = document.getElementById("campo-zona").value.trim() || "sin colonia";
  const entrega = document.querySelector('input[name="entrega"]:checked');
  const tipo   = entrega ? entrega.value : "por confirmar";
  return armarMensajeWA(carrito, productos, nombre, zona, tipo);
}

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function escaparHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function escaparAtributo(str) {
  return String(str).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* Exportar para pruebas en Node */
if (typeof module !== "undefined") {
  module.exports = {
    parsearCSV, parsearFila, calcularTotal, armarMensajeWA, construirEnlaceWA,
    normalizarNumeroWA, normalizarFotoUrl, extraerIdDrive, numeroWAValido,
    esSi, sanitizarPrecio
  };
}
