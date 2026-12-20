// 0 hook
scene(TX('h0', 70, 215, 180, 'Oak Island') + TX('h1', 70, 420, 120, '5 facts that<br>sound ' + OR('made up')) + ICO('h2', 320, 700, PIT(350, 'h', { scale: false, tree: false })),
  (t, w, s) => { hook(['h0', 'h1', 'h2'], t, 'h1'); water('h', t, .1, 2.2, 35); });
// 1 231 years
scene(TX('a0', 70, 215, 200, OR('1')) + `<div class="abs anton" id="a1" style="left:270px;top:215px;font-size:260px;line-height:1;color:#e6f1f6">0</div>` + TX('a2', 270, 490, 110, 'years digging') + ICO('a3', 330, 640, PIT(390, 'a', { q: true, scale: false, tree: false })) + ICO('a4', 468, 560, I.spade(120)),
  (t, w, s) => { glt('a0', t, s + .02); op('a1', 1); cnt('a1', t, w('two') - .4, 1.2, 0, 231); glt('a2', t, w('digging') - .3); op('a3', 1); op('a4', 1); $('a4').style.transform = `translateY(${Math.abs(Math.sin(t * 6)) * 60}px)`; });
// 2 FDR
scene(TX('b0', 70, 215, 200, OR('2')) + TX('b1', 270, 255, 130, 'Roosevelt') + ICO('b2', 100, 470, I.per(420, '27')) + [0, 1].map(i => ICO('b3' + i, 570, 480 + i * 270, I.share(430, '$1'))).join('') + CHIPR('b4', 70, 1060, 'Future US president', '#7fd6ff', 84),
  (t, w, s) => { glt('b0', t, s + .02); glt('b1', t, w('franklin') - .1); pop('b2', t, s + .15, .35, 50); for (let i = 0; i < 2; i++) pop('b3' + i, t, w('shares') - .1 + i * .25, .3, 50); pop('b4', t, w('treasure') - .1, .3, 30); });
// 3 coconut
scene(TX('c0', 70, 215, 200, OR('3')) + TX('c1', 270, 255, 130, 'Coconut') + ICO('c2', 240, 420, I.coco(600)) + ST('c3', 220, 985, 'In Canada', 130),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('coconut') - .1); pop('c2', t, w('coconut'), .35, 60); $('c2').style.transform += ` rotate(${Math.sin(t * 2.4) * 10}deg)`; stp('c3', t, w('canada'), -6); });
// 4 chimney
scene(TX('d0', 70, 215, 200, OR('4')) + TX('d1', 270, 255, 120, 'The stone') + ICO('d2', 170, 450, I.fire(740, 'd')) + ST('d3', 150, 1010, 'In a chimney', 116),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('stone') - .2); pop('d2', t, s + .1, .35, 50); $('dfl').style.transform = `scale(${1 + .05 * Math.sin(t * 11)},${1 + .09 * Math.sin(t * 8)})`; stp('d3', t, w('chimney'), -5); });
// 5 dye
scene(TX('e0', 70, 215, 200, OR('5')) + TX('e1', 270, 255, 130, 'The dye test') + ICO('e2', 120, 480, PIT(440, 'e', { q: false, scale: false, tree: false, logs: [] })) + ICO('e3', 640, 480, I.dye(260)) + ST('e4', 560, 960, 'No dye', 130) + LBL('e5', 620, 870, 'AT THE COAST', 46),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('dye') - .2); op('e2', 1); water('e', t, s - 2, .1, 35); pop('e3', t, w('dye') - .2, .3, 40); const k = p(t, w('shaft') - .1, 1.4); $('e3').style.transform += ` rotate(${-50 * eo(p(t, w('shaft') - .4, .5))}deg)`; $('ewt').setAttribute('fill', `rgb(${Math.round(47 + 208 * k)},${Math.round(134 - 75 * k)},${Math.round(189 - 78 * k)})`); pop('e5', t, w('sea') - .1, .3, 10); stp('e4', t, w('never'), -7); });
// 6 payoff
scene(TX('f0', 70, 240, 150, 'Not one') + TX('f1', 70, 410, 150, 'is ' + OR('made up.')) + ICO('f2', 320, 700, PIT(350, 'f', { scale: false, tree: false })),
  (t, w, s) => { glt('f0', t, w('not') - .2); glt('f1', t, w('made') - .2); op('f2', 1); water('f', t, s - 1, .1, 35); });
