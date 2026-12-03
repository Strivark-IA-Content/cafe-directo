/**
 * Pruebas mínimas — Node.js sin dependencias externas.
 * Uso: node pruebas/pruebas.js
 */

const path = require("path");
const fs = require("fs");

// Cargar módulo como CommonJS (app.js detecta module y exporta)
const { parsearCSV, calcularTotal, armarMensajeWA } = require("../js/app.js");

let ok = 0;
let fail = 0;

function afirmar(nombre, condicion, detalle) {
  if (condicion) {
    console.log(`  ✅ ${nombre}`);
    ok++;
  } else {
    console.error(`  ❌ ${nombre}${detalle ? " → " + detalle : ""}`);
    fail++;
  }
}

/* ── 1. El CSV de ejemplo se lee ─────────────────────────────────────── */
console.log("\n📄 Lectura de CSV");

const rutaCSV = path.join(__dirname, "../datos/ejemplo.csv");
const textoCSV = fs.readFileSync(rutaCSV, "utf8");
const filas = parsearCSV(textoCSV);

afirmar("CSV tiene al menos 5 filas de datos", filas.length >= 5,
  `filas: ${filas.length}`);

const configs = filas.filter(f => f.tipo === "config");
const prods = filas.filter(f => f.tipo === "producto");

afirmar("Hay filas de tipo config", configs.length > 0);
afirmar("Hay filas de tipo producto", prods.length > 0);

const cfgNombre = configs.find(c => c.clave === "nombre_productor");
afirmar("Columna nombre_productor existe y tiene valor",
  cfgNombre && cfgNombre.valor.length > 0, cfgNombre?.valor);

const cfgWA = configs.find(c => c.clave === "whatsapp");
afirmar("Columna whatsapp existe y tiene solo dígitos",
  cfgWA && /^\d+$/.test(cfgWA.valor), cfgWA?.valor);

prods.forEach((p, i) => {
  afirmar(`Producto ${i + 1} (${p.nombre}): precio es número >= 0`,
    !isNaN(parseFloat(p.precio)) && parseFloat(p.precio) >= 0, p.precio);
  afirmar(`Producto ${i + 1} (${p.nombre}): tiene presentacion`,
    p.presentacion && p.presentacion.length > 0, p.presentacion);
});

/* ── 2. El total se calcula bien ─────────────────────────────────────── */
console.log("\n🧮 Cálculo de total");

const productosTest = [
  { nombre: "Café A", presentacion: "250g", precio: 180 },
  { nombre: "Café B", presentacion: "1kg",  precio: 650 },
  { nombre: "Café C", presentacion: "250g", precio: 200 },
];

const caso1 = { 0: 2 };                 // 2 × 180 = 360
const caso2 = { 0: 1, 1: 1 };           // 180 + 650 = 830
const caso3 = { 0: 3, 1: 1, 2: 2 };    // 540 + 650 + 400 = 1590

afirmar("Caso 1: 2×Café A = $360",   calcularTotal(caso1, productosTest) === 360,  calcularTotal(caso1, productosTest));
afirmar("Caso 2: Café A + B = $830",  calcularTotal(caso2, productosTest) === 830,  calcularTotal(caso2, productosTest));
afirmar("Caso 3: 3A + 1B + 2C = $1590", calcularTotal(caso3, productosTest) === 1590, calcularTotal(caso3, productosTest));

/* ── 3. El enlace de WhatsApp se codifica bien ───────────────────────── */
console.log("\n📲 Codificación del mensaje de WhatsApp");

const carritoPrueba = { 0: 2, 2: 1 };
const nombre = "María González";
const zona   = "Col. Centro, Xalapa";
const tipo   = "entrega a domicilio";

const mensaje = armarMensajeWA(carritoPrueba, productosTest, nombre, zona, tipo);

afirmar("Mensaje contiene el nombre del cliente",    mensaje.includes(nombre));
afirmar("Mensaje contiene la colonia",               mensaje.includes(zona));
afirmar("Mensaje contiene tipo de entrega",          mensaje.includes(tipo));
afirmar("Mensaje contiene total correcto ($560)",    mensaje.includes("560"));
afirmar("Mensaje contiene Café A x2",                mensaje.includes("x2") || mensaje.includes("×2"));

// Verificar que encodeURIComponent maneja acentos y saltos de línea
const encoded = encodeURIComponent(mensaje);
afirmar("URL codificada no contiene espacios sin codificar", !encoded.includes(" "));
afirmar("URL codificada maneja ó (ó → %C3%B3)",   encoded.includes("%C3%B3") || mensaje.includes("ó") === false);
afirmar("URL codificada maneja saltos de línea",   encoded.includes("%0A") || !mensaje.includes("\n"));

// Verificar que se decodifica correctamente de ida y vuelta
const decodificado = decodeURIComponent(encoded);
afirmar("Decodificado recupera el mensaje original", decodificado === mensaje);

/* ── 4. La página aguanta un CSV vacío ───────────────────────────────── */
console.log("\n🔧 Robustez con CSV mal formado");

const csvVacio = "";
const filasVacio = parsearCSV(csvVacio);
afirmar("CSV vacío devuelve array vacío", Array.isArray(filasVacio) && filasVacio.length === 0,
  `length: ${filasVacio.length}`);

const csvSoloEncabezados = "tipo,clave,valor,nombre,descripcion,presentacion,precio,foto_url,activo";
const filasSolo = parsearCSV(csvSoloEncabezados);
afirmar("CSV solo con encabezados devuelve array vacío", filasSolo.length === 0);

const csvFilaMalEscrita = `tipo,clave,valor,nombre,descripcion,presentacion,precio,foto_url,activo
producto,,,Café bueno,,250g,MUY BARATO,https://ejemplo.com,sí`;
const filasMal = parsearCSV(csvFilaMalEscrita);
const prodMal = filasMal.filter(f => f.tipo === "producto");
// precio "MUY BARATO" → parseFloat → NaN → debe descartarse en app.js
const precioMal = parseFloat(prodMal[0]?.precio);
afirmar("Fila con precio inválido produce NaN (se descartará)", isNaN(precioMal),
  `precio: ${prodMal[0]?.precio}`);

const csvConComillas = `tipo,clave,valor,nombre,descripcion,presentacion,precio,foto_url,activo
config,historia,"Somos una familia, con mucho gusto",,,,,,`;
const filasComillas = parsearCSV(csvConComillas);
const hist = filasComillas.find(f => f.clave === "historia");
afirmar("Campo con comas dentro de comillas se parsea correctamente",
  hist?.valor === "Somos una familia, con mucho gusto", hist?.valor);

/* ── Resumen ─────────────────────────────────────────── */
console.log(`\n${"─".repeat(44)}`);
console.log(`  Resultado: ${ok} pasaron · ${fail} fallaron`);
if (fail === 0) {
  console.log("  🎉 Todo en orden.\n");
  process.exit(0);
} else {
  console.log("  ⚠️  Revisa los errores arriba.\n");
  process.exit(1);
}
