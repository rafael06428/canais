// 0 hook (visible at frame 0)
scene(VMAP('h', `<path id="htf" d="${TRIV}" fill="rgba(255,107,61,.25)"/>` + `<path d="${TRIV}" fill="none" stroke="#ff6b3d" stroke-width="10" stroke-linejoin="round"/>`) + TX('h0', 70, 230, 84, 'Flight 19', 'color:#9dbccd') + TX('h1', 70, 330, 110, 'Only proven<br>' + OR('triangle:')) + ST('h2', 300, 990, 'The flight plan', 84),
  (t, w, s) => { ['h0', 'h1'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); stp('h2', t, w('flight', 1), -6); });
// 1 the legend
scene(CH('a0', 70, 220, '// The legend · 1945') + [0, 1, 2, 3, 4].map(i => ICO('a1' + i, 90 + i * 185, 330, I.av(170, 0))).join('') + TX('a2', 70, 560, 100, 'Bermuda') + TX('a3', 70, 670, 100, OR('Triangle')) + ROW('a4', 'Calm weather', 70, 830, false, 70) + ROW('a5', 'Simply vanished', 70, 960, false, 70),
  (t, w, s) => { pop('a0', t, s + .02); for (let i = 0; i < 5; i++) pop('a1' + i, t, s + .05 + i * .08, .3, 30); glt('a2', t, w('bermuda') - .3); glt('a3', t, w('triangle') - .2); tk('a4', t, w('calm')); tk('a5', t, w('vanished')); for (let i = 0; i < 5; i++) $('a1' + i).style.opacity = Math.min(+$('a1' + i).style.opacity, 1 - p(t, w('vanished') + i * .1, .4)); });
// 2 the record: the route was a triangle
scene(VMAP('b', LINE('b1', TRIV, '#ff6b3d', 10) + DOT('b2', MV.fll, '#7fd6ff', 16)) + CH('b0', 70, 220, '// The record') + TX('b3', 70, 300, 100, 'The route was') + TX('b4', 70, 410, 120, OR('a triangle')) + CHIPR('b5', 600, 1100, 'E → N → HOME', '#ffd36b', 50),
  (t, w, s) => { pop('b0', t, s + .02); pop('b2', t, s + .05, .3, 0); glt('b3', t, w('training') - .3); glt('b4', t, w('triangle') - .3); drawP('b1', t, w('east') - .3, 1.8); pop('b5', t, w('home') - .3, .3, 20); });
// 3 rough weather, compasses, the Keys
scene(ROW('c0', 'Weather: rough', 70, 230, false, 70) + ICO('c1', 640, 200, I.rain(380)) + ICO('c2', 90, 420, I.compass(420, 'c2')) + ROW('c3', 'Compasses failed?', 530, 470, true, 56) + CHIPR('c4', 70, 960, 'Sure: the Florida Keys', '#ffd36b', 66),
  (t, w, s) => { tk('c0', t, w('rough')); pop('c1', t, w('weather') - .3, .35, 30); pop('c2', t, w('leader') - .3, .35, 30); $('c2n').setAttribute('transform', `rotate(${Math.sin(t * 3) * 70} 150 150)`); tk('c3', t, w('compasses'), true); pop('c4', t, w('keys') - .5, .35, 40); });
// 4 the fix, never sent
scene(VMAP('d', `<circle id="d1" cx="${MV.fix[0]}" cy="${MV.fix[1]}" r="${FLV.R}" fill="rgba(255,59,71,.13)" stroke="#ff3b47" stroke-width="6" stroke-dasharray="18 12" opacity="0"/>` + DOT('d2', MV.fix, '#ff3b47', 16) + `<circle id="d3" cx="${MV.fix[0]}" cy="${MV.fix[1]}" r="16" fill="none" stroke="#ff3b47" stroke-width="5"/>`) + TX('d0', 70, 230, 100, 'Radio ' + OR('fix')) + ST('d4', 220, 980, 'Never sent', 100),
  (t, w, s) => { glt('d0', t, w('fix') - .4); $('d1').setAttribute('opacity', p(t, w('fix') - .2, .5)); pop('d2', t, w('fix') - .2, .3, 0); pulse('d3', t, w('fix'), 16, 80); stp('d4', t, w('never') + .1, -6); });
// 5 payoff
scene(VMAP('e', `<path id="e1" d="${TRIV}" fill="rgba(255,107,61,.25)" opacity="0"/>` + LINE('e2', TRIV, '#ff6b3d', 10)) + STK('e0', 70, 230, 80, 'No strange force') + TX('e3', 70, 360, 100, 'The only') + TX('e4', 70, 470, 120, OR('triangle')),
  (t, w, s) => { pop('e0', t, s + .02, .3, 20); strike('e0k', t, s + .6); glt('e3', t, w('only') - .3); glt('e4', t, w('triangle') - .3); drawP('e2', t, w('triangle') - .2, 1.2); $('e1').setAttribute('opacity', p(t, w('flight') - .3, .4)); });
