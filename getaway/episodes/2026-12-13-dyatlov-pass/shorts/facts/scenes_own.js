// 0 hook (visible at frame 0)
scene(TX('h0', 70, 240, 260, OR('5')) + TX('h1', 260, 260, 100, 'Dyatlov Pass') + TX('h2', 260, 380, 100, 'facts') + TX('h3', 70, 560, 110, 'that sound ' + OR('made up')) + ICO('h4', 140, 780, I.mtn(800)),
  (t, w, s) => { $('h4').style.transform = ''; $('h0').style.transform = ''; ['h0', 'h1', 'h2', 'h3', 'h4'].forEach(i => $(i).style.opacity = 1); rgb('h3', t < .3 ? 10 : 0); shake('h0', t, w('made'), .4, 10); sfx('h0', { t: w('made'), fx: 'thump' }); });
// 1 cut from the inside
scene(TX('a0', 70, 230, 150, OR('1')) + ICO('a1', 90, 420, I.tentD(900)) + `<svg class="abs" style="left:90px;top:420px" width="900" height="450" viewBox="0 0 420 210">${LINE('a2', 'M170 70 L185 110 L172 140 L190 170', '#ff3b47', 6)}</svg>` +
  TX('a3', 70, 920, 100, 'Their own tent,') + TX('a4', 70, 1040, 100, OR('from the inside')),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, s + .05, .3, 30); drawP('a2', t, w('cut') - .1, .6); sfx('a2', { t: w('cut'), fx: 'typing', d: .5 }); glt('a3', t, w('own') - .3); glt('a4', t, w('inside') - .4); });
// 2 a mile in socks
scene(TX('b0', 70, 230, 150, OR('2')) + BIGN('b1', 70, 420, 'WALKED IN THE DARK', '#ff6b3d', 160, 940) + ICO('b2', 120, 760, I.sock(260)) + ICO('b3', 560, 760, I.foot(260)) + LBL('b4', 70, 1100, 'ABOUT -25°C · -13°F', 46, 'color:#7fd6ff'),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('walked') - .3, .3, 30); cnt('b1n', t, w('walked'), 1, 0, 1, v => v < 1 ? (v * 1.5).toFixed(1) + ' KM' : '≈ 1 MILE'); pop('b2', t, w('socks') - .2, .3, 30); pop('b3', t, w('bare') - .2, .3, 30); pop('b4', t, w('minus') - .3, .3, 20); });
// 3 radioactivity
scene(TX('c0', 70, 230, 150, OR('3')) + ICO('c1', 300, 420, I.rad(480)) + TX('c2', 70, 960, 100, OR('Radioactive') + ' traces') + LBL('c3', 70, 1100, 'ON SOME OF THEIR CLOTHING', 44),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('traces') - .3, .4, 40); spin('c1', t, w('traces'), 30); glt('c2', t, w('radioactivity') - .3); pop('c3', t, w('clothing') - .4, .3, 20); });
// 4 the one who turned back
scene(TX('d0', 70, 230, 150, OR('4')) + FIGS('d1', 70, 430, 10, 62) + LBL('d2', 70, 640, 'TURNED BACK EARLY · LEG PAIN', 40) + TX('d3', 70, 800, 110, 'The only one') + TX('d4', 70, 940, 110, OR('who came home.')),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, s + .05, .3, 20); const k = p(t, w('turned') - .1, .8); for (let i = 0; i < 9; i++) $('d1' + i).style.opacity = 1 - .7 * p(t, w('only') - .2, .6); $('d19').style.transform = `translateX(${k * 40}px)`; $('d19').querySelector('svg path').setAttribute('fill', t > w('turned') ? '#ff6b3d' : '#7fd6ff');
    pop('d2', t, w('leg') - .3, .3, 10); glt('d3', t, w('only') - .3); glt('d4', t, w('home') - .4); });
// 5 Frozen
scene(TX('e0', 70, 230, 150, OR('5')) + ICO('e1', 120, 430, I.film(440)) + ICO('e2', 640, 480, I.flake(260)) + TX('e3', 70, 880, 96, 'Movie animation code') + LBL('e4', 70, 1010, 'FROM FROZEN', 46, 'color:#7fd6ff') + LBL('e5', 70, 1090, 'TO TEST THE AVALANCHE THEORY', 38),
  (t, w, s) => { glt('e0', t, s + .02); pop('e5', t, w('avalanche') - .3, .3, 10); pop('e1', t, w('animation') - .3, .35, 40); pop('e2', t, w('animation'), .35, 40); spin('e2', t, w('animation'), 30); glt('e3', t, w('animation') - .2); pop('e4', t, w('frozen') - .3, .3, 20); });
// 6 payoff
scene(TX('f0', 70, 280, 130, 'And not one') + TX('f1', 70, 430, 130, OR('is made up.')) + ICO('f2', 110, 760, I.tentD(860, true)),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('made') - .3); sfx('f1', { t: w('made'), fx: 'thump' }); pop('f2', t, s + .1, .4, 40); });
