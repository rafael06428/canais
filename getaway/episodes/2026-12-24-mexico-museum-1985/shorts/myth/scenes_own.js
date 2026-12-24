// 0 hook (frame 0)
scene(TX('h0', 70, 215, 60, 'Mexico · Christmas Eve 1985', 'color:#9dbccd') + STK('h1', 70, 300, 92, 'Professionals?') + TX('h2', 70, 430, 120, '"Robbery of<br>' + OR('the century"')) + ICO('h3', 140, 760, I.sbag(800, true, 'h3s')),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h2'); $('h2').style.opacity = 1; bundles('h3s', t, -1); strike('h1k', t, w('not') - .1); });
// 1 the theft: 7 cases, 124 treasures
scene(CH('a0', 74, 215, '// National Museum of Anthropology') + ['mask', 'monkey', 'bat', 'gold', 'mask', 'gold'].map((k, i) => VT('a1' + i, 70 + (i % 3) * 320, 290 + Math.floor(i / 3) * 400, 300, k)).join('') + PL('a2', 70, 1080, 940, 150, 'TREASURES GONE', '0', '#ff6b3d', 90),
  (t, w, s) => { pop('a0', t, s + .02); for (let i = 0; i < 6; i++) { pop('a1' + i, t, s + .1 + i * .08, .3, 20); SET('a1' + i + 'in', 'opacity', t > w('empties') + i * .1 ? 0 : 1); } pop('a2', t, w('one') - .3, .3, 20); cnt('a2n', t, w('one') - .2, 1, 0, 124, fn); });
// 2 the myth
scene(CH('b0', 70, 215, '// The myth') + TX('b1', 70, 280, 110, 'A gang of') + TX('b2', 70, 400, 110, OR('professionals')) + `<div class="abs" id="b3" style="left:120px;top:600px;display:flex;gap:30px">${I.man(140, '#5d7486')}${I.man(140, '#5d7486')}${I.man(140, '#5d7486')}${I.man(140, '#5d7486')}</div>` + CHIPR('b4', 70, 950, 'For a secret collector abroad', '#7fd6ff', 54),
  (t, w, s) => { pop('b0', t, s + .02); glt('b1', t, w('gang') - .3); glt('b2', t, w('professionals') - .3); pop('b3', t, w('gang') - .2, .35, 30); pop('b4', t, w('secret') - .3, .3, 20); });
// 3 the record: two vet students, 50 visits, an air duct
scene(CH('c0', 70, 215, '// The record') + TX('c1', 70, 280, 110, 'Two vet ' + OR('students')) + ICO('c2', 120, 440, I.student(150)) + ICO('c3', 300, 440, I.student(150, '#ff6b3d')) + PL('c4', 520, 440, 490, 280, 'VISITS', '0', '#ff6b3d', 140) + ICO('c5', 40, 820, I.duct(1000, 'c5d')) + LBL('c6', 70, 1190, 'AS REPORTED BY INVESTIGATORS', 28),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, w('two') - .3); pop('c2', t, w('veterinary') - .3, .35, 30); pop('c3', t, w('students') - .3, .35, 30); pop('c4', t, w('fifty') - .4, .35, 30); cnt('c4n', t, w('fifty') - .3, .6, 0, 50, fn); pop('c6', t, w('investigators'), .3, 0);
    pop('c5', t, w('crawled') - .4, .35, 30); const k = eo(p(t, w('crawled'), 2)); SET('c5dcr', 'transform', `translate(${120 + k * 620} 200)`); });
// 4 no collector: too famous to sell
scene(TX('d0', 70, 215, 96, 'The secret') + TX('d1', 70, 320, 96, 'collector?') + ST('d2', 90, 470, "THERE WASN'T ONE", 84) + `<div class="abs" id="d3" style="left:70px;top:700px;display:flex;gap:20px">${[I.jmask(160), I.monkey(200), I.batmask(200)].map(x => `<div class="paper" style="position:relative;padding:14px">${x}</div>`).join('')}</div>` + TX('d4', 70, 1020, 110, OR('Too famous to sell')),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, s + .1); stp('d2', t, w('wasn') - .1, -5); pop('d3', t, w('pieces') - .3, .35, 30); glt('d4', t, w('famous') - .3); });
// 5 loop line: 111 in a sports bag, toilet paper
scene(CH('e0', 70, 215, '// June 1989') + ICO('e1', 90, 300, I.sbag(900, true, 'e1s')) + PL('e2', 70, 900, 940, 170, 'FOUND IN A SPORTS BAG', '0', '#ff6b3d', 100) + TX('e3', 70, 1110, 92, 'Wrapped in ' + OR('toilet paper')),
  (t, w, s) => { pop('e0', t, s + .02); pop('e1', t, s + .05, .35, 30); bundles('e1s', t, w('sports')); pop('e2', t, w('one') - .3, .3, 20); cnt('e2n', t, w('one') - .2, .9, 0, 111, fn); glt('e3', t, w('toilet') - .3); sfx('e3', { t: w('paper'), fx: 'thump' }); });
