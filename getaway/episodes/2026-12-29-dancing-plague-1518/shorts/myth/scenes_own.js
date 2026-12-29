// 0 hook (frame 0): dancers + "danced to death?"
scene(VSTREET() + VCROWD('hc', 4, 60, 760, 250, 150) + TX('h1', 70, 230, 100, 'Strasbourg 1518:') + TX('h2', 70, 360, 110, 'danced to ' + OR('death?')),
  (t, w, s) => { hook(['h1', 'hc0', 'hc1', 'hc2', 'hc3'], t, 'h2'); vdance('hc', 4, t); });
// 1 the legend
scene(CH('a0', 74, 215, '// The legend') + BIGN('a1', 70, 290, 'DEAD PER DAY (LEGEND)', '#ff3b47', 200, 620) + TX('a2', 70, 660, 120, 'Hundreds ' + OR('dead')) + VCROWD('ac', 3, 160, 860, 280, 120) + ST('a3', 560, 340, 'MYTH', 100),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05); cnt('a1n', t, w('fifteen') - .3, .6, 0, 15); glt('a2', t, w('hundreds') - .3); ONN(['ac0', 'ac1', 'ac2']); vdance('ac', 3, t, .8); stp('a3', t, w('dead') - .1, -6); });
// 2 the record: the city's papers survive
scene(CH('b0', 74, 215, '// The record') + TX('b1', 70, 290, 104, 'The city\'s ' + OR('papers')) + ICO('b2', 60, 470, I.ledger(960, 'b2l', [['SUMMER 1518', '#5a4a36']])) + ST('b3', 300, 960, 'THEY SURVIVE', 90),
  (t, w, s) => { pop('b0', t, s + .02); glt('b1', t, w('papers') - .3); pop('b2', t, s + .1, .4, 50); SET('b2lr0', 'opacity', 1); stp('b3', t, w('survive') - .1, -5); });
// 3 what they describe
scene(CH('c0', 74, 215, '// What they describe') + ROW('c1', 'The dancing', 70, 300, false, 76) + ROW('c2', 'Hired musicians', 70, 450, false, 76) + ROW('c3', 'A ban on drums', 70, 600, false, 76) + ROW('c4', 'Trips to a shrine', 70, 750, false, 76) +
  ICO('c5', 760, 920, I.dpdrum(240)) + ICO('c6', 100, 930, I.shrine(380, 'c6s')),
  (t, w, s) => { pop('c0', t, s + .02); tk('c1', t, w('dancing')); tk('c2', t, w('musicians')); tk('c3', t, w('drums')); tk('c4', t, w('shrine')); pop('c5', t, w('drums') - .3); pop('c6', t, w('shrine') - .3); });
// 4 not a single death
scene(CH('d0', 74, 215, '// Deaths in the 1518 records') + TX('d1', 70, 290, 420, OR('0'), 'line-height:1') + TX('d2', 420, 360, 96, 'deaths') + TX('d3', 420, 470, 96, 'mentioned') + TX('d4', 70, 830, 96, 'Written ' + OR('later')) + ST('d5', 360, 1040, 'RECORD', 100),
  (t, w, s) => { pop('d0', t, s + .02); glt('d1', t, w('single') - .3); shake('d1', t, w('death'), .5, 14); pop('d2', t, w('death') - .2); pop('d3', t, w('death')); glt('d4', t, w('later') - .3); stp('d5', t, w('later') + .2, -6); });
// 5 loop line
scene(VSTREET() + VCROWD('ec', 4, 60, 760, 250, 150) + TX('e1', 70, 240, 100, 'They ' + OR('danced.')) + TX('e2', 70, 380, 84, 'The death toll?') + TX('e3', 70, 490, 84, OR('Nobody wrote it down.')),
  (t, w, s) => { ONN(['ec0', 'ec1', 'ec2', 'ec3']); vdance('ec', 4, t, Math.max(.2, 1 - p(t, w('nobody'), 1.5))); glt('e1', t, s + .05); glt('e2', t, w('famous') - .2); glt('e3', t, w('nobody') - .2); });
