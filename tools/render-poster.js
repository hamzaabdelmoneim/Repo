// Erstellt ein personalisiertes arabisches Namensposter (PDF + PNG in 300 dpi) aus einer Bestell-JSON.
// Aufruf: node tools/render-poster.js bestellungen/<id>/auftrag.json
// auftrag.json Felder: ar (arabischer Name), latin, meaning, meaningAr, font ("Aref Ruqaa"|"Amiri"|"Reem Kufi"|"El Messiri"|"Rakkas"),
// theme ("sand"|"salbei"|"rose"|"himmel"|"nachtgold"|"schwarz"), date, time, weight, length (alle optional),
// size ("A"|"34"|"45"|"23"|"57") – oder sizes: ["A","34",...] für mehrere Formate auf einmal
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const jsonPath = path.resolve(process.argv[2]);
  const order = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const dir = path.dirname(jsonPath);
  const tpl = path.resolve(__dirname, '../02-arabisches-namensposter/namensposter-editor.html');
  const sizes = order.sizes || [order.size || 'A'];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 1400 }, deviceScaleFactor: 3.125 }); // 96 dpi * 3.125 = 300 dpi
  await p.goto('file://' + tpl);
  await p.evaluate(() => document.fonts.ready);
  const slug = (order.latin || 'name').toLowerCase().replace(/[^a-z0-9]+/gi, '-');
  for (const size of sizes) {
    await p.evaluate(o => window.applyOrder(o), { ...order, size });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    await p.evaluate(() => fit());
    const base = path.join(dir, `namensposter-${slug}-${size === 'A' ? 'DIN-A' : size.split('').join('x')}`);
    await p.pdf({ path: base + '.pdf', printBackground: true, preferCSSPageSize: true });
    await p.locator('#page').screenshot({ path: base + '.png' });
    console.log('Fertig:', base + '.pdf / .png');
  }
  await b.close();
})();
