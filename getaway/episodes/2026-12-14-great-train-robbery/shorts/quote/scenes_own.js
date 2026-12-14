// 0 hook (visible at frame 0)
scene(TX('h0', 70, 240, 140, '"Don\'t move') + TX('h1', 70, 400, 140, 'for ' + OR('half') + '<br>' + OR('an hour."')) + LBL('h2', 70, 760, 'A TRAIN ROBBER · 8 AUGUST 1963', 34, 'color:#9dbccd') + ICO('h3', 560, 840, I.clockf(360)),
  (t, w, s) => { ['h0', 'h1', 'h2', 'h3'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); rgb('h1', t < .3 ? 10 : 0); const k = .9 + .1 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k})`; $('h0').style.transformOrigin = '0 0'; $('h3').style.transform = `rotate(${Math.sin(t * 6) * 3}deg)`; });
// 1 August 1963, the robbery
scene(CLK('a0', 70, 230) + ICO('a1', 40, 460, I.loco(1000)) + ICO('a2', 140, 780, I.coach(520, 'HVP')) + BIGN('a3', 70, 980, 'STOLEN FROM A MAIL TRAIN', '#ff6b3d', 130, 940),
  (t, w, s) => { pop('a0', t, s + .02); ty('a0t', t, s + .05, s + .8, 'AUG 1963'); slideX('a1', t, w('gang') - .4, .6, -700); slideX('a2', t, w('royal') - .4, .5, -500); pop('a3', t, w('two') - .4, .3, 30); cnt('a3n', t, w('two') - .2, .9, 0, 2600000, v => '£' + num(v)); });
// 2 the line
scene([0, 1, 2, 3].map(i => MAN('b' + i, 90 + i * 150, 300, 80, '#7fd6ff')).join('') + ICO('b4', 760, 280, I.mask(150)) + QUOTEP('b5', 70, 620, 940, 380, 'ONE ROBBER TO THE POSTAL STAFF, AS REPORTED', 78),
  (t, w, s) => { for (let i = 0; i < 4; i++) pop('b' + i, t, s + .05 + i * .08, .25, 30); pop('b4', t, w('robber') - .3, .3, 30); pop('b5', t, w('tells') - .3, .3, 40); ty('b5t', t, w('don') - .1, w('hour') + .3, '"Don\'t move for half an hour."'); });
// 3 30 minutes -> 30 miles
scene(SVG(`<circle id="c0" cx="540" cy="820" r="340" fill="rgba(255,107,61,.07)" stroke="#ff6b3d" stroke-width="7" stroke-dasharray="18 14"/>` + DOT('c1', [540, 820], '#ffd36b', 20)) + LBL('c2', 440, 860, 'THE ROBBERY', 32) +
  PL('c3', 70, 230, 450, 220, 'DRIVING', '30 MIN', '#e6f1f6', 110) + PL('c4', 560, 230, 450, 220, 'RADIUS', '≈ 30 MI', '#ff6b3d', 110) + CAP('c5', 76, 1180, 'SCHEMATIC · NOT TO SCALE'),
  (t, w, s) => { pop('c1', t, s + .02, .2, 0); pop('c2', t, s + .05, .3, 20); pop('c3', t, w('half') - .3, .3, 30); pop('c4', t, w('thirty') - .3, .3, 30); const k = eo(p(t, w('hideout') - .3, 1)); $('c0').setAttribute('r', 20 + k * 320); $('c0').style.opacity = k > 0 ? 1 : 0; sfx('c0', { t: w('hideout') - .3, fx: 'whoosh' }); pop('c5', t, s + .3, .3, 10); });
// 4 farms checked, the farm, prints
scene(SVG(`<circle cx="540" cy="620" r="380" fill="rgba(255,107,61,.07)" stroke="#ff6b3d" stroke-width="7" stroke-dasharray="18 14"/>` + [[330, 470], [760, 430], [420, 840], [790, 760], [250, 660], [640, 560]].map(([x, y], i) => DOT('d' + i, [x, y], '#7fd6ff', 16)).join('')) +
  ICO('d6', 600, 300, I.farm(380)) + CLK('d7', 70, 1020) + ICO('d8', 820, 960, I.fp(160, '#ff6b3d')),
  (t, w, s) => { for (let i = 0; i < 6; i++) pop('d' + i, t, w('checking') - .2 + i * .15, .2, 0); sfx('d0', { t: w('checking'), fx: 'tick' }); pop('d6', t, w('farm') - .4, .35, 40); pop('d7', t, w('five') - .3, .3, 20); ty('d7t', t, w('five'), w('later') + .2, '13 AUG'); pop('d8', t, w('fingerprints') - .2, .3, 0); sfx('d8', { t: w('fingerprints'), fx: 'thump' }); });
// 5 payoff
scene(TX('e0', 70, 250, 120, 'Half an hour.') + TX('e1', 70, 420, 96, 'Meant to buy them time.') + TX('e2', 70, 600, 100, OR('It helped police')) + TX('e3', 70, 730, 100, OR('know where to look.')) + ICO('e4', 380, 900, I.clockf(300)),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('meant') - .3); dim(['e0', 'e1'], t, w('helped') - .2, .35); glt('e2', t, w('police') - .4); glt('e3', t, w('look') - .4); sfx('e3', { t: w('look'), fx: 'thump' }); pop('e4', t, w('look') - .2, .35, -60); });
