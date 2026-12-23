// 0 hook (frame 0)
scene(TX('h0', 70, 215, 64, 'Somerton Man · 1948', 'color:#9dbccd') + TX('h1', 70, 300, 120, 'He has a ' + OR('name.')) + ICO('h3', 300, 520, I.bust(480, 'h3b')) + ST('h2', 120, 1080, 'CASE STILL OPEN', 92),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h1'); $('h3bh').setAttribute('opacity', 1); stp('h2', t, w('case') - .1, -5); });
// 1 1948, the beach
scene(BEACHV() + ICO('a1', 120, 640, I.sman(860, 'a1')) + YR('a0', 70, 215, '1948', '#ff6b3d', 140) + TX('a2', 70, 370, 90, 'An unknown man'),
  (t, w, s) => { bbwave(t); pop('a0', t, s + .02, .3, 20); glt('a2', t, w('unknown') - .2); pop('a1', t, w('found') - .3, .35, 30); });
// 2 2022: Carl Webb
scene(YR('b0', 70, 215, '2022', '#ff6b3d', 140) + ICO('b1', 420, 220, I.hair(380)) + ICO('b2', 870, 200, I.dna(130)) + DOC('b3', 70, 460, 940, 560, 'FILE · RECONSTRUCTION', '', [['NAME', 'b3f0', 2], ['JOB', 'b3f1', 3], ['FROM', 'b3f2', 2]]) + CAP('b4', 70, 1060, 'NAMED BY RESEARCHERS FROM HAIR DNA'),
  (t, w, s) => { pop('b0', t, s + .02, .3, 20); pop('b1', t, w('hair') - .3, .35, 20); pop('b2', t, w('dna') - .3, .35, 20); pop('b3', t, w('carl') - .4, .35, 30); ty('b3f0', t, w('carl') - .1, w('webb') + .2, 'CARL WEBB'); ty('b3f1', t, w('engineer') - .2, w('engineer') + .4, 'ENGINEER'); ty('b3f2', t, w('melbourne') - .2, w('melbourne') + .4, 'MELBOURNE'); pop('b4', t, w('dna') - .1, .3, 10); });
// 3 no poison found
scene(YR('c0', 70, 215, '1949', '#7fd6ff', 120) + ICO('c1', 700, 210, I.pbottle(260)) + TX('c2', 70, 380, 84, 'What killed him?') + ROW('c3', 'Poison suspected', 70, 600, false, 66) + ROW('c4', 'Poison found', 70, 740, true, 66) + ST('c5', 120, 960, 'NEVER FOUND', 110),
  (t, w, s) => { pop('c0', t, s + .02, .3, 20); pop('c1', t, s + .2, .35, 30); glt('c2', t, w('killed') - .3); tk('c3', t, w('suspected')); tk('c4', t, w('no') + .1, true); stp('c5', t, w('found') - .1, -6); });
// 4 not officially confirmed
scene(P('d0', 70, 230, 940, 380, `<div class="lbl26" style="position:absolute;left:36px;top:24px">SOUTH AUSTRALIA POLICE</div><div class="abs anton" style="left:36px;top:80px;font-size:76px;line-height:1.05">His name:<br>confirmed?</div>`) + ST('d1', 200, 480, 'NOT OFFICIAL', 90) + ROW('d2', 'Why Adelaide?', 70, 740, true, 76) + ROW('d3', 'How did he die?', 70, 890, true, 76),
  (t, w, s) => { pop('d0', t, s + .02, .35, 30); stp('d1', t, w('officially') - .1, -6); tk('d2', t, w('adelaide'), true); tk('d3', t, w('nobody') - .3, true); });
// 5 loop line
scene(BEACHV() + ICO('e3', 120, 640, I.sman(860, 'e3')) + TX('e0', 70, 215, 100, 'So what really') + TX('e1', 70, 330, 110, OR('happened') + '?') + ICO('e2', 820, 260, I.qmark(180)),
  (t, w, s) => { bbwave(t); glt('e0', t, s + .02); glt('e1', t, w('happened') - .3); pop('e2', t, w('beach') - .3, .35, 30); pop('e3', t, s + .05, .3, 20); });
