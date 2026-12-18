// 0 hook
scene(VW_('h9', 1060) + ICO('h2', 110, 640, I.deer(800, { torn: 1 })) + TX('h0', 70, 215, 84, 'Carroll A. Deering', 'color:#9dbccd') + TX('h1', 70, 315, 118, '5 ghost ship facts<br>that sound ' + OR('made up')),
  (t, w, s) => { wv('h9', t, 6); hook(['h0', 'h1', 'h2'], t, 'h1'); $('h2').style.transform = `rotate(${-3 + Math.sin(t * 1.3)}deg)`; });
// 1 three cats
scene(TX('a0', 70, 215, 200, OR('1')) + TX('a1', 300, 250, 110, 'The only crew') + CATS('a2', 560) + TX('a3', 70, 920, 170, '3 ' + OR('cats')) + LBL('a4', 70, 1120, 'RESCUED FEBRUARY 4, 1921', 36),
  (t, w, s) => { glt('a0', t, s + .02); glt('a1', t, w('only') - .3); for (let i = 0; i < 3; i++) { pop('a2' + i, t, w('three') - .3 + i * .15, .3, 60); $('a2' + i).style.transform += ` rotate(${Math.sin(t * 3 + i * 2) * 3}deg)`; } glt('a3', t, w('cats') - .2); pop('a4', t, w('rescuers') - .2, .3, 10); });
// 2 the galley
scene(TX('b0', 70, 215, 200, OR('2')) + ICO('b1', 90, 420, I.stove(900)) + CHIPR('b2', 70, 1110, 'Pea soup', '#7fae4a', 58) + CHIPR('b3', 355, 1110, 'Spareribs', '#ff6b3d', 58) + CHIPR('b4', 680, 1110, 'Coffee', '#e6f1f6', 58) + TX('b5', 300, 258, 92, 'Dinner, ' + OR('no diners')),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, s + .1, .35, 50); pop('b2', t, w('pea') - .2, .3, 30); pop('b3', t, w('spareribs') - .2, .3, 30); pop('b4', t, w('coffee') - .2, .3, 30); glt('b5', t, w('galley') - .4); });
// 3 wheel + sledgehammer
scene(TX('c0', 70, 215, 200, OR('3')) + ICO('c1', 270, 380, I.swheel(520)) + ICO('c2', 270, 380, I.swheel(520, true)) + ICO('c3', 420, 840, I.sledge(600)) + ST('c4', 330, 250, 'Smashed', 110) + LBL('c5', 70, 1140, '9-POUND SLEDGEHAMMER', 44),
  (t, w, s) => { glt('c0', t, s + .02); const h = w('smashed'); $('c1').style.opacity = t < h ? p(t, s, .25) : 0; $('c2').style.opacity = t >= h ? 1 : 0; $('c2').style.transform = ''; shake('c2', t, h, .5, 16); stp('c4', t, h + .1, -6); pop('c3', t, w('nine') - .3, .35, 60); pop('c5', t, w('sledgehammer') - .3, .3, 10); });
// 4 five departments
scene(TX('d0', 70, 215, 200, OR('4')) + TX('d1', 300, 250, 110, '5 departments') + ['Commerce', 'State', 'Treasury', 'Navy', 'Justice'].map((x, i) => CHIPR('d2' + i, [70, 560, 70, 560, 70][i], 480 + Math.floor(i / 2) * 150, x, '#7fd6ff', 78)).join('') + ICO('d3', 560, 780, I.capitol(400)) + ST('d4', 130, 1025, 'Not solved', 96),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('five') - .2); for (let i = 0; i < 5; i++) pop('d2' + i, t, w('departments') - .1 + i * .15, .3, 30); pop('d3', t, w('government') - .2, .35, 40); stp('d4', t, w("couldn't"), -5); });
// 5 Christopher Columbus
scene(TX('e0', 70, 215, 200, OR('5')) + ICO('e1', 70, 450, I.mbot(640)) + ICO('e2', 700, 420, I.person(300, 'G')) + TX('e3', 70, 790, 104, 'Christopher') + TX('e4', 70, 905, 104, OR('Columbus') + ' Gray') + ST('e5', 220, 1045, 'Wrote it himself', 88),
  (t, w, s) => { glt('e0', t, s + .02); pop('e1', t, w('pirate') - .3, .35, 40); pop('e2', t, w('man') - .3, .35, 40); glt('e3', t, w('christopher') - .2); glt('e4', t, w('columbus') - .2); stp('e5', t, w('himself'), -5); });
// 6 payoff
scene(TX('f0', 70, 260, 140, 'Not one') + TX('f1', 70, 410, 140, 'is ' + OR('made up.')) + CATS('f2', 760),
  (t, w, s) => { glt('f0', t, w('not') - .3); glt('f1', t, w('made') - .3); for (let i = 0; i < 3; i++) { pop('f2' + i, t, s + .1 + i * .1, .3, 40); $('f2' + i).style.transform += ` rotate(${Math.sin(t * 3 + i * 2) * 3}deg)`; } });
