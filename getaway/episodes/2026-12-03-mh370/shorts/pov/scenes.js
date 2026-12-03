// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 200, 'POV:', 'color:#ff6b3d') + TX('h1', 70, 460, 110, 'A beach on<br>Reunion Island') + MO('h2', 70, 730, 40, 'JULY 2015', 'color:#9dbccd') +
  SVG(`<path d="M0 1000 Q270 960 540 1000 T1080 1000 V1240 H0Z" fill="#c9b48a" opacity=".85"/><path id="hw" d="M0 960 Q135 930 270 960 T540 960 T810 960 T1080 960" stroke="#7fd6ff" stroke-width="10" fill="none"/>`),
  (t, w, s) => {
    ['h0', 'h1', 'h2'].forEach(i => $(i).style.opacity = 1); const k = .85 + .15 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; rgb('h0', t < .3 ? 10 : 0);
    $('hw').setAttribute('transform', `translate(${Math.sin(t * 2) * 30} ${Math.sin(t * 1.3) * 8})`);
  });
// 1 the object
scene(`<div class="abs" id="a0" style="left:40px;top:330px">${I.flaperon(1000)}</div>` + MO('a1', 70, 860, 40, '~2 M · BARNACLES', 'color:#e6f1f6') + TX('a2', 70, 240, 90, 'Between the rocks', 'color:#9dbccd'),
  (t, w, s) => {
    pop('a2', t, s + .02, .3); pop('a0', t, w('piece') - .3, .45, 60); $('a0').style.transform += ` rotate(${Math.sin(t * .8) * 1.5}deg)`; pop('a1', t, w('two') - .2, .3, 10);
  });
// 2 part of a wing
scene(`<div class="abs" id="b0" style="left:190px;top:300px">${I.plane(700)}</div>` + `<div class="abs" id="b1" style="left:560px;top:620px;width:150px;height:46px;border:6px solid #ff6b3d;border-radius:8px;transform:rotate(20deg)"></div>` + TX('b2', 70, 1040, 110, 'Part of a wing?'),
  (t, w, s) => { pop('b0', t, s + .02, .4); pop('b1', t, w('flap') - .2, .3, 0); sfx('b1', { t: w('flap') - .2, fx: 'thump' }); glt('b2', t, w('wing') - .3); });
// 3 sixteen months earlier
scene(TX('c0', 70, 240, 110, '16 months<br>earlier', 'color:#9dbccd') + TX('c1', 70, 500, 150, 'MH370<br>vanished') + RING('c2', 620, 500, '#ff6b3d', 'ON BOARD'),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('vanished') - .3); pop('c2', t, w('two') - .3); ringSet('c2', t, w('two'), 1.2, 239, 239); });
// 4 nothing found
scene(TX('d0', 70, 260, 150, 'Pieces found') + `<div class="abs anton" id="d1" style="left:70px;top:460px;font-size:520px;line-height:1;color:#ff3b47">0</div>`,
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, w('piece') - .2, .3, 60); sfx('d1', { t: w('piece'), fx: 'thump' }); });
// 5 the serial numbers
scene(DOC('e0', 70, 260, 940, 620, 'PART CHECK', 'RECONSTRUCTION', [['BY     ', 'e0a', 1], ['CHECK  ', 'e0b', 1], ['RESULT ', 'e0c', 1]]) + ST('e1', 200, 960, 'Matching...', 90),
  (t, w, s) => {
    const k = p(t, s, .4); $('e0').style.opacity = k; $('e0').style.transform = `rotate(-1.5deg) translateY(${(1 - eo(k)) * 100}px)`;
    ty('e0a', t, w('french') - .1, w('investigators') + .3, 'FRENCH\n        INVESTIGATORS'); ty('e0b', t, w('serial') - .1, w('numbers') + .3, 'SERIAL NOS.'); ty('e0c', t, w('numbers') + .3, w('numbers') + 1, '...'); stp('e1', t, w('numbers') + .2, -5);
  });
// 6 payoff (loops to the hook)
scene(ST('f0', 120, 260, 'MH370', 190) + TX('f1', 70, 620, 110, 'First proof:', 'color:#9dbccd') + TX('f2', 70, 760, 160, 'Indian<br>Ocean', 'color:#ff6b3d'),
  (t, w, s) => { stp('f0', t, w('flaperon') - .1, -6); pop('f1', t, w('first') - .3, .3); glt('f2', t, w('indian') - .2); rgb('f2', t > w('ocean') && t < w('ocean') + .3 ? 12 : 0); });
