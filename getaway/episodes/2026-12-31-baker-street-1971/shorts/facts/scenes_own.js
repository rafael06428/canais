// 0 hook (frame 0): the umbrella, big
scene(ICO('h0', 50, 700, I.umbr(980)) + TX('h1', 70, 230, 96, 'Baker Street 1971:') + TX('h2', 70, 360, 120, 'an ' + OR('umbrella') + '…') + TX('h3', 70, 960, 80, 'to measure a vault'),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h2'); $('h0').style.transform = `rotate(${-4 + Math.sin(t * 1.4) * 2}deg)`; });
// 1 fact one: the box, visits, measuring
scene(CH('a0', 74, 215, '// Fact 1 · the inside man') + ICO('a1', 70, 300, I.dbox(420, 'a1b')) + ICO('a2', 560, 300, I.tiles(440, 'a2t')) + BQ2('a3', 70, 680, 'ARMS', '#e6f1f6') + BQ2('a4', 330, 680, 'TILES', '#e6f1f6') + BQ2('a5', 600, 680, 'UMBRELLA', '#ff6b3d') + ICO('a6', 50, 850, I.umbr(980)),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('box') - .3); pop('a2', t, w('measured') - .3); SET('a2tr', 'opacity', t > w('tiles') ? .5 : 0); pop('a3', t, w('arms') - .2); pop('a4', t, w('tiles') - .2); pop('a5', t, w('umbrella') - .2); slideX('a6', t, w('umbrella') - .3, .5, -300); });
// 2 fact two: tunnel under a chicken restaurant
scene(CH('b0', 74, 215, '// Fact 2 · the tunnel') + VBSX('b1x', 330) + TX('b2', 70, 1000, 96, OR('40 ft') + ' · weekends only'),
  (t, w, s) => { pop('b0', t, s + .02); $('b1xtn').style.strokeDashoffset = 1 - eo(p(t, w('dug') - .2, 2)); glt('b2', t, w('weekends') - .3); });
// 3 fact three: radio amateur taped it live
scene(CH('c0', 74, 215, '// Fact 3 · on the air') + ICO('c1', 70, 300, I.walkie(170, 'c1w')) + ICO('c2', 330, 330, I.ham(680, 'c2r')) + ICO('c3', 230, 760, I.cass(620, 'c3c')),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, s + .05); sigV('c1w', t, s); pop('c2', t, w('radio') - .3); pop('c3', t, w('taped') - .3); recV('c3c', t, w('taped')); });
// 4 fact four: hundreds of banks; vault locked; moved on
scene(CH('d0', 74, 215, '// Fact 4 · Sunday') + BIGN('d1', 70, 300, 'BANKS CHECKED', '#ff6b3d', 200, 940) + ICO('d2', 70, 640, I.vault(440, 0, 0)) + ST('d3', 520, 760, 'LOCKED', 90) + ST('d4', 440, 960, 'MOVED ON', 90),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .1); cnt('d1n', t, s + .2, 1.2, 0, 750, v => Math.round(v) + '+'); pop('d2', t, w('right') - .3); stp('d3', t, w('locked') - .1, -6); stp('d4', t, w('moved') - .1, 5); });
// 5 fact five: files closed until 2071
scene(CH('e0', 74, 215, '// Fact 5 · the archives') + ICO('e1', 160, 320, I.arch(760)) + TX('e2', 70, 1000, 96, 'Closed until ' + OR('2071')),
  (t, w, s) => { pop('e0', t, s + .02); pop('e1', t, s + .1); glt('e2', t, w('closed') - .3); });
// 6 loop line
scene(ICO('f0', 50, 700, I.umbr(980)) + TX('f1', 70, 260, 110, 'And not ' + OR('one') + ' of these') + TX('f2', 70, 400, 110, 'is made up.'),
  (t, w, s) => { ONN(['f0']); glt('f1', t, s + .05); glt('f2', t, w('made') - .3); });
