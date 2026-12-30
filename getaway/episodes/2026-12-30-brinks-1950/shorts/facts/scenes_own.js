// 0 hook (frame 0): the cap, big
scene(ICO('h0', 40, 620, I.bcap(1000, 'h0c', true)) + TX('h1', 70, 230, 96, "Brink's robbery clue:") + TX('h2', 70, 360, 130, OR('one cap')),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); $('h0').style.transform = `rotate(${-3 + Math.sin(t * 1.4) * 2}deg)`; });
// 1 fact one: disguise, one cap left, FBI has it
scene(CH('a0', 74, 215, '// Fact 1 · the disguise') + ICO('a1', 70, 300, I.robber(220, 'a1r')) + ICO('a2', 360, 330, I.hmask(260, 'a2m')) + ICO('a3', 300, 640, I.bcap(520, 'a3c', true)) + ST('a4', 160, 1060, 'THE FBI STILL HAS IT', 64),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('wore') - .3); pop('a2', t, w('halloween') - .3); pop('a3', t, w('stayed') - .4, .35, 40); stp('a4', t, w('fbi') - .1, -5); });
// 2 fact two: locks
scene(CH('b0', 74, 215, '// Fact 2 · the locks') + ICO('b1', 70, 300, I.bdoor(300, 'b1d')) + ICO('b2', 430, 520, I.cyl(560, 'b2c')) + ROW('b3', 'Lock out at night', 70, 880, false, 64) + ROW('b4', 'Key made', 70, 990, false, 64) + ROW('b5', 'Lock back by morning', 70, 1100, false, 64),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .1); const o = p(t, w('night') - .6, .5), b = p(t, w('back') - .3, .5); $('b1dc').style.transform = `translate(${(o - b) * 60}px,0)`; pop('b2', t, w('night')); SET('b2ck', 'opacity', t > w('key') - .2 ? 1 : 0);
    tk('b3', t, w('night')); tk('b4', t, w('key') + .1); tk('b5', t, w('morning')); });
// 3 fact three: five false starts
scene(BKROOFV() + CH('c0', 74, 215, '// Fact 3 · the signal') + ICO('c1', 600, 660, I.flash(360, 'c1f')) + [0, 1, 2, 3, 4].map(i => TX('c2' + i, 70 + i * 180, 380, 170, '<span style="color:#ff3b47">✕</span>')).join('') + TX('c3', 70, 600, 110, 'Five ' + OR('false starts')),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, s + .1); SET('c1fb', 'opacity', 0); [0, 1, 2, 3, 4].forEach(i => pop('c2' + i, t, w('five') + i * .2, .2, 20)); glt('c3', t, w('never') - .2); });
// 4 fact four: five days to spare
scene(CH('d0', 74, 215, '// Fact 4 · January 1956') + ICO('d1', 70, 300, I.hglass(260, 'd1h')) + ICO('d2', 450, 320, I.cal(380, 'JAN', '17', '#ff3b47')) + BIGN('d3', 70, 820, 'DAYS BEFORE THE DEADLINE', '#ff6b3d', 200, 760),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .1); const k = p(t, s, 4); $('d1ht').style.transformOrigin = '100px 146px'; $('d1ht').style.transform = `scaleY(${1 - k * .9})`; pop('d2', t, w('deadline') - .4); pop('d3', t, w('five') - .3); cnt('d3n', t, w('five') - .2, .4, 0, 5); });
// 5 fact five: cooler in a wall
scene(CH('e0', 74, 215, '// Fact 5 · Boston, June 1956') + ICO('e1', 40, 320, I.wallc(1000, 'e1w')) + TX('e2', 70, 1060, 96, 'Cash in a ' + OR('cooler')),
  (t, w, s) => { pop('e0', t, s + .02); pop('e1', t, s + .1); $('e1wp').style.transform = `translateX(${-320 * eo(p(t, w('cooler') - .3, .8))}px)`; glt('e2', t, w('cooler') - .2); });
// 6 loop line
scene(ICO('f0', 40, 640, I.bcap(1000, 'f0c', true)) + TX('f1', 70, 240, 110, 'Not one of these') + TX('f2', 70, 380, 130, OR('is made up.')),
  (t, w, s) => { ONN(['f0']); glt('f1', t, s + .05); glt('f2', t, w('made') - .2); });
