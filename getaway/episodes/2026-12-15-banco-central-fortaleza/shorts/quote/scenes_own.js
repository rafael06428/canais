// 0 hook: the quote (visible at frame 0)
scene(QUOTEP('h0', 70, 240, 940, 520, 'A CAFÉ OWNER NEARBY · O POVO (2025)', 84) + ICO('h1', 260, 820, I.person(380, '?')),
  (t, w, s) => { ['h0', 'h1'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); $('h0t').textContent = '"Nobody knew who he really was."'; rgb('h0t', t < .3 ? 10 : 0); shake('h0', t, w('really') + .1, .4, 6); sfx('h0', { t: w('really') + .1, fx: 'thump' }); });
// 1 the friendly man with a grass shop
scene(CH('a0', 70, 220, '// Fortaleza, Brazil · 2005') + ICO('a1', 70, 300, I.shop(940)) + ROW('a2', 'Friendly', 70, 1000, false, 72) + LBL('a3', 70, 1140, 'NEAR THE CENTRAL BANK', 34, 'color:#ff6b3d'),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('synthetic') - .4, .4, 60); tk('a2', t, w('friendly')); pop('a3', t, w('central') - .2, .3, 20); });
// 2 caps and an ad
scene(TX('b0', 70, 230, 90, '"Paulo ' + OR('Sérgio') + '"') + MO('b1', 76, 340, 32, 'THE NAME HE USED', 'color:#9dbccd') + ICO('b2', 120, 440, I.cap(420)) + LBL('b3', 600, 560, 'FREE CAPS', 40) +
  P('b4', 70, 780, 940, 300, `<div class="lbl26" style="position:absolute;left:30px;top:24px">PHONE DIRECTORY · AD</div><div class="abs anton" style="left:30px;top:80px;font-size:84px;color:#7fd6ff">PS GRAMA SINTÉTICA</div>`),
  (t, w, s) => { glt('b0', t, s + .02); pop('b1', t, s + .3, .3, 10); pop('b2', t, w('caps') - .4, .35, 50); pop('b3', t, w('caps') - .1, .3, 20); pop('b4', t, w('directory') - .5, .35, 40); });
// 3 the tunnel and the dirt
scene(TUNV('c') + TX('c0', 70, 196, 76, 'Inside: ' + OR('a tunnel')) + LBL('c1', 330, 950, '≈ 78 M TO THE VAULT', 40, 'color:#ff6b3d') + LBL('c2', 40, 1150, 'DIRT HIDDEN BEHIND FAKE WALLS', 32),
  (t, w, s) => { glt('c0', t, s + .02); drawP('cs', t, w('digging') - .2, .5); drawP('ch', t, w('seventy') - .3, 1.4); drawP('cu', t, w('vault') - .2, .4); pop('c1', t, w('meter') - .2, .3, 20); pop('c2', t, w('dirt') - .2, .3, 20); });
// 4 one weekend
scene(TX('d0', 70, 240, 96, 'August 2005') + BIGN('d1', 70, 400, 'TAKEN IN ONE WEEKEND', '#ff6b3d', 170, 940) + ICO('d2', 220, 760, I.stack50(640)),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('took') - .3, .3, 30); cnt('d1n', t, w('seventy') - .2, 1, 0, 70000000, fmt); pop('d2', t, w('weekend') - .4, .35, 40); });
// 5 payoff
scene(TX('e0', 70, 280, 110, 'The shop sold') + TX('e1', 70, 410, 130, 'fake grass.') + TX('e2', 70, 640, 150, OR('The tunnel')) + TX('e3', 70, 800, 150, OR('was real.')) + ICO('e4', 600, 980, I.cap(300)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('fake') - .2); dim(['e0', 'e1'], t, w('tunnel') - .2, .35); glt('e2', t, w('tunnel') - .3); glt('e3', t, w('real') - .4); sfx('e3', { t: w('real'), fx: 'thump' }); pop('e4', t, w('real') - .1, .35, -60); });
