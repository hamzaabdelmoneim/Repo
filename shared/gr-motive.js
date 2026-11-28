// Gemeinsame Motive (Illustrationen) für alle Gender-Reveal-Vorlagen.
// Farben kommen aus den CSS-Variablen der Vorlage: --boy, --girl, --boy-soft, --girl-soft, --line, --ink, --leaf, --bear
// Nutzung: GR_MOTIVE[name]() liefert ein <svg>-String (viewBox 120×100).
(function () {
  const bear = 'var(--bear, #c9a37f)', bearIn = 'var(--bear-in, #ead3bb)', leaf = 'var(--leaf, #9db38f)';
  const star = (cx, cy, r, fill) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy - rr * Math.sin(a)).toFixed(1);
    }
    return `<path d="${d}Z" fill="${fill}"/>`;
  };
  const heart = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C-6 1 -9 -3 -6 -6 C-4 -8 -1 -7 0 -4 C1 -7 4 -8 6 -6 C9 -3 6 1 0 6Z" fill="${fill}"/>`;
  const flower = (x, y, r, fill) => {
    let p = '';
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; p += `<circle cx="${(x + r * Math.cos(a)).toFixed(1)}" cy="${(y + r * Math.sin(a)).toFixed(1)}" r="${r * .75}" fill="${fill}"/>`; }
    return p + `<circle cx="${x}" cy="${y}" r="${r * .6}" fill="#fff" opacity=".85"/>`;
  };

  window.GR_MOTIVE = {
    ballons: () => `<svg viewBox="0 0 120 100">
      <path d="M42 62 Q46 80 58 96" stroke="var(--line)" stroke-width="1.2" fill="none"/>
      <path d="M78 58 Q72 78 60 96" stroke="var(--line)" stroke-width="1.2" fill="none"/>
      <ellipse cx="40" cy="36" rx="22" ry="27" fill="var(--girl)"/><path d="M37 62 l3 -3 l3 3z" fill="var(--girl)"/>
      <ellipse cx="80" cy="32" rx="22" ry="27" fill="var(--boy)"/><path d="M77 58 l3 -3 l3 3z" fill="var(--boy)"/>
      <ellipse cx="32" cy="25" rx="5" ry="8" fill="#fff" opacity=".45" transform="rotate(-20 32 25)"/>
      <ellipse cx="72" cy="21" rx="5" ry="8" fill="#fff" opacity=".45" transform="rotate(-20 72 21)"/></svg>`,

    baer: () => `<svg viewBox="0 0 120 100">
      <circle cx="40" cy="22" r="11" fill="${bear}"/><circle cx="80" cy="22" r="11" fill="${bear}"/>
      <circle cx="40" cy="22" r="6" fill="${bearIn}"/><circle cx="80" cy="22" r="6" fill="${bearIn}"/>
      <ellipse cx="60" cy="44" rx="30" ry="27" fill="${bear}"/>
      <ellipse cx="60" cy="53" rx="13" ry="10" fill="${bearIn}"/>
      <ellipse cx="60" cy="48" rx="4.5" ry="3.2" fill="var(--ink)"/>
      <path d="M56 55 Q60 59 64 55" stroke="var(--ink)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <circle cx="48" cy="38" r="2.6" fill="var(--ink)"/><circle cx="72" cy="38" r="2.6" fill="var(--ink)"/>
      <circle cx="42" cy="48" r="4" fill="var(--girl)" opacity=".35"/><circle cx="78" cy="48" r="4" fill="var(--girl)" opacity=".35"/>
      <path d="M60 80 L44 72 L44 90 Z" fill="var(--boy)"/><path d="M60 80 L76 72 L76 90 Z" fill="var(--girl)"/>
      <circle cx="60" cy="81" r="4.5" fill="var(--ink)" opacity=".85"/></svg>`,

    sterne: () => `<svg viewBox="0 0 120 100">
      <path d="M58 14 A34 34 0 1 0 92 70 A27 27 0 1 1 58 14Z" fill="var(--line)" opacity=".9"/>
      ${star(86, 22, 9, 'var(--boy)')}${star(101, 44, 6, 'var(--girl)')}${star(24, 30, 7, 'var(--girl)')}
      ${star(16, 70, 5, 'var(--boy)')}${star(98, 82, 5, 'var(--boy)')}${star(74, 8, 4, 'var(--girl)')}
      <circle cx="36" cy="10" r="1.6" fill="var(--line)"/><circle cx="108" cy="22" r="1.4" fill="var(--line)"/><circle cx="30" cy="90" r="1.5" fill="var(--line)"/></svg>`,

    wolken: () => `<svg viewBox="0 0 120 100">
      <path d="M30 50 Q20 50 20 40 Q20 30 31 30 Q33 16 49 17 Q58 6 72 13 Q86 9 91 24 Q103 25 102 38 Q101 50 89 50 Z" fill="#fff" stroke="var(--line)" stroke-width="1.4"/>
      <path d="M44 50 V72" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/><path d="M60 50 V84" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/><path d="M76 50 V72" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/>
      ${heart(44, 76, 1.2, 'var(--boy)')}${heart(60, 88, 1.3, 'var(--line)')}${heart(76, 76, 1.2, 'var(--girl)')}</svg>`,

    blumen: () => `<svg viewBox="0 0 120 100">
      <path d="M60 98 Q58 70 46 46" stroke="${leaf}" stroke-width="1.8" fill="none"/><path d="M60 98 Q62 66 76 40" stroke="${leaf}" stroke-width="1.8" fill="none"/>
      <path d="M60 98 Q60 60 60 30" stroke="${leaf}" stroke-width="1.8" fill="none"/><path d="M60 98 Q50 84 30 76" stroke="${leaf}" stroke-width="1.6" fill="none"/><path d="M60 98 Q72 82 92 72" stroke="${leaf}" stroke-width="1.6" fill="none"/>
      <ellipse cx="52" cy="72" rx="6" ry="2.6" fill="${leaf}" transform="rotate(-35 52 72)"/><ellipse cx="68" cy="68" rx="6" ry="2.6" fill="${leaf}" transform="rotate(35 68 68)"/>
      <ellipse cx="56" cy="50" rx="5" ry="2.2" fill="${leaf}" transform="rotate(-50 56 50)"/>
      ${flower(46, 42, 6, 'var(--girl)')}${flower(76, 36, 6.5, 'var(--boy)')}${flower(60, 24, 5, 'var(--girl-soft)')}
      ${flower(30, 74, 4.5, 'var(--boy-soft)')}${flower(92, 70, 4.5, 'var(--girl)')}</svg>`,
  };
  window.GR_MOTIV_NAMEN = { ballons: 'Ballons', baer: 'Teddybär', sterne: 'Mond & Sterne', wolken: 'Wolke & Herzen', blumen: 'Wildblumen' };
})();
