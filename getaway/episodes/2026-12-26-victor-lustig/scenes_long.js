// ===== Victor Lustig, "the man who sold the Eiffel Tower" · scenes, one per narration block (all drawn by code; documents are RECONSTRUCTIONS)
const LET = (id, x, y, w, lid) => ICO(id, x, y, I.letter(w, lid));
const TOW = (id, x, y, h, tid, col) => ICO(id, x, y, I.eiffel(h, tid, col));
// 0 cold open: the forged letter, big, from frame 0
scene(LET('a0_l', 110, 110, 660, 'a0') + CH('a0_c', 900, 90, '// Paris · 1925 · as the story is told') + TX('a0_a', 900, 170, 110, 'Invitation to buy') + TX('a0_b', 900, 300, 110, OR('the Eiffel Tower')) +
  TILE('a0_t0', 900, 470, 290, 300, I.iron(200), '7,000 tons', 'OF IRON') + TILE('a0_t1', 1230, 470, 290, 300, I.hotel(220), 'Secret meeting') + TILE('a0_t2', 1560, 470, 290, 300, `<div class="anton" style="font-size:120px;color:#ff6b3d;line-height:1">5</div>`, 'Scrap dealers') +
  ST('a0_st', 1180, 840, 'SOLD FOR SCRAP', 80),
  (t, w, s) => { ONN(['a0_l']); $('a0_l').style.transform = `scale(${1 + .04 * Math.min(1, t / 6)})`; SET('a0k', 'opacity', t > w('eiffel') - .2 ? 1 : .25); SET('a0sl', 'opacity', t > w('seal') - .3 ? 1 : 0); sfx('a0_l', { t: w('seal') - .2, fx: 'thump' });
    pop('a0_c', t, .1); glt('a0_a', t, w('invites') - .3); glt('a0_b', t, w('eiffel') - .3); pop('a0_t2', t, w('five') - .3, .35, 30); pop('a0_t1', t, w('hotel') - .4, .35, 30); pop('a0_t0', t, w('scrap', 1) - .5, .35, 30); stp('a0_st', t, w('sold') - .1, -6); });
// 1 most famous con; no French court
scene(ICO('a1_m', 90, 170, I.conman(460, 'a1m')) + CH('a1_h', 96, 110, '// "Count" Victor Lustig') + TX('a1_a', 700, 150, 100, 'The most famous ' + OR('con')) + TOW('a1_e', 1560, 120, 520, 'a1e') +
  ROW('a1_r0', 'Sold the Eiffel Tower', 700, 330, false, 60) + ROW('a1_r1', 'Sold it again', 700, 450, false, 60) + ROW('a1_r2', 'Case heard in a French court', 700, 570, true, 60) +
  TX('a1_q', 700, 780, 84, 'What do the ' + OR('records') + ' show?'),
  (t, w, s) => { pop('a1_h', t, s + .02); pop('a1_m', t, s + .1, .35, 30); glt('a1_a', t, w('famous') - .3); pop('a1_e', t, w('eiffel') - .5, .35, 30); tk('a1_r0', t, w('sold')); tk('a1_r1', t, w('again')); tk('a1_r2', t, w('no french'), true); glt('a1_q', t, w('records') - .4); });
// 2 chapters
scene(TX('a2_a', 90, 110, 100, 'The ' + OR('file')) + ['The man with 47 names', 'The tower sale, step by step', 'The box that printed money', 'The fake $100 bills', 'The escape', 'One last document'].map((x, i) => ROW('a2_r' + i, x, 90, 260 + i * 112, i === 5, 56)).join('') +
  ICO('a2_f', 1250, 200, I.folder(440)) + ICO('a2_b', 1360, 640, I.bill(380, '100', 'a2b', true)),
  (t, w, s) => { glt('a2_a', t, s + .02); pop('a2_f', t, w('file') - .3, .35, 30); tk('a2_r0', t, w('names')); tk('a2_r1', t, w('step', 1)); tk('a2_r2', t, w('box')); tk('a2_r3', t, w('bills')); tk('a2_r4', t, w('escape')); tk('a2_r5', t, w('document'), true); pop('a2_b', t, w('fake') - .3, .35, 30); });
// 3 the birth story; no record
scene(DOC('a3_d', 110, 160, 760, 560, 'BIRTH REGISTER', 'SEARCHED 2015', [['CLAIMED', 'a3_f0'], ['TOWN', 'a3_f1'], ['FATHER', 'a3_f2'], ['ENTRY FOUND', 'a3_f3']]) + CAP('a3_cap', 110, 760, 'RECONSTRUCTION · SOURCE: SMITHSONIAN (2016)') +
  TX('a3_a', 980, 160, 96, 'Born in ' + OR('1890?')) + PL('a3_n', 980, 330, 820, 230, 'BIRTH ENTRY FOUND BY A LOCAL HISTORIAN', '0', '#ff6b3d', 130) + ST('a3_st', 1040, 650, 'NO RECORD', 90) + TX('a3_b', 980, 860, 72, 'Even the beginning may be a ' + OR('con.')),
  (t, w, s) => { pop('a3_d', t, s + .05, .35, 30); glt('a3_a', t, w('born') - .3); ty('a3_f0', t, w('born'), w('born') + .6, 'born 1890'); ty('a3_f1', t, w('small'), w('small') + .8, 'now Czech Republic'); ty('a3_f2', t, w('mayor') - .3, w('mayor') + .3, 'a mayor (?)');
    pop('a3_n', t, w('historian') - .3, .35, 30); ty('a3_f3', t, w('found') - .1, w('found') + .3, 'NONE'); pop('a3_cap', t, w('searched'), .3, 0); stp('a3_st', t, w('no') - .1, -6); glt('a3_b', t, w('even') - .3); });
// 4 47 names, passports, languages, scar, liners
scene(ICO('a4_m', 90, 170, I.conman(420, 'a4m')) + PL('a4_n', 640, 140, 560, 230, 'ALIASES (ONE COUNT)', '0', '#ff6b3d', 130) +
  [0, 1, 2, 3].map(i => ICO('a4_p' + i, 1260 + i * 70, 150 + (i % 2) * 20, I.pass(150, ['#7a2230', '#1f5f4a', '#1f3a5a', '#5e3a1f'][i]))).join('') +
  TILE('a4_t0', 640, 440, 360, 300, `<div class="anton" style="font-size:120px;color:#7fd6ff;line-height:1">5</div>`, 'Languages') + TILE('a4_t1', 1040, 440, 360, 300, `<svg width="160" height="120" viewBox="0 0 160 120"><path d="M30 20 L120 100" stroke="#ff3b47" stroke-width="16" stroke-linecap="round"/></svg>`, 'Scar', '"THE SCARRED"') +
  TILE('a4_t2', 1440, 440, 400, 300, I.steamer(300), 'Ocean liners') + TX('a4_a', 640, 820, 72, 'Cards with a ' + OR('charming stranger')),
  (t, w, s) => { pop('a4_m', t, s + .05, .35, 30); pop('a4_n', t, w('aliases') - .4, .35, 30); cnt('a4_nn', t, w('forty'), .8, 0, 47, fn); [0, 1, 2, 3].forEach(i => pop('a4_p' + i, t, w('passports') - .4 + i * .12, .3, 30));
    pop('a4_t0', t, w('five') - .3, .35, 30); pop('a4_t1', t, w('scar') - .3, .35, 30); SET('a4msc', 'opacity', t > w('scar') ? 1 : .2); pop('a4_t2', t, w('ocean') - .3, .35, 30); glt('a4_a', t, w('cards') - .3); });
// 5 Paris 1925, the newspaper
scene(TOW('a5_e', 1420, 60, 900, 'a5e') + CH('a5_h', 96, 110, '// Paris · 1925 · as told by a former agent') + ICO('a5_np', 100, 200, I.news(520)) + TX('a5_a', 100, 640, 96, 'Expensive to ' + OR('paint')) + TX('a5_b', 100, 760, 96, 'and to ' + OR('repair')) +
  CHIPR('a5_k', 760, 300, '"Ugly," say some', '#7fd6ff', 54) + TX('a5_c', 760, 450, 100, 'An ' + OR('opening.')),
  (t, w, s) => { pop('a5_h', t, s + .02); pop('a5_e', t, s + .1, .5, 40); pop('a5_np', t, w('newspaper') - .4, .35, 30); glt('a5_a', t, w('paint') - .4); glt('a5_b', t, w('repair') - .4); pop('a5_k', t, w('ugly') - .4, .3, 20); glt('a5_c', t, w('opening') - .3); SET('a5elt', 'opacity', Math.floor(t * 2) % 2 ? 1 : .3); });
// 6 built for 1889, never meant to last
scene(TOW('a6_e', 120, 90, 860, 'a6e') + TX('a6_a', 860, 140, 100, 'Built for ' + OR('1889')) + CHIPR('a6_k', 860, 300, "WORLD'S FAIR", '#7fd6ff', 54) +
  ROW('a6_r0', 'Meant to last forever', 860, 440, true, 60) + ROW('a6_r1', 'Called an eyesore', 860, 560, false, 60) + ROW('a6_r2', 'City wants it gone?', 860, 680, false, 60) + ST('a6_st', 960, 830, 'NOT CRAZY IN 1925', 72),
  (t, w, s) => { pop('a6_e', t, s + .05, .45, 40); glt('a6_a', t, w('built') - .3); pop('a6_k', t, w('fair') - .3, .3, 20); tk('a6_r0', t, w('forever'), true); tk('a6_r1', t, w('eyesore')); tk('a6_r2', t, w('rumor') + .4); stp('a6_st', t, w('crazy') - .1, -5); });
// 7 step one: paper, step two: letters, Hotel de Crillon
scene(TX('a7_a', 90, 110, 100, 'Step ' + OR('1') + ': paper') + LET('a7_l', 110, 260, 460, 'a7') + CAP('a7_cap', 110, 870, 'RECONSTRUCTION · INVENTED WORDING') +
  CHIPR('a7_k', 660, 300, 'Deputy Director General', '#7fd6ff', 52) + TX('a7_b', 660, 430, 100, 'Step ' + OR('2') + ': letters') +
  [0, 1, 2, 3, 4].map(i => ICO('a7_m' + i, 660 + i * 130, 590, I.mail(110))).join('') + ICO('a7_h', 1360, 520, I.hotel(460)) + LBL('a7_hl', 1380, 870, 'HOTEL DE CRILLON', 40),
  (t, w, s) => { glt('a7_a', t, s + .02); pop('a7_l', t, w('stationery') - .4, .35, 30); SET('a7sl', 'opacity', t > w('ministry') ? 1 : 0); pop('a7_cap', t, w('stationery'), .3, 0); pop('a7_k', t, w('deputy') - .3, .3, 20); glt('a7_b', t, w('letters') - .4);
    [0, 1, 2, 3, 4].forEach(i => pop('a7_m' + i, t, w('five') - .2 + i * .15, .3, 30)); pop('a7_h', t, w('suite') - .4, .35, 30); pop('a7_hl', t, w('hotel') - .2, .3, 20); });
// 8 step three: the meeting; 7,000 tons; secrecy
scene(TX('a8_a', 90, 110, 100, 'Step ' + OR('3') + ': the meeting') + TOW('a8_e', 110, 260, 620, 'a8e') + ICO('a8_ir', 470, 690, I.iron(360)) +
  BIGN('a8_n', 900, 270, 'TONS OF IRON (APPROX.)', '#e6f1f6', 140, 640) + CHIPR('a8_k', 900, 560, 'To the highest bidder', '#7fd6ff', 50) + ST('a8_st', 960, 700, 'TOP SECRET', 92) + TX('a8_b', 900, 880, 66, 'Secrecy explains ' + OR('everything.')),
  (t, w, s) => { glt('a8_a', t, s + .02); pop('a8_e', t, w('tower') - .4, .35, 30); pop('a8_ir', t, w('iron') - .3, .35, 30); $('a8_e').style.opacity = t > w('iron') ? .55 : $('a8_e').style.opacity; pop('a8_n', t, w('seven') - .4, .35, 30); cnt('a8_nn', t, w('seven'), .9, 0, 7000, num);
    pop('a8_k', t, w('highest') - .3, .3, 20); stp('a8_st', t, w('secret') - .1, -6); glt('a8_b', t, w('secrecy') - .3); });
// 9 tour, sealed bids, Poisson chosen
scene(TOW('a9_e', 90, 140, 700, 'a9e') + CAP('a9_cap', 90, 870, 'IN SOME VERSIONS ONLY') + TX('a9_a', 760, 130, 92, 'Sealed ' + OR('bids')) +
  [0, 1, 2, 3, 4].map(i => ICO('a9_b' + i, 760 + i * 210, 280, I.envelope(180, 'BID'))).join('') + P('a9_p', 760, 520, 1060, 300, `<div class="lbl26" style="position:absolute;left:40px;top:28px;color:#ff6b3d">CHOSEN IN ADVANCE</div><div class="abs anton" style="left:40px;top:80px;font-size:120px">ANDRÉ POISSON</div><div class="abs mono" style="left:40px;top:230px;font-size:30px;color:#9dbccd">SCRAP DEALER · NAME AS GIVEN IN THE STORY</div>`) +
  ST('a9_st', 1300, 860, 'THE BUYER', 70),
  (t, w, s) => { pop('a9_e', t, s + .05, .35, 30); pop('a9_cap', t, w('versions'), .3, 0); glt('a9_a', t, w('sealed') - .3); [0, 1, 2, 3, 4].forEach(i => pop('a9_b' + i, t, w('bids') - .3 + i * .12, .3, 30)); pop('a9_p', t, w('poisson') - .5, .35, 30); stp('a9_st', t, w('buyer') - .1, -5); });
// 10 the bribe
scene(TX('a10_a', 90, 110, 100, 'Poisson ' + OR('wins')) + TX('a10_b', 90, 250, 80, 'The cleverest ' + OR('move')) + CHIPR('a10_k', 90, 390, '"Officials are badly paid..."', '#7fd6ff', 52) +
  ICO('a10_c', 120, 520, I.cash(360)) + PL('a10_n', 620, 520, 520, 230, 'BRIBE + PRICE', '?', '#ff6b3d', 130) + CAP('a10_cap', 620, 780, 'ACCOUNTS GIVE DIFFERENT SUMS') +
  P('a10_p', 1220, 220, 620, 560, `<div class="lbl26" style="position:absolute;left:36px;top:28px;color:#ff6b3d">THE LOGIC</div><div class="abs anton" style="left:36px;top:90px;font-size:70px;line-height:1.1;white-space:normal;width:550px">A bribe <span style="color:#ff6b3d">proves</span> the official is real.</div>`) + TX('a10_q', 1220, 840, 60, 'Who would ' + OR('make that up?')),
  (t, w, s) => { glt('a10_a', t, s + .02); glt('a10_b', t, w('cleverest') - .3); pop('a10_k', t, w('hints') - .3, .3, 20); pop('a10_c', t, w('bribe') - .4, .35, 30); pop('a10_n', t, w('price') - .4, .35, 30); pop('a10_cap', t, w('accounts'), .3, 0); pop('a10_p', t, w('proves') - .6, .35, 30); glt('a10_q', t, w('who') - .3); });
// 11 flees; papers; nothing; comes back
scene(ICO('a11_np', 90, 240, I.news(460)) + TX('a11_a', 90, 120, 70, OR('Vienna') + ' (reportedly)') + CLK('a11_k', 640, 260) + ST('a11_st', 160, 700, 'NOTHING', 110) +
  P('a11_p', 1060, 160, 780, 260, `<div class="lbl26" style="position:absolute;left:36px;top:28px">POLICE REPORT</div><div class="abs anton" style="left:36px;top:80px;font-size:100px;color:#ff3b47">NONE FILED</div>`) + CAP('a11_cap', 1060, 440, 'IN THE STORY: TOO EMBARRASSED') +
  PL('a11_n', 1060, 540, 780, 230, 'MONTHS LATER: SAME TRICK', '0', '#e6f1f6', 130) + TX('a11_b', 1060, 850, 70, 'New ' + OR('dealers.')),
  (t, w, s) => { glt('a11_a', t, w('vienna') - .3); pop('a11_np', t, w('papers') - .4, .35, 30); pop('a11_k', t, w('weeks') - .3); $('a11_kt').textContent = 'WEEK ' + Math.max(1, Math.min(6, 1 + Math.floor((t - w('weeks')) * 2.5))); stp('a11_st', t, w('nothing') - .1, -6);
    pop('a11_p', t, w('embarrassed') - .4, .35, 30); pop('a11_cap', t, w('embarrassed'), .3, 0); pop('a11_n', t, w('six') - .4, .35, 30); cnt('a11_nn', t, w('six'), .5, 0, 6, fn); glt('a11_b', t, w('new') - .3); });
// 12 the legend; no trial
scene(TX('a12_a', 90, 110, 100, 'That is the ' + OR('legend')) + ICO('a12_s', 90, 330, I.steamer(480)) + LBL('a12_sl', 100, 610, 'TO THE UNITED STATES', 40) +
  SEARCH('a12_sr', 780, 270, 1060) + ROW('a12_r0', 'Police report', 780, 450, true, 60) + ROW('a12_r1', 'Court case', 780, 570, true, 60) + ROW('a12_r2', '1925 headline', 780, 690, true, 60) + ST('a12_st', 900, 850, 'NO TRIAL FOUND', 92),
  (t, w, s) => { glt('a12_a', t, w('legend') - .4); pop('a12_s', t, w('slips') - .3, .35, 30); pop('a12_sl', t, w('heads') - .2, .3, 20); pop('a12_sr', t, w('try') - .4, .35, 30); ty('a12_srt', t, w('try'), w('report') + .4, 'Lustig Eiffel Tower trial 1925');
    tk('a12_r0', t, w('report'), true); tk('a12_r1', t, w('court'), true); tk('a12_r2', t, w('headline'), true); stp('a12_st', t, w('trial') - .1, -6); });
// 13 the 1961 book by a former agent; official website cites no record
scene(ICO('a13_bk', 110, 160, I.book(440, 'THE MAN WHO', 'SOLD THE TOWER', '#1f3a5a')) + CAP('a13_cap', 110, 820, 'BOOK COVER REDRAWN · INVENTED DESIGN') + TX('a13_a', 700, 140, 120, OR('1961')) +
  P('a13_p', 700, 300, 1100, 240, `<div class="lbl26" style="position:absolute;left:36px;top:28px;color:#ff6b3d">TOLD BY</div><div class="abs anton" style="left:36px;top:76px;font-size:72px">James Johnson, ex-Secret Service</div><div class="abs mono" style="left:36px;top:176px;font-size:30px;color:#9dbccd">WITH WRITER FLOYD MILLER</div>`) +
  CHIPR('a13_k', 700, 590, 'He chased Lustig in the 1930s', '#7fd6ff', 50) + P('a13_w', 700, 720, 1100, 180, `<div class="lbl26" style="position:absolute;left:36px;top:24px">TOWER'S OFFICIAL WEBSITE</div><div class="abs anton" style="left:36px;top:70px;font-size:74px">Tells the tale. <span style="color:#ff3b47">Cites no record.</span></div>`) + CHIPR('a13_k2', 700, 940, 'Book: 14 years after his death', '#ff6b3d', 44),
  (t, w, s) => { pop('a13_bk', t, w('book') - .4, .35, 30); pop('a13_cap', t, w('book'), .3, 0); glt('a13_a', t, w('nineteen') - .3); pop('a13_p', t, w('james') - .4, .35, 30); pop('a13_k', t, w('chased') - .3, .3, 20); pop('a13_w', t, w('website') - .5, .35, 30); pop('a13_k2', t, w('fourteen') - .3, .3, 20); sfx('a13_w', { t: w('cites') - .1, fx: 'thump' }); });
// 14 maybe; the crime that caught him
scene(TX('a14_a', 90, 120, 130, 'Did it ' + OR('happen?')) + TX('a14_b', 90, 290, 110, CY('Maybe.')) + TOW('a14_e', 1440, 120, 760, 'a14e', '#5d6b78') +
  ROW('a14_r0', 'Capable of it', 90, 470, false, 60) + ROW('a14_r1', 'Tried in a French court', 90, 590, true, 60) + ROW('a14_r2', 'A buyer on the record', 90, 710, true, 60) + TX('a14_c', 90, 870, 76, 'The crime that caught him was ' + OR('ordinary.')),
  (t, w, s) => { glt('a14_a', t, s + .02); glt('a14_b', t, w('maybe') - .3); pop('a14_e', t, s + .2, .4, 30); tk('a14_r0', t, w('capable')); tk('a14_r1', t, w('french'), true); tk('a14_r2', t, w('buyer'), true); glt('a14_c', t, w('crime') - .3); });
// 15 the money box demo
scene(CH('a15_h', 96, 110, '// America · the "money box"') + ICO('a15_mb', 110, 190, I.mbox(760, 'a15')) + CAP('a15_cap', 110, 830, 'INVENTED DRAWING · NOT THE REAL BOX') +
  ROW('a15_r0', 'Rollers and dials', 990, 200, false, 60) + ROW('a15_r1', 'Radium + chemicals', 990, 320, false, 60) + PL('a15_n', 990, 440, 820, 230, 'HOURS TO "COPY" A $100 BILL', '0', '#ff6b3d', 130) +
  TX('a15_a', 990, 760, 100, '1 in ' + OR('→ 2 out')),
  (t, w, s) => { pop('a15_h', t, s + .02); pop('a15_mb', t, w('box') - .4, .35, 30); pop('a15_cap', t, w('wooden'), .3, 0); tk('a15_r0', t, w('rollers')); tk('a15_r1', t, w('radium')); pop('a15_n', t, w('hours') - .4, .35, 30); cnt('a15_nn', t, w('six'), .5, 0, 6, fn);
    const a = w('fed') - .1, b = w('later'); SET('a15bi', 'opacity', t > a && t < a + 1.2 ? 1 : 0); SET('a15bo', 'opacity', t > b ? 1 : 0); ['a15r0', 'a15r1'].forEach((r, k) => rot(r, t > a ? (t - a) * 160 * (k ? -1 : 1) : 0)); SET('a15led', 'fill', t > a && Math.floor(t * 3) % 2 ? '#ff6b3d' : '#7fd6ff');
    glt('a15_a', t, w('two') - .4); sfx('a15_mb', { t: a, fx: 'rattle', d: 1 }); });
// 16 the hidden bill; prices; victims silent
scene(ICO('a16_mb', 90, 200, I.mbox(640, 'a16')) + ST('a16_st', 200, 780, 'HIDDEN INSIDE', 84) + PL('a16_n', 900, 150, 900, 230, 'USUAL PRICE (REPORTED)', '$0', '#e6f1f6', 130) + PL('a16_m', 900, 420, 900, 230, 'ONE BUYER (REPORTEDLY)', '$0', '#ff6b3d', 130) +
  TX('a16_a', 900, 700, 66, 'Complaining meant admitting') + TX('a16_b', 900, 790, 66, 'you tried to ' + OR('print money.')),
  (t, w, s) => { ONN(['a16_mb']); SET('a16bo', 'opacity', 1); SET('a16hd', 'opacity', t > w('hidden') - .2 ? 1 : 0); stp('a16_st', t, w('hidden'), -6); pop('a16_n', t, w('ten') - .4, .35, 30); cnt('a16_nn', t, w('ten'), .8, 0, 10000, fmt); pop('a16_m', t, w('forty') - .4, .35, 30); cnt('a16_mn', t, w('forty'), .8, 0, 46000, fmt);
    glt('a16_a', t, w('complaining') - .3); glt('a16_b', t, w('print') - .4); });
// 17 stories that sound too good: Texas sheriff, Capone
scene(TX('a17_a', 90, 110, 96, 'Stories that sound ' + OR('too good')) + TILE('a17_t0', 90, 280, 520, 420, I.mbox(300, 'a17'), 'A Texas sheriff', 'REPORTEDLY') +
  P('a17_p', 680, 280, 1150, 420, `<div class="lbl26" style="position:absolute;left:40px;top:28px;color:#ff6b3d">THE CAPONE STORY (UNPROVEN)</div>` + [['Borrowed', '$50,000'], ['Returned', '$50,000'], ['"Reward"', '$5,000']].map(([a, b], i) => `<div class="abs anton" id="a17_l${i}" style="left:40px;top:${90 + i * 100}px;font-size:76px;opacity:0">${a} <span style="color:${i === 2 ? '#ff6b3d' : '#7fd6ff'}">${b}</span></div>`).join('')) +
  ST('a17_st', 1000, 800, 'NEVER PROVEN', 90),
  (t, w, s) => { glt('a17_a', t, s + .02); pop('a17_t0', t, w('texas') - .4, .35, 30); pop('a17_p', t, w('borrowed') - .5, .35, 30); pop('a17_l0', t, w('borrowed') - .1, .3, 20); pop('a17_l1', t, w('returned') - .1, .3, 20); pop('a17_l2', t, w('five') - .2, .3, 20); stp('a17_st', t, w('never') - .1, -6); });
// 18 what is proven: counterfeiting
scene(TX('a18_a', 90, 110, 110, 'What is ' + OR('proven')) + CH('a18_h', 96, 260, '// around 1930') + TILE('a18_t0', 90, 340, 520, 400, I.plate(320), 'A partner', 'MADE THE PLATES') + TILE('a18_t1', 650, 340, 520, 400, I.man(110), 'Lustig', 'HANDLED THE SELLING') +
  [0, 1, 2, 3].map(i => ICO('a18_b' + i, 1240 + (i % 2) * 40, 300 + i * 120, I.bill(520, '100'))).join('') + TX('a18_c', 90, 860, 70, 'Good enough to fool ' + OR('banks')),
  (t, w, s) => { glt('a18_a', t, s + .02); pop('a18_h', t, w('nineteen') - .2); pop('a18_t0', t, w('plates') - .5, .35, 30); pop('a18_t1', t, w('selling') - .5, .35, 30); [0, 1, 2, 3].forEach(i => pop('a18_b' + i, t, w('fake') - .3 + i * .15, .3, 30)); glt('a18_c', t, w('fool') - .3); });
// 19 federal case; $2 million+
scene(ST('a19_st', 120, 130, 'NOT A LEGEND', 100) + TX('a19_a', 90, 330, 100, 'A ' + OR('federal case')) + BIGN('a19_n', 90, 500, 'FAKE NOTES RECOVERED, AGENTS LATER SAID', '#ff6b3d', 150, 900) +
  ICO('a19_c', 1150, 160, I.stack(560)) + TX('a19_q', 1060, 760, 66, 'Still in circulation? ' + OR('Unknown.')) + CHIPR('a19_k', 960, 880, 'An expert later called them "SUPERNOTES"', '#7fd6ff', 42),
  (t, w, s) => { stp('a19_st', t, s + .15, -5); glt('a19_a', t, w('federal') - .3); pop('a19_n', t, w('recovered') - .4, .35, 30); cnt('a19_nn', t, w('two'), .9, 0, 2000000, fmt); $('a19_nn').textContent += t > w('two') + .9 ? '+' : ''; pop('a19_c', t, w('million') - .4, .35, 30); glt('a19_q', t, w('nobody') - .3); pop('a19_k', t, w('supernotes') - .5, .3, 20); });
// 20 May 1935: arrest, key, locker, plates + $51,000
scene(CH('a20_h', 96, 110, '// May 1935 · New York') + ICO('a20_k', 110, 200, I.lkey(560)) + LBL('a20_kl', 120, 560, 'FOUND IN HIS POCKET', 40) + ICO('a20_lk', 760, 170, I.locker(520)) + LBL('a20_ll', 770, 660, 'TIMES SQUARE SUBWAY LOCKER', 36) +
  ICO('a20_pl', 1380, 170, I.plate(420)) + PL('a20_n', 1360, 430, 480, 230, 'COUNTERFEIT', '$0', '#ff6b3d', 110) + ST('a20_st', 1000, 800, 'ARRESTED', 100),
  (t, w, s) => { pop('a20_h', t, s + .02); stp('a20_st', t, w('arrest') - .1, -6); pop('a20_k', t, w('key') - .4, .35, 30); pop('a20_kl', t, w('pocket') - .2, .3, 20); pop('a20_lk', t, w('locker') - .4, .35, 30); pop('a20_ll', t, w('subway') - .2, .3, 20);
    pop('a20_pl', t, w('plates') - .4, .35, 30); pop('a20_n', t, w('fifty') - .4, .35, 30); cnt('a20_nn', t, w('fifty'), .9, 0, 51000, fmt); });
// 21 the tip: a suspicion
scene(TX('a21_a', 90, 120, 100, 'Who ' + OR('tipped them off?')) + QUOTEP('a21_q', 90, 290, 1000, 380, 'A FORMER AGENT, WRITING LATER (PARAPHRASED)', 60) + ICO('a21_c', 1200, 300, I.car(520)) + LBL('a21_cl', 1220, 560, 'HER CAR', 40) +
  ST('a21_st', 260, 760, 'SUSPICION, NOT PROOF', 80) + CHIPR('a21_k', 1200, 700, 'The locker was real', '#7fd6ff', 54),
  (t, w, s) => { glt('a21_a', t, s + .02); pop('a21_q', t, w('former') - .4, .35, 30); ty('a21_qt', t, w('always') - .2, w('jealous') + 1.2, 'They always suspected a jealous companion.'); pop('a21_c', t, w('car') - .5, .35, 30); pop('a21_cl', t, w('car') - .2, .3, 20);
    stp('a21_st', t, w('suspicion') - .1, -5); pop('a21_k', t, w('locker') - .3, .3, 20); });
// 22 Sept 1, 1935: the window, white cloth
scene(ICO('a22_b', 140, 110, I.jailwin(700, 'a22')) + ICO('a22_c', 1060, 110, I.cal(300, 'SEP', '1')) + TX('a22_y', 1400, 150, 120, OR('1935')) + CHIPR('a22_k', 1060, 440, 'Waiting for trial', '#7fd6ff', 54) +
  TX('a22_a', 1060, 580, 90, '3rd-floor ' + OR('window')) + TX('a22_d', 1060, 720, 80, '"Washing the ' + OR('glass') + '"'),
  (t, w, s) => { ONN(['a22_b']); SET('a22rope', 'opacity', 0); SET('a22fig', 'opacity', t > w('appears') - .2 ? 1 : 0); pop('a22_c', t, s + .1, .35, 30); glt('a22_y', t, w('nineteen') - .2); pop('a22_k', t, w('waiting') - .3, .3, 20); glt('a22_a', t, w('third') - .3);
    $('a22_b').style.transform = `scale(${1 + .05 * Math.min(1, (t - s) / 8)})`; const fg = $('a22fig'); if (fg) fg.setAttribute('transform', t > w('washing') ? `translate(${Math.sin((t - w('washing')) * 9) * 6} 0)` : ''); glt('a22_d', t, w('washing') - .3); });
// 23 the bedsheet rope; a dozen watch; drives away
scene(ICO('a23_b', 140, 110, I.jailwin(700, 'a23')) + ROW('a23_r0', 'Grille already cut', 1000, 150, false, 58) + ROW('a23_r1', 'Rope of bed sheets', 1000, 270, false, 58) +
  PL('a23_n', 1000, 400, 820, 230, 'WATCHING FROM A BAR', '0', '#e6f1f6', 130) + ICO('a23_car', 1000, 690, I.car(360)) + ST('a23_st', 1400, 760, 'PLATE: NOT NOTED', 64),
  (t, w, s) => { ONN(['a23_b']); const rp = $('a23rope'); const k = cl((t - w('rope') + .3) / 1.4); rp.style.strokeDasharray = '26 8'; rp.style.clipPath = `inset(0 0 ${(1 - k) * 100}% 0)`;
    const d = cl((t - w('climb')) / 2.2); const fg = $('a23fig'); fg.setAttribute('transform', `translate(0 ${d * 400})`); fg.style.opacity = t > w('drives') ? 0 : 1;
    tk('a23_r0', t, w('cut')); tk('a23_r1', t, w('sheets')); pop('a23_n', t, w('dozen') - .4, .35, 30); cnt('a23_nn', t, w('dozen'), .6, 0, 12, v => '~' + Math.round(v)); slideX('a23_car', t, w('drives') - .4, .5, -200); stp('a23_st', t, w('license') - .1, -5); });
// 24 27 days; Pittsburgh; tape over the scar; "Well, boys, here I am."
scene(PL('a24_n', 90, 120, 560, 230, 'DAYS ON THE RUN', '0', '#ff6b3d', 130) + ICO('a24_c', 90, 420, I.cal(260, 'SEP', '28')) + LBL('a24_cl', 90, 720, 'PITTSBURGH', 46) +
  ICO('a24_m', 720, 150, I.conman(420, 'a24m')) + ROW('a24_r0', 'Mustache shaved', 1240, 180, false, 56) + ROW('a24_r1', 'Scar under tape', 1240, 300, false, 56) +
  QUOTEP('a24_q', 1180, 450, 680, 330, 'AS REPORTED, 1935', 70),
  (t, w, s) => { pop('a24_n', t, s + .05, .35, 30); cnt('a24_nn', t, s + .1, .9, 0, 27, fn); pop('a24_c', t, w('twenty', 1) - .4, .35, 30); pop('a24_cl', t, w('pittsburgh') - .2, .3, 20); pop('a24_m', t, w('shaved') - .6, .35, 30);
    tk('a24_r0', t, w('mustache')); tk('a24_r1', t, w('tape')); const sc = $('a24msc'); if (sc) { sc.setAttribute('stroke', t > w('tape') ? '#d9cfb0' : '#ff3b47'); sc.setAttribute('stroke-width', t > w('tape') ? 22 : 7); }
    pop('a24_q', t, w('close') - .3, .35, 30); ty('a24_qt', t, w('well'), w('am') + .4, '“Well, boys, here I am.”'); });
// 25 guilty; 20 years; Alcatraz, prisoner 300
scene(ICO('a25_g', 90, 160, I.gavel(300)) + ROW('a25_r0', 'Pleads guilty', 90, 470, false, 60) + CHIPR('a25_k', 420, 180, 'Partner testifies', '#7fd6ff', 44) + PL('a25_n', 90, 600, 600, 230, 'YEARS', '0', '#ff6b3d', 130) +
  ICO('a25_i', 780, 140, I.island(1060)) + CH('a25_c', 800, 640, '// April 1936 · as "Robert Miller"') + PL('a25_p', 800, 720, 1040, 230, 'ALCATRAZ PRISONER NUMBER', '0', '#e6f1f6', 130),
  (t, w, s) => { pop('a25_k', t, w('partner') - .3, .3, 20); pop('a25_g', t, w('guilty') - .5, .35, 30); sfx('a25_g', { t: w('guilty'), fx: 'thump' }); tk('a25_r0', t, w('guilty')); pop('a25_n', t, w('judge') - .2, .35, 30); cnt('a25_nn', t, w('twenty'), .6, 0, 20, fn);
    pop('a25_i', t, w('alcatraz') - .6, .45, 40); pop('a25_c', t, w('april') - .3); pop('a25_p', t, w('prisoner') - .4, .35, 30); cnt('a25_pn', t, w('three'), .7, 0, 300, fn); });
// 26 1,000+ medical requests; Springfield; died 1947
scene(TX('a26_a', 90, 110, 96, 'Still ' + OR('talking')) + PL('a26_n', 90, 260, 760, 230, 'MEDICAL REQUESTS IN HIS FILE', '0', '#ff6b3d', 130) + CAP('a26_cap', 90, 510, '+ 507 PRESCRIPTIONS · PRISON RECORDS') + ROW('a26_r0', 'Faking?', 90, 560, true, 64) +
  ICO('a26_mb', 900, 160, I.medbox(260)) + LBL('a26_ml', 900, 450, 'SPRINGFIELD, MISSOURI', 40) + ICO('a26_c', 1360, 140, I.cal(320, 'MAR', '11')) + TX('a26_y', 1360, 520, 140, OR('1947')) + TX('a26_b', 900, 760, 80, 'He died a ' + OR('federal prisoner.')),
  (t, w, s) => { glt('a26_a', t, s + .02); pop('a26_n', t, w('file') - .3, .35, 30); cnt('a26_nn', t, w('thousand') - .3, 1.2, 0, 1192, num); pop('a26_cap', t, w('prescriptions') - .3, .3, 0); tk('a26_r0', t, w('not'), true);
    pop('a26_mb', t, w('hospital') - .5, .35, 30); pop('a26_ml', t, w('springfield') - .2, .3, 20); pop('a26_c', t, w('march') - .4, .35, 30); glt('a26_y', t, w('nineteen') - .2); glt('a26_b', t, w('died') + .6); });
// 27 nobody noticed; 1949; "His name was Victor."
scene(TX('a27_a', 90, 120, 100, 'Almost nobody ' + OR('noticed')) + PL('a27_n', 90, 290, 600, 230, 'DEATH MADE PUBLIC', '0', '#e6f1f6', 130) + ICO('a27_g', 120, 580, I.gavel(260)) + LBL('a27_gl', 400, 680, 'A COURT CASE', 40) +
  QUOTEP('a27_q', 780, 260, 1060, 420, 'HIS BROTHER, IN COURT, 1949 (AS REPORTED)', 74),
  (t, w, s) => { glt('a27_a', t, s + .02); pop('a27_n', t, w('news') - .3, .35, 30); cnt('a27_nn', t, w('nineteen'), .8, 1947, 1949, fn); pop('a27_g', t, w('court') - .4, .35, 30); pop('a27_gl', t, w('court') - .2, .3, 20);
    pop('a27_q', t, w('asked') - .4, .35, 30); ty('a27_qt', t, w('yes') - .1, w('victor') + .5, '“Yes... His name was Victor.”'); });
// 28 the record: legend vs paper
scene(TX('a28_a', 90, 100, 100, 'The ' + OR('record')) + P('a28_l', 90, 250, 820, 640, `<div class="lbl26" style="position:absolute;left:36px;top:28px;color:#ff3b47">STORIES</div>`) + P('a28_r', 1000, 250, 830, 640, `<div class="lbl26" style="position:absolute;left:36px;top:28px;color:#7fd6ff">ON PAPER</div>`) +
  ROW('a28_l0', 'Tower sale: never tried', 120, 330, true, 52) + ROW('a28_l1', 'Money box: told by others', 120, 450, true, 52) + ROW('a28_l2', 'Capone reward', 120, 570, true, 52) +
  ROW('a28_r0', 'Counterfeit bills', 1030, 330, false, 52) + ROW('a28_r1', 'The locker key', 1030, 450, false, 52) + ROW('a28_r2', 'Bed sheet escape', 1030, 570, false, 52) + ROW('a28_r3', 'Alcatraz no. 300', 1030, 690, false, 52),
  (t, w, s) => { glt('a28_a', t, s + .02); pop('a28_l', t, w('tower') - .5, .35, 30); pop('a28_r', t, w('counterfeit') - .5, .35, 30); tk('a28_l0', t, w('legend'), true); tk('a28_l1', t, w('victims'), true); tk('a28_l2', t, w('victims') + .6, true);
    tk('a28_r0', t, w('counterfeit') + .2); tk('a28_r1', t, w('locker')); tk('a28_r2', t, w('escape')); tk('a28_r3', t, w('alcatraz')); sfx('a28_r', { t: w('paper') - .1, fx: 'thump' }); });
// 29 the twist: apprentice salesman
scene(ICO('a29_c', 120, 120, I.cert(770, 'a29')) + TX('a29_a', 1040, 220, 110, 'He "sold" the') + TX('a29_b', 1040, 350, 110, OR('Eiffel Tower.')) + TX('a29_c2', 1040, 560, 96, 'Official job:') + TX('a29_d', 1040, 680, 96, OR('apprentice')) + TX('a29_e', 1040, 790, 96, OR('salesman.')),
  (t, w, s) => { pop('a29_c', t, w('certificate') - .5, .35, 30); $('a29_c').style.transform += ` scale(${1 + .05 * cl((t - w('occupation')) / 3)})`; SET('a29hl', 'opacity', t > w('occupation') ? .85 : 0);
    glt('a29_a', t, w('sold') - .4); glt('a29_b', t, w('eiffel') - .2); glt('a29_c2', t, w('listed') - .4); glt('a29_d', t, w('apprentice') - .2); glt('a29_e', t, w('salesman') - .2); sfx('a29_e', { t: w('salesman'), fx: 'thump' }); });
// 30 CTA
scene(TX('a30_a', 90, 140, 96, 'Which part ' + OR('surprised you') + ' more?') + TILE('a30_t0', 160, 330, 700, 460, I.eiffel(280, 'a30e'), 'The tower sale', 'NOBODY CAN PROVE IT') + TX('a30_or', 920, 500, 100, OR('or')) +
  TILE('a30_t1', 1080, 330, 700, 460, I.lkey(300, '1935'), 'The locker key', 'IT SENT HIM TO ALCATRAZ') + MO('a30_s', 160, 880, 34, 'SOURCES IN THE DESCRIPTION'),
  (t, w, s) => { glt('a30_a', t, s + .02); pop('a30_t0', t, w('tower') - .4, .35, 30); pop('a30_or', t, w('or') - .2, .3, 20); pop('a30_t1', t, w('locker') - .4, .35, 30); pop('a30_s', t, w('sources') - .3, .3, 20); });
