// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 330, 120, 'They vanished<br>without a ' + OR('trace?')) + ICO('h2', 720, 640, I.post(220, 'CROATOAN', 52)) + ST('h3', 90, 1000, 'Myth', 110),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); stp('h3', t, w('trace') + .1, -7); });
// 1 1590: the gatepost
scene(CH('a0', 70, 230, '// Roanoke Island · 1590') + ICO('a1', 90, 300, I.post(300, '', 52)) + SVG(`<text id="a2" x="${90 + 150}" y="${300 + 410}" transform="rotate(-90 ${90 + 150} ${300 + 410})" text-anchor="middle" dominant-baseline="middle" font-family="Anton" font-size="88" letter-spacing="6" fill="#3a2414"></text>`, 'width:1080px;height:1920px') +
  TX('a3', 470, 360, 90, 'Carved on') + TX('a4', 470, 470, 90, OR('the gatepost')) + CAP('a5', 470, 620, 'RECONSTRUCTION'),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05, .3, 40); glt('a3', t, w('carved') - .3); glt('a4', t, w('gatepost') - .3); pop('a5', t, w('gatepost'), .3, 20); ty('a2', t, w('croatoan') - .2, w('croatoan') + .5, 'CROATOAN'); });
// 2 the code
scene(CH('b0', 70, 230, '// The code they agreed') + ROW('b1', 'Carve the place', 70, 320, false, 80) + ROW('b2', 'Danger? Add a cross', 70, 470, false, 80) + ICO('b3', 380, 680, I.cross(320)),
  (t, w, s) => { pop('b0', t, s + .02); tk('b1', t, w('carve')); tk('b2', t, w('cross')); pop('b3', t, w('danger') - .3, .3, 40); });
// 3 no cross
scene(ICO('c0', 380, 250, I.post(300, 'CROATOAN', 52)) + ICO('c1', 400, 240, I.cross(260)) + TX('c2', 70, 1050, 170, OR('No cross.')),
  (t, w, s) => { pop('c0', t, s + .02); const k = p(t, w('above') - .1, .3); $('c1').style.opacity = k * (1 - p(t, w('no') - .1, .25)); glt('c2', t, w('no') - .2); rgb('c2', t > w('no') - .2 && t < w('no') + .3 ? 10 : 0); sfx('c2', { t: w('no') - .2, fx: 'thump' }); });
// 4 Croatoan, 50 miles south; the storm
scene(RMAPV(MDOT('d0', MP.ROA, '#7fd6ff') + MPATH('d1', MP.ROA, MP.CRO, [90, 0]) + MDOT('d2', MP.CRO, '#ff6b3d', 0)) + LBL('d3', 120, 260, 'CROATOAN · ≈50 MILES SOUTH', 40, 'color:#ff6b3d') + ICO('d4', 120, 760, I.storm(360)) + ST('d5', 140, 1020, 'Never got there', 80),
  (t, w, s) => { pop('d3', t, w('friendly') - .3, .3, 20); drawP('d1', t, w('fifty') - .4, .8); rad('d2', t, w('south') - .1); pop('d4', t, w('storm') - .3, .3, 40); shake('d4', t, w('storm'), .6, 12); stp('d5', t, w('never') - .1, -6); });
// 5 payoff
scene(TX('e0', 70, 300, 100, 'Not without a trace.', 'color:#9dbccd') + TX('e1', 70, 460, 150, OR('A forwarding<br>address.')) + ICO('e2', 400, 800, I.post(180, 'CROATOAN', 52)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('forwarding') - .35); sfx('e1', { t: w('forwarding') - .35, fx: 'thump' }); pop('e2', t, s + .2, .35, 50); });
