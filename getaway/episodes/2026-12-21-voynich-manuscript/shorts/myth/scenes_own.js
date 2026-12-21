// 0 hook: the page + claim, at frame 0
scene(TX('h0', 70, 215, 80, 'Voynich manuscript', 'color:#9dbccd') + TX('h1', 70, 310, 130, 'Not a ' + OR('1912 fake')) + ICO('h2', 290, 500, I.vpage(500, 'h2', { seed: 7 })),
  (t, w, s) => { hook(['h0', 'h1', 'h2'], t, 'h1'); sway('h2', t, 2, 1.6); sfx('hx', { t: .2, fx: 'thump' }); });
// 1 the theory
scene(CH('a0', 70, 215, '// The theory') + ICO('a1', 70, 290, I.book(300)) + TX('a2', 430, 330, 84, 'Wilfrid') + TX('a3', 430, 430, 84, 'Voynich') + LBL('a4', 430, 545, 'BOOKSELLER', 40) + STK('a5', 70, 820, 110, '"He faked it"'),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .1, .35, 50); glt('a2', t, w('wilfrid') - .2); glt('a3', t, w('voynich') - .2); pop('a4', t, w('bookseller') - .1, .3, 10); pop('a5', t, w('faked') - .3, .3, 30); });
// 2 the record: carbon dating
scene(CH('b0', 70, 215, '// The record') + YR('b1', 70, 270, '2009', '#7fd6ff', 130) + ICO('b2', 520, 260, I.vpage(420, 'b2', { seed: 21 })) + [0, 1, 2, 3].map(i => `<div class="abs" id="b3${i}" style="left:${70 + i * 110}px;top:520px;width:90px;height:20px;background:#ff6b3d;border:3px solid #06131f"></div>`).join('') + LBL('b4', 70, 570, '4 TINY STRIPS', 40) + ICO('b5', 70, 700, I.strip(560)) + ROW('b6', 'Radiocarbon', 70, 950, false, 80),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05, .3, 20); pop('b2', t, w('scientists') - .3, .35, 40); for (let i = 0; i < 4; i++) pop('b3' + i, t, w('four') - .1 + i * .12, .2, -30); pop('b4', t, w('tiny'), .3, 10); pop('b5', t, w('strips') - .2, .3, 20); tk('b6', t, w('radiocarbon')); });
// 3 the result
scene(CH('c0', 70, 215, '// The calves died') + TX('c1', 70, 290, 190, OR('1404')) + TX('c2', 70, 500, 190, OR('1438')) + LBL('c3', 600, 420, 'BETWEEN', 44) + ROW('c4', 'Inks: same era', 70, 780, false, 80) + ICO('c5', 640, 600, I.jars(380)),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, w('between') - .1); pop('c3', t, w('between'), .3, 10); glt('c2', t, w('between') + .5); pop('c5', t, w('inks') - .4, .35, 30); tk('c4', t, w('match')); });
// 4 the letter
scene(ICO('d0', 380, 230, I.letter(560, 'd0')) + YR('d1', 70, 300, '1660s', '#7fd6ff', 130) + CHIPR('d2', 70, 960, 'Still inside the book', '#ff6b3d', 70),
  (t, w, s) => { pop('d0', t, s + .05, .35, 50); for (let i = 0; i < 11; i++) op('d0l' + i, p(t, s + .2 + i * .1, .15)); pop('d1', t, w('sixteen') - .2, .3, 20); pop('d2', t, w('inside') - .2, .3, 20); });
// 5 loop line
scene(ST('e0', 70, 230, 'Real', 130) + ICO('e1', 340, 420, I.vpage(400, 'e1', { seed: 33 })) + PL('e2', 70, 1000, 940, 200, 'WORDS ANYONE CAN READ', '0', '#ff3b47', 110),
  (t, w, s) => { stp('e0', t, s + .1, -5); pop('e1', t, s + .2, .35, 40); sway('e1', t, 1.5); pop('e2', t, w('nobody') - .2, .3, 30); for (let i = 0; i < 5; i++) $('e1l' + i).style.stroke = t > w('nobody') ? '#c0392b' : ''; });
