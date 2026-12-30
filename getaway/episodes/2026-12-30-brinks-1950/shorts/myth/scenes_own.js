// 0 hook (frame 0): "an inside job?"
scene(BKROOFV() + VGANG('hg', 5, 60, 1000, 200, 130) + TX('h1', 70, 230, 100, "Brink's 1950:") + TX('h2', 70, 360, 120, 'an ' + OR('inside job?')),
  (t, w, s) => { hook(['h1', 'hg0', 'hg1', 'hg2', 'hg3', 'hg4'], t, 'h2'); });
// 1 the robbery
scene(CH('a0', 74, 215, '// 17 Jan 1950 · Boston') + VGANG('ag', 7, 40, 330, 140, 110) + BIGN('a1', 70, 760, 'WALKED OUT WITH', '#ff6b3d', 200, 760),
  (t, w, s) => { pop('a0', t, s + .02); for (let i = 0; i < 7; i++) pop('ag' + i, t, w('seven') - .3 + i * .08, .25, 20); pop('a1', t, w('walk') - .3); cnt('a1n', t, w('two') - .3, .9, 0, 2.7, v => '$' + v.toFixed(1) + 'M'); });
// 2 the myth
scene(CH('b0', 74, 215, '// The police, 1950') + QUOTEP('b1', 70, 300, 940, 420, 'POLICE SUPERINTENDENT', 92) + ST('b2', 260, 880, 'MYTH?', 130),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .1); ty('b1t', t, w('doubt') - .3, w('job') + .1, '"No doubt… an inside job."'); stp('b2', t, w('job') + .2, -6); });
// 3 the record: 0 of 11
scene(CH('c0', 74, 215, '// The record · 1956') + TX('c1', 70, 300, 104, 'Worked for Brink\'s:') + TX('c2', 70, 440, 400, OR('0'), 'line-height:1') + TX('c3', 380, 520, 150, 'of 11') + ST('c4', 280, 1000, 'NOT ONE', 120),
  (t, w, s) => { pop('c0', t, s + .02); glt('c1', t, w('worked') - .4); glt('c2', t, w('not') - .3); shake('c2', t, w('not'), .5, 12); pop('c3', t, w('eleven') - .3); stp('c4', t, w('worked') + .3, -6); });
// 4 copied keys
scene(CH('d0', 74, 215, '// How they got in') + ICO('d1', 70, 300, I.bdoor(300, 'd1d')) + ICO('d2', 430, 520, I.cyl(560, 'd2c')) + ROW('d3', 'Lock out at night', 70, 880, false, 64) + ROW('d4', 'Key made', 70, 990, false, 64) + ROW('d5', 'Lock back by morning', 70, 1100, false, 64),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, s + .1); const o = p(t, w('lock') - .2, .5), b = p(t, w('back') - .3, .5); $('d1dc').style.transform = `translate(${(o - b) * 60}px,0)`; pop('d2', t, w('lock') + .1); SET('d2ck', 'opacity', t > w('key') - .2 ? 1 : 0);
    tk('d3', t, w('night')); tk('d4', t, w('key') + .1); tk('d5', t, w('morning')); });
// 5 loop line
scene(BKROOFV() + VGANG('eg', 5, 60, 1000, 200, 130) + TX('e1', 70, 240, 110, 'No ' + OR('inside man.')) + TX('e2', 70, 390, 90, 'Copied keys.') + TX('e3', 70, 500, 90, OR('6 years') + ' of silence.'),
  (t, w, s) => { ONN(['eg0', 'eg1', 'eg2', 'eg3', 'eg4']); glt('e1', t, s + .05); glt('e2', t, w('copied') - .2); glt('e3', t, w('six') - .2); });
