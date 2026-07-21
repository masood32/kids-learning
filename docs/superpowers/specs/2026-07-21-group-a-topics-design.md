# Group A Topics: Five Senses, Weather, Day & Night, Animal Habitats, Safety Rules — Design Spec

Status: approved
Date: 2026-07-21

## Goal

Add five new categories to the existing `alphabet-learning` app's home screen, continuing the "Group A" batch from the research/roadmap discussion (full roadmap: letter tracing, phonics, math manipulatives, clock, coins, science topics, emotions game, safety rules, drawing canvas, music/rhythm, rewards system — decomposed into build-order groups; this spec covers only Group A, the categories that reuse the existing tile+modal pattern with no new interaction mechanics).

Coin Recognition was dropped from this batch (currency is ambiguous without knowing the user's region — deferred).

## Integration point

Extend `alphabet-learning/` in place, same as the world-alphabets work:

- New file `alphabet-learning/topics-data.js` — holds the 5 categories' data, attached onto `window.ALPHABET_DATA` (loaded after `alphabet-data.js`, order doesn't matter relative to `world-alphabets-data.js` since they touch different keys).
- `index.html`: one new `<script src="topics-data.js">` tag. No new fonts needed (all Latin/emoji content).
- `app.js`: 5 new `CATEGORY_META` entries. One small addition: an optional `tip` field on entries, rendered as an extra modal line and spoken alongside the word, when present. Everything else reuses the existing flat-array category code path unchanged (the same `getList` fallback that already serves `general`/`animals`/`arabic`/etc. serves these 5 with zero new branching, since none of them need RTL, translit, or the vowel/consonant group-picker).
- `styles.css`: one small addition for the `.modal-tip` line.

## Data shape

Existing shape `{ letter, word, emoji }` (same as `bodyParts`/`numbers`), plus one **new optional** field:

- `tip` (string, optional) — a full sentence shown as an extra line in the modal and spoken after the word. Only `safetyRules` entries use it. Its absence must not affect the other 4 categories or any existing category (same additive/conditional-rendering approach used for `wordTranslit` in the world-alphabets work).

For all 5 categories, `letter` is the tile's big glyph (usually the same emoji as `emoji`, matching the existing `bodyParts` convention) and `word` is the small label underneath — except **Animal Habitats**, where `letter` is the habitat name (e.g. "Ocean") and `word` is the representative animal (e.g. "Whale"), matching the existing precedent set by `tables` (`letter: "12 × 15"`, multi-character text in the big slot already works, unstyled, in production).

## New category cards

| key | label | sub | hue | count |
|---|---|---|---|---|
| `fiveSenses` | Five Senses | See, Hear, Smell, Taste, Touch | 65 | 5 |
| `weather` | Weather | Sunny, Rainy, Cloudy... | 210 | 7 |
| `dayNight` | Day & Night | Sun or Moon? | 156 | 2 |
| `animalHabitats` | Animal Habitats | Who lives where? | 124 | 6 |
| `safetyRules` | Safety Rules | Stay safe out and about | 245 | 6 |

## Full content

### Five Senses (5)
| letter | word | emoji |
|---|---|---|
| 👀 | See | 👀 |
| 👂 | Hear | 👂 |
| 👃 | Smell | 👃 |
| 👅 | Taste | 👅 |
| ✋ | Touch | ✋ |

### Weather (7)
| letter | word | emoji |
|---|---|---|
| ☀️ | Sunny | ☀️ |
| 🌧️ | Rainy | 🌧️ |
| ☁️ | Cloudy | ☁️ |
| ❄️ | Snowy | ❄️ |
| 💨 | Windy | 💨 |
| ⛈️ | Stormy | ⛈️ |
| 🌫️ | Foggy | 🌫️ |

### Day & Night (2)
| letter | word | emoji |
|---|---|---|
| ☀️ | Sun, Awake, Play | ☀️ |
| 🌙 | Moon, Stars, Sleep | 🌙 |

### Animal Habitats (6)
| letter | word | emoji |
|---|---|---|
| Ocean | Whale | 🐋 |
| Forest | Bear | 🐻 |
| Desert | Camel | 🐪 |
| Arctic | Penguin | 🐧 |
| Farm | Cow | 🐄 |
| Jungle | Monkey | 🐒 |

### Safety Rules (6) — every entry has a `tip`
| letter | word | emoji | tip |
|---|---|---|---|
| 🛑 | Stop | 🛑 | Stop and look both ways before you cross the street. |
| 👀 | Look | 👀 | Look left, right, and left again before you cross. |
| 🤝 | Hold Hands | 🤝 | Hold a grown-up's hand when you cross the street. |
| 🚗 | Seatbelt | 🚗 | Always wear your seatbelt in the car. |
| 🧼 | Wash Hands | 🧼 | Wash your hands with soap before you eat. |
| 🙅 | Strangers | 🙅 | Never go anywhere with someone you don't know. |

## Rendering changes

- `renderLearn`'s tile template: no change. `tip` only ever shows in the modal, so tiles render exactly as they do today for every category, including Safety Rules.
- `renderModal`: add a conditional line after `modal-word`, mirroring the `wordTranslit` pattern from the world-alphabets work:
  `${e.tip ? '<div class="modal-tip">' + esc(e.tip) + '</div>' : ''}`
- `speakEntry`: add a branch (or extend the default `else` branch) so that when `entry.tip` exists, speech reads `[entry.word, entry.tip]` instead of `[entry.letter, entry.word]` — the letter for Safety Rules tiles is a duplicate of the emoji, not worth speaking; the word + tip is what matters.

## Out of scope for this spec

- Coin Recognition (deferred, currency ambiguous).
- Groups B and C from the roadmap (letter tracing, phonics, math manipulatives, clock, emotions game, drawing canvas, music/rhythm, rewards system) — each gets its own brainstorm/spec/plan cycle later.
- Richer Animal Habitats content (multiple animals per habitat) — noted as a possible v2 in the earlier discussion, explicitly deferred in favor of the cheaper one-animal-per-habitat version.
