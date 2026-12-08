// KDP-Taschenbuch-Cover (Rückseite + Buchrücken + Vorderseite, 0,125" Anschnitt rundum).
// Buchrücken für weißes Papier, Schwarzweiß-Innenteil: Seiten × 0,002252 Zoll (KDP-Formel).
'use strict';
const Z = require('./zeichnen.js');
const S = require('./seiten.js');
const { fontCss, esc } = require('./buch.js');
const { rect, text, star, crescent, lantern, lanternRound, mosque, bunting, scatter, sparkle, cloud, circ, g } = Z;

const DPI = 96, BLEED = 0.125, TRIM_W = 8.5, TRIM_H = 11;

const FARBEN = `
.cov [class]{fill:#fff}
.cov .gold{fill:#F4BE4F}.cov .navy{fill:#26356E}.cov .teal{fill:#2A9D8F}.cov .rose{fill:#E8707F}
.cov .sky{fill:#93CDEB}.cov .cream{fill:#FFF3DA}.cov .sand{fill:#F2D49B}.cov .brown{fill:#B5794B}
.cov .green{fill:#69BD72}.cov .orange{fill:#F5A04F}.cov .glass{fill:#FFE49A}.cov .purple{fill:#9C7AD6}
.cov .w{fill:#fff}.cov .n{fill:none}.cov .k{fill:#1B2140;stroke:none}
.bw [class]{fill:#fff}.bw .n{fill:none}.bw .k{fill:#000;stroke:none}`;

function coverHtml(cfg, seiten) {
  const spine = seiten * 0.002252;
  const wIn = BLEED * 2 + TRIM_W * 2 + spine, hIn = TRIM_H + BLEED * 2;
  const W = wIn * DPI, H = hIn * DPI, b = BLEED * DPI, tw = TRIM_W * DPI, sp = spine * DPI;
  const fx = b + tw + sp; // linke Kante Vorderseite (Beschnitt)

  // ---------- Vorderseite (eigene Koordinaten 0..816 × 0..1056, + Anschnitt) ----------
  let f = '';
  f += scatter(5, [20, 300, 776, 330], 18, [[120, 330, 580, 300]], { sizes: [8, 12, 16] });
  f += bunting(-30, 30, 846, 30, 18, 11);
  f += text(408, 225, esc(cfg.titelZeile1), { size: 104, weight: 700, c: 'w', s: 0 }).replace('class="w"', 'class="w" stroke="none" fill="#fff"');
  f += text(408, 330, esc(cfg.titelZeile2), { size: 118, weight: 700, c: 'gold', s: 0 }).replace('class="gold"', 'class="gold" stroke="none"');
  f += rect(150, 360, 516, 62, 31, 'rose', 0).replace('class="rose"', 'class="rose" stroke="none"');
  f += text(408, 402, esc(cfg.untertitel), { size: 29, weight: 600 }).replace('class="k"', 'class="w" fill="#fff" stroke="none"');
  // Szene
  f += crescent(150, 520, 70, { rot: -30 }) + star(195, 480, 22, 'gold', 4);
  f += lantern(120, 600, 110, 240, { chain: 140 }) + lantern(700, 640, 100, 220, { chain: 150 });
  f += star(690, 500, 20, 'gold', 4) + sparkle(740, 560, 16, 'gold', 3);
  f += `<path d="M-20 900Q408 820 836 900L836 1080L-20 1080Z" class="green"/>`;
  f += mosque(408, 905, 360, { minH: 360 });
  f += `<path d="M-20 960Q300 900 836 980L836 1080L-20 1080Z" class="sand"/>`;
  // Alters-Badge
  f += g('translate(700 950) rotate(-8)', circ(0, 0, 70, 'gold') + text(0, -8, '3–7', { size: 44, weight: 700 }) + text(0, 30, 'Jahre', { size: 26, weight: 600 }));
  f += text(230, 1015, 'Mit Bonusseiten zum Eid', { size: 26, weight: 600 }).replace('class="k"', 'class="k" fill="#1B2140"');

  // ---------- Rückseite ----------
  let r = '';
  r += scatter(9, [30, 30, 756, 996], 22, [[70, 90, 676, 880], [570, 880, 260, 190]], { sizes: [8, 12, 16] });
  r += text(408, 150, 'Jeden Tag ein Bild!', { size: 58, weight: 700 }).replace('class="k"', 'class="gold" stroke="none"');
  const blurb = [
    '30 liebevolle Ausmalbilder begleiten dein Kind durch',
    'den Ramadan: eins für jeden Tag. Mondsichel, Laternen,',
    'Moschee, Iftar-Tisch, Datteln, Gebetsteppich und mehr.',
    '',
    '• Zu jedem Bild ein kindgerechter Satz zum Vorlesen',
    '• Dicke Linien, große Flächen: ideal für 3 bis 7 Jahre',
    '• Einseitig bedruckt: Filzstifte drücken nicht durch',
    '• Bonus: Eid-Bild, Labyrinth und Seite zum Selbermalen',
  ];
  blurb.forEach((l, i) => { r += `<text x="96" y="${230 + i * 36}" font-family="Fredoka" font-weight="500" font-size="24" fill="#fff" stroke="none">${esc(l)}</text>`; });
  // Mini-Vorschauen (Schwarzweiß-Seiten)
  const thumbs = [S.TAGE[2], S.TAGE[8], S.TAGE[6], S.TAGE[17]];
  thumbs.forEach((t, i) => {
    const x = 96 + i * 160, y = 560, sc = 0.2;
    r += `<g transform="translate(${x} ${y}) rotate(${[-4, 3, -2, 4][i]} 70 90)">` + rect(-6, -6, 816 * sc + 12, 1056 * sc + 12, 6, 'w', 2) +
      `<g class="bw" transform="scale(${sc})"><clipPath id="t${i}"><rect x="${S.X0}" y="${S.Y0}" width="${S.W}" height="${S.H}" rx="18"/></clipPath><g stroke="#000" stroke-width="5"><g clip-path="url(#t${i})" transform="translate(0 -60)">${t.art()}</g></g></g></g>`;
  });
  r += text(250, 900, 'Ein schönes Geschenk', { size: 30, weight: 600 }).replace('class="k"', 'class="w" fill="#fff" stroke="none"');
  r += text(250, 940, 'für Ramadan und Eid', { size: 30, weight: 600 }).replace('class="k"', 'class="w" fill="#fff" stroke="none"');
  r += crescent(250, 1000, 22, { rot: -90 });
  // Barcode-Fläche (unten rechts, 2 × 1,2 Zoll) bleibt frei: KDP setzt den Barcode selbst.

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
