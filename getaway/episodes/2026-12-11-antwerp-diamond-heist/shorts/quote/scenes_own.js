// 0 hook: the quote, fully on screen at frame 0
scene(P('q0', 70, 260, 940, 620, `<div class="quote" style="position:absolute;left:50px;top:50px;right:50px;font-size:84px;line-height:1.25">"Not one detail of <span style="color:#ff6b3d">Leo's story</span> can be confirmed."</div><div class="lbl26" style="position:absolute;left:50px;bottom:36px;color:#ff6b3d">LEAD DETECTIVE · DIAMOND HEIST</div>`) + ST('q1', 160, 960, 'Unconfirmed', 110),
  (t, w, s) => { $('q0').style.opacity = 1; const k = .9 + .1 * eo(p(t, 0, .35)); $('q0').style.transform = `scale(${k})`; stp('q1', t, w('confirmed') + .1, -7); });
// 1 who said it
scene(CH('a0', 70, 230, '// Who said it') + ICO('a1', 70, 300, I.folder(380)) + P('a2', 70, 640, 940, 280, `<div class="lbl26" style="position:absolute;left:40px;top:30px">LEAD DETECTIVE</div><div class="abs anton" style="left:40px;top:84px;font-size:96px">AGIM DE BRUYCKER</div>`) +
  ICO('a3', 560, 300, I.gavel(380)) + LBL('a4', 70, 980, 'ABOUT THE MAN CONVICTED', 44) + LBL('a5', 70, 1070, 'OF THE BIGGEST DIAMOND HEIST', 44, 'color:#ff6b3d'),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05, .3, 40); pop('a2', t, w('detective') - .3, .3, 40); pop('a3', t, w('convicted') - .3, .3, 40); pop('a4', t, w('convicted') - .1, .3, 20); pop('a5', t, w('biggest') - .1, .3, 20); });
// 2 Antwerp 2003
scene(CH('b0', 70, 230, '// Antwerp, Belgium · 2003') + BIGN('b1', 70, 300, 'IN STONES · ONE WEEKEND', '#ff6b3d', 170, 940) + ICO('b2', 300, 650, I.diamond(480)) + ROW('b3', 'Diamonds: never found', 70, 1080, true, 66),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05); cnt('b1n', t, w('hundred') - .4, .9, 0, 100, v => '$' + Math.round(v) + 'M+'); pop('b2', t, w('vanish') - .3, .35, 50); const k = p(t, w('never') - .2, .6); $('b2').style.opacity = Math.min(+$('b2').style.opacity, 1 - .75 * k); tk('b3', t, w('never'), true); });
// 3 his story in Wired
scene(CH('c0', 70, 230, '// His story · Wired, 2009') + ICO('c1', 70, 290, I.magazine(220)) + TX('c2', 340, 300, 90, 'How it') + TX('c3', 340, 400, 90, OR('was done')) +
  TILE('c4', 70, 620, 300, 420, I.spray(110), 'Hairspray') + TILE('c5', 390, 620, 300, 420, I.tape(170), 'Tape') + TILE('c6', 710, 620, 300, 420, I.key(260), 'A key', 'STORAGE ROOM') + CAP('c7', 76, 1100, 'HIS ACCOUNT · NOT CONFIRMED BY POLICE'),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, s + .05, .3, 40); glt('c2', t, w('how') - .3); glt('c3', t, w('done') - .3); pop('c4', t, w('hairspray') - .3, .3, 40); pop('c5', t, w('tape') - .3, .3, 40); pop('c6', t, w('key') - .3, .3, 40); pop('c7', t, w('storage'), .3, 20); });
// 4 the insurance claim -> the detective's answer (loops into the hook)
scene(P('d0', 70, 260, 940, 420, `<div class="lbl26" style="position:absolute;left:40px;top:30px">HIS CLAIM</div><div class="abs anton" style="left:40px;top:84px;font-size:84px">A DEALER HIRED THEM</div><div class="abs anton" style="left:40px;top:190px;font-size:84px;color:#ff6b3d">"INSURANCE FRAUD"</div>`) + ST('d1', 160, 640, 'Never named', 90) +
  TX('d2', 70, 900, 120, 'The detective\'s', 'color:#9dbccd') + TX('d3', 70, 1040, 140, OR('answer:')),
  (t, w, s) => { pop('d0', t, s + .02); stp('d1', t, w('fraud') + .2, -6); glt('d2', t, w('detective') - .3); glt('d3', t, w('answer') - .3); sfx('d3', { t: w('answer') - .3, fx: 'thump' }); });
