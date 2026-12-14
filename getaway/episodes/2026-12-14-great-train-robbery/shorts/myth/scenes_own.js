// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 70, 'The Great Train Robbers', 'color:#9dbccd') + TX('h1', 70, 320, 130, 'Undone by<br>' + OR('a board game.')) + ICO('h2', 260, 640, I.board(560)) + ST('h3', 560, 1080, 'Myth?', 100),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); shake('h2', t, w('board') + .1, .4, 8); sfx('h2', { t: w('board') + .1, fx: 'thump' }); stp('h3', t, w('game') + .2, -7); });
// 1 the legend
scene(CH('a0', 70, 230, '// The legend · 1963') + TX('a1', 70, 290, 110, 'The ' + OR('perfect crime')) + BIGN('a2', 70, 470, 'GOT AWAY WITH', '#ff6b3d', 150, 940) + ICO('a3', 300, 820, I.stack(480)) + ST('a4', 520, 1060, 'Legend', 90),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('perfect') - .3); pop('a2', t, w('got') - .3, .3, 30); cnt('a2n', t, w('two') - .2, .9, 0, 2600000, v => '£' + num(v)); pop('a3', t, w('million') - .4, .35, 40); stp('a4', t, w('pounds') + .1, -6); });
// 2 the record: glove + battery
scene(CH('b0', 70, 230, '// The record · Aug 8, 1963') + ICO('b1', 90, 300, I.signal(700, false, false, 'bsg')) + ICO('b2', 150, 420, I.glove(180)) + ICO('b3', 600, 820, I.battery(240)) +
  ROW('b4', 'A glove', 560, 340, false, 72) + ROW('b5', 'A battery', 560, 470, false, 72) + LBL('b6', 560, 620, 'THE LINE LOOKS CLOSED', 28, 'color:#ff6b3d'),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05, .3, 20); const gk = eo(p(t, w('glove') - .3, .45)); $('b2').style.opacity = gk; $('b2').style.transform = `translate(${(1 - gk) * 400}px,${(1 - gk) * -200}px)`; sfx('b2', { t: w('glove'), fx: 'whoosh' }); tk('b4', t, w('glove') + .1);
    pop('b3', t, w('battery') - .3, .3, 40); tk('b5', t, w('battery') + .1); const on = t > w('battery') + .2; $('bsgr').setAttribute('fill', on ? '#ff3b47' : '#4a1418'); $('bsgr').style.filter = on ? 'drop-shadow(0 0 26px #ff3b47)' : 'none'; pop('b6', t, w('battery') + .3, .3, 20); });
// 3 the farm, gloves off, Monopoly
scene(ICO('c0', 70, 230, I.farm(460)) + ROW('c1', 'Gloves off', 560, 260, true, 72) + ICO('c2', 120, 560, I.board(560)) + ICO('c3', 700, 700, I.note(300, '5')) + ICO('c4', 720, 900, I.dice(130)) + TX('c5', 70, 1140, 80, 'With the ' + OR('stolen money')),
  (t, w, s) => { pop('c0', t, s + .02, .35, 30); tk('c1', t, w('gloves'), true); pop('c2', t, w('monopoly') - .4, .4, 60); pop('c3', t, w('stolen') - .4, .3, 40); pop('c4', t, w('played') - .2, .3, 40); glt('c5', t, w('stolen') - .3); });
// 4 prints, prison
scene(ICO('d0', 90, 260, I.ketchup(200)) + ICO('d1', 360, 280, I.board(520)) + ICO('d2', 120, 400, I.fp(170, '#ff6b3d')) + ICO('d3', 520, 420, I.fp(210, '#ff6b3d')) + LBL('d4', 70, 760, 'PRINTS ON THE GAME AND A KETCHUP BOTTLE', 30) +
  PL('d5', 70, 860, 940, 300, 'MOST OF THE GANG', 'PRISON', '#ff6b3d', 150),
  (t, w, s) => { pop('d1', t, s + .02, .3, 30); pop('d0', t, w('ketchup') - .4, .3, 30); pop('d3', t, w('fingerprints') - .1, .3, 0); sfx('d3', { t: w('fingerprints'), fx: 'thump', g: .6 }); pop('d2', t, w('ketchup'), .3, 0); pop('d4', t, w('bottle') - .2, .3, 20); pop('d5', t, w('prison') - .5, .3, 40); });
// 5 payoff
scene(TX('e0', 70, 250, 110, 'Months') + TX('e1', 70, 380, 110, 'of planning.') + TX('e2', 70, 570, 120, OR('No plan for')) + TX('e3', 70, 710, 120, OR('the board game.')) + ICO('e4', 390, 880, I.board(300)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('months') - .2); dim(['e0', 'e1'], t, w('never') - .2, .35); glt('e2', t, w('never') - .3); glt('e3', t, w('board') - .4); sfx('e3', { t: w('game'), fx: 'thump' }); pop('e4', t, w('board') - .2, .35, -60); });
