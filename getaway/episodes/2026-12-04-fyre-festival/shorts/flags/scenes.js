// 0 hook
scene(TX('h0', 70, 230, 120, 'Would you<br>have spotted<br>the', 'color:#9dbccd') + TX('h1', 70, 590, 170, 'Red flags?', 'color:#ff3b47') + ICO('h2', 620, 860, I.qmark(320)),
  (t, w, s) => { $('h0').style.opacity = 1; $('h1').style.opacity = 1; $('h2').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); });
// 1 orange squares
scene(MO('a0', 70, 230, 40, 'DECEMBER 2016', 'color:#ff6b3d') + `<div id="a1">${[...Array(9)].map((_, i) => PH('a1p' + i, 90 + (i % 3) * 320, 310 + Math.floor(i / 3) * 290, 130)).join('')}</div>` +
  ROW('a2', 'Clearly an ad?', 70, 1120, true, 70),
  (t, w, s) => { pop('a0', t, s + .02, .3, 10); for (let i = 0; i < 9; i++) pop('a1p' + i, t, w('influencers') - .3 + i * .07, .25, 40); sfx('a1', { t: w('influencers') - .3, fx: 'tick' }); tk('a2', t, w('clearly')); });
// 2 Escobar island
scene(TILE('b0', 70, 230, 940, 560, I.palm(420), '"Escobar\'s old island"', 'THE AD') + ROW('b1', 'Deal cancelled', 70, 880, true, 80) + MO('b2', 70, 1040, 36, 'FLAG #1', 'color:#ff3b47'),
  (t, w, s) => { pop('b0', t, s + .02, .35, 60); tk('b1', t, w('cancel'), true); pop('b2', t, w('cancel'), .3, 10); });
// 3 gravel lot
scene(TILE('c0', 70, 230, 940, 560, I.lot(560), 'A gravel lot') + TX('c1', 70, 870, 110, 'Still sold as<br>"<span style="color:#ff6b3d">Fyre Cay</span>"') + MO('c2', 640, 1100, 36, 'FLAG #2', 'color:#ff3b47'),
  (t, w, s) => { pop('c0', t, w('gravel') - .3, .35, 60); glt('c1', t, w('marketing') - .2); pop('c2', t, w('fyre') - .1, .3, 10); });
// 4 tents
scene(ICO('d0', 70, 260, I.villa(420)) + ICO('d1', 560, 300, I.tent(420)) + ARW('d2', 490, 420, 560, 420, '#ff6b3d') + BIGN('d3', 70, 760, 'PACKAGES · UP TO', '#ff6b3d', 150, 940) + MO('d4', 70, 1100, 36, 'FLAG #3', 'color:#ff3b47'),
  (t, w, s) => { pop('d0', t, w('villas') - .3, .35); dim(['d0'], t, w('disaster'), .3); draw('d2', t, w('become')); pop('d1', t, w('disaster') - .2, .35, 50); pop('d3', t, w('packages') - .3); cnt('d3n', t, w('twelve') - .1, .9, 0, 12000, fmt); pop('d4', t, w('dollars'), .3, 10); });
// 5 fake numbers
scene(DOC('e0', 70, 260, 940, 560, 'NUMBERS SHOWN TO INVESTORS', 'RECONSTRUCTION', [['BOOKINGS', 'e0a', 1], ['REAL    ', 'e0b', 1]]) + ST('e1', 330, 640, 'Fake', 150) + MO('e2', 70, 900, 32, 'SOURCE: U.S. ATTORNEY, S.D.N.Y., 2018', 'color:#9dbccd'),
  (t, w, s) => { pop('e0', t, s + .02, .35); ty('e0a', t, w('numbers') - .2, w('investors') + .2, '2,500+ / MONTH'); ty('e0b', t, w('investors') + .2, w('investors') + .8, '60 / YEAR'); stp('e1', t, w('fake') - .05, -8); pop('e2', t, s + .3, .3, 10); });
// 6 payoff question
scene(TX('f0', 70, 260, 120, 'Hundreds still<br>flew in.', 'color:#9dbccd') + TX('f1', 70, 620, 160, 'Would <span style="color:#ff6b3d">you</span><br>have bought<br>a ticket?'),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('would') - .2); rgb('f1', t > w('ticket') && t < w('ticket') + .3 ? 12 : 0); sfx('f1', { t: w('ticket'), fx: 'thump' }); });
