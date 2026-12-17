// 0 hook
scene(TX('h0', 70, 230, 96, 'Flight 19', 'color:#9dbccd') + TX('h1', 70, 340, 130, '5 facts<br>that sound<br>' + OR('made up')) + [0, 1, 2, 3, 4].map(i => ICO('h2' + i, 90 + i * 185, 900, I.av(170, 0))).join(''),
  (t, w, s) => { ['h0', 'h1'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); for (let i = 0; i < 5; i++) { $('h2' + i).style.opacity = 1; $('h2' + i).style.transform = `translateY(${Math.sin(t * 2 + i) * 10}px)`; } const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); });
// 1 no clocks
scene(TX('a0', 70, 220, 200, OR('1')) + ICO('a1', 560, 220, I.watch(320)) + TX('a2', 70, 640, 100, 'No clock') + TX('a3', 70, 750, 100, OR('fitted')) + LBL('a4', 70, 900, 'PILOTS USED WRISTWATCHES', 40),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, s + .1, .35, 40); glt('a2', t, w('clock') - .3); glt('a3', t, w('fitted') - .3); pop('a4', t, w('wristwatches') - .4, .3, 20); });
// 2 asked for someone else
scene(TX('b0', 70, 220, 200, OR('2')) + ICO('b1', 560, 220, I.person(320)) + ROW('b2', 'Asked for someone else', 70, 640, true, 62) + ST('b3', 120, 850, 'No one free', 100),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, s + .1, .35, 40); tk('b2', t, w('someone'), true); stp('b3', t, w('available'), -6); });
// 3 the rescue plane vanished too
scene(TX('c0', 70, 220, 200, OR('3')) + ICO('c1', 70, 520, I.mariner(900)) + TX('c2', 70, 920, 100, 'Vanished ' + OR('too')) + LBL('c3', 70, 1060, '< 30 MIN AFTER TAKEOFF', 44),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('flying') - .3, .4, 40); $('c1').style.opacity = Math.min(+$('c1').style.opacity, 1 - p(t, w('vanished') + .2, .6) * .8); glt('c2', t, w('vanished') - .3); pop('c3', t, w('half') - .3, .3, 20); });
// 4 flames 100 feet high
scene(TX('d0', 70, 220, 200, OR('4')) + ICO('d1', 600, 200, I.flame(300)) + ICO('d2', 90, 760, I.ship(560)) + BIGN('d3', 70, 460, 'FLAMES · FEET HIGH', '#ff6b3d', 160, 520),
  (t, w, s) => { glt('d0', t, s + .02); pop('d2', t, w('tanker') - .3, .35, 30); pop('d1', t, w('flames') - .3, .35, 60); pop('d3', t, w('flames') - .3, .3, 30); cnt('d3n', t, w('hundred') - .2, .6, 0, 100); });
// 5 1991 wreck: not Flight 19
scene(TX('e0', 70, 220, 200, OR('5')) + TX('e1', 330, 260, 100, '1991') + [0, 1, 2, 3, 4].map(i => ICO('e2' + i, 60 + (i % 2) * 480, 460 + Math.floor(i / 2) * 180, I.avside(440, '#56676f'))).join('') + ST('e3', 180, 1060, 'Not Flight 19', 90),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, s + .1); for (let i = 0; i < 5; i++) pop('e2' + i, t, w('avengers') - .3 + i * .1, .35, 30); stp('e3', t, w('none') + .1, -6); });
// 6 payoff
scene(TX('f0', 70, 300, 120, 'Not one') + TX('f1', 70, 430, 120, 'is ' + OR('made up.')) + [0, 1, 2, 3, 4].map(i => ICO('f2' + i, 90 + i * 185, 800, I.av(170, 0))).join(''),
  (t, w, s) => { glt('f0', t, w('not') - .3); glt('f1', t, w('made') - .3); for (let i = 0; i < 5; i++) pop('f2' + i, t, s + .1 + i * .08, .3, 30); });
