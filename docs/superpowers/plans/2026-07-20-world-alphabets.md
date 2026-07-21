# World Alphabets (Arabic, Urdu, Hindi, Bengali) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Arabic, Urdu, Hindi, and Bengali alphabet categories to the existing `alphabet-learning` app, as four new cards on the current "What do you want to learn today?" home screen.

**Architecture:** Extend the existing single-page app in place (`alphabet-learning/index.html` + `app.js` + `styles.css`) — no new folder, no build step, no server. A new `world-alphabets-data.js` file supplies the word lists and is loaded as a classic script that appends onto the same `window.ALPHABET_DATA` object `alphabet-data.js` already builds. Arabic/Urdu are flat letter lists (behave like the existing "Animals"/"Fruits" categories). Hindi/Bengali are split into Vowels/Consonants sub-groups behind a new picker screen that reuses the existing Times-Tables screen's state-machine pattern.

**Tech Stack:** Vanilla JS (no framework, no bundler), plain CSS custom properties, Web Speech API (`SpeechSynthesisUtterance`), Google Fonts. Opened directly from disk (`file://`), so no ES modules — everything is a classic script attaching to `window`.

## Global Constraints

- No build step, no npm dependencies. Every new file must work when `index.html` is opened directly via `file://`.
- Data files are classic scripts (IIFEs attaching to `window`), matching `alphabet-data.js`'s existing pattern — never use ESM `import`/`export`.
- Every letter entry has exactly these fields, no `null`s: `{ letter, letterName, word, wordTranslit, emoji }`. (`letterName` = Roman name of the letter, e.g. "Alif"; `wordTranslit` = Roman spelling of the example word.)
- Hindi vowel set is 12 (अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं) — `अः` (visarga) is deliberately excluded from v1 since it has no natural picture-word; adding it later is a small, isolated change if wanted.
- Bengali consonant set is the core 32 (ক–হ) — the 7 extra nukta/mark letters (ড় ঢ় য় ৎ ং ঃ ঁ) are deliberately out of scope for v1.
- Arabic and Urdu are RTL; Hindi and Bengali are LTR (Devanagari/Bengali scripts read left-to-right, only the Perso-Arabic scripts are RTL).
- Existing categories (Everyday A-Z, Animals, Fruits, Flowers, Vehicles, Colors & Shapes, Numbers, Times Tables, Body Parts) must keep working exactly as before — every template change must be additive/conditional, never remove or restructure existing markup paths.
- Full source-of-truth for every word/emoji choice: `docs/superpowers/specs/2026-07-20-world-alphabets-design.md`.

---

## Task 1: `world-alphabets-data.js` + wiring into `index.html`

**Files:**
- Create: `alphabet-learning/world-alphabets-data.js`
- Modify: `alphabet-learning/index.html`

**Interfaces:**
- Produces: `window.ALPHABET_DATA.arabic` (array, 28 entries), `window.ALPHABET_DATA.urdu` (array, 38 entries), `window.ALPHABET_DATA.hindi` (`{ vowels: [12], consonants: [33] }`), `window.ALPHABET_DATA.bengali` (`{ vowels: [11], consonants: [32] }`). Every entry shape: `{ letter, letterName, word, wordTranslit, emoji }`.
- Consumes: nothing (runs after `alphabet-data.js`, which must have already set `window.ALPHABET_DATA`).

- [x] **Step 1: Create the data file** (complete — see `alphabet-learning/world-alphabets-data.js`)
- [x] **Step 2: Run the Node smoke test to verify data shape/counts** (complete)
- [x] **Step 3: Wire the new script and fonts into `index.html`** (complete)
- [x] **Step 4: Verify the page loads cleanly in a real browser** (complete)
- [x] **Step 5: Commit** (complete — commit `f503adb`)

---

## Task 2: Arabic & Urdu cards (flat-list categories, RTL, transliteration, fonts, speech)

**Files:**
- Modify: `alphabet-learning/app.js`
- Modify: `alphabet-learning/styles.css`

- [x] All steps complete — commits `b8c77bd`, `02c9417` (RTL modal-nav chrome fix)

---

## Task 3: Hindi & Bengali cards (Vowels/Consonants group picker)

**Files:**
- Modify: `alphabet-learning/app.js`
- Modify: `alphabet-learning/styles.css`

- [x] All steps complete — commits `18ca753`, `4898612` (SPEECH_LANG locale fix)

---

## Task 4: Full visual QA pass across all 13 categories

- [x] Complete — no issues found, no commit needed.

---

## Status

**This plan is fully implemented, reviewed (final whole-branch review: Ready to merge — Yes), merged to `master`, and deployed.**

This file is preserved as a historical record of the implementation. See git history on `master` (commits `f503adb`..`4898612`) for the actual shipped code, and `docs/superpowers/specs/2026-07-20-world-alphabets-design.md` for the full content tables.

Note: this file, along with its companion spec, was accidentally deleted from the working tree by a subagent during the *next* feature's implementation (a `git clean`-type command run outside its task scope) and was reconstructed from conversation history on 2026-07-21. The reconstruction is a faithful reproduction of the original; no plan content was changed. Going forward, `docs/` is committed to git specifically to prevent this recurring.
