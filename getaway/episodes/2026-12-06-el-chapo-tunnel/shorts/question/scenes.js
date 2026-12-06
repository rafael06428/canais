// 0 hook
scene(TX('h0', 70, 230, 120, 'His camera<br>recorded the<br>' + OR('banging')) + TX('h1', 70, 650, 130, 'Why did no<br>one come?') + ICO('h2', 620, 990, I.cam(330)),
  (t, w, s) => {
    $('h0').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; glt('h1', t, w('why') - .2);
  });
// 1 the banging
scene(MO('a0', 70, 230, 40, 'JULY 11, 2015 · ALTIPLANO', 'color:#ff6b3d') + WAVE('a1', 70, 330, 940, 420) + TX('a2', 70, 860, 120, 'Bang. Bang. ' + OR('Bang.')) + MO('a3', 70, 1060, 32, 'ON THE CELL VIDEO\'S AUDIO', 'color:#9dbccd'),
  (t, w, s) => {
    pop('a0', t, s + .02, .3, 10); const a = w('banging') - .2, hit = t > a ? Math.max(0, 1 - ((t - a) % .42) / .22) : 0;
    waveSet('a1', t, 48, 420, i => .04 + .05 * rnd(i + Math.floor(t * 10)) + hit * (.5 + .45 * rnd(i * 5 + Math.floor(t * 8)))); [0, 1, 2].forEach(k => sfx('a1b' + k, { t: a + k * .42, fx: 'thump', g: .6 }));
    glt('a2', t, a); rgb('a2', hit > .5 ? 8 : 0); pop('a3', t, w('tape') - .3, .3, 10);
  });
// 2 26 minutes
scene(CLK('b0', 70, 260) + MO('b1', 70, 440, 32, 'UNTIL GUARDS REACH THE CELL', 'color:#9dbccd') + ICO('b2', 420, 560, I.radio(210)) + MO('b3', 70, 1120, 30, 'LEAKED FOOTAGE, AS REPORTED (OCT 2015)', 'color:#9dbccd'),
  (t, w, s) => {
    pop('b0', t, s + .02, .3); const a = w('twenty') - .2, k = eo(p(t, a, 1.6)), sec = Math.round(26 * 60 * k); $('b0t').textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') + ' MIN'; sfx('b0', { t: a, fx: 'rattle', d: 1.6 });
    pop('b1', t, w('guards') - .3, .3, 10); pop('b2', t, w('guards') - .2, .35, 60); pop('b3', t, w('footage') - .2, .3, 10);
  });
// 3 arrests
scene(RING('c0', 110, 260, '#ff3b47', 'ARRESTED · OCT. 2015') + TILE('c1', 440, 250, 570, 440, I.prison(300), 'Prison officials', 'AMONG THEM') + TX('c2', 70, 790, 110, 'Help from<br>' + OR('inside')) + MO('c3', 70, 1060, 30, "MEXICO'S GOVERNMENT ADMITTED IT", 'color:#9dbccd'),
  (t, w, s) => { pop('c0', t, s + .02, .3); ringSet('c0', t, w('dozens') - .1, .8, 34, 40); pop('c1', t, w('officials') - .3, .35, 60); glt('c2', t, w('inside') - .4); pop('c3', t, w('admitted') - .2, .3, 10); });
// 4 how far up
scene(TX('d0', 70, 250, 130, 'How far up<br>did it go?') + ICO('d1', 360, 600, I.qmark(360)) + ST('d2', 110, 1060, 'Never fully answered', 66),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('help') - .2, .35, 60); stp('d2', t, w('answered') - .1, -5); });
// 5 question
scene(TX('e0', 70, 260, 110, 'What happened in', 'color:#9dbccd') + TX('e1', 70, 400, 170, OR('26 minutes') + '?') + CLK('e2', 70, 720),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('twenty') - .3); pop('e2', t, w('twenty'), .3); $('e2t').textContent = '26:00 MIN'; $('e2').style.opacity = t > w('twenty') ? (Math.floor(t * 2.5) % 2 ? 1 : .35) : 0; });
