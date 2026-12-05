// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Everyone remembers', 'color:#9dbccd') + TX('h1', 70, 340, 150, 'The <span style="color:#ff6b3d">$62,000</span><br>villa bill') +
  ICO('h2', 330, 720, I.villa(420)) + ST('h3', 90, 1060, 'Myth?', 110),
  (t, w, s) => {
    $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; $('h2').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; stp('h3', t, w('bill') + .1, -7);
  });
// 1 Marrakesh
scene(MO('a0', 70, 230, 40, 'MARRAKESH · MAY 2017', 'color:#ff6b3d') + TILE('a1', 70, 300, 940, 420, I.villa(300), 'Private villa') +
  BIGN('a2', 70, 760, 'PER NIGHT · ABOUT', '#ff6b3d', 150, 520) + ICO('a3', 640, 790, I.card(330)) + ST('a4', 640, 900, 'Declined', 60) + MO('a5', 70, 1060, 34, "→ ON HER FRIEND'S CARDS", 'color:#e6f1f6'),
  (t, w, s) => {
    pop('a0', t, s + .02, .3, 10); pop('a1', t, w('villa') - .3, .35, 60); pop('a2', t, w('seven') - .3, .3); cnt('a2n', t, w('seven') - .1, .8, 0, 7000, fmt);
    pop('a3', t, w('cards') - .3, .3); stp('a4', t, w('declined') - .1, -8); pop('a5', t, w('friend') - .3, .3, 10);
  });
// 2 convicted
scene(MO('b0', 70, 230, 40, '2019 · THE VERDICT', 'color:#ff6b3d') + TX('b1', 70, 290, 120, 'Anna Sorokin') + MO('b2', 70, 430, 40, 'A.K.A. "ANNA DELVEY"', 'color:#9dbccd') +
  RING('b3', 90, 540, '#ff3b47', 'GUILTY · COUNTS') + ROW('b4', 'Banks', 430, 520) + ROW('b5', 'Hotels', 430, 650) + ROW('b6', 'A private jet', 430, 780),
  (t, w, s) => {
    pop('b0', t, s + .02, .3, 10); glt('b1', t, w('anna') - .2); pop('b2', t, w('called') - .2, .3, 10);
    pop('b3', t, w('convicted') - .3, .3); ringSet('b3', t, w('eight') - .1, .7, 8, 10);
    tk('b4', t, w('banks')); tk('b5', t, w('hotels')); tk('b6', t, w('jet') - .2);
  });
// 3 but Morocco
scene(TX('c0', 70, 240, 120, 'The Morocco trip') + ICO('c1', 300, 420, I.villa(480)) + TX('c2', 70, 860, 100, 'The jury said...', 'color:#7fd6ff'),
  (t, w, s) => {
    glt('c0', t, s + .02); pop('c1', t, s + .15, .35, 60); glt('c2', t, w('jury') - .2);
  });
// 4 not guilty
scene(ST('d0', 90, 330, 'Not guilty', 170) + MO('d1', 70, 650, 34, 'ACQUITTED ON THAT COUNT · APRIL 2019', 'color:#9dbccd') + PL('d2', 70, 760, 940, 250, 'THE VILLA BILL', '$62,000', '#e6f1f6', 130),
  (t, w, s) => {
    stp('d0', t, s + .05, -6); if (t < s + .3) $('flash').style.opacity = .3; pop('d1', t, w('acquitted') - .3, .3, 10);
    pop('d2', t, w('acquitted') - .1, .3); strike('d2x', t, w('count') - .1);
  });
// 5 payoff
scene(TX('e0', 70, 240, 96, 'The most famous part', 'color:#9dbccd') + TX('e1', 70, 400, 170, 'Not a <span style="color:#ff6b3d">crime</span>') + MO('e2', 70, 610, 40, 'IN THE EYES OF THAT JURY', 'color:#9dbccd') + ICO('e3', 300, 720, I.villa(480)),
  (t, w, s) => {
    glt('e0', t, s + .02); pop('e3', t, s + .2, .35, 50); glt('e1', t, w('call') - .3); rgb('e1', t > w('crime') && t < w('crime') + .3 ? 12 : 0); sfx('e1', { t: w('crime'), fx: 'thump' }); pop('e2', t, w('jury') - .2, .3, 10);
  });
