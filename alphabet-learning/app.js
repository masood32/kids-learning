'use strict';

const CATEGORY_META = [
  { key: 'general',      label: 'Everyday A-Z',    sub: 'A for Apple, B for Ball...',  hue: 50 },
  { key: 'animals',      label: 'Animals',          sub: 'A for Alligator...',          hue: 140 },
  { key: 'fruits',       label: 'Fruits',           sub: 'A for Apple...',              hue: 20 },
  { key: 'flowers',      label: 'Flowers',          sub: 'A for Aster...',              hue: 320 },
  { key: 'vehicles',     label: 'Vehicles',         sub: 'A for Airplane...',           hue: 230 },
  { key: 'colorsShapes', label: 'Colors & Shapes',  sub: 'C for Circle, R for Red...',  hue: 190 },
  { key: 'numbers',      label: 'Numbers 0-30',     sub: 'Count and say each one',      hue: 80 },
  { key: 'tables',       label: 'Times Tables',     sub: '2× through 20× practice',     hue: 260 },
  { key: 'bodyParts',    label: 'Body Parts',       sub: 'Head, Eyes, Arms and more!',  hue: 10 },
  { key: 'arabic',       label: 'Arabic (العربية)', sub: 'ا for أسد, ب for بطة...',     hue: 172 },
  { key: 'urdu',         label: 'Urdu (اردو)',      sub: 'ا for انار, ب for بکری...',   hue: 295 },
  { key: 'hindi',   label: 'Hindi (हिन्दी)',  sub: 'Swar & Vyanjan',          hue: 345 },
  { key: 'bengali', label: 'Bengali (বাংলা)', sub: 'Sworborno & Bengonborno', hue: 108 },
  { key: 'fiveSenses',     label: 'Five Senses',    sub: 'See, Hear, Smell, Taste, Touch', hue: 65 },
  { key: 'weather',        label: 'Weather',         sub: 'Sunny, Rainy, Cloudy...',        hue: 210 },
  { key: 'dayNight',       label: 'Day & Night',     sub: 'Sun or Moon?',                   hue: 156 },
  { key: 'animalHabitats', label: 'Animal Habitats', sub: 'Who lives where?',               hue: 124 },
  { key: 'safetyRules',    label: 'Safety Rules',    sub: 'Stay safe out and about',         hue: 245 },
];

const RTL_CATEGORIES = ['arabic', 'urdu'];
const SCRIPT_CLASS = { arabic: 'script-arabic', urdu: 'script-urdu', hindi: 'script-hindi', bengali: 'script-bengali' };
const SPEECH_LANG = { arabic: 'ar', urdu: 'ur', hindi: 'hi-IN', bengali: 'bn-BD' };
const GROUPED_CATEGORIES = ['hindi', 'bengali'];

function styleFor(hue) {
  return {
    accent: `oklch(60% 0.13 ${hue})`,
    text: `oklch(35% 0.11 ${hue})`,
    bg: `oklch(95% 0.03 ${hue})`,
    border: `oklch(85% 0.06 ${hue})`,
    shadow: `oklch(48% 0.12 ${hue})`,
    stripeA: `oklch(90% 0.03 ${hue})`,
    stripeB: `oklch(85% 0.045 ${hue})`,
    shapeRadius: hue % 3 === 0 ? '50%' : (hue % 2 === 0 ? '18px' : '10px'),
  };
}

function styleVars(s) {
  return `--accent:${s.accent};--text:${s.text};--bg:${s.bg};--border:${s.border};` +
    `--shadow:${s.shadow};--stripe-a:${s.stripeA};--stripe-b:${s.stripeB};--shape-radius:${s.shapeRadius}`;
}

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const state = {
  screen: 'select',      // 'select' | 'tableSelect' | 'scriptGroupSelect' | 'learn'
  categoryKey: null,
  tableNum: null,
  scriptGroup: null,     // 'vowels' | 'consonants', for GROUPED_CATEGORIES
  activeIndex: null,     // open pop-up index, or null
};

const app = document.getElementById('app');

function setState(patch) {
  Object.assign(state, patch);
  render();
}

function getList() {
  const { categoryKey, tableNum, scriptGroup } = state;
  if (categoryKey === 'tables') {
    if (!tableNum) return [];
    return Array.from({ length: 30 }, (_, idx) => {
      const i = idx + 1;
      const result = tableNum * i;
      return { letter: `${tableNum} × ${i}`, word: `= ${result}`, emoji: '🧮', n: tableNum, i, result };
    });
  }
  if (GROUPED_CATEGORIES.includes(categoryKey)) {
    if (!scriptGroup) return [];
    return (window.ALPHABET_DATA[categoryKey] || {})[scriptGroup] || [];
  }
  return categoryKey ? window.ALPHABET_DATA[categoryKey] : [];
}

function activeMeta() {
  const meta = CATEGORY_META.find((c) => c.key === state.categoryKey) || CATEGORY_META[0];
  let label = meta.label;
  if (state.categoryKey === 'tables' && state.tableNum) {
    label = `${state.tableNum} Times Table`;
  } else if (GROUPED_CATEGORIES.includes(state.categoryKey) && state.scriptGroup) {
    label = `${meta.label} — ${state.scriptGroup === 'vowels' ? 'Vowels' : 'Consonants'}`;
  }
  return { label, style: styleFor(meta.hue) };
}

/* ---- Speech ---- */

function speakParts(parts, pauseMs, lang) {
  if (!window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const speakAt = (i) => {
    if (i >= parts.length) return;
    const utter = new SpeechSynthesisUtterance(parts[i]);
    utter.rate = 0.8;
    utter.pitch = 1.15;
    if (lang) utter.lang = lang;
    if (i < parts.length - 1) {
      utter.onend = () => setTimeout(() => speakAt(i + 1), pauseMs);
    }
    synth.speak(utter);
  };
  speakAt(0);
}

function speakEntry(entry) {
  if (!entry) return;
  const lang = SPEECH_LANG[state.categoryKey];
  if (state.categoryKey === 'numbers') {
    speakParts([entry.word], 0, lang);
  } else if (state.categoryKey === 'tables') {
    speakParts([`${entry.n} times ${entry.i}`, `${entry.result}`], 500, lang);
  } else if (state.categoryKey === 'bodyParts') {
    speakParts([entry.word], 0, lang);
  } else if (entry.tip) {
    speakParts([entry.word, entry.tip], 500, lang);
  } else {
    speakParts([entry.letter, entry.word], 650, lang);
  }
}

/* ---- Actions ---- */

function selectCategory(key) {
  if (key === 'tables') {
    setState({ screen: 'tableSelect', categoryKey: key, tableNum: null, activeIndex: null });
  } else if (GROUPED_CATEGORIES.includes(key)) {
    setState({ screen: 'scriptGroupSelect', categoryKey: key, scriptGroup: null, activeIndex: null });
  } else {
    setState({ screen: 'learn', categoryKey: key, activeIndex: null });
  }
}

function selectTable(n) {
  setState({ screen: 'learn', tableNum: n, activeIndex: null });
}

function selectScriptGroup(group) {
  setState({ screen: 'learn', scriptGroup: group, activeIndex: null });
}

function goBack() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (state.screen === 'learn' && state.categoryKey === 'tables') {
    setState({ screen: 'tableSelect', tableNum: null, activeIndex: null });
  } else if (state.screen === 'learn' && GROUPED_CATEGORIES.includes(state.categoryKey)) {
    setState({ screen: 'scriptGroupSelect', scriptGroup: null, activeIndex: null });
  } else if (state.screen === 'scriptGroupSelect') {
    setState({ screen: 'select', categoryKey: null, scriptGroup: null, activeIndex: null });
  } else {
    setState({ screen: 'select', categoryKey: null, tableNum: null, scriptGroup: null, activeIndex: null });
  }
}

function openLetter(index) {
  setState({ activeIndex: index });
  speakEntry(getList()[index]);
}

function openBodyPart(partId) {
  const index = (window.BODY_PARTS_DATA || []).findIndex((p) => p.id === partId);
  if (index >= 0) openLetter(index);
}

function closeModal() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  setState({ activeIndex: null });
}

function stepLetter(delta) {
  const list = getList();
  const next = (state.activeIndex + delta + list.length) % list.length;
  setState({ activeIndex: next });
  speakEntry(list[next]);
}

/* ---- Rendering ---- */

function googleImagesUrl(word) {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(word)}`;
}

function renderSelect() {
  const cards = CATEGORY_META.map((c) => `
    <button class="cat-card" data-action="select-category" data-key="${c.key}" style="${styleVars(styleFor(c.hue))}">
      <div class="shape"></div>
      <div class="label">${esc(c.label)}</div>
      <div class="sub">${esc(c.sub)}</div>
    </button>`).join('');
  return `
    <div class="screen">
      <div class="intro">
        <h1>What do you want to learn today?</h1>
        <p>Pick a topic, then tap a letter to see it, hear it, and watch it pop!</p>
      </div>
      <div class="cat-grid">${cards}</div>
    </div>`;
}

function renderTableSelect() {
  const s = activeMeta().style;
  const buttons = Array.from({ length: 19 }, (_, idx) => idx + 2).map((n) =>
    `<button class="table-btn" data-action="select-table" data-n="${n}" style="${styleVars(s)}">${n}</button>`
  ).join('');
  return `
    <div class="screen screen--table-select">
      <div class="top-row">
        <button class="pill-btn" data-action="back"><span class="arrow">&#8592;</span> Topics</button>
      </div>
      <div class="intro">
        <h1>Which table do you want to practice?</h1>
        <p>Pick a number from 2 to 20.</p>
      </div>
      <div class="table-grid">${buttons}</div>
    </div>`;
}

function renderScriptGroupSelect() {
  const meta = CATEGORY_META.find((c) => c.key === state.categoryKey) || CATEGORY_META[0];
  const s = styleFor(meta.hue);
  return `
    <div class="screen screen--table-select">
      <div class="top-row">
        <button class="pill-btn" data-action="back"><span class="arrow">&#8592;</span> Topics</button>
      </div>
      <div class="intro">
        <h1>${esc(meta.label)}</h1>
        <p>Vowels or consonants — which do you want to learn?</p>
      </div>
      <div class="group-grid">
        <button class="group-btn" data-action="select-group" data-group="vowels" style="${styleVars(s)}">Vowels</button>
        <button class="group-btn" data-action="select-group" data-group="consonants" style="${styleVars(s)}">Consonants</button>
      </div>
    </div>`;
}

function renderBodyParts() {
  const meta = activeMeta();
  const svg = window.buildBodySVG ? window.buildBodySVG() : '<p>Loading...</p>';
  return `
    <div class="learn">
      <div class="learn-header" style="${styleVars(meta.style)}">
        <button class="pill-btn" data-action="back"><span class="arrow">&#8592;</span> Topics</button>
        <div class="learn-title">🫀 ${esc(meta.label)}</div>
        <div class="progress-chip">Tap a part!</div>
      </div>
      <div class="body-diagram-wrap">${svg}</div>
    </div>`;
}

function renderLearn() {
  if (state.categoryKey === 'bodyParts') return renderBodyParts();
  const meta = activeMeta();
  const list = getList();
  const scriptCls = SCRIPT_CLASS[state.categoryKey] || '';
  const rtl = RTL_CATEGORIES.includes(state.categoryKey);
  const tiles = list.map((e, i) => `
    <button class="tile" data-action="open-letter" data-index="${i}" style="${styleVars(meta.style)}">
      <div class="emoji">${e.art || e.emoji}</div>
      <div class="letter">${esc(e.letter)}</div>
      <div class="word">${esc(e.word)}</div>
      ${e.wordTranslit ? `<div class="translit">${esc(e.wordTranslit)}</div>` : ''}
    </button>`).join('');
  const progress = list.length ? `${(state.activeIndex ?? 0) + 1} of ${list.length}` : '';
  return `
    <div class="learn">
      <div class="learn-header" style="${styleVars(meta.style)}">
        <button class="pill-btn" data-action="back"><span class="arrow">&#8592;</span> Topics</button>
        <div class="learn-title">${esc(meta.label)}</div>
        <div class="progress-chip">${progress}</div>
      </div>
      <div class="letter-grid ${scriptCls}"${rtl ? ' dir="rtl"' : ''}>${tiles}</div>
    </div>`;
}

function renderModal() {
  const list = getList();
  const e = list[state.activeIndex];
  if (!e) return '';
  const meta = activeMeta();
  const isNumbers = state.categoryKey === 'numbers';
  const isTables = state.categoryKey === 'tables';
  const isBody = state.categoryKey === 'bodyParts';
  const isSafety = state.categoryKey === 'safetyRules';
  const scriptCls = SCRIPT_CLASS[state.categoryKey] || '';
  const rtl = RTL_CATEGORIES.includes(state.categoryKey);

  let media;
  if (isBody) {
    media = `<div class="big-emoji" style="font-size:80px;line-height:1">${e.emoji}</div>`;
  } else if (!isNumbers && !isTables && !isSafety) {
    media = `<a class="image-slot" href="${googleImagesUrl(e.word)}" target="_blank" rel="noopener noreferrer" title="See photos of ${esc(e.word)}">
           <div class="big-emoji">${e.art || e.emoji}</div>
           <div class="hint">Tap to see a photo of ${esc(e.word)}</div>
         </a>`;
  } else if (isNumbers) {
    const count = parseInt(e.letter, 10);
    const dots = Array.from({ length: count }, () => '<div class="dot"></div>').join('');
    media = `<div class="big-emoji">${e.art || e.emoji}</div>${count ? `<div class="dots">${dots}</div>` : ''}`;
  } else {
    media = `<div class="big-emoji">${e.emoji}</div>`;
  }

  return `
    <div class="overlay" data-action="close-modal">
      <div class="modal-card ${scriptCls}" data-action="noop"${rtl ? ' dir="rtl"' : ''} style="${styleVars(meta.style)}">
        <button class="modal-close" data-action="close-modal" aria-label="Close">&times;</button>
        <div class="modal-letter">${esc(e.letter)}</div>
        ${e.letterName ? `<div class="modal-letter-translit">${esc(e.letterName)}</div>` : ''}
        <div class="modal-media">${media}</div>
        <div class="modal-word">${esc(e.word)}</div>
        ${e.wordTranslit ? `<div class="modal-word-translit">${esc(e.wordTranslit)}</div>` : ''}
        ${e.tip ? `<div class="modal-tip">${esc(e.tip)}</div>` : ''}
        <button class="play-btn" data-action="replay">Play sound</button>
        <div class="modal-nav">
          <button class="nav-btn" data-action="prev" aria-label="Previous">&#8592;</button>
          <div class="nav-progress">${state.activeIndex + 1} of ${list.length}</div>
          <button class="nav-btn" data-action="next" aria-label="Next">&#8594;</button>
        </div>
      </div>
    </div>`;
}

function render() {
  let html;
  if (state.screen === 'select') html = renderSelect();
  else if (state.screen === 'tableSelect') html = renderTableSelect();
  else if (state.screen === 'scriptGroupSelect') html = renderScriptGroupSelect();
  else html = renderLearn();
  if (state.activeIndex !== null) html += renderModal();
  app.innerHTML = html;
}

/* ---- Events ---- */

app.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  switch (el.dataset.action) {
    case 'noop': return;
    case 'select-category': return selectCategory(el.dataset.key);
    case 'select-table': return selectTable(Number(el.dataset.n));
    case 'select-group': return selectScriptGroup(el.dataset.group);
    case 'back': return goBack();
    case 'open-letter': return openLetter(Number(el.dataset.index));
    case 'open-body-part': return openBodyPart(el.dataset.partId);
    case 'close-modal': return closeModal();
    case 'replay': return speakEntry(getList()[state.activeIndex]);
    case 'prev': return stepLetter(-1);
    case 'next': return stepLetter(1);
  }
});

window.addEventListener('keydown', (ev) => {
  if (state.activeIndex === null) return;
  if (ev.key === 'ArrowRight') stepLetter(1);
  else if (ev.key === 'ArrowLeft') stepLetter(-1);
  else if (ev.key === 'Escape') closeModal();
});

render();
