// 0 cold open
scene(CH('a0', 160, 170, '// April 2017 · The Bahamas') + BIGN('a1', 160, 230, 'PAID · UP TO', '#ff6b3d', 150, 700) +
  TILE('a2', 160, 560, 330, 360, I.plane(150, 90), 'Fly in', 'MIAMI → EXUMA') + TILE('a3', 530, 560, 330, 360, I.palm(230), '"Private island"') +
  ICO('a4', 960, 200, I.tent(420)) + ST('a5', 1010, 560, 'Disaster tents', 70) + ICO('a6', 1220, 640, I.foam(420)),
  (t, w, s) => {
    pop('a0', t, s + .03); pop('a1', t, w('paid') - .3, .3); cnt('a1n', t, w('twelve') - .1, .9, 0, 12000, fmt);
    pop('a2', t, w('fly') - .2, .35, 70); pop('a3', t, w('private') - .2, .35, 70);
    pop('a4', t, w('landed') - .2, .4); stp('a5', t, w('tents') - .05, -6);
    pop('a6', t, w('dinner') - .1, .4, 80); if (t > w('foam')) $('a6').style.transform += ` rotate(${Math.sin((t - w('foam')) * 6) * 2}deg)`;
  });
// 1 not the crime
scene(ICO('b0', 160, 230, I.foam(520)) + ST('b1', 180, 700, 'Not the crime', 80) +
  DOC('b2', 900, 180, 860, 560, 'U.S. v. McFARLAND · S.D.N.Y.', 'FEDERAL CASE', [['CASE   ', 'b2a', 1], ['CRIME  ', 'b2b', 1], ['WHERE  ', 'b2c', 1]]) +
  TX('b3', 900, 800, 96, 'The con was <span style="color:#ff6b3d">on paper</span>'),
  (t, w, s) => {
    pop('b0', t, s + .03, .4); pop('b2', t, w('federal') - .2, .4, 60);
    ty('b2a', t, w('federal'), w('federal') + .8, '17 Cr. 600'); ty('b2b', t, w('crime') - .2, w('crime') + .6, 'WIRE FRAUD');
    stp('b1', t, w('crime') - .1, -7); dim(['b0'], t, w('crime'), .4);
    ty('b2c', t, w('paper') - .3, w('paper') + .5, 'THE DOCUMENTS'); glt('b3', t, w('real') - .1);
  });
// 2 title
scene(CH('c0', 160, 170, '// This is the story of') + TX('c1', 150, 210, 170, '<span style="color:#ff6b3d">Fyre</span> Festival') +
  TILE('c2', 160, 480, 380, 420, I.phone(110), 'A viral ad') + TILE('c3', 580, 480, 380, 420, I.palm(240), 'A borrowed island') +
  TILE('c4', 1000, 480, 380, 420, I.lot(250), 'A gravel lot') + TILE('c5', 1420, 480, 380, 420, `<div class="anton" style="font-size:96px;line-height:1"><span style="color:#ff3b47">60</span> → <span style="color:#ff6b3d">2,500</span></div>`, 'On paper'),
  (t, w, s) => {
    pop('c0', t, s + .03); glt('c1', t, w('fyre') - .3);
    pop('c2', t, w('viral') - .2, .35, 70); pop('c3', t, w('borrowed') - .2, .35, 70); pop('c4', t, w('gravel') - .2, .35, 70); pop('c5', t, w('sixty') - .2, .35, 70);
  });
// 3 McFarland
scene(CH('d0', 160, 170, '// New York · 2016') + TILE('d1', 160, 240, 470, 620, I.person(250), 'Billy McFarland', 'AGE 24') +
  TILE('d2', 680, 240, 470, 300, I.card(230), 'Magnises', 'MEMBERS-ONLY CARD CLUB') +
  P('d3', 680, 580, 1080, 280, `<div class="lbl26" style="position:absolute;left:40px;top:28px;color:#ff6b3d">FYRE MEDIA · THE APP IDEA</div><div class="abs mono" style="left:40px;top:100px;font-size:54px;white-space:nowrap"><span id="d3t"></span><span class="caret" style="display:inline-block;width:4px;height:56px;background:#e6f1f6;vertical-align:middle;margin-left:4px"></span></div><div class="abs anton" id="d3b" style="left:40px;top:190px;font-size:56px;color:#7fd6ff">BOOKED IN A FEW TAPS</div>`) +
  `<div class="abs" id="d4" style="left:1260px;top:140px">${I.phone(190)}</div>`,
  (t, w, s) => {
    pop('d0', t, s + .03); pop('d1', t, w('billy') - .2, .35, 70); pop('d2', t, w('magnises') - .2, .35, 70);
    pop('d3', t, w('fyre') - .2, .35, 50); ty('d3t', t, w('idea'), w('artist') + .4, 'book a famous artist...'); pop('d3b', t, w('taps') - .3, .3, 20);
    pop('d4', t, w('app') - .2, .4, 60);
  });
// 4 Ja Rule + the promise
scene(TILE('e0', 160, 200, 470, 640, I.mic(240), 'Ja Rule', 'RAPPER · PARTNER') + CH('e1', 700, 200, '// The promise') +
  ROW('e2', 'Two weekends · the Exumas', 700, 250) + ROW('e3', 'Yachts', 700, 380) + ROW('e4', 'Villas', 700, 510) + ROW('e5', 'Gourmet food', 700, 640) + ROW('e6', 'Blink-182 · Migos', 700, 770) +
  ICO('e7', 1360, 340, I.yacht(380)),
  (t, w, s) => {
    pop('e0', t, s + .03, .4); pop('e1', t, w('festival') - .3);
    tk('e2', t, w('weekends')); tk('e3', t, w('yachts')); tk('e4', t, w('villas')); tk('e5', t, w('gourmet')); tk('e6', t, w('blink'));
    pop('e7', t, w('yachts') - .2, .4, 40);
  });
// 5 orange tile
scene(CH('f0', 160, 170, '// December 12, 2016 · same moment') + `<div id="f1">${[...Array(12)].map((_, i) => PH('f1p' + i, 160 + (i % 6) * 190, 240 + Math.floor(i / 6) * 300, 140)).join('')}</div>` +
  MO('f2', 160, 860, 60, '#FyreFestival', 'color:#ff6b3d') + BIGN('f3', 1340, 300, 'PAID · LAWSUIT CLAIM', '#ff6b3d', 150, 480) + MO('f4', 1340, 600, 28, 'PERSONALITIES', 'color:#9dbccd'),
  (t, w, s) => {
    pop('f0', t, s + .03); const a = w('wave') - .2;
    for (let i = 0; i < 12; i++) pop('f1p' + i, t, a + i * .09, .25, 50);
    sfx('f1', { t: a, fx: 'tick', g: .6 });
    pop('f2', t, w('hashtag') - .1, .3, 20);
    pop('f3', t, w('lawsuit') - .2, .3); cnt('f3n', t, w('four') - .1, .9, 0, 400, v => Math.round(v) + '+'); pop('f4', t, w('personalities') - .3, .3, 10);
  });
// 6 Jenner
scene(BIGN('g0', 160, 200, 'ONE POST · REPORTED PAY', '#ff6b3d', 150, 860) + PH('g1', 1180, 160, 220) +
  ROW('g2', 'Clearly labeled as an ad?', 160, 560, true, 60) + ST('g3', 180, 760, 'Settled: $90,000', 76),
  (t, w, s) => {
    pop('g0', t, s + .03); cnt('g0n', t, w('quarter') - .1, 1, 0, 250000, fmt); pop('g1', t, w('post') - .3, .4, 60);
    tk('g2', t, w('ads') - .1, true); stp('g3', t, w('ninety') - .1, -5);
  });
// 7 promo video
scene(P('h0', 160, 170, 900, 520, `<div class="abs" style="left:0;top:0;right:0;bottom:0;border-radius:20px;overflow:hidden;background:linear-gradient(180deg,#3fb6d6 0%,#7fe0e8 55%,#f1dfae 56%,#e9d39a 100%)"></div><div class="abs" style="left:520px;top:120px">${I.palm(330)}</div><div class="abs" style="left:60px;top:250px">${I.yacht(300)}</div><div class="abs" style="left:380px;top:180px"><svg width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r="66" fill="rgba(6,19,31,.6)"/><polygon points="55,40 55,100 102,70" fill="#fff"/></svg></div><div class="lbl26 abs" style="left:24px;bottom:16px;color:#06131f">PROMO VIDEO · RECONSTRUCTION</div>`) +
  Q('h1', 160, 730, 900, 230, 'THE AD · 2016') + ICO('h2', 1140, 200, I.ticket(600, 'DAY PASS · $500+')) + ICO('h3', 1140, 520, I.ticket(600, 'PACKAGE · $12,000')),
  (t, w, s) => {
    pop('h0', t, s + .03, .4); pop('h1', t, w('says') - .3, .3); ty('h1t', t, w('private') - .1, w('escobar') + .3, '"Once owned by Pablo Escobar"');
    pop('h2', t, w('day') - .2, .35, 60); pop('h3', t, w('packages') - .2, .35, 60);
    sfx('h2', { t: w('day') - .2, fx: 'tick' }); sfx('h3', { t: w('packages') - .2, fx: 'tick' });
  });
// 8 deal falls apart
scene(DOC('i0', 160, 170, 1100, 640, "ISLAND DEAL · OWNERS' CONDITION", 'RECONSTRUCTION', [['CONDITION', 'i0a', 1], ['THE VIDEO', 'i0b', 1], ['RESULT   ', 'i0c', 1]]) +
  ST('i1', 820, 600, 'Deal off', 96) + CLK('i2', 1340, 200) + MO('i3', 1350, 380, 28, 'MONTHS LEFT', 'color:#9dbccd'),
  (t, w, s) => {
    pop('i0', t, s + .03, .4); ty('i0a', t, w('condition'), w('promotion') + .2, 'NO ESCOBAR NAME');
    ty('i0b', t, w('video') - .1, w('anyway'), 'USED IT ANYWAY'); ty('i0c', t, w('falls') - .2, w('apart') + .3, 'DEAL CANCELLED');
    stp('i1', t, w('apart') - .05, -9); pop('i2', t, w('months') - .4, .3); ty('i2t', t, w('few') - .2, w('months') + .2, 'A FEW');
    pop('i3', t, w('months') - .2, .3, 10);
  });
// 9 Roker Point
scene(CH('j0', 160, 170, '// Roker Point · Great Exuma') + TILE('j1', 160, 240, 560, 560, I.palm(330), 'Private island?') +
  TILE('j2', 800, 240, 560, 560, I.lot(400), 'Gravel lot', 'NEAR A RESORT') + `<div class="abs" style="left:160px;top:240px;width:560px;height:560px"><div class="strike" id="j3" style="top:50%;height:16px"></div></div>` +
  P('j4', 1420, 300, 360, 380, `<div class="lbl26" style="position:absolute;left:30px;top:30px;color:#ff6b3d">MARKETING NAME</div><div class="abs anton" style="left:30px;top:110px;font-size:96px;line-height:1.05">"FYRE<br>CAY"</div>`),
  (t, w, s) => {
    pop('j0', t, s + .03); pop('j1', t, s + .1, .35, 60); pop('j2', t, w('gravel') - .4, .35, 60); strike('j3', t, w('not') - .05); dim(['j1'], t, w('not'), .45);
    pop('j4', t, w('marketing') - .2, .35, 40);
  });
// 10 shrinking plan
scene(CH('k0', 160, 170, '// Behind the scenes') + ROW('k1', 'Villas → tents', 160, 240) + ROW('k2', 'Permits', 160, 400, true) + ROW('k3', 'Warnings: postpone', 160, 560) +
  ICO('k4', 1180, 220, I.villa(300)) + ICO('k5', 1240, 470, I.tent(260)) + ST('k6', 160, 760, 'He kept going', 90),
  (t, w, s) => {
    pop('k0', t, s + .03); tk('k1', t, w('swapping')); pop('k4', t, w('villas') - .3, .3); dim(['k4'], t, w('tents'), .25); pop('k5', t, w('tents') - .1, .35, 60);
    tk('k2', t, w('permits'), true); tk('k3', t, w('warned')); stp('k6', t, w('kept') - .05, -5);
  });
// 11 money running out
scene(CH('l0', 160, 170, '// Where the court record begins') + TILE('l1', 160, 240, 520, 520, I.people(300), 'Investors', '2016 – 2017') +
  ARW('l2', 720, 500, 960, 500, '#ff6b3d') + TILE('l3', 1000, 240, 520, 520, I.bars(260), 'The numbers', 'SHOWN TO INVESTORS') +
  TX('l4', 160, 830, 110, 'Asking for <span style="color:#ff6b3d">millions</span>'),
  (t, w, s) => {
    pop('l0', t, w('court') - .3); pop('l1', t, w('investors') - .2, .35, 60); draw('l2', t, w('millions') - .2); glt('l4', t, w('asks') - .1);
    pop('l3', t, w('numbers') - .3, .35, 60);
  });
// 12 2,500 vs 60
scene(CH('m0', 160, 170, '// Talent bookings') + BIGN('m1', 160, 230, 'CLAIMED · ONE MONTH', '#e6f1f6', 150, 720) + BIGN('m2', 160, 580, 'REAL · THE ENTIRE YEAR', '#ff3b47', 150, 720) +
  SVG(`<line x1="1000" y1="880" x2="1780" y2="880" stroke="#2b4558" stroke-width="5"/>`) + BAR('m3', 1080, 230, 260, 650, '#e6f1f6') + BAR('m4', 1440, 864, 260, 16, '#ff3b47') +
  MO('m5', 1080, 900, 28, 'CLAIMED', 'color:#9dbccd') + MO('m6', 1440, 900, 28, 'REAL', 'color:#ff3b47') + ST('m7', 1120, 420, 'False', 120),
  (t, w, s) => {
    pop('m0', t, s + .03); pop('m1', t, w('documents') - .2); cnt('m1n', t, w('two') - .1, 1, 0, 2500, v => num(v) + '+');
    grow('m3', t, w('two'), 1); pop('m5', t, w('two'), .3, 10);
    pop('m2', t, w('entire') - .3); cnt('m2n', t, w('sixty') - .2, .5, 0, 60); grow('m4', t, w('sixty') - .1, .3); pop('m6', t, w('sixty'), .3, 10);
    stp('m7', t, w('sixty') + .5, -8);
  });
// 13 $57,443
scene(CH('n0', 160, 170, '// Fyre Media · real booking income') + BIGN('n1', 160, 230, 'MAY 2016 – APRIL 2017', '#ff6b3d', 170, 900) +
  `<div id="n2">${[0, 1, 2, 3, 4].map(i => ICO('n2t' + i, 160 + i * 330, 640, I.ticket(300, '$12,000'))).join('')}</div>` + MO('n3', 160, 830, 32, 'LESS THAN 5 TOP FESTIVAL PACKAGES', 'color:#9dbccd') +
  SRC('n4', 'SOURCE: U.S. ATTORNEY, S.D.N.Y. · OCT. 11, 2018'),
  (t, w, s) => {
    pop('n0', t, s + .03); pop('n1', t, s + .2); cnt('n1n', t, w('fifty') - .1, 1.6, 0, 57443, fmt);
    for (let i = 0; i < 5; i++) pop('n2t' + i, t, w('five') - .3 + i * .1, .25, 40); sfx('n2', { t: w('five') - .3, fx: 'tick' });
    pop('n3', t, w('packages') - .2, .3, 10); pop('n4', t, s + .8, .3, 10);
  });
// 14 altered statement + fake email
scene(DOC('o0', 160, 170, 760, 560, 'STOCK OWNERSHIP STATEMENT', 'RECONSTRUCTION', [['SHARES ', 'o0a', 1], ['VALUE  ', 'o0b', 1]]) + ST('o1', 300, 560, 'Altered', 90) +
  P('o2', 1000, 170, 760, 560, `<div class="abs" style="left:36px;top:30px">${I.mail(110)}</div><div class="lbl26 abs" style="left:170px;top:40px">FROM: "A BANKER"</div><div class="lbl26 abs" style="left:170px;top:82px;color:#ff6b3d">FAKE EMAIL · RECONSTRUCTION</div><div class="abs" id="o2t" style="left:36px;top:180px;right:36px;font-size:54px;line-height:1.25;font-weight:600"></div>`) +
  ST('o3', 1120, 610, 'Never approved', 76),
  (t, w, s) => {
    pop('o0', t, s + .03, .4); ty('o0a', t, w('altered') - .1, w('inflates') + .3, '█████ → ██████████'); ty('o0b', t, w('shares') - .1, w('public') + .2, 'INFLATED');
    stp('o1', t, w('inflates') - .05, -8);
    pop('o2', t, w('fake') - .2, .35, 50); ty('o2t', t, w('tells') - .1, w('coming') + .3, 'Your $3,000,000 loan is coming.');
    stp('o3', t, w('never') - .05, -6);
  });
// 15 insurance + 80 investors / $24M
scene(ROW('p0', 'Cancellation insurance', 160, 200, false, 64) + ST('p1', 180, 360, 'No policy signed', 76) +
  RING('p2', 220, 600, '#7fd6ff', 'INVESTORS · AT LEAST') + BIGN('p3', 760, 560, 'LOST · MORE THAN', '#ff3b47', 170, 900),
  (t, w, s) => {
    tk('p0', t, w('insurance')); stp('p1', t, w('no') - .05, -5);
    pop('p2', t, w('eighty') - .3); ringSet('p2', t, w('eighty') - .1, 1, 80, 80);
    pop('p3', t, w('lost') - .2); cnt('p3n', t, w('twenty') - .1, 1.2, 0, 24000000, fmt);
  });
// 16 ticket vendor
scene(CH('q0', 160, 170, '// Even a ticket company') + DOC('q1', 160, 230, 760, 420, 'INCOME STATEMENT', 'RECONSTRUCTION', [['STATUS ', 'q1a', 1]]) + ST('q2', 330, 470, 'False', 96) +
  BIGN('q3', 1000, 230, 'PAID IN ADVANCE', '#ff6b3d', 150, 780) + `<div id="q4">${[0, 1, 2].map(i => ICO('q4t' + i, 1000 + i * 260, 640, I.ticket(240, 'YEAR ' + (i + 1)))).join('')}</div>`,
  (t, w, s) => {
    pop('q0', t, s + .03); pop('q1', t, w('false') - .3, .35); ty('q1a', t, w('false') - .1, w('statement') + .3, 'SHOWN TO VENDOR'); stp('q2', t, w('statement') + .1, -7);
    pop('q3', t, w('pays') - .3); cnt('q3n', t, w('two') - .1, 1, 0, 2000000, fmt);
    for (let i = 0; i < 3; i++) pop('q4t' + i, t, w('three') - .2 + i * .15, .3, 40); sfx('q4', { t: w('three') - .2, fx: 'tick' });
  });
// 17 arrival
scene(CH('r0', 160, 170, '// April 27, 2017 · Exuma') + CLK('r1', 160, 230) + ICO('r2', 760, 160, I.plane(300, 90)) + ICO('r3', 1240, 180, I.rain(460)) +
  TILE('r4', 160, 560, 560, 380, I.lot(300), 'The gravel lot') + MO('r5', 760, 520, 36, 'MIAMI → EXUMA · CHARTER', 'color:#7fd6ff'),
  (t, w, s) => {
    pop('r0', t, s + .03); pop('r1', t, w('first') - .3, .3); ty('r1t', t, w('six') - .1, w('twenty') + .2, '06:20');
    const k = eo(p(t, w('flights') - .4, 1.2)); $('r2').style.opacity = k; $('r2').style.transform = `translateX(${(1 - k) * -500}px)`; sfx('r2', { t: w('flights') - .4, fx: 'whoosh', g: .5 });
    pop('r5', t, w('miami') - .2, .3, 10); pop('r3', t, w('rain') - .3, .4); $('r3').style.transform += ` translateY(${Math.sin(t * 3) * 6}px)`;
    pop('r4', t, w('driven') - .2, .35, 60);
  });
// 18 what they found
scene(ROW('s_0', 'Villas', 160, 180, true) + ROW('s_1', 'Disaster relief tents', 160, 320) + ICO('s_2', 1260, 150, I.tent(380)) +
  TILE('s_3', 160, 500, 520, 380, I.box(300), 'Luggage', 'DUMPED IN CONTAINERS') + TILE('s_4', 720, 500, 420, 380, I.lock(150), 'Lockers', 'NO LOCKS') +
  ST('s_5', 1220, 620, 'Blink-182: out', 72),
  (t, w, s) => {
    tk('s_0', t, w('villas'), true); tk('s_1', t, w('disaster')); pop('s_2', t, w('tents') - .2, .4, 60);
    pop('s_3', t, w('luggage') - .2, .35, 60); pop('s_4', t, w('lockers') - .2, .35, 60); stp('s_5', t, w('pulled') - .1, -6);
  });
// 19 viral photo
scene(`<div class="abs" id="t_0" style="left:160px;top:140px">${I.phone(430, '<rect x="24" y="56" width="112" height="120" fill="#0b1d2c"/>')}</div>` + ICO('t_1', 205, 290, I.foam(330)) +
  TX('t_2', 720, 240, 120, 'The most famous') + TX('t_3', 720, 380, 120, 'meal of <span style="color:#ff6b3d">2017</span>') +
  `<div id="t_4">${[0, 1, 2, 3, 4].map(i => ICO('t_4t' + i, 720 + i * 210, 640, I.tent(190))).join('')}</div>` + MO('t_5', 720, 830, 30, 'READY: SOME · NOT READY: MANY', 'color:#9dbccd'),
  (t, w, s) => {
    pop('t_0', t, s + .03, .4); pop('t_1', t, w('photo') - .1, .35, 30); glt('t_2', t, w('famous') - .4); glt('t_3', t, w('meal') - .2);
    for (let i = 0; i < 5; i++) { pop('t_4t' + i, t, w('night') - .2 + i * .1, .3, 40); if (i % 2) $('t_4t' + i).style.opacity *= .35; }
    sfx('t_4', { t: w('night') - .2, fx: 'tick' }); pop('t_5', t, w('ready') - .3, .3, 10);
  });
// 20 postponed / cancelled
scene(CH('u0', 160, 170, '// Friday morning') + Q('u1', 160, 230, 1100, 330, "ORGANIZERS' STATEMENT · APRIL 28, 2017") + ST('u2', 220, 640, 'Postponed', 96) + ST('u3', 700, 760, 'Cancelled', 96) +
  TILE('u4', 1320, 230, 440, 640, I.mic(200), '1 act played', 'LOCAL MUSICIANS'),
  (t, w, s) => {
    pop('u0', t, s + .03); pop('u1', t, w('organizers') - .3, .35); ty('u1t', t, w('physical') - .1, w('time') + .3, '"The physical infrastructure was not ready in time."');
    stp('u2', t, w('postponed') - .05, -7); stp('u3', t, w('cancelled') - .05, -4); pop('u4', t, w('only') - .2, .35, 60);
  });
// 21 ministry
scene(Q('v0', 160, 170, 1100, 330, 'BAHAMAS MINISTRY OF TOURISM · APRIL 2017') + BIGN('v1', 1320, 170, 'STAFF SENT', '#7fd6ff', 150, 440) +
  ROW('v2', 'Apologizes to travelers', 160, 580, false, 60) + ROW('v3', 'Learned of it from the ads', 160, 720, false, 60),
  (t, w, s) => {
    pop('v0', t, s + .03, .35); ty('v0t', t, w('extremely') - .1, w('disappointed') + .3, '"Extremely disappointed."');
    tk('v2', t, w('apologizes')); pop('v1', t, w('sends') - .3); cnt('v1n', t, w('thirty') - .1, .8, 0, 30, v => Math.round(v) + '+');
    tk('v3', t, w('ads') - .1);
  });
// 22 getting home
scene(LOG('w0', 160, 170, 900, ['EXUMA → MIAMI', 'STATUS: DELAYED', 'STATUS: DELAYED', 'STATUS: CANCELLED'], 'RETURN FLIGHT · RECONSTRUCTION') +
  ROW('w1', 'Food', 1160, 220, true) + ROW('w2', 'Water', 1160, 380, true) + ROW('w3', 'Air conditioning', 1160, 540, true, 56),
  (t, w, s) => {
    pop('w0', t, s + .03, .35); pop('w0r0', t, s + .3, .3, 10); pop('w0r1', t, w('delayed') - .1, .3, 10); pop('w0r2', t, w('hours') - .1, .3, 10);
    pop('w0r3', t, w('cancelled') - .1, .3, 10); $('w0r3').style.color = '#ff3b47'; sfx('w0r3', { t: w('cancelled') - .1, fx: 'thump' });
    tk('w1', t, w('food'), true); tk('w2', t, w('water'), true); tk('w3', t, w('air'), true);
  });
// 23 lawsuits + arrest
scene(BIGN('x0', 160, 200, 'ONE CLASS ACTION ASKS', '#ff6b3d', 150, 1000) + CLK('x1', 160, 560) + MO('x2', 170, 730, 28, 'JUNE 30, 2017', 'color:#9dbccd') +
  ICO('x3', 720, 560, I.gavel(260)) + ST('x4', 1060, 600, 'Arrested · wire fraud', 72),
  (t, w, s) => {
    pop('x0', t, s + .03); cnt('x0n', t, w('one') - .1, 1.2, 0, 100000000, fmt);
    pop('x1', t, w('june') - .3, .3); ty('x1t', t, w('june'), w('thirtieth') + .3, '06/30/17'); pop('x2', t, w('june'), .3, 10);
    pop('x3', t, w('agents') - .2, .35); stp('x4', t, w('wire') - .1, -6);
  });
// 24 on bail
scene(CH('y0', 160, 170, '// Out on bail · 2017–2018') + TX('y1', 150, 220, 120, 'The part almost') + TX('y2', 150, 360, 120, '<span style="color:#ff6b3d">nobody remembers</span>') +
  P('y3', 160, 600, 1100, 150, `<div class="abs mono" style="left:40px;top:42px;font-size:64px;white-space:nowrap">www.<span id="y3t"></span></div>`) + ICO('y4', 1340, 420, I.ticket(420, 'VIP')),
  (t, w, s) => {
    pop('y0', t, s + .03); glt('y1', t, w('part') - .3); glt('y2', t, w('nobody') - .2);
    pop('y3', t, w('company') - .4, .3); ty('y3t', t, w('called'), w('access') + .4, 'nycvipaccess'); pop('y4', t, w('access') - .2, .4, 60);
  });
// 25 tickets that don't exist
scene(CH('z0', 160, 170, '// Tickets for sale · none existed') + `<div id="z1">${['Met Gala', 'Grammys', 'Coachella', 'Burning Man', 'Super Bowl', 'Dinner · LeBron James'].map((n, i) =>
  `<div class="abs panel anton" id="z1r${i}" style="left:${160 + (i % 2) * 820}px;top:${240 + Math.floor(i / 2) * 170}px;width:760px;height:130px;font-size:64px;padding:22px 36px;white-space:nowrap">${n}<div class="strike" id="z1s${i}" style="height:10px"></div></div>`).join('')}</div>` +
  ST('z2', 560, 800, "None of them existed", 80) + MO('z3', 160, 960, 28, 'BUYERS: OLD FYRE & MAGNISES CUSTOMERS', 'color:#9dbccd'),
  (t, w, s) => {
    pop('z0', t, s + .03); const ks = ['met', 'grammys', 'coachella', 'burning', 'super', 'dinner'];
    ks.forEach((k, i) => pop('z1r' + i, t, w(k) - .2, .3, 40)); sfx('z1', { t: w('met') - .2, fx: 'tick' });
    const tn = w('none'); ks.forEach((k, i) => strike('z1s' + i, t, tn + i * .08)); stp('z2', t, w('exist') - .05, -4);
    pop('z3', t, w('buyers') - .3, .3, 10);
  });
// 26 money trail
scene(BIGN('aa0', 160, 180, 'CUSTOMERS · AT LEAST', '#7fd6ff', 150, 560) + BIGN('aa1', 780, 180, 'PAID · ABOUT', '#ff6b3d', 150, 760) +
  TILE('aa2', 160, 560, 460, 360, I.mail(170), "Employee's name", 'EMAIL USED') + ARW('aa3', 650, 740, 760, 740, '#ff6b3d') +
  TILE('aa4', 790, 560, 460, 360, I.bank(170), 'Accounts', 'EMPLOYEES · DRIVER') + ARW('aa5', 1280, 740, 1390, 740, '#ff6b3d') + TILE('aa6', 1420, 560, 360, 360, I.dollar(170), 'Cash', 'TO McFARLAND'),
  (t, w, s) => {
    pop('aa0', t, s + .03); cnt('aa0n', t, w('thirty') - .1, .7, 0, 30, v => Math.round(v)); pop('aa1', t, w('paid') - .3); cnt('aa1n', t, w('hundred') - .1, 1, 0, 150000, fmt);
    pop('aa2', t, w('email') - .3, .35, 50); draw('aa3', t, w('money') - .2); pop('aa4', t, w('accounts') - .3, .35, 50); draw('aa5', t, w('driver') - .1); pop('aa6', t, w('driver') + .2, .35, 50);
  });
// 27 sentence
scene(DOC('ab0', 160, 160, 1240, 780, 'U.S. v. McFARLAND · 17 Cr. 600 (S.D.N.Y.)', 'SUMMARY', [['PLEA     ', 'ab0a', 1], ['SENTENCED', 'ab0b', 1], ['PRISON   ', 'ab0c', 1], ['FORFEIT  ', 'ab0d', 1]]) +
  ST('ab1', 1150, 600, 'Guilty plea', 90) + SRC('ab2', 'SOURCE: U.S. ATTORNEY, S.D.N.Y. PRESS RELEASE 18-346'),
  (t, w, s) => {
    pop('ab0', t, s + .03, .4); ty('ab0a', t, w('pleads') - .1, w('agent') + .2, 'WIRE + BANK FRAUD, FALSE STATEMENT'); stp('ab1', t, w('guilty') - .05, -9);
    ty('ab0b', t, w('october') - .1, w('eleventh') + .4, 'OCT. 11, 2018'); ty('ab0c', t, w('six') - .1, w('years') + .3, '6 YEARS');
    ty('ab0d', t, w('forfeit'), w('dollars') + .2, '$26,191,306'); pop('ab2', t, s + .8, .3, 10);
  });
// 28 SEC
scene(CH('ac0', 160, 170, '// Securities and Exchange Commission') + TILE('ac1', 160, 240, 560, 600, I.gavel(300), 'SEC lawsuit', 'SETTLED · 2018') +
  ROW('ac2', 'Officer of a public company', 800, 300, true, 60) + ROW('ac3', 'Director of a public company', 800, 460, true, 60) + ST('ac4', 840, 680, 'Lifetime ban', 96),
  (t, w, s) => {
    pop('ac0', t, s + .03); pop('ac1', t, w('sues') - .3, .35, 60); tk('ac2', t, w('officer'), true); tk('ac3', t, w('director'), true); stp('ac4', t, w('lifetime') - .05, -6);
  });
// 29 documentaries
scene(CH('ad0', 160, 170, '// January 2019') + TILE('ad1', 160, 240, 640, 460, I.film(300), 'Documentary #1', 'HULU · JAN. 14') + TILE('ad2', 860, 240, 640, 460, I.film(300), 'Documentary #2', 'NETFLIX · JAN. 18') +
  RING('ad3', 1580, 300, '#ff6b3d', 'DAYS APART') + PH('ad4', 1590, 700, 90) + MO('ad5', 160, 780, 44, 'THE ORANGE SQUARE GOES VIRAL AGAIN', 'color:#ff6b3d'),
  (t, w, s) => {
    pop('ad0', t, s + .03); pop('ad1', t, w('rival') - .2, .35, 60); pop('ad2', t, w('netflix') - .4, .35, 60);
    pop('ad3', t, w('four') - .3); ringSet('ad3', t, w('four') - .1, .8, 4, 7); pop('ad4', t, w('orange') - .2, .35, 40); pop('ad5', t, w('viral') - .3, .35, 20);
  });
// 30 Ja Rule / settlement
scene(TILE('ae0', 160, 200, 470, 640, I.mic(240), 'Ja Rule', 'CO-FOUNDER OF FYRE') + ROW('ae1', 'Charged with a crime: no', 700, 220, false, 60) +
  ROW('ae2', 'Says he was misled too', 700, 370, false, 60) + ROW('ae3', 'Dismissed from class actions', 700, 520, false, 60) +
  BIGN('ae4', 700, 680, 'TICKET HOLDERS · SETTLEMENT', '#7fd6ff', 140, 520) + BIGN('ae5', 1260, 680, 'EACH · ABOUT', '#ff6b3d', 140, 500),
  (t, w, s) => {
    pop('ae0', t, s + .03, .4); tk('ae1', t, w('never')); tk('ae2', t, w('misled')); tk('ae3', t, w('dismissed'));
    pop('ae4', t, w('two') - .3); cnt('ae4n', t, w('two') - .1, 1, 0, 277); pop('ae5', t, w('settlement') - .2); cnt('ae5n', t, w('seven') - .1, .8, 0, 7000, fmt);
  });
// 31 unpaid caterer
scene(TILE('af0', 160, 200, 520, 640, I.person(260), 'Local caterer', 'EXUMA · LEFT WITH THE BILLS') + BIGN('af1', 760, 200, 'RAISED ONLINE · 2019', '#7fd6ff', 150, 820) +
  CLK('af2', 760, 600) + MO('af3', 770, 770, 32, 'McFARLAND RELEASED EARLY', 'color:#9dbccd'),
  (t, w, s) => {
    pop('af0', t, s + .03, .4); pop('af1', t, w('strangers') - .3); cnt('af1n', t, w('two') - .1, 1, 0, 200000, v => fmt(v) + '+');
    pop('af2', t, w('released') - .3); ty('af2t', t, w('early'), w('2022') + .2, '2022'); pop('af3', t, w('released'), .3, 10);
  });
// 32 open questions
scene(ICO('ag0', 160, 220, I.qmark(400)) + TX('ag1', 660, 240, 110, 'Who knew what,') + TX('ag2', 660, 380, 110, '<span style="color:#ff6b3d">and when?</span>') +
  MO('ag3', 660, 520, 34, 'NEVER SETTLED IN COURT', 'color:#9dbccd') +
  P('ag4', 660, 620, 1100, 260, `<div class="lbl26" style="position:absolute;left:40px;top:30px;color:#ff6b3d">THE CRIMINAL CASE WAS ABOUT</div><div class="abs anton" style="left:40px;top:90px;font-size:60px;line-height:1.2">His documents<br>His fake tickets</div>`),
  (t, w, s) => {
    pop('ag0', t, s + .03, .4); glt('ag1', t, w('how') - .2); glt('ag2', t, w('when') - .2); pop('ag3', t, w('settled') - .3, .3, 10); pop('ag4', t, w('criminal') - .3, .35, 40);
  });
// 33 Fyre 2
scene(CH('ah0', 160, 170, '// Fyre Festival II · 2025') + BIGN('ah1', 160, 230, 'TICKETS · FROM', '#e6f1f6', 140, 640) + BIGN('ah2', 860, 230, 'UP TO', '#ff6b3d', 140, 900) +
  ROW('ah3', 'Isla Mujeres: no record', 160, 560, true, 56) + ROW('ah4', 'Playa del Carmen: no record', 160, 690, true, 56) +
  ST('ah5', 1180, 590, 'Postponed', 90) + ST('ah6', 1180, 760, 'Brand for sale', 70),
  (t, w, s) => {
    pop('ah0', t, s + .03); pop('ah1', t, w('tickets') - .2); cnt('ah1n', t, w('fourteen') - .1, .7, 0, 1400, fmt);
    pop('ah2', t, w('up') - .2); cnt('ah2n', t, w('one') - .1, 1, 0, 1100000, fmt);
    tk('ah3', t, w('mexican')); tk('ah4', t, w('record') - .1); stp('ah5', t, w('postponed') - .05, -6); stp('ah6', t, w('sale') - .1, -4);
  });
// 34 twist
scene(TX('ai0', 160, 180, 120, 'What really burned?') + ROW('ai1', 'The tents', 160, 360, true) + ROW('ai2', 'The sandwich', 160, 490, true) +
  P('ai3', 900, 340, 860, 560, `<div class="lbl26" style="position:absolute;left:40px;top:30px;color:#ff6b3d">THE PAPERWORK</div><div class="abs anton" style="left:40px;top:90px;font-size:150px;color:#ff3b47;line-height:1">60</div><div class="abs mono" style="left:290px;top:140px;font-size:40px">BOOKINGS / YEAR</div><div class="abs anton" style="left:40px;top:290px;font-size:150px;color:#e6f1f6;line-height:1">2,500</div><div class="abs mono" style="left:440px;top:340px;font-size:40px">"/ MONTH"</div>`) +
  ARW('ai4', 600, 760, 860, 760, '#ff6b3d') + MO('ai5', 160, 720, 34, 'SOLD TO INVESTORS AS', 'color:#9dbccd'),
  (t, w, s) => {
    glt('ai0', t, s + .05); tk('ai1', t, w('tents'), true); tk('ai2', t, w('sandwich'), true);
    pop('ai3', t, w('fire') - .2, .4, 50); pop('ai5', t, w('sold') - .3, .3, 10); draw('ai4', t, w('investors') - .2);
    if (t > w('paperwork') && t < w('paperwork') + .2) $('flash').style.opacity = .3;
  });
// 35 ending + CTA
scene(TX('aj0', 0, 170, 90, 'The guests lost a weekend.', CEN) + TX('aj1', 0, 290, 90, 'The investors lost $24 million.', CEN + ';color:#9dbccd') +
  TX('aj2', 0, 430, 96, 'Not a ticket.', CEN) + TX('aj3', 0, 550, 190, 'It was a number.', CEN + ';color:#ff6b3d') +
  CH('aj4', 0, 820, 'Which part surprised you most? Tell me in the comments ↓', CEN + ';font-size:36px') + MO('aj5', 0, 900, 30, 'SOURCES ARE IN THE DESCRIPTION', CEN + ';color:#9dbccd'),
  (t, w, s) => {
    pop('aj0', t, w('guests') - .3, .35); pop('aj1', t, w('investors') - .3, .35, 20); pop('aj2', t, w('ticket') - .3, .3, 20);
    const ts = w('number') - .15; const k = p(t, ts, .3); $('aj3').style.opacity = k; $('aj3').style.transform = `scale(${1.25 - .25 * eo(k)})`;
    rgb('aj3', t > ts && t < ts + .35 ? 14 * (1 - (t - ts) / .35) : 0); if (t > ts && t < ts + .2) $('flash').style.opacity = .35; sfx('aj3', { t: ts, fx: 'thump' });
    if (t > w('which') - .3) { dim(['aj0', 'aj1', 'aj2'], t, w('which') - .3, .3); }
    pop('aj4', t, w('which') - .3, .35, 20); pop('aj5', t, w('comments') - .3, .35, 20);
    ['aj0', 'aj1', 'aj2', 'aj3', 'aj4', 'aj5'].forEach(i => $(i).style.left = '0px');
    const fo = p(t, DUR - .6, .6); $('stage').style.opacity = 1 - fo;
  });
