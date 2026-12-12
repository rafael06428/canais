// 0 hook (visible at frame 0)
scene(TX('h0', 70, 240, 260, OR('5')) + TX('h1', 260, 260, 100, 'Mary Celeste') + TX('h2', 260, 380, 100, 'facts') + TX('h3', 70, 560, 110, 'that sound ' + OR('made up')) + ICO('h4', 230, 720, I.brig(620)),
  (t, w, s) => { $('h4').style.transform = ''; $('h0').style.transform = ''; ['h0', 'h1', 'h2', 'h3', 'h4'].forEach(i => $(i).style.opacity = 1); rgb('h3', t < .3 ? 10 : 0); osc('h4', t, 0, 8, .4); shake('h0', t, w('made'), .4, 10); sfx('h0', { t: w('made'), fx: 'thump' }); });
// 1 the Amazon
scene(TX('a0', 70, 230, 150, OR('1')) + STK('a1', 70, 420, 120, 'The Amazon') + TX('a2', 70, 580, 120, OR('Mary Celeste')) + ICO('a3', 260, 760, I.brig(560)) + LBL('a4', 70, 1150, 'SOLD IN NEW YORK AS A WRECK · 1868', 34, 'color:#e2bd4e'),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, w('amazon') - .3, .3, 20); strike('a1k', t, w('amazon') + .4); glt('a2', t, w('mary') - .2); pop('a3', t, s + .1, .35, 40); pop('a4', t, w('wreck') - .3, .3, 20); });
// 2 nine days
scene(TX('b0', 70, 230, 150, OR('2')) + BIGN('b1', 70, 420, 'DAYS AFTER THE LAST LOG ENTRY', '#ff6b3d', 200, 940) + ICO('b2', 340, 720, I.wheel(400)) + LBL('b3', 70, 1150, 'NOBODY AT THE WHEEL', 40, 'color:#ff3b47'),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('nine') - .3, .3, 30); cnt('b1n', t, w('nine') - .1, .6, 0, 9); pop('b2', t, w('sailing') - .3, .3, 30); spin('b2', t, s, 40); pop('b3', t, w('nobody') - .2, .3, 20); });
// 3 Marie Celeste
scene(TX('c0', 70, 230, 150, OR('3')) + ICO('c1', 520, 260, I.magazine(420, '#7fd6ff')) + TX('c2', 70, 860, 110, OR('"Marie" Celeste')) + LBL('c3', 70, 1010, 'ARTHUR CONAN DOYLE · 1884', 38, 'color:#e2bd4e') + LBL('c4', 70, 1090, 'BEFORE SHERLOCK HOLMES', 38),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, s + .1, .35, 40); glt('c2', t, w('marie') - .2); pop('c3', t, w('arthur') - .3, .3, 20); pop('c4', t, w('sherlock') - .3, .3, 20); });
// 4 nine empty barrels
scene(TX('d0', 70, 230, 150, OR('4')) + [...Array(12)].map((_, i) => ICO('db' + i, 90 + (i % 4) * 240, 420 + Math.floor(i / 4) * 210, I.barrel(140, '#b07a47'))).join('') + [...Array(9)].map((_, i) => ICO('dr' + i, 90 + (i % 4) * 240, 420 + Math.floor(i / 4) * 210, I.barrel(140, '#a3473a'))).join('') + TX('d1', 70, 1060, 110, OR('9') + ' arrived empty'),
  (t, w, s) => { glt('d0', t, s + .02); for (let i = 0; i < 12; i++) pop('db' + i, t, w('thousand') - .3 + i * .06, .25, 30); for (let i = 0; i < 9; i++) pop('dr' + i, t, w('nine') + i * .08, .2, 0); glt('d1', t, w('empty') - .3); });
// 5 wrecked on purpose
scene(TX('e0', 70, 230, 150, OR('5')) + ICO('e1', 200, 420, `<div style="transform:rotate(-12deg)">${I.brig(680)}</div>`) + ICO('e2', 40, 820, I.reef(1000)) + ST('e3', 140, 1080, 'On purpose', 100) + LBL('e4', 520, 260, 'HAITI · 1885', 40, 'color:#e2bd4e'),
  (t, w, s) => { glt('e0', t, s + .02); pop('e4', t, w('haiti') - .3, .3, 20); const k = eo(p(t, w('reef') - .4, .7)); $('e1').style.transform = `translateX(${(1 - k) * 300}px)`; $('e1').style.opacity = k; pop('e2', t, s + .1, .3, 0); shake('e1', t, w('reef') + .3, .5, 12); sfx('e2', { t: w('reef') + .3, fx: 'thump' }); stp('e3', t, w('purpose'), -6); });
// 6 payoff
scene(TX('f0', 70, 300, 130, 'And not one') + TX('f1', 70, 450, 130, 'of these is') + TX('f2', 70, 600, 170, OR('made up.')) + ICO('f3', 260, 820, I.brig(560)),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('these') - .2); glt('f2', t, w('made') - .3); sfx('f2', { t: w('made'), fx: 'thump' }); pop('f3', t, w('made'), .4, 40); osc('f3', t, s, 8, .4); });
