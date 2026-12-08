// Erzeugt das Amazon-KDP-Ramadan-Malbuch: Innenteil-PDF, Cover-PDF und Vorschaubilder.
// Aufruf: node tools/render-kdp-ramadan.js [--vorschau]
// Daten: 07-kdp-ramadan-malbuch/buch.json (Autor/Impressum VOR dem Hochladen eintragen!)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const DIR = path.resolve(__dirname, '../07-kdp-ramadan-malbuch');
const { innenteilHtml } = require(path.join(DIR, 'buch.js'));
const { coverHtml } = require(path.join(DIR, 'cover.js'));

(async () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(DIR, 'buch.json'), 'utf8'));
  const out = path.join(DIR, 'ausgabe');
  fs.mkdirSync(path.join(out, 'vorschau'), { recursive: true });
  if (!cfg.autor || !cfg.impressum?.length) console.warn('ACHTUNG: "autor" / "impressum" in buch.json fehlen noch: Platzhalter im PDF!');

  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 816, height: 1056 } });

  // Innenteil
  const inn = innenteilHtml(cfg);
  const innFile = path.join(out, 'innenteil.html');
  fs.writeFileSync(innFile, inn.html);
  await p.goto('file://' + innFile);
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(out, 'innenteil.pdf'), width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true });
  console.log('Innenteil:', inn.count, 'Seiten');

  // Vorschaubilder der Malseiten
  const secs = await p.$$('section.page');
  for (let i = 0; i < secs.length; i++) {
    const nr = i + 1;
    if (nr > 4 && nr % 2 === 0) continue; // Rückseiten auslassen
    await secs[i].screenshot({ path: path.join(out, 'vorschau', `seite-${String(nr).padStart(2, '0')}.png`) });
  }

  // Cover
  const cov = coverHtml(cfg, inn.count);
  const covFile = path.join(out, 'cover.html');
  fs.writeFileSync(covFile, cov.html);
  const pc = await b.newPage({ viewport: { width: Math.ceil(cov.wIn * 96), height: Math.ceil(cov.hIn * 96) } });
  await pc.goto('file://' + covFile);
  await pc.evaluate(() => document.fonts.ready);
  await pc.pdf({ path: path.join(out, 'cover.pdf'), width: cov.wIn + 'in', height: cov.hIn + 'in', printBackground: true, preferCSSPageSize: true });
  // Chrome rundet die Seitenbreite auf ganze Punkte: MediaBox auf das exakte KDP-Maß setzen (braucht python3 + pypdf)
  try {
    require('child_process').execFileSync('python3', ['-c', `from pypdf import PdfReader, PdfWriter
import sys
r = PdfReader(sys.argv[1]); w = PdfWriter()
for p in r.pages:
    p.mediabox.upper_right = (${(cov.wIn * 72).toFixed(3)}, ${(cov.hIn * 72).toFixed(3)}); w.add_page(p)
w.write(sys.argv[1])`, path.join(out, 'cover.pdf')]);
  } catch (e) { console.warn('Hinweis: Cover-MediaBox nicht korrigiert (python3/pypdf fehlt). Abweichung < 0,01 Zoll.'); }
  await pc.screenshot({ path: path.join(out, 'vorschau', 'cover-komplett.png') });
  await pc.locator('#front').screenshot({ path: path.join(out, 'vorschau', 'cover-vorne.png') });
  console.log(`Cover: ${cov.wIn.toFixed(3)} × ${cov.hIn} Zoll, Buchrücken ${cov.spine.toFixed(4)} Zoll`);
  await b.close();
})();
