// Word + emoji data per learning category. Loaded as a classic script (window.ALPHABET_DATA)
// so the app also works when opened directly from disk (file://), where ES module imports are blocked.
(function () {
  'use strict';

  const G = (arr) => arr.map(([letter, word, emoji]) => ({ letter, word, emoji }));

  // attach per-word SVG illustrations (see flower-art.js / extra-art.js) where available
  const withArt = (list, artMap) => artMap
    ? list.map((e) => (artMap[e.word] ? Object.assign({}, e, { art: artMap[e.word] }) : e))
    : list;

  const EX = window.EXTRA_ART || {};

  const NUMBER_WORDS = [
    'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty',
    'Twenty-one', 'Twenty-two', 'Twenty-three', 'Twenty-four', 'Twenty-five', 'Twenty-six', 'Twenty-seven', 'Twenty-eight', 'Twenty-nine', 'Thirty'
  ];
  const KEYCAPS = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
  const numbers = NUMBER_WORDS.map((word, n) => ({
    letter: String(n),
    word,
    emoji: n <= 10 ? KEYCAPS[n] : '🧮',
    art: EX.numberArt ? EX.numberArt(n) : undefined,
  }));

  // Body parts — letter = emoji (shown big in modal), word = spoken name
  // Order must match window.BODY_PARTS_DATA in body-parts.js
  const bodyParts = [
    { letter: '💇', word: 'Hair',      emoji: '💇'  },
    { letter: '🙂', word: 'Head',      emoji: '🙂'  },
    { letter: '👀', word: 'Eyes',      emoji: '👀'  },
    { letter: '👂', word: 'Ears',      emoji: '👂'  },
    { letter: '👃', word: 'Nose',      emoji: '👃'  },
    { letter: '👄', word: 'Mouth',     emoji: '👄'  },
    { letter: '🧣', word: 'Neck',      emoji: '🧣'  },
    { letter: '💪', word: 'Shoulders', emoji: '💪'  },
    { letter: '🫁', word: 'Chest',     emoji: '🫁'  },
    { letter: '💪', word: 'Arms',      emoji: '💪'  },
    { letter: '😋', word: 'Tummy',     emoji: '😋'  },
    { letter: '☝️', word: 'Fingers',  emoji: '☝️' },
    { letter: '🤲', word: 'Hands',     emoji: '🤲'  },
    { letter: '🦵', word: 'Legs',      emoji: '🦵'  },
    { letter: '🦵', word: 'Knees',     emoji: '🦵'  },
    { letter: '🦶', word: 'Feet',      emoji: '🦶'  },
    { letter: '🦶', word: 'Toes',      emoji: '🦶'  },
  ];

  window.ALPHABET_DATA = {
    general: withArt(G([
      ['A', 'Apple', '🍎'], ['B', 'Ball', '⚽'], ['C', 'Cat', '🐱'], ['D', 'Dog', '🐶'], ['E', 'Egg', '🥚'], ['F', 'Fish', '🐟'],
      ['G', 'Goat', '🐐'], ['H', 'Hat', '🎩'], ['I', 'Ice cream', '🍦'], ['J', 'Juice', '🧃'], ['K', 'Kite', '🪁'], ['L', 'Lion', '🦁'],
      ['M', 'Moon', '🌙'], ['N', 'Nest', '🪺'], ['O', 'Orange', '🍊'], ['P', 'Pig', '🐷'], ['Q', 'Queen', '👸'], ['R', 'Rabbit', '🐰'],
      ['S', 'Sun', '☀️'], ['T', 'Tiger', '🐯'], ['U', 'Umbrella', '☂️'], ['V', 'Van', '🚐'], ['W', 'Watch', '⌚'],
      ['X', 'Xylophone', '🎵'], ['Y', 'Yo-yo', '🪀'], ['Z', 'Zebra', '🦓']
    ]), EX.general),

    animals: withArt(G([
      ['A', 'Alligator', '🐊'], ['B', 'Bear', '🐻'], ['C', 'Cat', '🐱'], ['D', 'Deer', '🦌'], ['E', 'Elephant', '🐘'], ['F', 'Fox', '🦊'],
      ['G', 'Goat', '🐐'], ['H', 'Horse', '🐴'], ['I', 'Iguana', '🦎'], ['J', 'Jaguar', '🐆'], ['K', 'Kangaroo', '🦘'], ['L', 'Lion', '🦁'],
      ['M', 'Monkey', '🐵'], ['N', 'Newt', '🦎'], ['O', 'Owl', '🦉'], ['P', 'Panda', '🐼'], ['Q', 'Quail', '🐦'], ['R', 'Rabbit', '🐰'],
      ['S', 'Snake', '🐍'], ['T', 'Tiger', '🐯'], ['U', 'Urial', '🐏'], ['V', 'Vulture', '🦅'], ['W', 'Walrus', '🦭'],
      ['X', 'X-ray fish', '🐠'], ['Y', 'Yak', '🐂'], ['Z', 'Zebra', '🦓']
    ]), EX.animals),

    fruits: withArt(G([
      ['A', 'Apple', '🍎'], ['B', 'Banana', '🍌'], ['C', 'Cherry', '🍒'], ['D', 'Date', '🌰'], ['E', 'Elderberry', '🫐'], ['F', 'Fig', '🍈'],
      ['G', 'Grape', '🍇'], ['H', 'Honeydew', '🍈'], ['I', 'Ice apple', '🍈'], ['J', 'Jackfruit', '🍈'], ['K', 'Kiwi', '🥝'], ['L', 'Lemon', '🍋'],
      ['M', 'Mango', '🥭'], ['N', 'Nectarine', '🍑'], ['O', 'Orange', '🍊'], ['P', 'Pear', '🍐'], ['Q', 'Quince', '🍐'], ['R', 'Raspberry', '🍓'],
      ['S', 'Strawberry', '🍓'], ['T', 'Tangerine', '🍊'], ['U', 'Ugli fruit', '🍊'], ['V', 'Vanilla bean', '🌱'], ['W', 'Watermelon', '🍉'],
      ['X', 'Ximenia', '🍈'], ['Y', 'Yellow passionfruit', '🍈'], ['Z', 'Zucchini', '🥒']
    ]), EX.fruits),

    flowers: withArt(G([
      ['A', 'Aster', '🌸'], ['B', 'Begonia', '🌸'], ['C', 'Carnation', '🌸'], ['D', 'Daisy', '🌼'], ['E', 'Edelweiss', '🌼'], ['F', 'Freesia', '🌸'],
      ['G', 'Gardenia', '🌸'], ['H', 'Hibiscus', '🌺'], ['I', 'Iris', '🌸'], ['J', 'Jasmine', '🌸'], ['K', 'Kalanchoe', '🌸'], ['L', 'Lily', '🌷'],
      ['M', 'Marigold', '🌼'], ['N', 'Narcissus', '🌼'], ['O', 'Orchid', '🌺'], ['P', 'Peony', '🌸'], ['Q', "Queen Anne's Lace", '🌼'], ['R', 'Rose', '🌹'],
      ['S', 'Sunflower', '🌻'], ['T', 'Tulip', '🌷'], ['U', 'Ursinia', '🌼'], ['V', 'Violet', '🌸'], ['W', 'Water lily', '🪷'],
      ['X', 'Xerophyllum', '🌾'], ['Y', 'Yarrow', '🌼'], ['Z', 'Zinnia', '🌸']
    ]), window.FLOWER_ART),

    vehicles: withArt(G([
      ['A', 'Airplane', '✈️'], ['B', 'Bus', '🚌'], ['C', 'Car', '🚗'], ['D', 'Dump truck', '🚛'], ['E', 'Excavator', '🚜'], ['F', 'Fire truck', '🚒'],
      ['G', 'Golf cart', '🛺'], ['H', 'Helicopter', '🚁'], ['I', 'Ice cream truck', '🚚'], ['J', 'Jeep', '🚙'], ['K', 'Kayak', '🛶'], ['L', 'Limousine', '🚙'],
      ['M', 'Motorcycle', '🏍️'], ['N', 'Navy ship', '🚢'], ['O', 'Off-road truck', '🚙'], ['P', 'Police car', '🚓'], ['Q', 'Quad bike', '🛵'], ['R', 'Race car', '🏎️'],
      ['S', 'Scooter', '🛴'], ['T', 'Train', '🚆'], ['U', 'Utility truck', '🚚'], ['V', 'Van', '🚐'], ['W', 'Wagon', '🛒'],
      ['X', 'Xtreme 4x4', '🚙'], ['Y', 'Yacht', '🛥️'], ['Z', 'Zamboni', '🚜']
    ]), EX.vehicles),

    colorsShapes: withArt(G([
      ['A', 'Amber', '🟠'], ['B', 'Blue', '🔵'], ['C', 'Circle', '⚪'], ['D', 'Diamond', '🔷'], ['E', 'Emerald', '🟢'], ['F', 'Fuchsia', '🟣'],
      ['G', 'Green', '🟢'], ['H', 'Heart', '❤️'], ['I', 'Indigo', '🟣'], ['J', 'Jade', '🟢'], ['K', 'Khaki', '🟤'], ['L', 'Lavender', '🟣'],
      ['M', 'Magenta', '🟣'], ['N', 'Navy', '🔵'], ['O', 'Oval', '⚪'], ['P', 'Pink', '🩷'], ['Q', 'Quadrilateral', '◼️'], ['R', 'Red', '🔴'],
      ['S', 'Square', '◼️'], ['T', 'Teal', '🟦'], ['U', 'Ultramarine', '🔵'], ['V', 'Violet', '🟣'], ['W', 'White', '⚪'],
      ['X', 'Xanadu', '🟢'], ['Y', 'Yellow', '🟡'], ['Z', 'Zigzag', '➰']
    ]), EX.colorsShapes),

    numbers,
    bodyParts,
  };
})();
