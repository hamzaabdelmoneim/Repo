// Erzeugt Marketing-Material für das Ramadan-Malbuch: Reels/TikToks (MP4, 1080×1920, ohne Ton)
// und Instagram-Karussell-Bilder (PNG, 1080×1350).
// Aufruf: node tools/render-malbuch-marketing.js [--live]   (braucht Playwright + ffmpeg)
// --live: sobald das Buch erschienen ist → "Jetzt auf Amazon" statt "Ab Januar auf Amazon"
// Musik/Sound wird erst in der App hinzugefügt (keine geschützte Musik in die Datei).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const DIR = path.resolve(__dirname, '../07-kdp-ramadan-malbuch');
const OUT = path.resolve(__dirname, '../marketing/ramadan-malbuch');
const { malseite, fontCss } = require(path.join(DIR, 'buch.js'));
const S = require(path.join(DIR, 'seiten.js'));
const VOR = path.join(DIR, 'ausgabe/vorschau');

const FARBE = { gold: '#F4BE4F', navy: '#26356E', teal: '#2A9D8F', rose: '#E8707F', sky: '#93CDEB', cream: '#FFF3DA', sand: '#F2D49B', brown: '#B5794B', green: '#69BD72', orange: '#F5A04F', glass: '#FFE49A', purple: '#9C7AD6' };
const AMAZON = process.argv.includes('--live') ? 'Jetzt auf Amazon' : 'Ab Januar auf Amazon';
const BG = 'linear-gradient(180deg,#1B2557 0%,#2B3C7A 60%,#3A4E8E 100%)';

const baseCss = () => `${fontCss()}
html,body{margin:0;padding:0}
body{font-family:Fredoka;color:#fff;background:${BG}}
svg [class]{fill:#fff}svg .n{fill:none}svg .k{fill:#000;stroke:none}
.ov{position:absolute;left:0;right:0;text-align:center;font-weight:700}
.page{background:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.35);overflow:hidden}`;

function frameHtml(pageHtml, top, sub, bottom) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss()}
#f{position:relative;width:1080px;height:1920px;overflow:hidden}
#p{position:absolute;left:70px;top:430px;width:940px;height:1216px}
#p svg{width:940px;height:1216px;display:block}
</style></head><body><div id="f">
<div class="ov" id="top" style="top:120px;font-size:76px;line-height:1.1">${top}</div>
<div class="ov" id="sub" style="top:${top.includes('<br>') ? 300 : 230}px;font-size:44px;font-weight:500;color:#F4BE4F">${sub}</div>
<div id="p" class="page">${pageHtml.replace('<section class="page">', '').replace('</section>', '')}</div>
<div class="ov" id="bot" style="top:1700px;font-size:46px;font-weight:600">${bottom}</div>
</div></body></html>`;
}

async function shotsToMp4(frames, name, fps) {
  const dir = path.join(OUT, '.frames-' + name);
  const mp4 = path.join(OUT, 'videos', name + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(dir, '%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', mp4]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('Video:', path.relative(process.cwd(), mp4), `(${(frames / fps).toFixed(1)} s)`);
}

// Ausmal-Zeitraffer einer Tagesseite
async function ausmalVideo(b, tagNr, name, top, sub, bottom) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const file = path.join(OUT, `.${name}.html`);
  fs.writeFileSync(file, frameHtml(malseite(S.TAGE[tagNr - 1], tagNr), top, sub, bottom));
  await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
  const dir = path.join(OUT, '.frames-' + name); fs.mkdirSync(dir, { recursive: true });
  let n = 0; const shot = async (k = 1) => { const buf = await p.screenshot(); for (let i = 0; i < k; i++) fs.writeFileSync(path.join(dir, String(++n).padStart(4, '0') + '.png'), buf); };
  // Reihenfolge: von oben nach unten, große Flächen zuerst je Zeile
  const total = await p.evaluate((F) => {
    const els = [...document.querySelectorAll('#p g[clip-path] [class]')].filter(e => F[e.getAttribute('class')]);
    const info = els.map(e => { const r = e.getBoundingClientRect(); return { e, y: r.top + r.height / 2, a: r.width * r.height }; });
    info.sort((a, b) => (Math.round(a.y / 120) - Math.round(b.y / 120)) || (b.a - a.a));
    window._els = info.map(i => i.e); window._F = F; return info.length;
  }, FARBE);
  await shot(18); // 1,2 s leere Seite
  const steps = 75, per = Math.ceil(total / steps);
  for (let s = 0; s < steps; s++) {
    await p.evaluate(([a, b]) => { for (let i = a; i < Math.min(b, window._els.length); i++) { const e = window._els[i]; e.style.fill = window._F[e.getAttribute('class')]; e.style.transition = 'none'; } }, [s * per, (s + 1) * per]);
    await shot(1);
  }
  await p.evaluate(() => { const st = document.querySelector('.page svg .k'); }); // Stern "fertig!" ausmalen
  await p.evaluate(() => { const svg = document.querySelector('#p svg'); const stars = [...svg.querySelectorAll(':scope > g > path.gold')]; const last = stars[stars.length - 1]; if (last) last.style.fill = '#F4BE4F'; });
  await shot(40); // farbig stehen lassen
  await p.close(); fs.rmSync(file);
  await shotsToMp4(n, name, 15);
}

// Durchblättern aller 30 Tage
async function blaetterVideo(b) {
  const name = 'reel-30-tage-durchblaettern';
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const dir = path.join(OUT, '.frames-' + name); fs.mkdirSync(dir, { recursive: true });
  let n = 0;
  const html = (inner, top, sub, bot) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss()}#f{position:relative;width:1080px;height:1920px;overflow:hidden}</style></head><body><div id="f">
<div class="ov" style="top:120px;font-size:76px">${top}</div><div class="ov" style="top:230px;font-size:44px;font-weight:500;color:#F4BE4F">${sub}</div>
${inner}<div class="ov" style="top:1700px;font-size:46px;font-weight:600">${bot}</div></div></body></html>`;
  const img = f => `<img src="file://${VOR}/${f}" class="page" style="position:absolute;left:70px;top:430px;width:940px;height:1216px">`;
  const file = path.join(OUT, '.blaettern.html');
  const add = async (h, k) => { fs.writeFileSync(file, h); await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(60); const buf = await p.screenshot(); for (let i = 0; i < k; i++) fs.writeFileSync(path.join(dir, String(++n).padStart(4, '0') + '.png'), buf); };
  await add(html(img('seite-01.png'), '30 Tage Ramadan', '30 Bilder zum Ausmalen', 'Eins für jeden Tag 🌙'), 22);
  for (let t = 1; t <= 30; t++) await add(html(img(`seite-${String(3 + 2 * t).padStart(2, '0')}.png`), `Tag ${t}`, S.TAGE[t - 1].titel, ''), 5);
  await add(html(img('seite-65.png'), 'Und zum Schluss:', 'Eid Mubarak! 🎁', ''), 12);
  await add(html(`<img src="file://${VOR}/cover-vorne.png" class="page" style="position:absolute;left:90px;top:420px;width:900px">`, 'Mein Ramadan-Malbuch', 'für Kinder von 3 bis 7', AMAZON), 40);
  await p.close(); fs.rmSync(file);
  await shotsToMp4(n, name, 15);
}

// Instagram-Karussell 1080×1350
async function karussell(b) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const dir = path.join(OUT, 'karussell'); fs.mkdirSync(dir, { recursive: true });
  const slide = (inner) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss()}
#f{position:relative;width:1080px;height:1350px;overflow:hidden}
h1{position:absolute;left:0;right:0;top:70px;margin:0;text-align:center;font-size:72px;font-weight:700}
h2{position:absolute;left:0;right:0;top:165px;margin:0;text-align:center;font-size:40px;font-weight:500;color:#F4BE4F}
.t{position:absolute;border-radius:14px;background:#fff;box-shadow:0 14px 40px rgba(0,0,0,.35)}
.foot{position:absolute;left:0;right:0;bottom:50px;text-align:center;font-size:36px;font-weight:600}
</style></head><body><div id="f">${inner}</div></body></html>`;
  const t = (f, x, y, w, rot = 0) => `<img class="t" src="file://${VOR}/${f}" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg)">`;
  const slides = [
    `<img src="file://${VOR}/cover-vorne.png" style="position:absolute;left:150px;top:40px;width:780px;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.45)"><div class="foot" style="bottom:60px">Das Ramadan-Malbuch für Kinder 🌙 →</div>`,
    `<h1>30 Tage – 30 Bilder</h1><h2>eins für jeden Tag im Ramadan</h2>` + [5, 9, 21, 17, 27, 57].map((s, i) => t(`seite-${String(s).padStart(2, '0')}.png`, 75 + (i % 3) * 320, 270 + Math.floor(i / 3) * 520, 290, [-3, 2, -1, 2, -2, 3][i])).join(''),
    `<h1>Ein Satz zum Vorlesen</h1><h2>So lernen Kinder, was Iftar & Co. bedeutet</h2>` + t('seite-19.png', 190, 260, 700, -1.5),
    `<h1>Fertig? Stern ausmalen! ⭐</h1><h2>Jeden Tag wächst die Vorfreude auf Eid</h2>` + t('seite-63.png', 190, 260, 700, 1.5),
    `<h1>Mit Bonusseiten</h1><h2>Eid-Mubarak-Bild, Labyrinth & Seite zum Selbermalen</h2>` + t('seite-65.png', 70, 290, 460, -3) + t('seite-67.png', 550, 320, 460, 3),
    `<img src="file://${VOR}/cover-vorne.png" style="position:absolute;left:345px;top:50px;width:390px;border-radius:8px;box-shadow:0 16px 40px rgba(0,0,0,.45);transform:rotate(-3deg)"><h1 style="top:600px;font-size:64px">Mein Ramadan-Malbuch</h1><h2 style="top:700px;font-size:42px;line-height:1.45">✔ 30 Ausmalbilder + Bonus<br>✔ für 3–7 Jahre<br>✔ einseitig bedruckt<br>✔ großes Format 21,6 × 28 cm</h2><div class="foot" style="bottom:150px;font-size:52px;color:#F4BE4F">${AMAZON}</div><div class="foot" style="bottom:85px;font-size:34px;font-weight:500">Link in der Bio 🔗</div>`,
  ];
  const file = path.join(OUT, '.slide.html');
  for (let i = 0; i < slides.length; i++) {
    fs.writeFileSync(file, slide(slides[i])); await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(100);
    await p.screenshot({ path: path.join(dir, `slide-${i + 1}.png`) });
  }
  fs.rmSync(file); await p.close();
  console.log('Karussell:', slides.length, 'Bilder');
}

(async () => {
  fs.mkdirSync(path.join(OUT, 'videos'), { recursive: true });
  const b = await chromium.launch();
  await ausmalVideo(b, 3, 'reel-ausmalen-laterne', 'Tag 3 von 30', 'Die Ramadan-Laterne', 'Jeden Tag ein Bild 🌙');
  await ausmalVideo(b, 9, 'reel-ausmalen-moschee', 'Ramadan-Malbuch<br>für Kinder', 'Tag 9: Die Moschee', AMAZON);
  await ausmalVideo(b, 2, 'reel-ausmalen-ramadan-kareem', 'Ramadan Kareem!', 'Tag 2 von 30', 'Auch auf Arabisch zum Ausmalen');
  await blaetterVideo(b);
  await karussell(b);
  await b.close();
})();
