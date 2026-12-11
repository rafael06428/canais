// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 330, 120, 'The perfect<br>' + OR('crime?')) + ICO('h2', 300, 640, I.vault(480)) + ST('h3', 90, 1080, 'Myth', 110),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); spin('h2', t, 0, 8); stp('h3', t, w('crime') + .1, -7); });
// 1 Antwerp 2003: 100+ boxes, $100M+
scene(CH('a0', 70, 230, '// Antwerp, Belgium · Feb 2003') + ICO('a1', 70, 300, I.boxes(940, 9, 5, 'mb')) + BIGN('a2', 70, 860, 'GONE IN ONE WEEKEND', '#ff6b3d', 150, 940) + CAP('a3', 76, 1180, 'VAULT TWO FLOORS UNDERGROUND · RECONSTRUCTION'),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05, .3, 30); const n = Math.floor(45 * p(t, w('empty') - .2, 2.2)); for (let i = 0; i < 45; i++) $('mb' + i).setAttribute('fill', i < n && (i * 7) % 10 < 7 ? '#ff6b3d' : '#5d7486'); sfx('a1', { t: w('empty'), fx: 'rattle', d: 2 });
    pop('a3', t, w('underground') - .3, .3, 20); pop('a2', t, w('million') - .8); cnt('a2n', t, w('million') - .7, .9, 0, 100, v => '$' + Math.round(v) + 'M+'); });
// 2 garbage by the motorway
scene(CH('b0', 70, 230, '// Soon after') + ICO('b1', 70, 320, I.trees(940)) + ICO('b2', 360, 640, I.bag(360)) + LBL('b3', 70, 1060, 'NEXT TO THE E19 MOTORWAY', 44, 'color:#e2bd4e'),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05, .3, 30); pop('b2', t, w('garbage') - .3, .35, 60); shake('b2', t, w('dumped'), .4, 8); pop('b3', t, w('motorway') - .4, .3, 20); });
// 3 what was inside
scene(CH('c0', 70, 230, '// What was inside') + ICO('c1', 70, 300, I.envelope(460)) + ICO('c2', 640, 280, I.receipt(330, 'VIDEO SYSTEM', 'L. NOTARBARTOLO')) + ICO('c3', 120, 850, I.sandwich(820)) + LBL('c4', 120, 1160, 'HALF-EATEN · SALAMI', 44, 'color:#ff6b3d'),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, s + .05, .3, 40); pop('c2', t, w('receipt') - .3, .3, 40); stp('c2', t, w('name') + .1, -5); pop('c3', t, w('half') - .3, .35, 60); pop('c4', t, w('salami'), .3, 20); });
// 4 payoff
scene(TX('e0', 70, 260, 110, 'Caught by', 'color:#9dbccd') + TX('e1', 70, 390, 150, OR('their own<br>trash.')) + ROW('e2', 'Thieves: caught', 70, 820, false, 70) + ROW('e3', 'Diamonds: never found', 70, 960, true, 70),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('trash') - .35); sfx('e1', { t: w('trash') - .35, fx: 'thump' }); tk('e2', t, w('caught') + .1); tk('e3', t, w('never'), true); });
