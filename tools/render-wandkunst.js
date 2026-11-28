// Erstellt islamische Wandkunst-Drucke (Sofort-Download-Dateien) in allen Formaten.
// Aufruf: node tools/render-wandkunst.js <auftrag.json> [--preview]
// auftrag.json: { "out": "ordner", "items": [ { "preset": "bismillah", "theme": "sand", "layout": "bogen", "font": "Amiri", "harakat": true,
//                 "showTr": true, "showDe": true, "showRef": true, "ar": "...", "tr": "...", "de": "...", "ref": "..." } ],
//                 "sizes": ["A","34","45","23","57"] }
// Presets: bismillah, alhamdulillah, mashallah, subhanallah, allahuakbar, tawakkul, yusra, zidni, hasbuna, salam (oder "custom" + eigener Text)
// Ergebnis: JPG in ~300 dpi für bis zu A2 (Breite 4961 px) pro Format. Mit --preview: kleine Vorschau-JPGs.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const jsonPath = path.resolve(process.argv[2]);
  const preview = process.argv.includes('--preview');
  const job = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const out = path.resolve(path.dirname(jsonPath), job.out || '.');
  fs.mkdirSync(out, { recursive: true });
  const tpl = path.resolve(__dirname, '../05-islamische-wandkunst/wandkunst-editor.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 1400 }, deviceScaleFactor: preview ? 1.6 : 6.25 });
  await p.goto('file://' + tpl);
  await p.evaluate(() => document.fonts.ready);
  for (const item of job.items) {
    for (const size of (preview ? [job.sizes?.[0] || 'A'] : (job.sizes || ['A', '34', '45', '23', '57']))) {
      await p.evaluate(o => window.applyOrder(o), { ...item, size });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(300);
      await p.evaluate(() => fit());
      const name = [item.preset || 'eigener-text', item.theme || 'sand', item.layout || 'bogen', size === 'A' ? 'DIN-A' : size.split('').join('x')].join('_');
      await p.locator('#page').screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: preview ? 85 : 92 });
      console.log(name);
    }
  }
  await b.close();
})();
