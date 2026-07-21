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
