const NUMB = (id, n) => TX(id, 70, 220, 200, OR(n));
// 0 hook
scene(TX('h0', 70, 260, 150, '5 Lost Colony') + TX('h1', 70, 430, 150, OR('facts')) + TX('h2', 70, 600, 100, 'that sound made up') + ICO('h3', 700, 680, I.post(200, 'CROATOAN', 52)),
  (t, w, s) => { ['h0', 'h1', 'h2', 'h3'].forEach(i => $(i).style.opacity = 1); rgb('h1', t < .35 ? 10 : 0); const k = .9 + .1 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; });
// 1 never supposed to stay
scene(NUMB('a0', '1') + TX('a1', 280, 250, 80, 'Wrong place') + ICO('a2', 70, 520, I.galleon(520)) + ROW('a3', 'Plan: Chesapeake', 70, 980, false, 70) + ROW('a4', 'Pilot refused', 70, 1110, true, 70),
  (t, w, s) => { glt('a0', t, s + .02); glt('a1', t, w('supposed') - .3); pop('a2', t, s + .2, .35, 40); tk('a3', t, w('never')); tk('a4', t, w('refused'), true); });
// 2 the Armada
scene(NUMB('b0', '2') + TX('b1', 280, 250, 80, 'The Armada') + [0, 1, 2, 3].map(i => ICO('b2' + i, 70 + (i % 2) * 470, 480 + Math.floor(i / 2) * 300, I.galleon(420))).join('') + ST('b3', 160, 1070, 'Held back', 100),
  (t, w, s) => { glt('b0', t, s + .02); glt('b1', t, w('spanish') - .3); [0, 1, 2, 3].forEach(i => pop('b2' + i, t, w('supplies') - .3 + i * .12, .3, 40)); stp('b3', t, w('held') - .1, -6); });
// 3 third birthday
scene(NUMB('c0', '3') + TX('c1', 280, 250, 80, 'Her birthday') + P('c2', 70, 520, 940, 400, `<div class="lbl26" style="position:absolute;left:40px;top:30px">VIRGINIA DARE TURNS</div><div class="abs anton" id="c2n" style="left:40px;top:80px;font-size:260px;color:#ff6b3d;line-height:1">0</div>`) + LBL('c3', 80, 1000, 'AUGUST 18, 1590', 44),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('granddaughter') - .3); pop('c2', t, w('third') - .5, .3, 30); cnt('c2n', t, w('third') - .4, .5, 0, 3); pop('c3', t, w('birthday') - .2, .3, 20); });
// 4 the code, no cross
scene(NUMB('d0', '4') + TX('d1', 280, 250, 80, 'The code') + ICO('d2', 70, 440, I.post(240, 'CROATOAN', 52)) + ROW('d3', 'Place name', 430, 520, false, 76) + ROW('d4', 'Cross', 430, 660, true, 76) + TX('d5', 430, 860, 120, OR('No cross.')),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('code') - .3); pop('d2', t, s + .2, .35, 40); tk('d3', t, w('place')); tk('d4', t, w('cross'), true); glt('d5', t, w('no') - .2); sfx('d5', { t: w('no') - .2, fx: 'thump' }); });
// 5 hidden fort under a patch
scene(NUMB('e0', '5') + TX('e1', 280, 250, 80, 'Under a patch') + P('e2', 70, 420, 940, 640, `<svg width="940" height="640"><rect x="30" y="30" width="880" height="580" fill="#e8e1cf"/><path d="M60 300 Q300 250 520 300 Q700 330 900 280" stroke="#7aa0b8" stroke-width="40" fill="none"/><g id="e3" opacity="0"><path d="M300 250 L345 295 L300 340 L255 295Z" fill="none" stroke="#b8322a" stroke-width="9"/><circle cx="300" cy="295" r="13" fill="#b8322a"/></g><rect id="e4" x="200" y="200" width="200" height="190" fill="#d8cfb8" stroke="#9d9584" stroke-width="3"/><text x="60" y="590" font-family="DejaVu Sans Mono" font-size="24" fill="#6f675a">GOVERNOR'S MAP · RECONSTRUCTION</text></svg>`, 'padding:0;overflow:hidden') + TX('e5', 70, 1090, 90, 'A hidden ' + OR('fort')),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('patch') - .3); pop('e2', t, s + .2, .35, 40); const k = eo(p(t, w('under') - .1, .6)); $('e4').style.transform = `translate(${-180 * k}px,${-160 * k}px)`; $('e3').setAttribute('opacity', k); sfx('e4', { t: w('under'), fx: 'whoosh', g: .5 }); glt('e5', t, w('fort') - .3); });
// 6 payoff
scene(TX('f0', 70, 360, 120, 'Not one of these') + TX('f1', 70, 520, 170, OR('is made up.')) + ICO('f2', 440, 720, I.post(190, 'CROATOAN', 52)),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('made') - .4); sfx('f1', { t: w('made') - .4, fx: 'thump' }); pop('f2', t, s + .2, .35, 40); });
