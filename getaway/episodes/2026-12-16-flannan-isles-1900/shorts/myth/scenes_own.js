// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'The Flannan Isles', 'color:#9dbccd') + TX('h1', 70, 340, 130, 'diary was<br>' + OR('invented.')) + ICO('h2', 330, 680, I.magazine(400, '#ff3b47')) + ST('h3', 560, 1090, 'Fiction', 96),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); shake('h2', t, w('invented') + .1, .4, 8); sfx('h2', { t: w('invented') + .1, fx: 'thump' }); stp('h3', t, w('invented') + .4, -7); });
// 1 the legend
scene(CH('a0', 70, 220, '// The legend · Scotland, 1900') + ICO('a1', 90, 300, I.lh(560, 'a1')) + TX('a2', 430, 320, 90, '3 keepers') + TX('a3', 430, 430, 90, OR('vanished')) +
  P('a4', 430, 600, 580, 420, `<div class="lbl26" style="position:absolute;left:30px;top:24px;color:#ff6b3d">"THE LOG"</div><div class="abs anton" style="left:30px;top:80px;font-size:56px;line-height:1.15">Terrifying<br>storm…<br>${OR('"God is over all"')}</div>`),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05, .35, 40); beam('a1', t, false); glt('a2', t, w('three') - .3); glt('a3', t, w('vanished') - .3); pop('a4', t, w('log') - .3, .35, 30); });
// 2 the vanishing is real
scene(ICO('b0', 90, 250, I.door(300)) + ICO('b1', 620, 260, I.clockf(320)) + ROW('b2', 'Door shut', 70, 700, false, 76) + ROW('b3', 'Clock stopped', 70, 830, false, 76) + ROW('b4', 'Nobody there', 70, 960, true, 76) + ST('b5', 620, 1100, 'Real', 96),
  (t, w, s) => { pop('b0', t, s + .02, .35, 40); stp('b5', t, w('real') + .05, -6); tk('b2', t, w('door')); pop('b1', t, w('clock') - .3, .35, 40); tk('b3', t, w('clock')); tk('b4', t, w('nobody'), true); });
// 3 1965 book, 1929 magazine, fiction
scene(CHIPR('c0', 70, 260, '1965 · a book', '#e6f1f6', 64) + ICO('c1', 620, 230, I.book(300, 'BOOK').replace('1912', '1965')) + CHIPR('c2', 70, 560, '1929 · a magazine story', '#ffd36b', 64) + ICO('c3', 120, 700, I.magazine(280, '#ff3b47')) + ST('c4', 480, 900, 'Fiction', 110) + CAP('c5', 70, 1170, 'AS RESEARCHERS CONCLUDED · SKEPTOID, FORTEAN TIMES'),
  (t, w, s) => { pop('c0', t, w('1965') - .3, .3, 30); pop('c1', t, w('book') - .3, .35, 40); pop('c2', t, w('1929') - .3, .3, 30); pop('c3', t, w('magazine') - .3, .35, 40); stp('c4', t, w('fiction'), -6); pop('c5', t, w('researchers') - .2, .3, 10); });
// 4 the real log
scene(DOC('d0', 70, 240, 940, 640, 'LOGBOOK · RECONSTRUCTION', 'DUCAT', [['12 DEC', 'd0f1'], ['13 DEC', 'd0f2'], ['14 DEC', 'd0f3'], ['15 DEC', 'd0f4']]) + TX('d1', 70, 950, 90, 'Stops ' + OR('2 days earlier')),
  (t, w, s) => { pop('d0', t, s + .02, .35, 40); ty('d0f1', t, s + .2, s + .6, 'ENTRY'); ty('d0f2', t, s + .6, s + 1, 'ENTRY'); ty('d0f3', t, w('stops') - .1, w('stops') + .3, '—'); ty('d0f4', t, w('stops') + .2, w('stops') + .6, '—'); glt('d1', t, w('two') - .3); });
// 5 payoff
scene(TX('e0', 70, 250, 100, '3 men') + TX('e1', 70, 370, 100, 'really vanished.') + TX('e2', 70, 580, 110, OR('The diary')) + TX('e3', 70, 710, 104, OR('never existed.')) + ICO('e4', 640, 860, I.lh(360, 'e4')),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('vanished') - .3); dim(['e0', 'e1'], t, w('diary') - .2, .35); glt('e2', t, w('diary') - .3); glt('e3', t, w('existed') - .5); sfx('e3', { t: w('existed'), fx: 'thump' }); pop('e4', t, s + .2, .35, -60); beam('e4', t, false); });
