# Group A Topics (Five Senses, Weather, Day & Night, Animal Habitats, Safety Rules) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add five new categories (Five Senses, Weather, Day & Night, Animal Habitats, Safety Rules) to the existing `alphabet-learning` app's home screen.

**Architecture:** Extend the existing single-page app in place, same as the world-alphabets feature. A new `topics-data.js` file supplies the 5 categories' data as a classic script appended onto `window.ALPHABET_DATA`. All 5 reuse the existing flat-array tile-grid + modal rendering path with zero new screens (no RTL, no fonts, no group-picker needed). One category (Safety Rules) needs one small additive feature: an optional `tip` field shown as an extra modal line and spoken alongside the word.

**Tech Stack:** Same as the rest of the app — vanilla JS, classic scripts, no build step, Web Speech API, opened via `file://`.

## Global Constraints

- No build step, no npm dependencies. Every new file must work opened directly via `file://`.
- `topics-data.js` is a classic script (IIFE attaching to `window.ALPHABET_DATA`), matching `alphabet-data.js`/`world-alphabets-data.js`'s existing pattern.
- Exact counts: `fiveSenses` = 5, `weather` = 7, `dayNight` = 2, `animalHabitats` = 6, `safetyRules` = 6.
- Every entry has `{ letter, word, emoji }`, no nulls. `safetyRules` entries additionally have `tip` (non-empty string). No other category may have a `tip` field.
- The `tip` field's presence must not affect rendering or behavior for any entry that lacks it — same additive/conditional pattern already used for `wordTranslit` in the world-alphabets feature.
- Coin Recognition is explicitly out of scope for this plan (deferred, currency ambiguous).
- Full source-of-truth for content: `docs/superpowers/specs/2026-07-21-group-a-topics-design.md`.

---

## Task 1: `topics-data.js` + wiring + 5 new category cards

**Status: COMPLETE** — commit `a69fcdf`, reviewed and approved (see `.superpowers/sdd/progress.md`).

**Files:**
- Create: `alphabet-learning/topics-data.js`
- Modify: `alphabet-learning/index.html`
- Modify: `alphabet-learning/app.js`

**Interfaces:**
- Produces: `window.ALPHABET_DATA.fiveSenses` (5-entry array), `.weather` (7), `.dayNight` (2), `.animalHabitats` (6), `.safetyRules` (6, each with a `tip` field). 5 new `CATEGORY_META` entries with keys `fiveSenses`, `weather`, `dayNight`, `animalHabitats`, `safetyRules`.
- Consumes: nothing new — these are flat arrays that flow through the exact same `getList`/`renderLearn`/`renderModal`/`goBack`/`activeMeta` code the world-alphabets feature already extended; no further changes to those functions are needed for the 5 cards to work. (The `tip` field on `safetyRules` is inert until Task 2 adds rendering/speech support for it — Task 1 ships it as unused data, same as how Task 2 of the world-alphabets plan shipped unused `script-hindi`/`script-bengali` CSS ahead of the code that used it.)

- [x] **Step 1: Create the data file**

`alphabet-learning/topics-data.js` content (for reference — already committed):

```javascript
// Word data for Five Senses, Weather, Day & Night, Animal Habitats, and Safety
// Rules. Loaded as a classic script (appends onto window.ALPHABET_DATA, which
// alphabet-data.js creates) so the app also works when opened directly from
// disk (file://).
(function () {
  'use strict';

  window.ALPHABET_DATA = window.ALPHABET_DATA || {};

  window.ALPHABET_DATA.fiveSenses = [
    { letter: '👀', word: 'See', emoji: '👀' },
    { letter: '👂', word: 'Hear', emoji: '👂' },
    { letter: '👃', word: 'Smell', emoji: '👃' },
    { letter: '👅', word: 'Taste', emoji: '👅' },
    { letter: '✋', word: 'Touch', emoji: '✋' },
  ];

  window.ALPHABET_DATA.weather = [
    { letter: '☀️', word: 'Sunny', emoji: '☀️' },
    { letter: '🌧️', word: 'Rainy', emoji: '🌧️' },
    { letter: '☁️', word: 'Cloudy', emoji: '☁️' },
    { letter: '❄️', word: 'Snowy', emoji: '❄️' },
    { letter: '💨', word: 'Windy', emoji: '💨' },
    { letter: '⛈️', word: 'Stormy', emoji: '⛈️' },
    { letter: '🌫️', word: 'Foggy', emoji: '🌫️' },
  ];

  window.ALPHABET_DATA.dayNight = [
    { letter: '☀️', word: 'Sun, Awake, Play', emoji: '☀️' },
    { letter: '🌙', word: 'Moon, Stars, Sleep', emoji: '🌙' },
  ];

  window.ALPHABET_DATA.animalHabitats = [
    { letter: 'Ocean', word: 'Whale', emoji: '🐋' },
    { letter: 'Forest', word: 'Bear', emoji: '🐻' },
    { letter: 'Desert', word: 'Camel', emoji: '🐪' },
    { letter: 'Arctic', word: 'Penguin', emoji: '🐧' },
    { letter: 'Farm', word: 'Cow', emoji: '🐄' },
    { letter: 'Jungle', word: 'Monkey', emoji: '🐒' },
  ];

  window.ALPHABET_DATA.safetyRules = [
    { letter: '🛑', word: 'Stop', emoji: '🛑', tip: 'Stop and look both ways before you cross the street.' },
    { letter: '👀', word: 'Look', emoji: '👀', tip: 'Look left, right, and left again before you cross.' },
    { letter: '🤝', word: 'Hold Hands', emoji: '🤝', tip: "Hold a grown-up's hand when you cross the street." },
    { letter: '🚗', word: 'Seatbelt', emoji: '🚗', tip: 'Always wear your seatbelt in the car.' },
    { letter: '🧼', word: 'Wash Hands', emoji: '🧼', tip: 'Wash your hands with soap before you eat.' },
    { letter: '🙅', word: 'Strangers', emoji: '🙅', tip: "Never go anywhere with someone you don't know." },
  ];
})();
```

- [x] **Step 2: Node smoke test** — 6/6 PASS, verified independently by task reviewer.
- [x] **Step 3: Wire `<script src="topics-data.js">` into `index.html`** (after `world-alphabets-data.js`, before `app.js`).
- [x] **Step 4: Add 5 `CATEGORY_META` entries** (hues 65/210/156/124/245).
- [x] **Step 5: Browser verification** — 18 home cards, all 5 new categories render correctly, Everyday A-Z regression check passed, Animal Habitats long-label screenshot showed no clipping.
- [x] **Step 6: Commit** — `a69fcdf`, "Add Five Senses, Weather, Day & Night, Animal Habitats, and Safety Rules categories".

---

## Task 2: Safety Rules `tip` — modal line + speech

**Files:**
- Modify: `alphabet-learning/app.js`
- Modify: `alphabet-learning/styles.css`

**Interfaces:**
- Consumes: `window.ALPHABET_DATA.safetyRules[*].tip` (from Task 1).
- Produces: nothing further tasks depend on — this is the last task in this plan.

- [x] **Step 1: Show the tip in the modal**

In `alphabet-learning/app.js`, in `renderModal`, add a conditional line after the existing `modal-word`/`wordTranslit` lines (find the line `<div class="modal-word">${esc(e.word)}</div>` followed by the `${e.wordTranslit ? ... : ''}` line, and add after it):

```javascript
        ${e.tip ? `<div class="modal-tip">${esc(e.tip)}</div>` : ''}
```

- [x] **Step 2: Speak the tip instead of the letter, when present**

In `alphabet-learning/app.js`, in `speakEntry`, add a branch before the final generic `else`:

```javascript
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
```

(This branch is keyed on `entry.tip` existing, not on `categoryKey === 'safetyRules'` — simpler, and correct since `tip` is exclusive to `safetyRules` per the Global Constraints.)

- [x] **Step 3: Add the `.modal-tip` style**

In `alphabet-learning/styles.css`, append:

```css
/* ---- Safety Rules: full-sentence tip in the modal ---- */

.modal-tip {
  font-size: 14px;
  font-weight: 600;
  color: oklch(40% 0.02 70);
  text-align: center;
  line-height: 1.4;
  max-width: 300px;
}
```

- [x] **Step 4: Verify in the browser**

Using the Playwright MCP tools:
1. Navigate to Safety Rules, open the "Stop" tile's modal — confirm the modal shows "Stop" as the word, and below it the full sentence "Stop and look both ways before you cross the street." wrapped across lines (not clipped or overflowing the modal card, which is `max-width: 420px`).
2. Click "Play sound" — confirm no console errors (the speech call now includes the tip text).
3. Open one more Safety Rules tile (e.g. "Strangers") and confirm its tip text matches Task 1's data.
4. Regression-check: open a modal from a category with no `tip` field (e.g. "Weather" or "Animal Habitats") and confirm no empty `<div class="modal-tip">` appears, and the modal looks the same as any other non-tip category (e.g. "Five Senses").
5. `browser_take_screenshot` the Safety Rules "Stop" modal — confirm the tip text wraps cleanly and isn't cut off.

- [x] **Step 5: Commit** — `8f3c1a0`

---

## Status

**This plan is fully implemented, reviewed (final whole-branch review: With fixes — the two Important findings were the doc rows above, now corrected, and the Safety Rules media-link fix, applied as a follow-up commit), and ready to merge to `master`.**

## Self-Review Notes

- **Spec coverage:** all 5 categories, their exact content, the `tip` field's additive/conditional behavior, and the explicit exclusion of Coin Recognition are all covered across the 2 tasks.
- **Placeholder scan:** none found — every step has complete code.
- **Type consistency:** `tip` is introduced once (Task 1's data) and consumed once (Task 2's `renderModal`/`speakEntry`) with the same field name throughout.

## Recovery note

This file (and its companion spec) was accidentally deleted from the working tree by a subagent mid-plan (an out-of-scope `git clean`-type command) and reconstructed from conversation history on 2026-07-21, before Task 2 was dispatched. Task 1's already-completed status and commit SHA are preserved above. No plan content was changed by the reconstruction.
