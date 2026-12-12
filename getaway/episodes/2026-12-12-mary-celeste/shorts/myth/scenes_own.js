// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'The ghost ship', 'color:#9dbccd') + TX('h1', 70, 330, 130, 'Not found<br>' + OR('perfect.')) + ICO('h2', 230, 700, I.brig(620)) + ST('h3', 600, 480, 'Myth', 110),
  (t, w, s) => { $('h2').style.transform = ''; ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0); osc('h2', t, 0, 8, .4); stp('h3', t, w('perfect') + .1, -7); });
// 1 the legend
scene(CH('a0', 70, 230, '// The legend · 1872') + ICO('a1', 90, 300, I.brig(900, true)) + ROW('a2', 'Found empty', 70, 1000, false, 70) + ROW('a3', 'Every boat in place', 70, 1120, false, 70),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05, .3, 30); osc('a1', t, s, 8, .4); tk('a2', t, w('empty')); tk('a3', t, w('lifeboat') + .1); });
// 2 Conan Doyle's story
scene(CH('b0', 70, 230, '// Cornhill Magazine · 1884') + ICO('b1', 330, 300, I.magazine(420, '#7fd6ff')) + LBL('b2', 70, 870, 'A STORY BY A YOUNG ARTHUR CONAN DOYLE', 32, 'color:#e2bd4e') + STK('b3', 70, 960, 110, 'Mary Celeste') + TX('b4', 70, 1100, 110, OR('"Marie" Celeste')),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05, .35, 40); pop('b2', t, w('arthur') - .3, .3, 20); pop('b3', t, w('renamed') - .4, .3, 20); strike('b3k', t, w('renamed')); glt('b4', t, w('marie') - .2); });
// 3 the court record
scene(CH('c0', 70, 230, '// The court record · Gibraltar') + ROW('c1', 'Only boat: gone', 70, 290, true, 70) + HOLD('c2', 40, 440, 1000, 560) + BIGN('c3', 70, 1010, 'WATER IN THE HOLD', '#7fd6ff', 120, 600),
  (t, w, s) => { pop('c0', t, s + .02); tk('c1', t, w('gone'), true); pop('c2', t, s + .05, .3, 30); water('c2', t, w('three') - .3, 1.6, .3); pop('c3', t, w('three') - .4, .3, 30); cnt('c3n', t, w('three') - .2, 1, 0, 3.5, v => v.toFixed(1) + ' FT'); });
// 4 the pump and the rod
scene(CH('d0', 70, 230, '// On deck') + ICO('d1', 120, 380, I.pumpBody(300)) + ICO('d2', 90, 290, I.pumpPart(260)) + ICO('d3', 640, 290, I.rod(640)) + LBL('d4', 520, 940, 'SOUNDING ROD', 40, 'color:#ff6b3d') + TX('d5', 70, 990, 110, 'Someone was<br>' + OR('measuring.')),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .05, .3, 30); pop('d2', t, s + .05, .3, 30); const k = eo(p(t, w('apart') - .2, .6)); $('d2').style.transform += ` translate(${k * 180}px,${-k * 10}px) rotate(${k * 18}deg)`; sfx('d2', { t: w('apart'), fx: 'thump', g: .5 });
    pop('d3', t, w('sounding') - .3, .4, -80); pop('d4', t, w('rod') - .2, .3, 20); glt('d5', t, w('someone') - .3); });
// 5 payoff
scene(TX('e0', 70, 260, 130, 'Ten people') + TX('e1', 70, 410, 130, 'left a ship') + TX('e2', 70, 560, 150, OR('that never<br>sank.')) + ST('e3', 120, 1020, 'Nobody knows why', 84),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('left') - .2); glt('e2', t, w('never') - .3); sfx('e2', { t: w('sank'), fx: 'thump' }); stp('e3', t, w('nobody'), -5); });
