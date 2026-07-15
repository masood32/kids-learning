(function () {
  'use strict';

  // Order must match window.ALPHABET_DATA.bodyParts
  // dotX/dotY = pulsing dot position on the body figure (SVG coords)
  // ly = y-position of the side label; side 'L'=left 'R'=right
  window.BODY_PARTS_DATA = [
    { id: 'hair',      label: 'Hair',      emoji: '💇',  dotX: 260, dotY: 35,  ly: 35,  side: 'L' },
    { id: 'head',      label: 'Head',      emoji: '🙂',  dotX: 310, dotY: 58,  ly: 58,  side: 'R' },
    { id: 'eyes',      label: 'Eyes',      emoji: '👀',  dotX: 242, dotY: 72,  ly: 75,  side: 'L' },
    { id: 'ears',      label: 'Ears',      emoji: '👂',  dotX: 200, dotY: 82,  ly: 103, side: 'L' },
    { id: 'nose',      label: 'Nose',      emoji: '👃',  dotX: 260, dotY: 91,  ly: 88,  side: 'R' },
    { id: 'mouth',     label: 'Mouth',     emoji: '👄',  dotX: 260, dotY: 117, ly: 116, side: 'R' },
    { id: 'neck',      label: 'Neck',      emoji: '🧣',  dotX: 260, dotY: 151, ly: 145, side: 'L' },
    { id: 'shoulders', label: 'Shoulders', emoji: '💪',  dotX: 316, dotY: 172, ly: 160, side: 'R' },
    { id: 'chest',     label: 'Chest',     emoji: '🫁',  dotX: 260, dotY: 200, ly: 188, side: 'L' },
    { id: 'arms',      label: 'Arms',      emoji: '💪',  dotX: 170, dotY: 215, ly: 213, side: 'R' },
    { id: 'tummy',     label: 'Tummy',     emoji: '😋',  dotX: 260, dotY: 268, ly: 255, side: 'L' },
    { id: 'fingers',   label: 'Fingers',   emoji: '☝️', dotX: 172, dotY: 308, ly: 310, side: 'L' },
    { id: 'hands',     label: 'Hands',     emoji: '🤲',  dotX: 175, dotY: 345, ly: 285, side: 'R' },
    { id: 'legs',      label: 'Legs',      emoji: '🦵',  dotX: 226, dotY: 360, ly: 345, side: 'R' },
    { id: 'knees',     label: 'Knees',     emoji: '🦵',  dotX: 226, dotY: 392, ly: 380, side: 'L' },
    { id: 'feet',      label: 'Feet',      emoji: '🦶',  dotX: 220, dotY: 450, ly: 430, side: 'R' },
    { id: 'toes',      label: 'Toes',      emoji: '🦶',  dotX: 205, dotY: 438, ly: 455, side: 'L' },
  ];

  const COLORS = [
    '#FF6B9D','#FF8C42','#4FC3F7','#F06292','#8BC34A',
    '#EF5350','#FFC107','#AB47BC','#26A69A','#FF7043',
    '#00ACC1','#7E57C2','#FFD600','#1E88E5','#00BCD4',
    '#4CAF50','#E91E63'
  ];

  function makeHotspots() {
    return window.BODY_PARTS_DATA.map(function (p, i) {
      var c = COLORS[i % COLORS.length];
      var isR = p.side === 'R';
      var lx = isR ? 390 : 30;
      var lw = 100;
      var lcx = lx + lw / 2;
      var ex = isR ? lx : lx + lw;
      return '<g class="body-hotspot" data-action="open-body-part" data-part-id="' + p.id + '">' +
        '<line x1="' + p.dotX + '" y1="' + p.dotY + '" x2="' + ex + '" y2="' + p.ly + '" stroke="' + c + '" stroke-width="1.5" opacity="0.45" stroke-dasharray="4 3"/>' +
        '<circle class="b-pulse" cx="' + p.dotX + '" cy="' + p.dotY + '" r="14" fill="' + c + '" opacity="0"/>' +
        '<circle class="b-dot" cx="' + p.dotX + '" cy="' + p.dotY + '" r="8" fill="' + c + '" stroke="white" stroke-width="2.5"/>' +
        '<rect x="' + lx + '" y="' + (p.ly - 13) + '" width="' + lw + '" height="26" rx="13" fill="' + c + '"/>' +
        '<text x="' + lcx + '" y="' + (p.ly + 5) + '" text-anchor="middle" font-size="12" font-weight="800" font-family="Nunito,sans-serif" fill="white">' + p.emoji + ' ' + p.label + '</text>' +
        '</g>';
    }).join('\n');
  }

  window.buildBodySVG = function () {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 490" class="body-svg">' +
      '<defs><style>' +
      '.body-hotspot{cursor:pointer}' +
      '.body-hotspot:hover .b-pulse,.body-hotspot:focus .b-pulse{animation:bPulse .7s ease-out forwards}' +
      '.body-hotspot:hover .b-dot{transform-box:fill-box;transform-origin:center;transform:scale(1.3)}' +
      '@keyframes bPulse{0%{opacity:.4;r:8}100%{opacity:0;r:22}}' +
      '</style></defs>';
    // --- Hair & Head ---
    s += '<ellipse cx="260" cy="38" rx="55" ry="26" fill="#5D4037"/>' +
         '<rect x="205" y="38" width="110" height="30" fill="#5D4037"/>' +
         '<circle cx="260" cy="82" r="55" fill="#FDBCB4" stroke="#E8A898" stroke-width="2"/>';
    // --- Ears ---
    s += '<ellipse cx="203" cy="82" rx="13" ry="18" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<ellipse cx="317" cy="82" rx="13" ry="18" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<ellipse cx="203" cy="82" rx="7" ry="10" fill="#EEA898"/>' +
         '<ellipse cx="317" cy="82" rx="7" ry="10" fill="#EEA898"/>';
    // --- Eyes ---
    s += '<ellipse cx="242" cy="72" rx="11" ry="13" fill="white"/>' +
         '<circle cx="243" cy="73" r="6" fill="#42A5F5"/><circle cx="243" cy="73" r="3" fill="#1A237E"/><circle cx="241" cy="71" r="2" fill="white"/>' +
         '<ellipse cx="278" cy="72" rx="11" ry="13" fill="white"/>' +
         '<circle cx="279" cy="73" r="6" fill="#42A5F5"/><circle cx="279" cy="73" r="3" fill="#1A237E"/><circle cx="277" cy="71" r="2" fill="white"/>';
    // --- Eyebrows ---
    s += '<path d="M232 58 Q242 53 252 58" stroke="#4E342E" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
         '<path d="M268 58 Q278 53 288 58" stroke="#4E342E" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    // --- Nose, Mouth, Cheeks ---
    s += '<ellipse cx="260" cy="91" rx="6" ry="8" fill="#EEA898"/>' +
         '<circle cx="256" cy="95" r="3" fill="#D4907E"/><circle cx="264" cy="95" r="3" fill="#D4907E"/>' +
         '<path d="M244 110 Q260 124 276 110" stroke="#C0706A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
         '<ellipse cx="228" cy="100" rx="12" ry="8" fill="#FFB6C1" opacity=".55"/>' +
         '<ellipse cx="292" cy="100" rx="12" ry="8" fill="#FFB6C1" opacity=".55"/>';
    // --- Neck ---
    s += '<rect x="244" y="137" width="32" height="28" rx="8" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>';
    // --- Torso (shirt) ---
    s += '<ellipse cx="208" cy="172" rx="26" ry="18" fill="#64B5F6"/>' +
         '<ellipse cx="312" cy="172" rx="26" ry="18" fill="#64B5F6"/>' +
         '<rect x="196" y="162" width="128" height="80" rx="18" fill="#90CAF9"/>' +
         '<rect x="202" y="236" width="116" height="82" rx="18" fill="#BBDEFB"/>' +
         '<rect x="196" y="310" width="128" height="18" rx="8" fill="#3949AB"/>' +
         '<rect x="248" y="308" width="24" height="22" rx="4" fill="#FDD835"/>';
    // --- Left Arm ---
    s += '<rect x="158" y="162" width="40" height="88" rx="20" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<rect x="152" y="242" width="34" height="76" rx="17" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<ellipse cx="169" cy="342" rx="20" ry="25" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<ellipse cx="154" cy="322" rx="8" ry="15" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="166" cy="315" rx="8" ry="15" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="179" cy="313" rx="8" ry="14" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="190" cy="319" rx="7" ry="12" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="146" cy="335" rx="7" ry="12" fill="#FDBCB4" stroke="#E8A898" stroke-width="1" transform="rotate(-25 146 335)"/>';
    // --- Right Arm ---
    s += '<rect x="322" y="162" width="40" height="88" rx="20" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<rect x="334" y="242" width="34" height="76" rx="17" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<ellipse cx="351" cy="342" rx="20" ry="25" fill="#FDBCB4" stroke="#E8A898" stroke-width="1.5"/>' +
         '<ellipse cx="366" cy="322" rx="8" ry="15" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="354" cy="315" rx="8" ry="15" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="341" cy="313" rx="8" ry="14" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="330" cy="319" rx="7" ry="12" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="374" cy="335" rx="7" ry="12" fill="#FDBCB4" stroke="#E8A898" stroke-width="1" transform="rotate(25 374 335)"/>';
    // --- Legs ---
    s += '<rect x="200" y="326" width="52" height="112" rx="22" fill="#7986CB"/>' +
         '<rect x="268" y="326" width="52" height="112" rx="22" fill="#7986CB"/>' +
         '<ellipse cx="226" cy="392" rx="24" ry="17" fill="#9FA8DA" stroke="#7986CB" stroke-width="1.5"/>' +
         '<ellipse cx="294" cy="392" rx="24" ry="17" fill="#9FA8DA" stroke="#7986CB" stroke-width="1.5"/>';
    // --- Feet / Shoes ---
    s += '<ellipse cx="218" cy="448" rx="36" ry="15" fill="#4E342E"/>' +
         '<ellipse cx="218" cy="442" rx="34" ry="13" fill="#6D4C41"/>' +
         '<ellipse cx="290" cy="448" rx="36" ry="15" fill="#4E342E"/>' +
         '<ellipse cx="290" cy="442" rx="34" ry="13" fill="#6D4C41"/>' +
         '<line x1="208" y1="438" x2="228" y2="438" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
         '<line x1="208" y1="443" x2="228" y2="443" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
         '<line x1="280" y1="438" x2="300" y2="438" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
         '<line x1="280" y1="443" x2="300" y2="443" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
    // --- Toes (peeking above shoes) ---
    s += '<ellipse cx="192" cy="439" rx="8" ry="9" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="204" cy="433" rx="8" ry="9" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="217" cy="431" rx="8" ry="9" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="229" cy="433" rx="7" ry="8" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="240" cy="438" rx="6" ry="8" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="264" cy="439" rx="8" ry="9" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="276" cy="433" rx="8" ry="9" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="289" cy="431" rx="8" ry="9" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="301" cy="433" rx="7" ry="8" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>' +
         '<ellipse cx="312" cy="438" rx="6" ry="8" fill="#FDBCB4" stroke="#E8A898" stroke-width="1"/>';
    // --- Hotspots overlay ---
    s += makeHotspots();
    s += '</svg>';
    return s;
  };

})();
