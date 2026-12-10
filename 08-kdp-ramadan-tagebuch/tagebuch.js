// Innenteil "Mein Ramadan-Tagebuch" für Kinder von 6 bis 10 Jahren (KDP, 8,5 × 11 Zoll, Schwarzweiß, ohne Anschnitt).
// Nutzt die Zeichen-Bausteine und Schriften des Ramadan-Malbuchs (07-kdp-ramadan-malbuch).
'use strict';
const path = require('path');
const MB = path.join(__dirname, '../07-kdp-ramadan-malbuch');
const Z = require(path.join(MB, 'zeichnen.js'));
const S = require(path.join(MB, 'seiten.js'));
const { fontCss, wrap, esc, malseite } = require(path.join(MB, 'buch.js'));
const I = require('./inhalt.js');
const { circ, rect, text, star, crescent, lantern, lanternRound, sparkle, g, path: pth, line, cloud, mosque, bunting, r1, rng } = Z;

const L = 64, R = 752, CX = 408;
const svgPage = inner => `<section class="page"><svg viewBox="0 0 816 1056" width="816" height="1056"><g stroke="#000" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg></section>`;

// ---------- kleine Bausteine ----------
const t = (x, y, s, o = {}) => text(x, y, esc(s), { size: 22, weight: 500, anchor: 'start', ...o });
const lines = (x, y, arr, o = {}) => arr.map((l, i) => t(x, y + i * (o.lh || 32), l, o)).join('');
const schreibLinie = (x1, x2, y) => `<path d="M${x1} ${y}L${x2} ${y}" class="n" stroke="#9a9a9a" stroke-width="2"/>`;
const schreibLinien = (x1, x2, y, n, gap = 46) => Array.from({ length: n }, (_, i) => schreibLinie(x1, x2, y + i * gap)).join('');
const kasten = (x, y, w, h) => rect(x, y, w, h, 16, 'n', 3);
const haken = (x, y, s = 26) => rect(x, y - s + 4, s, s, 6, 'w', 3);
const pill = (x, y, label, o = {}) => {
  const w = o.w || label.length * (o.size || 22) * 0.56 + 36, h = o.h || 42;
  return rect(x, y, w, h, h / 2, 'gold', 3) + text(x + w / 2, y + h / 2 + (o.size || 22) * 0.36, esc(label), { size: o.size || 22, weight: 600 });
};
const ueberschrift = (x, y, s, icon = 'star') =>
  (icon === 'star' ? star(x + 13, y - 8, 14, 'gold', 3) : crescent(x + 13, y - 8, 13, { rot: -30, s: 3 })) +
  t(x + 36, y, s, { size: 24, weight: 600 });

// Mondphase: age = Tag des Mondmonats (1 = schmale Sichel). Dunkle Seite grau, helle Seite zum Ausmalen.
function mondPhase(cx, cy, r, age) {
  const th = 2 * Math.PI * Math.min(age, 29.3) / 29.53, k = (1 - Math.cos(th)) / 2, rx = Math.abs(1 - 2 * k) * r;
  const waxing = th < Math.PI;
  const outer = waxing ? 1 : 0;
  const term = waxing ? (k < 0.5 ? 0 : 1) : (k < 0.5 ? 1 : 0);
  const d = `M${r1(cx)} ${r1(cy - r)}A${r} ${r} 0 0 ${outer} ${r1(cx)} ${r1(cy + r)}A${r1(rx)} ${r} 0 0 ${term} ${r1(cx)} ${r1(cy - r)}Z`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" class="n" fill="#d4d4d4" style="fill:#d4d4d4" stroke="none"/>` +
    `<path d="${d}" class="w" stroke-width="2"/>` + circ(cx, cy, r, 'n', 3);
}

// Wetter-Symbole für die Stimmung (keine Gesichter)
const sonne = (x, y, r) => {
  let s = circ(x, y, r * 0.55, 'gold', 3);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += line(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, x + Math.cos(a) * r, y + Math.sin(a) * r, 3); }
  return s;
};
const wolke = (x, y, w) => cloud(x, y + w * 0.2, w, 'sky', 3);
const stimmung = (x, y) => {
  const items = [
    ['super', sonne(0, 0, 22)],
    ['gut', sonne(-6, -6, 16) + wolke(6, 6, 34)],
    ['geht so', wolke(0, 0, 44)],
    ['schwer', wolke(0, -6, 40) + [-12, 0, 12].map(dx => line(dx, 12, dx - 4, 22, 3)).join('')],
  ];
  return items.map(([lbl, art], i) => {
    const xx = x + i * 88;
    return g(`translate(${xx} ${y})`, art) + text(xx, y + 44, lbl, { size: 16, weight: 500 });
  }).join('');
};

// ---------- Seiten ----------
function titelseite(cfg) {
  let s = '';
  s += lantern(170, 110, 84, 190, { chain: 0 }) + lanternRound(646, 110, 90);
  s += crescent(408, 230, 72, { rot: -30 }) + star(446, 198, 24, 'gold', 4);
  s += text(408, 410, esc(cfg.titelZeile1), { size: 72, weight: 600 });
  s += text(408, 495, esc(cfg.titelZeile2), { size: 72, weight: 600 });
  s += text(408, 565, esc(cfg.untertitel), { size: 28, weight: 500 });
  s += text(408, 607, esc(cfg.alter), { size: 24, weight: 400 });
  s += notizbuch(408, 690, 300);
  for (const [x, y] of [[110, 380], [706, 380], [130, 860], [686, 860]]) s += sparkle(x, y, 18, 'gold', 3);
  return svgPage(s);
}

// aufgeschlagenes Tagebuch mit Stift (Titel- und Abschlussseite)
function notizbuch(cx, top, w) {
  const h = w * 0.62, hw = w / 2;
  let s = '';
  s += pth(`M${cx - hw} ${top + 12}Q${cx - hw / 2} ${top - 8} ${cx} ${top + 12}L${cx} ${top + h}Q${cx - hw / 2} ${top + h - 20} ${cx - hw} ${top + h}Z`, 'cream', 4);
  s += pth(`M${cx + hw} ${top + 12}Q${cx + hw / 2} ${top - 8} ${cx} ${top + 12}L${cx} ${top + h}Q${cx + hw / 2} ${top + h - 20} ${cx + hw} ${top + h}Z`, 'cream', 4);
  for (let i = 1; i <= 4; i++) { const y = top + 20 + i * h * 0.17; s += line(cx - hw + 24, y, cx - 20, y, 2.5) + line(cx + 20, y, cx + hw - 24, y, 2.5); }
  s += crescent(cx - hw / 2, top + h * 0.2, 16, { rot: -30, s: 3 });
  s += star(cx + hw / 2, top + h * 0.2, 14, 'gold', 3);
  // Stift
  s += g(`translate(${cx + hw - 30} ${top + h - 10}) rotate(-35)`,
    rect(0, -10, 150, 20, 3, 'rose', 3) + rect(150, -10, 18, 20, 2, 'teal', 3) + Z.poly([[0, -10], [0, 10], [-26, 0]], 'sand', 3) + Z.poly([[-18, -3.5], [-18, 3.5], [-26, 0]], 'k', 0));
  return s;
}

function impressum(cfg) {
  const z = [
    `© ${cfg.jahr} ${cfg.autor}`,
    'Alle Rechte vorbehalten.',
    'Die Seiten dürfen für den privaten Gebrauch kopiert werden.',
    '',
    'Impressum / Kontakt:',
    ...cfg.impressum,
    '',
    'Druck: siehe letzte Seite',
  ];
  return svgPage(z.map((l, i) => `<text x="96" y="${720 + i * 26}" font-family="Fredoka" font-weight="400" font-size="17" fill="#000" stroke="none">${esc(l)}</text>`).join(''));
}

function gehoertSeite() {
  let s = bunting(40, 110, 776, 110, 20, 10);
  s += text(408, 290, 'Dieses Tagebuch gehört:', { size: 48, weight: 600 });
  s += rect(140, 330, 536, 100, 24, 'n', 4);
  s += t(140, 490, 'Ich bin', { size: 26 }) + schreibLinie(240, 330, 492) + t(340, 490, 'Jahre alt.', { size: 26 });
  s += text(408, 590, 'So funktioniert dein Tagebuch:', { size: 32, weight: 600 });
  const how = [
    'Jeden Abend füllst du die Seite für den Tag aus.',
    'Kreuze an, male aus und schreib auf, was du erlebt hast.',
    'Jeden Tag lernst du ein neues Wort und bekommst eine Idee.',
    'Alle zehn Tage schaust du zurück: Was hast du geschafft?',
    'Am Ende wartet deine Ramadan-Urkunde auf dich!',
  ];
  how.forEach((l, i) => { s += star(100, 640 + i * 54, 14, 'gold', 3) + t(128, 649 + i * 54, l, { size: 23 }); });
  s += t(100, 950, 'Fasten ist für Kinder freiwillig. Jeder kleine Schritt zählt!', { size: 20, weight: 500 });
  return svgPage(s);
}

function wasIstRamadan() {
  const absaetze = [
    'Ramadan ist der neunte Monat im islamischen Kalender. Er beginnt, wenn die neue, schmale Mondsichel zu sehen ist, und dauert 29 oder 30 Tage.',
    'Im Ramadan fasten erwachsene Musliminnen und Muslime: Vom Morgengrauen bis zum Sonnenuntergang essen und trinken sie nichts. Kinder müssen noch nicht fasten. Viele üben aber schon ein bisschen, zum Beispiel einen halben Tag.',
    'Vor dem Morgengrauen gibt es das Suhur, eine frühe Mahlzeit. Nach Sonnenuntergang wird beim Iftar das Fasten gebrochen, oft mit Datteln und Wasser.',
    'Im Ramadan beten die Menschen viel, lesen im Koran, helfen anderen und spenden. Im Ramadan wurde der Koran zum ersten Mal herabgesandt.',
    'Am Ende feiern alle das Fest des Fastenbrechens: Eid al-Fitr, auch Zuckerfest oder Ramadanfest genannt.',
  ];
  let s = text(408, 140, 'Was ist Ramadan?', { size: 48, weight: 600 }) + crescent(150, 124, 28, { rot: -30 }) + crescent(666, 124, 28, { rot: 210 });
  let y = 220;
  for (const a of absaetze) { const l = wrap(a, 52); s += lines(100, y, l, { size: 23, weight: 400, lh: 33 }); y += l.length * 33 + 24; }
  return svgPage(s);
}

function zieleSeite() {
  let s = text(408, 120, 'Meine Ziele für Ramadan', { size: 44, weight: 600 }) + star(110, 106, 20, 'gold', 3) + star(706, 106, 20, 'gold', 3);
  s += text(408, 165, 'Kreuze an, was du schaffen möchtest. Frag deine Eltern, was für dich passt.', { size: 18, weight: 400 });
  const ziele = [
    ['Ich möchte', 'Tage (oder halbe Tage) fasten.'],
    ['Ich möchte jeden Tag beten.'],
    ['Ich möchte eine neue Sure lernen:'],
    ['Ich möchte jeden Tag eine gute Tat machen.'],
    ['Ich möchte jeden Tag ein Stück im Koran lesen oder hören.'],
    ['Ich möchte meiner Familie beim Iftar helfen.'],
  ];
  let y = 240;
  ziele.forEach(z => {
    s += haken(100, y);
    if (z.length === 2) s += t(142, y, z[0], { size: 24 }) + schreibLinie(268, 330, y + 2) + t(340, y, z[1], { size: 24 });
    else { s += t(142, y, z[0], { size: 24 }); if (z[0].endsWith(':')) s += schreibLinie(520, 716, y + 2); }
    y += 62;
  });
  s += ueberschrift(100, y + 30, 'Mein eigenes Ziel:') + schreibLinien(100, 716, y + 90, 2);
  s += ueberschrift(100, y + 220, 'Darauf freue ich mich im Ramadan am meisten:', 'moon') + schreibLinien(100, 716, y + 280, 2);
  return svgPage(s);
}

function kalenderSeite() {
  let s = text(408, 115, 'Mein Ramadan-Kalender', { size: 44, weight: 600 });
  s += text(408, 160, 'Male jeden Abend den Mond aus. Hast du heute etwas Gutes getan?', { size: 20, weight: 400 });
  s += text(408, 188, 'Dann male auch den Stern aus!', { size: 20, weight: 400 });
  const cw = 112, ch = 138, x0 = 72, y0 = 220;
  for (let i = 0; i < 30; i++) {
    const c = i % 6, rr = Math.floor(i / 6), x = x0 + c * cw, y = y0 + rr * ch;
    s += rect(x, y, cw - 12, ch - 12, 14, 'n', 2.5);
    s += text(x + 22, y + 28, String(i + 1), { size: 20, weight: 600 });
    s += crescent(x + 46, y + 72, 30, { rot: -30, s: 3 });
    s += star(x + 76, y + 96, 15, 'gold', 3);
  }
  s += t(72, 950, 'Tage gefastet:', { size: 24, weight: 600 }) + schreibLinie(250, 330, 952);
  s += t(400, 950, 'Gute Taten:', { size: 24, weight: 600 }) + schreibLinie(550, 640, 952);
  return svgPage(s);
}

function tagSeite(nr) {
  const wort = I.WOERTER[nr - 1], idee = I.IDEEN[nr - 1];
  let s = '';
  // Kopf
  s += pill(L, 52, `Tag ${nr}`, { size: 28, w: nr < 10 ? 120 : 136, h: 54 });
  s += t(L + 160, 90, 'Datum:', { size: 22 }) + schreibLinie(L + 240, L + 420, 92);
  s += mondPhase(700, 80, 34, nr + 1.5) + text(700, 136, 'Mond heute', { size: 14, weight: 500 });

  // Fasten
  let y = 190;
  s += ueberschrift(L, y, 'Heute habe ich gefastet:', 'moon');
  const fast = ['den ganzen Tag', 'einen halben Tag', 'ein bisschen', 'heute nicht'];
  fast.forEach((f, i) => { const x = L + 10 + (i % 2) * 330, yy = y + 46 + Math.floor(i / 2) * 42; s += haken(x, yy, 24) + t(x + 36, yy, f, { size: 21 }); });

  // Gebete
  y = 335;
  s += ueberschrift(L, y, 'Meine Gebete: Male aus, was du gebetet hast.');
  I.GEBETE.forEach((n, i) => { const x = L + 70 + i * 135; s += circ(x, y + 50, 26, 'w', 3) + text(x, y + 100, n, { size: 19, weight: 500 }); });

  // Wort des Tages
  y = 470;
  s += rect(L, y, R - L, 128, 18, 'n', 3) + pill(L + 18, y - 21, 'Wort des Tages', { size: 19, h: 38 });
  s += text(CX, y + 54, esc(wort.w), { size: 32, weight: 600 });
  s += text(CX, y + 86, esc(wort.d), { size: 20, weight: 500 });
  s += text(CX, y + 112, esc(wort.wann), { size: 17, weight: 400 });

  // Schreibfelder
  y = 650;
  s += ueberschrift(L, y, 'Meine gute Tat heute:') + schreibLinie(L + 300, R, y + 4) + schreibLinie(L, R, y + 46);
  y = 750;
  s += ueberschrift(L, y, 'Dafür bin ich dankbar:', 'moon') + schreibLinie(L + 300, R, y + 4) + schreibLinie(L, R, y + 46);
  y = 850;
  s += t(L, y, 'Koran: gelesen oder gehört', { size: 21, weight: 600 }) + haken(L + 290, y, 24);
  s += t(L + 360, y, 'Zum Iftar gab es:', { size: 21, weight: 600 }) + schreibLinie(L + 548, R, y + 4);

  // Idee + Stimmung
  y = 885;
  s += rect(L, y, 380, 120, 16, 'n', 3) + t(L + 16, y + 30, 'Idee für heute:', { size: 19, weight: 600 });
  s += lines(L + 16, y + 58, wrap(idee, 34), { size: 18, weight: 400, lh: 24 });
  s += star(L + 352, y + 26, 16, 'gold', 3);
  s += text(624, y + 22, 'So war mein Tag:', { size: 19, weight: 600 });
  s += stimmung(492, y + 66);
  return svgPage(s);
}

function rueckblick(von, bis, weiter) {
  let s = text(408, 115, `Rückblick: Tag ${von} bis ${bis}`, { size: 44, weight: 600 }) + crescent(105, 100, 24, { rot: -30 }) + crescent(711, 100, 24, { rot: 210 });
  s += t(L, 200, 'So viele Tage habe ich gefastet:', { size: 24, weight: 600 }) + schreibLinie(440, 520, 202);
  s += t(L, 250, 'So viele Sterne habe ich im Kalender:', { size: 24, weight: 600 }) + schreibLinie(500, 580, 252);
  s += ueberschrift(L, 330, 'Das hat mir am besten gefallen:') + schreibLinien(L, R, 384, 2);
  s += ueberschrift(L, 500, 'Das war schwer für mich:', 'moon') + schreibLinien(L, R, 554, 2);
  if (weiter) s += ueberschrift(L, 670, 'Das möchte ich in den nächsten Tagen schaffen:') + schreibLinien(L, R, 724, 1);
  const by = weiter ? 790 : 670;
  s += t(L, by, 'Male deinen schönsten Moment:', { size: 22, weight: 600 }) + rect(L, by + 16, R - L, 1000 - by - 16, 18, 'n', 3);
  return svgPage(s);
}

function letzteNaechte() {
  let s = text(408, 110, 'Die letzten zehn Nächte', { size: 44, weight: 600 });
  const txt = 'Die letzten zehn Nächte des Ramadan sind besonders wertvoll. In einer davon liegt Laylat al-Qadr, die Nacht der Bestimmung. Im Koran heißt es, sie ist besser als tausend Monate. Viele Menschen beten in diesen Nächten besonders viel und machen Dua.';
  s += lines(L + 20, 165, wrap(txt, 56), { size: 21, weight: 400, lh: 30 });
  s += t(L + 20, 320, 'Male für jede Nacht eine Laterne aus, wenn du ein Dua gemacht hast:', { size: 20, weight: 600 });
  for (let i = 0; i < 10; i++) {
    const c = i % 5, rr = Math.floor(i / 5), x = 125 + c * 141, y = 360 + rr * 210;
    s += lantern(x, y, 62, 140) + text(x, y + 170, `Nacht ${21 + i}`, { size: 18, weight: 500 });
  }
  s += ueberschrift(L, 820, 'Darum bitte ich Allah:', 'moon') + schreibLinien(L, R, 874, 3);
  return svgPage(s);
}

function eidSeite() {
  let s = bunting(40, 70, 776, 70, 18, 10);
  s += text(408, 210, 'Mein Eid-Fest', { size: 48, weight: 600 }) + text(408, 252, 'Eid Mubarak! Ein gesegnetes Fest!', { size: 22, weight: 500 });
  const fr = ['Das habe ich angezogen:', 'Das haben wir gegessen:', 'Diese Menschen habe ich getroffen:', 'Das hat mir am meisten Freude gemacht:'];
  fr.forEach((f, i) => { const y = 330 + i * 96; s += ueberschrift(L, y, f, i % 2 ? 'moon' : 'star') + schreibLinie(L, R, y + 50); });
  s += t(L, 735, 'Male dein Eid-Fest:', { size: 22, weight: 600 }) + rect(L, 752, R - L, 248, 18, 'n', 3);
  return svgPage(s);
}

// Wortsuche: nur waagerecht und senkrecht (kindgerecht)
const WORTSUCHE = (() => {
  const N = 12, words = I.SUCHWOERTER;
  const rnd = rng(1448);
  const grid = Array.from({ length: N }, () => Array(N).fill(''));
  const pos = [];
  for (const w of words) {
    for (let tries = 0; tries < 2000; tries++) {
      const dir = rnd() < 0.5 ? [0, 1] : [1, 0];
      const r0 = Math.floor(rnd() * (N - dir[0] * (w.length - 1))), c0 = Math.floor(rnd() * (N - dir[1] * (w.length - 1)));
      let ok = true;
      for (let k = 0; k < w.length; k++) { const ch = grid[r0 + dir[0] * k][c0 + dir[1] * k]; if (ch && ch !== w[k]) { ok = false; break; } }
      if (!ok) continue;
      for (let k = 0; k < w.length; k++) grid[r0 + dir[0] * k][c0 + dir[1] * k] = w[k];
      pos.push({ w, r0, c0, dir });
      break;
    }
  }
  if (pos.length !== words.length) throw new Error('Wortsuche: nicht alle Wörter platziert');
  const ABC = 'ABCDEFGHIKLMNOPRSTUW';
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!grid[r][c]) grid[r][c] = ABC[Math.floor(rnd() * ABC.length)];
  return { N, grid, pos };
})();

function gitter(x0, y0, cell, loesung) {
  const { N, grid, pos } = WORTSUCHE;
  let s = rect(x0 - 8, y0 - 8, N * cell + 16, N * cell + 16, 14, 'n', 3);
  if (loesung) for (const p of pos) {
    const w = p.w.length, x = x0 + p.c0 * cell + 3, y = y0 + p.r0 * cell + 3;
    s += rect(x, y, p.dir[1] ? w * cell - 6 : cell - 6, p.dir[0] ? w * cell - 6 : cell - 6, (cell - 6) / 2, 'n', 2.5);
  }
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) s += text(x0 + c * cell + cell / 2, y0 + r * cell + cell * 0.68, grid[r][c], { size: cell * 0.55, weight: 600 });
  return s;
}

function wortsuche() {
  let s = text(408, 110, 'Wörter-Suche', { size: 46, weight: 600 }) + star(196, 96, 18, 'gold', 3) + star(620, 96, 18, 'gold', 3);
  s += text(408, 155, 'Finde die Wörter! Sie stehen waagerecht oder senkrecht.', { size: 21, weight: 400 });
  s += gitter(128, 190, 46.7, false);
  const ws = I.SUCHWOERTER;
  ws.forEach((w, i) => { const c = i % 4, rr = Math.floor(i / 4); s += haken(90 + c * 165, 818 + rr * 50, 22) + t(122 + c * 165, 818 + rr * 50, w, { size: 21, weight: 600 }); });
  return svgPage(s);
}

function urkunde(cfg) {
  let s = rect(40, 40, 736, 976, 30, 'n', 6) + rect(62, 62, 692, 932, 22, 'n', 2.5);
  s += bunting(62, 90, 754, 90, 16, 10, { fw: 50 });
  s += text(408, 290, 'Urkunde', { size: 80, weight: 700 });
  s += t(150, 400, 'für', { size: 30 }) + schreibLinie(210, 666, 402);
  const z = ['hat den Ramadan ' + cfg.hijri + ' (' + cfg.jahr + ') mit diesem', 'Tagebuch begleitet: gefastet, gebetet,', 'gelernt und viel Gutes getan.', '', 'MashaAllah, das hast du toll gemacht!'];
  z.forEach((l, i) => { s += text(408, 480 + i * 42, esc(l), { size: 28, weight: i === 4 ? 600 : 500 }); });
  // Medaille
  s += Z.poly([[360, 760], [330, 900], [370, 880], [392, 915], [400, 780]], 'rose', 3) + Z.poly([[456, 760], [486, 900], [446, 880], [424, 915], [416, 780]], 'teal', 3);
  s += circ(408, 740, 78, 'gold', 4) + circ(408, 740, 60, 'w', 3) + crescent(400, 740, 36, { rot: -30, s: 3 }) + star(430, 722, 14, 'gold', 3);
  s += schreibLinie(110, 330, 940) + text(220, 968, 'Datum', { size: 18, weight: 500 });
  s += schreibLinie(486, 706, 940) + text(596, 968, 'Unterschrift', { size: 18, weight: 500 });
  return svgPage(s);
}

function loesungSeite() {
  let s = text(408, 100, 'Lösung der Wörter-Suche', { size: 34, weight: 600 });
  s += g('translate(208 130) scale(0.5)', gitter(0, 0, 66.7, true).replace(/stroke-width="2.5"/g, 'stroke-width="5"'));
  s += crescent(408, 600, 22, { rot: -90, s: 3 });
  s += text(408, 680, 'Du malst gern?', { size: 32, weight: 600 });
  s += text(408, 720, `Im „Mein Ramadan-Malbuch“ von ${cfg_autor()} warten`, { size: 21, weight: 400 });
  s += text(408, 750, '30 Ausmalbilder, eins für jeden Tag im Ramadan.', { size: 21, weight: 400 });
  return svgPage(s);
}
let _cfg = null; const cfg_autor = () => _cfg.autor;

function innenteilHtml(cfg) {
  _cfg = cfg;
  const pages = [titelseite(cfg), impressum(cfg), gehoertSeite(), wasIstRamadan(), zieleSeite(), kalenderSeite()];
  for (let d = 1; d <= 30; d++) {
    pages.push(tagSeite(d));
    if (d === 10) pages.push(rueckblick(1, 10, true));
    if (d === 20) pages.push(rueckblick(11, 20, true), letzteNaechte());
  }
  pages.push(rueckblick(21, 30, false).replace('Rückblick: Tag 21 bis 30', 'Mein Ramadan-Rückblick'), eidSeite(), wortsuche());
  // drei Ausmalbilder aus dem Malbuch als Bonus
  [[2, 'Bonus'], [8, 'Bonus'], [17, 'Bonus']].forEach(([i], k) => pages.push(malseite({ ...S.TAGE[i], bonus: true }, 200 + k)));
  pages.push(urkunde(cfg), loesungSeite());
  return { count: pages.length, html: `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>${fontCss()}
@page{size:8.5in 11in;margin:0}
html,body{margin:0;padding:0}
.page{width:8.5in;height:11in;overflow:hidden;page-break-after:always;break-after:page}
.page svg{display:block;width:8.5in;height:11in}
svg [class]{fill:#fff}
svg .n{fill:none}
svg .k{fill:#000;stroke:none}
</style></head><body>${pages.join('\n')}</body></html>` };
}

module.exports = { innenteilHtml, tagSeite, mondPhase, notizbuch };
