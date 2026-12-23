// 0 hook (frame 0): the name on the tie
scene(TX('h0', 70, 215, 64, 'Somerton Man · 1948', 'color:#9dbccd') + TAG('h1', 70, 320, 120, 'T. KEANE') + ICO('h3', 720, 560, I.tie(240, 'h3t')) + TX('h2', 70, 640, 150, OR('Wrong') + '<br>' + OR('man.')) + SEARCH('h4', 70, 1060, 940),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h1'); pop('h4', t, .1, .3, 20); type($('h4t'), t, .2, 1.4, 'T. Keane, missing'); glt('h2', t, w('wrong') - .2); sfx('h2', { t: w('wrong'), fx: 'thump' }); });
// 1 the beach, labels removed
scene(BEACHV() + ICO('a1', 120, 640, I.sman(860, 'a1')) + TX('a0', 70, 215, 100, 'Somerton ' + OR('Beach')) + CH('a2', 74, 340, '// Adelaide · Dec 1, 1948') + ST('a3', 90, 1080, 'EVERY LABEL REMOVED', 72),
  (t, w, s) => { bbwave(t); glt('a0', t, s + .02); pop('a2', t, s + .2); pop('a1', t, w('found') - .3, .35, 30); stp('a3', t, w('removed'), -5); });
// 2 the suitcase with the name
scene(ICO('b0', 190, 230, I.suitcase(700, 'b0')) + LBL('b1', 190, 790, 'HIS SUITCASE · 1949', 36) + TAG('b2', 70, 880, 76, 'T. KEANE') + CHIPR('b3', 560, 890, 'KEANE', '#e6f1f6', 64) + CHIPR('b4', 560, 1040, 'KEAN', '#e6f1f6', 64) + TX('b5', 70, 1060, 60, '3 items', 'color:#ff6b3d'),
  (t, w, s) => { pop('b0', t, s + .02, .35, 30); pop('b1', t, w('suitcase') - .1, .3, 10); pop('b5', t, w('three') - .2, .3, 20); stamp($('b2'), t, w('keane') - .2, -6); sfx('b2', { t: w('keane'), fx: 'thump' }); pop('b3', t, w('keane') + .2, .3, 20); pop('b4', t, w('keane') + .4, .3, 20); });
// 3 the myth
scene(CH('c0', 70, 215, '// The myth') + TX('c1', 70, 280, 96, 'His name: ' + OR('T. Keane?')) + SEARCH('c2', 70, 450, 940) + PL('c3', 70, 630, 940, 300, 'MISSING T. KEANE · MATCHES', '0', '#ff3b47', 170) + ST('c4', 160, 1010, 'NEVER FOUND', 110),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, w('name') - .3); pop('c2', t, w('searched') - .3, .3, 20); type($('c2t'), t, w('searched'), w('keane') + .2, 'Missing: T. Keane'); pop('c3', t, w('keane') + .1, .35, 30); stp('c4', t, w('never'), -6); });
// 4 the record: DNA, Webb, the sister married Thomas Keane
scene(CH('d0', 70, 215, '// The record') + YR('d1', 70, 270, '2022', '#ff6b3d', 130) + ICO('d2', 380, 270, I.hair(360)) + ICO('d3', 820, 250, I.dna(140)) + TX('d4', 70, 470, 110, 'Carl ' + OR('Webb')) +
  TILE('d5', 70, 680, 400, 470, I.person(170), "Webb's sister") + SVGV(LINE('d6l', 'M470 915 H610', '#ff6b3d', 8)) + LBL('d7', 460, 850, 'MARRIED', 28, 'color:#ff6b3d') + TILE('d8', 610, 680, 400, 470, I.person(170), 'Thomas Keane'),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .1, .3, 20); pop('d2', t, w('hair') - .3, .35, 20); pop('d3', t, w('dna') - .3, .35, 20); glt('d4', t, w('carl') - .2); pop('d5', t, w('sister') - .3, .35, 30); drawP('d6l', t, w('married') - .2, .4); pop('d7', t, w('married'), .3, 10); pop('d8', t, w('thomas') - .3, .35, 30); });
// 5 loop line
scene(TX('e0', 70, 230, 90, 'The name they chased') + TX('e1', 70, 340, 90, 'was probably his') + TX('e2', 70, 450, 120, OR("brother-in-law's.")) + TAG('e3', 70, 680, 110, 'T. KEANE') + ST('e4', 300, 900, 'BROTHER-IN-LAW', 80),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('probably') - .2); glt('e2', t, w('brother') - .2); pop('e3', t, s + .1, .3, 20); stp('e4', t, w('brother') + .4, -6); });
