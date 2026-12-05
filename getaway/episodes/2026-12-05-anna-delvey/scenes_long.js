// ---- Anna Delvey icons (all drawn by code)
Object.assign(I, {
  landmark: (w = 400) => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 400 520"><path d="M30 120 L200 20 L370 120 Z" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><rect x="40" y="120" width="320" height="390" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3, 4].map(c => `<rect class="lmw" x="${62 + c * 60}" y="${450 - r * 62}" width="36" height="40" rx="${r === 5 ? 18 : 3}" fill="${r === 0 && c === 2 ? '#ff6b3d' : '#7fd6ff'}" opacity=".85"/>`).join('')).join('')}<rect x="20" y="505" width="360" height="12" fill="#1b3447"/></svg>`,
  hanger: (w = 240) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 240 192"><path d="M120 30 Q120 8 140 12 Q156 18 148 34 Q140 44 120 56 L20 150 H220 Z" fill="none" stroke="#e6f1f6" stroke-width="8" stroke-linejoin="round"/><path d="M40 150 L60 186 H180 L200 150" fill="#ff6b3d" opacity=".85"/></svg>`,
  monitor: (w = 200) => `<svg width="${w}" height="${w * .7}" viewBox="0 0 200 140"><rect x="20" y="40" width="160" height="60" rx="30" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><rect x="74" y="28" width="52" height="84" rx="12" fill="#0d2233" stroke="#9dbccd" stroke-width="5"/><circle cx="100" cy="70" r="9" fill="#ff3b47"/></svg>`,
});
const PL = (id, x, y, w, h, lab, val, col = '#e6f1f6', fs = 120) => P(id, x, y, w, h, `<div class="lbl26" style="position:absolute;left:36px;top:24px">${lab}</div><div class="abs anton" id="${id}n" style="left:36px;top:62px;font-size:${fs}px;color:${col};line-height:1">${val}</div><div class="strike" id="${id}x" style="left:26px;right:auto;width:${Math.round(val.length * fs * .48)}px;top:${62 + fs * .55}px"></div>`);

// 0 cold open
scene(CH('a0', 160, 170, '// New York · 2017') + TILE('a1', 160, 240, 420, 600, I.person(230), 'Anna Delvey', '"GERMAN HEIRESS"') +
  ROW('a2', 'Boutique hotels', 640, 240, false, 60) + ROW('a3', 'Designer clothes', 640, 370, false, 60) + ROW('a4', 'German heiress?', 640, 500, false, 60) +
  BIGN('a5', 640, 650, 'TRUST FUND · CLAIMED', '#ff6b3d', 150, 1100) + ST('a6', 1000, 925, 'Does not exist', 70),
  (t, w, s) => {
    pop('a0', t, s + .03); pop('a1', t, w('woman') - .3, .4, 70);
    tk('a2', t, w('boutique')); tk('a3', t, w('designer')); tk('a4', t, w('heiress'));
    pop('a5', t, w('sixty') - .3, .3); cnt('a5n', t, w('sixty'), .9, 0, 60000000, v => '€' + num(v));
    stp('a6', t, w('exists') - .2, -7); if (t > w('exists')) dim(['a5'], t, w('exists'), .5);
  });
// 1 the number + the story
scene(BIGN('b0', 160, 190, 'TAKEN · PROSECUTORS SAID ABOUT', '#ff6b3d', 150, 900) +
  TILE('b1', 160, 520, 360, 300, I.bank(150), 'Banks') + TILE('b2', 560, 520, 360, 300, I.villa(170), 'Hotels') +
  TILE('b3', 960, 520, 360, 300, I.plane(130, 90), 'A private jet') + TILE('b4', 1360, 520, 360, 300, I.people(190), 'Friends') +
  TX('b5', 160, 870, 100, 'Her best sale: <span style="color:#ff6b3d">the story</span>'),
  (t, w, s) => {
    pop('b0', t, s + .03, .3); cnt('b0n', t, w('two') - .1, 1.2, 0, 275000, fmt);
    pop('b1', t, w('banks') - .2, .35, 70); pop('b2', t, w('hotels') - .2, .35, 70); pop('b3', t, w('jet') - .3, .35, 70); pop('b4', t, w('friends') - .2, .35, 70);
    if (t > w('valuable')) dim(['b1', 'b2', 'b3', 'b4'], t, w('valuable'), .35);
    glt('b5', t, w('story') - .4); sfx('b5', { t: w('story') - .4, fx: 'thump', g: .6 });
  });
// 2 title
scene(CH('c0', 160, 170, '// This is the case of') + TX('c1', 150, 210, 170, 'Anna <span style="color:#ff6b3d">Delvey</span>') +
  TILE('c2', 160, 480, 520, 420, I.person(190), 'The fake heiress') + TILE('c3', 720, 480, 520, 420, `<div class="anton" style="font-size:120px;line-height:1;color:#ff6b3d">$22M</div>`, 'The loan she almost got') +
  TILE('c4', 1280, 480, 480, 420, `<div class="anton" style="font-size:120px;line-height:1">$ = <span style="color:#ff3b47">?</span></div>`, 'The strange math'),
  (t, w, s) => {
    pop('c0', t, s + .03); glt('c1', t, w('anna') - .3);
    pop('c2', t, w('fake') - .2, .35, 70); pop('c3', t, w('loan') - .4, .35, 70); pop('c4', t, w('strange') - .2, .35, 70);
  });
// 3 real name
scene(DOC('d0', 160, 170, 980, 620, 'IDENTITY · THE REAL ONE', 'RECONSTRUCTION', [['NAME   ', 'd0a', 1], ['BORN   ', 'd0b', 1], ['RAISED ', 'd0c', 1], ['FATHER ', 'd0d', 1]]) +
  ROW('d1', 'Oil fortune', 1220, 260, true, 64) + ROW('d2', 'Diplomats', 1220, 410, true, 64) + ROW('d3', 'Trust fund', 1220, 560, true, 64) +
  SRC('d4', 'FATHER: INTERVIEW WITH NEW YORK MAGAZINE, AS REPORTED BY AP (2019)', 850),
  (t, w, s) => {
    pop('d0', t, s + .03, .4, 60);
    ty('d0a', t, w('anna') - .1, w('sorokin') + .4, 'ANNA SOROKIN'); ty('d0b', t, w('born'), w('russia') + .3, 'RUSSIA'); ty('d0c', t, w('raised'), w('germany') + .3, 'GERMANY');
    ty('d0d', t, w('truck') - .3, w('driver') + .4, 'EX-TRUCK DRIVER');
    tk('d1', t, w('oil'), true); tk('d2', t, w('diplomats'), true); tk('d3', t, w('trust'), true); pop('d4', t, w('magazine') - .2, .3, 10);
  });
// 4 the new name
scene(TX('e0', 160, 200, 140, 'Anna Sorokin<div class="strike" id="e0s"></div>', 'color:#9dbccd') + TX('e1', 160, 370, 150, 'Anna <span style="color:#ff6b3d">Delvey</span>') +
  TILE('e2', 160, 600, 400, 330, I.hanger(170), 'Dresses the part') + TILE('e3', 600, 600, 400, 330, I.door(110), 'The right places') + TILE('e4', 1040, 600, 400, 330, I.bank(140), 'Money overseas') +
  CH('e5', 1500, 600, '// Her father?') + LBL('e6', 1500, 660, 'DIPLOMAT?', 50) + LBL('e7', 1500, 760, 'OIL BARON?', 50) + MO('e8', 1500, 860, 26, 'PROSECUTORS: SHE SAID BOTH', 'color:#9dbccd'),
  (t, w, s) => {
    pop('e0', t, s + .03); strike('e0s', t, w('name') - .3); glt('e1', t, w('delvey') - .3);
    pop('e2', t, w('dresses') - .2, .35, 70); pop('e3', t, w('restaurants') - .4, .35, 70); pop('e4', t, w('overseas') - .4, .35, 70);
    pop('e5', t, w('prosecutors') - .2, .3); pop('e6', t, w('diplomat') - .2, .3, 20); pop('e7', t, w('baron') - .4, .3, 20); pop('e8', t, w('baron'), .3, 10);
  });
// 5 why it worked
scene(LOG('f0', 160, 190, 1000, ['NOBODY CAN CHECK FAST', 'MONEY: ALWAYS ABROAD', 'WIRE: ALWAYS COMING'], 'WHY THE STORY WORKED') +
  ICO('f1', 1300, 180, I.clockf(260)) + LBL('f2', 1200, 470, 'WIRE TRANSFER · PENDING', 34) +
  TX('f3', 160, 650, 120, 'Strange?<div class="strike" id="f3s"></div>', 'color:#9dbccd') + TX('f4', 160, 790, 150, 'She looks <span style="color:#ff6b3d">normal</span>'),
  (t, w, s) => {
    pop('f0', t, s + .03, .3); ['check', 'abroad', 'coming'].forEach((k, i) => { slideX('f0r' + i, t, w(k) - .3, .3, -40); sfx('f0r' + i, { t: w(k) - .3, fx: 'tick' }); });
    pop('f1', t, w('wire') - .3, .35); const hand = $('f1').querySelector('line:nth-of-type(2)'); if (hand) hand.setAttribute('transform', `rotate(${(t - s) * 90} 80 80)`);
    pop('f2', t, w('coming') - .2, .3, 20); $('f2').style.color = Math.floor(t * 2) % 2 ? '#ff6b3d' : '#e6f1f6';
    pop('f3', t, w('strange') - .3, .3); strike('f3s', t, w('normal') - .1);
    glt('f4', t, w('normal') - .5); sfx('f4', { t: w('normal') - .5, fx: 'thump', g: .5 });
  });
// 6 the foundation
scene(CH('g0', 160, 170, '// The plan') + TX('g1', 150, 210, 110, 'The Anna Delvey <span style="color:#ff6b3d">Foundation</span>') +
  ROW('g2', 'Arts center', 160, 400) + ROW('g3', 'Members club', 160, 530) + ROW('g4', 'Modeled on Soho House', 160, 660, false, 56) +
  RING('g5', 920, 420, '#ff6b3d', 'STORIES') + ICO('g6', 1330, 330, I.landmark(400)) + LBL('g7', 1250, 880, '281 PARK AVENUE SOUTH', 40),
  (t, w, s) => {
    pop('g0', t, s + .03); glt('g1', t, w('foundation') - .5);
    tk('g2', t, w('arts')); tk('g3', t, w('members')); tk('g4', t, w('soho'));
    pop('g6', t, w('six') - .4, .4, 80); const ws = [...$('g6').querySelectorAll('.lmw')]; ws.forEach((r, i) => { r.style.opacity = p(t, w('six') + Math.floor(i / 5) * .12, .15) * .85; });
    pop('g5', t, w('six') - .3, .3); ringSet('g5', t, w('six'), .8, 6, 6);
    pop('g7', t, w('eighty') - .4, .3, 20); sfx('g7', { t: w('eighty') - .4, fx: 'tick' });
  });
// 7 no problem
scene(PL('h0', 160, 190, 900, 250, "ARCHITECT'S ESTIMATE · TESTIMONY", '$30M–$40M', '#ff6b3d', 130) +
  Q('h1', 160, 500, 900, 300, 'HER ANSWER, HE TESTIFIED') +
  DOC('h2', 1100, 190, 680, 470, 'LEASE · PARK AVE S.', 'RECON.', [['TENANT ', 'h2a', 1], ['STATUS ', 'h2b', 1], ['CLAIM  ', 'h2c', 1]]) +
  ST('h3', 1160, 720, 'No funding yet', 70),
  (t, w, s) => {
    pop('h0', t, s + .03, .35); sfx('h0', { t: s + .03, fx: 'thump', g: .5 });
    pop('h1', t, w('answer') - .3, .3); ty('h1t', t, w('no') - .05, w('problem') + .3, '"No problem."');
    pop('h2', t, w('lease') - .4, .4, 60); ty('h2a', t, w('lease'), w('lease') + .6, 'A. DELVEY'); ty('h2b', t, w('owners') - .3, w('owners') + .4, 'NEGOTIATED');
    ty('h2c', t, w('friends'), w('hers') + .2, '"IT\'S MINE"'); stp('h3', t, w('hers') + .3, -6);
  });
// 8 the loan
scene(CH('i0', 160, 170, '// November 2016') + BIGN('i1', 160, 230, 'LOAN REQUEST', '#ff6b3d', 150, 900) +
  DOC('i2', 1120, 180, 660, 400, 'LETTER OF CREDIT', 'CLAIMED', [['FROM   ', 'i2a', 1], ['BACKS  ', 'i2b', 1]]) +
  TILE('i3', 160, 580, 560, 360, `<div style="display:flex;gap:6px">${I.paper(110)}${I.paper(110, 5)}${I.paper(110)}</div>`, 'Bank statements') + ST('i4', 260, 760, 'Bogus', 110) +
  SRC('i5', "\"BOGUS\": THE PROSECUTION'S WORD AT TRIAL (AP, MARCH 2019)", 960),
  (t, w, s) => {
    pop('i0', t, s + .03); pop('i1', t, w('twenty') - .3, .3); cnt('i1n', t, w('twenty'), 1, 0, 22000000, fmt);
    pop('i2', t, w('letter') - .3, .4, 60); ty('i2a', t, w('swiss') - .2, w('bank', 0) + .3, 'A SWISS BANK'); ty('i2b', t, w('swiss') + .3, w('swiss') + 1.1, '$22,000,000');
    pop('i3', t, w('statements') - .4, .35, 70); stp('i4', t, w('bogus') - .1, -9); pop('i5', t, w('bogus'), .3, 10);
  });
// 9 the first bank
scene(TILE('j0', 160, 190, 440, 520, I.bank(220), 'Bank #1', 'LOAN REVIEW') + ST('j1', 190, 560, 'Declined', 80) +
  ARW('j2', 640, 450, 740, 450) + BIGN('j3', 780, 190, 'BUT IT GIVES HER · CREDIT LINE', '#ff6b3d', 150, 980) +
  P('j4', 780, 540, 980, 300, `<div class="lbl26" style="position:absolute;left:40px;top:28px;color:#ff6b3d">INCOMING WIRE · RECONSTRUCTION</div><div class="abs anton" id="j4t" style="left:40px;top:100px;font-size:100px;white-space:nowrap"></div>`) +
  MO('j5', 160, 760, 30, 'COULD NOT TRACE HER WEALTH', 'color:#9dbccd'),
  (t, w, s) => {
    pop('j0', t, s + .03, .35, 70); stp('j1', t, w('no') - .1, -8); pop('j5', t, w('wealth') - .4, .3, 10);
    draw('j2', t, w('surprising') - .2); pop('j3', t, w('gives') - .2, .3); cnt('j3n', t, w('one') - .1, .9, 0, 100000, fmt);
    pop('j4', t, w('wire') - .3, .3, 40);
    const tn = w('never'); if (t < tn) { ty('j4t', t, w('wire'), w('wire') + .6, 'PENDING...'); $('j4t').style.color = '#e6f1f6'; } else { $('j4t').textContent = 'NEVER ARRIVES'; $('j4t').style.color = '#ff3b47'; rgb('j4t', t < tn + .3 ? 10 : 0); sfx('j4t', { t: tn, fx: 'thump' }); }
  });
// 10 Fortress
scene(TILE('k0', 160, 190, 420, 430, I.office(180), 'A top law firm', 'THE REFERRAL') + ARW('k1', 600, 400, 680, 400) +
  TILE('k2', 700, 190, 420, 430, I.bank(190), 'Fortress', 'INVESTMENT GROUP') +
  P('k3', 1160, 190, 600, 430, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff6b3d">LAWYER'S EMAIL · TRIAL EVIDENCE</div><div class="abs" style="left:36px;top:80px">${I.mail(110)}</div><div class="abs mono" id="k3t" style="left:36px;top:180px;right:30px;font-size:46px;line-height:1.3"></div>`) +
  BIGN('k4', 160, 670, 'JANUARY 2017 · GOOD-FAITH DEPOSIT ASKED', '#ff6b3d', 140, 1100) + LBL('k5', 1300, 720, 'AT TRIAL:', 34, 'color:#9dbccd') + TX('k6', 1300, 790, 84, '"An easy loan"', 'color:#7fd6ff'),
  (t, w, s) => {
    pop('k0', t, s + .03, .35, 70); draw('k1', t, w('refers') - .1); pop('k2', t, w('fortress') - .3, .35, 70);
    pop('k3', t, w('emails') - .3, .35); ty('k3t', t, w('assets') - .1, w('us') + .3, 'assets "located outside the US"');
    pop('k4', t, w('january') - .3, .3); pop('k5', t, w('testified') - .2, .3, 20); glt('k6', t, w('easy') - .2); cnt('k4n', t, w('one') - .1, .9, 0, 100000, fmt);
  });
// 11 loan for a loan
scene(TILE('l0', 160, 220, 440, 440, I.bank(200), 'Bank #1', '$100K CREDIT LINE') + ARW('l1', 620, 440, 720, 440, '#ff6b3d') +
  TILE('l2', 740, 220, 440, 440, I.person(200), 'Anna') + ARW('l3', 1200, 440, 1300, 440, '#ff6b3d') +
  TILE('l4', 1320, 220, 440, 440, I.bank(200), 'Fortress', 'THE DEPOSIT') + ST('l5', 1500, 650, 'Paid', 70) +
  TX('l6', 160, 810, 110, 'A loan to qualify for <span style="color:#ff6b3d">a loan</span>'),
  (t, w, s) => {
    pop('l4', t, s + .03, .35); stp('l5', t, w('pays') - .1, -8);
    pop('l0', t, w('bank') - .3, .35, 70); draw('l1', t, w('credit') - .2); pop('l2', t, w('credit'), .35, 70); draw('l3', t, w('credit') + .4);
    glt('l6', t, w('one') - .2); sfx('l6', { t: w('one') - .2, fx: 'thump', g: .6 });
  });
// 12 background checks
scene(CH('m0', 160, 170, '// Fortress checks her out') + ROW('m1', 'Background firm #1', 160, 220) + ROW('m2', 'Background firm #2', 160, 350) + ROW('m3', 'Concerns', 160, 480, true) +
  P('m4', 1000, 190, 760, 420, `<div class="lbl26" style="position:absolute;left:40px;top:28px;color:#ff6b3d">MEETING REQUEST</div><div class="abs anton" style="left:40px;top:80px;font-size:70px">Her banker</div><div class="abs anton" style="left:40px;top:165px;font-size:70px;color:#7fd6ff">Switzerland</div><div class="abs anton" id="m4n" style="left:40px;top:260px;font-size:100px;color:#ff6b3d">Confirm €60M</div>`) +
  ST('m5', 1180, 650, 'She backs out', 76) + TX('m6', 160, 700, 170, 'Deal: <span style="color:#ff3b47">dead</span>'),
  (t, w, s) => {
    pop('m0', t, s + .03); tk('m1', t, w('two') - .1); tk('m2', t, w('firms')); tk('m3', t, w('concerns'), true);
    pop('m4', t, w('meet') - .3, .4, 60); stp('m5', t, w('backs') - .1, -7);
    glt('m6', t, w('dead') - .4); sfx('m6', { t: w('dead') - .4, fx: 'thump' }); if (t > w('dead')) $('stage').style.filter = 'none';
  });
// 13 the 55,000
scene(BIGN('n0', 160, 190, 'OF THE $100,000 · BACK WITH HER', '#ff6b3d', 150, 900) + MO('n1', 160, 470, 26, 'ABOUT · ACCORDING TO PROSECUTORS', 'color:#9dbccd') +
  P('n2', 1120, 190, 640, 560, `<div class="lbl26" style="position:absolute;left:40px;top:28px">BALANCE · ABOUT ONE MONTH</div><div class="abs anton" id="n2n" style="left:40px;top:90px;font-size:130px">$55,000</div><div class="abs" style="left:40px;top:280px;width:560px;height:40px;background:#1b3447;border-radius:20px"><div id="n2b" style="width:100%;height:100%;background:#ff6b3d;border-radius:20px"></div></div><div class="abs mono" id="n2d" style="left:40px;top:360px;font-size:44px;letter-spacing:3px"></div>`) +
  ST('n3', 180, 620, 'Personal expenses', 80),
  (t, w, s) => {
    pop('n0', t, s + .03, .3); cnt('n0n', t, w('fifty') - .1, .9, 0, 55000, fmt); pop('n1', t, w('prosecutors') - .3, .3, 10);
    pop('n2', t, w('month') - .5, .35); const a = w('spent') - .2, k = eo(p(t, a, 2.6)); $('n2n').textContent = fmt(55000 * (1 - k)); $('n2b').style.width = (100 * (1 - k)) + '%'; sfx('n2n', { t: a, fx: 'rattle', d: 2.6 });
    $('n2d').textContent = 'DAY ' + Math.max(1, Math.round(30 * k)) + ' / 30'; $('n2n').style.color = k > .95 ? '#ff3b47' : '#e6f1f6';
    stp('n3', t, w('personal') - .1, -6);
  });
// 14 legal fees
scene(TILE('o0', 160, 190, 360, 320, I.gavel(170), 'Law firm 1') + TILE('o1', 560, 190, 360, 320, I.gavel(170), 'Law firm 2') + TILE('o2', 960, 190, 360, 320, I.gavel(170), 'Law firm 3') +
  BIGN('o3', 160, 580, 'UNPAID LEGAL FEES · REPORTED, ABOUT', '#ff3b47', 150, 960) +
  TX('o4', 1180, 600, 80, 'On paper: <span style="color:#7fd6ff">millions</span>') + TX('o5', 1180, 760, 80, 'Reality: <span style="color:#ff3b47">no time</span>'),
  (t, w, s) => {
    pop('o0', t, w('three') - .2, .35, 70); pop('o1', t, w('three') + .1, .35, 70); pop('o2', t, w('three') + .4, .35, 70);
    pop('o3', t, w('unpaid') - .3, .3); cnt('o3n', t, w('two') - .1, 1, 0, 250000, fmt);
    glt('o4', t, w('paper') - .3); glt('o5', t, w('reality') - .2); sfx('o5', { t: w('reality') - .2, fx: 'thump', g: .5 });
  });
// 15 the jet
scene(CH('p0', 160, 170, '// May 2017 · a charter app') + PH('p1', 1640, 150, 120) +
  SVG(`<path d="M1520 560 Q980 160 420 560" fill="none" stroke="#2b4558" stroke-width="6" stroke-dasharray="16 14"/>` + LINE('p2', 'M1520 560 Q980 160 420 560', '#ff6b3d', 8) + DOT('p3', [1520, 560]) + DOT('p4', [420, 560], '#7fd6ff')) +
  LBL('p5', 1340, 590, 'NEW JERSEY', 40) + LBL('p6', 260, 590, 'OMAHA, NEBRASKA', 40) + ICO('p7', 0, 0, I.plane(120, 0)) + LBL('p8', 830, 270, '+ RETURN FLIGHT', 32) +
  BIGN('p9', 560, 680, 'THE BILL', '#ff6b3d', 140, 800) + SRC('p10', 'REPORTED PURPOSE: BERKSHIRE HATHAWAY ANNUAL SHAREHOLDERS MEETING', 990),
  (t, w, s) => {
    pop('p0', t, s + .03); pop('p1', t, w('app') - .3, .3, 40); pop('p5', t, w('jersey') - .3, .3, 20);
    const a = w('jersey'), d = w('omaha') + .9 - a; drawP('p2', t, a, d); pop('p6', t, w('omaha') - .2, .3, 20);
    const k = eo(p(t, a, d)), q = (u, A, Bq, C) => (1 - u) * (1 - u) * A + 2 * (1 - u) * u * Bq + u * u * C;
    const x = q(k, 1520, 980, 420), y = q(k, 560, 160, 560), dx = q(Math.min(1, k + .01), 1520, 980, 420) - x, dy = q(Math.min(1, k + .01), 560, 160, 560) - y;
    const pl = $('p7'); pl.style.left = (x - 60) + 'px'; pl.style.top = (y - 60) + 'px'; pl.style.opacity = t > a - .2 ? 1 : 0; pl.style.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI + 90}deg)`; sfx('p7', { t: a, fx: 'whoosh' });
    pop('p8', t, w('back') - .2, .3, 20); pop('p9', t, w('bill') - .3, .3); cnt('p9n', t, w('thirty') - .1, 1.2, 0, 35390, fmt); pop('p10', t, w('berkshire') - .3, .3, 10);
  });
// 16 the excuses
scene(CH('q0', 160, 170, '// The charter company') + ROW('q1', 'Usually: pay first', 160, 220, false, 60) + ROW('q2', 'The boss vouched for her', 160, 350, false, 60) + ROW('q3', 'Payment', 160, 480, true, 60) +
  LOG('q4', 1060, 190, 700, ['RE: INVOICE', 'RE: RE: INVOICE', 'LOCKED OUT OF GMAIL'], 'HER EMAILS · RECONSTRUCTION') +
  ST('q5', 180, 700, 'August 2017: authorities', 76),
  (t, w, s) => {
    pop('q0', t, s + .03); tk('q1', t, w('first')); tk('q2', t, w('vouched')); tk('q3', t, w('never'), true);
    pop('q4', t, w('emails') - .3, .35); ['emails', 'pile', 'locked'].forEach((k, i) => { slideX('q4r' + i, t, w(k) - .1, .3, -40); sfx('q4r' + i, { t: w(k) - .1, fx: 'tick' }); });
    $('q4r2').style.color = '#ff6b3d'; stp('q5', t, w('august') - .1, -5);
  });
// 17 Marrakesh
scene(CH('r0', 160, 170, '// May 2017 · Marrakesh') + TILE('r1', 160, 240, 500, 460, I.villa(300), 'Private villa', 'LUXURY HOTEL') +
  ROW('r2', 'All expenses paid', 720, 240, false, 60) + BIGN('r3', 720, 400, 'PER NIGHT · ABOUT', '#ff6b3d', 150, 680) +
  TILE('r4', 1440, 240, 340, 640, I.magazine(170), 'Rachel<br>Williams', 'PHOTO EDITOR<br>VANITY FAIR') + MO('r5', 720, 720, 30, 'A TRIP FOR FOUR', 'color:#9dbccd'),
  (t, w, s) => {
    pop('r0', t, s + .03); tk('r2', t, w('all') - .1); pop('r5', t, w('friends') - .2, .3, 10);
    pop('r1', t, w('villa') - .3, .35, 70); pop('r3', t, w('seven') - .3, .3); cnt('r3n', t, w('seven') - .1, .8, 0, 7000, fmt);
    pop('r4', t, w('rachel') - .3, .4, 70);
  });
// 18 declined
scene(ICO('u0', 160, 220, I.card(420)) + ST('u1', 200, 340, 'Declined', 90) + MO('u2', 160, 520, 28, 'AS WILLIAMS TESTIFIED', 'color:#9dbccd') +
  BIGN('u3', 700, 190, "CHARGED TO WILLIAMS'S OWN CARDS · ABOUT", '#ff3b47', 150, 1060) +
  Q('u4', 700, 530, 1060, 300, 'RACHEL WILLIAMS · VANITY FAIR, THEN A BOOK') + ICO('u5', 160, 620, I.magazine(220)),
  (t, w, s) => {
    pop('u0', t, s + .03, .35); stp('u1', t, w('declined') - .1, -10); pop('u2', t, w('testified') - .2, .3, 10);
    pop('u3', t, w('ends') - .3, .3); cnt('u3n', t, w('sixty') - .1, 1, 0, 62000, fmt);
    pop('u5', t, w('wrote') - .2, .35, 60); pop('u4', t, w('vanity') - .3, .3); ty('u4t', t, w('magic') - .6, w('trick') + .3, '"It was a magic trick."');
  });
// 19 the aunt
scene(CH('v0', 160, 170, '// July 2017 · a Manhattan hotel') + ST('v1', 1100, 790, 'Large bill', 70) +
  Q('v2', 160, 260, 1600, 470, 'HER WORDS TO A POLICE OFFICER · COURT DOCUMENTS, AS REPORTED BY AP') +
  ICO('v3', 1560, 760, I.paper(150)),
  (t, w, s) => {
    pop('v0', t, s + .03); stp('v1', t, w('bill') - .1, -6); pop('v2', t, w('police') - .3, .35);
    ty('v2t', t, w('money') - .7, w('pay') + .3, '"I have no money and no credit cards. I\'m waiting for my aunt from Germany. She\'s going to pay."');
    $('v2t').style.fontSize = '66px'; pop('v3', t, w('aunt') - .2, .35, 60);
  });
// 20 arrest + plea
scene(ROW('w0', 'The aunt pays', 160, 180, true, 64) + TX('w1', 160, 330, 120, 'October 2017') + ST('w2', 900, 340, 'Arrested', 90) +
  TILE('w3', 160, 540, 460, 400, I.bars(200), 'Rikers Island', 'HELD WITHOUT BAIL') +
  DOC('w4', 680, 540, 1080, 400, 'PLEA OFFER', 'AS REPORTED', [['OFFER  ', 'w4a', 1], ['ANSWER ', 'w4b', 1]]) + ST('w5', 1380, 760, 'Rejected', 80) + MO('w6', 680, 970, 30, 'ABOUT 17 MONTHS AT RIKERS BEFORE TRIAL', 'color:#ff6b3d'),
  (t, w, s) => {
    tk('w0', t, w('aunt'), true); pop('w1', t, w('october') - .3, .3); stp('w2', t, w('arrested') - .1, -8);
    pop('w3', t, w('rikers') - .3, .35, 70); pop('w4', t, w('plea') - .3, .35, 60);
    ty('w4a', t, w('little') - .2, w('year') + .3, 'AS LITTLE AS 1 YEAR'); ty('w4b', t, w('turns') - .2, w('turns') + .3, 'NO'); stp('w5', t, w('down') - .05, -7); pop('w6', t, w('half') - .3, .3, 10);
  });
// 21 the trial
scene(CH('x0', 160, 170, '// March 2019 · the trial') + TILE('x1', 160, 240, 440, 480, I.hanger(220), 'Outfits', 'BY A HIRED STYLIST') +
  ROW('x2', 'Defense: no intent', 680, 240, false, 60) + Q('x3', 680, 400, 1100, 360, 'HER LAWYER · OPENING STATEMENT') + TX('x4', 680, 810, 90, 'Tabloids: <span style="color:#ff6b3d">the Soho Grifter</span>'),
  (t, w, s) => {
    pop('x0', t, s + .03); pop('x1', t, w('outfits') - .3, .35, 70); tk('x2', t, w('never'));
    pop('x3', t, w('summary') - .3, .3); ty('x3t', t, w('anna') - .1, w('make') + .3, '"Anna had to fake it until she could make it."'); glt('x4', t, w('soho') - .4); sfx('x4', { t: w('soho') - .4, fx: 'thump', g: .5 });
  });
// 22 verdict
scene(CH('y0', 160, 170, '// April 25, 2019 · the verdict') + RING('y1', 160, 260, '#ff3b47', 'GUILTY · COUNTS') +
  ROW('y2', '3 × Grand larceny', 540, 230, false, 58) + ROW('y3', '4 × Theft of services', 540, 360, false, 58) + ROW('y4', '1 × Attempted grand larceny', 540, 490, false, 58) +
  RING('y5', 1500, 260, '#7fd6ff', 'ACQUITTED · COUNTS') + TX('y6', 160, 720, 130, 'But not <span style="color:#7fd6ff">everything</span>') + MO('y7', 160, 650, 30, 'MANHATTAN D.A.: "REAL WHITE-COLLAR FELONIES"', 'color:#ff6b3d'),
  (t, w, s) => {
    pop('y0', t, s + .03); pop('y1', t, w('guilty') - .3, .3); ringSet('y1', t, w('eight') - .1, .8, 8, 10);
    tk('y2', t, w('three')); tk('y3', t, w('four')); tk('y4', t, w('one'));
    pop('y7', t, w('district') - .3, .3, 10); if (t > w('acquitted') - .3) dim(['y7'], t, w('acquitted') - .3, .3); pop('y5', t, w('acquitted') - .3, .3); ringSet('y5', t, w('acquitted'), .6, 2, 10); glt('y6', t, w('acquitted') - .2);
  });
// 23 not guilty: the villa
scene(P('z0', 160, 190, 780, 290, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#7fd6ff">ACQUITTED · COUNT 1</div><div class="abs anton" style="left:36px;top:90px;font-size:64px;line-height:1.1">2nd attempted larceny<br>· the big loan</div>`) +
  P('z1', 980, 190, 780, 290, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#7fd6ff">ACQUITTED · COUNT 2</div><div class="abs anton" style="left:36px;top:90px;font-size:80px;line-height:1.1">The Morocco trip</div><div class="abs mono" style="left:36px;top:200px;font-size:32px;color:#9dbccd">RACHEL WILLIAMS'S CHARGE</div>`) +
  BIGN('z2', 160, 560, 'THE VILLA BILL', '#e6f1f6', 150, 760) + ST('z3', 1000, 600, 'Not a crime', 100) + MO('z4', 1000, 800, 30, '...IN THE EYES OF THAT JURY', 'color:#9dbccd'),
  (t, w, s) => {
    pop('z0', t, s + .03, .35, 60); pop('z1', t, w('morocco') - .3, .35, 60);
    pop('z2', t, w('sixty') - .3, .3); cnt('z2n', t, w('sixty') - .1, .9, 0, 62000, fmt);
    stp('z3', t, w('crime') - .1, -7); pop('z4', t, w('eyes') - .2, .3, 10);
  });
// 24 sentence
scene(TILE('ab0', 160, 190, 460, 470, I.gavel(220), 'Judge Diane Kiesel', 'MAY 9, 2019') +
  P('ab1', 680, 190, 1080, 270, `<div class="lbl26" style="position:absolute;left:36px;top:24px">SENTENCE · STATE PRISON</div><div class="abs anton" id="ab1t" style="left:36px;top:66px;font-size:150px;color:#ff6b3d;line-height:1"></div>`) +
  Q('ab2', 680, 490, 1080, 270, 'THE JUDGE') + MO('ab4', 160, 690, 26, 'PROSECUTORS: "NOT A CENT"', 'color:#ff6b3d') + Q('ab3', 160, 790, 1600, 190, 'ANNA SOROKIN · TO THE COURT'),
  (t, w, s) => {
    pop('ab0', t, s + .03, .35, 70); pop('ab1', t, w('sentences') - .3, .3); ty('ab1t', t, w('four') - .1, w('twelve') + .2, '4–12 YEARS'); sfx('ab1', { t: w('twelve') + .2, fx: 'thump' });
    pop('ab2', t, w('stunned') - .4, .3); ty('ab2t', t, w('stunned') - .1, w('deception') + .3, '"stunned by the depth of the defendant\'s deception"');
    pop('ab4', t, w('cent') - .4, .3, 10); pop('ab3', t, w('apologize') - .6, .3); ty('ab3t', t, w('apologize') - .3, w('made') + .3, '"I apologize for the mistakes I made."');
    $('ab2t').style.fontSize = '50px'; $('ab3t').style.fontSize = '54px';
  });
// 25 the strange math
scene(CH('ac0', 160, 170, '// The strange math') +
  BAR('ac1', 300, 380, 240, 520, '#9dbccd') + BAR('ac2', 700, 280, 240, 620, '#ff6b3d') + `<div class="abs" style="left:220px;top:900px;width:840px;height:6px;background:#2b4558"></div>` +
  TX('ac3', 260, 300, 70, '$0') + TX('ac4', 660, 200, 70, '$0', 'color:#ff6b3d') +
  MO('ac5', 230, 925, 26, 'TAKEN · PROSECUTORS', 'color:#9dbccd') + MO('ac6', 640, 925, 26, 'NETFLIX DEAL · REPORTED', 'color:#ff6b3d') +
  TILE('ac7', 1200, 200, 560, 440, I.film(220), 'Her life story', 'RIGHTS SOLD FROM PRISON') + ST('ac8', 1180, 720, 'More than she took', 64) + TX('ac9', 1200, 860, 80, '+ about <span style="color:#ff6b3d">$45,000</span>'),
  (t, w, s) => {
    pop('ac0', t, s + .03); pop('ac7', t, w('netflix') - .3, .35, 70);
    const a2 = w('three') - .1; grow('ac2', t, a2, 1); pop('ac4', t, a2, .2, 10); $('ac4').textContent = fmt(320000 * eo(p(t, a2, 1))); pop('ac6', t, a2, .3, 10);
    const a1 = w('two') - .1; grow('ac1', t, a1, 1); pop('ac3', t, a1, .2, 10); $('ac3').textContent = fmt(275000 * eo(p(t, a1, 1))); pop('ac5', t, a1, .3, 10);
    stp('ac8', t, w('more') - .1, -6); glt('ac9', t, w('forty') - .3);
  });
// 26 parole
scene(DOC('ad0', 160, 170, 1000, 330, 'NEW YORK LAW · CRIME-STORY MONEY', 'SUMMARY', [['RULE  ', 'ad0a', 1]]) +
  ROW('ad1', 'Restitution', 160, 560) + ROW('ad2', 'Fines', 160, 690) + ROW('ad3', 'Legal fees', 160, 820) + MO('ad4', 640, 600, 26, 'WHERE MUCH OF IT WENT · REPORTED', 'color:#9dbccd') +
  TX('ad5', 1240, 200, 120, 'Early 2021') + RING('ad6', 1360, 380, '#7fd6ff', 'YEARS BEHIND BARS') + ST('ad7', 1240, 760, 'Paroled', 96),
  (t, w, s) => {
    pop('ad0', t, s + .03, .35, 60); ty('ad0a', t, w('held') - .3, w('victims') + .3, 'CAN BE HELD FOR VICTIMS');
    tk('ad1', t, w('restitution')); tk('ad2', t, w('fines')); tk('ad3', t, w('legal')); pop('ad4', t, w('reports') - .2, .3, 10);
    pop('ad5', t, w('early') - .3, .3); pop('ad6', t, w('nearly') - .3, .3); ringSet('ad6', t, w('nearly'), .8, 4, 4); $('ad6n').textContent = t > w('nearly') + .8 ? '~4' : $('ad6n').textContent;
    stp('ad7', t, w('parole') - .1, -7);
  });
// 27 ICE
scene(CH('ae0', 160, 170, '// March 2021') + TX('ae1', 160, 210, 120, 'Six weeks later') +
  DOC('ae2', 160, 400, 900, 430, 'IMMIGRATION CASE', 'AS REPORTED', [['REASON ', 'ae2a', 1], ['ENTRY  ', 'ae2c', 1], ['HELD   ', 'ae2b', 1]]) +
  RING('ae3', 1300, 200, '#ff3b47', 'MONTHS DETAINED') +
  P('ae4', 1120, 600, 660, 330, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff6b3d">OCTOBER 2022 · HOUSE ARREST</div><div class="abs anton" id="ae4a" style="left:36px;top:90px;font-size:80px">$10,000 bond</div><div class="abs" id="ae4b" style="left:36px;top:200px;display:flex;align-items:center;gap:20px">${I.monitor(120)}<span class="anton" style="font-size:64px">Ankle monitor</span></div>`),
  (t, w, s) => {
    pop('ae0', t, s + .03); glt('ae1', t, s + .05); pop('ae2', t, w('immigration') - .3, .35, 60);
    ty('ae2a', t, w('overstayed') - .3, w('visa') + .3, 'VISA OVERSTAY'); ty('ae2c', t, w('tourist') - .3, w('expired') + .2, 'TOURIST VISA, 2017'); ty('ae2b', t, w('seventeen') - .1, w('months') + .3, '~17 MONTHS');
    pop('ae3', t, w('seventeen') - .3, .3); ringSet('ae3', t, w('seventeen'), .9, 17, 17);
    pop('ae4', t, w('october') - .3, .35, 50); pop('ae4a', t, w('ten') - .2, .3, 20); pop('ae4b', t, w('ankle') - .2, .3, 20);
  });
// 28 timeline to now
scene(CH('af0', 160, 170, '// Since then') +
  SVG(`<line x1="200" y1="600" x2="1720" y2="600" stroke="#2b4558" stroke-width="6"/>` + LINE('af1', 'M200 600 H1720', '#ff6b3d', 6) + DOT('af2', [380, 600]) + DOT('af3', [960, 600]) + DOT('af4', [1540, 600], '#ff3b47') + `<circle id="af5" cx="1540" cy="600" r="0" fill="none" stroke="#ff3b47" stroke-width="5"/>`) +
  ICO('af6', 280, 300, I.screen(200)) + TX('af7', 200, 660, 64, 'The series', '') + MO('af8', 200, 750, 34, '2022', 'color:#9dbccd') +
  ICO('af9', 860, 300, I.monitor(200)) + TX('af10', 760, 660, 64, 'A TV dance show') + MO('af11', 760, 750, 34, '2024 · MONITOR ON', 'color:#9dbccd') +
  ICO('af12', 1440, 280, I.qmark(200)) + TX('af13', 1320, 660, 64, 'Deportation fight', 'color:#ff3b47') + MO('af14', 1320, 750, 34, 'MID-2026 · NOT OVER', 'color:#9dbccd') +
  LBL('af15', 1320, 830, 'STILL IN NEW YORK', 40),
  (t, w, s) => {
    pop('af0', t, s + .03); drawP('af1', t, s + .1, B[28].dur * .8);
    pop('af6', t, w('series') - .3, .35, 50); pop('af7', t, w('series') - .2, .3, 20); pop('af8', t, w('series'), .3, 10);
    pop('af9', t, w('dance') - 1.2, .35, 50); pop('af10', t, w('dance') - .3, .3, 20); pop('af11', t, w('ankle') - .2, .3, 10);
    pop('af12', t, w('deportation') - .4, .35, 50); pop('af13', t, w('deportation') - .3, .3, 20); pop('af14', t, w('over') - .2, .3, 10); pulse('af5', t, w('over'));
    pop('af15', t, w('still', 1) - .2, .3, 20);
  });
// 29 the math, summed up
scene(PL('ag0', 410, 160, 1100, 240, 'TRIED FOR · NEVER GOT IT', '$22,000,000', '#9dbccd', 120) +
  PL('ag1', 410, 430, 1100, 240, 'TAKEN · BANKS, JET, HOTELS (PROSECUTORS)', '$275,000', '#e6f1f6', 120) +
  PL('ag2', 410, 700, 1100, 240, 'THE CHARACTER · NETFLIX DEAL (REPORTED)', '$320,000', '#ff6b3d', 120) + ST('ag3', 1120, 760, 'More', 90),
  (t, w, s) => {
    pop('ag0', t, w('tried') - .3, .35); strike('ag0x', t, w('never'));
    pop('ag1', t, w('banks') - .3, .35); pop('ag2', t, w('fake') - .3, .35); stp('ag3', t, w('more') - .1, -8);
    $('ag2').style.boxShadow = t > w('sold') ? `0 0 ${50 + 20 * Math.sin(t * 4)}px rgba(255,107,61,.5)` : '';
  });
// 30 ending
scene(TX('ah0', 0, 220, 120, 'Her lie was worth more', CEN) + TX('ah1', 0, 380, 200, 'as a story', CEN + ';color:#ff6b3d') + TX('ah2', 0, 640, 100, 'than as a scam', CEN + ';color:#9dbccd') +
  MO('ah3', 0, 800, 40, 'THE LOAN PAID WITH A LOAN · OR THE VILLA THAT WASN\'T A CRIME?', CEN) + MO('ah4', 0, 880, 34, 'TELL ME IN THE COMMENTS · SOURCES IN THE DESCRIPTION', CEN + ';color:#ff6b3d'),
  (t, w, s) => {
    pop('ah0', t, s + .03, .35);
    const ts = w('story') - .15; const k = p(t, ts, .3); $('ah1').style.opacity = k; $('ah1').style.transform = `scale(${1.25 - .25 * eo(k)})`;
    rgb('ah1', t > ts && t < ts + .35 ? 14 * (1 - (t - ts) / .35) : 0); if (t > ts && t < ts + .2) $('flash').style.opacity = .35; sfx('ah1', { t: ts, fx: 'thump' });
    pop('ah2', t, w('scam') - .3, .3, 20);
    pop('ah3', t, w('which') - .2, .35, 20); pop('ah4', t, w('comments') - .3, .35, 20);
    if (t > w('which') - .3) dim(['ah0', 'ah2'], t, w('which') - .3, .35);
    const fo = p(t, DUR - .6, .6); $('stage').style.opacity = 1 - fo;
  });
