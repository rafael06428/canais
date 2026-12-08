// 0 hook
scene(TX('h0', 70, 230, 110, 'Why leave<br>' + OR('this one?')) + PAINT('h1', 250, 520, 580, 700, I.europa()),
  (t, w, s) => { ['h0', 'h1'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0); $('h1').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; });
// 1 Titian's Europa
scene(PAINT('a0', 250, 230, 580, 700, I.europa()) + TX('a1', 70, 980, 110, "Titian's " + OR('Europa')) + MO('a2', 70, 1120, 30, 'ILLUSTRATION, NOT THE REAL PAINTING', 'color:#9dbccd'),
  (t, w, s) => { pop('a0', t, s + .02, .35, 50); glt('a1', t, w('europa') - .3); pop('a2', t, w('valuable') - .3, .3, 10); });
// 2 what they did take
scene(CH('b0', 70, 230, '// What they took') + PAINT('b1', 70, 300, 300, 380, I.storm()) + PAINT('b2', 400, 300, 300, 380, I.couple()) + PAINT('b3', 730, 300, 280, 350, I.concert()) + [0, 1, 2, 3, 4].map(i => ICO('b4' + i, 70 + i * 190, 790, I.jockey(170))).join('') + ST('b5', 120, 1020, 'Cut from frames', 84),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, w('rembrandts') - .4, .3, 40); pop('b2', t, w('rembrandts') - .2, .3, 40); stp('b5', t, w('frames') + .05, -6); pop('b3', t, w('vermeer') - .3, .3, 40); for (let i = 0; i < 5; i++) pop('b4' + i, t, w('degas') - .5 + i * .1, .3, 30); });
// 3 even the eagle
scene(ICO('c0', 290, 300, I.eagle(500)) + TX('c1', 70, 900, 110, 'Even the ' + OR('eagle')),
  (t, w, s) => { pop('c0', t, s + .02, .35, 50); glt('c1', t, w('eagle') - .4); });
// 4 never touched
scene(PAINT('d0', 250, 230, 580, 700, I.europa()) + ST('d1', 190, 980, 'Never touched', 100),
  (t, w, s) => { pop('d0', t, s + .02, .35, 50); stp('d1', t, w('touched') - .1, -6); });
// 5 open question
scene(ROW('e0', "Didn't know?", 70, 300, false, 80) + ROW('e1', 'Shopping list?', 70, 470, false, 80) + ICO('e2', 330, 680, I.qmark(420)) + TX('e3', 70, 1120, 80, OR('Nobody knows')),
  (t, w, s) => { tk('e0', t, w('know')); tk('e1', t, w('list')); pop('e2', t, w('thirty') - .3, .35, 50); glt('e3', t, w('nobody') - .2); });
