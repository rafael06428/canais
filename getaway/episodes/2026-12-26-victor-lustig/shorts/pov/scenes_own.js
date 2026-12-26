// 0 hook (frame 0): POV + the tower
scene(TX('h0', 70, 215, 120, OR('POV:')) + TX('h1', 70, 360, 72, 'Paris, 1925. You are invited') + TX('h2', 70, 450, 72, 'to ' + OR('buy the Eiffel Tower.')) + ICO('h3', 290, 560, I.eiffel(640, 'h3e')) + LBL('h4', 70, 1180, 'AS THE STORY IS TOLD', 30),
  (t, w, s) => { hook(['h0', 'h1', 'h2', 'h3', 'h4'], t, 'h0'); SET('h3elt', 'opacity', Math.floor(t * 2) % 2 ? 1 : .3); });
// 1 the letter
scene(ICO('a0', 160, 230, I.letter(760, 'a0')) + ST('a1', 200, 1080, 'STRICTLY CONFIDENTIAL', 70),
  (t, w, s) => { pop('a0', t, w('letter') - .4, .35, 30); SET('a0sl', 'opacity', t > w('ministry') ? 1 : 0); stp('a1', t, w('strictly') - .1, -5); });
// 2 hotel suite, four dealers, official
scene(ICO('b0', 70, 230, I.hotel(940)) + `<div class="abs" id="b1" style="left:110px;top:990px;display:flex;gap:40px">${[...Array(4)].map(() => I.man(120)).join('')}${I.man(120, '#ff6b3d')}</div>` + LBL('b2', 760, 1200, 'YOU', 30, 'color:#ff6b3d') + CHIPR('b3', 70, 880, '"The tower is coming down."', '#7fd6ff', 50),
  (t, w, s) => { pop('b0', t, w('hotel') - .4, .35, 30); pop('b1', t, w('four') - .3, .35, 30); pop('b2', t, w('four'), .3, 0); pop('b3', t, w('tower') - .5, .3, 20); });
// 3 7,000 tons, highest bidder, secret
scene(ICO('c0', 70, 230, I.iron(940)) + PL('c1', 70, 780, 940, 250, 'TONS OF IRON', '0', '#e6f1f6', 150) + ST('c2', 180, 1080, 'TOP SECRET', 110),
  (t, w, s) => { pop('c0', t, s + .05, .35, 30); pop('c1', t, s + .2, .35, 30); cnt('c1n', t, s + .2, .9, 0, 7000, num); stp('c2', t, w('secret') - .1, -6); });
// 4 the bribe
scene(TX('d0', 70, 215, 90, '"Officials are') + TX('d1', 70, 320, 90, OR('badly paid...') + '"') + ICO('d2', 220, 480, I.cash(640)) + TX('d3', 70, 1000, 84, 'Now you are ' + OR('sure') + '.'),
  (t, w, s) => { glt('d0', t, s + .05); glt('d1', t, w('badly') - .3); pop('d2', t, w('bribe') - .4, .35, 30); glt('d3', t, w('sure') - .3); });
// 5 loop: never for sale, still standing
scene(ICO('e0', 290, 300, I.eiffel(700, 'e0e')) + ST('e1', 150, 560, 'NEVER FOR SALE', 100) + TX('e2', 70, 1090, 100, 'Still ' + OR('standing.')),
  (t, w, s) => { pop('e0', t, s + .03, .35, 30); stp('e1', t, w('never') - .1, -6); glt('e2', t, w('standing') - .3); });
