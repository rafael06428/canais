// 0 hook (frame 0): the archive box, big
scene(ICO('h0', 160, 560, I.arch(760)) + TX('h1', 70, 230, 96, 'Baker Street 1971:') + TX('h2', 70, 360, 120, 'closed till ' + OR('2071?')),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); $('h0').style.transform = `rotate(${Math.sin(t * 1.4) * 1.5}deg)`; });
// 1 tunnel + 268 boxes
scene(CH('a0', 74, 215, '// London · 1971') + ICO('a1', 70, 300, I.bwall(940, 10, 6, 'a1w')) + BIGN('a2', 70, 860, 'BOXES OPENED', '#ff3b47', 200, 940),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .1); for (let k = 0; k < 60; k++) SET('a1w' + k, 'fill', t > w('two') - .3 + k * .025 ? '#1d2630' : '#8fa3b3'); pop('a2', t, w('two') - .4); cnt('a2n', t, w('two') - .3, 1.4, 0, 268); });
// 2 four to prison, rest never convicted, loot never found
scene(CH('b0', 74, 215, '// What happened next') + [0, 1, 2, 3].map(i => ICO('b1' + i, 70 + i * 240, 300, I.jail(200))).join('') + TX('b2', 70, 560, 96, OR('4') + ' to prison') + TX('b3', 70, 720, 96, 'The rest: ' + OR('never convicted')) + ST('b4', 120, 950, 'MOST LOOT: NEVER FOUND', 64),
  (t, w, s) => { pop('b0', t, s + .02); [0, 1, 2, 3].forEach(i => pop('b1' + i, t, s + .1 + i * .1, .25, 20)); glt('b2', t, w('prison') - .4); glt('b3', t, w('never') - .3); stp('b4', t, w('loot') - .1, -4); });
// 3 archives until January 2071
scene(CH('c0', 74, 215, '// The National Archives') + ICO('c1', 70, 300, I.arch(560)) + ICO('c2', 660, 340, I.cal(340, 'JAN', '2071', '#ff3b47')) + TX('c3', 70, 860, 96, OR('Hundreds') + ' of pages') + TX('c4', 70, 1000, 96, 'closed'),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, s + .1); pop('c2', t, w('january') - .4); glt('c3', t, w('hundreds') - .3); glt('c4', t, w('closed') - .3); });
// 4 rumors, no evidence
scene(CH('d0', 74, 215, '// The rumors') + ICO('d1', 200, 420, I.dbox(640, 'd1b', true)) + ICO('d2', 380, 260, I.crown(320, 'd2c')) + ST('d3', 200, 900, 'NO EVIDENCE SHOWN', 80),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .1); pop('d2', t, w('royal') - .3); if (t > w('royal')) $('d2').style.transform += ` translateY(${Math.sin((t - w('royal')) * 3) * 10}px)`; stp('d3', t, w('evidence') - .1, -5); });
// 5 loop line
scene(ICO('e0', 160, 600, I.arch(760)) + TX('e1', 70, 230, 96, 'What is in a file') + TX('e2', 70, 360, 96, 'nobody can read for') + TX('e3', 70, 470, 110, OR('100 years?')),
  (t, w, s) => { ONN(['e0']); glt('e1', t, s + .05); glt('e2', t, w('nobody') - .3); glt('e3', t, w('hundred') - .3); });
