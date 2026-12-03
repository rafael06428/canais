// 0 hook (visible at frame 0)
scene(TX('h0', 70, 250, 230, '5 MH370') + TX('h1', 70, 500, 150, 'facts that<br>sound made up', 'color:#ff6b3d') + `<div class="abs" id="h2" style="left:300px;top:870px">${I.plane(380, 20)}</div>`,
  (t, w, s) => {
    ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0);
    $('h2').style.transform = `translate(${t * 40}px,${-t * 30}px)`;
  });
// 1 last words
scene(NUM('a0', '1') + P('a1', 70, 470, 940, 160, `<div class="abs anton" style="left:30px;top:30px;font-size:76px;white-space:nowrap;color:#9dbccd">"All right, good night"<div class="strike" id="a1s"></div></div>`) +
  P('a2', 70, 680, 940, 330, `<div class="abs anton" style="left:30px;top:30px;font-size:90px;line-height:1.05;color:#ff6b3d">"Good night,<br>Malaysian three<br>seven zero"</div>`) + ST('a3', 300, 1060, 'Wrong for 3 weeks', 60),
  (t, w, s) => {
    pop('a0', t, s + .02, .3, 40); pop('a1', t, w('wrong') - .3, .3); const ts = w('real') - .2; $('a1s').style.transform = `scaleX(${eo(p(t, ts, .3))})`; sfx('a1s', { t: ts, fx: 'thump', g: .5 });
    pop('a2', t, w('good') - .3, .35); stp('a3', t, w('weeks'), -5);
  });
// 2 almost seven hours
scene(NUM('b0', '2') + `<div class="abs" id="b1" style="left:330px;top:260px">${I.sat(600)}</div>` + P('b2', 70, 760, 940, 300, `<div class="lbl26" style="position:absolute;left:36px;top:26px;font-size:30px">STILL ANSWERING AFTER RADAR</div><div class="abs anton" id="b2n" style="left:36px;top:80px;font-size:170px;color:#ff6b3d;line-height:1">0</div>`),
  (t, w, s) => {
    pop('b0', t, s + .02, .3, 40); pop('b1', t, w('satellite') - .4, .4); $('b1').style.transform += ` translateY(${Math.sin(t * 1.6) * 10}px)`;
    pop('b2', t, w('almost') - .4); cnt('b2n', t, w('seven') - .2, .8, 0, 7, v => '~' + Math.round(v) + ' HOURS');
  });
// 3 wrong ocean
scene(NUM('c0', '3') + TX('c1', 70, 480, 120, 'South<br>China Sea') + `<div class="abs" id="c2" style="left:640px;top:640px">${I.plane(330, -100)}</div>` + ST('c3', 120, 1010, 'Wrong ocean', 110),
  (t, w, s) => {
    pop('c0', t, s + .02, .3, 40); glt('c1', t, w('south') - .2); pop('c2', t, w('turned') - .4, .3); $('c2').style.transform += ` translateX(${-eo(p(t, w('turned'), 1.2)) * 160}px)`;
    stp('c3', t, w('other') - .1, -6);
  });
// 4 the pings
scene(NUM('d0', '4') + SVG(`<rect x="0" y="560" width="1080" height="700" fill="rgba(10,40,70,.55)"/>` + [0, 1, 2].map(i => `<circle id="dw${i}" cx="540" cy="1050" r="0" fill="none" stroke="#5aff9f" stroke-width="6"/>`).join('')) +
  `<div class="abs" id="d1" style="left:360px;top:440px">${I.ship(380)}</div>` + TX('d2', 420, 240, 100, 'Black box<br>pings?') + ST('d3', 220, 940, 'Ruled out', 120),
  (t, w, s) => {
    pop('d0', t, s + .02, .3, 40); pop('d1', t, w('ship') - .3, .35); glt('d2', t, w('pings') - .2);
    for (let i = 0; i < 3; i++) { const el = $('dw' + i); const a = w('pings') + i * .4; if (t < a) { el.setAttribute('r', 0); } else { const k = ((t - a) % 1.2) / 1.2; el.setAttribute('r', 30 + 330 * k); el.style.opacity = 1 - k; } }
    stp('d3', t, w('ruled') - .1, -6);
  });
// 5 $70 million, only if found
scene(NUM('e0', '5') + P('e1', 70, 480, 940, 300, `<div class="lbl26" style="position:absolute;left:36px;top:26px;font-size:30px">THE FEE</div><div class="abs anton" id="e1n" style="left:36px;top:80px;font-size:150px;color:#ff6b3d;line-height:1">0</div>`) +
  `<div class="abs" id="e2" style="left:560px;top:1060px">${I.auv(420)}</div>` + ST('e3', 90, 900, 'Only if found', 84),
  (t, w, s) => {
    pop('e0', t, s + .02, .3, 40); pop('e1', t, w('paid') - .3); cnt('e1n', t, w('seventy') - .2, .9, 0, 70000000, fmt); pop('e2', t, w('company') - .2, .35); stp('e3', t, w('only') - .1, -6);
  });
// 6 payoff (loops to the hook)
scene(TX('f0', 70, 300, 150, 'And not<br>one of these') + TX('f1', 70, 680, 190, 'is made up', 'color:#ff6b3d'),
  (t, w, s) => {
    glt('f0', t, s + .02); glt('f1', t, w('made') - .2); rgb('f1', t > w('made') && t < w('made') + .3 ? 12 : 0); sfx('f1', { t: w('made'), fx: 'thump' });
  });
