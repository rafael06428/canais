// 0 hook (frame 0): the ship that could not sink
scene(TX('h0', 70, 215, 76, 'Joyita ghost ship · 1955', 'color:#9dbccd') + TX('h1', 70, 310, 140, "Couldn't " + OR('sink')) + ICO('h2', 70, 600, I.joy(940, { wreck: 1 })) + SEAV('hw', 930),
  (t, w, s) => { hook(['h0', 'h1', 'h2'], t, 'h1'); wv('hw', t, 4); ROTI('h2', 14 + Math.sin(t * 1.3) * 1.5); sfx('hx', { t: .2, fx: 'thump' }); });
// 1 the legend
scene(CH('a0', 70, 215, '// The legend') + YR('a1', 70, 280, '1955', '#7fd6ff', 130) + [...Array(25)].map((_, i) => MAN('a2' + i, 70 + (i % 9) * 105, 470 + Math.floor(i / 9) * 170, 60, i < 16 ? '#7fd6ff' : '#ff6b3d')).join('') + TX('a3', 70, 990, 96, '25 people: ' + OR('gone')) + ROW('a4', 'Found half underwater', 70, 1120, true, 60),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, s + .05, .3, 20); for (let i = 0; i < 25; i++) { pop('a2' + i, t, w('lost') - .4 + i * .03, .25, 20); if (t > w('lost') + .5) $('a2' + i).style.opacity = 1 - .75 * p(t, w('lost') + .5 + i * .03, .3); } glt('a3', t, w('twenty') - .1); tk('a4', t, w('underwater')); });
// 2 the record: cork
scene(CH('b0', 70, 215, '// The record') + P('b1', 70, 290, 940, 620, `<div class="lbl26" style="position:absolute;left:36px;top:24px">CROSS-SECTION · HER HULL</div><div style="position:absolute;left:30px;top:60px">${CORKX(880)}</div>`) + PL('b2', 70, 950, 940, 250, 'CORK LINING · CUBIC FEET', '0', '#ff6b3d', 140),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, w('hull') - .4, .35, 40); pop('b2', t, w('six') - .4, .35, 30); cnt('b2n', t, w('six') - .2, 1.2, 0, 640, v => Math.round(v) + ''); });
// 3 flooded, rolled, held up
scene(ICO('c0', 70, 240, I.pipe(940, 'c0p')) + LBL('c1', 70, 540, 'CORRODED PIPE', 40, 'color:#ff3b47') + ICO('c2', 100, 620, I.joy(860, { wreck: 1 })) + SEAV('cw', 930) + PL('c3', 520, 1000, 490, 210, 'AFLOAT', '5 WEEKS', '#7fd6ff', 100),
  (t, w, s) => { wv('cw', t, 4); pop('c0', t, s + .02, .3, 30); pop('c1', t, w('corroded') - .1, .3, 10); for (let i = 0; i < 3; i++) { const k = ((t - w('flooded') + i * .33) % 1); const d = $('c0pd' + i); d.setAttribute('opacity', t > w('flooded') ? 1 - k : 0); d.setAttribute('transform', `translate(0 ${k * 40})`); }
    pop('c2', t, s + .1, .3, 20); ROTI('c2', 30 * eo(p(t, w('rolled') - .3, 1.2)) + Math.sin(t) * 1.2); pop('c3', t, w('five') - .4, .35, 30); });
// 4 rafts and people gone
scene(TILE('d0', 70, 260, 450, 420, I.raft(330), 'Life rafts') + ST('d1', 260, 290, 'GONE', 70) + TILE('d2', 560, 260, 450, 420, I.people(300), '25 people') + ST('d3', 750, 290, 'GONE', 70) + TX('d4', 70, 780, 130, 'All ' + OR('gone.')),
  (t, w, s) => { pop('d0', t, s + .02, .35, 30); stp('d1', t, w('gone') + .1, -12); pop('d2', t, w('so') - .2, .35, 30); stp('d3', t, w('twenty') + .4, -12); glt('d4', t, w('people') - .1); });
// 5 loop line
scene(TX('e0', 70, 230, 92, 'They left the one thing') + TX('e1', 70, 340, 92, OR('that could not sink.')) + ICO('e2', 90, 600, I.joy(900, { wreck: 1, lights: 1, id: 'e2' })) + SEAV('ew', 930) + [0, 1, 2].map(i => ICO('e3' + i, 560 + i * 150, 1060, I.raft(130, 0))).join(''),
  (t, w, s) => { wv('ew', t, 4); glt('e0', t, s + .02); glt('e1', t, w('could') - .2); pop('e2', t, s + .05, .3, 20); ROTI('e2', 14 + Math.sin(t * 1.2) * 1.5); for (let i = 0; i < 3; i++) { pop('e3' + i, t, s + .2 + i * .1, .3, 10); $('e3' + i).style.transform += ` translateX(${(t - s) * (30 + i * 10)}px)`; } });
