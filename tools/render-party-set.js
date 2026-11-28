// Erstellt das personalisierte Gender-Reveal-Party-Set.
// Aufruf: node tools/render-party-set.js bestellungen/<id>/auftrag.json
// auftrag.json Felder: theme ("pastell"|"boho"|"kraeftig"|"elegant"|"creme"|"gold"), motif ("ballons"|"baer"|"sterne"|"wolken"|"blumen"), lang ("de"|"en"), parents, date, time, place, rsvp, dress,
// pages: { invites, story, welcome, toppers, banner, scratchBoy, scratchGirl } (true/false)
// Ergebnis: party-set-<name>.pdf (alle Druckseiten), einladung-story-<name>.jpg (1080×1920 für WhatsApp/Instagram), Vorschau-PNGs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const jsonPath = path.resolve(process.argv[2]);
  const order = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const dir = path.dirname(jsonPath);
  const tpl = path.resolve(__dirname, '../04-gender-reveal-party-set/party-set-editor.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 1200 }, deviceScaleFactor: 1 });
  await p.goto('file://' + tpl);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(o => window.applyOrder(o), order);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const slug = (order.parents || 'kunde').toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-').replace(/^-|-$/g, '');
  await p.pdf({ path: path.join(dir, `party-set-${slug}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (await p.locator('#story').count()) await p.locator('#story').screenshot({ path: path.join(dir, `einladung-story-${slug}.jpg`), type: 'jpeg', quality: 92 });
  const p2 = await b.newPage({ viewport: { width: 1500, height: 1200 }, deviceScaleFactor: 1.5 });
  await p2.goto('file://' + tpl); await p2.evaluate(() => document.fonts.ready);
  await p2.evaluate(o => window.applyOrder(o), order); await p2.waitForTimeout(400);
  const seen = {};
  for (const el of await p2.locator('main.page').all()) {
    const part = await el.getAttribute('data-part');
    seen[part] = (seen[part] || 0) + 1;
    if (seen[part] > 1) continue;
    await el.screenshot({ path: path.join(dir, `vorschau-${part}.png`) });
  }
  await b.close();
  console.log('Fertig:', path.join(dir, `party-set-${slug}.pdf`));
})();
