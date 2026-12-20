// 0 hook
scene(TX('h0', 70, 215, 84, "Oak Island's secret code", 'color:#9dbccd') + TX('h1', 70, 315, 140, 'First printed in<br>' + OR('a sales ad')) + ICO('h2', 60, 660, I.slab(680, true, 'h')) + ICO('h3', 600, 720, I.broch(370)),
  (t, w, s) => { hook(['h0', 'h1', 'h2', 'h3'], t, 'h1'); $('h2').style.transform = `rotate(${-3 + Math.sin(t * 2) * 1.5}deg)`; $('h3').style.transform = `translateX(${(1 - eo(p(t, w('sales') - .5, .4))) * 480}px) rotate(5deg)`; $('hmk').style.filter = `drop-shadow(0 0 ${12 + 8 * Math.sin(t * 5)}px #ff6b3d)`; sfx('hx', { t: .25, fx: 'thump' }); });
// 1 the legend
scene(CH('a0', 70, 215, '// The legend') + TX('a1', 70, 265, 130, 'Pirate ' + OR('fortune')) + ICO('a2', 60, 440, PIT(460, 'a', { q: false, stone: true })) + ICO('a3', 590, 470, I.chest(420)) + ICO('a4', 560, 860, I.slab(460, true, 'a4')) + LBL('a5', 600, 1140, '90 FEET DOWN', 46),
  (t, w, s) => { pop('a0', t, s + .02); op('a2', 1); glt('a1', t, w('pirates') - .2); pop('a3', t, w('fortune') - .3, .35, 60); pop('a4', t, w('stone') - .2, .35, 60); op('asn', p(t, w('stone') - .2, .2)); pop('a5', t, w('ninety') - .1, .3, 10); $('a4mk').style.filter = `drop-shadow(0 0 ${p(t, w('message') - .1, .3) * 14}px #ff6b3d)`; });
// 2 the record
scene(CH('b0', 70, 215, '// The record') + CLK('b1', 70, 270) + ICO('b2', 70, 470, I.slab(760, true, 'b')) + ROW('b3', 'Translation', 70, 930, true, 100) + ROW('b4', 'Drawing', 70, 1070, true, 100),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05); ty('b1t', t, w('in 1862') - .1, w('in 1862') + .5, '1862'); pop('b2', t, s + .2, .35, 60); $('b2').style.transform += ` rotate(${Math.sin(t * 2) * 2}deg)`; tk('b3', t, w('no') + .1, true); tk('b4', t, w('translation') + .4, true); });
// 3 the shares
scene(CLK('c0', 70, 215) + ICO('c1', 70, 400, I.broch(560)) + [0, 1, 2].map(i => ICO('c2' + i, 560 + (i % 2) * 40, 420 + i * 240, I.share(400))).join(''),
  (t, w, s) => { pop('c0', t, s + .02); ty('c0t', t, s + .1, w('in 1893') + .6, '1893'); pop('c1', t, s + .15, .35, 60); for (let i = 0; i < 3; i++) { pop('c2' + i, t, w('shares') - .1 + i * .3, .3, 60); $('c2' + i).style.transform += ` rotate(${(i - 1) * 4}deg)`; sfx('cs' + i, { t: w('shares') - .1 + i * .3, fx: 'tick' }); } });
// 4 suddenly readable
scene(TX('d0', 70, 225, 120, 'Suddenly…') + ICO('d1', 90, 390, I.slab(880, true, 'd')) + TX('d2', 70, 880, 180, OR('£2,000,000')) + CHIPR('d3', 70, 1082, 'Just 10 feet below', '#7fd6ff', 76),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, s + .05, .35, 40); $('dmk').style.filter = `drop-shadow(0 0 ${p(t, w('read') - .2, .4) * (18 + 8 * Math.sin(t * 8))}px #ff6b3d)`; glt('d2', t, w('two') - .1); pop('d3', t, w('ten') - .2, .3, 30); });
// 5 loop line
scene(TX('e0', 70, 225, 170, OR('231 years')) + TX('e1', 70, 420, 110, 'Found: nothing') + ICO('e2', 330, 600, PIT(400, 'e', { q: true, scale: false, tree: false })),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('nobody') - .1); op('e2', 1); water('e', t, s + .3, 2.5, 40); });
