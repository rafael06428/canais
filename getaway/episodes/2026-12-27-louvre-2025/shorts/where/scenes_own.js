// 0 hook (frame 0): where are the jewels?
scene(TX('h1', 70, 230, 110, 'Where are the') + TX('h2', 70, 360, 110, OR('crown jewels?')) + ICO('h0', 160, 520, I.tiara(760, 'sapph', 'h0')) + ICO('h3', 330, 880, I.necklace(420, '#2fbf7a', 'h3')),
  (t, w, s) => { hook(['h0', 'h1', 'h3'], t, 'h2'); SPK('h0sp', t, .2); SPK('h3sp', t, .4); });
// 1 Oct 2025: 8 pieces, $102M, 8 minutes
scene(CH('a0', 74, 215, '// Louvre · October 2025') + PL('a1', 70, 300, 940, 240, 'PIECES', '8', '#d6b25a', 140) + PL('a2', 70, 580, 940, 240, 'WORTH (USD)', '$0M', '#ff6b3d', 140) + PL('a3', 70, 860, 940, 240, 'MINUTES', '8', '#7fd6ff', 140),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('eight') - .3, .35, 30); pop('a2', t, w('worth') - .3, .35, 30); cnt('a2n', t, w('hundred'), .9, 0, 102, v => '$' + Math.round(v) + 'M'); pop('a3', t, w('minutes') - .5, .35, 30); });
// 2 suspects arrested; presumed innocent
scene(ICO('b0', 140, 230, I.prison(800)) + TX('b1', 70, 800, 90, 'Waiting for ' + OR('trial')) + P('b2', 70, 950, 940, 230, `<div class="lbl26" style="position:absolute;left:36px;top:26px">UNTIL A COURT RULES</div><div class="abs anton" style="left:36px;top:80px;font-size:100px;color:#7fd6ff">PRESUMED INNOCENT</div>`),
  (t, w, s) => { pop('b0', t, w('arrested') - .4, .35, 30); glt('b1', t, w('waiting') - .3); pop('b2', t, w('presumed') - .4, .35, 30); });
// 3 last seen on video: a lock-up garage
scene(P('c0', 70, 230, 940, 700, `<div class="lbl26" style="position:absolute;left:36px;top:30px;color:#ff3b47">● LAST SEEN ON VIDEO (INVESTIGATORS)</div><div class="abs" style="left:220px;top:130px">${I.garage(500)}</div>`) + TX('c1', 70, 1010, 90, 'North of ' + OR('Paris')),
  (t, w, s) => { pop('c0', t, w('video') - .4, .35, 30); glt('c1', t, w('north') - .3); });
// 4 searches found nothing
scene(['Homes', 'Cellars', 'Attics'].map((x, i) => ROW('d' + i, x, 70, 280 + i * 150, true, 90)).join('') + ST('d3', 200, 830, 'NOTHING', 130),
  (t, w, s) => { ['homes', 'cellars', 'attics'].forEach((x, i) => tk('d' + i, t, w(x), true)); stp('d3', t, w('nothing') - .1, -6); });
// 5 loop: hidden or cut? where are they?
scene(TILE('e0', 70, 230, 450, 420, I.lock(170), 'Hidden in a wall?') + TILE('e1', 560, 230, 450, 420, I.stones(320), 'Cut into stones?') + TX('e2', 70, 760, 96, 'Nobody ' + OR('knows.')) + TX('e3', 70, 920, 110, 'Where are ' + OR('they?')),
  (t, w, s) => { pop('e0', t, w('hidden') - .3, .35, 30); pop('e1', t, w('cut') - .3, .35, 30); glt('e2', t, w('nobody') - .3); glt('e3', t, w('where') - .3); });
