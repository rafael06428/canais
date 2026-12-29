// 0 hook (frame 0): the question + dancers
scene(VSTREET() + VCROWD('hc', 4, 60, 760, 250, 150) + TX('h1', 70, 230, 96, 'Why did they dance') + TX('h2', 70, 350, 110, 'for ' + OR('weeks?')) + ST('h3', 560, 500, 'UNKNOWN', 80),
  (t, w, s) => { hook(['h1', 'hc0', 'hc1', 'hc2', 'hc3'], t, 'h2'); vdance('hc', 4, t); stp('h3', t, w('nobody') - .1, -6); });
// 1 Strasbourg, July: one woman, then 400
scene(VSTREET() + ICO('a1', 160, 760, I.dpd(180, 'a1d', '#4a2030')) + CH('a0', 74, 215, '// Strasbourg · July 1518') + BIGN('a2', 70, 290, 'DANCERS · ONE CHRONICLE', '#ff6b3d', 180, 640) + VCROWD('ac', 3, 420, 800, 220, 130),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05); DPDANCE('a1d', t, 0, 1); pop('a2', t, w('month') - .4); cnt('a2n', t, w('woman') - .2, w('four') - w('woman') + .6, 1, 400); [0, 1, 2].forEach(i => pop('ac' + i, t, w('within') + i * .3)); vdance('ac', 3, t); });
// 2 theory 1: ergot
scene(CH('b0', 74, 215, '// Theory 1') + TX('b1', 70, 290, 120, OR('Ergot')) + ICO('b2', 100, 470, I.rye(230, 'b2r')) + LBL('b3', 60, 1060, 'A MOLD ON RYE') + ROW('b4', 'Convulsions', 440, 560, false, 70) + ROW('b5', 'Days of dancing', 440, 720, true, 70) + ST('b6', 470, 940, 'DOESN\'T FIT', 80),
  (t, w, s) => { pop('b0', t, s + .02); glt('b1', t, w('ergot') - .3); pop('b2', t, w('mold') - .3); pop('b3', t, w('rye') - .2); tk('b4', t, w('convulsions')); tk('b5', t, w('days'), true); stp('b6', t, w('dancing') + .1, -5); });
// 3 theory 2: a curse
scene(CH('c0', 74, 215, '// Theory 2') + TX('c1', 70, 290, 120, 'A ' + OR('curse')) + ICO('c2', 640, 420, I.saint(280, 'c2s')) + CHIPR('c3', 70, 520, 'SAINT VITUS', '#ffd36b', 70) + ICO('c4', 120, 760, I.dpd(170, 'c4d', '#4a2030')),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, w('curse') - .3); pop('c2', t, w('vitus') - .4); pop('c3', t, w('vitus') - .2, .3, 20); SET('c2sh', 'opacity', (.6 + .4 * Math.sin(t * 3)).toFixed(2)); pop('c4', t, w('dance') - .4); DPDANCE('c4d', t, 0, 1); });
// 4 theory 3: mass psychogenic illness
scene(CH('d0', 74, 215, '// Theory 3') + TX('d1', 70, 290, 96, 'Mass ' + OR('psychogenic')) + TX('d2', 70, 400, 96, 'illness') + CHIPR('d3', 70, 560, 'HUNGER', '#ff3b47', 70) + CHIPR('d4', 400, 560, 'DISEASE', '#ff3b47', 70) + CHIPR('d5', 760, 560, 'FEAR', '#ff3b47', 70) +
  VCROWD('dc', 4, 60, 760, 250, 140),
  (t, w, s) => { pop('d0', t, s + .02); glt('d1', t, w('mass') - .3); glt('d2', t, w('illness') - .2); pop('d3', t, w('hunger') - .3, .3, 20); pop('d4', t, w('disease') - .3, .3, 20); pop('d5', t, w('fear') - .3, .3, 20); for (let i = 0; i < 4; i++) pop('dc' + i, t, w('spreading') - .3 + i * .25); vdance('dc', 4, t); });
// 5 loop question
scene(CH('e0', 74, 215, '// 500 years later') + TX('e1', 70, 290, 110, 'Still ' + OR('no proof')) + ['ERGOT?', 'A CURSE?', 'FEAR?'].map((x, i) => CHIPR('e' + (i + 2), 70 + i * 330, 520, x, ['#7fd6ff', '#ffd36b', '#ff6b3d'][i], 64)).join('') + TX('e5', 70, 760, 110, 'Your ' + OR('theory?')),
  (t, w, s) => { pop('e0', t, s + .02); glt('e1', t, w('proof') - .3); [2, 3, 4].forEach((k, i) => pop('e' + k, t, w('proof') + .2 + i * .25, .3, 20)); glt('e5', t, w('theory') - .3); });
