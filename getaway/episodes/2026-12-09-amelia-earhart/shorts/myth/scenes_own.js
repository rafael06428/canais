const MV = window.MAP.V;
// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 330, 130, 'She vanished<br>without a ' + OR('word?')) + ICO('h2', 380, 680, I.radio(230)) + ST('h3', 90, 1080, 'Myth', 110),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); $('h2').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; stp('h3', t, w('word') + .2, -7); });
// 1 the radio log
scene(CH('a0', 70, 230, '// USCGC Itasca radio log') + CLK('a1', 70, 300) + DOC('a2', 70, 560, 940, 520, 'RADIO LOG', 'RECONSTRUCTION', [['DATE', 'a2a'], ['TIME', 'a2b'], ['FROM', 'a2c']]),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .1); $('a1t').textContent = '8:43 AM'; pop('a2', t, w('log') - .3, .35, 50); ty('a2a', t, w('july') - .1, w('july') + .7, 'JULY 2, 1937'); ty('a2b', t, w('8:43') - .2, w('8:43') + .4, '0843'); ty('a2c', t, w('message') - .3, w('message') + .3, 'KHAQQ (EARHART)'); });
// 2 not a mayday: a line
scene(ROW('b0', 'A mayday', 70, 260, true, 90) + TX('b1', 70, 440, 110, 'It was a ' + OR('line')) + TX('b2', 70, 640, 230, OR('157/337')) + LBL('b3', 80, 950, '"WE ARE ON THE LINE 157 337"', 34),
  (t, w, s) => { tk('b0', t, w('mayday'), true); glt('b1', t, w('line') - .3); glt('b2', t, w('one') - .2); rgb('b2', t > w('one') - .2 && t < w('one') + .3 ? 10 : 0); sfx('b2', { t: w('one') - .2, fx: 'thump' }); pop('b3', t, w('three') - .2, .3, 20); });
// 3 east-west, not north-south
scene(SVG(`<circle cx="540" cy="560" r="260" fill="none" stroke="#1b3447" stroke-width="6"/><text x="540" y="270" text-anchor="middle" class="city" style="font-size:44px">N</text><text x="540" y="880" text-anchor="middle" class="city" style="font-size:44px">S</text><path id="c0" d="M${540 - 260 * Math.sin(.4)} ${560 - 260 * Math.cos(.4)} L${540 + 260 * Math.sin(.4)} ${560 + 260 * Math.cos(.4)}" stroke="#ff6b3d" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`, 'width:1080px;height:1920px') +
  ROW('c1', 'East or west', 120, 920, false, 80) + ROW('c2', 'North or south', 120, 1060, true, 80),
  (t, w, s) => { drawP('c0', t, s + .05, .6); tk('c1', t, w('west')); tk('c2', t, w('south'), true); });
// 4 follow the line
scene(SVG(`<path d="${MV.land}" fill="#16324a"/><path id="d0" d="${MV.lop}" fill="none" stroke="#ff6b3d" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>${ISL('d1', MV.pts.HOW, 18)}${ISL('d2', MV.pts.NIK, 0, '#ff6b3d')}`, 'width:1080px;height:1920px') +
  LBL('d3', MV.pts.HOW[0] + 40, MV.pts.HOW[1] - 30, 'HOWLAND ISLAND', 38) + LBL('d4', MV.pts.NIK[0] - 520, MV.pts.NIK[1] + 40, 'BONES FOUND · 1940', 40, 'color:#ff6b3d') + LBL('d5', 120, 760, '≈ 350 NAUTICAL MILES', 36, 'color:#7fd6ff'),
  (t, w, s) => { pop('d3', t, s + .05, .3, 20); drawP('d0', t, w('southeast') - .3, 1.6); pop('d5', t, w('runs') - .2, .3, 20); $('d2').setAttribute('r', 22 * eo(p(t, w('atoll') - .3, .3))); sfx('d2', { t: w('atoll'), fx: 'thump', g: .5 }); pop('d4', t, w('bones') - .3, .3, 20); });
// 5 payoff
scene(TX('e0', 70, 300, 100, 'Not goodbye.', 'color:#9dbccd') + TX('e1', 70, 460, 170, OR('Directions.')) + ICO('e2', 380, 760, I.radio(220)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('directions') - .35); sfx('e1', { t: w('directions') - .35, fx: 'thump' }); pop('e2', t, s + .2, .35, 50); });
