const NUMB = (id, n) => TX(id, 70, 220, 200, OR(n));
// 0 hook (frame 0)
scene(TX('h0', 70, 240, 150, OR('5') + ' Earhart') + TX('h1', 70, 410, 120, 'facts that sound<br>' + OR('made up')) + ICO('h2', 150, 760, I.electra(800)),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); $('h2').style.transform = `translateX(${Math.sin(t * 2) * 20}px)`; });
// 1 a line, not a mayday
scene(NUMB('a0', '1') + ROW('a1', 'Mayday', 300, 270, true, 90) + Q('a2', 70, 520, 940, 380, 'HER LAST LOGGED MESSAGE, 1937'),
  (t, w, s) => { glt('a0', t, s + .02); tk('a1', t, w('mayday'), true); pop('a2', t, w('line') - .5); ty('a2t', t, w('line') - .4, w('map') + .2, '"We are on the line 157 337."'); });
// 2 the overflight
scene(NUMB('b0', '2') + ICO('b1', 160, 520, I.atoll(760)) + ICO('b2', 0, 440, I.seaplane(220)) + LBL('b3', 300, 290, 'JULY 9, 1937 · NAVY PILOTS', 38) + LBL('b4', 70, 1030, '"SIGNS OF RECENT HABITATION"', 40, 'color:#7fd6ff') + ST('b5', 560, 1080, 'Flew on', 90),
  (t, w, s) => { glt('b0', t, s + .02); pop('b3', t, w('navy') - .3, .3, 20); pop('b1', t, w('island') - .4, .4, 50); const k = p(t, w('flew') - .3, 3); $('b2').style.opacity = k > 0 && k < 1 ? 1 : 0; $('b2').style.transform = `translate(${-240 + k * 1400}px,0)`; pop('b4', t, w('signs') - .3, .3, 20); stp('b5', t, w('flew', 1) + .05, -6); });
// 3 measured, then gone
scene(NUMB('c0', '3') + DOC('c1', 70, 520, 940, 400, 'FIJI · 1941', 'RECONSTRUCTION', [['BONES', 'c1a'], ['MEASURED', 'c1b']]) + ST('c2', 260, 1000, 'Missing', 110),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('measured') - .5, .35, 50); ty('c1a', t, w('bones') - .1, w('bones') + .3, '13'); ty('c1b', t, w('measured'), w('in 1941') + .3, 'YES'); stp('c2', t, w('disappeared') + .05, -6); });
// 4 sonar rock
scene(NUMB('d0', '4') + ICO('d1', 120, 500, I.sonar(840, true)) + LBL('d2', 120, 1080, 'JAN 2024 · WENT VIRAL', 40, 'color:#ff6b3d') + ST('d3', 300, 760, 'A rock', 120),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('sonar') - .4, .35, 50); pop('d2', t, w('viral') - .3, .3, 20); stp('d3', t, w('rock') + .05, -6); });
// 5 lagoon trees
scene(NUMB('e0', '5') + ICO('e1', 120, 500, I.lagoon(840, true)) + LBL('e2', 120, 1080, 'OCT 2026 · NIKUMARORO', 40, 'color:#7fd6ff') + ST('e3', 200, 760, 'Probably trees', 100),
  (t, w, s) => { glt('e0', t, s + .02); pop('e1', t, w('lagoon') - .4, .35, 50); pop('e2', t, w('october') - .3, .3, 20); stp('e3', t, w('trees') + .05, -6); });
// 6 payoff
scene(TX('f0', 70, 330, 130, 'Not one<br>is ' + OR('made up.')) + ICO('f1', 150, 760, I.electra(800)),
  (t, w, s) => { glt('f0', t, w('not') - .3); sfx('f0', { t: w('made') - .2, fx: 'thump' }); pop('f1', t, s + .2, .35, 40); });
