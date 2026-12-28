// 0 hook (frame 0): the two letters, big
scene(ICO('h0', 80, 560, I.khlet(620, 'h0a')) + ICO('h3', 380, 820, I.khlet(560, 'h3a')) + TX('h1', 70, 230, 100, 'Kaspar Hauser:') + TX('h2', 70, 360, 100, '2 ' + OR('letters')),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h2'); $('h0').style.transform = `rotate(${-5 + Math.sin(t) * 1.5}deg)`; $('h3').style.transform = `rotate(${6 + Math.sin(t + 1) * 1.5}deg)`; });
// 1 fact one: "unnamed"
scene(CH('a0', 74, 215, '// Fact 1') + TX('a1', 70, 290, 100, 'From: ' + OR('"unnamed"')) + ICO('a2', 70, 520, I.khlet(430, 'a2a')) + ICO('a3', 580, 520, I.khlet(430, 'a3a')) + TX('a4', 495, 560, 110, OR('=')) + ST('a5', 230, 960, 'ONE WRITER?', 96),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('unnamed') - .3); pop('a2', t, w('letters') - .3); pop('a3', t, w('experts') - .3); pop('a4', t, w('both') - .3); stp('a5', t, w('both') + .1, -6); });
// 2 fact two: bread and water, the candle
scene(CH('b0', 74, 215, '// Fact 2') + ROW('b1', 'Meat', 70, 280, true, 80) + ROW('b2', 'Beer', 70, 420, true, 80) + ROW('b3', 'Bread', 70, 560, false, 80) + ROW('b4', 'Water', 70, 700, false, 80) +
  ICO('b5', 700, 300, I.candle(230, 'b5c')) + ST('b6', 360, 1000, 'BURNED HIS FINGERS', 70),
  (t, w, s) => { pop('b0', t, s + .02); tk('b1', t, w('meat'), true); tk('b2', t, w('beer'), true); tk('b3', t, w('bread')); tk('b4', t, w('water')); pop('b5', t, w('candle') - .5); $('b5cf').style.transform = `scale(${1 + Math.sin(t * 13) * .06},${1 + Math.sin(t * 9) * .1})`; $('b5cf').style.transformOrigin = '60px 96px'; stp('b6', t, w('burned') - .1, -5); });
// 3 fact three: the dark room, two wooden horses
scene(CH('c0', 74, 215, '// Fact 3 · his account') + TX('c1', 70, 290, 104, 'A ' + OR('dark') + ' room') + ICO('c2', 70, 470, I.cell(940, 'c2')) + ICO('c3', 140, 1030, I.whorse(200)) + ICO('c4', 380, 1050, I.whorse(170, '#a0703a')) + TX('c5', 600, 1080, 70, 'His only ' + OR('toys')),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, w('dark') - .3); pop('c2', t, s + .1); SET('c2dk', 'opacity', (.75 - .5 * p(t, w('dark'), 1)).toFixed(2)); pop('c3', t, w('wooden') - .3, .35, 30); pop('c4', t, w('horses') - .3, .35, 30); glt('c5', t, w('toys') - .2); });
// 4 fact four: a note written backwards
scene(CH('d0', 74, 215, '// Fact 4 · 5 years later') + ICO('d1', 70, 290, I.purse(260, 'd1p')) + TX('d2', 380, 330, 100, OR('Backwards')) +
  KHNOTE('d3', 70, 620, 940, ['Hauser will be able', 'to tell you how I look...', '<span style="color:#b3262f">M. L. O.</span>']) + ST('d4', 260, 1080, 'FOLDED LIKE HIS', 70),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, w('purse') - .3); glt('d2', t, w('backwards') - .3); pop('d3', t, w('note') - .3, .35, 40); flipKH('d3', t, w('folded') - .4); stp('d4', t, w('own') - .1, -5); });
// 5 fact five: the gravestone, DNA
scene(CH('e0', 74, 215, '// Fact 5') + ICO('e1', 70, 300, I.khgrave(470)) + TX('e2', 580, 330, 84, 'RIDDLE') + TX('e3', 580, 430, 84, 'OF HIS') + TX('e4', 580, 530, 84, OR('TIME')) + ST('e5', 180, 1000, 'DNA 2024: NOT A PRINCE', 76),
  (t, w, s) => { pop('e0', t, s + .02); pop('e1', t, w('gravestone') - .3); glt('e2', t, w('riddle') - .3); glt('e3', t, w('riddle') - .1); glt('e4', t, w('time') - .2); stp('e5', t, w('prince') - .1, -5); });
// 6 loop line
scene(['2 letters', 'Bread + water', '2 wooden horses', 'A backwards note', 'Not a prince'].map((x, i) => ROW('f' + i, x, 70, 240 + i * 130, false, 68)).join('') + TX('f5', 70, 960, 100, 'Not one is') + TX('f6', 70, 1080, 100, OR('made up.')),
  (t, w, s) => { [0, 1, 2, 3, 4].forEach(i => tk('f' + i, t, s + .05 + i * .18)); glt('f5', t, w('one') - .2); glt('f6', t, w('made') - .2); });
