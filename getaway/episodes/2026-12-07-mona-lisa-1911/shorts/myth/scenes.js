// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Always the', 'color:#9dbccd') + TX('h1', 70, 330, 140, 'most famous<br>' + OR('painting?')) + ICO('h2', 560, 650, I.mona(300)) + ST('h3', 90, 1080, 'Myth?', 110),
  (t, w, s) => {
    $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; $('h2').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; stp('h3', t, w('world') + .1, -7);
  });
// 1 Baedeker 1907
scene(TX('a0', 70, 240, 150, '1907') + ICO('a1', 70, 440, I.book(300)) + PL('a2', 420, 480, 590, 260, 'BAEDEKER · PARIS', '2 sentences', '#ff6b3d', 90) + TX('a3', 70, 940, 110, "That's " + OR('all')),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, w('guidebook') - .4, .35, 60); pop('a2', t, w('two') - .3, .35, 40); glt('a3', t, w('sentences') + .1); sfx('a3', { t: w('sentences') + .1, fx: 'thump' }); });
// 2 walked out
scene(CH('b0', 70, 230, '// August 1911') + ICO('b1', 70, 300, I.louvre(940)) + ICO('b4', 100, 720, I.smock(280)) + ICO('b2', 680, 700, I.mona(220, false)) + TX('b3', 70, 1080, 110, 'Walked ' + OR('out')),
  (t, w, s) => {
    pop('b0', t, s + .02); pop('b1', t, w('louvre') - .3, .35, 50); pop('b4', t, w('handyman') - .3, .35, 50); pop('b2', t, w('handyman') - .1, .35, 50);
    const k = eo(p(t, w('walked'), 1)); $('b2').style.transform += ` translateX(${k * 110}px)`; glt('b3', t, w('walked') - .2);
  });
// 3 front pages + empty wall
scene(ICO('c0', 70, 230, I.news(300)) + ICO('c1', 400, 260, I.news(270)) + ICO('c2', 720, 230, I.news(290)) +
  SVG(`<rect x="240" y="540" width="600" height="440" fill="#0e2232" stroke="#1b3447" stroke-width="4"/><rect x="420" y="580" width="240" height="340" fill="#132a3b" stroke="#9dbccd" stroke-width="4" stroke-dasharray="16 12"/>` + HOOK('c3h0', 432, 592) + HOOK('c3h1', 648, 592) + HOOK('c3h2', 432, 908) + HOOK('c3h3', 648, 908)) +
  TX('c5', 70, 1050, 84, 'Crowds for ' + OR('a blank wall')),
  (t, w, s) => { pop('c0', t, s + .02, .3, 40); pop('c1', t, w('front') - .2, .3, 40); pop('c2', t, w('world') - .3, .3, 40); hooks('c3h', t, w('thousands') - .2); glt('c5', t, w('empty') - .3); });
// 4 100,000 in two days
scene(CH('d0', 70, 230, '// 1914 · back in the Louvre') + BIGN('d1', 70, 300, 'VISITORS · FIRST 2 DAYS', '#ff6b3d', 160, 940) + ICO('d2', 400, 640, I.mona(280)) + PEOPLE('d3', 70, 1050, 4, 200, 240),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, w('hundred') - .5, .3); cnt('d1n', t, w('hundred'), 1.2, 0, 100000, v => num(v) + '+'); pop('d2', t, w('back') - .3, .35, 50); crowd('d3', t, w('two') - .4, 4, .08); });
// 5 payoff
scene(TX('e0', 70, 240, 80, 'Not famous, then stolen.', 'color:#9dbccd') + TX('e1', 70, 370, 150, 'Stolen,<br>then ' + OR('famous')) + ICO('e2', 390, 780, I.mona(300)),
  (t, w, s) => { glt('e0', t, s + .02); pop('e2', t, w('stolen', 1) - .3, .35, 50); glt('e1', t, w('stolen', 1) - .2); sfx('e1', { t: w('famous', 1) - .2, fx: 'thump' }); });
