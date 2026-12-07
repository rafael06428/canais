// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 150, OR('POV:')) + TX('h1', 70, 410, 110, 'You find the<br>stolen ' + OR('Mona Lisa')) + MO('h2', 70, 700, 34, 'FLORENCE · DECEMBER 1913', 'color:#9dbccd') + ICO('h3', 360, 800, I.trunk(400, true)),
  (t, w, s) => {
    ['h0', 'h1', 'h2', 'h3'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h3').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`;
  });
// 1 the letter
scene(ICO('a0', 190, 260, I.mail(700)) + TX('a1', 70, 820, 100, 'Signed: ' + OR('"Leonardo"')) + MO('a2', 70, 980, 32, 'A STRANGER WITH SOMETHING TO SHOW', 'color:#9dbccd'),
  (t, w, s) => { pop('a0', t, s + .02, .35, 50); glt('a1', t, w('leonardo') - .4); pop('a2', t, w('show') - .4, .3, 10); });
// 2 false bottom, red silk
scene(CH('b3', 70, 230, '// A small hotel room') + ICO('b0', 140, 300, I.trunk(800, true)) + LBL('b1', 110, 900, 'FALSE BOTTOM', 44, 'color:#ff6b3d') + MO('b2', 70, 1030, 38, 'A WOODEN PANEL IN RED SILK', 'color:#ff3b47'),
  (t, w, s) => { pop('b3', t, s + .02); pop('b0', t, w('trunk') - .3, .35, 60); pop('b1', t, w('false') - .2, .3, 10); pop('b2', t, w('silk') - .5, .3, 10); });
// 3 turn it over
scene(ICO('c0', 290, 250, I.mona(500)) + ICO('c1', 290, 250, I.back(500)) + ST('c2', 330, 740, 'Real', 110) + MO('c3', 70, 1060, 36, "THE LOUVRE'S MARKINGS", 'color:#9dbccd'),
  (t, w, s) => { $('c0').style.opacity = 1; flip('c0', 'c1', t, w('turn')); pop('c3', t, w('markings') - .3, .3, 10); stp('c2', t, w('back') + .1, -8); });
// 4 price, police
scene(BIGN('d0', 70, 240, 'HE WANTS · LIRE', '#ff6b3d', 170, 940) + ROW('d1', 'Museum must examine it', 70, 600, false, 56) + ROW('d2', 'You call the police', 70, 730, false, 56) + ST('d3', 120, 920, 'Arrested', 110),
  (t, w, s) => { pop('d0', t, s + .02, .3); cnt('d0n', t, w('five'), 1.2, 0, 500000); tk('d1', t, w('examine')); tk('d2', t, w('police')); stp('d3', t, w('police') + .4, -6); });
// 5 payoff
scene(RING('e0', 70, 260, '#ff6b3d', 'MONTHS MISSING') + ICO('e1', 560, 230, I.mona(360)) + TX('e2', 70, 820, 100, 'Found in a') + TX('e3', 70, 940, 140, OR('hotel room')),
  (t, w, s) => { pop('e0', t, s + .02, .3); ringSet('e0', t, w('twenty') - .2, 1, 28, 28); pop('e1', t, s + .2, .35, 50); glt('e2', t, w('found') - .2); glt('e3', t, w('hotel') - .3); sfx('e3', { t: w('room'), fx: 'thump' }); });
