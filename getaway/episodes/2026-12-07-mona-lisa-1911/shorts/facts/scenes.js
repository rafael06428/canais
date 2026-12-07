// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 190, OR('5') + ' facts') + TX('h1', 70, 450, 110, 'about the<br>Mona Lisa theft') + TX('h2', 70, 720, 84, 'that sound made up', 'color:#9dbccd') + ICO('h3', 720, 860, I.mona(230)),
  (t, w, s) => {
    ['h0', 'h1', 'h2', 'h3'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0);
    $('h3').style.transform = `rotate(${Math.sin(t * 2) * 3}deg)`;
  });
// 1
scene(TX('a0', 70, 230, 200, OR('1')) + CLK('a1', 70, 480) + ICO('a2', 620, 430, I.camera(360)) + TX('a3', 70, 800, 100, 'Nobody noticed') + MO('a4', 70, 940, 34, 'GUARDS: "AT THE PHOTOGRAPHERS"', 'color:#ff6b3d'),
  (t, w, s) => {
    glt('a0', t, s + .02); pop('a1', t, w('noticed') - .3, .3); const h = Math.floor(24 * eo(p(t, w('noticed'), 1.5))); $('a1t').textContent = (h >= 24 ? '24+' : h) + ' HRS'; sfx('a1', { t: w('noticed'), fx: 'rattle', d: 1.5 });
    glt('a3', t, w('nobody') - .2); pop('a2', t, w('photographers') - .4, .35, 50); pop('a4', t, w('guards') - .2, .3, 10);
  });
// 2
scene(TX('b0', 70, 230, 200, OR('2')) + ICO('b1', 90, 480, I.door(260)) + ST('b2', 90, 820, 'Locked', 80) + ICO('b3', 600, 480, I.wrench(330)) + TX('b4', 70, 980, 92, 'A ' + OR('plumber') + ' let him out'),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('stuck') - .3, .35, 50); stp('b2', t, w('locked') + .1, -6); pop('b3', t, w('plumber') - .3, .35, 50); glt('b4', t, w('opened') - .3); });
// 3
scene(TX('c0', 70, 230, 200, OR('3')) + ICO('c1', 90, 480, I.quill(300)) + TX('c2', 460, 500, 110, 'A poet') + ST('c3', 470, 640, 'Arrested', 80) + ICO('c4', 90, 830, I.person(200)) + TX('c5', 360, 850, 100, 'Picasso') + ST('c6', 370, 980, 'Questioned', 70),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('poet') - .3, .35, 50); glt('c2', t, w('poet') - .2); stp('c3', t, w('arrested') + .2, -6); pop('c4', t, w('pablo') - .3, .35, 50); glt('c5', t, w('picasso') - .3); stp('c6', t, w('picasso') + .3, -6); });
// 4
scene(TX('d0', 70, 230, 200, OR('4')) + ICO('d1', 90, 470, I.glass(300)) + ICO('d2', 560, 480, I.person(320)) + TX('d3', 70, 940, 100, 'He built ' + OR('the case')),
  (t, w, s) => { glt('d0', t, s + .02); pop('d2', t, w('thief') - .3, .35, 50); pop('d1', t, w('glass') - .4, .35, 50); glt('d3', t, w('case') - .3); sfx('d3', { t: w('case'), fx: 'thump' }); });
// 5
scene(TX('e0', 70, 230, 200, OR('5')) + ICO('e1', 70, 500, I.trunk(560)) + ST('e3', 560, 520, 'Not found', 84) + TX('e4', 70, 980, 100, 'Police ' + OR('visited')),
  (t, w, s) => { glt('e0', t, s + .02); glt('e4', t, w('visited') - .3); pop('e1', t, w('room') - .3, .35, 50); stp('e3', t, w('never') + .2, -7); });
// 6 payoff
scene(TX('f0', 70, 280, 120, 'Not one of these') + TX('f1', 70, 430, 170, 'is ' + OR('made up')) + ICO('f2', 390, 740, I.mona(300)),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('made') - .3); pop('f2', t, s + .2, .35, 50); sfx('f1', { t: w('made'), fx: 'thump' }); });
