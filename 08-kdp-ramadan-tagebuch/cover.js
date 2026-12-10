// KDP-Taschenbuch-Cover für das Ramadan-Tagebuch (Rückseite + Buchrücken + Vorderseite, 0,125" Anschnitt).
// Buchrücken für weißes Papier, Schwarzweiß-Innenteil: Seiten × 0,002252 Zoll (KDP-Formel). Unter 79 Seiten kein Rückentext.
'use strict';
const path = require('path');
const MB = path.join(__dirname, '../07-kdp-ramadan-malbuch');
const Z = require(path.join(MB, 'zeichnen.js'));
const { fontCss, esc } = require(path.join(MB, 'buch.js'));
const { tagSeite, notizbuch } = require('./tagebuch.js');
const { rect, text, star, crescent, lantern, lanternRound, mosque, bunting, scatter, sparkle, circ, g } = Z;

const DPI = 96, BLEED = 0.125, TRIM_W = 8.5, TRIM_H = 11;

const FARBEN = `
.cov [class]{fill:#fff}
.cov .gold{fill:#F4BE4F}.cov .navy{fill:#26356E}.cov .teal{fill:#2A9D8F}.cov .rose{fill:#E8707F}
.cov .sky{fill:#93CDEB}.cov .cream{fill:#FFF3DA}.cov .sand{fill:#F2D49B}.cov .brown{fill:#B5794B}
.cov .green{fill:#69BD72}.cov .orange{fill:#F5A04F}.cov .glass{fill:#FFE49A}.cov .purple{fill:#9C7AD6}
.cov .w{fill:#fff}.cov .n{fill:none}.cov .k{fill:#1B2140;stroke:none}
.bw [class]{fill:#fff}.bw .n{fill:none}.bw .k{fill:#000;stroke:none}`;

const weiss = s => s.replace(/class="k"/, 'class="w" fill="#fff" stroke="none"');

// Seite des Innenteils als kleines Vorschaubild
function miniSeite(nr, x, y, sc, rot) {
  const inner = tagSeite(nr).replace('<section class="page">', '').replace('</section>', '')
    .replace('<svg viewBox="0 0 816 1056" width="816" height="1056">', `<svg class="bw" x="0" y="0" width="${816 * sc}" height="${1056 * sc}" viewBox="0 0 816 1056">`);
  return `<g transform="translate(${x} ${y}) rotate(${rot} ${408 * sc} ${528 * sc})">` + rect(-8, -8, 816 * sc + 16, 1056 * sc + 16, 8, 'w', 2) + inner + '</g>';
}

function coverHtml(cfg, seiten) {
  const spine = seiten * 0.002252;
  const wIn = BLEED * 2 + TRIM_W * 2 + spine, hIn = TRIM_H + BLEED * 2;
  const H = hIn * DPI, b = BLEED * DPI, tw = TRIM_W * DPI, sp = spine * DPI;
  const fx = b + tw + sp;

  // ---------- Vorderseite ----------
  let f = '';
  for (const [x, y, r] of [[300, 480, 16], [560, 470, 14], [40, 770, 14], [780, 720, 16], [620, 580, 12], [250, 600, 12]]) f += sparkle(x, y, r, 'gold', 3);
  f += bunting(-30, 30, 846, 30, 18, 11);
  f += text(408, 225, esc(cfg.titelZeile1), { size: 104, weight: 700 }).replace('class="k"', 'class="w" fill="#fff" stroke="none"');
  f += text(408, 330, esc(cfg.titelZeile2), { size: 118, weight: 700, c: 'gold', s: 0 }).replace('class="gold"', 'class="gold" stroke="none"');
  f += rect(118, 360, 580, 62, 31, 'rose', 0).replace('class="rose"', 'class="rose" stroke="none"');
  f += weiss(text(408, 402, esc(cfg.untertitel), { size: 29, weight: 600 }));
  // Szene: Laternen, Mond, aufgeschlagenes Tagebuch über der Moschee
  f += lantern(110, 470, 96, 210, { chain: 30 }) + lanternRound(706, 470, 100, { chain: 30 });
  f += crescent(408, 520, 54, { rot: -30 }) + star(442, 492, 18, 'gold', 4);
  f += `<path d="M-20 930Q408 860 836 930L836 1080L-20 1080Z" class="green"/>`;
  f += mosque(165, 945, 170, { minH: 190 });
  f += `<path d="M-20 980Q300 930 836 1000L836 1080L-20 1080Z" class="sand"/>`;
  f += notizbuch(480, 650, 360);
  // Alters-Badge
  f += g('translate(700 960) rotate(-8)', circ(0, 0, 72, 'gold') + text(0, -8, '6–10', { size: 42, weight: 700 }) + text(0, 30, 'Jahre', { size: 26, weight: 600 }));
  f += text(240, 1025, 'Mit Urkunde und Rätseln', { size: 26, weight: 600 }).replace('class="k"', 'class="k" fill="#1B2140"');

  // ---------- Rückseite ----------
  let r = '';
  r += scatter(11, [30, 30, 756, 996], 22, [[70, 90, 676, 880], [570, 880, 260, 190]], { sizes: [8, 12, 16] });
  r += text(408, 150, 'Mein Ramadan, Tag für Tag!', { size: 50, weight: 700 }).replace('class="k"', 'class="gold" stroke="none"');
  const blurb = [
    'Mit diesem Tagebuch erlebt dein Kind den Ramadan',
    'ganz bewusst: Jeden Abend wird eine Seite ausgefüllt.',
    '',
    '• Fasten, Gebete und gute Taten ankreuzen und ausmalen',
    '• 30 Wörter des Tages: Bismillah, Iftar, Sadaqa und mehr',
    '• Jeden Tag eine Idee für eine gute Tat',
    '• Ziele, Ramadan-Kalender und Rückblicke alle zehn Tage',
    '• Eid-Seite, Wörter-Suche, Ausmalbilder und Urkunde',
  ];
  blurb.forEach((l, i) => { r += `<text x="96" y="${225 + i * 36}" font-family="Fredoka" font-weight="500" font-size="23" fill="#fff" stroke="none">${esc(l)}</text>`; });
  r += miniSeite(1, 120, 540, 0.3, -4) + miniSeite(14, 420, 545, 0.3, 4);
  r += weiss(text(240, 920, 'Ein schönes Geschenk', { size: 28, weight: 600 }));
  r += weiss(text(240, 958, 'zum Ramadan', { size: 28, weight: 600 }));
  r += crescent(240, 1005, 20, { rot: -90 });
  // Barcode-Fläche unten rechts bleibt frei: KDP setzt den Barcode selbst.

  const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>${fontCss()}
@page{size:${wIn}in ${hIn}in;margin:0}
html,body{margin:0;padding:0}
#cov{width:${wIn}in;height:${hIn}in;position:relative;overflow:hidden;background:linear-gradient(180deg,#1B2557 0%,#2B3C7A 60%,#3A4E8E 100%)}
#front{position:absolute;left:${fx}px;top:0;width:${tw + b}px;height:${H}px}
svg{display:block}
${FARBEN}
</style></head><body><div id="cov">
<svg class="cov" style="position:absolute;left:0;top:0" width="${b + tw}" height="${H}" viewBox="${-b} ${-b} ${b + tw} ${H}"><g stroke="#1B2140" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${r}</g></svg>
<div id="front"><svg class="cov" width="${tw + b}" height="${H}" viewBox="0 ${-b} ${tw + b} ${H}"><g stroke="#1B2140" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${f}</g></svg></div>
</div></body></html>`;
  return { html, wIn, hIn, spine };
}

module.exports = { coverHtml };
