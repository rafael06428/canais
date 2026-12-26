// 0 hook (frame 0): tower + "never tried"
scene(ICO('h0', 470, 330, I.eiffel(800, 'h0e')) + TX('h1', 70, 230, 96, 'Victor Lustig') + TX('h2', 70, 350, 96, 'was never ' + OR('tried')) + TX('h3', 70, 470, 96, 'for the tower') + ST('h4', 120, 900, 'NO TRIAL', 120),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h2'); $('h2').style.opacity = 1; stp('h4', t, w('tried') - .1, -6); });
// 1 the legend
scene(CH('a0', 74, 215, '// The legend · Paris 1925') + ICO('a1', 70, 300, I.letter(470, 'a1')) + ICO('a2', 600, 330, I.eiffel(560, 'a2e')) + TX('a3', 70, 980, 84, 'Sold to a scrap dealer.') + TX('a4', 70, 1100, 110, OR('Twice.')),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('posed') - .4, .35, 30); pop('a2', t, w('tower') - .4, .35, 30); glt('a3', t, w('scrap') - .3); glt('a4', t, w('twice') - .3); });
// 2 no trial, told later
scene(ROW('b0', 'A trial', 70, 230, true, 72) + ROW('b1', 'A police file', 70, 360, true, 72) + ICO('b2', 120, 520, I.book(420, 'THE MAN WHO', 'SOLD THE TOWER', '#1f3a5a')) + LBL('b4', 120, 1110, 'BOOK REDRAWN · INVENTED DESIGN', 26) + TX('b3', 600, 600, 90, 'Told') + TX('b5', 600, 710, 90, OR('decades')) + TX('b6', 600, 820, 90, 'later'),
  (t, w, s) => { tk('b0', t, w('trial'), true); tk('b1', t, w('police'), true); pop('b2', t, w('story') - .4, .35, 30); pop('b4', t, w('story'), .3, 0); glt('b3', t, w('told') - .3); glt('b5', t, w('decades') - .3); glt('b6', t, w('later') - .2); });
// 3 the record: May 1935, a key
scene(CH('c0', 74, 215, '// The record · May 1935 · New York') + TX('c1', 70, 290, 120, 'The ' + OR('record')) + ICO('c2', 90, 520, I.lkey(880)) + LBL('c3', 90, 1080, 'FOUND IN HIS POCKET', 40),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, s + .05); pop('c2', t, w('key') - .5, .35, 40); pop('c3', t, w('pocket') - .2, .3, 20); });
// 4 subway locker: plates + $51,000
scene(ICO('d0', 70, 230, I.locker(520)) + LBL('d1', 70, 720, 'SUBWAY LOCKER', 36) + ICO('d2', 640, 260, I.plate(370)) + PL('d3', 70, 820, 940, 260, 'FAKE BILLS INSIDE', '$0', '#ff6b3d', 150) + ICO('d4', 640, 520, I.bill(370, '100', 'd4', true)),
  (t, w, s) => { pop('d0', t, s + .05, .35, 30); pop('d1', t, w('subway') - .2, .3, 20); pop('d2', t, w('plates') - .4, .35, 30); pop('d4', t, w('fake') - .5, .35, 30); pop('d3', t, w('fifty') - .4, .35, 30); cnt('d3n', t, w('fifty'), .9, 0, 51000, fmt); });
// 5 loop: Alcatraz, not the tower, a key
scene(ICO('e0', 40, 280, I.island(1000)) + ROW('e1', 'The tower', 70, 820, true, 80) + TX('e2', 70, 980, 130, 'A ' + OR('key.')),
  (t, w, s) => { pop('e0', t, s + .05, .35, 30); tk('e1', t, w('tower'), true); glt('e2', t, w('key') - .3); });
