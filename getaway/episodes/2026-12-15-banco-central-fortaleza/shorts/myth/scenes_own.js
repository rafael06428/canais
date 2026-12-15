// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'A perfect bank tunnel,', 'color:#9dbccd') + TX('h1', 70, 340, 116, 'undone by<br>' + OR('a car dealership.')) + ICO('h2', 90, 700, I.carrier(900)) + ST('h3', 600, 1090, 'Myth?', 100),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); shake('h2', t, w('dealership') + .1, .4, 8); sfx('h2', { t: w('dealership') + .1, fx: 'thump' }); stp('h3', t, w('dealership') + .4, -7); });
// 1 the legend: the tunnel
scene(TUNV('a') + CH('a0', 70, 220, '// The legend · Fortaleza, 2005') + LBL('a1', 330, 950, '≈ 78 M', 44, 'color:#ff6b3d') + TX('a2', 70, 1135, 80, OR('3.5 tonnes') + ' of cash'),
  (t, w, s) => { pop('a0', t, s + .02); drawP('as', t, w('dug') - .2, .5); drawP('ah', t, w('meters') - .6, 1.2); drawP('au', t, w('central') - .2, .4); pop('a1', t, w('seventy') - .2, .3, 20); glt('a2', t, w('tonnes') - .4); $('av').style.stroke = t > w('central') ? '#ff6b3d' : '#e6f1f6'; });
// 2 that part is true
scene(ICO('b0', 300, 240, I.bell(460, true)) + ROW('b1', 'No alarm', 70, 760, false, 80) + ROW('b2', 'Unnoticed until Monday', 70, 900, false, 64) + ST('b3', 640, 1060, 'True', 100),
  (t, w, s) => { pop('b0', t, s + .02, .35, 40); tk('b1', t, w('alarm')); tk('b2', t, w('monday')); stp('b3', t, w('true') + .1, -6); });
// 3 can't deposit it: buy cars
scene(ICO('c0', 240, 230, I.stack50(600)) + LBL('c1', 70, 660, '≈ $70M IN R$50 NOTES', 34) + ROW('c2', 'Deposit it', 70, 740, true, 76) + TX('c3', 70, 900, 96, 'So: ' + OR('buy cars')) + ICO('c4', 600, 1040, I.car(300)) + LBL('c5', 70, 1060, 'PAID IN CASH', 34, 'color:#ffd36b'),
  (t, w, s) => { pop('c0', t, s + .02, .35, 40); pop('c1', t, w('million') - .2, .3, 20); tk('c2', t, w('deposit'), true); glt('c3', t, w('bought') - .3); pop('c4', t, w('cars') - .2, .3, 40); pop('c5', t, w('cash') - .2, .3, 20); });
// 4 the car carrier
scene(BMAPV('d', [['fortaleza', '#ff6b3d', 18], ['bh', '#7fd6ff', 18]]) + SVG(LINE('dr', `M${BRV.pts.fortaleza.join(' ')} Q 980 650 ${BRV.pts.bh.join(' ')}`, '#ff6b3d', 8, '')) + CH('d0', 70, 220, '// 4 days later') +
  P('d5', 50, 280, 980, 260, '', 'opacity:.92') + ICO('d1', 60, 900, I.carrier(640)) + LBL('d2', 720, 980, '11 VEHICLES', 34, 'color:#ffd36b') + ROW('d3', 'In the seats', 70, 300, false, 64) + ROW('d4', 'In the spare tires', 70, 420, false, 64),
  (t, w, s) => { pop('d0', t, s + .02); $('dr').setAttribute('stroke-dasharray', '1 1'); drawP('dr', t, s + .1, 1.2); pop('d1', t, w('truck') - .3, .35, 40); pop('d2', t, w('eleven') - .2, .3, 20); tk('d3', t, w('seats')); tk('d4', t, w('spare')); });
// 5 payoff
scene(TX('e0', 70, 250, 100, 'The tunnel:') + TX('e1', 70, 370, 100, 'almost perfect.') + TX('e2', 70, 580, 110, OR('The getaway:')) + TX('e3', 70, 710, 104, OR('a car dealership.')) + ICO('e4', 380, 900, I.car(360)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('almost') - .2); dim(['e0', 'e1'], t, w('getaway') - .2, .35); glt('e2', t, w('getaway') - .3); glt('e3', t, w('dealership') - .5); sfx('e3', { t: w('dealership'), fx: 'thump' }); pop('e4', t, w('dealership') - .2, .35, -60); });
