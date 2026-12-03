const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const captDir = path.join(__dirname, '../manual/capturas');
  if (!fs.existsSync(captDir)) fs.mkdirSync(captDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const widths = [[360, 780], [390, 844], [768, 1024]];

  for (const [w, h] of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:8742/index.html');
    await page.waitForSelector('#app-contenido:not([hidden])', { timeout: 8000 });
    const out = path.join(captDir, `fase2_${w}px.png`);
    await page.screenshot({ path: out, fullPage: true });
    console.log('✅ Capturado', w + 'px →', out);
  }

  await browser.close();
  console.log('🎉 Capturas listas');
})().catch(e => { console.error('❌', e.message); process.exit(1); });
