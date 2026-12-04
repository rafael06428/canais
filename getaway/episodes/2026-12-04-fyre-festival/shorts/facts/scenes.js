// 0 hook
scene(TX('h0', 70, 240, 330, '5', 'color:#ff6b3d') + TX('h1', 70, 600, 120, 'Fyre Festival<br>facts that sound<br>made up'),
  (t, w, s) => { $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0); rgb('h1', t > w('made') && t < w('made') + .3 ? 8 : 0); });
// 1 Escobar island
scene(TX('a0', 70, 230, 200, '1', 'color:#ff6b3d') + TILE('a1', 70, 480, 940, 460, I.palm(360), '"Escobar\'s island"', 'THE AD · 2016') + ST('a2', 200, 1020, 'Deal broken', 100),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, w('island') - .3, .35, 60); stp('a2', t, w('broke') - .05, -6); });
// 2 Jenner
scene(TX('b0', 70, 230, 200, '2', 'color:#ff6b3d') + PH('b1', 700, 230, 200) + BIGN('b2', 70, 680, 'ONE POST · REPORTED', '#ff6b3d', 180, 940),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('kendall') - .2, .35, 60); pop('b2', t, w('paid') - .3); cnt('b2n', t, w('quarter') - .1, 1, 0, 250000, fmt); });
// 3 gravel lot
scene(TX('c0', 70, 230, 200, '3', 'color:#ff6b3d') + TILE('c1', 70, 480, 450, 420, I.palm(300), 'Island') + ARW('c2', 535, 690, 585, 690, '#ff6b3d') +
  TILE('c3', 590, 480, 420, 420, I.lot(330), 'Gravel lot') + MO('c4', 70, 960, 40, 'GREAT EXUMA · 2017', 'color:#9dbccd'),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('private') - .2, .35, 60); draw('c2', t, w('turned')); pop('c3', t, w('gravel') - .2, .35, 60); pop('c4', t, w('great') - .3, .3, 10); });
// 4 fake tickets
scene(TX('d0', 70, 230, 200, '4', 'color:#ff6b3d') + MO('d1', 280, 300, 40, 'OUT ON BAIL', 'color:#ff6b3d') + ICO('d2', 70, 500, I.ticket(900, 'MET GALA')) + ICO('d3', 70, 820, I.ticket(900, 'GRAMMYS')) +
  ST('d4', 280, 700, "Didn't exist", 110),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('bail') - .3, .3, 10); pop('d2', t, w('met') - .2, .35, 40); pop('d3', t, w('grammys') - .2, .35, 40); stp('d4', t, w('none') - .05, -8); });
// 5 Fyre 2
scene(TX('e0', 70, 230, 200, '5', 'color:#ff6b3d') + MO('e1', 280, 300, 40, 'FYRE FESTIVAL II · 2025', 'color:#ff6b3d') + BIGN('e2', 70, 560, 'TOP PACKAGE', '#ff6b3d', 170, 940),
  (t, w, s) => { glt('e0', t, s + .02); pop('e1', t, w('tried') - .3, .3, 10); pop('e2', t, w('packages') - .3); cnt('e2n', t, w('one') - .1, 1.1, 0, 1100000, fmt); });
// 6 payoff
scene(TX('f0', 70, 300, 130, 'And not one<br>of these is', 'color:#e6f1f6') + TX('f1', 70, 650, 200, 'made up.', 'color:#ff6b3d'),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('made') - .2); rgb('f1', t > w('made') && t < w('made') + .3 ? 12 : 0); sfx('f1', { t: w('made'), fx: 'thump' }); });
