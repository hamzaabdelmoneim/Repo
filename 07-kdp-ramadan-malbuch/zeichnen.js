// Zeichen-Bausteine für das Ramadan-Malbuch (SVG-Strings, Seite = 816 × 1056 px = 8,5 × 11 Zoll bei 96 dpi).
// Jede Fläche bekommt eine Farbklasse (gold, navy, teal …). Im Innenteil sind alle Flächen weiß
// (zum Ausmalen), auf dem Cover werden dieselben Motive über CSS farbig.
'use strict';

const r1 = n => Math.round(n * 10) / 10;
const sw = s => (s ? ` stroke-width="${s}"` : '');
const path = (d, c = 'w', s) => `<path d="${d}" class="${c}"${sw(s)}/>`;
const circ = (x, y, r, c = 'w', s) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" class="${c}"${sw(s)}/>`;
const ell = (x, y, rx, ry, c = 'w', s, rot = 0) =>
  `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" class="${c}"${sw(s)}${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}/>`;
const rect = (x, y, w, h, rx = 0, c = 'w', s) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(rx)}" class="${c}"${sw(s)}/>`;
const line = (x1, y1, x2, y2, s) => path(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, 'n', s);
const poly = (pts, c = 'w', s) => path('M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', c, s);
const g = (t, inner) => `<g transform="${t}">${inner}</g>`;
const text = (x, y, str, o = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-family="${o.font || 'Fredoka'}" font-weight="${o.weight || 600}" font-size="${o.size || 30}" text-anchor="${o.anchor || 'middle'}"${o.rtl ? ' direction="rtl"' : ''} class="${o.c || 'k'}"${sw(o.s)}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${str}</text>`;

// Hohlschrift zum Ausmalen: Text wird in Pfade umgewandelt (keine Schrift-Probleme im PDF),
// dicke Kontur darunter, Füllung darüber (verdeckt überlappende Glyphen-Konturen).
const FONTS = { Fredoka: w => `Fredoka-${w || 600}.ttf`, 'Reem Kufi': () => 'ReemKufi-700.ttf' };
const _pfadCache = {};
function textPfad(font, weight, size, str) {
  const file = require('path').join(__dirname, 'fonts', FONTS[font](weight));
  const key = [file, size, str].join('|');
  if (!_pfadCache[key]) {
    const out = require('child_process').execFileSync('python3', [require('path').join(__dirname, '../tools/text-zu-pfad.py'), file, String(size), str]);
    _pfadCache[key] = JSON.parse(out.toString());
  }
  return _pfadCache[key];
}
const hollow = (x, y, str, o = {}) => {
  const { d, width } = textPfad(o.font || 'Fredoka', o.weight || 600, o.size || 30, str);
  const c = o.c || 'w', s = (o.s || 4) * 2;
  const t = `translate(${r1(x - width / 2)} ${r1(y)})`;
  return `<g transform="${t}"><path d="${d}" class="${c}" stroke-width="${s}"/><path d="${d}" class="${c}" stroke="none"/></g>`;
};

// deterministischer Zufall
function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function starPts(cx, cy, R, r, n = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (rot + i * 180 / n) * Math.PI / 180, rr = i % 2 ? r : R;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return pts;
}
const star = (cx, cy, R, c = 'gold', s, n = 5, ratio = 0.46, rot = -90) => poly(starPts(cx, cy, R, R * ratio, n, rot), c, s);
const sparkle = (cx, cy, R, c = 'gold', s = 3) => {
  // 4-zackiger Funkelstern mit geschwungenen Kanten
  const q = R * 0.22;
  return path(`M${r1(cx)} ${r1(cy - R)}Q${r1(cx + q)} ${r1(cy - q)} ${r1(cx + R)} ${r1(cy)}Q${r1(cx + q)} ${r1(cy + q)} ${r1(cx)} ${r1(cy + R)}Q${r1(cx - q)} ${r1(cy + q)} ${r1(cx - R)} ${r1(cy)}Q${r1(cx - q)} ${r1(cy - q)} ${r1(cx)} ${r1(cy - R)}Z`, c, s);
};

// Mondsichel: r = Radius, cut = Radius des "abgezogenen" Kreises (relativ), shift = Versatz (relativ), rot = Drehung (0 = Öffnung rechts)
function crescent(cx, cy, r, o = {}) {
  const cut = (o.cut ?? 0.86) * r, d = (o.shift ?? 0.42) * r, rot = o.rot ?? 0;
  const x = (d * d + r * r - cut * cut) / (2 * d), y = Math.sqrt(Math.max(r * r - x * x, 0));
  const lA = x > 0 ? 1 : 0, lB = x > d ? 1 : 0;
  const dd = `M${r1(x)} ${r1(-y)}A${r1(r)} ${r1(r)} 0 ${lA} 0 ${r1(x)} ${r1(y)}A${r1(cut)} ${r1(cut)} 0 ${lB} 1 ${r1(x)} ${r1(-y)}Z`;
  return g(`translate(${r1(cx)} ${r1(cy)}) rotate(${rot})`, path(dd, o.c || 'gold', o.s));
}

// Wolke: Grundlinie unten flach, Bögen oben
function cloud(cx, cy, w, c = 'sky', s = 5) {
  const h = w * 0.42, x0 = cx - w / 2, x1 = cx + w / 2;
  const pts = [[x0, cy], [x0 + w * 0.12, cy - h * 0.55], [x0 + w * 0.38, cy - h * 0.92], [x0 + w * 0.66, cy - h * 0.78], [x0 + w * 0.88, cy - h * 0.45], [x1, cy]];
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
    const rr = Math.hypot(bx - ax, by - ay) * 0.62;
    d += `A${r1(rr)} ${r1(rr)} 0 0 1 ${r1(bx)} ${r1(by)}`;
  }
  d += 'Z';
  return path(d, c, s);
}

// Zwiebelkuppel, Basis bei (cx, by)
const onion = (cx, by, w, h, c = 'teal', s) =>
  path(`M${r1(cx - w / 2)} ${r1(by)}C${r1(cx - w * 0.66)} ${r1(by - h * 0.42)} ${r1(cx - w * 0.2)} ${r1(by - h * 0.6)} ${r1(cx)} ${r1(by - h)}C${r1(cx + w * 0.2)} ${r1(by - h * 0.6)} ${r1(cx + w * 0.66)} ${r1(by - h * 0.42)} ${r1(cx + w / 2)} ${r1(by)}Z`, c, s);

// Bogen (Fenster/Tür): x,y = unten links
function archD(x, y, w, h, pointy = true) {
  const cx = x + w / 2, sp = y - h + w * 0.5;
  return pointy
    ? `M${r1(x)} ${r1(y)}L${r1(x)} ${r1(sp)}C${r1(x)} ${r1(sp - w * 0.32)} ${r1(cx - w * 0.14)} ${r1(y - h + w * 0.1)} ${r1(cx)} ${r1(y - h)}C${r1(cx + w * 0.14)} ${r1(y - h + w * 0.1)} ${r1(x + w)} ${r1(sp - w * 0.32)} ${r1(x + w)} ${r1(sp)}L${r1(x + w)} ${r1(y)}Z`
    : `M${r1(x)} ${r1(y)}L${r1(x)} ${r1(sp)}A${r1(w / 2)} ${r1(w / 2)} 0 0 1 ${r1(x + w)} ${r1(sp)}L${r1(x + w)} ${r1(y)}Z`;
}
const arch = (x, y, w, h, c = 'glass', s, pointy = true) => path(archD(x, y, w, h, pointy), c, s);

// Halbmond-Spitze (Finial) auf Kuppeln
const finial = (cx, y, size = 14) =>
  line(cx, y, cx, y - size * 1.6, 3) + circ(cx, y - size * 0.6, size * 0.28, 'gold', 3) + crescent(cx, y - size * 2.1, size * 0.55, { rot: -90, c: 'gold', s: 3 });

// Moschee
function mosque(cx, by, w, o = {}) {
  const bh = w * 0.42, bx = cx - w / 2, top = by - bh;
  const mw = w * 0.1, mh = o.minH ?? w * 1.02;
  let s = '';
  if (o.minarets !== false) {
    for (const tx of [bx - mw * 1.25, bx + w + mw * 0.25]) {
      const tt = by - mh, mc = tx + mw / 2;
      s += onion(mc, tt, mw * 1.35, mw * 1.7, 'teal');
      s += finial(mc, tt - mw * 1.7, mw * 0.55);
      s += rect(tx, tt, mw, mh, 0, 'cream');
      for (const f of [0.42, 0.78]) {
        const yy = by - mh * f;
        s += poly([[tx - mw * 0.28, yy], [tx + mw * 1.28, yy], [tx + mw, yy + mw * 0.5], [tx, yy + mw * 0.5]], 'gold', 4);
      }
      s += arch(tx + mw * 0.28, by - mh * 0.55, mw * 0.44, mw * 1.0, 'glass', 3);
      s += arch(tx + mw * 0.28, by - mh * 0.22, mw * 0.44, mw * 1.0, 'glass', 3);
    }
  }
  // Seitenkuppeln
  s += onion(cx - w * 0.36, top + 2, w * 0.2, w * 0.17, 'teal');
  s += onion(cx + w * 0.36, top + 2, w * 0.2, w * 0.17, 'teal');
  s += finial(cx - w * 0.36, top + 2 - w * 0.17, w * 0.05);
  s += finial(cx + w * 0.36, top + 2 - w * 0.17, w * 0.05);
  // Hauptkuppel
  const dw = w * 0.58, dh = w * 0.5, drumH = w * 0.08;
  s += onion(cx, top - drumH, dw, dh, 'teal');
  s += finial(cx, top - drumH - dh, w * 0.07);
  s += rect(cx - w * 0.28, top - drumH, w * 0.56, drumH, 0, 'gold');
  for (let i = -2; i <= 2; i++) s += arch(cx + i * w * 0.1 - w * 0.025, top - drumH * 0.15, w * 0.05, drumH * 0.7, 'glass', 3);
  // Gebäude
  s += rect(bx, top, w, bh, 0, 'cream');
  s += rect(bx, top, w, bh * 0.1, 0, 'gold', 4);
  const n = 12;
  for (let i = 0; i < n; i++) s += arch(bx + (i + 0.2) * w / n, top + bh * 0.1, w / n * 0.6, bh * 0.08, 'n', 2.5);
  // Tür + Fenster
  s += arch(cx - w * 0.11, by, w * 0.22, bh * 0.66, 'rose');
  s += arch(cx - w * 0.075, by, w * 0.15, bh * 0.52, 'gold', 3);
  s += line(cx, by, cx, by - bh * 0.43, 3);
  for (const f of [-0.36, -0.22, 0.22, 0.36]) {
    s += arch(cx + f * w - w * 0.045, by - bh * 0.3, w * 0.09, bh * 0.4, 'glass', 4);
  }
  s += rect(bx - w * 0.04, by - 2, w * 1.08, w * 0.035, 3, 'gold', 4);
  return s;
}

// Ramadan-Laterne (Fanous), top = Oberkante des Rings
function lantern(cx, top, w, h, o = {}) {
  let s = '';
  const y = f => top + h * f;
  if (o.chain) s += line(cx, top - o.chain, cx, top + w * 0.04, 3);
  s += circ(cx, y(0.035), w * 0.07, 'n', 4);
  s += circ(cx, y(0.1), w * 0.05, 'gold', 3);
  s += onion(cx, y(0.25), w * 0.66, h * 0.15, 'gold');
  s += rect(cx - w * 0.42, y(0.24), w * 0.84, h * 0.045, 3, 'teal', 4);
  s += poly([[cx - w * 0.42, y(0.285)], [cx + w * 0.42, y(0.285)], [cx + w / 2, y(0.36)], [cx + w / 2, y(0.7)], [cx + w * 0.34, y(0.8)], [cx - w * 0.34, y(0.8)], [cx - w / 2, y(0.7)], [cx - w / 2, y(0.36)]], 'gold');
  s += arch(cx - w * 0.17, y(0.74), w * 0.34, h * 0.36, 'glass', 4);
  s += arch(cx - w * 0.45, y(0.68), w * 0.18, h * 0.26, 'glass', 3.5);
  s += arch(cx + w * 0.27, y(0.68), w * 0.18, h * 0.26, 'glass', 3.5);
  // Kerze + Flamme
  s += rect(cx - w * 0.05, y(0.62), w * 0.1, h * 0.1, 2, 'cream', 3);
  s += path(`M${r1(cx)} ${r1(y(0.5))}C${r1(cx + w * 0.07)} ${r1(y(0.56))} ${r1(cx + w * 0.06)} ${r1(y(0.61))} ${r1(cx)} ${r1(y(0.615))}C${r1(cx - w * 0.06)} ${r1(y(0.61))} ${r1(cx - w * 0.07)} ${r1(y(0.56))} ${r1(cx)} ${r1(y(0.5))}Z`, 'orange', 3);
  for (let i = -3; i <= 3; i++) s += circ(cx + i * w * 0.12, y(0.322), w * 0.022, 'rose', 2.5);
  s += rect(cx - w * 0.36, y(0.8), w * 0.72, h * 0.045, 3, 'teal', 4);
  s += poly([[cx - w * 0.28, y(0.845)], [cx + w * 0.28, y(0.845)], [cx, y(0.95)]], 'gold');
  s += circ(cx, y(0.965), w * 0.04, 'rose', 3);
  return s;
}

// Kugel-Laterne
function lanternRound(cx, top, w, o = {}) {
  let s = '';
  if (o.chain) s += line(cx, top - o.chain, cx, top, 3);
  s += circ(cx, top + w * 0.06, w * 0.06, 'n', 4);
  s += poly([[cx - w * 0.2, top + w * 0.2], [cx + w * 0.2, top + w * 0.2], [cx + w * 0.1, top + w * 0.11], [cx - w * 0.1, top + w * 0.11]], 'gold', 4);
  const c = top + w * 0.66;
  s += circ(cx, c, w * 0.46, 'glass');
  s += ell(cx, c, w * 0.46, w * 0.13, 'n', 3);
  s += ell(cx, c, w * 0.2, w * 0.46, 'n', 3);
  s += star(cx, c - w * 0.25, w * 0.08, 'gold', 3);
  s += star(cx, c + w * 0.27, w * 0.07, 'gold', 3);
  s += crescent(cx - w * 0.31, c, w * 0.07, { c: 'gold', s: 3 });
  s += crescent(cx + w * 0.31, c, w * 0.07, { c: 'gold', s: 3, rot: 180 });
  s += rect(cx - w * 0.22, top + w * 0.18, w * 0.44, w * 0.06, 3, 'teal', 4);
  s += poly([[cx - w * 0.16, c + w * 0.44], [cx + w * 0.16, c + w * 0.44], [cx, c + w * 0.62]], 'gold', 4);
  return s;
}

// Hohe Zylinder-Laterne
function lanternTall(cx, top, w, h, o = {}) {
  let s = '';
  if (o.chain) s += line(cx, top - o.chain, cx, top, 3);
  s += crescent(cx, top + w * 0.08, w * 0.1, { rot: -90, c: 'gold', s: 3 });
  s += line(cx, top + w * 0.15, cx, top + w * 0.26, 3);
  s += poly([[cx - w * 0.45, top + h * 0.22], [cx + w * 0.45, top + h * 0.22], [cx, top + w * 0.24]], 'teal');
  s += rect(cx - w / 2, top + h * 0.22, w, h * 0.05, 3, 'gold', 4);
  s += rect(cx - w * 0.42, top + h * 0.27, w * 0.84, h * 0.55, 0, 'glass');
  for (const f of [-0.21, 0, 0.21]) s += arch(cx + f * w - w * 0.08, top + h * 0.76, w * 0.16, h * 0.4, 'gold', 3);
  for (let i = 0; i < 4; i++) s += star(cx + (i - 1.5) * w * 0.21, top + h * 0.31, w * 0.04, 'rose', 2.5);
  s += rect(cx - w / 2, top + h * 0.82, w, h * 0.06, 3, 'gold', 4);
  s += poly([[cx - w * 0.36, top + h * 0.88], [cx + w * 0.36, top + h * 0.88], [cx + w * 0.22, top + h * 0.98], [cx - w * 0.22, top + h * 0.98]], 'teal', 4);
  return s;
}

// Wimpelkette
function bunting(x1, y1, x2, y2, sag, n, o = {}) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag;
  let s = path(`M${r1(x1)} ${r1(y1)}Q${r1(mx)} ${r1(my + sag)} ${r1(x2)} ${r1(y2)}`, 'n', 4);
  const cls = o.cls || ['rose', 'teal', 'gold', 'sky'];
  const fw = o.fw || ((x2 - x1) / n) * 0.78, fh = o.fh || fw * 1.15;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (my + sag) + t * t * y2;
    const ang = Math.atan2(2 * (1 - t) * (my + sag - y1) + 2 * t * (y2 - my - sag), 2 * (1 - t) * (mx - x1) + 2 * t * (x2 - mx)) * 180 / Math.PI;
    let f = poly([[-fw / 2, 0], [fw / 2, 0], [0, fh]], cls[i % cls.length], 4);
    if (o.deco !== false) f += i % 2 ? star(0, fh * 0.34, fw * 0.17, 'w', 2.5) : crescent(0, fh * 0.34, fw * 0.16, { rot: -40, c: 'w', s: 2.5 });
    s += g(`translate(${r1(px)} ${r1(py)}) rotate(${r1(ang)})`, f);
  }
  return s;
}

// Blatt (für Palmen)
function leaf(x1, y1, x2, y2, wd, c = 'green', s = 4) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  const nx = -dy / L * wd, ny = dx / L * wd;
  return path(`M${r1(x1)} ${r1(y1)}Q${r1(mx + nx)} ${r1(my + ny)} ${r1(x2)} ${r1(y2)}Q${r1(mx - nx)} ${r1(my - ny)} ${r1(x1)} ${r1(y1)}Z`, c, s) + line(x1, y1, x2, y2, 2.5);
}

// Palme: Fuß bei (x, by)
function palm(x, by, h, lean = 0.15, o = {}) {
  let s = '';
  const tx = x + h * lean, ty = by - h;
  const w0 = h * 0.07, w1 = h * 0.045;
  s += path(`M${r1(x - w0)} ${r1(by)}Q${r1(x + h * lean * 0.2 - w0)} ${r1(by - h * 0.55)} ${r1(tx - w1)} ${r1(ty)}L${r1(tx + w1)} ${r1(ty)}Q${r1(x + h * lean * 0.2 + w0)} ${r1(by - h * 0.55)} ${r1(x + w0)} ${r1(by)}Z`, 'brown', 5);
  for (let i = 1; i < 9; i++) {
    const t = i / 9, px = x + (tx - x) * t * t * 0.9 + (tx - x) * t * 0.1, py = by - h * t, ww = w0 + (w1 - w0) * t;
    s += path(`M${r1(px - ww)} ${r1(py)}Q${r1(px)} ${r1(py - h * 0.03)} ${r1(px + ww)} ${r1(py)}`, 'n', 3);
  }
  // Wedel: gebogene Blätter, die nach außen hängen
  const fr = [[-1, 0.5, 0.55], [1, 0.5, 0.55], [-1, 0.42, 0.05], [1, 0.42, 0.05], [-0.35, 0.36, -0.35], [0.35, 0.36, -0.35], [-1, 0.32, 0.9], [1, 0.32, 0.9]];
  for (const [dir, len, drop] of fr) {
    const L = h * len, ex = tx + dir * L * 0.95, ey = ty + L * drop * 0.6;
    const qx = tx + dir * L * 0.5, qy = ty - L * (0.35 - drop * 0.15);
    const wd = h * 0.13, wx = 0, wy = wd;
    s += path(`M${r1(tx)} ${r1(ty)}Q${r1(qx - wx)} ${r1(qy - wy)} ${r1(ex)} ${r1(ey)}Q${r1(qx + wx * 0.5)} ${r1(qy + wy * 0.9)} ${r1(tx)} ${r1(ty + 4)}Z`, 'green', 4);
    s += path(`M${r1(tx)} ${r1(ty)}Q${r1(qx)} ${r1(qy)} ${r1(ex)} ${r1(ey)}`, 'n', 2.5);
  }
  s += circ(tx, ty, h * 0.035, 'green', 4);
  if (o.dates !== false) for (const [dx, dy] of [[-0.05, 0.05], [0.02, 0.06], [-0.015, 0.09], [0.05, 0.04], [-0.08, 0.03]]) s += ell(tx + dx * h, ty + dy * h, h * 0.022, h * 0.03, 'brown', 3);
  return s;
}

// Achtzackiger Stern (Rub el Hizb)
const rubElHizb = (cx, cy, r, c1 = 'gold', c2 = 'teal', s) =>
  rect(cx - r * 0.707, cy - r * 0.707, r * 1.414, r * 1.414, 0, c1, s) + g(`rotate(45 ${r1(cx)} ${r1(cy)})`, rect(cx - r * 0.707, cy - r * 0.707, r * 1.414, r * 1.414, 0, c1, s)) + circ(cx, cy, r * 0.42, c2, s);

const heart = (cx, cy, w, c = 'rose', s) =>
  path(`M${r1(cx)} ${r1(cy + w * 0.42)}C${r1(cx - w * 0.75)} ${r1(cy - w * 0.05)} ${r1(cx - w * 0.45)} ${r1(cy - w * 0.62)} ${r1(cx)} ${r1(cy - w * 0.25)}C${r1(cx + w * 0.45)} ${r1(cy - w * 0.62)} ${r1(cx + w * 0.75)} ${r1(cy - w * 0.05)} ${r1(cx)} ${r1(cy + w * 0.42)}Z`, c, s);

// Dattel
const date = (x, y, w, rot = 0) => ell(x, y, w * 0.55, w * 0.3, 'brown', 3.5, rot) + path(`M${r1(x - w * 0.25)} ${r1(y - w * 0.08)}Q${r1(x)} ${r1(y - w * 0.18)} ${r1(x + w * 0.22)} ${r1(y - w * 0.1)}`, 'n', 2.5).replace('<path', `<path transform="rotate(${rot} ${r1(x)} ${r1(y)})"`);

// verstreute Sterne/Funkeln in einer Box, mit Sperrflächen
function scatter(seed, box, n, avoid = [], o = {}) {
  const rnd = rng(seed), placed = [];
  let s = '', tries = 0;
  const [bx, by, bw, bh] = box;
  const sizes = o.sizes || [10, 14, 18, 24];
  while (placed.length < n && tries < 4000) {
    tries++;
    const R = sizes[Math.floor(rnd() * sizes.length)];
    const x = bx + R + rnd() * (bw - 2 * R), y = by + R + rnd() * (bh - 2 * R);
    if (avoid.some(([ax, ay, aw, ah]) => x > ax - R && x < ax + aw + R && y > ay - R && y < ay + ah + R)) continue;
    if (placed.some(([px, py, pr]) => Math.hypot(px - x, py - y) < pr + R + (o.gap ?? 18))) continue;
    placed.push([x, y, R]);
    const k = rnd();
    if (o.only === 'dot' || (k < 0.18 && R < 14)) s += circ(x, y, R * 0.35, 'gold', 3);
    else if (o.only === 'sparkle' || k < 0.5) s += sparkle(x, y, R, 'gold', 3);
    else s += star(x, y, R, 'gold', 3.5, 5, 0.46, -90 + rnd() * 30);
  }
  return s;
}

// Hügel/Dünen-Band, das bis zum unteren Rand reicht
function hills(y, amp, waves, seed, c = 'green', x0 = 40, x1 = 780, bottom = 1000, s = 5) {
  const rnd = rng(seed);
  let d = `M${x0} ${bottom}L${x0} ${r1(y)}`;
  const seg = (x1 - x0) / waves;
  let cy = y;
  for (let i = 0; i < waves; i++) {
    const nx = x0 + seg * (i + 1), ny = y + (rnd() - 0.5) * amp;
    d += `Q${r1(x0 + seg * (i + 0.5))} ${r1(Math.min(cy, ny) - amp * (0.6 + rnd() * 0.6))} ${r1(nx)} ${r1(ny)}`;
    cy = ny;
  }
  d += `L${x1} ${bottom}Z`;
  return path(d, c, s);
}

// einfacher Busch/Baum (rund)
const bush = (x, by, w, c = 'green') =>
  circ(x - w * 0.28, by - w * 0.28, w * 0.3, c) + circ(x + w * 0.28, by - w * 0.28, w * 0.3, c) + circ(x, by - w * 0.48, w * 0.36, c);

module.exports = { r1, path, circ, ell, rect, line, poly, g, text, hollow, rng, star, starPts, sparkle, crescent, cloud, onion, archD, arch, finial, mosque, lantern, lanternRound, lanternTall, bunting, leaf, palm, rubElHizb, heart, date, scatter, hills, bush };
