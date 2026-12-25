// 0 hook (frame 0): the masked screen + "not a hack"
scene(TVP('h0', 90, 420, 900, '9', 'h0p') + TX('h1', 70, 215, 84, "Chicago's most famous") + TX('h2', 70, 310, 84, OR('TV hack')) + ST('h3', 560, 1060, 'NOT A HACK', 80),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); pirT('h0p', t); $('h2').style.opacity = 1; stp('h3', t, w('not') - .1, -6); });
// 1 Nov 1987: two stations, one night
scene(CH('a0', 74, 215, '// Chicago · 22 Nov 1987') + TVP('a1', 70, 300, 450, '9', 'a1p') + TVP('a2', 560, 300, 450, '11', 'a2p') + PL('a3', 70, 760, 450, 220, 'STATIONS', '0', '#ff6b3d', 120) + PL('a4', 560, 760, 450, 220, 'NIGHT', '0', '#e6f1f6', 120) + LBL('a5', 70, 1040, 'RECONSTRUCTION, DRAWN BY CODE', 28),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('masked') - .3, .35, 30); pop('a2', t, w('two') - .3, .35, 30); pirT('a1p', t); pirT('a2p', t + .5); pop('a3', t, w('two') - .2, .3, 20); cnt('a3n', t, w('two'), .4, 0, 2, fn); pop('a4', t, w('single') - .2, .3, 20); cnt('a4n', t, w('single'), .3, 0, 1, fn); pop('a5', t, w('night'), .3, 0); });
// 2 the myth: computers broken into
scene(CH('b0', 70, 215, '// The myth') + TX('b1', 70, 290, 110, 'Someone broke') + TX('b2', 70, 410, 110, 'into the ' + OR('computers')) + ICO('b3', 200, 600, I.screen(680)),
  (t, w, s) => { pop('b0', t, s + .02); glt('b1', t, w('someone') - .3); glt('b2', t, w('computers') - .3); pop('b3', t, w('broke') - .2, .35, 30); });
// 3 the record: microwave to a tower, stronger signal
scene(CH('c0', 70, 215, '// The record') + ROW('c1', 'A computer', 70, 290, true, 64) + ROW('c2', 'A password', 70, 400, true, 64) + SVGV(BOLTV('c3', [300, 900], [760, 700])) + ICO('c4', 90, 820, I.dish(260)) + ICO('c5', 760, 520, I.sky(680, 'tap', 'c5s')) + CHIPR('c6', 70, 1120, 'A stronger signal', '#ff6b3d', 64),
  (t, w, s) => { pop('c0', t, s + .02); tk('c1', t, w('computer'), true); tk('c2', t, w('password'), true); pop('c5', t, w('tower') - .3, .35, 30); SET('c5sa', 'opacity', Math.floor(t * 2) % 2 ? 1 : .2); drawP('c3', t, w('microwave'), 1); sfx('c3', { t: w('microwave'), fx: 'whoosh' }); pop('c4', t, w('pirate') - .3, .35, 30); pop('c6', t, w('stronger') - .3, .3, 20); });
// 4 capture effect: bars
scene(CH('d0', 70, 215, '// The receiver on the tower') + BAR('d1', 200, 600, 260, 380, '#7fd6ff') + BAR('d2', 620, 400, 260, 580, '#ff6b3d') + LBL('d3', 200, 1000, 'STATION', 34) + LBL('d4', 620, 1000, 'PIRATE', 34, 'color:#ff6b3d') + TX('d5', 70, 290, 100, 'The ' + OR('capture effect')),
  (t, w, s) => { pop('d0', t, s + .02); grow('d1', t, s + .1, .5); pop('d3', t, s + .3, .3, 10); grow('d2', t, w('louder') - .2, .6); pop('d4', t, w('louder'), .3, 10); glt('d5', t, w('capture') - .3); });
// 5 loop: nobody hacked anything, never caught
scene(TVP('e0', 90, 300, 900, '11', 'e0p') + TX('e1', 70, 1060, 92, 'Out-shouted a TV station') + ST('e2', 300, 820, 'NEVER CAUGHT', 90),
  (t, w, s) => { pop('e0', t, s + .03, .35, 30); pirT('e0p', t); glt('e1', t, w('out') - .3); stp('e2', t, w('caught') - .1, -6); });
