// 0 hook
scene(TX('h0', 70, 230, 220, OR('5 facts')) + TX('h1', 70, 480, 100, 'That sound<br>made up') + PAINT('h2', 360, 770, 360, 440, '', true),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0); $('h2').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; });
const NUMB = (id, n) => TX(id, 70, 220, 200, OR(n));
// 1 police uniforms
scene(NUMB('a0', '1') + ICO('a1', 330, 260, I.cap(560)) + TX('a2', 70, 700, 110, 'Fake police.<br>' + OR('Buzzed in.')) + ICO('a3', 780, 950, I.buzzer(170)),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, w('police') - .4, .35, 50); glt('a2', t, w('police') - .2); pop('a3', t, w('buzzed') - .3, .3, 40); shake('a3', t, w('buzzed'), .5, 12); });
// 2 Rembrandt left behind
scene(NUMB('b0', '2') + PAINT('b1', 330, 300, 420, 520, I.selfp(), false, 'transform-origin:50% 100%') + ICO('b2', 260, 830, `<svg width="560" height="120"><rect x="0" y="20" width="560" height="100" rx="8" fill="#5d4a40" stroke="#e6f1f6" stroke-width="5"/></svg>`) + ST('b3', 150, 1010, 'Left behind', 100),
  (t, w, s) => { glt('b0', t, s + .02); pop('b2', t, w('leaning') - .4, .3, 30); pop('b1', t, w('rembrandt') - .3, .35, 50); $('b1').style.transform += ` rotate(${-10 * eo(p(t, w('leaning'), .5))}deg)`; stp('b3', t, w('behind') + .1, -7); });
// 3 the eagle
scene(NUMB('c0', '3') + ICO('c1', 140, 460, `<svg width="800" height="500"><rect x="20" y="160" width="760" height="320" fill="#3b2f2a" stroke="#b8862e" stroke-width="12"/><path d="M40 180 H760 V460 H40Z" fill="#1b3a6b" opacity=".6"/></svg>`) + ICO('c2', 380, 300, I.eagle(320)) + ST('c3', 200, 1000, 'Gave up', 100),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('flag') - .4, .35, 50); pop('c2', t, w('flag') - .2, .35, 30); stp('c3', t, w('gave') + .05, -7); const k = eo(p(t, w('eagle') - .2, .8)); $('c2').style.transform += ` translate(${k * 120}px,${k * -60}px) rotate(${k * 15}deg)`; });
// 4 Manet frame on the chair
scene(NUMB('d0', '4') + ICO('d1', 360, 560, I.chair(380)) + PAINT('d2', 380, 330, 330, 410, '', true, 'transform:rotate(-6deg)') + MO('d3', 70, 1080, 34, "SECURITY DIRECTOR'S OFFICE", 'color:#9dbccd'),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('chair') - .4, .35, 50); pop('d2', t, w('frame') - .3, .35, 40); pop('d3', t, w('security') - .2, .3, 10); });
// 5 still hanging
scene(NUMB('e0', '5') + PAINT('e1', 90, 440, 420, 500, '', true) + PAINT('e2', 570, 480, 400, 450, '', true) + TX('e3', 70, 950, 110, 'Still ' + OR('empty')),
  (t, w, s) => { glt('e0', t, s + .02); pop('e1', t, w('empty') - .3, .35, 50); pop('e2', t, w('empty') - .1, .35, 50); glt('e3', t, w('hanging') - .2); });
// 6 payoff
scene(TX('f0', 70, 330, 130, 'Not one is<br>' + OR('made up')) + ROW('f1', 'All on the record', 70, 700, false, 70),
  (t, w, s) => { glt('f0', t, s + .02); tk('f1', t, w('made') - .1); });
