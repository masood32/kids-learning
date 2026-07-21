# World Alphabets: Arabic, Urdu, Hindi, Bengali — Design Spec

Status: shipped — merged to master 2026-07-20 (see `docs/superpowers/plans/2026-07-20-world-alphabets.md` for implementation status)
Date: 2026-07-20

## Goal

Add four new script/alphabet categories — Arabic, Urdu, Hindi, Bengali — as
cards on the existing `alphabet-learning` home screen ("What do you want to
learn today?"), alongside Everyday A-Z, Animals, Fruits, etc. Not a separate
app. One word + one emoji per letter (core alphabet only, not full translated
categories).

## Integration point

Extend the existing `alphabet-learning/` app in place — no new folder.

- `index.html`: add `<script src="world-alphabets-data.js">` and Google Fonts
  links for the four scripts.
- `app.js`: add 4 entries to `CATEGORY_META`, extend the screen state machine
  and `getList()`.
- New file `world-alphabets-data.js`: holds the Arabic/Urdu/Hindi/Bengali word
  lists, attached onto `window.ALPHABET_DATA` (same object the existing
  `alphabet-data.js` builds).
- `styles.css`: add a `.translit` line under tiles/modal word, and RTL-aware
  rules for Arabic/Urdu.

## Screen flow

- **Arabic, Urdu** — behave like a normal category (e.g. "Animals"): tapping
  the card goes straight to the learn grid (flat list, no sub-groups).
- **Hindi, Bengali** — tapping the card goes to a new **script group select**
  screen first ("Vowels" / "Consonants" — two big buttons, visually reusing
  the existing `tableSelect` screen layout), then the learn grid for that
  group. This mirrors how these two scripts are actually taught (स्वर/व्यंजन,
  স্বরবর্ণ/ব্যঞ্জনবর্ণ) and reuses the Times-Tables screen's existing
  "pick-then-learn" pattern rather than inventing a new one.

State machine: add `screen: 'scriptGroupSelect'` and `state.scriptGroup`
(`'vowels' | 'consonants'`), parallel to how `tableSelect`/`tableNum` already
work for Times Tables. `getList()` gains a branch: if `categoryKey` is
`hindi`/`bengali`, return `ALPHABET_DATA[categoryKey][state.scriptGroup]`;
if `arabic`/`urdu`, return `ALPHABET_DATA[categoryKey]` directly.

## Tile & modal changes

Every tile and the modal currently show `letter` (big) + `word` (small). Add
a third line, `translit` (Roman transliteration), shown under the native
word in every tile and in the modal, e.g.:

```
   بطة
  Batta
  (duck)
```

Data shape per entry: `{ letter, translit, word, wordTranslit, emoji }`.
(`translit` = Roman spelling of the letter name, `wordTranslit` = Roman
spelling of the word — both shown, native word stays primary/large.)

## RTL and fonts

- Arabic/Urdu learn screen, tiles, and modal get `dir="rtl"`.
- Font stack additions (Google Fonts, loaded alongside existing Baloo 2 /
  Nunito):
  - Arabic → `Noto Naskh Arabic`
  - Urdu → `Noto Nastaliq Urdu`
  - Hindi → `Baloo Bhaina 2` (Devanagari, same playful family as the Latin
    `Baloo 2` already used, for visual consistency)
  - Bengali → `Baloo Da 2` (Bengali, same family)
- UI chrome (headers, buttons, "Topics" back-button) stays in Baloo 2/Nunito
  in all cases — only the native letter/word text switches font.

## Speech

`speakEntry` gains a `lang` tag per category so the Web Speech API picks an
appropriate voice where the OS/browser has one installed (falls back to
default voice silently if not, same as today — no error handling needed):
Arabic → `ar`, Urdu → `ur`, Hindi → `hi-IN`, Bengali → `bn-BD`.

## New category cards

| key | label | sub | hue |
|---|---|---|---|
| `arabic` | Arabic (العربية) | 28 letters, ا for أسد... | 172 |
| `urdu` | Urdu (اردو) | 38 letters, ا for انار... | 295 |
| `hindi` | Hindi (हिन्दी) | Swar & Vyanjan | 345 |
| `bengali` | Bengali (বাংলা) | Sworborno & Bengonborno | 108 |

## Scope decisions on letter sets

A few letters in each script don't naturally *start* any common word (they
only occur mid-word) — this is true even in real school textbooks, which
handle it the same way: show the letter via a word that *contains* it, not
one that starts with it. Those are flagged `(contains)` in the tables below.
Please review these especially — they're the parts I'm least certain about
and where regional/school convention varies most.

- **Hindi**: kept all 13 traditional vowels + all 33 consonants (क–ह) — the
  standard classroom chart. `ङ`, `ञ` flagged `(contains)`. `अः` has no
  natural word at all (visarga is not a word-initial sound in spoken Hindi) —
  shown as symbol-only, no picture/word. Flag for your review: keep, or drop
  `अः` entirely?
- **Bengali**: scoped to the **core** 11 vowels + 32 consonants (ক–হ) — this
  is what's taught first in Bengali-medium schools. Deliberately **excluding**
  `ড় ঢ় য় ৎ ং ঃ ঁ` (7 extra marks/nukta-letters some wall-charts append to
  reach "50 বর্ণ") from v1 — they're introduced later and don't have natural
  kid picture-words either. Flag for your review: agree to exclude, or want
  them included anyway?
- **Urdu**: all 38 letters of the standard qaida order. `ڑ` `ھ` `ء` `ے`
  flagged `(contains)` — none of these are naturally word-initial in Urdu.
- **Arabic**: all 28 letters, all have genuine word-initial examples, no
  flags needed.

## Full word lists (for review)

### Arabic (28)

| Letter | Name (translit) | Word | Translit | Emoji |
|---|---|---|---|---|
| ا | Alif | أسد | Asad | 🦁 |
| ب | Ba | بطة | Batta | 🦆 |
| ت | Ta | تفاحة | Tuffaha | 🍎 |
| ث | Tha | ثعلب | Tha'lab | 🦊 |
| ج | Jim | جمل | Jamal | 🐪 |
| ح | Ha | حصان | Hisan | 🐴 |
| خ | Kha | خروف | Kharoof | 🐑 |
| د | Dal | دجاجة | Dajaja | 🐔 |
| ذ | Dhal | ذرة | Dhurah | 🌽 |
| ر | Ra | ريشة | Reesha | 🪶 |
| ز | Zay | زرافة | Zarafa | 🦒 |
| س | Seen | سمكة | Samaka | 🐟 |
| ش | Sheen | شمس | Shams | ☀️ |
| ص | Sad | صقر | Saqr | 🦅 |
| ض | Dad | ضفدع | Difda' | 🐸 |
| ط | Ta (emphatic) | طائرة | Ta'ira | ✈️ |
| ظ | Za | ظرف | Zarf | ✉️ |
| ع | Ayn | عصفور | Asfour | 🐦 |
| غ | Ghayn | غزال | Ghazal | 🦌 |
| ف | Fa | فيل | Feel | 🐘 |
| ق | Qaf | قطة | Qitta | 🐱 |
| ك | Kaf | كتاب | Kitab | 📖 |
| ل | Lam | ليمون | Laymoon | 🍋 |
| م | Meem | موز | Mawz | 🍌 |
| ن | Noon | نجمة | Najma | ⭐ |
| ه | Ha (light) | هاتف | Hatif | 📱 |
| و | Waw | وردة | Warda | 🌹 |
| ي | Ya | يد | Yad | ✋ |

### Urdu (38)

| Letter | Name | Word | Translit | Emoji | Note |
|---|---|---|---|---|---|
| ا | Alif | انار | Anaar | 🍎 | pomegranate, no exact emoji |
| ب | Be | بکری | Bakri | 🐐 | |
| پ | Pe | پتنگ | Patang | 🪁 | |
| ت | Te | تتلی | Titli | 🦋 | |
| ٹ | Tte | ٹماٹر | Tamatar | 🍅 | |
| ث | Se | ثمر | Samar | 🍇 | "fruit", generic |
| ج | Jeem | جہاز | Jahaz | 🚢 | |
| چ | Che | چڑیا | Chiraya | 🐦 | |
| ح | Bari He | حلوہ | Halwa | 🍮 | |
| خ | Khe | خرگوش | Khargosh | 🐰 | |
| د | Dal | دروازہ | Darwaza | 🚪 | |
| ڈ | Ddal | ڈول | Dol | 🪣 | |
| ذ | Zal | ذخیرہ | Zakheera | 📦 | "stock/treasure" |
| ر | Re | ریچھ | Reechh | 🐻 | |
| ڑ | Rre | پہاڑ | Pahaar | 🏔️ | (contains) — ڑ never word-initial |
| ز | Ze | زیبرا | Zebra | 🦓 | |
| ژ | Zhe | ژالہ | Zhala | ❄️ | "hail", rare letter/loanword |
| س | Seen | سیب | Seb | 🍎 | |
| ش | Sheen | شیر | Sher | 🦁 | |
| ص | Suad | صابن | Sabun | 🧼 | |
| ض | Zuad | ضیافت | Ziyafat | 🍽️ | "feast" |
| ط | Toe | طوطا | Tota | 🦜 | |
| ظ | Zoe | ظرف | Zarf | 🍲 | |
| ع | Ain | عینک | Ainak | 👓 | |
| غ | Ghain | غبارہ | Ghubara | 🎈 | |
| ف | Fe | فٹبال | Football | ⚽ | loanword |
| ق | Qaf | قلم | Qalam | 🖊️ | |
| ک | Kaf | کتاب | Kitab | 📖 | |
| گ | Gaf | گائے | Gaay | 🐄 | |
| ل | Laam | لومڑی | Lomri | 🦊 | |
| م | Meem | مچھلی | Machhli | 🐟 | |
| ن | Noon | نارنگی | Narangi | 🍊 | |
| و | Waao | ورزش | Warzish | 🏃 | "exercise" |
| ہ | Choti He | ہاتھی | Hathi | 🐘 | |
| ھ | Do-chashmi He | پھول | Phool | 🌸 | (contains) — only used in digraphs |
| ء | Hamza | مسئلہ | Mas'ala | 🤔 | (contains) — not word-initial |
| ی | Choti Ye | یخ | Yakh | ❄️ | "ice" |
| ے | Bari Ye | دیے | Diye | 🪔 | (contains) — mostly word-final |

### Hindi — Swar / Vowels (13)

| Letter | Translit | Word | Translit | Emoji | Note |
|---|---|---|---|---|---|
| अ | A | अनार | Anar | 🍎 | pomegranate, no exact emoji |
| आ | Aa | आम | Aam | 🥭 | |
| इ | I | इमली | Imli | 🌰 | tamarind, no exact emoji |
| ई | Ee | ईख | Eekh | 🎋 | sugarcane, closest emoji |
| उ | U | उल्लू | Ullu | 🦉 | |
| ऊ | Oo | ऊन | Oon | 🧶 | |
| ऋ | Ri | ऋषि | Rishi | 🧙 | sage |
| ए | E | एक | Ek | 1️⃣ | "one" — no common noun starts ए |
| ऐ | Ai | ऐनक | Ainak | 👓 | |
| ओ | O | ओस | Os | 💧 | "dew" |
| औ | Au | औजार | Aujar | 🔧 | "tools" |
| अं | Am | अंगूर | Angoor | 🍇 | |
| अः | Ah | — | — | — | symbol only, no natural word (see scope note above) |

### Hindi — Vyanjan / Consonants (33)

| Letter | Translit | Word | Translit | Emoji | Note |
|---|---|---|---|---|---|
| क | Ka | कमल | Kamal | 🪷 | |
| ख | Kha | खरगोश | Khargosh | 🐰 | |
| ग | Ga | गमला | Gamla | 🪴 | |
| घ | Gha | घड़ी | Ghadi | ⌚ | |
| ङ | Nga | तरंग | Tarang | 🌊 | (contains) — never word-initial |
| च | Cha | चम्मच | Chammach | 🥄 | |
| छ | Chha | छाता | Chhata | ☂️ | |
| ज | Ja | जहाज | Jahaz | 🚢 | |
| झ | Jha | झंडा | Jhanda | 🚩 | |
| ञ | Nya | ज्ञान | Gyaan | 🧠 | (contains) — never word-initial; represents the nasal in the ज्ञ conjunct |
| ट | Ta | टमाटर | Tamatar | 🍅 | |
| ठ | Tha | ठेला | Thela | 🛒 | |
| ड | Da | डमरू | Damru | 🪘 | |
| ढ | Dha | ढोल | Dhol | 🥁 | |
| ण | Na | हिरण | Hiran | 🦌 | (contains) — rarely word-initial |
| त | Ta | तितली | Titli | 🦋 | |
| थ | Tha | थैला | Thaila | 👜 | |
| द | Da | दरवाजा | Darwaza | 🚪 | |
| ध | Dha | धागा | Dhaga | 🧵 | |
| न | Na | नल | Nal | 🚰 | |
| प | Pa | पतंग | Patang | 🪁 | |
| फ | Pha | फूल | Phool | 🌸 | |
| ब | Ba | बकरी | Bakri | 🐐 | |
| भ | Bha | भालू | Bhalu | 🐻 | |
| म | Ma | मछली | Machhli | 🐟 | |
| य | Ya | यंत्र | Yantra | ⚙️ | "machine" |
| र | Ra | रस्सी | Rassi | 🪢 | |
| ल | La | लट्टू | Lattu | 🪀 | "spinning top" |
| व | Va | वन | Van | 🌳 | "forest" |
| श | Sha | शेर | Sher | 🦁 | |
| ष | Sha (retroflex) | षटकोण | Shatkon | 🔷 | "hexagon", advanced word but genuinely ष-initial |
| स | Sa | सूरज | Suraj | ☀️ | |
| ह | Ha | हाथी | Hathi | 🐘 | |

### Bengali — Sworborno / Vowels (11)

| Letter | Translit | Word | Translit | Emoji | Note |
|---|---|---|---|---|---|
| অ | O | অজগর | Ajagar | 🐍 | python |
| আ | Aa | আম | Aam | 🥭 | |
| ই | I | ইঁদুর | Indur | 🐭 | |
| ঈ | Ee | ঈগল | Eagle | 🦅 | loanword |
| উ | U | উট | Uut | 🐪 | |
| ঊ | Oo | ঊর্মি | Urmi | 🌊 | "wave" — lower confidence |
| ঋ | Ri | ঋষি | Rishi | 🧙 | |
| এ | E | এলাচ | Elach | 🌿 | cardamom |
| ঐ | Oi | ঐরাবত | Airabata | 🐘 | mythical elephant, classic primer word |
| ও | O | ওল | Ol | 🍠 | a yam/taro, closest emoji |
| ঔ | Ou | ঔষধ | Oushodh | 💊 | medicine |

### Bengali — Bengonborno / Consonants (32, core set — see scope note)

| Letter | Translit | Word | Translit | Emoji | Note |
|---|---|---|---|---|---|
| ক | Ko | কলম | Kolom | 🖊️ | |
| খ | Kho | খরগোশ | Khargosh | 🐰 | |
| গ | Go | গরু | Goru | 🐄 | |
| ঘ | Gho | ঘড়ি | Ghori | ⌚ | |
| ঙ | Ngo | রং | Rong | 🎨 | (contains) — never word-initial |
| চ | Cho | চশমা | Choshma | 👓 | |
| ছ | Chho | ছাতা | Chhata | ☂️ | |
| জ | Jo | জাহাজ | Jahaj | 🚢 | |
| ঝ | Jho | ঝুড়ি | Jhuri | 🧺 | |
| ঞ | Nyo | জ্ঞান | Gyan | 🧠 | (contains) — never word-initial; represents the nasal in the জ্ঞ conjunct |
| ট | To | টমেটো | Tomato | 🍅 | loanword |
| ঠ | Tho | ঠোঙা | Thonga | 🛍️ | paper bag |
| ড | Do | ডিম | Dim | 🥚 | |
| ঢ | Dho | ঢোল | Dhol | 🥁 | |
| ণ | No | হরিণ | Horin | 🦌 | (contains) — rarely word-initial |
| ত | To | তারা | Tara | ⭐ | |
| থ | Tho | থালা | Thala | 🍽️ | |
| দ | Do | দই | Doi | 🥣 | yogurt |
| ধ | Dho | ধান | Dhan | 🌾 | paddy/rice |
| ন | No | নদী | Nodi | 🏞️ | river |
| প | Po | পাখি | Pakhi | 🐦 | |
| ফ | Pho | ফুল | Phul | 🌸 | |
| ব | Bo | বল | Bol | ⚽ | |
| ভ | Bho | ভালুক | Bhaluk | 🐻 | |
| ম | Mo | মাছ | Mach | 🐟 | |
| য | Jo | যাদু | Jadu | 🪄 | magic |
| র | Ro | রথ | Roth | 🛺 | chariot |
| ল | Lo | লাটিম | Latim | 🪀 | spinning top |
| শ | Sho | শাপলা | Shapla | 🪷 | water lily |
| ষ | Sho (retroflex) | ষড়ভুজ | Shorbhuj | 🔷 | hexagon, genuinely ষ-initial but advanced word |
| স | So | সূর্য | Surjo | ☀️ | |
| হ | Ho | হাতি | Hati | 🐘 | |

## Confidence flag

I'm least confident in: Hindi `ञ` (resolved to ज्ञान/Gyaan) and Bengali `ঞ`
(resolved to জ্ঞান/Gyan) — both sounds genuinely have no word-initial
example in either language, so both are shown via the ज्ञ/জ্ঞ conjunct that
carries the sound instead — Bengali `ঊ` (ঊর্মি), and the handful of Urdu
`(contains)` rows. Everything else follows very standard, widely-used primer
associations (Alif-Anaar, Alif-Asad, अ-अनार, অ-তে অজগর etc.) that should be
familiar to anyone who grew up with these alphabet books. Please correct
anything that doesn't match what you'd want to teach.

## Out of scope for v1

- Full translated categories (Animals/Fruits/etc.) in these 4 scripts.
- Bengali's extra nukta letters (ড় ঢ় য়) and marks (ৎ ং ঃ ঁ).
- Custom SVG art per word (like `flower-art.js`/`body-parts.js`) — emoji only.
- A language switcher / separate app shell (superseded — integrating into
  the existing single app instead).
