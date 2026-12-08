// Inhalt des Ramadan-Malbuchs: 30 Tagesbilder + Bonusseiten.
// Bildfläche jeder Malseite: x 64–752, y 150–880 (wird auf diese Fläche zugeschnitten).
'use strict';
const Z = require('./zeichnen.js');
const { path, circ, ell, rect, line, poly, g, text, hollow, star, sparkle, crescent, cloud, onion, arch, archD, finial, mosque, lantern, lanternRound, lanternTall, bunting, palm, rubElHizb, heart, date, scatter, hills, bush, r1, rng } = Z;

const X0 = 64, Y0 = 150, W = 688, H = 730, X1 = X0 + W, Y1 = Y0 + H, CX = X0 + W / 2;
const SKY = [X0, Y0, W, H];

// ---------- wiederkehrende Kleinteile ----------
function skyline(by, seed = 1, h = 120) {
  // Häuser mit Kuppeln als Band am unteren Rand
  const rnd = rng(seed);
  let s = '', x = X0 - 20;
  while (x < X1 + 20) {
    const w = 70 + rnd() * 60, hh = h * (0.5 + rnd() * 0.6), k = rnd();
    if (k < 0.3) { s += onion(x + w / 2, by - hh, w * 0.8, w * 0.6, 'teal', 4) + finial(x + w / 2, by - hh - w * 0.6, 7); }
    else if (k < 0.45) {
      const mw = 22;
      s += onion(x + w / 2, by - hh - 90, mw * 1.4, mw * 1.6, 'teal', 4) + rect(x + w / 2 - mw / 2, by - hh - 90, mw, 90, 0, 'cream', 4);
    }
    s += rect(x, by - hh, w, hh + 40, 0, k < 0.6 ? 'cream' : 'sand', 4);
    for (let i = 0; i < Math.floor(w / 34); i++) s += arch(x + 12 + i * 34, by - hh * 0.35, 16, 30, 'glass', 3);
    x += w - 2;
  }
  return s;
}

const groundLine = (y, c = 'sand') => rect(X0 - 10, y, W + 20, Y1 - y + 20, 0, c, 5);

function table(y, c = 'teal') {
  // Tischkante mit Bogenrand (Tischdecke)
  let d = `M${X0 - 10} ${y}L${X1 + 10} ${y}L${X1 + 10} ${y + 60}`;
  const n = 12, sw = (W + 20) / n;
  for (let i = n; i > 0; i--) d += `Q${r1(X0 - 10 + sw * (i - 0.5))} ${y + 95} ${r1(X0 - 10 + sw * (i - 1))} ${y + 60}`;
  d += 'Z';
  let s = path(d, c, 5);
  for (let i = 1; i < n; i++) s += circ(X0 - 10 + sw * i, y + 70, 6, 'gold', 3);
  return s;
}

function bowl(cx, by, w, c = 'teal') {
  const h = w * 0.42;
  return path(`M${r1(cx - w / 2)} ${r1(by - h)}Q${r1(cx - w * 0.48)} ${r1(by)} ${r1(cx)} ${r1(by)}Q${r1(cx + w * 0.48)} ${r1(by)} ${r1(cx + w / 2)} ${r1(by - h)}Z`, c, 5)
    + rect(cx - w * 0.18, by - 4, w * 0.36, 14, 4, c, 4)
    + path(`M${r1(cx - w * 0.38)} ${r1(by - h * 0.55)}L${r1(cx + w * 0.38)} ${r1(by - h * 0.55)}`, 'n', 3);
}

function glassCup(cx, by, w, h, water = true) {
  let s = poly([[cx - w / 2, by - h], [cx + w / 2, by - h], [cx + w * 0.38, by], [cx - w * 0.38, by]], 'glass', 5);
  if (water) s += path(`M${r1(cx - w * 0.47)} ${r1(by - h * 0.7)}Q${r1(cx - w * 0.2)} ${r1(by - h * 0.78)} ${r1(cx)} ${r1(by - h * 0.7)}Q${r1(cx + w * 0.2)} ${r1(by - h * 0.62)} ${r1(cx + w * 0.47)} ${r1(by - h * 0.7)}`, 'n', 3);
  return s;
}

function jug(cx, by, h, c = 'rose') {
  const w = h * 0.62;
  let s = path(`M${r1(cx + w * 0.3)} ${r1(by - h * 0.75)}C${r1(cx + w * 0.95)} ${r1(by - h * 0.75)} ${r1(cx + w * 0.95)} ${r1(by - h * 0.25)} ${r1(cx + w * 0.38)} ${r1(by - h * 0.28)}L${r1(cx + w * 0.38)} ${r1(by - h * 0.38)}C${r1(cx + w * 0.75)} ${r1(by - h * 0.38)} ${r1(cx + w * 0.75)} ${r1(by - h * 0.65)} ${r1(cx + w * 0.3)} ${r1(by - h * 0.65)}Z`, c, 4);
  s += path(`M${r1(cx - w * 0.2)} ${r1(by - h)}L${r1(cx - w * 0.42)} ${r1(by - h * 1.06)}L${r1(cx - w * 0.3)} ${r1(by - h * 0.9)}C${r1(cx - w * 0.62)} ${r1(by - h * 0.6)} ${r1(cx - w * 0.6)} ${r1(by - h * 0.1)} ${r1(cx - w * 0.3)} ${r1(by)}L${r1(cx + w * 0.3)} ${r1(by)}C${r1(cx + w * 0.6)} ${r1(by - h * 0.1)} ${r1(cx + w * 0.62)} ${r1(by - h * 0.6)} ${r1(cx + w * 0.22)} ${r1(by - h * 0.92)}L${r1(cx + w * 0.22)} ${r1(by - h)}Z`, c, 5);
  s += path(`M${r1(cx - w * 0.5)} ${r1(by - h * 0.45)}L${r1(cx + w * 0.5)} ${r1(by - h * 0.45)}`, 'n', 3);
  s += path(`M${r1(cx - w * 0.52)} ${r1(by - h * 0.3)}L${r1(cx + w * 0.52)} ${r1(by - h * 0.3)}`, 'n', 3);
  return s;
}

function steam(x, y, n = 3, gap = 26, h = 60) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const xx = x + (i - (n - 1) / 2) * gap;
    s += path(`M${r1(xx)} ${y}C${r1(xx - 14)} ${r1(y - h * 0.3)} ${r1(xx + 14)} ${r1(y - h * 0.6)} ${r1(xx)} ${r1(y - h)}`, 'n', 4);
  }
  return s;
}

function giftBox(x, by, w, h, o = {}) {
  const c = o.c || 'rose', lid = h * 0.2;
  let s = rect(x, by - h + lid * 0.6, w, h - lid * 0.6, 0, c);
  // Muster
  const rnd = rng(o.seed || 5);
  if (o.pattern === 'dots') for (let i = 0; i < 9; i++) s += circ(x + w * (0.12 + 0.76 * ((i * 0.37) % 1)), by - h * (0.12 + 0.6 * ((i * 0.61) % 1)) + lid * 0.4, 7, 'w', 3);
  if (o.pattern === 'stars') for (const [fx, fy] of [[0.18, 0.25], [0.8, 0.3], [0.2, 0.68], [0.78, 0.72]]) s += star(x + w * fx, by - h * (1 - fy) + lid, 13, 'gold', 3);
  if (o.pattern === 'moons') for (const [fx, fy] of [[0.2, 0.3], [0.8, 0.35], [0.22, 0.75], [0.8, 0.78]]) s += crescent(x + w * fx, by - h * (1 - fy) + lid, 13, { c: 'gold', s: 3, rot: -30 });
  if (o.pattern === 'stripes') for (let i = 1; i < 6; i++) s += line(x + w * i / 6, by - h + lid, x + w * i / 6, by, 3);
  s += rect(x - w * 0.06, by - h, w * 1.12, lid, 3, c);
  // Bänder
  s += rect(x + w / 2 - w * 0.07, by - h, w * 0.14, h, 0, o.r || 'gold', 4);
  s += rect(x, by - h * 0.52, w, w * 0.12, 0, o.r || 'gold', 4);
  // Schleife
  const bx = x + w / 2, byy = by - h;
  s += ell(bx - w * 0.17, byy - w * 0.08, w * 0.18, w * 0.09, o.r || 'gold', 4, -20);
  s += ell(bx + w * 0.17, byy - w * 0.08, w * 0.18, w * 0.09, o.r || 'gold', 4, 20);
  s += circ(bx, byy - w * 0.03, w * 0.06, o.r || 'gold', 4);
  return s;
}

function balloon(x, y, r, c = 'rose', len = 160) {
  return path(`M${r1(x)} ${r1(y + r * 1.2)}C${r1(x - 20)} ${r1(y + r * 1.2 + len * 0.3)} ${r1(x + 20)} ${r1(y + r * 1.2 + len * 0.6)} ${r1(x)} ${r1(y + r * 1.2 + len)}`, 'n', 3)
    + ell(x, y, r, r * 1.18, c, 5) + poly([[x - 9, y + r * 1.25], [x + 9, y + r * 1.25], [x, y + r * 1.12]], c, 4)
    + path(`M${r1(x - r * 0.5)} ${r1(y - r * 0.35)}Q${r1(x - r * 0.45)} ${r1(y - r * 0.75)} ${r1(x - r * 0.05)} ${r1(y - r * 0.85)}`, 'n', 3);
}

// Moscheelampe (Glaslampe)
function mosqueLamp(cx, top, w, chain = 0) {
  let s = '';
  const h = w * 1.25;
  if (chain) { s += line(cx, top - chain, cx - w * 0.36, top + h * 0.1, 3) + line(cx, top - chain, cx + w * 0.36, top + h * 0.1, 3) + line(cx, top - chain, cx, top, 3); }
  // Hals (Trichter)
  s += path(`M${r1(cx - w * 0.42)} ${r1(top)}L${r1(cx + w * 0.42)} ${r1(top)}L${r1(cx + w * 0.22)} ${r1(top + h * 0.38)}L${r1(cx - w * 0.22)} ${r1(top + h * 0.38)}Z`, 'glass', 4);
  // Henkel
  for (const sgn of [-1, 1]) s += circ(cx + sgn * w * 0.36, top + h * 0.42, w * 0.06, 'n', 3.5);
  // Bauch
  s += path(`M${r1(cx - w * 0.22)} ${r1(top + h * 0.38)}C${r1(cx - w * 0.62)} ${r1(top + h * 0.42)} ${r1(cx - w * 0.6)} ${r1(top + h * 0.78)} ${r1(cx - w * 0.2)} ${r1(top + h * 0.82)}L${r1(cx + w * 0.2)} ${r1(top + h * 0.82)}C${r1(cx + w * 0.6)} ${r1(top + h * 0.78)} ${r1(cx + w * 0.62)} ${r1(top + h * 0.42)} ${r1(cx + w * 0.22)} ${r1(top + h * 0.38)}Z`, 'gold', 4);
  s += path(`M${r1(cx - w * 0.25)} ${r1(top + h * 0.82)}L${r1(cx + w * 0.25)} ${r1(top + h * 0.82)}L${r1(cx + w * 0.18)} ${r1(top + h)}L${r1(cx - w * 0.18)} ${r1(top + h)}Z`, 'teal', 4);
  s += star(cx, top + h * 0.6, w * 0.13, 'w', 3);
  s += circ(cx - w * 0.3, top + h * 0.6, w * 0.05, 'rose', 3) + circ(cx + w * 0.3, top + h * 0.6, w * 0.05, 'rose', 3);
  for (let i = -2; i <= 2; i++) s += circ(cx + i * w * 0.14, top + h * 0.17, w * 0.035, 'rose', 2.5);
  return s;
}

// Mandala-Hilfen
function ringOf(n, cx, cy, fn) { let s = ''; for (let i = 0; i < n; i++) s += g(`rotate(${r1(i * 360 / n)} ${r1(cx)} ${r1(cy)})`, fn(i)); return s; }
const petal = (cx, y1, y2, w, c) => path(`M${r1(cx)} ${r1(y1)}Q${r1(cx + w)} ${r1((y1 + y2) / 2)} ${r1(cx)} ${r1(y2)}Q${r1(cx - w)} ${r1((y1 + y2) / 2)} ${r1(cx)} ${r1(y1)}Z`, c, 4);

// ---------- Die 30 Tage ----------
const TAGE = [
  { titel: 'Der neue Mond', text: 'Wenn die schmale Mondsichel am Himmel erscheint, beginnt der Ramadan.', art() {
    let s = scatter(11, [X0, Y0, W, 420], 14, [[430, 170, 280, 280], [90, 290, 300, 130], [540, 430, 220, 110]]);
    s += crescent(560, 300, 115, { rot: -35, cut: 0.9, shift: 0.32 });
    s += cloud(230, 400, 230) + cloud(640, 520, 170);
    s += hills(700, 60, 3, 4, 'green') + hills(780, 40, 4, 9, 'teal');
    // Fernrohr auf Stativ
    s += line(250, 690, 190, 820, 10) + line(250, 690, 310, 820, 10) + line(250, 690, 255, 830, 10);
    s += g('rotate(-32 250 650)', rect(140, 620, 250, 60, 12, 'rose') + rect(110, 630, 40, 40, 6, 'gold') + rect(385, 610, 34, 80, 8, 'gold') + rect(200, 616, 22, 68, 4, 'teal', 4) + rect(300, 616, 22, 68, 4, 'teal', 4));
    s += circ(250, 685, 16, 'gold');
    return s;
  } },
  { titel: 'Ramadan Kareem', text: '„Ramadan Kareem“ heißt: Einen großzügigen Ramadan! So begrüßen sich viele.', art() {
    let s = scatter(21, SKY, 14, [[100, 150, 140, 280], [576, 150, 140, 280], [340, 150, 136, 150], [X0, 410, W, 340], [X0, 760, W, 120]]);
    s += lantern(170, 190, 100, 220, { chain: 60 }) + lantern(646, 190, 100, 220, { chain: 60 }) + lanternRound(408, 170, 90, { chain: 40 });
    s += hollow(CX, 610, 'رمضان كريم', { font: 'Reem Kufi', weight: 700, size: 120, rtl: true, c: 'gold', s: 3.5 });
    s += hollow(CX, 720, 'Ramadan Kareem', { size: 70, weight: 600, c: 'w', s: 3 });
    s += crescent(110, 470, 38, { rot: -30 }) + crescent(706, 470, 38, { rot: 210 });
    s += skyline(860, 3, 70);
    return s;
  } },
  { titel: 'Die Ramadan-Laterne', text: 'Bunte Laternen, auf Arabisch „Fanous“, leuchten in vielen Ländern im Ramadan.', art() {
    let s = scatter(31, SKY, 20, [[230, Y0, 360, 730], [80, 190, 130, 130], [630, 710, 110, 110]]);
    s += lantern(CX, 200, 320, 650, { chain: 60 });
    s += crescent(140, 250, 50, { rot: -20 }) + crescent(680, 760, 40, { rot: 200 });
    return s;
  } },
  { titel: 'Alles wird geschmückt', text: 'Viele Familien schmücken ihr Zuhause mit Lichterketten, Monden und Sternen.', art() {
    let s = bunting(X0 - 20, 170, X1 + 20, 170, 25, 10) + bunting(X0 - 20, 300, X1 + 20, 300, 18, 8, { cls: ['gold', 'sky', 'rose', 'teal'] });
    s += line(CX, 340, CX, 420, 3) + crescent(CX, 520, 105, { rot: -90, cut: 0.82, shift: 0.38 });
    for (const [x, l] of [[CX - 60, 60], [CX, 40], [CX + 60, 60]]) s += line(x, 575, x, 575 + l, 3) + star(x, 600 + l, 26, 'gold', 4);
    s += lantern(150, 420, 110, 240, { chain: 90 }) + lantern(666, 420, 110, 240, { chain: 90 });
    s += rect(X0 - 10, 780, W + 20, 120, 0, 'brown');
    for (let i = 0; i < 6; i++) s += rect(110 + i * 115, 740, 40, 40, 6, 'cream', 4) + path(`M${130 + i * 115} 740C${142 + i * 115} 728 ${138 + i * 115} 715 ${130 + i * 115} 705C${122 + i * 115} 715 ${118 + i * 115} 728 ${130 + i * 115} 740Z`, 'orange', 3);
    return s;
  } },
  { titel: 'Suhur', text: 'Vor der Morgendämmerung gibt es ein Frühstück: das Suhur.', art() {
    let s = '';
    // Fenster rechts oben
    s += arch(470, 520, 240, 340, 'navy') + arch(490, 510, 200, 310, 'sky', 4);
    s += crescent(590, 320, 45, { rot: -30 }) + star(540, 420, 16, 'gold', 3) + star(650, 410, 12, 'gold', 3) + sparkle(560, 250, 14);
    s += rect(455, 515, 270, 26, 5, 'brown');
    // Wecker
    const cx = 260, cy = 470;
    s += path(`M${cx - 120} ${cy - 120}A70 70 0 0 1 ${cx - 40} ${cy - 175}Z`, 'gold') + path(`M${cx + 120} ${cy - 120}A70 70 0 0 0 ${cx + 40} ${cy - 175}Z`, 'gold');
    s += line(cx - 120, cy + 120, cx - 150, cy + 170, 10) + line(cx + 120, cy + 120, cx + 150, cy + 170, 10);
    s += circ(cx, cy, 165, 'rose') + circ(cx, cy, 128, 'w');
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += line(cx + Math.cos(a) * 112, cy + Math.sin(a) * 112, cx + Math.cos(a) * 122, cy + Math.sin(a) * 122, 4); }
    for (const [n, a] of [['12', -90], ['3', 0], ['6', 90], ['9', 180]]) { const rr = a * Math.PI / 180; s += text(cx + Math.cos(rr) * 88, cy + Math.sin(rr) * 88 + 13, n, { size: 36 }); }
    s += line(cx, cy, cx + 40, cy + 22, 9) + line(cx, cy, cx, cy + 90, 6) + circ(cx, cy, 9, 'k');
    s += rect(cx - 12, cy - 200, 24, 30, 4, 'gold', 4);
    // Tisch mit Schüssel & Brot
    s += table(720, 'teal');
    s += bowl(470, 715, 150, 'sky') + steam(470, 640, 3, 28, 55);
    s += ell(650, 700, 85, 22, 'sand') + path('M580 700Q650 650 720 700', 'sand', 4);
    s += glassCup(160, 715, 60, 90);
    return s;
  } },
  { titel: 'Fasten', text: 'Erwachsene fasten vom Morgengrauen bis zum Sonnenuntergang. Kinder müssen das noch nicht.', art() {
    let s = '';
    const hy = 620;
    for (let i = 0; i < 12; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 12; s += poly([[CX + Math.cos(a - 0.08) * 190, hy + Math.sin(a - 0.08) * 190], [CX + Math.cos(a) * 330, hy + Math.sin(a) * 330], [CX + Math.cos(a + 0.08) * 190, hy + Math.sin(a + 0.08) * 190]], 'gold', 4); }
    s += circ(CX, hy, 165, 'orange');
    s += cloud(170, 330, 190) + cloud(660, 290, 150);
    s += hills(hy, 30, 3, 7, 'sand') + hills(700, 70, 2, 3, 'sand') + hills(790, 50, 3, 12, 'orange');
    s += palm(140, 760, 280, 0.12) + palm(680, 770, 240, -0.15);
    return s;
  } },
  { titel: 'Datteln und Wasser', text: 'Mit Datteln und Wasser wird das Fasten am Abend oft gebrochen.', art() {
    let s = scatter(71, [X0, Y0, W, 260], 10, [[150, 150, 180, 110]]);
    s += crescent(240, 220, 55, { rot: -30 });
    s += table(650, 'rose');
    s += jug(200, 640, 250, 'teal');
    // Schale mit Datteln
    const cx = 450;
    const rnd = rng(7);
    for (const [dx, dy, rot] of [[-90, -150, -20], [-30, -170, 10], [30, -165, -15], [90, -150, 20], [-60, -118, 30], [0, -125, -5], [60, -118, 25], [-110, -105, 0], [115, -105, -10]]) s += date(cx + dx, 640 + dy - 40, 85, rot);
    s += bowl(cx, 640, 320, 'gold');
    s += glassCup(660, 640, 100, 150);
    s += date(330, 700, 70, 15) + date(580, 705, 70, -20);
    return s;
  } },
  { titel: 'Iftar', text: 'Beim Iftar isst die ganze Familie nach Sonnenuntergang zusammen.', art() {
    let s = bunting(X0 - 20, 175, X1 + 20, 175, 22, 9);
    s += lantern(200, 260, 80, 170, { chain: 60 }) + lanternRound(408, 260, 75, { chain: 60 }) + lantern(616, 260, 80, 170, { chain: 60 });
    s += scatter(81, [X0, 230, W, 230], 8, [[140, 230, 120, 240], [350, 230, 120, 180], [556, 230, 120, 240]], { sizes: [10, 14, 18] });
    s += table(700, 'teal');
    s += jug(130, 695, 190, 'gold');
    // Teller mit Fladenbrot
    s += ell(275, 690, 85, 24, 'w') + ell(275, 676, 68, 24, 'sand') + path('M232 676Q275 662 318 676', 'n', 3);
    // Suppe
    s += bowl(440, 700, 190, 'rose') + steam(440, 605, 3, 30, 60);
    // Datteln-Teller
    s += ell(600, 690, 80, 22, 'gold');
    for (const [dx, rot] of [[-40, -10], [0, 15], [40, -20]]) s += date(600 + dx, 672, 55, rot);
    s += glassCup(705, 700, 56, 90);
    return s;
  } },
  { titel: 'Die Moschee', text: 'In der Moschee beten Muslime gemeinsam. Im Ramadan ist sie besonders voll.', art() {
    let s = scatter(91, [X0, Y0, W, 330], 12, [[110, 160, 600, 600], [600, 170, 140, 100]]);
    s += crescent(120, 220, 45, { rot: -30 }) + cloud(660, 230, 140);
    s += groundLine(800, 'green');
    s += mosque(CX, 800, 430);
    s += bush(95, 805, 80) + bush(720, 805, 80);
    s += path(`M${CX - 50} 800L${CX - 110} ${Y1 + 10}L${CX + 110} ${Y1 + 10}L${CX + 50} 800Z`, 'sand', 4);
    return s;
  } },
  { titel: 'Tarawih', text: 'Abends gibt es im Ramadan ein besonderes Gebet in der Moschee: das Tarawih.', art() {
    let s = '';
    s += rect(X0 - 10, Y0 - 10, W + 20, H + 20, 0, 'cream');
    // Bögen auf Säulen
    const cols = [X0 + 20, 290, 526, X1 - 20];
    s += rect(X0 - 10, Y0 - 10, W + 20, 70, 0, 'teal');
    for (let i = 0; i < 3; i++) {
      const xa = cols[i], xb = cols[i + 1];
      s += arch(xa + 14, 720, xb - xa - 28, 560, 'navy');
      s += arch(xa + 30, 720, xb - xa - 60, 530, 'n', 3);
    }
    for (const x of cols) s += rect(x - 16, 270, 32, 470, 0, 'gold') + rect(x - 26, 255, 52, 22, 3, 'gold', 4) + rect(x - 26, 728, 52, 22, 3, 'gold', 4);
    s += mosqueLamp(180, 360, 90, 140) + mosqueLamp(408, 330, 120, 120) + mosqueLamp(636, 360, 90, 140);
    // Teppich-Boden
    s += rect(X0 - 10, 750, W + 20, 140, 0, 'rose');
    for (let i = 0; i < 6; i++) s += arch(X0 + 15 + i * 115, 875, 85, 100, 'gold', 4);
    return s;
  } },
  { titel: 'Der Koran', text: 'Im Ramadan lesen viele Menschen besonders viel im Koran.', art() {
    let s = scatter(111, SKY, 12, [[110, 240, 600, 620], [90, 150, 110, 170], [620, 150, 110, 170]]);
    s += lantern(140, 160, 70, 150, { chain: 10 }) + lantern(676, 160, 70, 150, { chain: 10 });
    // Lesepult (Rahle) als X
    s += poly([[230, 520], [280, 520], [610, 850], [560, 850]], 'brown') + poly([[586, 520], [536, 520], [206, 850], [256, 850]], 'brown');
    s += arch(392, 700, 32, 60, 'gold', 3);
    // Buch
    s += path('M408 330Q300 285 150 315L150 560Q300 530 408 575Q516 530 666 560L666 315Q516 285 408 330Z', 'green');
    s += path('M408 345Q305 305 170 330L170 540Q300 515 408 555Z', 'w') + path('M408 345Q511 305 646 330L646 540Q516 515 408 555Z', 'w');
    s += path('M395 360Q305 328 190 348L190 522Q300 500 395 535Z', 'n', 3) + path('M421 360Q511 328 626 348L626 522Q516 500 421 535Z', 'n', 3);
    s += rubElHizb(292, 440, 45, 'gold', 'rose', 4) + rubElHizb(524, 440, 45, 'gold', 'rose', 4);
    s += line(408, 330, 408, 575, 5);
    s += rect(X0 - 10, 850, W + 20, 60, 0, 'rose');
    return s;
  } },
  { titel: 'Der Gebetsteppich', text: 'Zum Beten legt man einen sauberen Gebetsteppich aus.', art() {
    let s = '';
    const x = 190, y = 200, w = 436, h = 640;
    for (let i = 0; i <= 18; i++) { s += line(x + 10 + i * (w - 20) / 18, y, x + 10 + i * (w - 20) / 18, y - 28, 4); s += line(x + 10 + i * (w - 20) / 18, y + h, x + 10 + i * (w - 20) / 18, y + h + 28, 4); }
    s += rect(x, y, w, h, 6, 'rose');
    s += rect(x + 22, y + 22, w - 44, h - 44, 0, 'gold');
    for (let i = 0; i < 9; i++) { const yy = y + 50 + i * 68; s += poly([[x + 33, yy - 18], [x + 44, yy], [x + 33, yy + 18], [x + 22, yy]], 'teal', 3) + poly([[x + w - 33, yy - 18], [x + w - 22, yy], [x + w - 33, yy + 18], [x + w - 44, yy]], 'teal', 3); }
    s += rect(x + 60, y + 50, w - 120, h - 100, 0, 'navy');
    s += arch(x + 80, y + h - 70, w - 160, h - 160, 'sky');
    s += line(x + w / 2, y + 110, x + w / 2, y + 170, 3) + mosqueLamp(x + w / 2, y + 170, 80);
    s += rubElHizb(x + w / 2, y + 420, 70, 'gold', 'rose', 4) + star(x + w / 2, y + 420, 22, 'w', 3);
    for (const [fx, fy] of [[0.27, 0.86], [0.73, 0.86]]) s += star(x + w * fx, y + h * fy, 18, 'gold', 3);
    s += path(`M${x + 60} ${y + 50}L${x + 140} ${y + 50}Q${x + 80} ${y + 80} ${x + 60} ${y + 150}Z`, 'teal', 3) + path(`M${x + w - 60} ${y + 50}L${x + w - 140} ${y + 50}Q${x + w - 80} ${y + 80} ${x + w - 60} ${y + 150}Z`, 'teal', 3);
    s += scatter(121, SKY, 10, [[x - 30, y - 40, w + 60, h + 80]], { sizes: [12, 16, 20] });
    return s;
  } },
  { titel: 'Die Gebetskette', text: 'Mit der Gebetskette, der Tasbih, kann man beim Gedenken an Allah zählen.', art() {
    let s = scatter(131, SKY, 16, [[150, 180, 520, 720]]);
    const cx = CX, cy = 440, rx = 210, ry = 230;
    const n = 33;
    let beads = '';
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + 0.25 + (i / (n - 1)) * (2 * Math.PI - 0.5);
      beads += circ(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry * 1 - (Math.sin(a) < 0 ? 0 : 0), 21, i % 11 === 10 ? 'teal' : 'rose', 4);
    }
    s += ell(cx, cy, rx, ry, 'n', 3) + beads;
    // Anhänger unten (Kette endet oben → dreh um: Quaste unten)
    s += g(`rotate(180 ${cx} ${cy})`, '');
    s += line(cx, cy + ry, cx, cy + ry + 60, 4) + circ(cx, cy + ry + 30, 18, 'teal', 4);
    s += path(`M${cx - 22} ${cy + ry + 60}L${cx + 22} ${cy + ry + 60}L${cx + 14} ${cy + ry + 90}L${cx - 14} ${cy + ry + 90}Z`, 'gold', 4);
    let tassel = `M${cx - 14} ${cy + ry + 90}L${cx - 40} ${cy + ry + 200}Q${cx} ${cy + ry + 215} ${cx + 40} ${cy + ry + 200}L${cx + 14} ${cy + ry + 90}Z`;
    s += path(tassel, 'gold', 4);
    for (let i = -2; i <= 2; i++) s += line(cx + i * 6, cy + ry + 100, cx + i * 14, cy + ry + 200, 2.5);
    s += crescent(cx, cy, 90, { rot: -30, c: 'gold' }) + star(cx + 45, cy - 20, 30, 'gold', 4);
    return s;
  } },
  { titel: 'Essen teilen', text: 'Wir bringen den Nachbarn etwas Leckeres vorbei. Teilen macht froh!', art() {
    let s = '';
    for (const [x, y, w] of [[150, 260, 60], [660, 230, 70], [600, 360, 40], [210, 390, 40]]) s += heart(x, y, w, 'rose', 4);
    // Henkel
    s += path('M210 520C210 250 606 250 606 520L570 520C570 300 246 300 246 520Z', 'brown');
    // Inhalt
    s += ell(330, 500, 120, 60, 'sand', 5, -10) + path('M260 480Q275 465 290 480M310 470Q325 455 340 470M360 465Q375 450 390 465', 'n', 3);
    s += circ(470, 480, 55, 'rose') + path('M470 425Q480 405 500 400', 'n', 4) + path('M478 410Q505 390 520 410Q500 420 478 410Z', 'green', 3);
    for (const [dx, dy] of [[0, 0], [-22, 18], [22, 18], [0, 36], [-22, 54], [22, 54], [0, 72]]) s += circ(580 + dx, 455 + dy, 17, 'purple', 3.5);
    s += date(250, 530, 70, -20) + date(400, 535, 70, 15);
    // Korb
    s += path('M170 520L646 520L600 820L216 820Z', 'gold');
    for (let i = 1; i < 6; i++) { const yy = 520 + i * 50; const dx = (yy - 520) * 46 / 300; s += line(170 + dx, yy, 646 - dx, yy, 3); }
    for (let i = 1; i < 9; i++) s += line(170 + i * 476 / 9, 520, 216 + i * 384 / 9, 820, 3);
    s += rect(155, 505, 506, 34, 12, 'brown');
    // Tuch
    s += path('M170 520L260 520L215 600Z', 'sky', 4) + path('M646 520L556 520L601 600Z', 'sky', 4);
    s += scatter(141, SKY, 8, [[140, 200, 540, 640]], { sizes: [12, 16] });
    return s;
  } },
  { titel: 'Spenden', text: 'Im Ramadan spenden viele Menschen für andere, die Hilfe brauchen.', art() {
    let s = '';
    // Münzen fallen
    for (const [x, y, r] of [[340, 230, 38], [470, 190, 32], [410, 310, 34], [560, 290, 28], [270, 330, 26]]) s += circ(x, y, r, 'gold') + circ(x, y, r * 0.65, 'n', 3) + star(x, y, r * 0.35, 'n', 2.5);
    // Kiste
    s += poly([[180, 470], [500, 470], [620, 400], [300, 400]], 'brown');
    s += poly([[500, 470], [620, 400], [620, 720], [500, 800]], 'brown');
    s += rect(180, 470, 320, 330, 0, 'teal');
    s += poly([[330, 425], [470, 425], [440, 445], [300, 445]], 'k', 3);
    s += heart(340, 640, 150, 'rose');
    s += crescent(560, 590, 35, { rot: -30, c: 'gold' });
    // Münzen auf Boden
    s += ell(640, 830, 40, 14, 'gold') + ell(690, 845, 36, 12, 'gold') + ell(130, 835, 40, 14, 'gold');
    s += scatter(151, SKY, 10, [[160, 170, 500, 680]], { sizes: [12, 16, 20] });
    return s;
  } },
  { titel: 'Tee am Abend', text: 'Nach dem Essen sitzt man gern zusammen und trinkt Tee.', art() {
    let s = lantern(CX, 160, 70, 140, { chain: 10 });
    s += ell(CX, 790, 330, 70, 'gold') + ell(CX, 778, 300, 55, 'n', 3);
    const cx = 300;
    // Ausguss (hinten)
    s += path(`M${cx - 80} 640C${cx - 170} 600 ${cx - 175} 470 ${cx - 215} 400L${cx - 178} 392C${cx - 150} 460 ${cx - 140} 560 ${cx - 70} 590Z`, 'gold');
    // Henkel
    s += path(`M${cx + 60} 450C${cx + 190} 440 ${cx + 200} 640 ${cx + 100} 690L${cx + 92} 665C${cx + 160} 620 ${cx + 160} 480 ${cx + 58} 482Z`, 'gold');
    s += poly([[cx - 85, 790], [cx + 85, 790], [cx + 65, 755], [cx - 65, 755]], 'gold');
    s += path(`M${cx - 65} 755C${cx - 160} 720 ${cx - 140} 575 ${cx - 50} 560L${cx + 50} 560C${cx + 140} 575 ${cx + 160} 720 ${cx + 65} 755Z`, 'teal');
    s += path(`M${cx - 50} 560C${cx - 32} 520 ${cx - 32} 480 ${cx - 44} 440L${cx + 44} 440C${cx + 32} 480 ${cx + 32} 520 ${cx + 50} 560Z`, 'gold');
    s += poly([[cx - 44, 440], [cx - 72, 418], [cx + 72, 418], [cx + 44, 440]], 'teal');
    s += onion(cx, 418, 110, 95, 'gold') + finial(cx, 323, 12);
    s += path(`M${cx - 100} 660Q${cx} 690 ${cx + 100} 660`, 'n', 4) + star(cx, 640, 26, 'rose', 4);
    // Teegläser
    for (const x of [510, 640]) {
      s += ell(x, 770, 60, 16, 'rose');
      s += path(`M${x - 34} 610C${x - 20} 650 ${x - 45} 700 ${x - 28} 762L${x + 28} 762C${x + 45} 700 ${x + 20} 650 ${x + 34} 610Z`, 'glass');
      s += path(`M${x - 31} 645Q${x} 655 ${x + 31} 645`, 'n', 3) + steam(x, 590, 2, 22, 50);
    }
    s += scatter(161, SKY, 10, [[60, 150, 700, 720]], { sizes: [12, 16, 20] }) + scatter(162, [X0, Y0, W, 260], 6, [[60, 300, 700, 600], [360, 150, 100, 160]], { sizes: [12, 16, 20] });
    return s;
  } },
  { titel: 'Kekse backen', text: 'Für das Fest backen viele Familien leckere Kekse, zum Beispiel Ma’amoul.', art() {
    let s = '';
    const cx = CX, cy = 470;
    s += ringOf(28, cx, cy, () => circ(cx, cy - 270, 22, 'w'));
    s += circ(cx, cy, 270, 'w') + circ(cx, cy, 240, 'sky', 4);
    const ma = (x, y, r) => circ(x, y, r, 'sand') + circ(x, y, r * 0.45, 'n', 3) + ringOf(10, x, y, () => line(x, y - r * 0.5, x, y - r * 0.88, 3));
    s += ma(cx, cy, 70) + ma(cx - 130, cy - 90, 55) + ma(cx + 130, cy + 95, 55);
    s += star(cx + 135, cy - 85, 55, 'gold', 5, 5, 0.5) + star(cx - 135, cy + 95, 55, 'gold', 5, 5, 0.5);
    s += crescent(cx - 10, cy - 170, 45, { rot: -90, c: 'sand', s: 5 }) + crescent(cx + 10, cy + 175, 45, { rot: 90, c: 'sand', s: 5 });
    s += crescent(cx - 180, cy + 10, 40, { rot: 180, c: 'sand', s: 5 }) + crescent(cx + 185, cy - 5, 40, { rot: 0, c: 'sand', s: 5 });
    // Nudelholz + Ausstecher
    s += rect(150, 800, 380, 42, 20, 'brown') + rect(100, 810, 60, 22, 10, 'brown') + rect(520, 810, 60, 22, 10, 'brown');
    s += star(660, 815, 45, 'n', 6) + crescent(110, 230, 40, { rot: -30, c: 'n', s: 6 }) + heart(700, 230, 70, 'n', 6);
    return s;
  } },
  { titel: 'Sternenmuster', text: 'Solche Sternenmuster schmücken viele Moscheen. Male sie bunt aus!', art() {
    let s = '';
    const cx = CX, cy = 510;
    s += ringOf(24, cx, cy, () => circ(cx, cy - 330, 26, 'gold'));
    s += circ(cx, cy, 330, 'teal');
    s += ringOf(16, cx, cy, () => petal(cx, cy - 325, cy - 210, 34, 'sky'));
    s += circ(cx, cy, 215, 'w');
    s += poly(Z.starPts(cx, cy, 210, 160, 8, -90), 'gold');
    s += ringOf(8, cx, cy, () => circ(cx, cy - 185, 12, 'rose', 3));
    s += rubElHizb(cx, cy, 130, 'rose', 'w');
    s += ringOf(8, cx, cy, () => petal(cx, cy - 52, cy - 12, 12, 'teal'));
    s += poly(Z.starPts(cx, cy, 50, 24, 8, -90), 'gold', 4);
    s += circ(cx, cy, 14, 'rose', 3);
    for (const [x, y] of [[100, 190], [716, 190], [100, 840], [716, 840]]) s += rubElHizb(x, y, 34, 'gold', 'rose', 4);
    return s;
  } },
  { titel: 'Die Moscheetür', text: 'Herzlich willkommen! Große, verzierte Türen führen in die Moschee.', art() {
    let s = rect(X0 - 10, Y0 - 10, W + 20, H + 20, 0, 'cream');
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) s += path(`M${X0 + c * 86 + 43} ${Y0 + r * 86 + 10}L${X0 + c * 86 + 53} ${Y0 + r * 86 + 43}L${X0 + c * 86 + 43} ${Y0 + r * 86 + 76}L${X0 + c * 86 + 33} ${Y0 + r * 86 + 43}Z`, 'sand', 2.5);
    s += arch(170, 830, 476, 650, 'gold');
    s += arch(200, 830, 416, 600, 'teal');
    s += arch(225, 830, 366, 560, 'brown');
    s += line(408, 830, 408, 300, 5);
    for (const sx of [245, 425]) {
      for (const yy of [440, 600]) { s += rect(sx, yy, 146, 140, 6, 'rose', 4) + rubElHizb(sx + 73, yy + 70, 42, 'gold', 'w', 3.5); }
      for (let i = 0; i < 4; i++) s += circ(sx + 20 + i * 35, 760, 6, 'gold', 3);
    }
    s += circ(380, 560, 22, 'n', 5) + circ(436, 560, 22, 'n', 5) + circ(380, 540, 7, 'gold', 3) + circ(436, 540, 7, 'gold', 3);
    s += rect(150, 830, 516, 30, 4, 'sand') + rect(130, 858, 556, 30, 4, 'sand');
    s += lantern(110, 300, 70, 150, { chain: 10 }) + lantern(706, 300, 70, 150, { chain: 10 });
    s += rect(80, 720, 60, 110, 6, 'rose') + bush(110, 725, 90, 'green');
    s += rect(676, 720, 60, 110, 6, 'rose') + bush(706, 725, 90, 'green');
    return s;
  } },
  { titel: 'Am Fenster', text: 'Abends schauen wir aus dem Fenster. Wie viele Sterne siehst du?', art() {
    let s = '';
    s += arch(150, 720, 516, 560, 'gold');
    s += arch(180, 710, 456, 515, 'navy');
    s += crescent(500, 330, 55, { rot: -30 }) + scatter(201, [190, 260, 430, 300], 12, [[430, 260, 130, 130]], { sizes: [10, 14, 18], gap: 12 });
    s += `<clipPath id="fw"><path d="${archD(180, 710, 456, 515)}"/></clipPath><g clip-path="url(#fw)">${skyline(712, 9, 100)}</g>`;
    s += path(archD(180, 710, 456, 515), 'n', 6);
    s += line(408, 260, 408, 710, 6) + line(180, 520, 636, 520, 6);
    // Vorhänge
    s += path('M100 180L230 180Q200 420 150 600Q190 700 120 730L100 730Z', 'rose') + path('M716 180L586 180Q616 420 666 600Q626 700 696 730L716 730Z', 'rose');
    s += rect(80, 168, 656, 22, 10, 'brown');
    // Fensterbank
    s += rect(110, 720, 596, 40, 6, 'brown');
    s += lantern(280, 560, 80, 165);
    s += rect(520, 650, 70, 70, 8, 'teal') + bush(555, 650, 110, 'green');
    s += rect(X0 - 10, 760, W + 20, 140, 0, 'sand');
    return s;
  } },
  { titel: 'Die Oase', text: 'Datteln wachsen an Palmen. Sie sind süß und geben viel Kraft.', art() {
    let s = scatter(211, [X0, Y0, W, 330], 14, [[520, 160, 180, 160]]);
    s += crescent(600, 240, 60, { rot: -30 });
    s += hills(560, 60, 2, 2, 'sand') + hills(640, 50, 3, 14, 'orange');
    s += ell(430, 760, 220, 55, 'sky') + path('M330 750Q370 740 410 750M450 770Q490 760 530 770', 'n', 3);
    s += palm(250, 760, 330, 0.18) + palm(560, 750, 380, -0.12) + palm(660, 780, 230, -0.2);
    s += bush(150, 800, 90) + bush(700, 840, 70);
    s += hills(830, 30, 3, 8, 'sand');
    return s;
  } },
  { titel: 'Die letzten zehn Nächte', text: 'Die letzten zehn Nächte des Ramadan sind besonders wertvoll. Male jeden Abend einen Stern aus.', art() {
    let s = '';
    s += cloud(190, 330, 200) + cloud(640, 320, 170);
    s += crescent(CX, 290, 75, { rot: -30 });
    s += skyline(880, 22, 80);
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * (0.98 + i * 1.04 / 9), x = CX + Math.cos(a) * 290, y = 640 + Math.sin(a) * 250;
      s += star(x, y, 46, 'gold', 5, 5, 0.5) + text(x, y + 10, String(21 + i), { size: 26 });
    }
    return s;
  } },
  { titel: 'Das Minarett', text: 'Vom Minarett aus wird zum Gebet gerufen.', art() {
    let s = scatter(231, SKY, 12, [[300, Y0, 220, 730], [X0, 620, W, 280], [560, 200, 170, 90], [90, 420, 150, 80], [90, 170, 130, 130]]);
    s += crescent(150, 230, 50, { rot: -30 }) + cloud(640, 260, 150) + cloud(160, 480, 130);
    const cx = CX, w = 100;
    let m = onion(cx, 300, w * 1.2, 120, 'teal') + finial(cx, 180, 16);
    m += poly([[cx - w * 0.62, 300], [cx + w * 0.62, 300], [cx + w * 0.5, 330], [cx - w * 0.5, 330]], 'gold');
    m += rect(cx - w * 0.42, 330, w * 0.84, 170, 0, 'cream');
    m += arch(cx - 18, 450, 36, 90, 'glass', 4);
    m += poly([[cx - w * 0.8, 500], [cx + w * 0.8, 500], [cx + w * 0.6, 540], [cx - w * 0.6, 540]], 'gold');
    for (let i = 0; i < 6; i++) m += line(cx - w * 0.7 + i * w * 0.28, 500, cx - w * 0.7 + i * w * 0.28, 470, 4);
    m += line(cx - w * 0.75, 470, cx + w * 0.75, 470, 5);
    m += rect(cx - w / 2, 540, w, 340, 0, 'sand');
    for (let i = 0; i < 6; i++) m += path(`M${cx - w / 2} ${580 + i * 50}L${cx + w / 2} ${560 + i * 50}`, 'n', 3);
    m += arch(cx - 20, 700, 40, 90, 'glass', 4);
    s += g('translate(0 45)', m);
    s += skyline(880, 31, 130);
    s += rect(cx - w * 0.6, 760, w * 1.2, 140, 0, 'sand');
    s += arch(cx - 28, 880, 56, 100, 'rose', 4);
    return s;
  } },
  { titel: 'Mondmuster', text: 'Ein Muster mit Mond und Sternen. Welche Farben magst du am liebsten?', art() {
    let s = '';
    const cx = CX, cy = 515;
    s += ringOf(12, cx, cy, () => petal(cx, cy - 335, cy - 180, 70, 'rose'));
    s += circ(cx, cy, 245, 'sky');
    s += ringOf(12, cx, cy, i => crescent(cx, cy - 205, 26, { rot: -90, c: 'gold', s: 4 }));
    s += circ(cx, cy, 170, 'w');
    s += ringOf(24, cx, cy, () => petal(cx, cy - 168, cy - 118, 16, 'teal'));
    s += circ(cx, cy, 120, 'gold');
    s += ringOf(8, cx, cy, () => star(cx, cy - 92, 16, 'w', 3));
    s += circ(cx, cy, 68, 'rose', 4);
    s += crescent(cx - 8, cy, 48, { rot: -30, c: 'gold', s: 4 }) + star(cx + 22, cy - 14, 15, 'gold', 3);
    s += ringOf(12, cx, cy, () => circ(cx, cy - 345, 10, 'gold', 3));
    for (const [x, y] of [[100, 190], [716, 190], [100, 840], [716, 840]]) s += crescent(x, y, 34, { rot: -30, c: 'gold', s: 4 });
    return s;
  } },
  { titel: 'Kleine Laternen', text: 'Laternen gibt es in vielen Formen. Welche gefällt dir am besten?', art() {
    let s = path(`M${X0 - 10} 170Q${CX} 240 ${X1 + 10} 170`, 'n', 5);
    s += lanternTall(170, 330, 130, 360, { chain: 140 });
    s += lantern(CX, 380, 170, 380, { chain: 180 });
    s += lanternRound(640, 300, 170, { chain: 100 });
    s += scatter(251, SKY, 14, [[90, 170, 170, 560], [310, 190, 200, 580], [540, 190, 200, 380], [570, 620, 140, 140], [100, 700, 120, 120]]);
    s += crescent(640, 690, 50, { rot: -30 }) + crescent(160, 760, 40, { rot: 210 });
    return s;
  } },
  { titel: 'Ein geschmücktes Haus', text: 'Unser Haus leuchtet! Gäste sind im Ramadan herzlich willkommen.', art() {
    let s = scatter(261, [X0, Y0, W, 200], 12, [[560, 160, 150, 120]]);
    s += crescent(630, 220, 48, { rot: -30 });
    s += groundLine(800, 'green');
    s += rect(150, 360, 516, 440, 0, 'cream');
    s += onion(408, 360, 220, 150, 'teal') + finial(408, 210, 14);
    s += rect(130, 340, 556, 30, 4, 'sand');
    s += bunting(150, 380, 666, 380, 12, 9, { fw: 44 });
    for (const x of [200, 300, 510, 610]) s += arch(x - 30, 560, 60, 100, 'glass', 4) + rect(x - 40, 560, 80, 14, 3, 'sand', 3);
    s += arch(343, 800, 130, 210, 'rose') + circ(450, 700, 7, 'gold', 3) + crescent(408, 640, 22, { rot: -30, c: 'gold', s: 3 });
    s += lantern(300, 610, 60, 130, { chain: 20 }) + lantern(516, 610, 60, 130, { chain: 20 });
    s += path(`M343 800L300 ${Y1 + 10}L516 ${Y1 + 10}L473 800Z`, 'sand', 4);
    s += bush(110, 805, 90) + bush(706, 805, 90);
    return s;
  } },
  { titel: 'Die Nacht der Bestimmung', text: 'In einer der letzten zehn Nächte liegt Laylat al-Qadr, die Nacht der Bestimmung.', art() {
    let s = '';
    const cx = CX, cy = 380;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; s += poly([[cx + Math.cos(a - 0.1) * 150, cy + Math.sin(a - 0.1) * 150], [cx + Math.cos(a) * (i % 2 ? 280 : 340), cy + Math.sin(a) * (i % 2 ? 280 : 340)], [cx + Math.cos(a + 0.1) * 150, cy + Math.sin(a + 0.1) * 150]], i % 2 ? 'sky' : 'gold', 4); }
    s += circ(cx, cy, 140, 'gold') + crescent(cx, cy, 90, { rot: -30, c: 'w' }) + star(cx + 40, cy - 30, 26, 'gold', 4);
    s += cloud(150, 640, 200) + cloud(660, 620, 180);
    s += mosque(CX, 880, 300, { minH: 300 });
    s += scatter(271, SKY, 10, [[X0 + 20, Y0, W - 40, 560], [X0, 560, W, 330]]);
    return s;
  } },
  { titel: 'Zakat al-Fitr', text: 'Vor dem Fest wird gespendet, damit alle Menschen mitfeiern können.', art() {
    let s = scatter(281, [X0, Y0, W, 330], 12, [[290, 160, 236, 230]]);
    s += heart(CX, 300, 220, 'rose') + star(CX, 290, 34, 'w', 4);
    s += groundLine(820, 'sand');
    const sack = (x, by, w, h, c, label) => path(`M${x - w / 2} ${by}C${x - w * 0.62} ${by - h * 0.5} ${x - w * 0.4} ${by - h * 0.8} ${x - w * 0.2} ${by - h}L${x + w * 0.2} ${by - h}C${x + w * 0.4} ${by - h * 0.8} ${x + w * 0.62} ${by - h * 0.5} ${x + w / 2} ${by}Z`, c) + path(`M${x - w * 0.2} ${by - h}L${x - w * 0.28} ${by - h - 40}Q${x} ${by - h - 20} ${x + w * 0.28} ${by - h - 40}L${x + w * 0.2} ${by - h}Z`, c, 4) + rect(x - w * 0.24, by - h - 6, w * 0.48, 16, 6, 'rose', 4) + rect(x - w * 0.3, by - h * 0.55, w * 0.6, 70, 8, 'w', 4) + text(x, by - h * 0.55 + 47, label, { size: 34 });
    s += sack(220, 820, 220, 300, 'sand', 'Reis') + sack(420, 820, 200, 260, 'cream', 'Mehl');
    // Kiste mit Datteln
    s += rect(520, 690, 200, 130, 6, 'brown') + line(520, 735, 720, 735, 3) + line(520, 778, 720, 778, 3);
    for (const [dx, rot] of [[30, -15], [75, 10], [120, 20], [165, -10]]) s += date(520 + dx, 670, 60, rot);
    s += rect(580, 560, 60, 90, 10, 'gold') + rect(592, 535, 36, 30, 6, 'teal', 4);
    return s;
  } },
  { titel: 'Geschenke', text: 'Bald ist Eid! Die Geschenke für das Fest sind schon verpackt.', art() {
    let s = scatter(291, SKY, 16, [[100, 330, 620, 560]]);
    s += crescent(130, 230, 45, { rot: -30 }) + bunting(260, 170, X1 + 20, 190, 15, 6);
    s += groundLine(860, 'sand');
    s += giftBox(140, 860, 300, 250, { c: 'rose', pattern: 'stars' });
    s += giftBox(470, 860, 220, 200, { c: 'teal', pattern: 'dots', r: 'rose' });
    s += giftBox(190, 600, 200, 160, { c: 'sky', pattern: 'moons', r: 'rose' });
    s += giftBox(520, 650, 130, 110, { c: 'gold', pattern: 'stripes', r: 'teal' });
    return s;
  } },
  { titel: 'Geschafft!', text: 'Der Ramadan ist zu Ende. Du hast jeden Tag ein Bild ausgemalt. Toll gemacht!', art() {
    let s = scatter(301, SKY, 20, [[170, 180, 476, 640], [100, 670, 616, 150]]);
    const cx = CX, cy = 420;
    s += poly([[cx - 110, cy + 120], [cx - 40, cy + 150], [cx - 120, cy + 380], [cx - 160, cy + 330], [cx - 215, cy + 350]], 'rose');
    s += poly([[cx + 110, cy + 120], [cx + 40, cy + 150], [cx + 120, cy + 380], [cx + 160, cy + 330], [cx + 215, cy + 350]], 'rose');
    s += ringOf(20, cx, cy, () => circ(cx, cy - 195, 30, 'gold'));
    s += circ(cx, cy, 195, 'gold');
    s += circ(cx, cy, 160, 'teal') + circ(cx, cy, 130, 'w');
    s += crescent(cx - 10, cy, 90, { rot: -30 }) + star(cx + 45, cy - 25, 35, 'gold', 5);
    // Banner
    s += poly([[120, 700], [200, 700], [200, 800], [120, 800], [150, 750]], 'sky') + poly([[696, 700], [616, 700], [616, 800], [696, 800], [666, 750]], 'sky');
    s += rect(180, 680, 456, 110, 10, 'sky');
    s += hollow(CX, 762, 'Geschafft!', { size: 76, weight: 600, c: 'w', s: 3 });
    return s;
  } },
];

// ---------- Bonusseiten ----------
const BONUS = [
  { titel: 'Eid Mubarak!', text: 'Eid Mubarak heißt: Ein gesegnetes Fest! Wir feiern das Ende des Ramadan.', bonus: true, art() {
    let s = bunting(X0 - 20, 175, X1 + 20, 175, 25, 10);
    s += balloon(140, 330, 60, 'rose') + balloon(240, 290, 52, 'sky', 180) + balloon(590, 290, 52, 'gold', 180) + balloon(690, 330, 60, 'teal');
    s += hollow(CX, 610, 'عيد مبارك', { font: 'Reem Kufi', weight: 700, size: 140, rtl: true, c: 'gold', s: 3.5 });
    s += hollow(CX, 720, 'Eid Mubarak', { size: 76, weight: 600, c: 'w', s: 3 });
    s += giftBox(110, 880, 150, 120, { c: 'rose', pattern: 'stars' }) + giftBox(560, 880, 150, 120, { c: 'teal', pattern: 'dots', r: 'rose' });
    s += scatter(401, SKY, 14, [[X0, Y0, W, 470], [X0, 480, W, 260], [80, 740, 660, 150]]);
    s += crescent(CX, 330, 50, { rot: -90 }) + star(CX - 70, 290, 20, 'gold', 3) + star(CX + 70, 290, 20, 'gold', 3);
    return s;
  } },
  { titel: 'Labyrinth', text: 'Hilf der Laterne: Finde den Weg zur Moschee!', bonus: true, art() {
    const cols = 11, rows = 10, cell = 52, mx = CX - cols * cell / 2, my = 255;
    const rnd = rng(77), vis = Array.from({ length: rows }, () => Array(cols).fill(false));
    const walls = { h: Array.from({ length: rows + 1 }, () => Array(cols).fill(true)), v: Array.from({ length: rows }, () => Array(cols + 1).fill(true)) };
    const stack = [[0, 0]]; vis[0][0] = true;
    while (stack.length) {
      const [r, c] = stack[stack.length - 1];
      const nb = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < rows && b < cols && !vis[a][b]);
      if (!nb.length) { stack.pop(); continue; }
      const [a, b] = nb[Math.floor(rnd() * nb.length)];
      if (a !== r) walls.h[Math.max(a, r)][c] = false; else walls.v[r][Math.max(b, c)] = false;
      vis[a][b] = true; stack.push([a, b]);
    }
    walls.h[0][0] = false; walls.h[rows][cols - 1] = false;
    let s = rect(mx - 10, my - 10, cols * cell + 20, rows * cell + 20, 16, 'sky', 4);
    s += rect(mx, my, cols * cell, rows * cell, 0, 'w', 3);
    let d = '';
    for (let r = 0; r <= rows; r++) for (let c = 0; c < cols; c++) if (walls.h[r][c]) d += `M${mx + c * cell} ${my + r * cell}L${mx + (c + 1) * cell} ${my + r * cell}`;
    for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) if (walls.v[r][c]) d += `M${mx + c * cell} ${my + r * cell}L${mx + c * cell} ${my + (r + 1) * cell}`;
    s += path(d, 'n', 6);
    s += lantern(mx + cell / 2, Y0 + 20, 46, 90) + text(mx + cell + 20, Y0 + 75, 'Start', { size: 30, anchor: 'start' });
    s += mosque(mx + (cols - 0.5) * cell, Y1 - 12, 64, { minH: 70 });
    s += text(mx + (cols - 0.5) * cell - 80, Y1 - 30, 'Ziel', { size: 30, anchor: 'end' });
    s += line(mx + cell / 2, Y0 + 112, mx + cell / 2, my - 14, 4) + line(mx + (cols - 0.5) * cell, my + rows * cell + 14, mx + (cols - 0.5) * cell, Y1 - 70, 4);
    return s;
  } },
  { titel: 'Mein Bild', text: 'Male hier deinen schönsten Ramadan-Moment!', bonus: true, art() {
    let s = '';
    s += rect(X0 + 30, Y0 + 70, W - 60, H - 100, 18, 'n', 4);
    s += bunting(X0 + 30, Y0 + 30, X1 - 30, Y0 + 30, 8, 9, { fh: 50 });
    s += lantern(X0 + 70, Y0 + 85, 50, 110, { chain: 15 }) + lantern(X1 - 70, Y0 + 85, 50, 110, { chain: 15 });
    for (const [x, y] of [[X0 + 70, Y1 - 60], [X1 - 70, Y1 - 60]]) s += star(x, y, 28, 'gold', 4);
    s += crescent(CX, Y1 - 60, 28, { rot: -30 });
    return s;
  } },
];

module.exports = { TAGE, BONUS, X0, Y0, W, H, X1, Y1, CX };
