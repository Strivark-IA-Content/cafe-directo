/**
 * Pruebas mínimas — Node.js sin dependencias externas.
 * Uso: node pruebas/pruebas.js
 */

const path = require("path");
const fs = require("fs");

// Cargar módulo como CommonJS (app.js detecta module y exporta)
const { parsearCSV, calcularTotal, armarMensajeWA, normalizarNumeroWA, normalizarFotoUrl, extraerIdDrive, numeroWAValido, esSi, sanitizarPrecio } = require("../js/app.js");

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

const archivoCSV = path.join(__dirname, "../datos/ejemplo.csv");
const textoCSV = fs.readFileSync(archivoCSV, "utf8");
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

/* ── 5. Normalización del número de WhatsApp ────────────────────────── */
console.log("\n📱 Normalización del número de WhatsApp");

// 10 dígitos → antepone código México 52
afirmar("10 dígitos → agrega prefijo 52",
  normalizarNumeroWA("5551234567") === "525551234567",
  normalizarNumeroWA("5551234567"));

// 521 + 10 dígitos → queda igual (formato WA México)
afirmar("521 + 10 dígitos → sin cambio",
  normalizarNumeroWA("5215551234567") === "5215551234567",
  normalizarNumeroWA("5215551234567"));

// Con +, espacios y guiones → solo dígitos; si resultan 10 → agrega 52
afirmar("+, espacios y guiones se eliminan",
  normalizarNumeroWA("+52 155-1234-567") === "521551234567",
  normalizarNumeroWA("+52 155-1234-567"));

// Cadena vacía → cadena vacía
afirmar("Cadena vacía → cadena vacía",
  normalizarNumeroWA("") === "",
  `"${normalizarNumeroWA("")}"`);

/* ── 6. Conversión de fotos de Google Drive ─────────────────────────── */
console.log("\n🖼️  Conversión de URLs de fotos");

const urlDriveView = "https://drive.google.com/file/d/ABCD1234efgh/view?usp=sharing";
const urlDriveOpen = "https://drive.google.com/open?id=ABCD1234efgh";
const urlExterna   = "https://images.unsplash.com/photo-123?w=400";
const urlVacia     = "";

afirmar("Extrae ID de enlace /file/d/ID/view",
  extraerIdDrive(urlDriveView) === "ABCD1234efgh",
  extraerIdDrive(urlDriveView));

afirmar("Extrae ID de enlace open?id=ID",
  extraerIdDrive(urlDriveOpen) === "ABCD1234efgh",
  extraerIdDrive(urlDriveOpen));

afirmar("URL no-Drive pasa sin cambios",
  normalizarFotoUrl(urlExterna) === urlExterna,
  normalizarFotoUrl(urlExterna));

afirmar("URL vacía devuelve cadena vacía",
  normalizarFotoUrl(urlVacia) === "",
  `"${normalizarFotoUrl(urlVacia)}"`);

const thumbnailEsperado = "https://drive.google.com/thumbnail?id=ABCD1234efgh&sz=w800";
afirmar("Enlace Drive /file/d/ → thumbnail URL",
  normalizarFotoUrl(urlDriveView) === thumbnailEsperado,
  normalizarFotoUrl(urlDriveView));

afirmar("Enlace Drive open?id= → thumbnail URL",
  normalizarFotoUrl(urlDriveOpen) === thumbnailEsperado,
  normalizarFotoUrl(urlDriveOpen));

/* ── 7. sanitizarPrecio ──────────────────────────────────────────────────── */
console.log("\n💲 sanitizarPrecio");

afirmar("'1,200' → '1200'",   sanitizarPrecio("1,200")   === "1200",   sanitizarPrecio("1,200"));
afirmar("'$1,200' → '1200'",  sanitizarPrecio("$1,200")  === "1200",   sanitizarPrecio("$1,200"));
afirmar("'1200' → '1200'",    sanitizarPrecio("1200")    === "1200",   sanitizarPrecio("1200"));
afirmar("'180.50' → '180.50'",sanitizarPrecio("180.50")  === "180.50", sanitizarPrecio("180.50"));
afirmar("parseFloat('1,200') con sanitizar = 1200",
  parseFloat(sanitizarPrecio("1,200")) === 1200,
  parseFloat(sanitizarPrecio("1,200")));

/* ── 8. esSi ─────────────────────────────────────────────────────────────── */
console.log("\n✅ esSi");

afirmar("esSi('sí') = true",  esSi("sí")  === true,  `${esSi("sí")}`);
afirmar("esSi('si') = true",  esSi("si")  === true,  `${esSi("si")}`);
afirmar("esSi('SÍ') = true",  esSi("SÍ")  === true,  `${esSi("SÍ")}`);
afirmar("esSi('SI') = true",  esSi("SI")  === true,  `${esSi("SI")}`);
afirmar("esSi('no') = false", esSi("no")  === false, `${esSi("no")}`);
afirmar("esSi('') = false",   esSi("")    === false,  `${esSi("")}`);

/* ── 9. Número con espacios (formato del manual) ─────────────────────────── */
console.log("\n📱 Número con espacios");

afirmar("'52 55 1234 5678' → '525512345678'",
  normalizarNumeroWA("52 55 1234 5678") === "525512345678",
  normalizarNumeroWA("52 55 1234 5678"));
afirmar("'525512345678' (12 dígitos) es válido",
  numeroWAValido("525512345678") === true,
  `length: ${"525512345678".length}`);

/* ── 10. WA vacío = inválido en no-demo ──────────────────────────────────── */
console.log("\n⚠️  WA vacío");

afirmar("cadena vacía normaliza a ''",
  normalizarNumeroWA("") === "",
  `"${normalizarNumeroWA("")}"`);
afirmar("'0 dígitos' no es válido",
  numeroWAValido("") === false,
  `length: ${("").length}`);

/* ── 11. Validación de número WA (plantilla con X's) ────────────────────── */
console.log("\n🔢 Validación de número de WhatsApp (plantilla con X's)");

// La plantilla trae "52XXXXXXXXXX"; al quitar no-dígitos quedan sólo "52"
afirmar("52XXXXXXXXXX → quita X → '52' (plantilla sin rellenar)",
  normalizarNumeroWA("52XXXXXXXXXX") === "52",
  `"${normalizarNumeroWA("52XXXXXXXXXX")}"`);

afirmar("'52' (2 dígitos) → número inválido",
  numeroWAValido("52") === false,
  `length: ${"52".length}`);

afirmar("'5215550000001' (13 dígitos) → número válido",
  numeroWAValido("5215550000001") === true,
  `length: ${"5215550000001".length}`);

afirmar("'525551234567' (12 dígitos) → número válido",
  numeroWAValido("525551234567") === true,
  `length: ${"525551234567".length}`);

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
