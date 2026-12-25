// 0 hook (frame 0)
scene(TVP('h0', 90, 520, 900, '9', 'h0p') + TX('h1', 70, 215, 96, 'Max Headroom hijack:') + TX('h2', 70, 330, 110, OR('5 facts')) + CHIPR('h3', 520, 345, 'that sound made up', '#7fd6ff', 50),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h2'); $('h2').style.opacity = 1; pirT('h0p', t); });
// 1 two stations, two hours apart
scene(TX('a0', 70, 215, 160, OR('1')) + TVP('a1', 70, 420, 450, '9', 'a1p') + TVP('a2', 560, 420, 450, '11', 'a2p') + PL('a3', 70, 880, 940, 200, 'HOURS APART (ABOUT)', '0', '#ff6b3d', 110),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, w('two') - .3, .35, 30); pirT('a1p', t); pop('a2', t, w('stations') - .3, .35, 30); pirT('a2p', t + .4); pop('a3', t, w('hours') - .4, .3, 20); cnt('a3n', t, w('hours') - .3, .4, 0, 2, fn); });
// 2 engineer beat him by switching frequencies
scene(TX('b0', 70, 215, 160, OR('2')) + ICO('b1', 70, 420, I.console(940, 'b1c')) + PL('b2', 70, 1000, 450, 200, 'SECONDS', '<30', '#ff6b3d', 110) + ST('b3', 540, 1050, 'NEW FREQUENCY', 50),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('engineer') - .3, .35, 30); SET('b1cl', 'opacity', Math.floor(t * 3) % 2 ? 1 : .25); pop('b2', t, w('thirty') - .3, .3, 20); stp('b3', t, w('frequencies') - .1, -5); });
// 3 nobody at the tower, ~90 seconds
scene(TX('c0', 70, 215, 160, OR('3')) + ICO('c1', 90, 380, I.sky(800, 'step', 'c1s')) + ST('c2', 470, 500, 'NOBODY ON DUTY', 64) + PL('c3', 470, 800, 540, 220, 'SECONDS ON AIR', '0', '#ff6b3d', 120),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('second') - .3, .35, 30); SET('c1sa', 'opacity', Math.floor(t * 2) % 2 ? 1 : .2); stp('c2', t, w('nobody') - .1, -5); pop('c3', t, w('ninety') - .4, .3, 20); cnt('c3n', t, w('ninety') - .3, .7, 0, 90, fn); });
// 4 FCC + FBI, no name
scene(TX('d0', 70, 215, 160, OR('4')) + ROW('d1', 'FCC investigated', 70, 420, false, 66) + ROW('d2', 'FBI investigated', 70, 540, false, 66) + ROW('d3', 'A name', 70, 660, true, 66) + ICO('d4', 300, 800, I.vhs(480, 'PIRATE TAPE')),
  (t, w, s) => { glt('d0', t, s + .02); tk('d1', t, w('fcc')); tk('d2', t, w('fbi')); pop('d4', t, w('investigated') - .3, .35, 30); tk('d3', t, w('name'), true); });
// 5 deadline ran out in 1992
scene(TX('e0', 70, 215, 160, OR('5')) + ICO('e1', 90, 420, I.cal(380, 'NOV', '1992')) + ICO('e2', 560, 480, I.gavel(400)) + ST('e3', 300, 900, 'DEADLINE PASSED', 80),
  (t, w, s) => { glt('e0', t, s + .02); pop('e1', t, w('nineteen') - .4, .35, 30); pop('e2', t, w('charge') - .3, .35, 30); stp('e3', t, w('ran') - .1, -5); });
// 6 loop line
scene(TVP('f0', 90, 300, 900, '11', 'f0p') + TX('f1', 70, 1050, 100, 'Not one is ' + OR('made up.')),
  (t, w, s) => { pop('f0', t, s + .03, .35, 30); pirT('f0p', t); glt('f1', t, w('made') - .3); sfx('f1', { t: w('up'), fx: 'thump' }); });
