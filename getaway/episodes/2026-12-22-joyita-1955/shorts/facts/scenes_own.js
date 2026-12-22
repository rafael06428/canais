const NUM = (id, n) => `<div class="abs anton" id="${id}" style="left:70px;top:210px;font-size:220px;line-height:1;color:#ff6b3d">${n}</div>`;
// 0 hook
scene(TX('h0', 70, 215, 76, 'Joyita ghost ship', 'color:#9dbccd') + TX('h1', 70, 310, 160, '5 ' + OR('facts')) + TX('h3', 70, 490, 84, 'that sound made up') + ICO('h2', 70, 680, I.joy(940, { wreck: 1 })) + SEAV('hw', 960),
  (t, w, s) => { hook(['h0', 'h1', 'h3', 'h2'], t, 'h1'); wv('hw', t, 4); ROTI('h2', 12 + Math.sin(t * 1.3) * 1.5); sfx('hx', { t: .2, fx: 'thump' }); });
// 1 Hollywood yacht
scene(NUM('a0', '1') + TX('a1', 260, 250, 110, 'Holly' + OR('wood')) + TX('a2', 260, 370, 76, 'yacht, 1931') + ICO('a3', 70, 560, I.joy(940)) + CHIPR('a4', 70, 1040, 'Named after a film star', '#ff6b3d', 56),
  (t, w, s) => { pop('a0', t, s + .02, .3, 30); glt('a1', t, w('hollywood') - .3); pop('a2', t, w('yacht') - .2, .3, 10); pop('a3', t, w('started') - .2, .35, 40); pop('a4', t, w('named') - .2, .3, 20); });
// 2 clocks
scene(NUM('b0', '2') + [0, 1, 2].map(i => ICO('b1' + i, 70 + i * 320, 520, I.clk(290))).join('') + TX('b2', 260, 250, 170, '10:25') + ROW('b3', 'Every clock aboard', 70, 900, false, 66) + ROW('b4', 'Same time', 70, 1020, false, 66),
  (t, w, s) => { pop('b0', t, s + .02, .3, 30); for (let i = 0; i < 3; i++) { pop('b1' + i, t, w('clock') - .3 + i * .15, .3, 30); sfx('b1' + i, { t: w('clock') + i * .15, fx: 'tick' }); } tk('b3', t, w('aboard')); tk('b4', t, w('same')); glt('b2', t, w('stopped') - .2); });
// 3 radio
scene(NUM('c0', '3') + ICO('c1', 300, 230, I.dial(700, 'c1d')) + LBL('c2', 70, 680, 'DISTRESS CHANNEL', 40, 'color:#ff6b3d') + P('c3', 70, 780, 940, 420, `<div class="lbl26" style="position:absolute;left:40px;top:34px">NEEDED · HUNDREDS OF MILES</div><div id="c3a" style="position:absolute;left:40px;top:80px;width:860px;height:70px;background:#ff6b3d;border-radius:8px;transform-origin:0 50%"></div><div class="lbl26" style="position:absolute;left:40px;top:230px">REACHED · ABOUT 2 MILES</div><div id="c3b" style="position:absolute;left:40px;top:276px;width:10px;height:70px;background:#7fd6ff;border-radius:3px"></div>`),
  (t, w, s) => { pop('c0', t, s + .02, .3, 30); pop('c1', t, s + .1, .35, 40); $('c1dled').setAttribute('opacity', Math.sin(t * 8) > 0 ? 1 : .25); pop('c2', t, w('distress') - .2, .3, 10); pop('c3', t, w('hidden') - .4, .35, 30); $('c3a').style.transform = `scaleX(${eo(p(t, w('hidden'), .6))})`; $('c3b').style.opacity = p(t, w('two') - .1, .2); sfx('c3b', { t: w('two'), fx: 'thump', g: .5 }); });
// 4 doctor's bag
scene(NUM('d0', '4') + ICO('d1', 300, 230, I.dbag(640, false)) + ICO('d2', 70, 790, I.steth(240)) + [0, 1, 2, 3].map(i => ICO('d3' + i, 360 + i * 160, 850, I.bandage(140))).join('') + LBL('d4', 360, 1000, '4 USED BANDAGES', 40) + CAP('d5', 70, 1140, 'RECONSTRUCTION, DRAWN BY CODE'),
  (t, w, s) => { pop('d0', t, s + .02, .3, 30); pop('d1', t, w('doctor') - .3, .35, 40); pop('d2', t, w('stethoscope') - .3, .3, 30); for (let i = 0; i < 4; i++) pop('d3' + i, t, w('four') - .2 + i * .12, .3, 30); pop('d4', t, w('bandages') - .1, .3, 10); pop('d5', t, s + .3, .3, 0); });
// 5 found 600 miles off course
scene(PMV('cm', `<path d="${RTV_PLAN}" fill="none" stroke="#ff6b3d" stroke-width="5" stroke-dasharray="14 12"/>` + LINE('cmd', RTV_DRIFT, '#ff3b47', 7) + `<circle id="cmp" cx="${PV.found[0]}" cy="${PV.found[1]}" r="14" fill="none" stroke="#ff3b47" stroke-width="6"/>` + DOT('cmf', PV.found, '#ff3b47', 15) + DOT('cma', PV.apia, '#ff6b3d', 13)) +
  NUM('e0', '5') + TX('e1', 260, 250, 110, OR('600 miles')) + TX('e2', 260, 370, 76, 'off course') + LBL('e3', PV.found[0] - 150, PV.found[1] + 50, 'FOUND, FIJI', 32, 'color:#ff3b47') + ROW('e4', 'Still floating', 70, 1080, false, 60) + ROW('e5', 'Nobody aboard', 560, 1080, true, 60),
  (t, w, s) => { pop('e0', t, s + .02, .3, 30); glt('e1', t, w('six') - .2); pop('e2', t, w('course') - .2, .3, 10); drawP('cmd', t, w('found') - .2, 1.2); pop('cmf', t, w('course'), .3, 0); if (t > w('course')) pulse('cmp', t, w('course'), 14, 70); else $('cmp').setAttribute('r', 0); pop('e3', t, w('course') + .1, .3, 10); tk('e4', t, w('floating')); tk('e5', t, w('nobody')); });
// 6 loop line
scene(TX('f0', 70, 230, 110, 'Not one of these') + TX('f1', 70, 360, 110, 'is ' + OR('made up.')) + ['Hollywood yacht', 'Clocks at 10:25', 'The 2-mile radio', "The doctor's bag", '600 miles off course'].map((x, i) => ROW('f2' + i, x, 70, 560 + i * 120, false, 60)).join(''),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('made') - .2); for (let i = 0; i < 5; i++) tk('f2' + i, t, s + .3 + i * .22); });
