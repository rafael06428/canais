// 0 hook (frame 0): the red shoe, big
scene(ICO('h0', 60, 640, I.rshoe(960, 'h0s')) + TX('h1', 70, 230, 96, 'Dancing plague cure:') + TX('h2', 70, 360, 130, OR('red shoes')),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); $('h0').style.transform = `rotate(${-3 + Math.sin(t * 1.4) * 2}deg)`; SET('h0sg', 'opacity', (.15 + .12 * Math.sin(t * 4)).toFixed(2)); });
// 1 fact one: red shoes with holy-oil crosses
scene(CH('a0', 74, 215, '// Fact 1 · at a saint\'s shrine') + ICO('a1', 760, 280, I.saint(150, 'a1s')) + ICO('a2', 70, 560, I.rshoe(900, 'a2s')) + ICO('a3', 820, 920, I.oil(150)) + TX('a4', 70, 300, 96, 'Crosses in') + TX('a5', 70, 410, 96, OR('holy oil')) + ST('a6', 300, 1080, 'TOP AND SOLE', 80),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('saint') - .3); pop('a2', t, w('red') - .3, .35, 40); glt('a4', t, w('crosses') - .3); glt('a5', t, w('oil') - .3); $('a2sx').style.opacity = p(t, w('crosses'), .4); pop('a3', t, w('oil') - .3); stp('a6', t, w('sole') - .1, -5); });
// 2 fact two: the first cure was more music
scene(CH('b0', 74, 215, '// Fact 2 · the first cure') + TX('b1', 70, 290, 104, 'Hire a ' + OR('band')) + ICO('b2', 40, 840, I.stage(1000, 'b2s')) + VCROWD('bc', 3, 160, 560, 280, 140) + ICO('b3', 800, 400, I.dpdrum(200)) + TX('b4', 70, 420, 84, 'More ' + OR('music')),
  (t, w, s) => { pop('b0', t, s + .02); glt('b1', t, w('musicians') - .3); pop('b2', t, s + .2, .4, 50); [0, 1, 2].forEach(i => pop('bc' + i, t, s + .3 + i * .25)); vdance('bc', 3, t); pop('b3', t, w('musicians') - .2); shake('b3', t, w('musicians'), 3, 5); glt('b4', t, w('more') - .3); });
// 3 fact three: drum ban, strings allowed
scene(CH('c0', 74, 215, '// Fact 3 · then a ban') + ICO('c1', 80, 320, I.dpdrum(380)) + ICO('c2', 560, 340, I.tamb(360)) + ST('c3', 130, 480, 'BANNED', 96) + ICO('c4', 120, 820, I.fiddle(200)) +
  CHIPR('c5', 380, 860, '✓ WEDDINGS', '#2fbf71', 66) + CHIPR('c6', 380, 990, '✓ FIRST MASSES', '#2fbf71', 66),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, w('drums') - .3); pop('c2', t, w('tambourines') - .3); stp('c3', t, w('banned') - .1, -8); pop('c4', t, w('stringed') - .3); pop('c5', t, w('weddings') - .3, .3, 20); pop('c6', t, w('masses') - .4, .3, 20); });
// 4 fact four: one woman, no music, for days
scene(VSTREET() + ICO('d1', 380, 760, I.dpd(200, 'd1d', '#4a2030')) + CH('d0', 74, 215, '// Fact 4 · the chronicles say') + TX('d2', 70, 290, 104, OR('One') + ' woman') + ROW('d3', 'Music', 70, 450, true, 76) + TX('d4', 600, 450, 96, OR('Days')),
  (t, w, s) => { pop('d0', t, s + .02); glt('d2', t, w('woman') - .3); pop('d1', t, w('woman') - .2); DPDANCE('d1d', t, 0, 1); tk('d3', t, w('music'), true); glt('d4', t, w('days') - .3); });
// 5 fact five: 400 within a month
scene(VSTREET() + VCROWD('ec', 4, 60, 760, 250, 150) + CH('e0', 74, 215, '// Fact 5 · one chronicle') + BIGN('e1', 70, 290, 'DANCERS WITHIN A MONTH', '#ff6b3d', 200, 700),
  (t, w, s) => { pop('e0', t, s + .02); pop('e1', t, s + .05); cnt('e1n', t, w('four') - .3, .8, 1, 400); for (let i = 0; i < 4; i++) { pop('ec' + i, t, s + .2 + i * .35); } vdance('ec', 4, t); });
// 6 loop line
scene(['Red shoes', 'A hired band', 'A drum ban', 'No music, for days', '400 dancers'].map((x, i) => ROW('f' + i, x, 70, 240 + i * 130, false, 68)).join('') + TX('f5', 70, 960, 100, 'Not one is') + TX('f6', 70, 1080, 100, OR('made up.')),
  (t, w, s) => { [0, 1, 2, 3, 4].forEach(i => tk('f' + i, t, s + .05 + i * .18)); glt('f5', t, w('one') - .2); glt('f6', t, w('made') - .2); });
