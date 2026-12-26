// 0 hook (frame 0): the certificate, occupation hidden
scene(ICO('h0', 190, 480, I.cert(700, 'h0c')) + TX('h1', 70, 215, 84, 'Death certificate of') + TX('h2', 70, 310, 84, OR('"the man who sold') ) + TX('h3', 70, 400, 84, OR('the Eiffel Tower"')) + `<div class="abs" id="h4" style="left:236px;top:932px;width:608px;height:128px;background:#1d2f3e;border-radius:10px"></div>`,
  (t, w, s) => { hook(['h0', 'h1', 'h3', 'h4'], t, 'h2'); $('h2').style.opacity = 1; });
// 1 47 aliases, money box, bed sheets
scene(PL('a0', 70, 215, 940, 230, 'ALIASES (ONE COUNT)', '0', '#ff6b3d', 140) + TILE('a1', 70, 490, 450, 420, I.mbox(300, 'a1'), 'Money box', 'PRINTED NOTHING') + TILE('a2', 560, 490, 450, 420, I.jailwin(220, 'a2'), 'Bed sheet rope', 'NEW YORK JAIL') + TX('a3', 70, 980, 100, OR('Victor Lustig')),
  (t, w, s) => { pop('a3', t, s + .02); pop('a0', t, w('forty') - .4, .35, 30); cnt('a0n', t, w('forty'), .8, 0, 47, fn); pop('a1', t, w('money') - .4, .35, 30); pop('a2', t, w('rope') - .4, .35, 30); });
// 2 1935: fake $100s, Alcatraz
scene(CH('b0', 74, 215, '// 1935') + [0, 1, 2].map(i => ICO('b1' + i, 90 + i * 40, 290 + i * 130, I.bill(560, '100', 'b1' + i, i === 2))).join('') + ICO('b2', 40, 780, I.island(1000)) + LBL('b3', 70, 1180, 'ALCATRAZ · PRISONER 300', 34),
  (t, w, s) => { pop('b0', t, s + .02); [0, 1, 2].forEach(i => pop('b1' + i, t, w('fake') - .4 + i * .15, .3, 30)); pop('b2', t, w('alcatraz') - .5, .35, 30); pop('b3', t, w('alcatraz') - .2, .3, 20); });
// 3 died 1947, kept quiet
scene(ICO('c0', 70, 230, I.cal(380, 'MAR', '11')) + TX('c1', 500, 300, 150, OR('1947')) + LBL('c2', 500, 500, 'SPRINGFIELD, MISSOURI', 34) + TX('c3', 70, 720, 90, 'A federal prisoner') + PL('c4', 70, 860, 940, 240, 'YEARS HIS FAMILY KEPT QUIET', '0', '#ff6b3d', 140),
  (t, w, s) => { pop('c0', t, s + .05, .35, 30); glt('c1', t, w('nineteen') - .2); pop('c2', t, w('springfield') - .2, .3, 20); glt('c3', t, w('federal') - .3); pop('c4', t, w('quiet') - .5, .35, 30); cnt('c4n', t, w('two') - .2, .4, 0, 2, fn); });
// 4 under occupation, one line
scene(ICO('d0', 190, 330, I.cert(700, 'd0c')) + `<div class="abs" id="d1" style="left:236px;top:782px;width:608px;height:128px;background:#1d2f3e;border-radius:10px"></div>` + TX('d2', 70, 215, 70, 'Under ' + OR('occupation') + ':'),
  (t, w, s) => { pop('d0', t, s + .05, .35, 30); ONN(['d1']); glt('d2', t, w('occupation') - .3); SET('d0chl', 'opacity', t > w('line') - .3 ? .85 : 0); });
// 5 loop: apprentice salesman
scene(ICO('e0', 190, 280, I.cert(700, 'e0c')) + TX('e1', 70, 1100, 100, OR('Apprentice salesman.')),
  (t, w, s) => { ONN(['e0']); SET('e0chl', 'opacity', .85); $('e0').style.transform = `scale(${1 + .06 * cl((t - s) / 2)})`; $('e0').style.transformOrigin = '50% 60%'; glt('e1', t, s + .1); sfx('e1', { t: s + .1, fx: 'thump' }); });
