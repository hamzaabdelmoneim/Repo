// Erstellt personalisierte Gender-Reveal-Ratekarten (PDF: Seite 1 = 4 Karten A6, Seite 2 = Abstimmungs-Schild A4) + PNG-Vorschauen.
// Aufruf: node tools/render-ratekarten.js bestellungen/<id>/auftrag.json
// auftrag.json Felder: theme ("pastell"|"boho"|"kraeftig"|"elegant"|"creme"|"gold"), motif ("ballons"|"baer"|"sterne"|"wolken"|"blumen"), baby (z. B. "Baby Schmidt"), footer (z. B. "Gender Reveal · 12. Dezember 2026"),
// lang ("de"|"en"), q (optional, z. B. {"weight": false} um Fragen auszublenden: name, babyname, date, weight, looks, wish)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const jsonPath = path.resolve(process.argv[2]);
  const order = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const dir = path.dirname(jsonPath);
  const tpl = path.resolve(__dirname, '../03-gender-reveal-ratekarten/ratekarten-editor.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 1200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + tpl);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(o => window.applyOrder(o), order);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const slug = (order.baby || 'kunde').toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-').replace(/^-|-$/g, '');
  const base = path.join(dir, `ratekarten-${slug}`);
  await p.pdf({ path: base + '.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  await p.locator('#cards').screenshot({ path: base + '-karten.png' });
  await p.locator('#sign').screenshot({ path: base + '-schild.png' });
  await b.close();
  console.log('Fertig:', base + '.pdf');
})();
