// ===== The 2025 Louvre crown jewels heist · scenes, one per narration block (all drawn by code; jewels and buildings are INVENTED generic drawings)
const CRN = (id, x, y, w, cid, crushed) => ICO(id, x, y, I.crown(w, cid, crushed));
const SPK = (id, t, a) => { const e = $(id); if (e) e.setAttribute('opacity', t > a ? (.55 + .45 * Math.sin(t * 7)).toFixed(2) : 0); };
const CASE = (id, x, y, w, inner, cid) => ICO(id, x, y, I.gcase(w, inner, cid));
const MANS = (id, x, y, n, col = '#7fd6ff') => [...Array(n)].map((_, i) => ICO(id + i, x + i * 100, y, I.man(80, col))).join('');
// 0 cold open: the dropped crown on the pavement, from frame 0
scene(SVG(`<rect x="0" y="830" width="1920" height="250" fill="#132a3b"/><path d="M0 830 H1920" stroke="#9dbccd" stroke-width="6"/>${[...Array(12)].map((_, i) => `<line x1="${i * 170}" y1="830" x2="${i * 170 - 60}" y2="1080" stroke="#24394a" stroke-width="4"/>`).join('')}`) +
  CRN('a0_c', 120, 330, 640, 'a0', true) + CH('a0_h', 96, 120, '// Paris · 19 October 2025 · outside the Louvre') + TX('a0_a', 900, 170, 110, 'Dropped as they ' + OR('ran')) +
  TILE('a0_t0', 900, 360, 300, 260, `<div class="anton" style="font-size:90px;color:#d6b25a;line-height:1">GOLD</div>`, 'Crown') + TILE('a0_t1', 1230, 360, 300, 260, `<svg width="120" height="110" viewBox="0 0 120 110"><ellipse cx="34" cy="55" rx="22" ry="30" fill="#2fbf7a" stroke="#dff4ff" stroke-width="5"/><ellipse cx="88" cy="55" rx="22" ry="30" fill="#2fbf7a" stroke="#dff4ff" stroke-width="5"/></svg>`, 'Emeralds') +
  TILE('a0_t2', 1560, 360, 300, 260, `<div class="anton" style="font-size:90px;color:#dff4ff;line-height:1">1,000+</div>`, 'Diamonds') + ST('a0_st', 1000, 700, 'THE ONLY PIECE LEFT', 76),
  (t, w, s) => { ONN(['a0_c']); $('a0_c').style.transform = `scale(${1 + .05 * Math.min(1, t / 6)}) rotate(${-2 + Math.sin(t) * .6}deg)`; pop('a0_h', t, .1); glt('a0_a', t, w('dropped') - .3);
    pop('a0_t0', t, w('gold') - .3, .35, 30); pop('a0_t1', t, w('emeralds') - .3, .35, 30); pop('a0_t2', t, w('diamonds') - .3, .35, 30); stp('a0_st', t, w('only') - .1, -5); });
// 1 8 minutes, 4 men, 8 pieces; suspects caught, jewels gone
scene(CH('a1_h', 96, 120, '// Paris · Sunday 19 October 2025') + BIGN('a1_n0', 90, 160, 'MINUTES (LESS THAN)', '#ff6b3d', 150, 540) + BIGN('a1_n1', 680, 160, 'MEN', '#7fd6ff', 150, 540) + BIGN('a1_n2', 1270, 160, 'CROWN JEWEL PIECES', '#d6b25a', 150, 560) +
  ROW('a1_r0', 'Suspects in custody', 90, 520, false, 64) + ROW('a1_r1', 'Jewels recovered', 90, 650, true, 64) + TX('a1_q', 90, 820, 110, 'So where are ' + OR('they?')) + ICO('a1_i', 1250, 500, I.tiara(560, 'sapph', 'a1')),
  (t, w, s) => { pop('a1_h', t, s + .02); pop('a1_n0', t, w('less') - .3, .35, 30); cnt('a1_n0n', t, w('eight'), .6, 0, 8, fn); pop('a1_n1', t, w('four') - .3, .35, 30); cnt('a1_n1n', t, w('four'), .5, 0, 4, fn);
    pop('a1_n2', t, w('eight', 1) - .3, .35, 30); cnt('a1_n2n', t, w('eight', 1), .6, 0, 8, fn); pop('a1_i', t, w('jewels') - .4, .35, 30); SPK('a1sp', t, w('jewels')); tk('a1_r0', t, w('custody')); tk('a1_r1', t, w('gone'), true); glt('a1_q', t, w('where') - .3); });
// 2 chapters
scene(TX('a2_a', 90, 100, 100, 'The ' + OR('file')) + ['A stolen moving truck', 'A disc cutter', 'Two glass cases', 'A camera facing the wrong way', 'A password', 'A lock-up garage'].map((x, i) => ROW('a2_r' + i, x, 90, 250 + i * 112, i === 5, 56)).join('') +
  ICO('a2_f', 1240, 160, I.folder(420)) + ICO('a2_c', 1300, 620, I.cutter(420, 'a2')),
  (t, w, s) => { glt('a2_a', t, s + .02); pop('a2_f', t, w('file') - .3, .35, 30); tk('a2_r0', t, w('truck')); tk('a2_r1', t, w('cutter')); pop('a2_c', t, w('disc') - .3, .35, 30); $('a2d').style.transform = `rotate(${t * 600}deg)`;
    tk('a2_r2', t, w('cases')); tk('a2_r3', t, w('wrong')); tk('a2_r4', t, w('password')); tk('a2_r5', t, w('garage'), true); });
// 3 the Apollo Gallery; the balcony
scene(TX('a3_a', 90, 100, 100, 'The ' + OR('Apollo Gallery')) + CHIPR('a3_k', 90, 240, 'River side of the Louvre', '#7fd6ff', 50) +
  TILE('a3_t0', 90, 370, 300, 300, I.tiara(250, 'pearl', 'a3a'), 'Tiaras') + TILE('a3_t1', 420, 370, 300, 300, I.necklace(240, '#3d6fd6', 'a3b'), 'Necklaces') + TILE('a3_t2', 750, 370, 300, 300, I.brooch(200, 'bow'), 'Brooches') +
  CHIPR('a3_k2', 90, 730, 'Ceiling begun for Louis XIV', '#d6b25a', 50) + ICO('a3_q', 1110, 160, QUAY('a3', 760)) + LBL('a3_l', 1130, 720, 'ONE FLOOR UP: A BALCONY', 36),
  (t, w, s) => { glt('a3_a', t, s + .02); pop('a3_k', t, w('river') - .3, .3, 20); pop('a3_t0', t, w('tiaras') - .3, .35, 30); pop('a3_t1', t, w('necklaces') - .3, .35, 30); pop('a3_t2', t, w('brooches') - .3, .35, 30);
    pop('a3_k2', t, w('ceiling') - .3, .3, 20); pop('a3_q', t, w('outside') - .5, .4, 30); liftK('a3', 0); SET('a3bm', 'opacity', 0); SET('a3bk', 'opacity', 0); $('a3bm').style.opacity = 0; $('a3bk').style.opacity = 0; pop('a3_l', t, w('balcony') - .3, .3, 20);
    SET('a3cut', 'opacity', t > w('balcony') ? (Math.floor(t * 3) % 2 ? 1 : .3) : 0); });
// 4 the truck, ambushed; the town called Louvres
scene(CH('a4_h', 96, 120, '// 9 days before · as investigators describe it') + P('a4_b', 90, 160, 780, 300, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff6b3d">ONLINE BOOKING · RECONSTRUCTION</div><div class="abs mono" id="a4_bt" style="left:36px;top:90px;font-size:50px;white-space:pre-line;line-height:1.3"></div>`) +
  TILE('a4_t', 90, 500, 380, 300, I.truck(300), 'Basket lift', 'FOR SOFAS THROUGH WINDOWS') + P('a4_d', 500, 500, 370, 300, `<div class="lbl26" style="position:absolute;left:30px;top:26px">DATE</div><div class="abs anton" style="left:30px;top:80px;font-size:110px;color:#ff6b3d">OCT 10</div>`) + ST('a4_st', 200, 860, 'TRUCK TAKEN', 70) +
  TX('a4_a', 960, 300, 66, 'The town where it happened:') + TX('a4_b2', 1000, 420, 220, OR('LOUVRES')) + CHIPR('a4_k', 1000, 720, 'A real town north of Paris', '#7fd6ff', 50),
  (t, w, s) => { pop('a4_h', t, s + .02); pop('a4_b', t, w('booked') - .4, .35, 30); ty('a4_bt', t, w('booked'), w('job') + .3, 'Request: moving job\nNeeds: basket lift'); pop('a4_t', t, w('basket') - .4, .35, 30);
    pop('a4_d', t, w('october') - .3, .35, 30); stp('a4_st', t, w('ambushed') - .1, -5); glt('a4_a', t, w('town') - .3); pop('a4_b2', t, w('louvres') - .2, .3, 40); rgb($('a4_b2'), t > w('louvres') && t < w('louvres') + .5 ? 8 : 0); pop('a4_k', t, w('louvres') + .6, .3, 20); });
// 5 9:30, truck parks, basket goes up; roadwork
scene(ICO('a5_q', 820, 70, QUAY('a5', 1060)) + CLK('a5_k', 90, 120) + LBL('a5_ol', 96, 300, 'MUSEUM OPENS AT 9:00', 38) + TILE('a5_t0', 90, 420, 320, 300, I.vest(170), 'Yellow vests') + TILE('a5_t1', 440, 420, 320, 300, I.helmet(190), 'Helmets') +
  TX('a5_a', 90, 800, 96, 'Looks like ' + OR('roadwork')),
  (t, w, s) => { pop('a5_k', t, s + .02); $('a5_kt').textContent = t < w('thirty') - .2 ? '9:00' : '9:30'; pop('a5_ol', t, w('opens') - .3, .3, 20); pop('a5_q', t, s + .15, .4, 30);
    liftK('a5', p(t, w('ride') - .2, w('up') - w('ride') + 1.2)); pop('a5_t0', t, w('yellow') - .3, .35, 30); pop('a5_t1', t, w('helmets') - .3, .35, 30); glt('a5_a', t, w('roadwork') - .3); });
// 6 9:34, the disc cutter, two glass cases
scene(CLK('a6_k', 90, 110) + ICO('a6_c', 90, 330, I.cutter(560, 'a6')) + TX('a6_a', 90, 720, 80, 'Through a ' + OR('window')) + CHIPR('a6_k2', 90, 850, 'Visitors already inside', '#7fd6ff', 48) +
  CASE('a6_g0', 980, 220, 380, INS(I.tiara(220, 'pearl', 'a6x'), 40, 90), 'a6g0') + CASE('a6_g1', 1420, 220, 380, INS(I.necklace(200, '#2fbf7a', 'a6y'), 50, 70), 'a6g1') + TX('a6_b', 980, 820, 80, 'They knew ' + OR('which ones')),
  (t, w, s) => { pop('a6_k', t, s + .02); $('a6_kt').textContent = '9:34'; pop('a6_c', t, w('battery') - .4, .35, 30); $('a6d').style.transform = `rotate(${t * 900}deg)`; SET('a6sp', 'opacity', t > w('slice') - .2 && t < w('step') ? (Math.floor(t * 12) % 2 ? 1 : .4) : 0);
    sfx('a6_c', { t: w('slice') - .2, fx: 'rattle', d: 1.2 }); glt('a6_a', t, w('window') - .3); pop('a6_k2', t, w('visitors') - .3, .3, 20); pop('a6_g0', t, w('glass') - .4, .35, 30); pop('a6_g1', t, w('display') - .3, .35, 30); glt('a6_b', t, w('exactly') - .3); });
// 7 alarms work; guard radios; cyclist; nobody hurt
scene(TX('a7_a', 90, 100, 100, 'The alarms ' + OR('work')) + ['Window alarm → security post', 'Case alarms sound', 'A guard radios it in', 'Visitors moved out', 'A cyclist calls emergency', 'Nobody hurt'].map((x, i) => ROW('a7_r' + i, x, 90, 250 + i * 112, false, 54)).join('') +
  ICO('a7_b', 1300, 150, `<svg width="360" height="360" viewBox="0 0 360 360"><path d="M90 250 V160 Q90 70 180 70 Q270 70 270 160 V250Z" fill="#ff3b47" stroke="#e6f1f6" stroke-width="8"/><rect x="60" y="250" width="240" height="50" rx="10" fill="#9dbccd"/><path d="M40 110 L10 90 M320 110 L350 90 M30 170 H0 M330 170 H360" stroke="#ffd166" stroke-width="10" stroke-linecap="round"/><ellipse cx="150" cy="140" rx="20" ry="40" fill="#ff9aa1" opacity=".6"/></svg>`) + ICO('a7_r', 1340, 600, I.radio(200)),
  (t, w, s) => { glt('a7_a', t, s + .02); pop('a7_b', t, w('alarms') - .3, .35, 30); shake('a7_b', t, w('alarm'), 3, 8); tk('a7_r0', t, w('signal')); tk('a7_r1', t, w('scream')); tk('a7_r2', t, w('radios')); pop('a7_r', t, w('guard') - .3, .35, 30);
    tk('a7_r3', t, w('visitors')); tk('a7_r4', t, w('calls')); tk('a7_r5', t, w('hurt')); });
// 8 the jewels, part 1
scene(PL('a8_n', 1500, 90, 330, 220, 'PIECES', '0', '#ff6b3d', 120) + CH('a8_h', 96, 120, '// in about 4 minutes · invented drawings, not the real pieces') +
  TILE('a8_t0', 90, 170, 420, 360, I.tiara(320, 'pearl', 'a8a'), 'Pearl tiara', '212 PEARLS · ~2,000 DIAMONDS') + TILE('a8_t1', 540, 170, 380, 360, I.brooch(230, 'bow'), 'Large bow brooch', 'EMPRESS EUGÉNIE') + TILE('a8_t2', 950, 170, 380, 360, I.brooch(230, 'rel'), 'Smaller brooch', 'EMPRESS EUGÉNIE') +
  TILE('a8_t3', 90, 580, 420, 360, I.tiara(320, 'sapph', 'a8b'), 'Sapphire tiara', 'QUEENS MARIE-AMÉLIE & HORTENSE') + TILE('a8_t4', 540, 580, 380, 360, I.necklace(260, '#3d6fd6', 'a8c'), 'Necklace') + TILE('a8_t5', 950, 580, 380, 360, I.earring(130), 'One earring'),
  (t, w, s) => { pop('a8_h', t, s + .02); pop('a8_n', t, w('eight') - .3, .35, 30); const T = [w('tiara'), w('bow'), w('smaller'), w('sapphire'), w('necklace'), w('earring')]; T.forEach((x, i) => pop('a8_t' + i, t, x - .4, .35, 30));
    $('a8_nn').textContent = T.filter(x => t > x - .3).length; SPK('a8asp', t, T[0]); SPK('a8bsp', t, T[3]); sfx('a8_n', { t: T[0], fx: 'rattle', d: T[5] - T[0] }); });
// 9 emerald set; 88 million euros; greater loss
scene(TILE('a9_t0', 90, 120, 480, 440, I.necklace(380, '#2fbf7a', 'a9a'), 'Emerald necklace', 'EMPRESS MARIE-LOUISE') + TILE('a9_t1', 600, 120, 300, 440, `<div style="display:flex;gap:10px">${I.earring(110, '#2fbf7a')}${I.earring(110, '#2fbf7a')}</div>`, 'Earrings') +
  CHIPR('a9_k', 90, 610, 'Wedding gift from Napoleon · 1810', '#d6b25a', 50) + PL('a9_n', 1000, 120, 820, 240, "CURATOR'S ESTIMATE (EUROS)", '€0M', '#ff6b3d', 140) + CHIPR('a9_k2', 1000, 400, '≈ $102 million', '#7fd6ff', 60) +
  QUOTEP('a9_q', 1000, 540, 820, 330, 'PARIS PROSECUTOR', 62) + PL('a9_p', 90, 720, 840, 200, 'PIECES TAKEN', '8', '#ff6b3d', 110),
  (t, w, s) => { pop('a9_t0', t, w('emerald') - .4, .35, 30); SPK('a9asp', t, w('emerald')); pop('a9_t1', t, w('earrings') - .3, .35, 30); pop('a9_k', t, w('napoleon') - .3, .3, 20); pop('a9_p', t, w('wedding'), .35, 30);
    pop('a9_n', t, w('curator') - .3, .35, 30); cnt('a9_nn', t, w('eighty'), 1, 0, 88, v => '€' + Math.round(v) + 'M'); pop('a9_k2', t, w('dollars') - .4, .3, 20); pop('a9_q', t, w('prosecutor') - .3, .35, 30); ty('a9_qt', t, w('greater') - .2, w('history'), '"The greater loss" was to France\'s history.'); });
// 10 the Regent left behind; the crown slips
scene(TX('a10_a', 90, 100, 100, 'What they did ' + OR('not take')) + ICO('a10_r', 120, 280, I.regent(460)) + LBL('a10_l', 140, 780, 'A FAMOUS DIAMOND · SAME GALLERY', 34) + ST('a10_st', 170, 860, 'LEFT BEHIND', 76) +
  CRN('a10_c', 1100, 230, 620, 'a10', false) + TX('a10_b', 1000, 860, 80, 'One more piece ' + OR('slips away')),
  (t, w, s) => { glt('a10_a', t, s + .02); pop('a10_r', t, w('regent') - .5, .35, 30); pop('a10_l', t, w('famous') - .3, .3, 20); stp('a10_st', t, w('leave') - .1, -5);
    const k = p(t, w('slips') - .1, 1.2); pop('a10_c', t, w('squeeze') - .4, .35, 30); if (k > 0) $('a10_c').style.transform = `translateY(${eo(k) * 160}px) rotate(${eo(k) * -24}deg)`; glt('a10_b', t, w('slips') - .3); });
// 11 9:38 down, scooters, fire stopped, speed away
scene(ICO('a11_q', 860, 70, QUAY('a11', 1000)) + CLK('a11_k', 90, 110) + ICO('a11_s0', 90, 360, I.scooter(320)) + ICO('a11_s1', 440, 360, I.scooter(320, '#ff6b3d')) + CHIPR('a11_k2', 90, 590, '2 more men waiting', '#7fd6ff', 50) +
  ST('a11_st', 110, 730, 'FIRE? NO TIME', 76) + TX('a11_a', 90, 900, 72, 'Away along the ' + OR('river')),
  (t, w, s) => { pop('a11_k', t, s + .02); $('a11_kt').textContent = '9:38'; pop('a11_q', t, s + .1, .4, 30); liftK('a11', 1 - p(t, w('ride') - .2, 1.6)); pop('a11_s0', t, w('scooters') - .5, .35, 30); pop('a11_s1', t, w('scooters') - .3, .35, 30); pop('a11_k2', t, w('waiting') - .3, .3, 20);
    SET('a11fire', 'opacity', t > w('fire') - .2 && t < w('chance') ? (.6 + .4 * Math.sin(t * 20)).toFixed(2) : 0); stp('a11_st', t, w('chance') - .1, -5);
    const g = p(t, w('speed') - .1, 1.2); if (g > 0) { $('a11_s0').style.transform = `translateX(${eo(g) * 1900}px)`; $('a11_s1').style.transform = `translateX(${eo(g) * 1900}px)`; } glt('a11_a', t, w('river') - .3); });
// 12 crown found damaged; left behind
scene(CRN('a12_c', 90, 170, 560, 'a12', true) + CH('a12_h', 96, 120, '// found near the museum') + LBL('a12_l', 90, 700, 'EAGLE + DIAMONDS MISSING', 32) +
  TX('a12_a', 760, 100, 86, 'Left ' + OR('behind')) + [['two disc cutters', I.cutter(170, 'a12x')], ['blowtorch', I.torch(170)], ['gasoline', I.jerry(90)], ['gloves', I.glove(120)], ['walkie-talkie', I.radio(90)], ['blanket', I.blanket(170)], ['yellow vest', I.vest(120)], ['helmet', I.helmet(140)]]
    .map(([l, ic], i) => TILE('a12_t' + i, 760 + (i % 4) * 285, 230 + Math.floor(i / 4) * 320, 265, 290, ic, l)).join('') + TX('a12_b', 760, 900, 72, 'A lot of ' + OR('evidence')),
  (t, w, s) => { pop('a12_h', t, s + .02); pop('a12_c', t, s + .1, .35, 30); SET('a12eg', 'opacity', t > w('eagle') - .2 ? (Math.floor(t * 3) % 2 ? 1 : .35) : 0); pop('a12_l', t, w('missing') - .3, .3, 20); glt('a12_a', t, w('left') - .3);
    ['disc', 'blowtorch', 'gasoline', 'gloves', 'walkie', 'blanket', 'yellow', 'helmet'].forEach((x, i) => pop('a12_t' + i, t, w(x) - .3, .3, 30)); glt('a12_b', t, w('lot') - .3); });
// 13 under 8 min, 4 inside, 30 seconds
scene(TX('a13_a', 90, 100, 100, 'The ' + OR('clock')) + RING('a13_r0', 120, 300, '#ff6b3d', 'MIN · TOTAL') + RING('a13_r1', 480, 300, '#7fd6ff', 'MIN · INSIDE') + LBL('a13_l', 120, 610, 'UNDER 8 · ABOUT 4', 34) +
  PL('a13_n', 960, 250, 860, 300, 'SECONDS BEFORE POLICE ARRIVED', '0', '#ff3b47', 170) + CAP('a13_cap', 960, 580, 'SOURCE: FRENCH SENATE REPORT, AS REPORTED') + TX('a13_b', 960, 700, 90, 'That ' + OR('close.')),
  (t, w, s) => { glt('a13_a', t, s + .02); pop('a13_r0', t, w('truck') - .3, .35, 30); ringSet('a13_r0', t, w('under') - .2, .8, 8, 10); pop('a13_r1', t, w('inside') - .3, .35, 30); ringSet('a13_r1', t, w('inside'), .8, 4, 10); pop('a13_l', t, w('four') - .2, .3, 20);
    pop('a13_n', t, w('senate') - .3, .35, 30); cnt('a13_nn', t, w('thirty'), .7, 0, 30, fn); pop('a13_cap', t, w('report'), .3, 0); glt('a13_b', t, w('arrived')); });
// 14 Senate hearing: the only outdoor camera faced west
scene(ICO('a14_q', 760, 90, QUAY('a14', 1100)) + TX('a14_a', 90, 100, 84, 'Rob the Louvre') + TX('a14_b', 90, 200, 84, 'with a ' + OR('moving truck?')) + CHIPR('a14_k', 90, 360, "Director's testimony · Senate", '#7fd6ff', 46) +
  TX('a14_c', 90, 500, 80, 'Only outdoor camera') + TX('a14_d', 90, 600, 120, 'faced ' + OR('WEST')) + ST('a14_st', 110, 820, 'BALCONY NOT COVERED', 64),
  (t, w, s) => { glt('a14_a', t, s + .02); glt('a14_b', t, w('moving') - .3); pop('a14_q', t, s + .2, .4, 30); liftK('a14', 1); pop('a14_k', t, w('senate') - .3, .3, 20); glt('a14_c', t, w('only') - .3); glt('a14_d', t, w('west') - .3);
    SET('a14cn', 'opacity', t > w('camera') - .2 ? (.3 + .25 * Math.sin(t * 6)).toFixed(2) : .1); stp('a14_st', t, w('cover') - .1, -5); SET('a14cut', 'opacity', t > w('balcony') - .2 ? 1 : 0); });
// 15 the password was LOUVRE; rooms with no camera
scene(TX('a15_a', 90, 100, 100, 'It got ' + OR('worse')) + ICO('a15_l', 90, 260, I.login(820, 'a15')) + CHIPR('a15_k', 90, 760, '2014 audit · revealed by a newspaper', '#7fd6ff', 46) +
  ROW('a15_r0', 'Many rooms: no camera', 1000, 300, true, 60) + ROW('a15_r1', 'Upgrades years behind', 1000, 430, true, 60) + ICO('a15_c', 1200, 600, I.ccam(400, 'a15c')) + CAP('a15_cap', 1000, 900, 'STATE AUDITOR (COUR DES COMPTES), 2025'),
  (t, w, s) => { glt('a15_a', t, s + .02); pop('a15_l', t, w('password') - .5, .35, 30); ty('a15pw', t, w('simply') + .2, w('louvre') + .5, 'LOUVRE'); pop('a15_k', t, w('audit') - .3, .3, 20); tk('a15_r0', t, w('camera'), true); tk('a15_r1', t, w('behind'), true);
    pop('a15_c', t, w('rooms') - .3, .35, 30); SET('a15ccn', 'opacity', 0); pop('a15_cap', t, w('state'), .3, 0); });
// 16 Senate report: no screens, wrong spot, 2019 warning about a ladder
scene(TX('a16_a', 90, 100, 100, 'The Senate ' + OR('report')) + TILE('a16_t0', 90, 270, 520, 420, I.screen(300, true), 'No real-time screens') + TILE('a16_t1', 650, 270, 520, 420, I.pin ? I.pin(150) : I.magnify(160), 'Police sent to the wrong spot') +
  TILE('a16_t2', 1210, 270, 620, 420, I.ladder(300), '2019 warning', 'BALCONY REACHABLE BY LADDER') + ST('a16_st', 1260, 760, 'WARNED IN 2019', 76),
  (t, w, s) => { glt('a16_a', t, s + .02); pop('a16_t0', t, w('screens') - .4, .35, 30); pop('a16_t1', t, w('wrong') - .4, .35, 30); pop('a16_t2', t, w('review') - .3, .35, 30); stp('a16_st', t, w('ladder') - .1, -5); });
// 17 the investigation: 100+ investigators, 150+ pieces of evidence, DNA
scene(BIGN('a17_n0', 90, 130, 'INVESTIGATORS', '#7fd6ff', 140, 560) + BIGN('a17_n1', 690, 130, 'PIECES OF EVIDENCE', '#ff6b3d', 140, 600) +
  TILE('a17_t0', 90, 480, 320, 300, I.fp(170), 'Fingerprints') + TILE('a17_t1', 440, 480, 320, 300, I.dna(150), 'DNA') + TILE('a17_t2', 790, 480, 320, 300, I.cam(220), 'Video') +
  ICO('a17_h', 1380, 160, I.helmet(380)) + ICO('a17_s', 1360, 560, I.scooter(420)) + CHIPR('a17_k0', 1400, 470, 'DNA TRACES', '#ff3b47', 44) + CHIPR('a17_k1', 1400, 860, 'DNA TRACES', '#ff3b47', 44),
  (t, w, s) => { pop('a17_n0', t, w('hundred') - .4, .35, 30); cnt('a17_n0n', t, w('hundred'), .8, 0, 100, v => Math.round(v) + '+'); pop('a17_n1', t, w('collected') - .3, .35, 30); cnt('a17_n1n', t, w('one'), .9, 0, 150, v => Math.round(v) + '+');
    pop('a17_t0', t, w('fingerprints') - .3, .35, 30); pop('a17_t1', t, w('dna') - .3, .35, 30); pop('a17_t2', t, w('video') - .3, .35, 30); pop('a17_h', t, w('helmet') - .4, .35, 30); pop('a17_k0', t, w('traces') - .2, .3, 20);
    pop('a17_s', t, w('scooters') - .5, .35, 30); pop('a17_k1', t, w('scooters') - .1, .3, 20); });
// 18 25 October: the airport, one-way ticket
scene(CH('a18_h', 96, 120, '// Saturday 25 October 2025 · 6 days later') + ICO('a18_p', 90, 200, I.plane(560, -12)) + ICO('a18_t', 90, 560, I.ticket(620, 'ONE WAY · ALGERIA')) + CHIPR('a18_k', 760, 300, 'Charles de Gaulle Airport', '#7fd6ff', 54) +
  ROW('a18_r0', 'Man arrested at the airport', 760, 450, false, 58) + ROW('a18_r1', 'Second man, near Paris', 760, 570, false, 58) + ROW('a18_r2', 'DNA links them (investigators)', 760, 690, false, 58) + ST('a18_st', 900, 850, 'ARRESTED', 84),
  (t, w, s) => { pop('a18_h', t, s + .02); pop('a18_p', t, w('police') - .4, .35, 30); pop('a18_k', t, w('charles') - .3, .3, 20); tk('a18_r0', t, w('airport')); pop('a18_t', t, w('ticket') - .4, .35, 30); tk('a18_r1', t, w('second')); tk('a18_r2', t, w('dna')); stp('a18_st', t, w('scene') - .1, -5); });
// 19 charges; five charged; none convicted
scene(DOC('a19_d', 90, 130, 900, 640, 'CASE STATUS', 'PARIS PROSECUTOR · 2025', [['CHARGE', 'a19_f0'], ['CHARGE', 'a19_f1'], ['CREW (POLICE)', 'a19_f2'], ['PEOPLE CHARGED', 'a19_f3'], ['CONVICTED', 'a19_f4']]) + CAP('a19_cap', 90, 800, 'RECONSTRUCTION · NO NAMES: NOBODY HAS BEEN TRIED') +
  MANS('a19_m', 1150, 260, 4) + ROW('a19_r0', 'Partially admitted (2)', 1100, 520, false, 54) + ROW('a19_r1', 'Some deny any role', 1100, 640, false, 54) + ST('a19_st', 1150, 800, 'NOT CONVICTED', 76),
  (t, w, s) => { pop('a19_d', t, s + .05, .35, 30); tk('a19_r0', t, w('partially')); ty('a19_f0', t, w('organized') - .2, w('theft') + .3, 'organized theft'); ty('a19_f1', t, w('criminal') - .2, w('conspiracy') + .3, 'criminal conspiracy');
    [0, 1, 2, 3].forEach(i => pop('a19_m' + i, t, w('four') - .3 + i * .12, .3, 30)); ty('a19_f2', t, w('four') - .1, w('four') + .4, '4 members'); ty('a19_f3', t, w('five') - .1, w('five') + .3, '5'); tk('a19_r1', t, w('deny')); ty('a19_f4', t, w('none') - .1, w('convicted'), 'none');
    pop('a19_cap', t, w('total'), .3, 0); stp('a19_st', t, w('convicted') - .1, -5); });
// 20 who were they? not movie masterminds; the real question
scene(TX('a20_a', 90, 100, 100, 'Who were ' + OR('they?')) + ROW('a20_r0', 'International gang', 90, 280, true, 62) + ROW('a20_r1', 'Local men, smaller thefts', 90, 400, false, 62) + CAP('a20_cap', 180, 490, 'ACCORDING TO THE PROSECUTOR') +
  ROW('a20_r2', 'Movie masterminds', 90, 560, true, 62) + P('a20_p', 1100, 200, 720, 480, `<div class="lbl26" style="position:absolute;left:40px;top:30px;color:#ff6b3d">THE REAL QUESTION</div><div class="abs anton" style="left:40px;top:100px;font-size:84px;line-height:1.1;white-space:normal;width:650px">Caught so fast. So where are the <span style="color:#ff6b3d">jewels?</span></div>`) +
  TX('a20_b', 90, 820, 90, 'Still ' + OR('missing.')),
  (t, w, s) => { glt('a20_a', t, s + .02); tk('a20_r0', t, w('international'), true); tk('a20_r1', t, w('northern')); pop('a20_cap', t, w('prosecutor'), .3, 0); tk('a20_r2', t, w('masterminds'), true); pop('a20_p', t, w('real') - .4, .35, 30); glt('a20_b', t, w('missing') - .3); });
// 21 the prosecutor's message
scene(QUOTEP('a21_q', 90, 120, 1180, 520, 'PARIS PROSECUTOR · OCTOBER 2025', 70) + TILE('a21_t0', 1320, 120, 500, 250, I.cam(170), 'Photographed') + TILE('a21_t1', 1320, 400, 500, 250, I.folder(140), 'Catalogued') +
  ROW('a21_r0', 'No legal buyer will touch them whole', 90, 720, false, 56) + ST('a21_st', 1180, 840, 'NOT RETURNED', 80),
  (t, w, s) => { pop('a21_q', t, s + .05, .35, 30); ty('a21_qt', t, w('these') - .2, w('back') + .2, '"These jewels are now, of course, unsellable... There\'s still time to give them back."');
    pop('a21_t0', t, w('photographed') - .3, .35, 30); pop('a21_t1', t, w('catalogued') - .3, .35, 30); tk('a21_r0', t, w('legal')); stp('a21_st', t, w('nobody') - .1, -5); });
// 22 last seen: a lock-up in Aubervilliers; searches found nothing
scene(LPMAP('a22') + LBL('a22_l0', 600, 660, 'THE LOUVRE', 34) + LBL('a22_l1', 1000, 380, 'AUBERVILLIERS', 34) + LBL('a22_l2', 1060, 125, 'LOUVRES (TOWN)', 28) + LBL('a22_l3', 1300, 185, 'AIRPORT', 28) + P('a22_cam', 90, 150, 640, 420, `<div class="lbl26" style="position:absolute;left:30px;top:24px;color:#ff3b47">● LAST SEEN ON VIDEO (INVESTIGATORS)</div><div class="abs" style="left:150px;top:90px">${I.garage(340)}</div>`) +
  ['Homes', 'Cellars', 'Garages', 'Attics'].map((x, i) => ROW('a22_r' + i, x, 1290, 470 + i * 100, true, 52)).join('') + ST('a22_st', 1300, 900, 'NOTHING', 80),
  (t, w, s) => { pop('a22_l0', t, s + .1, .3, 20); drawP('a22n', t, w('underground') - .5, 1); pop('a22_cam', t, w('underground') - .4, .35, 30); pop('a22_l1', t, w('aubervilliers') - .3, .3, 20); pop('a22_l2', t, s + .3, .3, 20); pop('a22_l3', t, s + .3, .3, 20); pulse('a22aub', t, w('aubervilliers'), 18, 40);
    ['homes', 'cellars', 'garages', 'attics'].forEach((x, i) => tk('a22_r' + i, t, w(x), true)); stp('a22_st', t, w('nothing', 1) - .1, -5); });
// 23 theories
scene(TX('a23_a', 90, 100, 100, 'Theories, ' + OR('only theories')) + TILE('a23_t0', 90, 270, 420, 380, I.lock(160), 'Hidden', 'IN A WALL OR UNDERGROUND') + TILE('a23_t1', 540, 270, 420, 380, I.furnace(200), 'Gold melted') + TILE('a23_t2', 990, 270, 420, 380, I.stones(300), 'Diamonds recut') +
  ['Antwerp', 'Tel Aviv', 'India'].map((x, i) => CHIPR('a23_k' + i, 1460, 290 + i * 130, x, '#7fd6ff', 54)).join('') + CAP('a23_cap', 1460, 690, 'PLACES NAMED BY EXPERTS') + TX('a23_b', 90, 790, 86, 'History → ' + OR('anonymous stones')),
  (t, w, s) => { glt('a23_a', t, s + .02); pop('a23_t0', t, w('hidden') - .3, .35, 30); pop('a23_t1', t, w('melted') - .5, .35, 30); pop('a23_t2', t, w('recut') - .4, .35, 30); ['antwerp', 'tel', 'india'].forEach((x, i) => pop('a23_k' + i, t, w(x) - .3, .3, 20)); pop('a23_cap', t, w('experts', 1), .3, 0); glt('a23_b', t, w('anonymous') - .4); });
// 24 the ringleader claim; presumed innocent
scene(TX('a24_a', 90, 100, 90, '"Someone else gave the ' + OR('orders') + '"') + CAP('a24_cap', 96, 220, "CLAIM BY TWO SUSPECTS, AS REPORTED") + ROW('a24_r0', 'Investigators skeptical', 90, 320, false, 60) + ROW('a24_r1', 'Claim proven', 90, 440, true, 60) +
  ICO('a24_p', 1150, 170, I.prison(600)) + LBL('a24_l', 1200, 600, 'IN JAIL · AWAITING TRIAL', 38) + P('a24_pi', 90, 640, 1000, 260, `<div class="lbl26" style="position:absolute;left:40px;top:28px">UNDER FRENCH LAW, UNTIL A COURT RULES</div><div class="abs anton" style="left:40px;top:90px;font-size:110px;color:#7fd6ff">PRESUMED INNOCENT</div>`),
  (t, w, s) => { glt('a24_a', t, s + .02); pop('a24_cap', t, w('orders'), .3, 0); tk('a24_r0', t, w('skeptical')); tk('a24_r1', t, w('proven'), true); pop('a24_p', t, w('jail') - .4, .35, 30); pop('a24_l', t, w('trial') - .3, .3, 20); pop('a24_pi', t, w('presumed') - .4, .35, 30); });
// 25 the Louvre paid a price
scene(TX('a25_a', 90, 100, 100, 'The ' + OR('price')) + P('a25_d', 90, 260, 760, 300, `<div class="lbl26" style="position:absolute;left:36px;top:28px">FEBRUARY 2026</div><div class="abs anton" style="left:36px;top:90px;font-size:80px;line-height:1.1;white-space:normal;width:690px">Museum director <span style="color:#ff6b3d">resigns</span></div>`) +
  CAP('a25_cap', 96, 590, '"AN ACT OF RESPONSIBILITY" · FRENCH PRESIDENCY') + BIGN('a25_n', 960, 260, 'MUSEUMS + MONUMENTS: NEW SECURITY', '#7fd6ff', 150, 860) + TILE('a25_t', 960, 640, 520, 300, I.vault(240), 'Safekeeping', 'FRAGILE TREASURES MOVED'),
  (t, w, s) => { glt('a25_a', t, s + .02); pop('a25_d', t, w('february') - .3, .35, 30); pop('a25_cap', t, w('responsibility') - .5, .3, 0); pop('a25_n', t, w('france') - .3, .35, 30); cnt('a25_nn', t, w('nearly'), .9, 0, 198, v => '~' + Math.round(v)); pop('a25_t', t, w('safekeeping') - .5, .35, 30); });
// 26 July 2026: gallery reopens, cases without the eight jewels; crown restoration
scene(CH('a26_h', 96, 120, '// July 2026 · the Apollo Gallery reopens') + [0, 1, 2].map(i => CASE('a26_g' + i, 90 + i * 360, 180, 320, '', 'a26g' + i)).join('') + ST('a26_st', 220, 650, '8 JEWELS: NOT THERE', 72) +
  CRN('a26_c', 1200, 200, 560, 'a26', true) + ICO('a26_m', 1560, 520, I.magnify(220)) + TX('a26_a', 1150, 800, 72, 'Waiting for ' + OR('restoration')),
  (t, w, s) => { pop('a26_h', t, s + .02); [0, 1, 2].forEach(i => pop('a26_g' + i, t, w('cases') - .4 + i * .15, .35, 30)); stp('a26_st', t, w('not') - .1, -5); pop('a26_c', t, w('damaged') - .4, .35, 30); SET('a26eg', 'opacity', 0); pop('a26_m', t, w('careful') - .3, .35, 30); osc('a26_m', t, w('careful'), 20, 1); glt('a26_a', t, w('restoration') - .4); });
// 27 Interpol; 3 months or 40 years; a tiara becomes stones
scene(ICO('a27_i', 90, 120, I.interpol(300)) + TX('a27_a', 440, 150, 90, 'Listed as ' + OR('stolen')) + CAP('a27_cap', 446, 270, 'INTERPOL STOLEN WORKS OF ART DATABASE') +
  P('a27_bar', 90, 520, 1740, 150, `<div class="abs" id="a27_fill" style="left:20px;top:55px;height:40px;width:0;background:#ff6b3d;border-radius:20px"></div><div class="abs anton" style="left:30px;top:-80px;font-size:64px">3 MONTHS</div><div class="abs anton" style="right:30px;top:-80px;font-size:64px;color:#ff6b3d">40 YEARS</div>`) +
  ICO('a27_t', 300, 700, I.tiara(420, 'sapph', 'a27')) + TX('a27_ar', 830, 760, 110, '→') + ICO('a27_s', 1060, 700, I.stones(420)) + LBL('a27_l', 1520, 760, 'UNTRACEABLE?', 40),
  (t, w, s) => { pop('a27_i', t, s + .05, .35, 30); glt('a27_a', t, w('stolen') - .3); pop('a27_cap', t, w('pieces'), .3, 0); pop('a27_bar', t, w('three') - .4, .35, 30); $('a27_fill').style.width = (1700 * eo(p(t, w('three'), w('forty') - w('three') + .6))) + 'px';
    pop('a27_t', t, w('tiara') - .4, .35, 30); pop('a27_ar', t, w('become') - .2, .3, 20); pop('a27_s', t, w('handful') - .3, .35, 30); pop('a27_l', t, w('stones') - .1, .3, 20); });
// 28 where the case stands
scene(TX('a28_a', 90, 100, 100, 'Where it ' + OR('stands')) + ROW('a28_r0', '8 minutes to steal them', 90, 270, false, 70) + ROW('a28_r1', '4 men in custody within weeks', 90, 410, false, 70) + ROW('a28_r2', '1+ year of searching', 90, 550, false, 70) +
  ROW('a28_r3', '8 jewels: never found', 90, 690, true, 70) + ICO('a28_g', 1360, 300, I.garage(440)) + LBL('a28_l', 1380, 640, 'LAST SEEN: A GARAGE', 38),
  (t, w, s) => { glt('a28_a', t, s + .02); tk('a28_r0', t, w('steal')); tk('a28_r1', t, w('custody')); tk('a28_r2', t, w('searching')); pop('a28_g', t, w('last') - .4, .35, 30); pop('a28_l', t, w('garage') - .3, .3, 20); tk('a28_r3', t, w('never'), true); });
// 29 the twist: nine grabbed, one dropped
scene(CRN('a29_c', 1150, 140, 680, 'a29', true) + TX('a29_a', 90, 160, 150, OR('9') + ' grabbed.') + TX('a29_b', 90, 360, 150, OR('1') + ' dropped.') + TX('a29_c2', 90, 620, 96, 'The only one') + TX('a29_d', 90, 740, 96, OR('anyone has got back.')),
  (t, w, s) => { glt('a29_a', t, w('nine') - .3); glt('a29_b', t, w('dropped') - .3); pop('a29_c', t, w('crown') - .5, .4, 40); SET('a29eg', 'opacity', 0); glt('a29_c2', t, w('only') - .3); glt('a29_d', t, w('anyone') - .3); });
// 30 CTA
scene(TX('a30_a', 90, 120, 100, 'Where are the ' + OR('jewels') + ' now?') + TILE('a30_t0', 90, 330, 600, 380, I.garage(280), 'Hidden in Paris?') + TILE('a30_t1', 740, 330, 600, 380, I.stones(330), 'Cut into pieces?') +
  ICO('a30_ch', 1420, 360, `<svg width="360" height="300" viewBox="0 0 360 300"><path d="M30 30 H330 Q345 30 345 45 V200 Q345 215 330 215 H150 L80 280 V215 H30 Q15 215 15 200 V45 Q15 30 30 30Z" fill="#132a3b" stroke="#7fd6ff" stroke-width="8"/>${[0, 1, 2].map(i => `<rect x="60" y="${70 + i * 45}" width="${240 - i * 60}" height="18" rx="9" fill="#9dbccd"/>`).join('')}</svg>`) +
  TX('a30_b', 90, 820, 72, 'Tell me in the ' + OR('comments') + ' · sources in the description'),
  (t, w, s) => { glt('a30_a', t, s + .02); pop('a30_t0', t, w('hidden') - .3, .35, 30); pop('a30_t1', t, w('cut') - .3, .35, 30); pop('a30_ch', t, w('tell') - .3, .35, 30); glt('a30_b', t, w('comments') - .5); });
