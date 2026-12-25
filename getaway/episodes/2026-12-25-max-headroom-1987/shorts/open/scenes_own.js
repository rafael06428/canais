// 0 hook (frame 0)
scene(TVP('h0', 90, 460, 900, '11', 'h0p') + TX('h1', 70, 215, 110, 'Who was behind') + TX('h2', 70, 330, 110, OR('the mask?')) + ST('h3', 260, 1110, 'NOBODY KNOWS', 76),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); $('h2').style.opacity = 1; pirT('h0p', t); stp('h3', t, w('nobody') - .1, -6); });
// 1 Chicago Nov 1987, two stations
scene(CH('a0', 74, 215, '// Chicago · November 1987') + TVP('a1', 70, 300, 450, '9', 'a1p') + TVP('a2', 560, 300, 450, '11', 'a2p') + TX('a3', 70, 800, 96, '2 stations,') + TX('a4', 70, 910, 96, OR('1 night')) + LBL('a5', 70, 1060, 'RECONSTRUCTION, DRAWN BY CODE', 28),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('masked') - .3, .35, 30); pirT('a1p', t); pop('a2', t, w('two') - .3, .35, 30); pirT('a2p', t + .5); glt('a3', t, w('two') - .2); glt('a4', t, w('night') - .3); pop('a5', t, w('night'), .3, 0); });
// 2 real skill
scene(CH('b0', 70, 215, '// It took real skill') + TILE('b1', 70, 290, 450, 400, I.waves(240, 'b1w'), 'Transmitter') + TILE('b2', 560, 290, 450, 400, I.dish(220), 'A dish') + ICO('b3', 200, 720, I.sky(420, 'tap', 'b3a')) + ICO('b4', 600, 720, I.sky(420, 'step', 'b4a')) + LBL('b5', 70, 1160, 'A CLEAR VIEW OF 2 TOWERS', 30, 'color:#ff6b3d'),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, w('microwave') - .3, .35, 30); wvs('b1w', t, w('microwave')); pop('b2', t, w('dish') - .3, .35, 30); pop('b3', t, w('skyscrapers') - .5, .35, 30); pop('b4', t, w('skyscrapers') - .3, .35, 30); pop('b5', t, w('clear') - .2, .3, 10); });
// 3 theories, nothing proven
scene(TILE('c0', 70, 230, 450, 420, I.office(200), 'An insider?') + TILE('c1', 560, 230, 450, 420, I.screen(220), 'Hacker scene?') + CAP('c2', 70, 690, 'THEORIES · NOBODY NAMED OR CHARGED') + ST('c3', 160, 820, 'NEVER PROVEN', 100),
  (t, w, s) => { pop('c0', t, w('insider') - .3, .35, 30); pop('c1', t, w('hacker') - .3, .35, 30); pop('c2', t, w('others') - .2, .3, 0); stp('c3', t, w('proven') - .1, -5); });
// 4 FBI tape, FCC closed, no name
scene(ICO('d0', 300, 260, I.vhs(480, 'PIRATE TAPE')) + ICO('d1', 360, 620, I.folder(360)) + ST('d2', 200, 960, 'CLOSED · NO NAME', 80),
  (t, w, s) => { pop('d0', t, w('fbi') - .3, .35, 30); pop('d1', t, w('fcc') - .3, .35, 30); stp('d2', t, w('name') - .1, -5); });
// 5 since 1992; loop question
scene(ICO('e0', 90, 260, I.cal(340, 'NOV', '1992')) + ICO('e1', 520, 300, I.gavel(400)) + ST('e2', 160, 700, 'CAN NO LONGER BE CHARGED', 56) + TX('e3', 70, 900, 110, 'Who was behind') + TX('e4', 70, 1020, 110, OR('the mask?')),
  (t, w, s) => { pop('e0', t, s + .05, .35, 30); pop('e1', t, w('whoever') - .3, .35, 30); stp('e2', t, w('charged') - .1, -5); glt('e3', t, w('who') - .3); glt('e4', t, w('mask') - .3); });
