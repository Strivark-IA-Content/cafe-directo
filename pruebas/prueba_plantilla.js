/**
 * Verifica compatibilidad de plantilla/plantilla-tienda.csv sin Google Sheets.
 * Uso: node pruebas/prueba_plantilla.js
 * Requiere: servidor corriendo en http://localhost:8742
 */
const { chromium } = require('playwright');

const BASE_URL   = 'http://localhost:8742/index.html';
const CSV_URL    = 'http://localhost:8742/plantilla/plantilla-tienda.csv';
const VIEWPORT   = { width: 390, height: 844 };

let ok = 0, fail = 0;

function afirmar(nombre, condicion, detalle) {
  if (condicion) {
    console.log(`  ✅ ${nombre}`);
    ok++;
  } else {
    console.error(`  ❌ ${nombre}${detalle ? " → " + detalle : ""}`);
    fail++;
  }
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: VIEWPORT });

  /* Intercepta config.js para apuntar HOJA_URL a la plantilla local */
  await page.route('**/config.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: `const HOJA_URL = "${CSV_URL}";`
  }));

  /* ── 1. Carga inicial ─────────────────────────────────────────────────── */
  console.log('\n🗂️  Cargando plantilla-tienda.csv vía config.js interceptado');
  await page.goto(BASE_URL);
  await page.waitForSelector('#app-contenido:not([hidden])', { timeout: 8000 });

  /* ── 2. Verificar productos visibles ──────────────────────────────────── */
  console.log('\n📦 Productos visibles');
  const tarjetas = await page.locator('.tarjeta').count();
  afirmar(
    `Muestra 2 productos (activo=no oculta el tercero)`,
    tarjetas === 2,
    `tarjetas encontradas: ${tarjetas}`
  );

  /* ── 3. Verificar que NO hay banda de demo ───────────────────────────── */
  console.log('\n🎨 Banda de demo');
  const bandaDemo  = await page.locator('#franja-demo').isVisible();
  const bandaAzul  = await page.locator('#aviso-respaldo').isVisible();
  afirmar('Banda amarilla (demo) NO visible', !bandaDemo, bandaDemo ? 'visible' : '');
  afirmar('Banda azul (respaldo) NO visible', !bandaAzul, bandaAzul ? 'visible' : '');

  /* ── 4. Botón WA con número inválido muestra aviso ───────────────────── */
  console.log('\n📲 Aviso de número incompleto');

  let avisoWA = '';
  page.on('dialog', async dialog => {
    avisoWA = dialog.message();
    await dialog.accept();
  });

  /* Agrega un producto al carrito */
  const btn = page.locator('.btn-contador[data-accion="sumar"]').first();
  await btn.click();
  await page.waitForSelector('#resumen.visible', { timeout: 3000 });

  /* Llena el formulario mínimo */
  await page.fill('#campo-nombre', 'Test');
  await page.fill('#campo-zona', 'Centro');

  /* Envía el formulario (el botón está fuera del form, usa form="form-pedido") */
  await page.locator('#btn-wa').scrollIntoViewIfNeeded();
  await page.click('#btn-wa');
  await page.waitForTimeout(400);

  afirmar(
    'Alert contiene "WhatsApp" al tener número incompleto',
    avisoWA.toLowerCase().includes('whatsapp'),
    avisoWA || '(ningún dialog recibido)'
  );
  afirmar(
    'No se abre enlace wa.me/52 (número parcial)',
    !avisoWA.startsWith('https://wa.me/52'),
    avisoWA
  );

  await browser.close();

  console.log(`\n${'─'.repeat(44)}`);
  console.log(`  Resultado: ${ok} pasaron · ${fail} fallaron`);
  if (fail === 0) {
    console.log('  🎉 Plantilla compatible.\n');
    process.exit(0);
  } else {
    console.log('  ⚠️  Revisa los errores arriba.\n');
    process.exit(1);
  }
})().catch(e => { console.error('❌', e.message); process.exit(1); });
