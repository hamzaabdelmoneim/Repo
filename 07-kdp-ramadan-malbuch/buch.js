// Baut Innenteil- und Cover-HTML für das Ramadan-Malbuch (KDP, 8,5 × 11 Zoll, ohne Anschnitt im Innenteil).
'use strict';
const path = require('path');
const Z = require('./zeichnen.js');
const S = require('./seiten.js');
const { circ, rect, text, star, crescent, lantern, lanternRound, sparkle, g, poly } = Z;

const FONT_DIR = path.join(__dirname, 'fonts');
const fontCss = () => `
${[400, 500, 600, 700].map(w => `@font-face{font-family:'Fredoka';src:url('file://${FONT_DIR}/Fredoka-${w}.ttf') format('truetype');font-weight:${w}}`).join('\n')}
@font-face{font-family:'Reem Kufi';src:url('file://${FONT_DIR}/ReemKufi-700.ttf') format('truetype');font-weight:400 700}`;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(str, max) {
  const out = []; let cur = '';
  for (const w of str.split(' ')) {
    if ((cur + ' ' + w).trim().length > max) { out.push(cur.trim()); cur = w; } else cur += ' ' + w;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
const lines = (x, y, arr, o = {}) => arr.map((l, i) => text(x, y + i * (o.lh || 30), esc(l), o)).join('');

const svgPage = inner => `<section class="page"><svg viewBox="0 0 816 1056" width="816" height="1056"><g stroke="#000" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg></section>`;

function malseite(tag, nr) {
  const { X0, Y0, W, H } = S;
  const label = tag.bonus ? 'Bonus' : `Tag ${nr}`;
  const pw = tag.bonus ? 128 : (nr < 10 ? 118 : 134);
  let s = '';
  s += rect(X0, 62, pw, 60, 30, 'gold', 4) + text(X0 + pw / 2, 103, label, { size: 30, weight: 600 });
  s += text(X0 + pw + 22, 105, esc(tag.titel), { size: 40, weight: 600, anchor: 'start' });
  s += `<clipPath id="c${nr}"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="18"/></clipPath>`;
  s += `<g clip-path="url(#c${nr})">${tag.art()}</g>`;
  s += rect(X0, Y0, W, H, 18, 'n', 6);
  s += lines(X0, 930, wrap(tag.text, 50), { size: 23, weight: 500, anchor: 'start', lh: 31 });
  if (!tag.bonus) s += star(722, 940, 38, 'gold', 4, 5, 0.48) + text(722, 1000, 'fertig!', { size: 17, weight: 500 });
  return svgPage(s);
}

const rueckseite = () => svgPage(
  crescent(408, 900, 14, { rot: -30, c: 'n', s: 2.5 }).replace(/<path/g, '<path stroke="#999"') +
  `<text x="408" y="950" font-family="Fredoka" font-weight="500" font-size="16" text-anchor="middle" fill="#999" stroke="none">Tipp: Lege ein Blatt Papier unter das Bild, wenn du mit Filzstiften malst.</text>`);

function titelseite(cfg) {
  let s = '';
  s += lantern(200, 120, 90, 200, { chain: 0 }) + lantern(616, 120, 90, 200, { chain: 0 });
  s += crescent(408, 260, 80, { rot: -30 }) + star(450, 225, 26, 'gold', 4);
  s += text(408, 430, esc(cfg.titelZeile1), { size: 76, weight: 600 });
  s += text(408, 520, esc(cfg.titelZeile2), { size: 76, weight: 600 });
  s += text(408, 595, esc(cfg.untertitel), { size: 30, weight: 500 });
  s += text(408, 640, esc(cfg.alter), { size: 26, weight: 400 });
  s += Z.mosque(408, 960, 230, { minH: 210 });
  for (const [x, y] of [[110, 400], [706, 400], [130, 820], [686, 820]]) s += sparkle(x, y, 18, 'gold', 3);
  return svgPage(s);
}

function impressum(cfg) {
  const t = [
    `© ${cfg.jahr} ${cfg.autor || '[AUTOR / VERLAG EINTRAGEN]'}`,
    'Alle Rechte vorbehalten.',
    'Die Ausmalbilder dürfen für den privaten Gebrauch kopiert werden.',
    '',
    'Impressum / Kontakt:',
    ...(cfg.impressum && cfg.impressum.length ? cfg.impressum : ['[NAME]', '[STRASSE HAUSNUMMER]', '[PLZ ORT]', '[E-MAIL]']),
    '',
    'Druck: siehe letzte Seite',
  ];
  const s = t.map((l, i) => `<text x="96" y="${720 + i * 26}" font-family="Fredoka" font-weight="400" font-size="17" fill="#000" stroke="none">${esc(l)}</text>`).join('');
  return svgPage(s);
}

function gehoertSeite() {
  let s = '';
  s += Z.bunting(40, 120, 776, 120, 20, 10);
  s += text(408, 330, 'Dieses Buch gehört:', { size: 52, weight: 600 });
  s += rect(140, 380, 536, 110, 24, 'n', 4);
  s += text(408, 620, 'So geht’s:', { size: 36, weight: 600 });
  const how = [
    'Jeden Tag im Ramadan malst du ein Bild aus.',
    'Wenn du fertig bist, malst du unten den Stern aus.',
    'Nach 30 Tagen hast du ein ganzes Buch voller Bilder!',
    'Am Ende warten noch Bonusseiten auf dich.',
  ];
  how.forEach((l, i) => { s += star(150, 675 + i * 56, 16, 'gold', 3) + text(180, 685 + i * 56, esc(l), { size: 25, weight: 500, anchor: 'start' }); });
  s += crescent(408, 930, 40, { rot: -90 }) + star(340, 940, 18, 'gold', 3) + star(476, 940, 18, 'gold', 3);
  return svgPage(s);
}

function wasIstRamadan() {
  const absaetze = [
    'Ramadan ist der neunte Monat im islamischen Kalender. Er beginnt, wenn die neue, schmale Mondsichel zu sehen ist, und dauert 29 oder 30 Tage.',
    'Im Ramadan fasten erwachsene Musliminnen und Muslime: Vom Morgengrauen bis zum Sonnenuntergang essen und trinken sie nichts. Kinder müssen noch nicht fasten.',
    'Vor dem Morgengrauen gibt es das Suhur, eine frühe Mahlzeit. Nach Sonnenuntergang wird beim Iftar das Fasten gebrochen, oft mit Datteln und Wasser.',
    'Im Ramadan wird viel gebetet, im Koran gelesen, geteilt und gespendet. Familie, Freunde und Nachbarn kommen zusammen.',
    'Am Ende feiern alle das Fest des Fastenbrechens: Eid al-Fitr, auch Zuckerfest oder Ramadanfest genannt.',
  ];
  let s = text(408, 150, 'Was ist Ramadan?', { size: 50, weight: 600 }) + crescent(130, 132, 30, { rot: -30 }) + crescent(686, 132, 30, { rot: 210 });
  s += text(408, 195, 'Zum Vorlesen', { size: 24, weight: 400 });
  let y = 270;
  for (const a of absaetze) { const l = wrap(a, 50); s += lines(110, y, l, { size: 24, weight: 400, anchor: 'start', lh: 34 }); y += l.length * 34 + 26; }
  return svgPage(s);
}

function innenteilHtml(cfg) {
  const pages = [titelseite(cfg), impressum(cfg), gehoertSeite(), wasIstRamadan()];
  S.TAGE.forEach((t, i) => { pages.push(malseite(t, i + 1), rueckseite()); });
  S.BONUS.forEach((t, i) => { pages.push(malseite(t, 100 + i), rueckseite()); });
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

module.exports = { innenteilHtml, malseite, fontCss, wrap, esc };
