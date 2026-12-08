// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 330, 130, 'It was a<br>' + OR('break-in?')) + PAINT('h2', 330, 640, 420, 520, '', true) + ST('h3', 90, 1070, 'Myth', 110),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); $('h2').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; stp('h3', t, w('break') + .2, -7); });
// 1 nobody broke in, two "police"
scene(CH('a0', 70, 230, '// Boston · March 1990') + TX('a1', 70, 290, 110, 'No ' + OR('break-in')) + ICO('a2', 90, 560, I.cap(400)) + ICO('a3', 560, 560, I.cap(400)) + ICO('a4', 420, 880, I.buzzer(200)),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('nobody') - .2); pop('a2', t, w('police') - .4, .3, 50); pop('a3', t, w('police') - .2, .3, 50); pop('a4', t, w('buzzer') - .3, .3, 40); shake('a4', t, w('buzzer'), .6, 14); sfx('a4', { t: w('buzzer'), fx: 'thump', g: .6 }); });
// 2 disturbance / the rule
scene(Q('b0', 70, 240, 940, 330, 'THE "OFFICERS" AT THE DOOR') + ROW('b1', 'Rule: call HQ first', 70, 680, true, 64) + ICO('b2', 700, 820, I.radio(170)),
  (t, w, s) => { pop('b0', t, s + .02); ty('b0t', t, s + .1, w('disturbance') + .3, '"We\'re answering a disturbance."'); tk('b1', t, w('headquarters'), true); pop('b2', t, w('call') - .3, .3, 40); });
// 3 he pressed the button
scene(ICO('c0', 290, 260, I.buzzer(500)) + TX('c1', 70, 960, 120, 'He let ' + OR('them in')),
  (t, w, s) => { pop('c0', t, s + .02, .3, 40); const k = p(t, w('pressed'), .15) * (1 - p(t, w('pressed') + .2, .2)); $('c0').style.transform += ` scale(${1 - .08 * k})`; sfx('c0', { t: w('pressed'), fx: 'thump' }); glt('c1', t, w('let') - .3); });
// 4 81 minutes, 13 works, $500M
scene(BIGN('d0', 70, 240, 'TIME INSIDE', '#ff6b3d', 160, 940) + BIGN('d1', 70, 560, 'WORKS TAKEN', '#e6f1f6', 160, 940) + BIGN('d2', 70, 880, 'VALUE (FBI)', '#7fd6ff', 160, 940),
  (t, w, s) => { pop('d0', t, s + .02); cnt('d0n', t, s + .1, .8, 0, 81, v => num(v) + ' minutes'); pop('d1', t, w('thirteen') - .4); cnt('d1n', t, w('thirteen') - .2, .6, 0, 13); pop('d2', t, w('five') - .4); cnt('d2n', t, w('five') - .2, .9, 0, 500, v => '$' + num(v) + 'M+'); });
// 5 payoff
scene(TX('e0', 70, 240, 90, 'No crowbar.', 'color:#9dbccd') + TX('e1', 70, 380, 140, 'Just an<br>' + OR('open door')) + ICO('e2', 390, 720, I.buzzer(300)),
  (t, w, s) => { glt('e0', t, s + .02); pop('e2', t, w('needed') - .3, .35, 50); glt('e1', t, w('open') - .3); sfx('e1', { t: w('open') - .3, fx: 'thump' }); });
