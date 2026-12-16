// 0 hook: the door
scene(TX('h0', 70, 230, 80, 'POV: you open', 'color:#9dbccd') + TX('h1', 70, 340, 120, 'the lighthouse<br>door. ' + OR('Nobody<br>is home.')) + ICO('h2', 620, 760, I.door(360)),
  (t, w, s) => { ['h0', 'h1', 'h2'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); rgb('h1', t < .3 ? 10 : 0); shake('h2', t, w('nobody') + .05, .4, 8); sfx('h2', { t: w('nobody'), fx: 'thump' }); });
// 1 you are the relief keeper
scene(CLK('a0', 70, 230) + ICO('a1', 600, 420, I.lh(520, 'a1')) + TX('a2', 70, 470, 90, "You're the") + TX('a3', 70, 580, 90, OR('relief keeper')) + LBL('a4', 70, 760, 'EILEAN MOR · FLANNAN ISLES', 36) + ICO('a5', 70, 980, I.steam(460)),
  (t, w, s) => { pop('a0', t, s + .02); ty('a0t', t, s + .05, s + 1, '26 DEC 1900'); pop('a1', t, s + .1, .35, 40); beam('a1', t, false); glt('a2', t, w('relief') - .5); glt('a3', t, w('keeper') - .3); pop('a4', t, w('eilean') - .3, .3, 20); pop('a5', t, w('landing') - .3, .35, 30); });
// 2 no flag, no one, no answer
scene(ICO('b0', 680, 260, I.flagpole(200)) + ICO('b1', 640, 700, I.rocket(200)) + ROW('b2', 'No flag', 70, 300, true, 80) + ROW('b3', 'No one at the landing', 70, 450, true, 60) + ROW('b4', 'Rocket: no answer', 70, 600, true, 64),
  (t, w, s) => { pop('b0', t, s + .02, .35, 40); tk('b2', t, w('flag'), true); tk('b3', t, w('landing'), true); pop('b1', t, w('rocket') - .2, .35, 80); tk('b4', t, w('answer'), true); });
// 3 you climb alone
scene(ISLEV('c', 300) + MAN('c_m', 980, 740, 40, '#ffd36b') + ROW('c1', 'Gate: shut', 70, 960, false, 64) + ROW('c2', 'Door: shut', 560, 960, false, 64) + ICO('c3', 760, 230, I.clockf(220)) + LBL('c4', 740, 470, 'STOPPED', 36, 'color:#ff3b47'),
  (t, w, s) => { isleQuiet('c'); beam('c', t, false); ['cbx', 'cbk', 'clb', 'crl', 'ctf'].forEach(i => $(i).style.opacity = 0); $('ctr').style.strokeDashoffset = 0; const k = eo(p(t, s + .1, w('gate') - s)); const m = $('c_m'); m.style.left = (980 - k * 470) + 'px'; m.style.top = (740 - k * 290) + 'px'; m.style.opacity = 1;
    tk('c1', t, w('gate')); tk('c2', t, w('door')); pop('c3', t, w('clock') - .3, .35, 30); pop('c4', t, w('stopped') - .1, .3, 10); });
// 4 lamps ready, coats
scene(ICO('d0', 640, 220, I.lens(300)) + ROW('d1', 'Lamps ready', 70, 300, false, 76) + ICO('d2', 70, 560, I.boots(260)) + ICO('d3', 350, 560, I.boots(260)) + LBL('d4', 70, 800, '2 COATS GONE', 40, 'color:#ff3b47') + ICO('d5', 680, 600, I.coat(300)) + LBL('d6', 420, 1070, 'ONE STILL ON ITS PEG', 36, 'color:#ffd36b'),
  (t, w, s) => { pop('d0', t, s + .02, .35, 30); tk('d1', t, w('lamp')); pop('d2', t, w('two') - .3, .3, 30); pop('d3', t, w('coats') - .3, .3, 30); pop('d4', t, w('gone') - .2, .3, 20); pop('d5', t, w('one') - .3, .35, 40); pop('d6', t, w('peg') - .3, .3, 20); });
// 5 payoff
scene(TX('e0', 70, 260, 120, '3 keepers,') + TX('e1', 70, 400, 140, OR('gone.')) + TX('e2', 70, 640, 76, 'Nobody ever found out') + TX('e3', 70, 740, 110, OR('exactly why.')) + ICO('e4', 660, 860, I.lh(360, 'e4')),
  (t, w, s) => { glt('e0', t, s + .02); glt('e1', t, w('gone') - .3); sfx('e1', { t: w('gone'), fx: 'thump' }); glt('e2', t, w('found') - .5); glt('e3', t, w('exactly') - .3); pop('e4', t, s + .2, .35, -60); beam('e4', t, false); });
