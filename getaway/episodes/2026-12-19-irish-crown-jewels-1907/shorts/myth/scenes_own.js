// 0 hook
scene(TX('h0', 70, 215, 84, 'Irish Crown Jewels', 'color:#9dbccd') + TX('h1', 70, 315, 150, 'Nobody<br>' + OR('broke in')) + ICO('h2', 260, 660, I.safe(520, { id: 'h' })),
  (t, w, s) => { hook(['h0', 'h1', 'h2'], t, 'h1'); DOORK('h', .1 + .62 * eo(p(t, .3, 1.4))); sfx('hx', { t: .35, fx: 'thump' }); });
// 1 the legend
scene(CH('a0', 70, 215, '// The legend') + TX('a1', 70, 265, 130, 'Master ' + OR('burglar')) + ICO('a2', 250, 430, I.tower(560)) + ICO('a3', 70, 780, I.sentry(170)) + ICO('a4', 840, 780, I.sentry(170)) + ST('a5', 250, 960, 'Break-in!', 140),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('master') - .2); pop('a2', t, w('dublin') - .3, .35, 60); pop('a3', t, w('soldiers') - .2, .3, 50); pop('a4', t, w('police') - .2, .3, 50); stp('a5', t, w('daring'), -7); });
// 2 the record
scene(CH('b0', 70, 215, '// The record') + ICO('b1', 90, 290, I.safe(480)) + ICO('b2', 330, 420, I.magnify(400)) + ROW('b3', 'Forced', 70, 890, true, 92) + ROW('b4', 'Copied key', 70, 1030, true, 92),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05, .3, 40); $('b2').style.opacity = p(t, w('lock') - .3, .3); $('b2').style.transform = `translate(${Math.sin(t * 2) * 40}px,${Math.cos(t * 2.4) * 24}px)`; tk('b3', t, w('forced'), true); tk('b4', t, w('copied'), true); });
// 3 the safe didn't fit
scene(VSVG(`<rect x="430" y="420" width="600" height="700" fill="#1b3447" stroke="#e6f1f6" stroke-width="6"/><text x="730" y="500" text-anchor="middle" font-family="Anton" font-size="60" fill="#9dbccd">STRONG ROOM</text><path d="M620 1120 V690 H850 V1120Z" fill="#030a11" stroke="#ff6b3d" stroke-width="10"/><line x1="0" y1="1120" x2="1080" y2="1120" stroke="#5d7486" stroke-width="8"/>`) + ICO('c1', 40, 713, I.safe(370)) + TX('c0', 70, 225, 130, 'It didn\'t ' + OR('fit')) + ST('c2', 90, 860, 'Door too small', 112),
  (t, w, s) => { $('c1').style.opacity = 1; const a = w('strong') - .3, k = eo(p(t, a, .9)), q = Math.sin(p(t, a + .75, .4) * Math.PI); $('c1').style.transform = `translateX(${k * 205 - q * 50}px) rotate(${-3 * q}deg)`; sfx('cx', { t: a + .75, fx: 'thump' }); glt('c0', t, w("didn't") - .2); stp('c2', t, w('fit'), -7); });
// 4 the ribbon
scene(TX('d0', 70, 215, 130, 'The thief had') + TX('d1', 70, 355, 160, OR('time')) + ICO('d2', 160, 560, I.ribbon(760)),
  (t, w, s) => { glt('d0', t, s + .05); glt('d1', t, w('time') - .1); pop('d2', t, w('detach') - .2, .35, 60); $('d2').style.transform += ` rotate(${Math.sin(t * 2.4) * 5}deg)`; });
// 6 loop line
scene(ICO('f1', 190, 560, I.jbox(700, false, 'f')) + TX('f0', 70, 225, 120, 'No jewels.') + TX('f2', 70, 360, 120, OR('No thief.')),
  (t, w, s) => { pop('f1', t, s + .05, .35, 50); glt('f0', t, w('jewels') - .2); glt('f2', t, w('thief') - .2); $('fgh').style.filter = `drop-shadow(0 0 ${12 + 8 * Math.sin(t * 4)}px #9ac0ff)`; });
