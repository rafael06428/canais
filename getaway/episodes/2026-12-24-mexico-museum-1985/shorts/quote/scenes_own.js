// 0 hook (frame 0): the quote
scene(TX('h0', 70, 215, 60, 'Mexico City · 1985', 'color:#9dbccd') + TX('h1', 70, 310, 108, '"What they stole') + TX('h2', 70, 430, 108, 'from us is') + TX('h3', 70, 550, 108, OR('a piece of our')) + TX('h4', 70, 670, 108, OR('history."')) + ICO('h5', 300, 860, I.jmask(460)),
  (t, w, s) => { hook(['h0', 'h1', 'h2', 'h5'], t, 'h1'); $('h3').style.opacity = 1; $('h4').style.opacity = 1; $('h5').style.transform = `scale(${1 + .02 * Math.sin(t * 2)})`; });
// 1 who said it
scene(CH('a0', 74, 215, '// Who said it') + TX('a1', 70, 280, 110, 'Felipe ' + OR('Solís')) + P('a2', 70, 450, 940, 260, `<div class="lbl26" style="position:absolute;left:36px;top:24px">MEXICO'S NATIONAL INSTITUTE OF</div><div class="abs anton" style="left:36px;top:80px;font-size:64px;line-height:1.1">Anthropology<br>and History</div>`) + ICO('a3', 330, 800, I.cal(380, 'DEC', '24')) + LBL('a4', 70, 1200, 'QUOTE AS REPORTED BY LA NACIÓN (TRANSLATED)', 24),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('felipe') - .3); pop('a2', t, w('institute') - .5, .35, 30); pop('a3', t, w('christmas') - .3, .35, 30); pop('a4', t, w('described') - .2, .3, 0); });
// 2 what was taken: 124 pieces
scene(TILE('b0', 70, 220, 450, 440, I.jmask(220), 'Jade masks') + TILE('b1', 560, 220, 450, 440, I.gold(230), 'Mixtec gold') + TILE('b2', 70, 690, 940, 400, I.monkey(260), 'Obsidian monkey') + PL('b3', 70, 1110, 940, 140, 'PIECES TAKEN', '0', '#ff6b3d', 80),
  (t, w, s) => { pop('b0', t, w('jade') - .3, .35, 30); pop('b1', t, w('mixtec') - .3, .35, 30); pop('b2', t, w('monkey') - .5, .35, 30); pop('b3', t, w('one') - .3, .3, 20); cnt('b3n', t, w('one') - .2, .9, 0, 124, fn); });
// 3 the search
scene(TX('c0', 70, 215, 100, '3½ years of') + TX('c1', 70, 330, 110, OR('searching')) + ROW('c2', 'Airports', 70, 560, false, 80) + ROW('c3', 'Borders', 70, 720, false, 80) + ROW('c4', 'Interpol', 70, 880, false, 80) + ICO('c5', 620, 560, I.plane(380, -30)),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('searched') - .3); tk('c2', t, w('airports')); tk('c3', t, w('borders')); tk('c4', t, w('interpol')); pop('c5', t, w('airports') - .4, .35, 30); });
// 4 never left Mexico City: 111 found in a bag
scene(TX('d0', 70, 215, 96, 'They never left') + TX('d1', 70, 320, 110, OR('Mexico City')) + ICO('d2', 90, 500, I.sbag(900, true, 'd2s')) + PL('d3', 70, 1060, 940, 170, 'FOUND IN 1989', '0', '#5fd38a', 100),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('mexico') - .3); pop('d2', t, w('found') - .5, .35, 30); bundles('d2s', t, w('bag') - .3); pop('d3', t, w('one') - .3, .3, 20); cnt('d3n', t, w('one') - .2, .9, 0, 111, fn); });
// 5 loop: four never found
scene(PL('e0', 70, 220, 940, 330, 'NEVER FOUND', '0', '#ff3b47', 220) + `<div class="abs" id="e1" style="left:70px;top:620px;display:flex;gap:22px">${[0, 1, 2, 3].map(() => `<div style="width:220px;height:260px;border:6px dashed #ff3b47;border-radius:20px;display:flex;align-items:center;justify-content:center">${I.qmark(140)}</div>`).join('')}</div>` + TX('e2', 70, 960, 92, 'A piece of that history') + TX('e3', 70, 1070, 110, OR('is still missing.')),
  (t, w, s) => { pop('e0', t, s + .02); cnt('e0n', t, w('four') - .2, .4, 0, 4, fn); pop('e1', t, w('found') - .3, .35, 30); glt('e2', t, w('piece') - .3); glt('e3', t, w('still') - .3); sfx('e3', { t: w('missing'), fx: 'thump' }); });
