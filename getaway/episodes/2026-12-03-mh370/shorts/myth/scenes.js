// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 90, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 350, 150, 'MH370<br>vanished<br>without<br>a trace?') +
  `<div class="abs" id="h2" style="left:600px;top:760px">${I.radar(380, 'h2')}</div>` + ST('h3', 80, 1020, 'Myth', 130),
  (t, w, s) => {
    $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; $('h2sw').setAttribute('transform', `rotate(${(t * 140) % 360} 150 150)`); $('h2bl').style.opacity = 0; stp('h3', t, w('trace') + .1, -7);
  });
// 1 gone from civilian radar: true
scene(CLK('a0', 70, 240) + `<div class="abs" id="a1" style="left:250px;top:450px">${I.radar(580, 'a1')}</div>` + ST('a2', 120, 1060, 'True', 120) + MO('a3', 520, 1100, 30, 'CIVILIAN RADAR', 'color:#9dbccd'),
  (t, w, s) => {
    pop('a0', t, s + .02, .3); ty('a0t', t, s + .05, w('twenty') + .3, '01:21'); pop('a1', t, s + .05, .35);
    $('a1sw').setAttribute('transform', `rotate(${(t * 140) % 360} 150 150)`); $('a1bl').style.opacity = t < w('disappeared') ? .6 + .4 * Math.sin(t * 9) : 0;
    stp('a2', t, w('true') - .1, -6); pop('a3', t, w('civilian') - .2, .3, 10);
  });
// 2 the satellite
scene(`<div class="abs" id="b0" style="left:90px;top:260px">${I.sat(900)}</div>` + TX('b1', 70, 920, 110, 'Handshakes', 'color:#ff6b3d') + MO('b2', 70, 1060, 36, 'ABOUT ONCE AN HOUR', 'color:#e6f1f6'),
  (t, w, s) => {
    pop('b0', t, s + .02, .4); $('b0').style.transform += ` translateY(${Math.sin(t * 1.6) * 12}px)`; glt('b1', t, w('handshakes') - .2); pop('b2', t, w('once') - .3, .3, 10);
  });
// 3 the log
scene(LOG('c0', 70, 230, 940, ['02:25  LOG-ON', '03:41  ✓', '04:41  ✓', '05:41  ✓', '06:41  ✓', '08:10  ✓'], 'SATELLITE LOG · RECONSTRUCTION'),
  (t, w, s) => {
    pop('c0', t, s + .02, .3);
    [['two', 0], ['three', 0], ['four', 0], ['five', 0], ['six', 0], ['eight', 0]].forEach(([k, n], i) => { const a = w(k, n) - .15; slideX('c0r' + i, t, a, .3, -40); sfx('c0r' + i, { t: a + .1, fx: 'tick' }); });
  });
// 4 08:19
scene(CLK('d0', 70, 240) + MO('d1', 70, 420, 34, 'LAST LOG-ON', 'color:#ff6b3d') + TILE('d2', 70, 500, 940, 560, I.tank(220), 'Fuel ran out?', 'INVESTIGATORS BELIEVE'),
  (t, w, s) => {
    pop('d0', t, s + .02, .3); ty('d0t', t, s + .05, w('nineteen') + .3, '08:19'); pop('d1', t, w('last') - .2, .3, 10);
    pop('d2', t, w('investigators') - .4, .35, 60); const kf = p(t, w('fuel') - .3, 1); $('TANKFILL').setAttribute('height', 190 * (1 - kf)); $('TANKFILL').setAttribute('y', 20 + 190 * kf);
  });
// 5 arcs on the map
scene(SVG(`<path d="${MV.land}" fill="#10283b" stroke="#2f5674" stroke-width="2"/>` + MV.arcs.map((a, i) => LINE('eA' + i, a, i === 6 ? '#ff6b3d' : '#7fd6ff', i === 6 ? 9 : 4)).join('') + LINE('eS', MV.arc7seg, '#ff3b47', 20)) +
  LBL('e1', 560, 1130, '7TH ARC', 40, 'color:#ff6b3d') + MO('e2', 70, 1190, 24, 'ARCS SIMPLIFIED', 'color:#9dbccd'),
  (t, w, s) => {
    for (let i = 0; i < 7; i++) drawP('eA' + i, t, w('arc') - .5 + i * .2, .5); drawP('eS', t, w('southern') - .2, .6); pop('e1', t, w('last') - .2, .3, 10); pop('e2', t, s + .3, .3, 0);
  });
// 6 payoff (loops to the hook)
scene(TX('f0', 70, 240, 110, 'Not without<br>a trace', 'color:#9dbccd') + TX('f1', 70, 520, 170, '7 more<br>hours', 'color:#ff6b3d') + TX('f2', 70, 930, 120, 'Where did<br>it stop?'),
  (t, w, s) => {
    glt('f0', t, s + .02); glt('f1', t, w('seven') - .2); rgb('f1', t > w('seven') && t < w('seven') + .3 ? 12 : 0); pop('f2', t, w('where') - .3, .3, 30); sfx('f2', { t: w('where'), fx: 'thump' });
  });
