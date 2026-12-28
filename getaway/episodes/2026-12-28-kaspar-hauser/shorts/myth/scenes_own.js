// 0 hook (frame 0): the crown + "not a lost prince"
scene(ICO('h0', 240, 600, I.crown(600, 'h0c')) + TX('h1', 70, 230, 100, 'Kaspar Hauser:') + TX('h2', 70, 360, 100, 'not a ' + OR('prince')) + ST('h4', 560, 1050, 'MYTH', 90),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); stp('h4', t, w('prince') - .1, -6); });
// 1 the myth: swapped at birth
scene(CH('a0', 74, 215, '// The myth') + TX('a1', 70, 290, 104, 'Swapped at ' + OR('birth')) + ICO('a2', 250, 470, I.cradle(580)) +
  TILE('a3', 70, 900, 450, 300, `<div class="anton" style="font-size:110px;color:#d6b25a;line-height:1">1812</div>`, 'Baby prince') + TILE('a4', 560, 900, 450, 300, `<div class="anton" style="font-size:110px;color:#ff6b3d;line-height:1">16 YRS</div>`, 'In a dark room'),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, s + .05); pop('a2', t, w('baby') - .3, .35, 30); pop('a3', t, w('twelve') - .3, .35, 30); pop('a4', t, w('sixteen') - .3, .35, 30); });
// 2 1828: the boy with two letters
scene(CH('b0', 74, 215, '// Nuremberg · 1828') + ICO('b1', 100, 300, I.khboy(380, 'b1b')) + ICO('b2', 520, 420, I.khlet(470, 'b2l')) + TX('b3', 70, 1080, 104, 'Europe: "' + OR("it's him") + '"'),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05); pop('b2', t, w('letters') - .3, .35, 40); glt('b3', t, w('whispers') - .2); });
// 3 the record: 2024, single hairs, blind lab
scene(CH('c0', 74, 215, '// The record') + TX('c1', 70, 290, 110, '2024: ' + OR('DNA')) +
  SVG(`<svg x="0" y="0" width="1920" height="1080" viewBox="0 0 1920 1080">${[...Array(5)].map((_, i) => `<path id="c2s${i}" d="M${190 + i * 150} 1000 C ${140 + i * 150} 800, ${250 + i * 150} 650, ${200 + i * 150} 470" fill="none" stroke="#c98a4b" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join('')}</svg>`) +
  CHIPR('c3', 70, 1100, 'LAB 2: TESTED IT BLIND', '#ffd36b', 60),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, s + .05); [...Array(5)].forEach((_, i) => drawP('c2s' + i, t, w('single') - .3 + i * .2, .5)); pop('c3', t, w('second') - .3, .3, 20); });
// 4 W vs H
scene(TILE('d0', 70, 260, 450, 460, `<div class="anton" style="font-size:240px;color:#7fd6ff;line-height:1">W</div>`, 'Kaspar') + TILE('d1', 560, 260, 450, 460, `<div class="anton" style="font-size:240px;color:#d6b25a;line-height:1">H</div>`, 'Royal Baden') +
  ROW('d2', 'Hair = blood on his clothes', 70, 820, false, 54) + ST('d3', 220, 1000, 'NOT A PRINCE', 100),
  (t, w, s) => { pop('d0', t, w('type') + .2, .35, 30); pop('d1', t, w('baden') - .3, .35, 30); tk('d2', t, w('matched') + .1); stp('d3', t, w('clothes') + .2, -6); });
// 5 loop: prince story dead, identity unknown
scene(ROW('e0', 'The prince story: dead', 70, 280, true, 70) + ROW('e1', 'Who he really was', 70, 430, true, 70) + ICO('e2', 280, 600, I.khlet(520, 'e2l')) + TX('e3', 70, 1080, 110, 'Still ' + OR('unknown.')),
  (t, w, s) => { tk('e0', t, w('dead'), true); tk('e1', t, w('really'), true); pop('e2', t, s + .1); glt('e3', t, w('unknown') - .3); });
