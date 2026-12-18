// 0 hook
scene(VW_('h9', 1040) + ICO('h2', 80, 560, I.deer(900, { men: 9 })) + TX('h0', 70, 215, 84, 'POV · 1921', 'color:#9dbccd') + TX('h1', 70, 315, 120, 'A ghost ship<br>' + OR('speaks to you')),
  (t, w, s) => { wv('h9', t, 6); hook(['h0', 'h1', 'h2'], t, 'h1'); $('h2').style.transform = `translateY(${Math.sin(t * 1.6) * 10}px)`; });
// 1 you keep a lightship
scene(VW_('a9', 1000) + CLK('a0', 70, 215) + ICO('a1', 70, 700, I.lship(480, 'a1l')) + LBL('a2', 70, 390, 'YOU: LIGHTSHIP KEEPER', 46) + ICO('a3', 560, 560, I.deer(560, { men: 8 })) + LBL('a4', 70, 480, 'OFF CAPE LOOKOUT, NORTH CAROLINA', 34),
  (t, w, s) => { wv('a9', t, 6); pop('a0', t, s + .02); ty('a0t', t, s + .05, s + .9, 'JAN 29 1921'); pop('a1', t, w('lightship') - .6, .35, 40); $('a1lg').setAttribute('opacity', .2 + .2 * (1 + Math.sin(t * 3))); pop('a2', t, w('keep') - .2, .3, 10); pop('a4', t, w('carolina') - .5, .3, 10); const k = eo(p(t, w('schooner') - .5, 1.8)); $('a3').style.opacity = p(t, w('schooner') - .5, .3); $('a3').style.transform = `translate(${(1 - k) * 420}px,${Math.sin(t * 1.6) * 8}px)`; });
// 2 the megaphone
scene(ICO('b0', 70, 230, I.mega(620)) + QUOTEP('b1', 70, 680, 940, 330, 'PARAPHRASED', 62) + ICO('b2', 740, 230, I.anchor(240, true)),
  (t, w, s) => { pop('b0', t, s + .02, .3, 40); shake('b0', t, w('shouts'), .6, 10); pop('b1', t, w('lost') - .4, .3, 30); ty('b1t', t, w('lost') - .2, w('owners') + .2, 'We\'ve lost both anchors. Tell the owners.'); pop('b2', t, w('anchors') - .2, .3, 40); });
// 3 something is wrong
scene(ROW('c0', 'Not an officer', 70, 230, true, 78) + ICO('c1', 340, 360, I.person(400, '?')) + VSVG('<rect x="0" y="940" width="1080" height="980" fill="#123044"/><path d="M0 940 H1080" stroke="#e6f1f6" stroke-width="8"/>') + [0, 1, 2, 3, 4, 5].map(i => ICO('c2' + i, 20 + i * 175, 740 + (i % 2) * 60, I.person(190))).join('') + CHIPR('c3', 70, 1090, 'The officers\' deck', '#ffd36b', 72),
  (t, w, s) => { tk('c0', t, w('officer'), true); pop('c1', t, s + .05, .35, 40); if (t > w('crew') - .3) $('c1').style.opacity = 1 - .8 * p(t, w('crew') - .3, .3); for (let i = 0; i < 6; i++) { pop('c2' + i, t, w('crew') - .3 + i * .08, .3, 40); $('c2' + i).style.transform += ` translateX(${Math.sin(t * 1.4 + i * 2) * 22}px)`; } pop('c3', t, w('only') - .3, .3, 20); });
// 4 no captain, broken radio
scene(TX('d0', 70, 220, 120, 'The captain?') + ICO('d1', 380, 370, I.qmark(300)) + ICO('d2', 190, 720, I.wless(700)) + ST('d3', 320, 900, 'Broken', 150),
  (t, w, s) => { glt('d0', t, w('captain') - .4); pop('d1', t, w('captain') - .1, .35, 40); pop('d2', t, w('reach') - .3, .35, 50); stp('d3', t, w('broken'), -7); });
// 5 found on the sand
scene(VW_('e9', 960) + ICO('e1', 80, 420, I.deer(900, { torn: 1 })) + VSVG(`<path d="M0 1130 Q300 1060 640 1090 T1080 1080 V1920 H0Z" fill="${SANDC}" opacity=".45"/>`) + TX('e0', 70, 215, 120, '2 days ' + OR('later')) + ST('e2', 180, 1000, '11 men: gone', 120),
  (t, w, s) => { wv('e9', t, 6); $('e1').style.opacity = p(t, s + .1, .3); $('e1').style.transform = `rotate(${-5 + Math.sin(t) * .8}deg)`; glt('e0', t, s + .02); stp('e2', t, w('gone'), -5); });
// 6 loop line
scene(VW_('f9', 1040) + ICO('f1', 80, 560, I.deer(900)) + TX('f0', 70, 260, 120, 'The last voice'),
  (t, w, s) => { wv('f9', t, 6); $('f1').style.opacity = 1 - .75 * p(t, s + .3, 1.6); $('f1').style.transform = `translateY(${Math.sin(t * 1.6) * 10}px)`; glt('f0', t, w('last') - .3); });
