// 0 hook
scene(VMAP('h', `<circle cx="${MV.fix[0]}" cy="${MV.fix[1]}" r="${FLV.R}" fill="rgba(255,59,71,.13)" stroke="#ff3b47" stroke-width="6" stroke-dasharray="18 12"/>` + `<circle id="h3" cx="${MV.fix[0]}" cy="${MV.fix[1]}" r="16" fill="none" stroke="#ff3b47" stroke-width="5"/>` + DOT('h4', MV.fix, '#ff3b47', 16)) +
  TX('h0', 70, 230, 84, 'Flight 19', 'color:#9dbccd') + TX('h1', 70, 330, 110, 'They knew<br>' + OR('roughly where')) + ST('h2', 220, 980, 'Nobody told them', 80),
  (t, w, s) => { ['h0', 'h1'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); pulse('h3', t, 0, 16, 90); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); stp('h2', t, w('nobody'), -6); });
// 1 the setting
scene(CLK('a0', 70, 220) + [0, 1, 2, 3, 4].map(i => ICO('a1' + i, 90 + i * 185, 470, I.av(170, 0))).join('') + ICO('a2', 70, 720, I.gauge(460, 'a2')) + LBL('a3', 90, 1020, 'FUEL · ILLUSTRATION', 30) + ICO('a4', 620, 820, I.sun(360)),
  (t, w, s) => { pop('a0', t, s + .02); ty('a0t', t, s + .05, s + .8, '5 DEC 1945'); for (let i = 0; i < 5; i++) pop('a1' + i, t, w('five') - .2 + i * .08, .3, 30); pop('a2', t, w('fuel') - .4, .35, 30); pop('a3', t, w('fuel'), .3, 10); $('a2n').setAttribute('transform', `rotate(${-40 - 30 * p(t, w('fuel'), 2)} 180 200)`); pop('a4', t, w('sun') - .3, .3, 0); $('a4').style.transform = `translateY(${eo(p(t, w('sun'), 2)) * 80}px)`; });
// 2 the radio fix
scene(VMAP('b', [[300, 500], [260, 900], [520, 1100]].map((st, i) => `<circle cx="${st[0]}" cy="${st[1]}" r="12" fill="#7fd6ff"/>` + LINE('b' + i, `M${st[0]},${st[1]} L${MV.fix[0] + (st[0] - MV.fix[0]) * -.3},${MV.fix[1] + (st[1] - MV.fix[1]) * -.3}`, '#7fd6ff', 5)).join('') + `<circle id="b5" cx="${MV.fix[0]}" cy="${MV.fix[1]}" r="${FLV.R}" fill="rgba(255,59,71,.13)" stroke="#ff3b47" stroke-width="6" stroke-dasharray="18 12" opacity="0"/>`) +
  CLK('b6', 600, 1000) + CHIPR('b7', 70, 1110, '≈ 100 MILES', '#ff3b47', 60),
  (t, w, s) => { pop('b6', t, s + .02); ty('b6t', t, s + .05, s + .8, '17:50'); for (let i = 0; i < 3; i++) drawP('b' + i, t, w('bearings') - .3 + i * .25, .8); $('b5').setAttribute('opacity', p(t, w('fix') - .2, .5)); pop('b7', t, w('hundred') - .4, .3, 20); });
// 3 never broadcast
scene(DOC('c0', 70, 230, 940, 520, 'POSITION · 5 DEC 1945', 'RECONSTRUCTION', [['FIX', 'c1'], ['SENT', 'c2']]) + ST('c3', 160, 860, 'Never broadcast', 96) + CAP('c4', 70, 1100, 'SOURCE: NAVY HISTORY (NHHC), H-GRAM 057'),
  (t, w, s) => { pop('c0', t, s + .02, .3, 30); ty('c1', t, s + .1, s + .8, '≈ 29N 79W'); ty('c2', t, w('broadcast') - .3, w('broadcast'), 'NO'); stp('c3', t, w('broadcast') + .1, -6); pop('c4', t, w('history') - .3, .3, 10); });
// 4 would it have saved them?
scene(TX('d0', 70, 230, 130, '14 men?') + ROW('d1', 'Dark', 70, 450, true, 70) + ROW('d2', 'Almost no fuel', 70, 580, true, 70) + ICO('d3', 330, 760, I.qmark(400)),
  (t, w, s) => { glt('d0', t, w('fourteen') - .3); tk('d1', t, w('dark'), true); tk('d2', t, w('fuel'), true); pop('d3', t, w('nobody') - .3, .35, 40); });
// 5 question
scene(VMAP('e', `<circle cx="${MV.fix[0]}" cy="${MV.fix[1]}" r="${FLV.R}" fill="rgba(255,59,71,.13)" stroke="#ff3b47" stroke-width="6" stroke-dasharray="18 12"/>` + DOT('e2', MV.fix, '#ff3b47', 16)) + TX('e0', 70, 230, 110, 'What would') + TX('e1', 70, 350, 110, OR('you') + ' have done?'),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('you') - .3); });
