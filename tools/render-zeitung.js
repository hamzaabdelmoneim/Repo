// Erstellt eine personalisierte Baby-Zeitung (PDF + PNG-Vorschau) aus einer Bestell-JSON.
// Aufruf: node tools/render-zeitung.js bestellungen/<id>/auftrag.json
// auftrag.json Felder: theme ("salbei"|"terrakotta"|"rose"|"blau"|"schwarz"), which ("first"|"sibling"), sibling (Name großes Geschwister), paper, city, issue (YYYY-MM-DD), family, mom, dad,
// due (YYYY-MM-DD), nick, size, headline, quote, cap1, hero (Bildpfad), photo2 (Bildpfad), heroPos, photo2Pos (0-100)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const jsonPath = path.resolve(process.argv[2]);
  const order = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const dir = path.dirname(jsonPath);
  const tpl = path.resolve(__dirname, '../01-baby-zeitung/baby-zeitung-editor.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 1200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + tpl);
  await p.evaluate(() => document.fonts.ready);
  const { hero, photo2, heroPos, photo2Pos, ...fields } = order;
  await p.evaluate(o => window.applyOrder(o), fields);
  for (const [key, file, pos] of [['hero', hero, heroPos], ['photo2', photo2, photo2Pos]]) {
    if (!file) continue;
    await p.setInputFiles(`[data-img="${key}"]`, path.resolve(dir, file));
    if (pos !== undefined) await p.fill(`[data-pos="${key}"]`, String(pos));
    await p.waitForTimeout(500);
    await p.evaluate(([k, v]) => { const i = document.querySelector('#' + k + ' img'); if (i && v !== undefined) i.style.objectPosition = `50% ${v}%`; }, [key, pos]);
  }
  await p.waitForTimeout(800);
  const base = path.join(dir, `baby-zeitung-${(order.family || 'kunde').toLowerCase().replace(/[^a-z0-9äöüıß]+/gi, '-')}`);
  await p.pdf({ path: base + '.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  await p.locator('#page').screenshot({ path: base + '-vorschau.png' });
  await b.close();
  console.log('Fertig:', base + '.pdf');
})();
