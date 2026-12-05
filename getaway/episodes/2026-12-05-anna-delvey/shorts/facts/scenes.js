const NUMB = (id, n) => TX(id, 70, 220, 200, n, 'color:#ff6b3d');
// 0 hook
scene(TX('h0', 70, 240, 140, '5 Anna Delvey<br>facts that<br>sound <span style="color:#ff6b3d">made up</span>') + ICO('h1', 350, 760, I.person(380)) + ST('h2', 560, 1080, '100% real', 70),
  (t, w, s) => {
    $('h0').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0);
    $('h1').style.opacity = 1; stp('h2', t, w('made') + .1, -8);
  });
// 1 loan
scene(NUMB('a0', '1') + BIGN('a1', 70, 480, 'LOAN REQUEST', '#ff6b3d', 140, 940) + ICO('a2', 560, 780, I.landmark(300)) + MO('a3', 70, 820, 34, 'FOR A PRIVATE', 'color:#9dbccd') + TX('a4', 70, 870, 90, 'Arts club') + MO('a5', 70, 1000, 34, 'PARK AVENUE SOUTH', 'color:#7fd6ff'),
  (t, w, s) => {
    glt('a0', t, s + .02); pop('a1', t, w('asked') - .2, .3); cnt('a1n', t, w('twenty') - .1, 1, 0, 22000000, fmt);
    pop('a2', t, w('arts') - .4, .35, 60); pop('a3', t, w('private') - .2, .3, 10); glt('a4', t, w('arts') - .2); pop('a5', t, w('park') - .2, .3, 10);
  });
// 2 loan for a loan
scene(NUMB('b0', '2') + TILE('b1', 70, 480, 400, 400, I.bank(190), 'Bank #1', 'CREDIT LINE') + ARW('b2', 490, 680, 590, 680, '#ff6b3d') + TILE('b3', 610, 480, 400, 400, I.bank(190), 'The lender', 'THE DEPOSIT') +
  TX('b4', 70, 960, 110, 'A loan <span style="color:#ff6b3d">for a loan</span>'),
  (t, w, s) => {
    glt('b0', t, s + .02); pop('b3', t, w('deposit') - .2, .35, 60); pop('b1', t, w('credit') - .3, .35, 60); draw('b2', t, w('credit')); glt('b4', t, w('another') - .2);
  });
// 3 jet
scene(NUMB('c0', '3') + ICO('c1', 330, 420, I.plane(380, 45)) + MO('c2', 70, 830, 34, 'NEW JERSEY → OMAHA → BACK', 'color:#9dbccd') + BIGN('c3', 70, 900, 'THE BILL · NEVER PAID', '#ff3b47', 130, 940),
  (t, w, s) => {
    glt('c0', t, s + .02); const k = eo(p(t, w('private') - .3, .9)); $('c1').style.opacity = k; $('c1').style.transform = `translate(${(1 - k) * -300}px,${(1 - k) * 200}px)`; sfx('c1', { t: w('private') - .3, fx: 'whoosh' });
    pop('c2', t, w('omaha') - .2, .3, 10); pop('c3', t, w('thirty') - .3, .3); cnt('c3n', t, w('thirty') - .1, 1, 0, 35390, fmt);
  });
// 4 aunt
scene(NUMB('d0', '4') + Q('d1', 70, 470, 940, 520, 'TO POLICE · COURT DOCUMENTS (AP)') + ST('d2', 120, 1060, 'Nobody paid', 80),
  (t, w, s) => {
    glt('d0', t, s + .02); pop('d1', t, w('police') - .3, .3); ty('d1t', t, w('aunt') - .5, w('pay') + .2, '"I\'m waiting for my aunt from Germany. She\'s going to pay."');
    $('d1t').style.fontSize = '64px'; stp('d2', t, w('pay') + .3, -6);
  });
// 5 Netflix
scene(NUMB('e0', '5') + BAR('e1', 150, 700, 300, 450, '#9dbccd') + BAR('e2', 600, 630, 300, 520, '#ff6b3d') +
  TX('e3', 150, 600, 70, '$0') + TX('e4', 600, 530, 70, '$0', 'color:#ff6b3d') + MO('e5', 150, 1170, 28, 'TAKEN', 'color:#9dbccd') + MO('e6', 600, 1170, 28, 'NETFLIX (REPORTED)', 'color:#ff6b3d'),
  (t, w, s) => {
    glt('e0', t, s + .02); const a = w('three') - .1; grow('e2', t, a, .9); pop('e4', t, a, .2, 10); $('e4').textContent = fmt(320000 * eo(p(t, a, .9))); pop('e6', t, a, .3, 10);
    const b = w('more') - .1; grow('e1', t, b, .9); pop('e3', t, b, .2, 10); $('e3').textContent = fmt(275000 * eo(p(t, b, .9))); pop('e5', t, b, .3, 10);
  });
// 6 payoff
scene(TX('f0', 70, 380, 150, 'And not one<br>of these is<br><span style="color:#ff6b3d">made up</span>'),
  (t, w, s) => {
    glt('f0', t, s + .02); rgb('f0', t > w('made') && t < w('made') + .3 ? 12 : 0); sfx('f0', { t: w('made'), fx: 'thump' });
  });
