// 0 hook (frame 0): the door + POV
scene(ICO('h0', 240, 640, I.bdoor(560, 'h0d')) + TX('h1', 70, 230, 120, 'POV:') + TX('h2', 70, 370, 100, 'you buzz ' + OR("Brink's door")),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); });
// 1 just after seven, garage
scene(CH('a0', 74, 215, '// 17 Jan 1950 · Boston') + ICO('a1', 70, 300, I.clk(320)) + TX('a2', 430, 360, 150, OR('~7 PM')) + ICO('a3', 260, 760, I.man(200, '#9dbccd')) + LBL('a4', 70, 1150, 'YOU · GARAGE ATTENDANT', 40),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .1); glt('a2', t, w('seven') - .3); pop('a3', t, w('garage') - .3); pop('a4', t, w('garage')); });
// 2 buzzer, nobody answers
scene(ICO('b1', 340, 400, I.bdoor(400, 'b1d')) + CHIPR('b2', 70, 230, 'BZZZT', '#ffd36b', 120) + TX('b3', 70, 1110, 110, OR('Nobody answers.')),
  (t, w, s) => { pop('b1', t, s + .02); pop('b2', t, w('buzzer') - .2); $('b2').style.transform = ''; if (t > w('buzzer')) shake('b2', t, w('buzzer'), .6, 10); glt('b3', t, w('nobody') - .2); });
// 3 shrug, walk away
scene(ICO('c1', 340, 400, I.bdoor(400, 'c1d')) + ICO('c2', 620, 760, I.man(200, '#9dbccd')) + TX('c3', 70, 230, 110, 'You ' + OR('walk away')),
  (t, w, s) => { ONN(['c1']); pop('c2', t, s + .05); $('c2').style.transform += ` translateX(${700 * eo(p(t, w('walk') - .2, 1.6))}px)`; glt('c3', t, w('walk') - .3); });
// 4 other side: seven masked men, fourteen bags
scene(CH('d0', 74, 215, '// The other side of the door') + VGANG('dg', 4, 40, 300, 250, 150) + [...Array(14)].map((_, i) => ICO('db' + i, 60 + (i % 7) * 135, 760 + Math.floor(i / 7) * 160, I.cbag(120, ''))).join('') + BIGN('d1', 70, 1080, 'CANVAS BAGS', '#ff6b3d', 90, 520),
  (t, w, s) => { pop('d0', t, s + .02); for (let i = 0; i < 4; i++) pop('dg' + i, t, w('seven') - .3 + i * .1); for (let i = 0; i < 14; i++) pop('db' + i, t, w('fourteen') - .4 + i * .06, .2, 20); pop('d1', t, w('fourteen') - .3); cnt('d1n', t, w('fourteen') - .2, .6, 0, 14); });
// 5 unhurt; biggest robbery
scene(CH('e0', 74, 215, '// You just walked away from') + TX('e1', 70, 300, 104, 'Tied up, ' + CY('unhurt.')) + BIGN('e2', 70, 480, 'THE BIGGEST US ROBBERY (AT THE TIME)', '#ff6b3d', 200, 940) + ICO('e3', 240, 860, I.bdoor(280, 'e3d')),
  (t, w, s) => { pop('e0', t, s + .02); glt('e1', t, w('tied') - .3); pop('e2', t, w('biggest') - .4); cnt('e2n', t, w('biggest') - .3, .9, 0, 2.775, v => '$' + v.toFixed(2) + 'M'); pop('e3', t, w('walked') - .3); });
