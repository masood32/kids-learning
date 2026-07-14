// Distinct SVG illustrations for entries that shared the same emoji, keyed by word.
// Loaded before alphabet-data.js, which attaches these to the matching entries.
(function () {
  'use strict';

  const wrap = (inner) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  // deterministic golden-angle scatter (texture dots)
  function dots(n, spreadX, spreadY, r, fill, cx, cy) {
    let out = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2.399963;
      const d = Math.sqrt((i + 0.5) / n);
      out += `<circle cx="${(cx + Math.cos(a) * d * spreadX).toFixed(1)}" cy="${(cy + Math.sin(a) * d * spreadY).toFixed(1)}" r="${r}" fill="${fill}"/>`;
    }
    return out;
  }

  const wheel = (x, y, r) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#37474f"/><circle cx="${x}" cy="${y}" r="${(r * 0.45).toFixed(1)}" fill="#b0bec5"/>`;

  /* ---- Fruits ---- */

  const raspBerries = [[32, 25], [25, 29], [39, 29], [22, 35], [32, 32], [42, 35], [26, 41], [38, 41], [32, 45]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#c2185b"/><circle cx="${x - 1.3}" cy="${y - 1.3}" r="1.2" fill="#e91e63"/>`)
    .join('');

  const fruits = {
    'Fig': wrap(
      `<path d="M32 14 C33 20 40 22 44 28 C48 34 46 44 32 44 C18 44 16 34 20 28 C24 22 31 20 32 14 Z" fill="#8e4a9e"/>` +
      `<ellipse cx="32" cy="35" rx="8" ry="6" fill="#b085c9"/>` +
      `<path d="M32 14 L32 8" stroke="#7cb342" stroke-width="2.5" stroke-linecap="round"/>`),

    'Date': wrap(
      `<ellipse cx="32" cy="34" rx="10" ry="16" fill="#8d5524"/>` +
      `<ellipse cx="28" cy="28" rx="3" ry="7" fill="#a9743f"/>` +
      `<path d="M27 23 C26 30 26 40 28 46 M37 23 C38 30 38 40 36 46" stroke="#6d4c41" stroke-width="1.2" fill="none"/>` +
      `<ellipse cx="32" cy="18" rx="3.2" ry="2.2" fill="#5d4037"/>`),

    'Ice apple': wrap(
      `<path d="M14 38 C14 48 50 48 50 38 L46 31 L18 31 Z" fill="#795548"/>` +
      `<circle cx="23" cy="30" r="8" fill="#eaf6f9" stroke="#b8dce8" stroke-width="1.5"/>` +
      `<circle cx="41" cy="30" r="8" fill="#eaf6f9" stroke="#b8dce8" stroke-width="1.5"/>` +
      `<circle cx="32" cy="25" r="9" fill="#f3fafc" stroke="#b8dce8" stroke-width="1.5"/>` +
      `<ellipse cx="29" cy="21" rx="2.5" ry="1.8" fill="#ffffff"/>`),

    'Jackfruit': wrap(
      `<ellipse cx="32" cy="35" rx="15" ry="18" fill="#c0ca33"/>` +
      dots(56, 12, 15, 0.9, '#9e9d24', 32, 35) +
      `<path d="M32 17 L32 10" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>`),

    'Ximenia': wrap(
      `<path d="M30 12 C30 18 27 25 26 28 M30 12 C34 18 38 22 39 25" stroke="#6d4c41" stroke-width="2" fill="none" stroke-linecap="round"/>` +
      `<ellipse cx="20" cy="19" rx="6" ry="3" fill="#66bb6a" transform="rotate(-25 20 19)"/>` +
      `<ellipse cx="45" cy="17" rx="6" ry="3" fill="#66bb6a" transform="rotate(20 45 17)"/>` +
      `<ellipse cx="26" cy="37" rx="7" ry="9" fill="#f57c00"/>` +
      `<ellipse cx="39" cy="33" rx="6" ry="8" fill="#fb8c00"/>` +
      `<ellipse cx="23.5" cy="33" rx="2" ry="3" fill="#ffb74d"/>`),

    'Yellow passionfruit': wrap(
      `<circle cx="23" cy="35" r="11" fill="#fbc02d"/>` +
      `<ellipse cx="19" cy="30" rx="3.5" ry="2.5" fill="#fdd835"/>` +
      `<circle cx="43" cy="30" r="10" fill="#fdd835"/>` +
      `<circle cx="43" cy="30" r="8" fill="#fffde7"/>` +
      `<circle cx="43" cy="30" r="6" fill="#f9a825"/>` +
      dots(8, 3.5, 3.5, 1, '#3e2723', 43, 30)),

    'Tangerine': wrap(
      `<ellipse cx="32" cy="36" rx="14" ry="11" fill="#f57c00"/>` +
      `<ellipse cx="27" cy="31" rx="4" ry="3" fill="#ffb74d"/>` +
      `<circle cx="32" cy="25" r="2" fill="#795548"/>` +
      `<path d="M34 23 C38 16 44 15 48 17 C45 22 39 25 34 23 Z" fill="#66bb6a"/>`),

    'Ugli fruit': wrap(
      `<path d="M20 28 C18 22 24 18 28 20 C30 16 36 16 38 20 C44 18 48 24 45 28 C50 32 47 40 42 42 C40 47 28 48 25 43 C18 42 16 33 20 28 Z" fill="#cddc39"/>` +
      `<circle cx="26" cy="30" r="2" fill="#afb42b"/><circle cx="38" cy="27" r="1.6" fill="#afb42b"/>` +
      `<circle cx="34" cy="38" r="2.2" fill="#afb42b"/><circle cx="25" cy="38" r="1.4" fill="#afb42b"/>` +
      `<circle cx="32" cy="17" r="1.8" fill="#8d6e63"/>`),

    'Quince': wrap(
      `<path d="M32 18 C36 18 42 22 43 30 C44 38 40 46 32 46 C24 46 20 38 21 30 C22 22 28 18 32 18 Z" fill="#f9c22e"/>` +
      `<ellipse cx="38" cy="34" rx="4" ry="6" fill="#f0a500"/>` +
      `<path d="M32 18 L32 11" stroke="#795548" stroke-width="2.5" stroke-linecap="round"/>` +
      `<path d="M32 13 C36 8 42 8 45 10 C42 15 36 16 32 13 Z" fill="#7cb342"/>`),

    'Raspberry': wrap(
      `<path d="M32 20 L32 13" stroke="#66bb6a" stroke-width="2.5" stroke-linecap="round"/>` +
      `<path d="M25 22 C28 18 36 18 39 22 C36 24 28 24 25 22 Z" fill="#66bb6a"/>` +
      raspBerries),

    'Vanilla bean': wrap(
      `<path d="M18 10 C16 26 18 42 24 52" stroke="#4e342e" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<path d="M28 9 C26 26 28 43 34 53" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<path d="M38 11 C37 26 39 41 44 50" stroke="#4e342e" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<g transform="translate(50 14)">` +
      ['0', '72', '144', '216', '288'].map((a) => `<ellipse cx="0" cy="-4.5" rx="2.6" ry="4.5" fill="#fffde7" transform="rotate(${a})"/>`).join('') +
      `<circle r="2" fill="#fdd835"/></g>`),
  };

  /* ---- Vehicles ---- */

  const ground = `<path d="M6 53 H58" stroke="#d7cfc0" stroke-width="2" stroke-linecap="round"/>`;

  const vehicles = {
    'Limousine': wrap(ground +
      `<path d="M6 40 L8 34 C8 32 10 31 12 31 L20 31 L24 26 C25 25 26 25 34 25 L40 25 C42 25 43 26 44 27 L48 31 L54 32 C57 33 58 35 58 37 L58 42 C58 44 56 45 54 45 L10 45 C8 45 6 44 6 42 Z" fill="#263238"/>` +
      `<rect x="26" y="27" width="5" height="4" rx="1" fill="#90caf9"/><rect x="33" y="27" width="5" height="4" rx="1" fill="#90caf9"/>` +
      `<rect x="40" y="27" width="5" height="4" rx="1" fill="#90caf9"/>` +
      `<path d="M7 38 H57" stroke="#546e7a" stroke-width="1"/>` +
      wheel(15, 46, 5.5) + wheel(48, 46, 5.5)),

    'Off-road truck': wrap(ground +
      `<path d="M8 40 L8 33 L26 33 L26 26 C26 25 27 24 28 24 L38 24 C40 24 41 25 42 27 L45 33 L56 34 L56 40 C56 41 55 42 54 42 L10 42 C9 42 8 41 8 40 Z" fill="#5d7a3a"/>` +
      `<path d="M29 26 L37 26 L40 32 L29 32 Z" fill="#b3e5fc"/>` +
      `<rect x="4" y="36" width="5" height="4" rx="1" fill="#37474f"/>` +
      wheel(17, 44, 7) + wheel(47, 44, 7)),

    'Xtreme 4x4': wrap(
      `<path d="M18 42 L32 34 L46 42" stroke="#37474f" stroke-width="2.5" fill="none"/>` +
      `<path d="M10 32 L14 28 L24 27 L28 22 C29 21 30 21 36 21 L40 21 C42 21 43 22 44 24 L46 27 L54 29 L56 32 L54 35 L10 35 Z" fill="#e53935"/>` +
      `<path d="M30 23 L39 23 L41 27 L30 27 Z" fill="#b3e5fc"/>` +
      wheel(18, 42, 9.5) + wheel(46, 42, 9.5)),

    'Ice cream truck': wrap(ground +
      `<circle cx="24" cy="15" r="3.5" fill="#f48fb1"/>` +
      `<path d="M21 17 L27 17 L24 23 Z" fill="#bf8756"/>` +
      `<path d="M8 26 C8 24 10 23 12 23 L40 23 L40 45 L8 45 Z" fill="#fff8f0"/>` +
      `<path d="M40 28 L50 28 C52 28 53 29 54 31 L56 36 L56 43 C56 44 55 45 54 45 L40 45 Z" fill="#fff8f0"/>` +
      `<path d="M12 29 H28 L27 25 H13 Z" fill="#f06292"/>` +
      `<rect x="14" y="29" width="12" height="9" rx="1" fill="#81d4fa"/>` +
      `<path d="M42 30 L48 30 L51 35 L42 35 Z" fill="#81d4fa"/>` +
      `<rect x="8" y="39" width="48" height="3" fill="#f06292"/>` +
      wheel(16, 46, 5.5) + wheel(46, 46, 5.5)),

    'Excavator': wrap(ground +
      `<path d="M34 33 C42 26 48 26 52 32" stroke="#f9a825" stroke-width="5" fill="none" stroke-linecap="round"/>` +
      `<path d="M52 32 L58 34 L54 41 C51 40 50 37 50 35 Z" fill="#8d6e63"/>` +
      `<rect x="12" y="28" width="22" height="12" rx="2" fill="#fbc02d"/>` +
      `<rect x="14" y="19" width="11" height="11" rx="2" fill="#fdd835"/>` +
      `<rect x="16" y="21" width="7" height="6" rx="1" fill="#b3e5fc"/>` +
      `<rect x="13" y="40" width="27" height="9" rx="4.5" fill="#455a64"/>` +
      `<circle cx="19" cy="44.5" r="2.5" fill="#90a4ae"/><circle cx="26.5" cy="44.5" r="2.5" fill="#90a4ae"/><circle cx="34" cy="44.5" r="2.5" fill="#90a4ae"/>`),

    'Zamboni': wrap(
      `<rect x="4" y="49" width="56" height="5" rx="2.5" fill="#b3e5fc"/>` +
      `<rect x="38" y="22" width="14" height="20" rx="2" fill="#1e88e5"/>` +
      `<rect x="41" y="18" width="7" height="5" rx="1.5" fill="#37474f"/>` +
      `<rect x="8" y="30" width="34" height="14" rx="2" fill="#42a5f5"/>` +
      `<rect x="12" y="33" width="10" height="5" rx="1" fill="#90caf9"/>` +
      `<rect x="4" y="40" width="7" height="8" rx="2" fill="#546e7a"/>` +
      wheel(16, 46, 5) + wheel(42, 46, 5)),

    'Golf cart': wrap(ground +
      `<rect x="12" y="14" width="34" height="4" rx="2" fill="#78909c"/>` +
      `<path d="M15 18 L15 32 M43 18 L43 33" stroke="#90a4ae" stroke-width="2"/>` +
      `<rect x="14" y="22" width="4" height="11" rx="2" fill="#ff8a65"/>` +
      `<rect x="16" y="27" width="12" height="7" rx="2" fill="#ff8a65"/>` +
      `<path d="M36 33 L40 26" stroke="#546e7a" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="41" cy="25" r="2.2" fill="#546e7a"/>` +
      `<path d="M10 40 L10 36 C10 34 12 33 14 33 L40 33 C44 33 46 35 48 38 L52 39 L52 43 C52 44 51 45 50 45 L12 45 C10 45 10 43 10 42 Z" fill="#eceff1"/>` +
      wheel(18, 46, 5) + wheel(44, 46, 5)),

    'Quad bike': wrap(ground +
      `<rect x="26" y="23" width="12" height="6" rx="3" fill="#37474f"/>` +
      `<path d="M44 31 L48 22 M43 22 L53 22" stroke="#37474f" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
      `<path d="M12 36 L20 30 L28 28 L38 28 L44 32 L52 36 L48 41 L14 41 Z" fill="#e53935"/>` +
      wheel(17, 44, 7) + wheel(46, 44, 7)),
  };

  /* ---- Colors & Shapes ---- */

  const swatch = (fill, ring) => wrap(
    `<circle cx="32" cy="32" r="17" fill="${fill}"${ring ? ` stroke="${ring}" stroke-width="1.5"` : ''}/>` +
    `<ellipse cx="26" cy="25" rx="5" ry="3.5" fill="#ffffff" opacity="0.35" transform="rotate(-30 26 25)"/>`);

  const colorsShapes = {
    'Amber': swatch('#ffbf00'),
    'Blue': swatch('#2196f3'),
    'Emerald': swatch('#2ecc71'),
    'Fuchsia': swatch('#c2379b'),
    'Green': swatch('#43a047'),
    'Indigo': swatch('#4b0082'),
    'Jade': swatch('#00a86b'),
    'Khaki': swatch('#c3b091'),
    'Lavender': swatch('#b57edc'),
    'Magenta': swatch('#ff2ba6'),
    'Navy': swatch('#1a2a6c'),
    'Pink': swatch('#f48fb1'),
    'Red': swatch('#e53935'),
    'Teal': swatch('#00897b'),
    'Ultramarine': swatch('#2b4bd7'),
    'Violet': swatch('#8a2be2'),
    'White': swatch('#ffffff', '#cfc9bd'),
    'Xanadu': swatch('#738678'),
    'Yellow': swatch('#fdd835'),

    'Circle': wrap(`<circle cx="32" cy="32" r="15" fill="none" stroke="#ff7043" stroke-width="7"/>`),
    'Oval': wrap(`<ellipse cx="32" cy="32" rx="19" ry="12" fill="none" stroke="#26a69a" stroke-width="6"/>`),
    'Square': wrap(`<rect x="17" y="17" width="30" height="30" rx="4" fill="#5c6bc0"/>`),
    'Quadrilateral': wrap(`<path d="M22 20 L46 24 L42 44 L16 40 Z" fill="#ab47bc"/>`),
    'Diamond': wrap(
      `<path d="M32 14 L46 32 L32 50 L18 32 Z" fill="#29b6f6"/>` +
      `<path d="M32 14 L32 50 M18 32 H46" stroke="#81d4fa" stroke-width="1.5"/>`),
    'Heart': wrap(`<path d="M32 48 C20 38 14 30 16 23 C18 17 26 16 32 23 C38 16 46 17 48 23 C50 30 44 38 32 48 Z" fill="#e53935"/>`),
    'Zigzag': wrap(`<path d="M12 40 L22 24 L32 40 L42 24 L52 40" fill="none" stroke="#fbc02d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
  };

  /* ---- Everyday A-Z / Animals one-offs ---- */

  const general = {
    'Xylophone': wrap(
      `<path d="M20 18 L38 8" stroke="#a1887f" stroke-width="2" stroke-linecap="round"/><circle cx="39" cy="7.5" r="3" fill="#ec407a"/>` +
      `<path d="M44 18 L26 8" stroke="#a1887f" stroke-width="2" stroke-linecap="round"/><circle cx="25" cy="7.5" r="3" fill="#42a5f5"/>` +
      `<path d="M12 22 L52 22 L46 46 L18 46 Z" fill="#8d6e63"/>` +
      `<rect x="14" y="24" width="36" height="4.5" rx="2" fill="#e53935"/>` +
      `<rect x="15.5" y="29.5" width="33" height="4.5" rx="2" fill="#fb8c00"/>` +
      `<rect x="17" y="35" width="30" height="4.5" rx="2" fill="#fdd835"/>` +
      `<rect x="18.5" y="40.5" width="27" height="4.5" rx="2" fill="#43a047"/>`),
  };

  const animals = {
    'Newt': wrap(
      `<path d="M36 34 C46 32 52 36 58 30 C56 38 48 42 36 40 Z" fill="#f57c00"/>` +
      `<ellipse cx="26" cy="36" rx="12" ry="6.5" fill="#ef6c00"/>` +
      `<ellipse cx="26" cy="38.5" rx="9" ry="3" fill="#ffcc80"/>` +
      `<circle cx="13" cy="35" r="5.5" fill="#ef6c00"/>` +
      `<circle cx="11" cy="33.5" r="1.1" fill="#263238"/>` +
      `<path d="M20 41 L18 47 M31 41 L33 47" stroke="#ef6c00" stroke-width="2.5" stroke-linecap="round"/>` +
      `<circle cx="22" cy="33" r="1.2" fill="#d84315"/><circle cx="28" cy="34.5" r="1.2" fill="#d84315"/><circle cx="33" cy="33" r="1.2" fill="#d84315"/>`),
  };

  /* ---- Numbers 0-30: keycap badges ---- */

  const numberArt = (n) => wrap(
    `<rect x="12" y="12" width="40" height="40" rx="10" fill="#1e88e5"/>` +
    `<rect x="12" y="12" width="40" height="36" rx="10" fill="#42a5f5"/>` +
    `<text x="32" y="40" text-anchor="middle" font-family="'Baloo 2','Nunito',sans-serif" font-size="${String(n).length > 1 ? 21 : 25}" font-weight="800" fill="#ffffff">${n}</text>`);

  window.EXTRA_ART = { general, animals, fruits, vehicles, colorsShapes, numberArt };
})();
