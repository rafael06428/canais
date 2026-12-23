const NUM = (id, n) => YR(id, 70, 230, n, '#ff6b3d', 200);
// 0 hook (frame 0)
scene(TX('h0', 70, 215, 64, 'Somerton Man · 1948', 'color:#9dbccd') + TX('h1', 70, 300, 190, OR('5 facts')) + TX('h2', 70, 520, 92, 'that sound made up') + ICO('h3', 90, 700, I.scrap(900, 'h3s')),
  (t, w, s) => { hook(['h0', 'h1', 'h2', 'h3'], t, 'h1'); sfx('h1', { t: .15, fx: 'thump' }); });
// 1 labels
scene(NUM('a0', '1') + TX('a1', 260, 250, 90, 'Every label') + TX('a2', 260, 360, 90, OR('removed')) + ICO('a3', 110, 560, I.tie(220, 'a3t')) + ICO('a4', 520, 600, I.scis(380)) + ST('a5', 380, 1060, 'NO LABELS', 90),
  (t, w, s) => { pop('a0', t, s + .02, .3, 20); glt('a1', t, w('every') - .2); glt('a2', t, w('removed') - .3); pop('a3', t, s + .2, .35, 30); pop('a4', t, w('label') - .3, .35, 30); stp('a5', t, w('removed') + .2, -6); });
// 2 cigarettes of another brand
scene(NUM('b0', '2') + TX('b1', 260, 250, 84, 'Army Club pack') + TX('b2', 260, 350, 84, OR('another brand')) + ICO('b3', 330, 520, I.cigs(420, 'ARMY CLUB')) + BIGN('b4', 70, 1050, 'CIGARETTES INSIDE · OTHER BRAND', '#ff6b3d', 90, 940),
  (t, w, s) => { pop('b0', t, s + .02, .3, 20); glt('b1', t, w('army') - .2); glt('b2', t, w('different') - .2); pop('b3', t, w('packet') - .3, .35, 30); pop('b4', t, w('seven') - .4, .3, 20); cnt('b4n', t, w('seven') - .2, .6, 0, 7, v => Math.round(v) + ''); });
// 3 secret pocket, Tamam Shud
scene(NUM('c0', '3') + TX('c1', 260, 250, 90, 'A secret') + TX('c2', 260, 360, 90, OR('pocket')) + ICO('c3', 100, 520, I.trousers(420, 'c3t')) + ICO('c4', 90, 760, I.scrap(900, 'c4s')) + CHIPR('c5', 300, 1120, '= Finished', '#ff6b3d', 70),
  (t, w, s) => { pop('c0', t, s + .02, .3, 20); glt('c1', t, w('secret') - .3); glt('c2', t, w('pocket') - .3); pop('c3', t, s + .2, .35, 30); $('c3tfob').style.opacity = Math.sin(t * 6) > 0 ? 1 : .35; const u = eo(p(t, w('scrap') - .2, .45)); $('c4').style.opacity = u; $('c4').style.transform = `scaleX(${.05 + .95 * u})`; sfx('c4', { t: w('scrap') - .2, fx: 'whoosh' }); pop('c5', t, w('finished') - .3, .3, 20); });
// 4 the book in a car
scene(NUM('d0', '4') + TX('d1', 260, 250, 90, 'The book') + TX('d2', 260, 360, 90, 'turned up in a ' + OR('car')) + ICO('d3', 70, 540, I.rubai(260)) + ICO('d4', 400, 620, I.car(600)) + CHIPR('d5', 70, 960, 'Phone number', '#7fd6ff', 64) + CHIPR('d6', 540, 960, 'A code', '#ff6b3d', 64),
  (t, w, s) => { pop('d0', t, s + .02, .3, 20); glt('d1', t, w('book') - .2); glt('d2', t, w('car') - .3); pop('d3', t, w('book') - .1, .35, 30); pop('d4', t, w('car') - .3, .35, 30); pop('d5', t, w('phone') - .2, .3, 20); pop('d6', t, w('code') - .2, .3, 20); });
// 5 named by hairs in a plaster cast
scene(NUM('e0', '5') + TX('e1', 260, 250, 90, 'Named by') + TX('e2', 260, 360, 90, OR('a few hairs')) + ICO('e3', 120, 520, I.bust(480, 'e3b')) + PL('e4', 640, 620, 380, 260, 'YEARS LATER', '0', '#ff6b3d', 140) + LBL('e5', 70, 1150, 'PLASTER CAST OF HIS FACE · 1949', 32),
  (t, w, s) => { pop('e0', t, s + .02, .3, 20); glt('e1', t, w('named') - .2); glt('e2', t, w('hairs') - .3); pop('e3', t, s + .15, .35, 30); $('e3bh').setAttribute('opacity', p(t, w('hairs'), .3)); pop('e4', t, w('seventy') - .3, .3, 20); cnt('e4n', t, w('seventy') - .2, .8, 0, 73, v => Math.round(v) + ''); pop('e5', t, w('plaster') - .2, .3, 10); });
// 6 loop line
scene(TX('f0', 70, 240, 110, 'And not one') + TX('f1', 70, 370, 110, 'of these is') + TX('f2', 70, 500, 150, OR('made up.')) + ['Labels removed', 'Wrong cigarettes', 'Tamam Shud', 'A book in a car', 'Named by hairs'].map((x, i) => ROW('f3' + i, x, 70, 720 + i * 100, false, 54)).join(''),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('these') - .2); glt('f2', t, w('made') - .2); for (let i = 0; i < 5; i++) tk('f3' + i, t, s + .1 + i * .18); });
