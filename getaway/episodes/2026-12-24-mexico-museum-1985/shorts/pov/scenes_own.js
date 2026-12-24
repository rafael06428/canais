// 0 hook (frame 0): inside the hall, empty cases
scene(TX('h0', 70, 215, 120, OR('POV:')) + CLK('h1', 380, 210) + TX('h2', 70, 400, 74, 'Christmas Day, 1985') + VT('h3', 70, 560, 450, 'mask', true) + VT('h4', 560, 560, 450, 'gold', true) + ST('h5', 200, 1110, 'EMPTY', 120),
  (t, w, s) => { hook(['h0', 'h1', 'h2', 'h3', 'h4'], t, 'h0'); $('h1t').textContent = '8:00 AM'; stp('h5', t, w('empty') - .1, -6); });
// 1 you walk into the Maya hall
scene(CH('a0', 74, 215, '// The Maya hall') + TX('a1', 70, 280, 100, 'You walk ' + OR('in')) + ['mask', 'bat', 'monkey', 'gold', 'mask', 'gold'].map((k, i) => VT('a2' + i, 90 + (i % 3) * 320, 420 + Math.floor(i / 3) * 380, 270, k, true)).join('') + LBL('a3', 70, 1180, 'NATIONAL MUSEUM OF ANTHROPOLOGY · MEXICO CITY', 24),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, s + .1); for (let i = 0; i < 6; i++) pop('a2' + i, t, w('maya') - .2 + i * .1, .3, 20); pop('a3', t, w('museum') - .2, .3, 0); });
// 2 what is gone
scene(TX('b0', 70, 215, 110, OR('Gone:')) + TILE('b1', 70, 360, 450, 440, I.jmask(220), 'Jade masks') + TILE('b2', 560, 360, 450, 440, I.gold(230), 'Gold') + TILE('b3', 70, 830, 940, 400, I.monkey(260), 'Obsidian monkey'),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, w('jade') - .3, .35, 30); pop('b2', t, w('gold') - .3, .35, 30); pop('b3', t, w('monkey') - .5, .35, 30); });
// 3 no alarm, nine guards, nobody saw
scene(ST('c0', 90, 230, 'NO ALARM', 110) + PL('c1', 70, 450, 940, 260, 'GUARDS ON DUTY', '0', '#ff6b3d', 150) + `<div class="abs" id="c2" style="left:70px;top:760px;display:flex;gap:14px">${[...Array(9)].map(() => I.guard(90)).join('')}</div>` + TX('c3', 70, 1060, 100, 'Nobody ' + OR('saw a thing')),
  (t, w, s) => { stp('c0', t, w('alarm') - .2, -6); pop('c1', t, w('nine') - .4, .35, 30); cnt('c1n', t, w('nine') - .3, .5, 0, 9, fn); pop('c2', t, w('guards') - .3, .35, 30); glt('c3', t, w('nobody') - .3); });
// 4 somewhere: 124 treasures in a bag; 3.5 years
scene(CH('d0', 74, 215, '// Somewhere in the city') + ICO('d1', 90, 290, I.sbag(900, true, 'd1s')) + PL('d2', 70, 870, 940, 170, 'TREASURES IN A BAG', '0', '#ff6b3d', 100) + TX('d3', 70, 1090, 86, 'Found in ' + OR('3½ years')),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .1, .35, 30); bundles('d1s', t, s + .3); pop('d2', t, w('one') - .3, .3, 20); cnt('d2n', t, w('one') - .2, .9, 0, 124, fn); glt('d3', t, w('three') - .3); });
// 5 loop: four never found
scene(TX('e0', 70, 230, 110, 'But ' + OR('four')) + TX('e1', 70, 350, 110, 'will never') + TX('e2', 70, 470, 110, 'be found.') + `<div class="abs" id="e3" style="left:70px;top:700px;display:flex;gap:22px">${[0, 1, 2, 3].map(() => `<div style="width:220px;height:300px;border:6px dashed #ff3b47;border-radius:20px;display:flex;align-items:center;justify-content:center">${I.qmark(140)}</div>`).join('')}</div>`,
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('never') - .3); glt('e2', t, w('found') - .3); pop('e3', t, w('four') - .2, .35, 30); sfx('e2', { t: w('found'), fx: 'thump' }); });
