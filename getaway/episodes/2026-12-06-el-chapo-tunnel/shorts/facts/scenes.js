const NUMB = (id, n) => TX(id, 70, 220, 200, n, 'color:#ff6b3d');
// 0 hook
scene(TX('h0', 70, 240, 112, '5 El Chapo<br>escape facts<br>that sound ' + OR('made up')) + ICO('h1', 300, 800, I.moto(560)) + ST('h2', 520, 1110, '100% real', 70),
  (t, w, s) => {
    $('h0').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0);
    $('h1').style.opacity = 1; $('h1').style.transform = `translateX(${Math.sin(t * 2) * 30}px)`; stp('h2', t, w('made') + .1, -8);
  });
// 1 motorbike
scene(NUMB('a0', '1') + ICO('a1', 70, 540, I.moto(940)) + TX('a2', 70, 1060, 110, 'Motorbike ' + OR('on rails')),
  (t, w, s) => { glt('a0', t, s + .02); slideX('a1', t, w('motorcycle') - .4, .6, -300); glt('a2', t, w('rails') - .3); });
// 2 GPS watch
scene(NUMB('b0', '2') + ICO('b1', 380, 420, I.watch(380)) + TX('b2', 70, 950, 110, 'Aimed by ' + OR('GPS')) + MO('b3', 70, 1100, 32, 'US COURT DOCUMENTS · 2021', 'color:#9dbccd'),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('watch') - .4, .35, 60); glt('b2', t, w('gps') - .2); pop('b3', t, w('us') - .3, .3, 10); });
// 3 banging
scene(NUMB('c0', '3') + WAVE('c1', 70, 520, 940, 360) + TX('c2', 70, 960, 110, 'Banging ' + OR('on tape')) + MO('c3', 70, 1110, 32, 'LEAKED CELL VIDEO · OCT 2015', 'color:#9dbccd'),
  (t, w, s) => {
    glt('c0', t, s + .02); const a = w('banging') - .2, hit = t > a ? Math.max(0, 1 - ((t - a) % .42) / .22) : 0;
    waveSet('c1', t, 48, 360, i => .04 + .05 * rnd(i + Math.floor(t * 10)) + hit * (.5 + .45 * rnd(i * 5 + Math.floor(t * 8)))); [0, 1, 2].forEach(k => sfx('c1b' + k, { t: a + k * .42, fx: 'thump', g: .6 }));
    glt('c2', t, a); pop('c3', t, w('vanished') - .3, .3, 10);
  });
// 4 radio
scene(NUMB('d0', '4') + ICO('d1', 70, 520, I.radio(200)) + Q('d2', 320, 500, 690, 600, 'A GUARD ON THE RADIO'),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('radio') - .4, .35, 60); pop('d2', t, w('radio') - .2, .3); ty('d2t', t, w('comandante') - .1, w('shower') + .3, '"Comandante, there\'s a hole in the shower."'); $('d2t').style.fontSize = '72px'; });
// 5 300 years
scene(NUMB('e0', '5') + TX('e1', 70, 480, 76, '2014: "300 or 400 years"', 'color:#9dbccd') + BIGN('e2', 70, 640, 'ACTUAL TIME TO EXTRADITION', '#ff6b3d', 140, 940) + TX('e3', 70, 1020, 110, 'Flown to ' + OR('New York')),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('three') - .3); pop('e2', t, w('took') - .3, .3); cnt('e2n', t, w('took') - .3, .6, 400, 3, v => (v < 3.5 ? 'UNDER 3' : Math.round(v)) + ' YEARS'); glt('e3', t, w('three', 1) + .2); });
// 6 payoff
scene(TX('f0', 70, 300, 160, 'Not one<br>is ' + OR('made up')) + ST('f1', 120, 900, 'All on the record', 76),
  (t, w, s) => { glt('f0', t, s + .02); stp('f1', t, w('made') + .1, -6); });
