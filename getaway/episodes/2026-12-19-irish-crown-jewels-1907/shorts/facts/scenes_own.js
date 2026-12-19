// 0 hook
scene(TX('h0', 70, 215, 130, 'Irish Crown<br>Jewels') + TX('h1', 70, 500, 120, '5 facts that<br>sound ' + OR('made up')) + ICO('h2', 250, 770, I.jstar(460)),
  (t, w, s) => { hook(['h0', 'h1', 'h2'], t, 'h1'); gleam('h2', t, 0); $('h2').style.transform = `rotate(${t * 6}deg)`; });
// 1 no crown
scene(TX('a0', 70, 215, 200, OR('1')) + ICO('a1', 330, 225, I.crown(420)) + ST('a2', 340, 300, 'No crown', 100) + ICO('a3', 60, 600, I.jstar(480)) + ICO('a4', 650, 560, I.jbadge(350)) + TX('a5', 70, 1110, 100, '394 ' + OR('stones')),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, s + .1, .3, 40); stp('a2', t, w('crown'), -7); pop('a3', t, w('star') - .2, .35, 60); gleam('a3', t, s); pop('a4', t, w('badge') - .2, .35, 60); gleam('a4', t, s, 1.3); glt('a5', t, w('three') - .1); });
// 2 the safe
scene(VSVG(`<rect x="430" y="480" width="600" height="640" fill="#1b3447" stroke="#e6f1f6" stroke-width="6"/><text x="730" y="560" text-anchor="middle" font-family="Anton" font-size="60" fill="#9dbccd">STRONG ROOM</text><path d="M620 1120 V690 H850 V1120Z" fill="#030a11" stroke="#ff6b3d" stroke-width="10"/><line x1="0" y1="1120" x2="1080" y2="1120" stroke="#5d7486" stroke-width="8"/>`) + TX('b0', 70, 215, 200, OR('2')) + ICO('b1', 40, 713, I.safe(370)) + TX('b3', 300, 255, 110, 'The safe') + ST('b2', 130, 850, 'Didn\'t fit', 140),
  (t, w, s) => { glt('b0', t, s + .02); glt('b3', t, w('safe') - .2); $('b1').style.opacity = 1; const a = w('strong') - .2, k = eo(p(t, a, .9)), q = Math.sin(p(t, a + .75, .4) * Math.PI); $('b1').style.transform = `translateX(${k * 205 - q * 50}px) rotate(${-3 * q}deg)`; sfx('bx', { t: a + .75, fx: 'thump' }); stp('b2', t, w('fit'), -7); });
// 3 the ribbon
scene(TX('c0', 70, 215, 200, OR('3')) + TX('c1', 300, 255, 110, 'A tidy thief') + ICO('c2', 180, 470, I.ribbon(720)) + CHIPR('c3', 70, 1110, 'Put back in the box', '#8ecbf2', 76),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('thief') - .1); pop('c2', t, w('silk') - .2, .35, 60); $('c2').style.transform += ` rotate(${Math.sin(t * 2.4) * 5}deg)`; pop('c3', t, w('left') - .1, .3, 30); });
// 4 seance
scene(TX('d0', 70, 215, 200, OR('4')) + TX('d1', 300, 255, 110, 'A séance') + ICO('d2', 80, 480, I.candle(170)) + ICO('d3', 830, 480, I.candle(170)) + ICO('d4', 140, 700, I.grave(800)) + ICO('d6', 440, 470, I.qmark(200)) + ST('d5', 280, 880, 'Nothing', 150),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('séance') - .2); pop('d2', t, w('held') - .1, .3, 40); pop('d3', t, w('held') + .1, .3, 40); pop('d6', t, w('find') - .1, .3, 40); pop('d4', t, w('pointed') - .1, .35, 60); stp('d5', t, w('nothing'), -7); });
// 5 the box
scene(TX('e0', 70, 215, 200, OR('5')) + TX('e1', 300, 255, 110, 'By mail, 1928') + ICO('e2', 130, 500, I.parcel(820, '1928')) + ICO('e3', 180, 470, I.jbox(720, false, 'e')) + ST('e4', 330, 1070, 'Empty', 130),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('in 1928') - .1); const o = w('came') - .1; $('e2').style.opacity = p(t, s + .05, .25) * (1 - p(t, o, .25)); $('e2').style.transform = `rotate(${-3 + Math.sin(t * 3) * 2}deg)`; pop('e3', t, o + .05, .35, 50); stp('e4', t, w('empty'), -6); });
// 6 payoff
scene(TX('f0', 70, 260, 140, 'Not one') + TX('f1', 70, 410, 140, 'is ' + OR('made up.')) + ICO('f2', 280, 640, I.jstar(520)),
  (t, w, s) => { glt('f0', t, w('not') - .2); glt('f1', t, w('made') - .2); $('f2').style.opacity = p(t, s + .05, .3); gleam('f2', t, s); $('f2').style.transform = `rotate(${t * 6}deg)`; });
