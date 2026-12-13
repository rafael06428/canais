// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'The Dyatlov Pass tent', 'color:#9dbccd') + TX('h1', 70, 330, 120, 'Nothing<br>' + OR('broke in.')) + ICO('h2', 110, 700, I.tentD(860, true)) + ST('h3', 640, 610, 'Myth', 110),
  (t, w, s) => { $('h2').style.transform = ''; ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); shake('h2', t, w('broke'), .4, 8); stp('h3', t, w('tent') + .1, -7); });
// 1 the legend
scene(CH('a0', 70, 230, '// The legend · 1959') + FIGS('a1', 70, 300, 9, 70) + ROW('a2', 'Something attacked', 70, 560, true, 64) + ROW('a3', 'They ran for their lives', 70, 680, false, 60) + ICO('a4', 140, 840, I.mtn(800)),
  (t, w, s) => { pop('a0', t, s + .02); for (let i = 0; i < 9; i++) pop('a1' + i, t, s + .05 + i * .08, .25, 30); tk('a2', t, w('attacked'), true); tk('a3', t, w('ran')); pop('a4', t, w('ural') - .3, .4, 40); });
// 2 the record: cut from the inside
scene(CH('b0', 70, 230, '// The record · investigators') + ICO('b1', 90, 320, I.tentD(900)) + `<svg class="abs" style="left:90px;top:320px" width="900" height="450" viewBox="0 0 420 210">${LINE('b2', 'M170 70 L185 110 L172 140 L190 170', '#ff3b47', 6)}</svg>` +
  ST('b3', 120, 820, 'Cut from inside', 84) + TX('b4', 70, 1020, 96, 'Their ' + OR('own way out')),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05, .3, 30); drawP('b2', t, w('cut') - .2, .7); sfx('b2', { t: w('cut') - .2, fx: 'typing', d: .5 }); stp('b3', t, w('inside'), -6); glt('b4', t, w('own') - .3); });
// 3 the footprints
scene(CHIPR('c0', 70, 230, 'Socks', '#e6f1f6', 56) + CHIPR('c1', 340, 230, 'Bare feet', '#e6f1f6', 56) + SLOPE('c2', 0, 400, .98) + LBL('c3', 70, 1080, 'WALKING, NOT RUNNING?', 44, 'color:#7fd6ff'),
  (t, w, s) => { pop('c2', t, s + .02); prints('c2', t, w('footprints') - .2, w('downhill') + .8); pop('c0', t, w('socks') - .2, .3, 20); pop('c1', t, w('bare') - .2, .3, 20); pop('c3', t, w('walking') - .3, .3, 20); });
// 4 the 2021 study
scene(CLK('d0', 70, 230) + LBL('d1', 70, 420, 'SCIENTISTS · EPFL & ETH ZURICH', 34) + ICO('d2', 120, 520, I.slabI(520)) + ICO('d3', 470, 880, I.tentD(520)) + LBL('d4', 70, 1150, 'A SMALL SLAB OF SNOW · A MODEL, NOT A PROOF', 30, 'color:#ff6b3d'),
  (t, w, s) => { pop('d0', t, s + .02); ty('d0t', t, s + .05, s + .7, '2021'); pop('d1', t, w('scientists') - .3, .3, 10); pop('d3', t, s + .1, .3, 30); pop('d2', t, w('slab') - .4, .3, 30); const k = eo(p(t, w('hit') - .5, .6)); $('d2').style.transform += ` translate(${k * 220}px,${k * 260}px)`; sfx('d2', { t: w('hit') + .1, fx: 'thump' }); pop('d4', t, w('night') - .3, .3, 10); });
// 5 payoff
scene(TX('e0', 70, 250, 110, 'Not escaping') + TX('e1', 70, 380, 110, 'something that') + TX('e2', 70, 510, 110, 'got in.') + TX('e3', 70, 690, 120, OR('Something')) + TX('e4', 70, 830, 120, OR('about to fall.')) + ICO('e5', 600, 980, I.slabI(400)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('something') - .3); glt('e2', t, w('got') - .2); dim(['e0', 'e1', 'e2'], t, w('escaping', 1) - .2, .35); glt('e3', t, w('something', 1) - .3); glt('e4', t, w('fall') - .4); sfx('e4', { t: w('fall'), fx: 'thump' }); pop('e5', t, w('fall') - .2, .3, -60); });
