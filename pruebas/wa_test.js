const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  let waUrl = null;
  page.on('popup', async popup => { waUrl = popup.url(); });

  await page.goto('http://localhost:8742/index.html');
  await page.waitForSelector('#app-contenido:not([hidden])', { timeout: 8000 });

  // Agregar 2× primer producto, 1× tercer producto
  const btns = await page.locator('.btn-contador[data-accion="sumar"]').all();
  await btns[0].click(); await btns[0].click();
  await btns[2].click();
  await page.waitForSelector('#formulario.visible', { timeout: 3000 });

  // Llenar formulario
  await page.fill('#campo-nombre', 'María González');
  await page.fill('#campo-zona', 'Col. Centro, Xalapa');

  // Screenshot del formulario lleno
  await page.screenshot({
    path: 'manual/capturas/fase2_carrito_lleno.png',
    fullPage: true
  });
  console.log('✅ Captura del carrito guardada');

  // Capturar URL antes del click usando route
  let capturedUrl = null;
  await page.route('**', route => {
    const url = route.request().url();
    if (url.includes('wa.me') || url.includes('whatsapp.com/send')) {
      capturedUrl = url;
      route.abort(); // No abrir WhatsApp de verdad
    } else {
      route.continue();
    }
  });

  // Click en el botón WA — puede o no abrir popup (lo bloqueamos)
  await Promise.race([
    page.click('#btn-wa'),
    new Promise(r => setTimeout(r, 2000))
  ]);
  await page.waitForTimeout(500);

  // Si no capturamos via route, intenta vía evaluación directa
  if (!capturedUrl) {
    capturedUrl = await page.evaluate(() => {
      const nombre = document.getElementById('campo-nombre').value.trim() || 'visitante';
      const zona = document.getElementById('campo-zona').value.trim() || 'sin colonia';
      const entrega = document.querySelector('input[name="entrega"]:checked');
      const tipo = entrega ? entrega.value : 'por confirmar';
      return typeof obtenerMensajeDecodificado === 'function'
        ? obtenerMensajeDecodificado()
        : null;
    });
    if (capturedUrl) {
      console.log('\n=== Mensaje generado (via JS) ===');
      console.log(capturedUrl);
    }
  } else {
    // Decodificar URL de WhatsApp
    const urlObj = new URL(capturedUrl);
    const decoded = decodeURIComponent(
      urlObj.searchParams.get('text') || ''
    );
    console.log('\n=== URL de WhatsApp ===');
    console.log(capturedUrl.substring(0, 80));
    console.log('\n=== Mensaje decodificado ===');
    console.log(decoded);
    console.log('\n=== Verificaciones ===');
    const num = urlObj.searchParams.get('phone') || capturedUrl;
    console.log('  Número WA:', num.includes('5215550000001') ? '✅' : '❌', num);
    console.log('  Nombre:', decoded.includes('María González') ? '✅' : '❌');
    console.log('  Café de Altura:', decoded.includes('Café de Altura') ? '✅' : '❌');
    console.log('  Total $560:', decoded.includes('560') ? '✅' : '❌');
    console.log('  Entrega:', decoded.includes('entrega a domicilio') ? '✅' : '❌');
  }

  await browser.close();
})().catch(e => { console.error('Error:', e.message); process.exit(1); });
