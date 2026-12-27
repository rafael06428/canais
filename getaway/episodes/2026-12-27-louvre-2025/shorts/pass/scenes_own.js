// 0 hook (frame 0): the login box with LOUVRE
scene(TX('h1', 70, 230, 100, 'The password:') + ICO('h0', 70, 430, I.login(940, 'h0')) + ST('h4', 230, 1080, 'REPORTED · 2014 AUDIT', 64),
  (t, w, s) => { hook(['h0'], t, 'h1'); $('h0pw').textContent = 'LOUVRE'; rgb($('h0pw'), t < .4 ? 8 : 0); stp('h4', t, w('reportedly') - .1, -5); });
// 1 the 2014 audit
scene(CH('a0', 74, 215, '// 2014 · security audit') + TX('a1', 70, 290, 110, 'Audit: ' + OR('2014')) + CHIPR('a2', 70, 450, 'Reported by a French newspaper', '#7fd6ff', 46) + ICO('a3', 210, 600, I.screen(660, false)) + LBL('a4', 70, 1150, 'SURVEILLANCE SERVER', 40),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('audit') - .3); pop('a2', t, w('newspaper') - .3, .3, 20); pop('a3', t, w('surveillance') - .4, .35, 30); pop('a4', t, w('server') - .2, .3, 20); });
// 2 2019 warning: a ladder
scene(TX('b0', 70, 230, 120, OR('2019')) + TX('b1', 70, 380, 90, 'A warning:') + ROW('b2', 'Balcony reachable', 70, 520, false, 72) + ICO('b3', 600, 600, I.ladder(560)) + ST('b4', 90, 900, 'BY LADDER', 96),
  (t, w, s) => { glt('b0', t, s + .02); glt('b1', t, w('warned') - .3); tk('b2', t, w('balcony')); pop('b3', t, w('ladder') - .4, .35, 30); stp('b4', t, w('ladder') - .1, -6); });
// 3 2025: the basket lift reaches the balcony
scene(TX('c0', 70, 230, 120, OR('2025')) + ICO('c1', 70, 420, QUAY('c1', 940)) + TX('c2', 70, 1110, 84, 'A ' + OR('basket lift')),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, s + .05, .35, 30); liftK('c1', p(t, w('reached') - .3, 1.8)); glt('c2', t, w('basket') - .3); });
// 4 the only outdoor camera faced the other way
scene(TX('d0', 70, 230, 96, 'The only camera') + TX('d1', 70, 350, 96, 'faced the ' + OR('other way')) + ICO('d2', 130, 560, I.ccam(820, 'd2')) + ST('d3', 220, 1110, 'BALCONY: NOT COVERED', 64),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('other') - .3); pop('d2', t, w('camera') - .4, .35, 30); SET('d2cn', 'opacity', (.25 + .2 * Math.sin(t * 6)).toFixed(2)); stp('d3', t, w('way') + .2, -5); });
// 5 loop: 8 minutes, 8 jewels, the password again
scene(PL('e0', 70, 230, 450, 260, 'MINUTES', '8', '#ff6b3d', 150) + PL('e1', 560, 230, 450, 260, 'CROWN JEWELS', '8', '#d6b25a', 150) + ST('e2', 300, 540, 'GONE', 100) + ICO('e3', 140, 720, I.login(800, 'e3')),
  (t, w, s) => { pop('e0', t, w('minutes') - .3, .35, 30); pop('e1', t, w('crown') - .3, .35, 30); stp('e2', t, w('gone') - .1, -6); pop('e3', t, w('password') - .4, .35, 30); ty('e3pw', t, w('louvre') - .3, w('louvre') + .3, 'LOUVRE'); });
