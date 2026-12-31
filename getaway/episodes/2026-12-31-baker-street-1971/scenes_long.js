// ===== The Baker Street robbery (London, 11-13 Sep 1971) · scenes, one per narration block (all drawn by code; documents are RECONSTRUCTIONS, figures generic)
const BQ = (id, x, y, txt, col = '#e6f1f6', fs = 44) => CHIPR(id, x, y, txt, col, fs);
const LB = v => '£' + Math.round(v).toLocaleString('en-US');
const STRIKEW = (id, s) => `<span style="position:relative;color:#9dbccd">${s}<span id="${id}" style="position:absolute;left:-6px;right:-6px;top:50%;height:12px;background:#ff3b47;transform-origin:0 50%;transform:scaleX(0)"></span></span>`;
// walkie-talkie signal arcs blink from time a
const sig = (id, t, a) => { for (let i = 0; i < 3; i++) SET(id + 's' + i, 'opacity', t < a ? 0 : (((t - a) * 2.2 - i * .33) % 1 + 1) % 1 < .55 ? 1 : .15); };
// cassette reels turn, REC light blinks
const recT = (id, t, a) => { const on = t > a; [0, 1].forEach(i => { const e = $(id + 'r' + i); if (e) e.style.transform = `rotate(${on ? (t - a) * 160 : 0}deg)`; }); SET(id + 'rec', 'opacity', on ? (Math.floor(t * 2) % 2 ? 1 : .35) : .25); };
const needle = (id, t, a, x0 = 0, x1 = 160) => { const e = $(id + 'n'); if (e) e.style.transform = `translateX(${x0 + (x1 - x0) * eo(p(t, a, 1.4)) + Math.sin(t * 3) * 4}px)`; };
const boxesOpen = (id, n, t, a, d, total) => { for (let k = 0; k < total; k++) SET(id + k, 'fill', t > a + (k / total) * d && k < n ? '#1d2630' : '#8fa3b3'); };

// 0 cold open: radio hobbyist hears a robbery live
scene(BKROOF('a0f') + CH('a0_h', 96, 110, '// London · Saturday 11 Sep 1971 · ~11 PM') + TX('a0_t', 96, 190, 112, 'Looking for ' + CY('music') + '…') + ICO('a0_r', 96, 420, I.ham(620, 'a0r')) +
  ICO('a0_w', 1240, 180, I.walkie(210, 'a0w')) + QUOTEP('a0_q', 1000, 640, 860, 200, 'ON THE AIR', 56) + ST('a0_st', 220, 870, "POLICE CAN'T FIND IT", 76) + TX('a0_x', 1500, 300, 120, OR('NOW')),
  (t, w, s) => { pop('a0_h', t, s + .02); glt('a0_t', t, s + .1); pop('a0_r', t, s + .2, .4); needle('a0r', t, w('dial') - .3); pop('a0_w', t, w('walkie') - .5); sig('a0w', t, w('walkie') - .2);
    pop('a0_q', t, w('voice') - .2); ty('a0_qt', t, w('voice'), w('money') + .2, '"…talking about money."'); pop('a0_x', t, w('right') - .3, .25); shake('a0_x', t, w('right'), .5, 12); stp('a0_st', t, w('still') - .1, -5); });
// 1 the strangest bank job: list of ingredients
scene(CH('a1_h', 96, 110, '// The Baker Street robbery') + TX('a1_t', 96, 190, 110, 'One of the ' + OR('strangest') + ' bank jobs') +
  [['A tunnel under a chicken restaurant', 'tunnel'], ['A lookout on a rooftop', 'lookout'], ['Broadcast live, by accident', 'broadcast'], ['A pile of legends', 'legends']].map(([x], i) => ROW('a1_r' + i, x, 110, 380 + i * 130, i === 3, 58)).join('') +
  ICO('a1_w', 1480, 380, I.walkie(190, 'a1w')),
  (t, w, s) => { pop('a1_h', t, s + .05); glt('a1_t', t, w('strangest') - .4); ['tunnel', 'lookout', 'broadcast', 'legends'].forEach((x, i) => tk('a1_r' + i, t, w(x) + .1, i === 3)); pop('a1_w', t, w('lookout') - .2); sig('a1w', t, w('broadcast')); });
// 2 case file checklist
scene(CH('a2_h', 96, 110, '// Case file · Lloyds Bank, Baker St · 1971') + ICO('a2_u', 1280, 230, I.umbr(520)) + ICO('a2_a', 1420, 560, I.arch(330)) +
  [['Leather shop, 2 doors away', 'leather'], ['40 feet of tunnel', 'forty'], ['Vault measured with an umbrella', 'umbrella'], ['Police at the right bank', 'police'], ['A message on the wall', 'message'], ['Files closed until 2071', 'closed']].map(([x], i) => ROW('a2_r' + i, x, 96, 180 + i * 122, false, 54)).join('') +
  ST('a2_st', 1200, 930, 'NOT ALL TRUE', 80),
  (t, w, s) => { pop('a2_h', t, s + .05); ['leather', 'forty', 'umbrella', 'police', 'message', 'closed'].forEach((x, i) => tk('a2_r' + i, t, w(x) + .1)); pop('a2_u', t, w('umbrella') - .3); pop('a2_a', t, w('closed') - .3); stp('a2_st', t, w('true') - .1, -5); });
// 3 Baker Street, the bank at 185, the vault of boxes
scene(CH('a3_h', 96, 110, '// Baker Street, London') + TX('a3_t', 96, 190, 104, 'Where ' + CY('Sherlock Holmes') + ' "lived"') + ICO('a3_b', 1380, 330, I.bank(400)) + LBL('a3_bl', 1300, 640, 'BANK · NO. 185 (DRAWING)', 30) +
  ICO('a3_bw', 96, 520, I.bwall(760, 10, 5, 'a3w')) + BQ('a3_k0', 960, 760, 'JEWELS', '#7fd6ff', 52) + BQ('a3_k1', 1210, 760, 'CASH', '#7fd6ff', 52) + BQ('a3_k2', 1420, 760, 'PAPERS', '#7fd6ff', 52) + TX('a3_x', 960, 880, 64, OR('Private.') + ' No one else sees.'),
  (t, w, s) => { pop('a3_h', t, s + .05); glt('a3_t', t, w('sherlock') - .4); pop('a3_b', t, w('lloyds') - .5, .5); pop('a3_bl', t, w('lloyds') - .2); pop('a3_bw', t, w('vault') - .3);
    ['jewels', 'cash', 'papers'].forEach((x, i) => pop('a3_k' + i, t, w(x) - .2, .3, 20)); glt('a3_x', t, w('things') - .3); });
// 4 Anthony Gavin + The Red-Headed League
scene(CH('a4_h', 96, 110, '// The planner (convicted 1973)') + ICO('a4_m', 96, 200, I.conman(330, 'a4cm')) + TX('a4_n', 460, 230, 110, 'Anthony ' + OR('Gavin')) + MO('a4_d', 460, 380, 44, 'age 38 · ex-army PT instructor · photographer') +
  P('a4_b', 460, 520, 760, 380, `<div class="lbl26" style="position:absolute;left:36px;top:24px">SHERLOCK HOLMES STORY · 1891</div><div class="abs anton" style="left:36px;top:80px;font-size:84px;line-height:1.05;color:#e2bd4e">The Red-Headed<br>League</div><div class="abs" style="left:36px;top:290px;font-size:44px;color:#9dbccd">a tunnel from a shop into a bank</div>`) +
  ICO('a4_q', 1400, 560, I.magnify(300)) + SRC('a4_src', 'The link to the story is how writers have long told it; it was never proven in court.'),
  (t, w, s) => { pop('a4_h', t, s + .05); pop('a4_m', t, s + .1); glt('a4_n', t, w('gavin') - .5); glt('a4_d', t, w('thirty') - .3); pop('a4_b', t, w('sherlock') - .4); pop('a4_q', t, w('tunnel') - .3); if (t > w('tunnel')) osc('a4_q', t, w('tunnel'), 14, 1.2, 90); pop('a4_src', t, w('writers')); });
// 5 Reg Tucker opens an account, rents a box, 13 visits
scene(CH('a5_h', 96, 110, '// Step 1 · see inside') + DOC('a5_d', 96, 200, 820, 520, 'ACCOUNT OPENED', 'RECONSTRUCTION', [['DATE', 'a5f0'], ['CUSTOMER', 'a5f1'], ['RECORD', 'a5f2'], ['BOX', 'a5f3']]) +
  ICO('a5_bx', 1100, 240, I.dbox(380, 'a5b')) + BIGN('a5_n', 1060, 560, 'VISITS (ONE ACCOUNT)', '#ff6b3d', 170, 620),
  (t, w, s) => { pop('a5_h', t, s + .05); pop('a5_d', t, s + .1); ty('a5f0', t, w('december') - .2, w('december') + .6, 'DEC 1970'); ty('a5f1', t, w('reg') - .2, w('tucker') + .4, 'REG TUCKER'); ty('a5f2', t, w('criminal') - .3, w('record') + .3, 'NONE');
    ty('a5f3', t, w('rents') - .2, w('box') + .3, 'RENTED'); pop('a5_bx', t, w('box') - .3); pop('a5_n', t, w('again') - .3); cnt('a5_nn', t, w('thirteen') - .5, .9, 0, 13); });
// 6 measuring: tiles, arm span, umbrella -> map of the room
scene(CH('a6_h', 96, 110, '// Every visit: measure') + ICO('a6_tl', 96, 220, I.tiles(620, 'a6t')) + ICO('a6_u', 96, 640, I.umbr(620)) + MAN('a6_m', 820, 300, 120, '#7fd6ff') +
  BQ('a6_k0', 1060, 230, '9-INCH TILES', '#e6f1f6', 56) + BQ('a6_k1', 1060, 360, 'ARM SPAN', '#e6f1f6', 56) + BQ('a6_k2', 1060, 490, 'AN UMBRELLA', '#ff6b3d', 56) + P('a6_mp', 1060, 640, 760, 300, `<div class="lbl26" style="position:absolute;left:30px;top:20px">MAP OF THE VAULT (DRAWING)</div><svg class="abs" style="left:30px;top:70px" width="700" height="210"><rect x="4" y="4" width="692" height="200" fill="none" stroke="#7fd6ff" stroke-width="5" stroke-dasharray="16 10"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${30 + i * 130}" y="30" width="100" height="56" fill="#8fa3b3"/>`).join('')}<text x="350" y="170" text-anchor="middle" font-family="Anton" font-size="44" fill="#ffd36b">?</text></svg>`) +
  SRC('a6_src', 'The umbrella detail comes from later accounts of the case.'),
  (t, w, s) => { pop('a6_h', t, s + .05); pop('a6_tl', t, s + .1); SET('a6tr', 'opacity', t > w('tiles') ? .5 : 0); pop('a6_k0', t, w('tiles') - .3); pop('a6_m', t, w('arm') - .4); pop('a6_k1', t, w('arm') - .2); slideX('a6_u', t, w('umbrella') - .4, .5, -200);
    pop('a6_k2', t, w('umbrella') - .2); pop('a6_mp', t, w('map') - .4); pop('a6_src', t, w('story')); });
// 7 the shop: Le Sac at 189, two doors away, Chicken Inn between
scene(CH('a7_h', 96, 110, '// Step 2 · a way in · May 1971') + ICO('a7_s', 96, 220, I.shop(560, 'a7s')) + TX('a7_n', 760, 220, 96, 'Benjamin ' + OR('Wolfe') + ', 64') + MO('a7_l', 760, 360, 44, 'buys the lease · ~£10,000') +
  P('a7_st', 760, 470, 1060, 300, `<div class="lbl26" style="position:absolute;left:30px;top:20px">BAKER STREET (DRAWING, NOT TO SCALE)</div>${[['SHOP · 189', '#e2bd4e'], ['CHICKEN INN', '#e6f1f6'], ['BANK · 185', '#7fd6ff']].map(([n, c], i) => `<div class="abs anton" id="a7b${i}" style="left:${30 + i * 340}px;top:90px;width:300px;height:170px;border:5px solid ${c};border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:48px;color:${c};text-align:center">${n}</div>`).join('')}`) +
  ST('a7_x', 1100, 860, '2 DOORS AWAY', 70),
  (t, w, s) => { pop('a7_h', t, s + .05); pop('a7_s', t, w('leather') - .5, .5); glt('a7_n', t, w('benjamin') - .3); glt('a7_l', t, w('lease') - .3); pop('a7_st', t, w('two') - .6); [0, 1, 2].forEach(i => pop('a7b' + i, t, (i === 1 ? w('chicken') : w('two') - .3 + (i ? .3 : 0)) - .2, .3, 20)); stp('a7_x', t, w('doors') + .1, -5); });
// 8 alarms switched off because of road works
scene(BSX('a8x') + CH('a8_h', 96, 110, '// What the gang learned') + BQ('a8_k0', 96, 165, 'ROAD WORKS', '#ffd36b', 52) + ST('a8_st', 1320, 900, 'ALARMS OFF', 80) + BQ('a8_k1', 470, 165, 'FLOOR ALARMS OFF? (ACCOUNTS SAY)', '#e6f1f6', 52),
  (t, w, s) => { pop('a8_h', t, s + .05); pop('a8_k0', t, w('road') - .3); if (t > w('road')) osc('a8_k0', t, w('road'), 6, 6, 90); const on = t > w('vibration') - .2 && t < w('switched') - .1; SET('a8xal', 'opacity', on ? (Math.floor(t * 4) % 2 ? 1 : .2) : 0); stp('a8_st', t, w('switched') + .1, -5); pop('a8_k1', t, w('switched') - .2); });
// 9 digging on weekends: tunnel draws under the Chicken Inn
scene(BSX('a9x') + CH('a9_h', 96, 110, '// August 1971 · bank holiday weekend') + BQ('a9_k0', 96, 165, 'WEEKENDS ONLY', '#ff6b3d', 56) + BQ('a9_k1', 520, 165, '6 IN OF CONCRETE', '#e6f1f6', 56),
  (t, w, s) => { pop('a9_h', t, s + .05); pop('a9_k0', t, w('weekends') - .3); pop('a9_k1', t, w('concrete') - .3); $('a9xtn').style.strokeDashoffset = 1 - .82 * eo(p(t, w('concrete'), w('forty') - w('concrete') + .4)); SET('a9xdig', 'r', t > w('concrete') ? 14 : 0); });
// 10 eight tons of spoil, two stone lost, a shop that sells nothing
scene(CH('a10_h', 96, 110, '// Every bucket goes somewhere') + [0, 1, 2, 3, 4].map(i => ICO('a10_b' + i, 96 + i * 170, 240, I.bucket(150))).join('') + BIGN('a10_n', 96, 440, 'TONS OF EARTH, BACK OF THE SHOP', '#ff6b3d', 160, 860) +
  P('a10_g', 1060, 200, 760, 300, `<div class="lbl26" style="position:absolute;left:30px;top:20px">GAVIN, LATER</div><div class="abs anton" style="left:30px;top:70px;font-size:120px;color:#7fd6ff">−2 STONE</div><div class="abs" style="left:30px;top:220px;font-size:44px;color:#9dbccd">≈ 28 lb lost digging</div>`) +
  STK('a10_x0', 1060, 560, 80, 'Props') + STK('a10_x1', 1400, 560, 80, 'Machines') + ICO('a10_s', 1200, 680, I.shop(300, 'a10s')) + LBL('a10_sl', 96, 760, 'A SHOP THAT NEVER SOLD A BAG?', 34),
  (t, w, s) => { pop('a10_h', t, s + .05); for (let i = 0; i < 5; i++) pop('a10_b' + i, t, w('bucket') - .3 + i * .12, .25, 30); pop('a10_n', t, w('eight') - .5); cnt('a10_nn', t, w('eight') - .4, .8, 0, 8, v => '~' + Math.round(v));
    pop('a10_g', t, w('gavin') - .3); pop('a10_x0', t, w('props') - .3); strike('a10_x0k', t, w('props') + .2); pop('a10_x1', t, w('machines') - .3); strike('a10_x1k', t, w('machines') + .2); pop('a10_s', t, w('patient') - .4); pop('a10_sl', t, w('sell') - .3); });
// 11 Friday 10 Sep: jack pushes the floor down; thermal lance fails
scene(CH('a11_h', 96, 110, '// Friday 10 Sep 1971 · evening') + TX('a11_t', 96, 190, 110, 'Break ' + OR('through') + '?') + ICO('a11_j', 120, 330, I.jack(260)) + ICO('a11_l', 900, 470, I.lance(620, 'a11l')) +
  TX('a11_a', 120, 790, 64, 'Floor goes ' + OR('DOWN') + ', not up') + ST('a11_x0', 260, 900, 'FAILED', 70) + ST('a11_x1', 1100, 760, 'FAILED', 70),
  (t, w, s) => { pop('a11_h', t, s + .05); glt('a11_t', t, w('break') - .3); pop('a11_j', t, w('jack') - .5); const dn = eo(p(t, w('down') - .2, .6)); if (t > w('down') - .2) $('a11_j').style.transform += ` translateY(${dn * 60}px)`; glt('a11_a', t, w('down') - .2); stp('a11_x0', t, w('instead') + .3, -6);
    pop('a11_l', t, w('thermal') - .4); $('a11lf').style.opacity = t > w('thermal') ? (Math.floor(t * 8) % 2 ? 1 : .6) : 0; stp('a11_x1', t, w('fails') - .05, 6); });
// 12 explosives timed to traffic; a one-foot hole; up into the vault of boxes
scene(BSX('a12x') + CH('a12_h', 96, 110, '// Then: explosives') + BQ('a12_k0', 96, 165, 'TIMED TO THE TRAFFIC NOISE (ACCOUNTS SAY)', '#ffd36b', 46) + ICO('a12_bl', 1250, 640, I.blast(300)) + BQ('a12_k1', 1180, 165, 'HOLE: ~1 FOOT WIDE', '#ff6b3d', 50),
  (t, w, s) => { pop('a12_h', t, s + .05); $('a12xtn').style.strokeDashoffset = 0; pop('a12_k0', t, w('timed') - .3); const b = p(t, w('hole') - .6, .5); $('a12_bl').style.opacity = b > 0 && b < 1 ? 1 - b : 0; $('a12_bl').style.transform = `scale(${.4 + b})`;
    SET('a12xh', 'r', t > w('hole') - .2 ? 20 + 14 * eo(p(t, w('widen') - .2, .8)) : 0); pop('a12_k1', t, w('foot') - .3); const up = t > w('squeeze') - .3; SET('a12xdig', 'r', up ? 14 : 0); SET('a12xdig', 'cx', 1400); SET('a12xdig', 'cy', up ? 880 - 160 * eo(p(t, w('squeeze') - .3, 1)) : 880); });
// 13 lookout on the roof + walkie-talkies; radio waves spread across the city
scene(BKROOF('a13f') + CH('a13_h', 96, 110, '// The lookout') + MAN('a13_m', 1480, 470, 90, '#7fd6ff') + ICO('a13_w', 1600, 380, I.walkie(110, 'a13w')) + ICO('a13_w2', 96, 640, I.walkie(150, 'a13v')) +
  ROW('a13_r0', 'No phone lines', 400, 640, false, 56) + ROW('a13_r1', 'No runners', 400, 760, false, 56) + ROW('a13_r2', 'Nothing to trace?', 400, 880, true, 56) +
  SVG([0, 1, 2, 3, 4].map(i => `<circle id="a13c${i}" cx="1640" cy="440" r="0" fill="none" stroke="#7fd6ff" stroke-width="5" opacity="0"/>`).join('')),
  (t, w, s) => { pop('a13_h', t, s + .05); pop('a13_m', t, s + .1); pop('a13_w', t, w('walkie') - .3); pop('a13_w2', t, w('walkie') - .1); sig('a13w', t, w('walkie')); sig('a13v', t, w('walkie') + .2);
    tk('a13_r0', t, w('phone')); tk('a13_r1', t, w('runners')); tk('a13_r2', t, w('trace'), true);
    for (let i = 0; i < 5; i++) { const k = t < w('waves') - .2 ? -1 : (((t - w('waves') + .2) * .5 + i / 5) % 1); SET('a13c' + i, 'r', k < 0 ? 0 : 60 + k * 1500); SET('a13c' + i, 'opacity', k < 0 ? 0 : (1 - k) * .9); } });
// 14 Robert Rowlands on Wimpole Street, half a mile away
scene(BSMAP('a14m') + CH('a14_h', 96, 110, '// Half a mile away') + P('a14_p', 1180, 140, 660, 330, `<div class="lbl26" style="position:absolute;left:30px;top:20px">RADIO AMATEUR</div><div class="abs anton" style="left:30px;top:70px;font-size:92px;line-height:1.05;color:#7fd6ff">Robert<br>Rowlands</div>`) +
  ICO('a14_r', 1240, 520, I.ham(560, 'a14r')) + QUOTEP('a14_q', 1180, 840, 700, 160, 'HE HEARS', 50),
  (t, w, s) => { pop('a14_h', t, s + .05); drawP('a14mln', t, w('half'), .8); pop('a14_p', t, w('robert') - .4); pop('a14_r', t, w('tuning') - .4); needle('a14r', t, w('tuning') - .2, 0, 220); pop('a14_q', t, w('hears') - .3);
    ty('a14_qt', t, w('voices') - .2, w('money') + .3, '"…boxes… money…"'); });
// 15 first call: local police think it's a prank: "record it"; cassette recorder
scene(CH('a15_h', 96, 110, '// ~11:30 PM · call 1 · local police') + ICO('a15_ph', 96, 220, I.rotary(260, 'a15p')) + QUOTEP('a15_q', 420, 200, 820, 260, 'THE OFFICER, IN EFFECT', 70) + ST('a15_st', 1320, 250, 'A PRANK?', 80) +
  ICO('a15_c', 640, 540, I.cass(560, 'a15c')) + ICO('a15_r', 96, 600, I.ham(460, 'a15r')),
  (t, w, s) => { pop('a15_h', t, s + .05); pop('a15_ph', t, s + .1); if (t > s + .3 && t < w('officer')) shake('a15_ph', t, s + .3, 1.2, 6); stp('a15_st', t, w('prank') - .1, -6); pop('a15_q', t, w('advice') - .3); ty('a15_qt', t, w('record') - .6, w('record') + .2, '"Record it."');
    pop('a15_r', t, w('radio') - .4); pop('a15_c', t, w('cassette') - .4); recT('a15c', t, w('presses') + .2); });
// 16 what the tape caught
scene(CH('a16_h', 96, 110, '// On the tape (as reported)') + ICO('a16_c', 1380, 130, I.cass(440, 'a16c')) + P('a16_f', 96, 200, 1160, 170, `<div class="abs anton" style="left:36px;top:40px;font-size:72px">Vault full of <span style="color:#ff6b3d">fumes</span></div>`) +
  P('a16_l', 96, 400, 1160, 170, `<div class="abs anton" style="left:36px;top:40px;font-size:72px">Lookout: <span style="color:#ff6b3d">"I'm leaving"</span></div>`) +
  QUOTEP('a16_q', 96, 590, 1160, 380, 'ONE VOICE, TO THE LOOKOUT', 56) + BIGN('a16_n', 1320, 600, 'REPORTEDLY "GOT ABOUT"', '#ffd36b', 120, 540),
  (t, w, s) => { pop('a16_h', t, s + .05); pop('a16_c', t, s + .1); recT('a16c', t, s); pop('a16_f', t, w('fumes') - .5); pop('a16_l', t, w('lookout') - .3); if (t > w('threatens')) shake('a16_l', t, w('threatens'), .5, 10);
    pop('a16_q', t, w('ninety') - .8); ty('a16_qt', t, w('ninety') - .5, w('hard') + .2, '"We have done 90 per cent of the easy ones and we now face the hard ones."'); pop('a16_n', t, w('four') - .5); cnt('a16_nn', t, w('four') - .4, .9, 0, 400000, v => Math.round(v / 1000) + 'k'); });
// 17 2 AM: Scotland Yard; detectives listen; but where?
scene(CH('a17_h', 96, 110, '// 2:00 AM · call 2 · Scotland Yard') + ICO('a17_ph', 96, 230, I.rotary(240, 'a17p')) + ICO('a17_hp', 460, 220, I.phones(260)) + ICO('a17_r', 820, 230, I.ham(520, 'a17r')) + ICO('a17_c', 1420, 230, I.cass(400, 'a17c')) +
  TX('a17_t', 96, 560, 96, 'Detectives ' + CY('listen') + ' all night') + TX('a17_w', 96, 720, 190, OR('WHERE?')),
  (t, w, s) => { pop('a17_h', t, s + .05); pop('a17_ph', t, s + .1); pop('a17_hp', t, w('detectives') - .3); pop('a17_r', t, w('detectives') - .1); pop('a17_c', t, w('listen') - .3); recT('a17c', t, w('listen')); needle('a17r', t, s, 100, 140);
    glt('a17_t', t, w('listen') - .3); glt('a17_w', t, w('where') - .3); shake('a17_w', t, w('where'), .6, 14); });
// 18 police check 750+ banks; needle in a haystack
scene(BSMAP('a18m') + CH('a18_h', 96, 110, '// Sunday · the slow way') + BIGN('a18_n', 1200, 140, 'BANKS CHECKED', '#ff6b3d', 170, 620) + QUOTEP('a18_q', 1200, 560, 640, 330, 'OFFICER ON DUTY THAT WEEKEND', 54) + LBL('a18_v', 96, 980, 'NO DETECTOR VANS AT THAT HOUR (ACCOUNTS SAY)', 30),
  (t, w, s) => { pop('a18_h', t, s + .05); pop('a18_v', t, w('detector') - .3); const a = w('checking') - .3; for (let k = 0; k < 60; k++) SET('a18md' + k, 'opacity', t > a + k * .05 ? 1 : 0); SET('a18mrg', 'r', 900 * eo(p(t, a, 3)));
    pop('a18_n', t, w('seven') - .5); cnt('a18_nn', t, w('seven') - .4, 1.2, 0, 750, v => Math.round(v) + '+'); pop('a18_q', t, w('needle') - 1); ty('a18_qt', t, w('needle') - .6, w('haystack') + .2, '"…the proverbial needle in a haystack."'); });
// 19 Sunday morning: "change to the other channel, over" then silence
scene(BKROOF('a19f') + CH('a19_h', 96, 110, '// Sunday morning') + ICO('a19_w', 1440, 200, I.walkie(230, 'a19w')) + QUOTEP('a19_q', 96, 220, 1200, 300, 'ONE OF THE LAST MESSAGES', 72) + TX('a19_s', 96, 640, 150, OR('Silence.')),
  (t, w, s) => { pop('a19_h', t, s + .05); pop('a19_w', t, s + .1); sig('a19w', t < w('silence') - .2 ? t : -1, s); SET('a19wl', 'opacity', t > w('silence') - .2 ? .15 : 1); pop('a19_q', t, w('polite') - .3);
    ty('a19_qt', t, w('would') - .2, w('over') + .2, '"Would you like to change to the other channel, over."'); glt('a19_s', t, w('silence') - .2); });
// 20 3:30 PM police at the bank: door shut, time-locked, secure; the way in was the floor
scene(CH('a20_h', 96, 110, '// Sunday · ~3:30 PM · Lloyds, Baker St') + ICO('a20_v', 96, 200, I.vault(520, 0, 0)) + ROW('a20_r0', 'Door shut', 720, 220, false, 60) + ROW('a20_r1', 'Time-locked', 720, 340, false, 60) + ROW('a20_r2', '"Secure"', 720, 460, false, 60) +
  ST('a20_st', 760, 620, 'THEY MOVE ON', 80) + TX('a20_f', 96, 820, 100, 'The way in: the ' + OR('FLOOR')) + SRC('a20_src', 'Accounts differ on whether any of the gang was still inside at that moment.', 1000),
  (t, w, s) => { pop('a20_h', t, s + .05); pop('a20_v', t, s + .1); tk('a20_r0', t, w('shut')); tk('a20_r1', t, w('time')); tk('a20_r2', t, w('secure')); stp('a20_st', t, w('move') - .1, -5); glt('a20_f', t, w('floor') - .4); shake('a20_f', t, w('floor'), .5, 12); pop('a20_src', t, w('door', 1) - .3); });
// 21 Monday: the hole, 268 boxes forced, gone
scene(CH('a21_h', 96, 110, '// Monday 13 Sep 1971 · morning') + ICO('a21_bw', 96, 200, I.bwall(860, 12, 6, 'a21w')) + BIGN('a21_n', 1060, 200, 'BOXES FORCED OPEN', '#ff3b47', 170, 760) +
  ICO('a21_b0', 1080, 560, I.dbox(260, 'a21x', true)) + ICO('a21_b1', 1400, 620, I.dbox(220, 'a21y', true)) + ST('a21_st', 1150, 880, 'GONE', 100) + LBL('a21_l', 96, 720, 'A HOLE IN THE VAULT FLOOR', 34),
  (t, w, s) => { pop('a21_h', t, s + .05); pop('a21_bw', t, s + .1); boxesOpen('a21w', 54, t, w('two') - .3, 1.6, 72); pop('a21_l', t, w('hole') - .3); pop('a21_n', t, w('two') - .5); cnt('a21_nn', t, w('two') - .4, 1.4, 0, 268);
    pop('a21_b0', t, w('papers') - .3); pop('a21_b1', t, w('empty') - .3); stp('a21_st', t, w('gone') - .1, -5); });
// 22 how much? £500k - £3M; trial: £1.5M at least
scene(CH('a22_h', 96, 110, '// How much was taken?') + TX('a22_t', 96, 190, 88, 'Nobody ' + OR('has to say') + " what's in a box") + ICO('a22_d', 1580, 200, I.dbox(260, 'a22b')) +
  P('a22_r', 96, 400, 1700, 260, `<div class="lbl26" style="position:absolute;left:36px;top:24px">ESTIMATES</div><div class="abs" style="left:36px;top:180px;width:1620px;height:26px;border-radius:13px;background:#1b3447"></div><div class="abs" id="a22bar" style="left:36px;top:180px;width:1620px;height:26px;border-radius:13px;background:linear-gradient(90deg,#7fd6ff,#ff6b3d);transform-origin:0 50%"></div><div class="abs anton" id="a22lo" style="left:36px;top:70px;font-size:80px;color:#7fd6ff">£0.5M</div><div class="abs anton" id="a22hi" style="right:36px;top:70px;font-size:80px;color:#ff6b3d">£3M</div>`) +
  BIGN('a22_n', 96, 700, 'PROSECUTORS AT TRIAL: AT LEAST', '#ffd36b', 150, 900) + BQ('a22_k', 1100, 800, 'SOME OWNERS NEVER SAID', '#e6f1f6', 52),
  (t, w, s) => { pop('a22_h', t, s + .05); glt('a22_t', t, w('nobody') - .3); pop('a22_d', t, w('box') - .3); pop('a22_r', t, w('estimates') - .3); $('a22bar').style.transform = `scaleX(${eo(p(t, w('half') - .2, w('three') - w('half') + .4))})`;
    pop('a22lo', t, w('half') - .2); pop('a22hi', t, w('three') - .2); pop('a22_n', t, w('trial') - .4); cnt('a22_nn', t, w('trial') - .2, .8, 0, 1.5, v => '£' + v.toFixed(1) + 'M'); pop('a22_k', t, w('holders') - .3); });
// 23 caught through paperwork: the lease in Wolfe's own name; informers; bag, £32,000
scene(CH('a23_h', 96, 110, '// Not the radio. Paperwork.') + ICO('a23_l', 96, 200, I.lease(500, 'a23l')) + TX('a23_t', 700, 220, 100, 'Signed in his ' + OR('own name')) + ROW('a23_r0', 'Questioned', 700, 400, false, 56) + ROW('a23_r1', 'Watched', 700, 510, false, 56) +
  ROW('a23_r2', 'Informers', 700, 620, false, 56) + ICO('a23_b', 700, 760, I.cbag(200, '£')) + BIGN('a23_n', 960, 740, 'SEIZED · LATE OCT 1971', '#ff6b3d', 140, 760),
  (t, w, s) => { pop('a23_h', t, s + .05); pop('a23_l', t, w('paperwork') - .3); drawP('a23lsg', t, w('signed') - .1, 1); glt('a23_t', t, w('own') - .4); tk('a23_r0', t, w('questioned')); tk('a23_r1', t, w('watched')); tk('a23_r2', t, w('informers'));
    pop('a23_b', t, w('bag') - .3); pop('a23_n', t, w('seized') - .4); cnt('a23_nn', t, w('seized') - .3, .9, 0, 32000, LB); });
// 24 arrests and sentences
scene(CH('a24_h', 96, 110, '// Arrested within days · trial January 1973') + [['Anthony Gavin', 'GUILTY PLEA', '12 YRS'], ['Reg Tucker', 'GUILTY PLEA', '12 YRS'], ['Thomas Stephens', 'GUILTY PLEA', '12 YRS'], ['Benjamin Wolfe', 'CONVICTED', '8 YRS']].map(([n, v, y], i) =>
  P('a24_c' + i, 96 + i * 440, 200, 410, 580, `<div class="abs" style="left:30px;top:30px">${I.jail(150)}</div><div class="abs anton" style="left:30px;top:240px;font-size:56px;line-height:1.1;white-space:normal;width:350px">${n}</div><div class="lbl26 abs" style="left:30px;top:400px;color:#9dbccd">${v}</div><div class="abs anton" id="a24y${i}" style="left:30px;top:440px;font-size:84px;color:#ff6b3d">${y}</div>`)).join('') +
  TX('a24_t', 96, 840, 64, 'Wolfe: less, ' + CY('because of his age')),
  (t, w, s) => { pop('a24_h', t, s + .05); ['wolfe', 'gavin', 'tucker', 'stephens'].forEach((k, j) => { const i = [3, 0, 1, 2][j]; pop('a24_c' + i, t, w(k) - .3, .35, 30); }); [0, 1, 2].forEach(i => pop('a24y' + i, t, w('twelve') - .2, .3, 20)); pop('a24y3', t, w('eight') - .2, .3, 20); glt('a24_t', t, w('age') - .4); });
// 25 the rest never convicted; five years; £231,000 recovered
scene(CH('a25_h', 96, 110, '// Only part of the gang') + [0, 1, 2, 3, 4, 5, 6].map(i => ICO('a25_g' + i, 120 + i * 200, 220, I.robber(150, 'a25r' + i, i < 4 ? '#16324a' : '#3a4a58'))).join('') +
  [0, 1, 2].map(i => TX('a25_q' + i, 980 + i * 200, 160, 130, OR('?'))).join('') + BQ('a25_k', 900, 560, 'NEVER CONVICTED', '#ff3b47', 56) + BQ('a25_k2', 96, 560, '5 YEARS · NO MORE ARRESTS', '#e6f1f6', 50) +
  BIGN('a25_n', 96, 700, 'EVER RECOVERED (ABOUT)', '#7fd6ff', 160, 900),
  (t, w, s) => { pop('a25_h', t, s + .05); for (let i = 0; i < 7; i++) pop('a25_g' + i, t, s + .1 + i * .08, .25, 20); [4, 5, 6].forEach(i => { if (t > w('lookout') - .2) $('a25_g' + i).style.opacity = .35; }); [0, 1, 2].forEach(i => pop('a25_q' + i, t, w('lookout') + i * .25, .3, 20));
    pop('a25_k', t, w('convicted') - .3); pop('a25_k2', t, w('five') - .3); pop('a25_n', t, w('recovered') - 1.2); cnt('a25_nn', t, w('recovered') - 1, 1, 0, 231000, LB); });
// 26 legend 1: the D-Notice
scene(CH('a26_h', 96, 110, '// Legend 1') + TX('a26_t', 96, 190, 110, 'A ' + OR('D-Notice') + ' gagged the press?') + ICO('a26_n0', 96, 420, I.news(300)) + ICO('a26_n1', 360, 460, I.news(300)) + ICO('a26_n2', 620, 420, I.news(300)) +
  QUOTEP('a26_q', 1000, 380, 840, 330, 'CRIME WRITER DUNCAN CAMPBELL', 58) + ST('a26_st', 220, 820, 'WIDELY REPORTED', 80),
  (t, w, s) => { pop('a26_h', t, s + .05); glt('a26_t', t, w('legend') + .2); pop('a26_q', t, w('duncan') - .5); ty('a26_qt', t, w('requested') - 1.2, w('requested') + .3, '"No D-Notice was even requested…"'); [0, 1, 2].forEach(i => pop('a26_n' + i, t, w('widely') - .4 + i * .12, .3, 30)); stp('a26_st', t, w('reported') - .05, -5); });
// 27 legend 2: royal photos
scene(CH('a27_h', 96, 110, '// Legend 2') + TX('a27_t', 96, 190, 100, 'Secret ' + OR('royal photos') + ' in a box?') + ICO('a27_b', 120, 480, I.dbox(400, 'a27b', true)) + ICO('a27_c', 210, 330, I.crown(220, 'a27c')) +
  ICO('a27_f', 760, 380, I.film(260, '2008 FILM')) + MO('a27_fl', 700, 700, 40, 'a 2008 film made it the plot') + STK('a27_e', 1200, 420, 90, 'Evidence shown') + ST('a27_st', 1250, 640, 'RUMOR', 100),
  (t, w, s) => { pop('a27_h', t, s + .05); glt('a27_t', t, w('legend') + .2); pop('a27_b', t, w('boxes') - .3); pop('a27_c', t, w('royal') - .3); if (t > w('royal')) osc('a27_c', t, w('royal'), 10, 1, 0); pop('a27_f', t, w('film') - .4); pop('a27_fl', t, w('plot') - .3);
    pop('a27_e', t, w('evidence') - .4); strike('a27_ek', t, w('evidence') + .2); stp('a27_st', t, w('rumor') - .1, -5); });
// 28 legend 3: "let Sherlock Holmes try to solve this"
scene(CH('a28_h', 96, 110, '// Legend 3 · the most famous') + ICO('a28_w', 96, 200, I.bwallm(980, 'a28w')) + LBL('a28_l', 96, 720, 'THE STORY AS USUALLY TOLD (DRAWING)', 30) +
  QUOTEP('a28_q', 1140, 200, 700, 300, 'A LONDON NEWSPAPER, LOOKING BACK', 70) + ST('a28_st', 1160, 600, 'NO 1971 RECORD FOUND', 56),
  (t, w, s) => { pop('a28_h', t, s + .05); pop('a28_w', t, w('wall') - .4); SET('a28wm', 'opacity', t > w('let') - .2 ? 1 : 0); SET('a28wm2', 'opacity', t > w('solve') - .3 ? 1 : 0); pop('a28_l', t, w('quoted') - .3);
    pop('a28_q', t, w('newspaper') - .4); ty('a28_qt', t, w('sadly') - .3, w('untrue') + .2, '"Sadly untrue."'); stp('a28_st', t, w('single') - .1, -5); if (t > w('sadly')) $('a28_w').style.opacity = .45 + .55 * (1 - p(t, w('sadly'), .6)); });
// 29 files closed until January 2071
scene(CH('a29_h', 96, 110, '// The National Archives') + ICO('a29_a', 96, 220, I.arch(520)) + BIGN('a29_n', 700, 200, 'YEARS AFTER THE ROBBERY', '#ff6b3d', 170, 600) +
  ROW('a29_r0', 'Closed files feed theories', 700, 560, false, 56) + STK('a29_x', 700, 720, 84, 'Proof of a cover-up') + TX('a29_t', 700, 860, 84, 'Just a ' + CY('closed file.')),
  (t, w, s) => { pop('a29_h', t, s + .05); pop('a29_a', t, w('files') - .3); if (t > w('closed') && t < w('closed') + .6) shake('a29_a', t, w('closed'), .6, 8); pop('a29_n', t, w('hundred') - .5); cnt('a29_nn', t, w('hundred') - .4, .9, 0, 100);
    tk('a29_r0', t, w('feed')); pop('a29_x', t, w('proof') - .4); strike('a29_xk', t, w('cover') + .2); glt('a29_t', t, w('just') - .2); });
// 30 the twist
scene(BSX('a30x', 'opacity:.12') + CH('a30_h', 96, 110, '// The twist') + TX('a30_a', 96, 200, 104, 'Cracked by ' + STRIKEW('a30sk', 'the radio') + '…') + TX('a30_b', 96, 360, 130, '…a name on a ' + OR('lease.')) +
  ICO('a30_l', 1420, 160, I.lease(360, 'a30l')) + TX('a30_c', 96, 600, 72, 'Voices on tape. Police at the vault.') + TX('a30_d', 96, 720, 72, 'The famous line? ' + OR('Maybe never written.')),
  (t, w, s) => { $('a30xtn').style.strokeDashoffset = 0; pop('a30_h', t, s + .02); glt('a30_a', t, s + .05); $('a30sk').style.transform = `scaleX(${eo(p(t, w('cracked', 1) - .3, .3))})`;
    glt('a30_b', t, w('lease') - .5); pop('a30_l', t, w('lease') - .3); drawP('a30lsg', t, w('lease'), .8); glt('a30_c', t, w('voices') - .3); glt('a30_d', t, w('famous') - .3); });
// 31 CTA
scene(BKROOF('a31f') + CH('a31_h', 96, 110, '// Your turn') + TX('a31_t', 96, 220, 110, 'Which part ' + OR('surprised') + ' you?') + BQ('a31_k0', 96, 420, 'THE RADIO', '#7fd6ff', 60) + BQ('a31_k1', 520, 420, 'THE LOCKED DOOR', '#e6f1f6', 60) +
  BQ('a31_k2', 1080, 420, 'THE LEGENDS', '#ff6b3d', 60) + ICO('a31_w', 1600, 560, I.walkie(160, 'a31w')) + LBL('a31_s', 96, 640, 'SOURCES IN THE DESCRIPTION'),
  (t, w, s) => { pop('a31_h', t, s + .02); glt('a31_t', t, s + .05); ['radio', 'locked', 'legends'].forEach((x, i) => pop('a31_k' + i, t, w(x) - .2, .3, 20)); pop('a31_w', t, w('comments') - .5); sig('a31w', t, w('comments') - .3); pop('a31_s', t, w('sources') - .2); });
