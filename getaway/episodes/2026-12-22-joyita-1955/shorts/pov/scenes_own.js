// 0 hook (frame 0): you are on the empty, tilted deck
scene(SVGV(`<g transform="rotate(-9 540 900)">${DECK(1400, 2200).replace(/<rect x="0"/g, '<rect x="-200"')}</g>`) + CH('h0', 70, 215, 'POV · NOV 10, 1955') + TX('h1', 70, 290, 120, 'You step aboard') + TX('h3', 70, 420, 120, OR('the Joyita')) + ICO('h2', 300, 620, I.dbag(480)) + CHIPR('h4', 70, 1080, 'Nobody here', '#ff3b47', 64),
  (t, w, s) => { hook(['h0', 'h1', 'h3', 'h2', 'h4'], t, 'h1'); sway('h2', t, 1.5, 1.2); sfx('hx', { t: .2, fx: 'thump' }); });
// 1 tilted deck, water, no answer
scene(SVGV(`<g id="a0g"><rect x="-300" y="760" width="1700" height="700" fill="#1b1612"/>${[...Array(8)].map((_, i) => `<line x1="${-300 + i * 220}" y1="760" x2="${-300 + i * 220}" y2="1460" stroke="#0f0c09" stroke-width="5"/>`).join('')}</g><rect id="a0w" x="0" y="1100" width="1080" height="140" fill="#1f6fa0" opacity=".7"/>`) +
  TX('a1', 70, 230, 110, 'The deck: ' + OR('tilted')) + P('a2', 70, 420, 620, 200, `<div class="abs anton" style="left:40px;top:40px;font-size:110px">"Hello?"</div>`) + ROW('a3', 'Answer', 70, 680, true, 76) + LBL('a4', 70, 1030, 'WATER SLOSHING BELOW', 34, 'color:#7fd6ff'),
  (t, w, s) => { $('a0g').setAttribute('transform', `rotate(${-14 + Math.sin(t) * 1.5} 540 1000)`); $('a0w').setAttribute('y', 1110 + Math.sin(t * 2.2) * 14); glt('a1', t, w('tilted') - .3); pop('a4', t, w('water') - .2, .3, 10); pop('a2', t, w('call') - .3, .35, 30); tk('a3', t, w('nobody')); });
// 2 the awning
scene(ICO('b0', 70, 570, I.joy(940, { wreck: 1, awning: 1, id: 'b0' })) + SEAV('bw', 980) + TX('b1', 70, 230, 110, 'Someone made') + TX('b2', 70, 350, 110, OR('shade')) + LBL('b3', 200, 500, 'CANVAS AWNING', 40, 'color:#ff6b3d'),
  (t, w, s) => { wv('bw', t, 4); pop('b0', t, s + .02, .3, 20); ROTI('b0', 8 + Math.sin(t) * 1.2); $('b0aw').style.opacity = p(t, w('rigged') - .2, .4); glt('b1', t, w('someone') - .2); glt('b2', t, w('shade') - .3); pop('b3', t, w('canvas') - .2, .3, 10); });
// 3 clocks and lights
scene(CH('c0', 70, 215, '// The cabin') + [0, 1, 2].map(i => ICO('c1' + i, 70 + i * 320, 290, I.clk(290))).join('') + TX('c2', 70, 620, 190, '10:25') + ICO('c3', 70, 880, I.switchon(170)) + ROW('c4', 'Lights: on', 290, 950, false, 76),
  (t, w, s) => { pop('c0', t, s + .02); for (let i = 0; i < 3; i++) { pop('c1' + i, t, w('every') - .3 + i * .15, .3, 30); sfx('c1' + i, { t: w('every') + i * .15, fx: 'tick' }); } glt('c2', t, w('stopped') - .2); pop('c3', t, w('lights') - .3, .3, 30); tk('c4', t, w('switched')); });
// 4 radio and rafts
scene(ICO('d0', 190, 230, I.dial(700, 'd0d')) + LBL('d1', 70, 680, 'DISTRESS CHANNEL', 40, 'color:#ff6b3d') + [0, 1, 2].map(i => ICO('d2' + i, 70 + i * 320, 820, `<div style="opacity:.35">${I.raft(290)}</div>`) + ST('d3' + i, 100 + i * 320, 850, 'GONE', 60)).join(''),
  (t, w, s) => { pop('d0', t, s + .02, .35, 30); $('d0dled').setAttribute('opacity', Math.sin(t * 8) > 0 ? 1 : .25); pop('d1', t, w('distress') - .2, .3, 10); for (let i = 0; i < 3; i++) { pop('d2' + i, t, w('life') - .3 + i * .1, .3, 30); stp('d3' + i, t, w('gone') + i * .15, -10); } });
// 5 loop line
scene([...Array(25)].map((_, i) => MAN('e0' + i, 70 + (i % 9) * 105, 520 + Math.floor(i / 9) * 170, 60, i < 16 ? '#7fd6ff' : '#ff6b3d')).join('') + TX('e1', 70, 230, 120, '25 sailed.') + TX('e2', 70, 1040, 84, 'You are the ' + OR('first aboard')),
  (t, w, s) => { glt('e1', t, s + .02); for (let i = 0; i < 25; i++) { pop('e0' + i, t, s + .1 + i * .03, .25, 20); if (t > w('weeks')) $('e0' + i).style.opacity = 1 - .8 * p(t, w('weeks') + i * .03, .3); } glt('e2', t, w('first') - .3); });
