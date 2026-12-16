const NUM = (id, n) => TX(id, 70, 220, 200, OR(n));
// 0 hook
scene(TX('h0', 70, 260, 150, OR('5')) + TX('h1', 70, 440, 104, 'Flannan Isles<br>facts that<br>sound ' + OR('made up')) + ICO('h2', 600, 760, I.lh(460, 'h2')),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); rgb('h1', t < .3 ? 10 : 0); beam('h2', t, false); sfx('h0', { t: .05, fx: 'thump' }); });
// 1 steamer saw it dark
scene(NUM('a0', '1') + ICO('a1', 640, 300, I.lh(420, 'a1')) + ICO('a2', 70, 700, I.steam(560)) + TX('a3', 70, 980, 76, 'Warning: ' + OR('too late')),
  (t, w, s) => { resetT(['a2']); glt('a0', t, s + .02); pop('a1', t, s + .1, .3, 30); beam('a1', t, false); const k = eo(p(t, w('steamer') - .4, 2)); $('a2').style.left = (-500 + k * 570) + 'px'; $('a2').style.opacity = 1; glt('a3', t, w('warning') - .2); });
// 2 six days in port
scene(NUM('b0', '2') + ICO('b1', 70, 520, I.rain(440)) + ICO('b2', 540, 560, I.steam(460)) + PL('b3', 70, 860, 600, 280, 'STUCK IN PORT', '6 DAYS', '#ff6b3d', 130),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('storms') - .3, .35, 30); pop('b2', t, w('ship') - .3, .35, 30); pop('b3', t, w('six') - .3, .35, 40); });
// 3 coat on its peg
scene(NUM('c0', '3') + ICO('c1', 560, 260, I.coat(400)) + TX('c2', 70, 860, 84, 'He went out in') + TX('c3', 70, 960, 100, OR('shirt sleeves')),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('coat') - .3, .35, 40); glt('c2', t, w('went') - .3); glt('c3', t, w('shirt') - .3); });
// 4 damage at 110 ft
scene(NUM('d0', '4') + ISLEV('d', 470) + LBL('d1', 70, 1100, '≈ 110 FT ABOVE THE SEA', 40, 'color:#ffd36b') + ST('d2', 560, 220, 'Damage', 80),
  (t, w, s) => { glt('d0', t, s + .02); isleQuiet('d'); beam('d', t, false); $('dtf').style.opacity = 0; $('dtr').style.strokeDashoffset = 0; stp('d2', t, w('damage'), -6); $('dbx').setAttribute('transform', t > w('damage') ? 'rotate(18 310 600)' : ''); pop('d1', t, w('hundred') - .3, .3, 20); });
// 5 the diary from a magazine
scene(NUM('e0', '5') + ICO('e1', 600, 240, I.magazine(360, '#ff3b47')) + TX('e2', 70, 760, 90, 'The diary of terror:') + TX('e3', 70, 880, 100, OR('a magazine story')),
  (t, w, s) => { glt('e0', t, s + .02); pop('e1', t, w('diary') - .3, .35, 40); glt('e2', t, w('diary') - .3); glt('e3', t, w('magazine') - .3); });
// 6 payoff
scene(TX('f0', 70, 330, 120, 'And not one') + TX('f1', 70, 480, 120, 'of these is') + TX('f2', 70, 630, 140, OR('made up.')) + ICO('f3', 640, 820, I.lh(380, 'f3')),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('these') - .3); glt('f2', t, w('made') - .3); sfx('f2', { t: w('made'), fx: 'thump' }); pop('f3', t, s + .1, .35, -40); beam('f3', t, false); });
