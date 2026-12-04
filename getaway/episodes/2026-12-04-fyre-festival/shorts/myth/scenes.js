// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 90, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 350, 140, 'Fyre Festival<br>was ruined<br>by a sandwich?') +
  ICO('h2', 420, 820, I.foam(460)) + ST('h3', 80, 1030, 'Myth', 130),
  (t, w, s) => {
    $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; $('h2').style.transform = `rotate(${Math.sin(t * 5) * 3}deg)`; stp('h3', t, w('sandwich') + .1, -7);
  });
// 1 viral, but the case
scene(PH('a0', 70, 230, 330) + ICO('a1', 95, 360, I.foam(280)) + MO('a2', 470, 260, 40, 'APRIL 2017', 'color:#ff6b3d') + TX('a3', 470, 330, 100, 'Viral') +
  DOC('a4', 70, 860, 940, 340, 'U.S. v. McFARLAND · S.D.N.Y.', 'FEDERAL CASE', [['ABOUT', 'a4a', 1]]),
  (t, w, s) => {
    pop('a0', t, s + .02, .35); pop('a1', t, s + .1, .35); pop('a2', t, w('april') - .2, .3, 10); glt('a3', t, w('viral') - .2);
    pop('a4', t, w('federal') - .3, .35, 60); ty('a4a', t, w('something'), w('else') + .3, 'SOMETHING ELSE');
  });
// 2 2,500 claimed
scene(TX('b0', 70, 230, 150, 'Paperwork', 'color:#ff6b3d') + BIGN('b1', 70, 470, 'CLAIMED · ONE MONTH', '#e6f1f6', 170, 940) + MO('b2', 70, 790, 40, 'TALENT BOOKINGS', 'color:#9dbccd') +
  ICO('b3', 620, 860, I.bars(380)),
  (t, w, s) => {
    glt('b0', t, s + .02); pop('b1', t, w('investors') - .3); cnt('b1n', t, w('two') - .1, 1.1, 0, 2500, v => num(v) + '+'); pop('b2', t, w('talent') - .3, .3, 10); pop('b3', t, w('single') - .4, .35, 40);
  });
// 3 60
scene(BIGN('c0', 70, 230, 'THE ENTIRE YEAR · REAL', '#ff3b47', 300, 940) + ST('c1', 120, 800, '2,500 → 60', 120) + MO('c2', 70, 1080, 30, 'SOURCE: U.S. ATTORNEY, S.D.N.Y., 2018', 'color:#9dbccd'),
  (t, w, s) => {
    pop('c0', t, s + .02); cnt('c0n', t, w('sixty') - .2, .5, 0, 60); stp('c1', t, w('sixty') + .4, -6); pop('c2', t, s + .3, .3, 10);
  });
// 4 $57,443
scene(BIGN('d0', 70, 230, 'REAL BOOKING INCOME · 1 YEAR', '#ff6b3d', 170, 940) + `<div id="d1">${[0, 1, 2, 3, 4].map(i => ICO('d1t' + i, 70 + (i % 2) * 470, 560 + Math.floor(i / 2) * 230, I.ticket(440, '$12,000 PACKAGE'))).join('')}</div>`,
  (t, w, s) => {
    pop('d0', t, s + .02); cnt('d0n', t, w('fifty') - .1, 1.6, 0, 57443, fmt);
    for (let i = 0; i < 5; i++) pop('d1t' + i, t, w('fifty') + .3 + i * .2, .25, 40); sfx('d1', { t: w('fifty') + .3, fx: 'tick' });
  });
// 5 $24M, 6 years
scene(RING('e0', 120, 250, '#7fd6ff', 'INVESTORS') + BIGN('e1', 460, 240, 'LOST · MORE THAN', '#ff3b47', 110, 550) + ICO('e2', 120, 700, I.gavel(300)) + ST('e3', 450, 760, '6 years', 120),
  (t, w, s) => {
    pop('e0', t, s + .02); ringSet('e0', t, w('eighty') - .1, .8, 80, 80); pop('e1', t, w('lost') - .2); cnt('e1n', t, w('twenty') - .1, 1, 0, 24, v => '$' + Math.round(v) + 'M');
    pop('e2', t, w('founder') - .3, .35); stp('e3', t, w('six') - .05, -7);
  });
// 6 payoff
scene(TX('f0', 70, 240, 120, 'Not the crime', 'color:#9dbccd') + ICO('f1', 380, 400, I.foam(320)) + TX('f2', 70, 760, 120, 'Just the part<br>you could<br><span style="color:#ff6b3d">photograph</span>'),
  (t, w, s) => {
    glt('f0', t, s + .02); pop('f1', t, s + .2, .35); glt('f2', t, w('only') - .2); rgb('f2', t > w('picture') && t < w('picture') + .3 ? 12 : 0); sfx('f2', { t: w('picture'), fx: 'thump' });
  });
