/**
 * Capturas numeradas para el manual del productor.
 * Uso: node pruebas/capturas_manual.js
 * Requiere: servidor corriendo en http://localhost:8742
 */
const { chromium } = require('playwright');
const path = require('path');

const BASE_URL = 'http://localhost:8742/index.html';
const CAPT_DIR = path.join(__dirname, '../manual/capturas');
// Simulación de celular: 390×844 px (iPhone 14 Pro)
const VIEWPORT = { width: 390, height: 844 };

async function esperar(ms) { return new Promise(r => setTimeout(r, ms)); }

async function guardar(page, nombre, fullPage = true) {
  const archivo = path.join(CAPT_DIR, nombre);
  await page.screenshot({ path: archivo, fullPage });
  console.log(`  ✅ ${nombre}`);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: VIEWPORT });

  /* ── 01 · Página de inicio ───────────────────────────────── */
  console.log('\n01 — Página de inicio');
  await page.goto(BASE_URL);
  await page.waitForSelector('#app-contenido:not([hidden])', { timeout: 8000 });
  await esperar(600); // dar tiempo a que carguen las imágenes
  await guardar(page, '01_pagina_inicio.png');

  /* ── 02 · Sección del catálogo (scroll hasta ahí) ──────────── */
  console.log('\n02 — Catálogo de productos');
  await page.evaluate(() =>
    document.getElementById('catalogo').scrollIntoView({ behavior: 'instant' })
  );
  await esperar(200);
  await guardar(page, '02_catalogo_productos.png', false); // solo viewport
  await page.evaluate(() => window.scrollTo(0, 0));

  /* ── 03 · Carrito con productos seleccionados ───────────────── */
  console.log('\n03 — Carrito con productos');
  const btns = await page.locator('.btn-contador[data-accion="sumar"]').all();
  await btns[0].click(); await btns[0].click(); // 2× Café de Altura 250g
  await btns[2].click();                         // 1× Café Natural Honey
  await page.waitForSelector('#resumen.visible', { timeout: 3000 });
  await esperar(200);
  await guardar(page, '03_carrito_productos.png');

  /* ── 04 · Formulario lleno ──────────────────────────────────── */
  console.log('\n04 — Formulario con datos del cliente');
  await page.waitForSelector('#formulario.visible', { timeout: 2000 });
  await page.fill('#campo-nombre', 'María González');
  await page.fill('#campo-zona', 'Col. Centro, Xalapa');
  await page.click('input[name="entrega"][value="entrega a domicilio"]');
  // Scroll hasta el formulario
  await page.evaluate(() =>
    document.getElementById('formulario').scrollIntoView({ behavior: 'instant' })
  );
  await esperar(200);
  await guardar(page, '04_formulario_lleno.png', false);

  /* ── 05 · Mensaje de WhatsApp decodificado ──────────────────── */
  console.log('\n05 — Mensaje de WhatsApp generado');

  // Inyectar vista de prueba que muestra el mensaje en pantalla
  const mensaje = await page.evaluate(() => {
    const nombre = document.getElementById('campo-nombre').value.trim() || 'visitante';
    const zona   = document.getElementById('campo-zona').value.trim() || 'sin colonia';
    const entrega = document.querySelector('input[name="entrega"]:checked');
    const tipo   = entrega ? entrega.value : 'por confirmar';
    if (typeof obtenerMensajeDecodificado === 'function') {
      return obtenerMensajeDecodificado();
    }
    return '[función no disponible]';
  });

  // Crear panel de previsualización en la página
  await page.evaluate((msg) => {
    const panel = document.createElement('div');
    panel.id = 'preview-wa';
    panel.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:9999',
      'background:#ECE5DD',              // fondo verde claro de WA
      'display:flex', 'flex-direction:column',
      'align-items:center', 'justify-content:flex-start',
      'padding:1rem', 'gap:.8rem', 'overflow:auto'
    ].join(';');

    const titulo = document.createElement('p');
    titulo.style.cssText = 'font-size:.85rem;color:#666;font-family:sans-serif;margin:0';
    titulo.textContent = '📲 Así llega el mensaje en WhatsApp:';

    const burbuja = document.createElement('div');
    burbuja.style.cssText = [
      'background:#DCF8C6',              // burbuja enviada
      'border-radius:8px 8px 2px 8px',
      'padding:10px 14px',
      'max-width:300px',
      'width:100%',
      'white-space:pre-wrap',
      'font-family:sans-serif',
      'font-size:14px',
      'line-height:1.5',
      'color:#111',
      'box-shadow:0 1px 2px rgba(0,0,0,.2)'
    ].join(';');
    burbuja.textContent = msg;

    panel.appendChild(titulo);
    panel.appendChild(burbuja);
    document.body.appendChild(panel);
  }, mensaje);

  await esperar(200);
  await guardar(page, '05_mensaje_whatsapp.png', false);

  // Quitar panel
  await page.evaluate(() => {
    const p = document.getElementById('preview-wa');
    if (p) p.remove();
  });

  await browser.close();

  console.log('\n' + '─'.repeat(44));
  console.log('  Capturas guardadas en manual/capturas/');
  console.log('  Mensaje generado:\n');
  console.log(mensaje);
})().catch(e => { console.error('❌', e.message); process.exit(1); });
