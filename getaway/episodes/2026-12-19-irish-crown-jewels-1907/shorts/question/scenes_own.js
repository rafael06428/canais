// 0 hook
scene(TX('h0', 70, 215, 84, 'Irish Crown Jewels', 'color:#9dbccd') + TX('h1', 70, 315, 140, 'Who mailed<br>the ' + OR('empty box?')) + ICO('h2', 140, 640, I.parcel(800, '1928')),
  (t, w, s) => { hook(['h0', 'h1', 'h2'], t, 'h1'); $('h2').style.transform = `rotate(${-3 + Math.sin(t * 3) * 2.5}deg)`; });
// 1 the theft
scene(CLK('a0', 70, 215) + ICO('a1', 290, 390, I.safe(470, { id: 'a' })) + ROW('a2', 'Broken lock', 70, 930, true, 84) + [0, 1].map(i => ICO('a3' + i, 70 + i * 480, 1060, I.gkey(440))).join(''),
  (t, w, s) => { pop('a0', t, s + .02); ty('a0t', t, s + .05, s + .8, 'JUL 1907'); pop('a1', t, s + .05, .3, 40); const k = .7 * eo(p(t, w('vanish') - .1, .8)); DOORK('a', k); sfx('ax', { t: w('vanish'), fx: 'thump' }); tk('a2', t, w('broken'), true); pop('a30', t, w('two') - .1, .3, 40); pop('a31', t, w('two') + .12, .3, 40); });
// 2 a prank?
scene(TX('b0', 70, 215, 140, 'A ' + OR('prank?')) + ICO('b1', 70, 420, I.per(330, 'V')) + LBL('b2', 70, 800, 'THE KEEPER: ARTHUR VICARS', 40) + ICO('b3', 480, 470, I.mail(480)) + CHIPR('b4', 70, 920, 'Waiting for a parcel', '#e2bd4e', 92),
  (t, w, s) => { glt('b0', t, w('prank') - .4); pop('b1', t, s + .05, .3, 40); pop('b2', t, w('keeper') - .1, .3, 10); pop('b3', t, w('come') - .3, .35, 60); $('b3').style.transform += ` rotate(${Math.sin(t * 4) * 5}deg)`; pop('b4', t, w('waits') - .1, .3, 30); });
// 3 blame
scene(ROW('c0', 'The jewels: never', 70, 220, true, 84) + ROW('c1', 'His job: gone', 70, 350, true, 84) + ICO('c2', 70, 520, I.per(400, 'V')) + ICO('c3', 600, 520, I.per(400, '?')) + LBL('c5', 610, 975, 'THE FRIEND', 48) + ST('c4', 120, 1060, 'Never charged', 124),
  (t, w, s) => { tk('c0', t, w('never'), true); tk('c1', t, w('job'), true); pop('c2', t, s + .1, .3, 40); pop('c3', t, w('friend') - .3, .35, 60); pop('c5', t, w('friend'), .3, 10); stp('c4', t, w('charged') - .2, -5); });
// 4 1928
scene(CLK('d0', 70, 215) + ICO('d1', 110, 440, I.parcel(860, '1928')) + ICO('d2', 120, 470, I.cbox(840)) + TX('d3', 70, 1040, 120, 'The ' + OR('1831 box')),
  (t, w, s) => { pop('d0', t, s + .02); ty('d0t', t, w('in 1928') - .1, w('in 1928') + .5, '1928'); const o = w('original') - .1; const k = eo(p(t, w('something') - .3, .5)); $('d1').style.opacity = p(t, w('something') - .3, .2) * (1 - p(t, o, .25)); $('d1').style.transform = `translateY(${(1 - k) * -300}px) rotate(${-2 + Math.sin(t * 3) * 2}deg)`; sfx('dx', { t: w('something') + .1, fx: 'thump' }); pop('d2', t, o + .05, .35, 50); glt('d3', t, w('made') - .2); });
// 5 the outline
scene(TX('e0', 70, 215, 170, OR('Empty')) + ICO('e1', 90, 440, I.jbox(900, false, 'e')),
  (t, w, s) => { glt('e0', t, w('empty') - .2); pop('e1', t, s + .02, .35, 40); const g = p(t, w('outline') - .4, .5); $('egh').style.filter = `drop-shadow(0 0 ${g * (14 + 9 * Math.sin(t * 4))}px #9ac0ff)`; });
// 6 loop
scene(TX('f0', 70, 215, 130, 'Sender:') + ST('f1', 100, 400, 'Unknown', 170) + ICO('f2', 190, 700, I.parcel(700, '1928')),
  (t, w, s) => { glt('f0', t, s + .02); stp('f1', t, w('sent'), -5); pop('f2', t, s + .05, .3, 40); $('f2').style.transform += ` rotate(${-3 + Math.sin(t * 3) * 2.5}deg)`; });
