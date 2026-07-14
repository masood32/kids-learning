// Distinct SVG illustrations for the Flowers category, keyed by flower name.
// Loaded before alphabet-data.js, which attaches each drawing to its flower entry.
(function () {
  'use strict';

  const CX = 32, CY = 24; // flower head centre in the 64x64 viewBox

  const rot = (a, cy) => ` transform="rotate(${a} ${CX} ${cy})"`;

  // ring of rounded petals (ellipses) around the head centre
  function ring(n, dist, rx, ry, fill, o = {}) {
    const cy = o.cy ?? CY;
    const stroke = o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1}"` : '';
    let out = '';
    for (let i = 0; i < n; i++) {
      out += `<ellipse cx="${CX}" cy="${cy - dist}" rx="${rx}" ry="${ry}" fill="${fill}"${stroke}${rot((o.rot || 0) + (360 / n) * i, cy)}/>`;
    }
    return out;
  }

  // ring of pointed petals
  function rays(n, len, w, fill, o = {}) {
    const cy = o.cy ?? CY;
    const stroke = o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1}"` : '';
    let out = '';
    for (let i = 0; i < n; i++) {
      out += `<path d="M${CX} ${cy} Q${CX - w} ${cy - len * 0.55} ${CX} ${cy - len} Q${CX + w} ${cy - len * 0.55} ${CX} ${cy} Z" fill="${fill}"${stroke}${rot((o.rot || 0) + (360 / n) * i, cy)}/>`;
    }
    return out;
  }

  // petals at explicit angles (degrees, 0 = straight up)
  function petalsAt(angles, dist, rx, ry, fill, o = {}) {
    const cy = o.cy ?? CY;
    return angles.map((a) =>
      `<ellipse cx="${CX}" cy="${cy - dist}" rx="${rx}" ry="${ry}" fill="${fill}"${rot(a, cy)}/>`
    ).join('');
  }

  // deterministic golden-angle scatter (umbels, plumes, seed heads)
  function dots(n, spreadX, spreadY, r, fill, cx = CX, cy = CY) {
    let out = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2.399963;
      const d = Math.sqrt((i + 0.5) / n);
      out += `<circle cx="${(cx + Math.cos(a) * d * spreadX).toFixed(1)}" cy="${(cy + Math.sin(a) * d * spreadY).toFixed(1)}" r="${r}" fill="${fill}"/>`;
    }
    return out;
  }

  const disc = (r, fill, cy = CY) => `<circle cx="${CX}" cy="${cy}" r="${r}" fill="${fill}"/>`;

  // shared stem + leaf pair used by most upright flowers
  function stem() {
    return `<path d="M32 ${CY + 2} C33 38 31 48 32 60" stroke="#4a9b53" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<path d="M32 49 C27 44 21 43 16 45 C19 51 26 52 32 51 Z" fill="#5cb85c"/>` +
      `<path d="M32 43 C37 38 43 37 48 39 C45 45 38 46 32 45 Z" fill="#6ec471"/>`;
  }

  // small trumpet-shaped bloom (freesia)
  function funnel(x, y, a, s, cup, mouth) {
    return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` +
      `<path d="M0 2 C-5 -2 -6 -7 -5 -11 C-2 -9 2 -9 5 -11 C6 -7 5 -2 0 2 Z" fill="${cup}"/>` +
      `<ellipse cx="0" cy="-10" rx="4.5" ry="2.2" fill="${mouth}"/></g>`;
  }

  // tiny four-petal floret (kalanchoe clusters)
  function floret(x, y, s, fill) {
    let petals = '';
    for (const a of [0, 90, 180, 270]) {
      petals += `<ellipse cx="0" cy="-3.2" rx="2.2" ry="3.2" fill="${fill}" transform="rotate(${a})"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${petals}<circle r="1.3" fill="#ffd54f"/></g>`;
  }

  const wrap = (inner) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  window.FLOWER_ART = {
    'Aster': wrap(stem() +
      rays(18, 17, 3.5, '#7e57c2') + rays(18, 13, 3, '#9575cd', { rot: 10 }) +
      disc(4.5, '#fdd835')),

    'Begonia': wrap(stem() +
      ring(7, 8, 7, 8, '#ff7043') + ring(6, 4.5, 5.5, 6.5, '#ff8a65', { rot: 26 }) +
      ring(5, 2, 4, 5, '#ffab91', { rot: 50 }) + disc(2.2, '#ffccbc')),

    'Carnation': wrap(stem() +
      rays(14, 15, 5, '#ec407a') + rays(12, 11, 4.5, '#f06292', { rot: 13 }) +
      rays(9, 7, 4, '#f48fb1', { rot: 27 })),

    'Daisy': wrap(stem() +
      ring(12, 12, 4, 8.5, '#ffffff', { stroke: '#e2ddd0' }) +
      disc(5.5, '#ffc93c') + disc(3, '#f0a500')),

    'Edelweiss': wrap(stem() +
      rays(9, 17, 3.2, '#fdfdf4', { stroke: '#d8d4c4' }) +
      dots(9, 4.5, 4.5, 1.7, '#e6c94c')),

    'Freesia': wrap(
      `<path d="M32 60 C32 48 30 39 26 32 C23 27 20 24 17 23" stroke="#4a9b53" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
      `<path d="M32 58 C38 52 40 44 38 36" stroke="#5cb85c" stroke-width="2.2" fill="none" stroke-linecap="round"/>` +
      `<path d="M17 23 L15 19 M17 23 L23 16 M17 23 L30 15" stroke="#7cb342" stroke-width="1.2" fill="none"/>` +
      funnel(15, 17, -30, 1, '#fdd835', '#f9a825') +
      funnel(23, 13, -8, 0.95, '#fdd835', '#f9a825') +
      funnel(31, 12, 12, 0.85, '#ffe57f', '#fbc02d') +
      `<ellipse cx="38" cy="15" rx="2" ry="3.2" fill="#aed581" transform="rotate(25 38 15)"/>`),

    'Gardenia': wrap(stem() +
      ring(8, 9, 6.5, 8, '#fffdf3', { stroke: '#e7e0c8' }) +
      ring(6, 5, 5.2, 6.5, '#fbf6e2', { stroke: '#e7e0c8', rot: 25 }) +
      disc(3, '#f1e8c8')),

    'Hibiscus': wrap(stem() +
      ring(5, 8, 8.5, 10, '#e53935') + disc(3.5, '#8e1b1b') +
      `<path d="M32 ${CY} L43 ${CY - 13}" stroke="#c62828" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="41" cy="12" r="1.3" fill="#fdd835"/><circle cx="43" cy="9.5" r="1.3" fill="#fdd835"/>` +
      `<circle cx="44.5" cy="12" r="1.3" fill="#fdd835"/><circle cx="42.5" cy="14" r="1.3" fill="#fdd835"/>`),

    'Iris': wrap(stem() +
      ring(3, 10, 5, 8.5, '#7e57c2') +
      ring(3, 9, 5, 8.5, '#5e35b1', { rot: 60 }) +
      ring(3, 9, 1.4, 4, '#fdd835', { rot: 60 }) +
      disc(2.5, '#673ab7')),

    'Jasmine': wrap(stem() +
      ring(6, 8, 4, 7, '#ffffff', { stroke: '#e2ddd0' }) + disc(2.4, '#f3d34a') +
      `<ellipse cx="43" cy="16" rx="2.5" ry="4" fill="#ffffff" stroke="#e2ddd0" transform="rotate(30 43 16)"/>`),

    'Kalanchoe': wrap(stem() +
      floret(32, 14, 1.15, '#ff5252') + floret(24, 20, 1.1, '#ff6e6e') +
      floret(40, 20, 1.1, '#ff6e6e') + floret(28, 27, 1, '#ff5252') +
      floret(37, 27, 1, '#e53935')),

    'Lily': wrap(stem() +
      rays(6, 18, 6.5, '#f48fb1') + rays(6, 12, 2.2, '#fce4ec') +
      dots(8, 7, 7, 0.7, '#ad1457') +
      `<path d="M32 24 L27 14 M32 24 L32 12 M32 24 L37 14" stroke="#f8bbd0" stroke-width="1.2" fill="none"/>` +
      `<ellipse cx="27" cy="13.5" rx="1.8" ry="1" fill="#8d6e63"/><ellipse cx="32" cy="11.5" rx="1.8" ry="1" fill="#8d6e63"/>` +
      `<ellipse cx="37" cy="13.5" rx="1.8" ry="1" fill="#8d6e63"/>`),

    'Marigold': wrap(stem() +
      rays(15, 15, 4.5, '#ef6c00') + rays(12, 11, 4, '#f57c00', { rot: 12 }) +
      rays(9, 7, 3.5, '#ff9800', { rot: 24 }) + disc(2.5, '#e65100')),

    'Narcissus': wrap(stem() +
      ring(6, 10, 5, 8, '#fffdf0', { stroke: '#e7e0c8' }) +
      `<circle cx="${CX}" cy="${CY}" r="5.5" fill="#ffa726" stroke="#fb8c00" stroke-width="1.5"/>` +
      disc(2.8, '#f57c00')),

    'Orchid': wrap(stem() +
      petalsAt([0], 11, 4.5, 9, '#ec407a') +
      petalsAt([-35, 35], 9, 5.5, 9, '#e91e63') +
      petalsAt([-105, 105], 8, 5, 8.5, '#f06292') +
      `<ellipse cx="${CX}" cy="${CY + 8}" rx="7.5" ry="5.5" fill="#ad1457"/>` +
      `<ellipse cx="${CX}" cy="${CY + 6}" rx="4" ry="3" fill="#d81b60"/>` +
      disc(2.2, '#ffd54f', CY + 3) +
      `<circle cx="28" cy="${CY + 9}" r="0.9" fill="#f8bbd0"/><circle cx="36" cy="${CY + 9}" r="0.9" fill="#f8bbd0"/>`),

    'Peony': wrap(stem() +
      ring(8, 9, 8.5, 9.5, '#f06292') + ring(7, 5.5, 7, 8, '#f48fb1', { rot: 22 }) +
      ring(6, 2.5, 5, 6, '#f8bbd0', { rot: 45 }) + disc(3, '#fce4ec') +
      dots(5, 2.5, 2.5, 0.8, '#f06292')),

    "Queen Anne's Lace": wrap(stem() +
      `<path d="M32 30 L20 20 M32 30 L26 17 M32 30 L32 15 M32 30 L38 17 M32 30 L44 20" stroke="#9ccc65" stroke-width="1.2" fill="none"/>` +
      dots(34, 14, 5, 1.4, '#fbfaf0', 32, 17) +
      dots(8, 9, 3, 1.1, '#eee9d6', 32, 17)),

    'Rose': wrap(stem() +
      ring(6, 6.5, 7, 8, '#c62828') + ring(5, 3.5, 5.5, 6.5, '#d32f2f', { rot: 36 }) +
      disc(5.5, '#e53935') +
      `<path d="M32 24 m0 -3.5 a3.5 3.5 0 1 1 -3.5 3.5 a2.3 2.3 0 1 1 2.3 -2.3 a1.2 1.2 0 1 1 -1.2 1.2" fill="none" stroke="#b71c1c" stroke-width="1.4" stroke-linecap="round"/>`),

    'Sunflower': wrap(stem() +
      rays(16, 18, 4.5, '#f9a825') + rays(16, 14, 4, '#fbc02d', { rot: 11 }) +
      disc(8, '#6d4c41') + dots(20, 5.5, 5.5, 0.8, '#4e342e')),

    'Tulip': wrap(
      `<path d="M32 30 L32 60" stroke="#4a9b53" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M32 58 C26 52 24 44 26 36 C30 42 32 48 32 54 Z" fill="#5cb85c"/>` +
      `<path d="M32 58 C38 52 40 44 38 36 C34 42 32 48 32 54 Z" fill="#6ec471"/>` +
      `<path d="M22 17 C21 26 25 33 32 34 C39 33 43 26 42 17 C38 22 36 22 32 15 C28 22 26 22 22 17 Z" fill="#e91e63"/>` +
      `<path d="M27 18 C27 25 29 31 32 33 C35 31 37 25 37 18 C35 22 29 22 27 18 Z" fill="#f06292"/>`),

    'Ursinia': wrap(stem() +
      rays(12, 14, 4.2, '#ff9130') + rays(12, 10.5, 3.6, '#ffa74d', { rot: 15 }) +
      disc(4, '#d84315') + disc(2, '#bf360c')),

    'Violet': wrap(stem() +
      petalsAt([-115, 115, 180], 8.5, 5.5, 8, '#9575cd') +
      petalsAt([-38, 38], 8, 5, 7.5, '#7e57c2') +
      disc(2.6, '#fdd835') +
      `<path d="M32 27 L30 31 M32 27 L32 32 M32 27 L34 31" stroke="#ede7f6" stroke-width="1" fill="none"/>`),

    'Water lily': wrap(
      `<ellipse cx="33" cy="46" rx="17" ry="6.5" fill="#4caf50"/>` +
      `<path d="M33 46 L48 42" stroke="#388e3c" stroke-width="1.5"/>` +
      rays(11, 17, 5, '#f4a7c3', { cy: 30 }) + rays(9, 12, 4.2, '#fce4ec', { cy: 30, rot: 16 }) +
      disc(3.5, '#fdd835', 30)),

    'Xerophyllum': wrap(
      `<path d="M32 26 L32 60" stroke="#7cb342" stroke-width="2.5" stroke-linecap="round"/>` +
      `<path d="M32 60 C24 56 18 50 16 42" stroke="#8bc34a" stroke-width="2" fill="none" stroke-linecap="round"/>` +
      `<path d="M32 60 C40 56 46 50 48 42" stroke="#8bc34a" stroke-width="2" fill="none" stroke-linecap="round"/>` +
      dots(40, 7, 11, 1.5, '#fbfaf0', 32, 16)),

    'Yarrow': wrap(stem() +
      dots(28, 12, 4, 1.7, '#f7f3e2', 32, 18) +
      dots(6, 8, 2.5, 1, '#fdd835', 32, 18)),

    'Zinnia': wrap(stem() +
      ring(11, 11, 4.5, 6.5, '#d81b60') + ring(9, 7, 4, 5.5, '#ec407a', { rot: 16 }) +
      disc(3.8, '#f9a825') + dots(6, 2.3, 2.3, 0.7, '#fff176')),
  };
})();
