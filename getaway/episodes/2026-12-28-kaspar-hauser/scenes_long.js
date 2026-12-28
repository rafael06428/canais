// ===== Kaspar Hauser (Nuremberg 1828 - Ansbach 1833) · scenes, one per narration block (all drawn by code; letters/notes are RECONSTRUCTIONS, figures are generic)
const KQ = (id, x, y, txt, col = '#e6f1f6', fs = 44) => CHIPR(id, x, y, txt, col, fs);
const KHFLOOR = () => SVG(`<rect x="0" y="860" width="1920" height="220" fill="#0f2231"/><path d="M0 860 H1920" stroke="#1f3a50" stroke-width="5"/>`);
// 0 cold open: two sealed letters, big, from frame 0
scene(KHFLOOR() + ICO('a0_l1', 90, 230, I.khlet(560, 'a0l1')) + ICO('a0_l2', 300, 500, I.khlet(520, 'a0l2')) + CH('a0_h', 96, 120, '// Nuremberg · 26 May 1828') +
  TX('a0_a', 960, 170, 110, 'Two ' + OR('letters')) + TILE('a0_t0', 960, 360, 290, 250, `<div class="anton" style="font-size:110px;color:#ff6b3d;line-height:1">?</div>`, 'Home') +
  TILE('a0_t1', 1275, 360, 290, 250, `<div class="anton" style="font-size:110px;color:#ff6b3d;line-height:1">?</div>`, 'Age') + TILE('a0_t2', 1590, 360, 290, 250, `<div class="anton" style="font-size:96px;color:#7fd6ff;line-height:1">FEW</div>`, 'Words') +
  ST('a0_st', 1080, 700, 'IDENTITY UNKNOWN', 76),
  (t, w, s) => { ONN(['a0_l1', 'a0_l2', 'a0_a']); $('a0_l1').style.transform = `rotate(${-6 + Math.sin(t * .8) * 1.5}deg) scale(${1 + .04 * Math.min(1, t / 8)})`; $('a0_l2').style.transform = `rotate(${5 + Math.sin(t * .7 + 1) * 1.5}deg)`;
    pop('a0_h', t, .1); pop('a0_t0', t, w('lives') - .3, .35, 30); pop('a0_t1', t, w('age') - .3, .35, 30); pop('a0_t2', t, w('sentence') - .4, .35, 30); stp('a0_st', t, w('nobody') - .1, -5); });
// 1 Nuremberg 1828: the boy walks in; three labels
scene(SVG(`<rect x="0" y="830" width="1920" height="250" fill="#132a3b"/>${[...Array(9)].map((_, i) => `<path d="M${i * 230} 830 v-${180 + (i % 3) * 70} l60 -50 l60 50 v${180 + (i % 3) * 70}" fill="#0d2233" stroke="#1f3a50" stroke-width="4"/>`).join('')}`) +
  CH('a1_h', 96, 120, '// Nuremberg, Germany · 26 May 1828') + ICO('a1_b', 140, 220, I.khboy(300, 'a1b')) + TX('a1_n', 640, 190, 130, 'Kaspar ' + OR('Hauser')) +
  KQ('a1_c0', 640, 400, 'LOST PRINCE?', '#d6b25a', 60) + KQ('a1_c1', 1060, 400, 'LIAR?', '#ff3b47', 60) + KQ('a1_c2', 1330, 400, 'VICTIM?', '#7fd6ff', 60) + ST('a1_st', 700, 600, 'THE RECORDS SAY...', 80),
  (t, w, s) => { const k = p(t, s, 5); $('a1_b').style.opacity = 1; $('a1_b').style.transform = `translateX(${-300 + 300 * eo(k)}px) rotate(${Math.sin(t * 6) * 2}deg)`; pop('a1_h', t, s + .05);
    glt('a1_n', t, w('kaspar') - .3); pop('a1_c0', t, w('prince') - .3, .3, 20); pop('a1_c1', t, w('liar') - .3, .3, 20); pop('a1_c2', t, w('victim') - .3, .3, 20); stp('a1_st', t, w('records') - .1, -4); });
// 2 the case file checklist
scene(CH('a2_h', 96, 120, '// Case file · Kaspar Hauser') + ICO('a2_f', 1400, 300, I.folder(380)) +
  [['Two letters, no real names', 'letters'], ['A boy who drinks only water', 'water'], ['A dark room', 'dark'], ['A wound in a garden', 'wound'], ['A note written backwards', 'backwards'], ['3 DNA tests that disagree', 'dna']].map(([x], i) => ROW('a2_r' + i, x, 110, 200 + i * 128, i === 5, 58)).join(''),
  (t, w, s) => { pop('a2_h', t, s + .05); pop('a2_f', t, s + .1); ['letters', 'water', 'dark', 'wound', 'backwards', 'dna'].forEach((x, i) => tk('a2_r' + i, t, w(x) + .1, i === 5)); });
// 3 the shoemaker, the envelope, the captain
scene(SVG(`<path d="M1180 860 V360 Q1180 200 1340 200 Q1500 200 1500 360 V860" fill="none" stroke="#4a5963" stroke-width="60"/><rect x="0" y="860" width="1920" height="220" fill="#132a3b"/>`) +
  CH('b3_h', 96, 120, '// A city gate · Nuremberg') + ICO('b3_m', 160, 500, I.man(170, '#d6b25a')) + LBL('b3_ml', 110, 880, 'SHOEMAKER') + ICO('b3_b', 1260, 420, I.khboy(220, 'b3b')) +
  ICO('b3_e', 470, 340, I.envelope(560, 'TO: A CAVALRY CAPTAIN')) + TX('b3_t', 470, 170, 96, 'Walk him to the ' + OR('captain')),
  (t, w, s) => { pop('b3_h', t, s + .05); pop('b3_m', t, s + .1); pop('b3_ml', t, s + .3); pop('b3_b', t, w('swaying') - .4); pop('b3_e', t, w('envelope') - .4, .4, 50); glt('b3_t', t, w('walks') - .3); osc('b3_b', t, w('swaying'), 6, 1.2, 90); });
// 4 letter 1: unsigned, "the place is unnamed"
scene(CH('b4_h', 96, 120, '// Letter 1 · reconstruction of what it says') + DOC('b4_d', 96, 200, 1100, 620, 'LETTER 1 · NO SIGNATURE', 'RECONSTRUCTION', [['FROM:', 'b4_f0', 6], ['PLACE:', 'b4_f1', 5], ['KEPT SINCE:', 'b4_f2', 0], ['OUTSIDE:', 'b4_f3', 3]]) +
  ICO('b4_l', 1300, 260, I.khlet(500, 'b4l')) + ST('b4_st', 1340, 700, 'UNSIGNED', 90) + SRC('b4_s', 'Source: the letter as quoted in the published case records (Feuerbach 1832)', 1000),
  (t, w, s) => { pop('b4_h', t, s + .05); pop('b4_d', t, s + .1); pop('b4_l', t, s + .3); stp('b4_st', t, w('signature') - .1, -6);
    ty('b4_f0', t, w('bavarian') - .2, w('bavarian') + .6, 'THE BAVARIAN BORDER'); ty('b4_f1', t, w('unnamed') - .3, w('unnamed') + .4, 'UNNAMED'); ty('b4_f2', t, w('october') - .2, w('october') + .7, '7 OCT 1812'); ty('b4_f3', t, w('single') - .2, w('single') + .7, 'NOT ONE STEP'); pop('b4_s', t, s + 1); });
// 5 letter 2: "from his mother"
scene(CH('b5_h', 96, 120, '// Letter 2 · it claims to be from his mother') + DOC('b5_d', 96, 200, 1100, 620, 'LETTER 2 · "MOTHER"', 'RECONSTRUCTION', [['NAME:', 'b5_f0', 7], ['BORN:', 'b5_f1', 7], ['FATHER:', 'b5_f2', 5], ['STATUS:', 'b5_f3', 5]]) +
  ICO('b5_l1', 1290, 230, I.khlet(270, 'b5a')) + ICO('b5_l2', 1600, 230, I.khlet(270, 'b5b')) + TX('b5_eq', 1530, 260, 110, OR('=')) + ST('b5_st', 1250, 560, 'ONE WRITER?', 84),
  (t, w, s) => { pop('b5_h', t, s + .05); pop('b5_d', t, s + .1); ty('b5_f0', t, w('kaspar') - .2, w('kaspar') + .4, 'KASPAR'); ty('b5_f1', t, w('april') - .2, w('april') + .8, '30 APRIL 1812');
    ty('b5_f2', t, w('sixth') - .6, w('sixth') + .6, 'CAVALRY, 6TH REGIMENT'); ty('b5_f3', t, w('dead') - .2, w('dead') + .3, 'DEAD'); pop('b5_l1', t, w('analysts') - .4); pop('b5_l2', t, w('analysts') - .2); pop('b5_eq', t, w('both') - .3); stp('b5_st', t, w('both') + .1, -6); });
// 6 the stable: "I want to be a cavalryman" / "Horse. Horse."
scene(CH('b6_h', 96, 120, '// The captain is not home · the stable') + ICO('b6_hh', 1300, 260, I.hhead(520)) + QUOTEP('b6_q', 96, 220, 1120, 400, 'THE ONLY SENTENCE HE REPEATS', 72) +
  TX('b6_t', 96, 720, 150, OR('Horse.') + ' Horse.'),
  (t, w, s) => { pop('b6_h', t, s + .05); pop('b6_q', t, s + .15); ty('b6_qt', t, w('want') - .2, w('was') + .1, '"I WANT TO BE A CAVALRYMAN, LIKE MY FATHER WAS."'); pop('b6_hh', t, w('horses') - .4, .4, 50); glt('b6_t', t, w('horse', 1) - .2); });
// 7 the police station: questions, then he writes his name
scene(CH('b7_h', 96, 120, '// Police station · Nuremberg') + LOG('b7_lg', 96, 200, 820, ['WHERE FROM?  ...', 'HOW OLD?    ...', 'WHO SENT YOU? ...'], 'QUESTIONS') +
  P('b7_p', 1000, 220, 820, 420, `<div class="abs" id="b7_n" style="left:60px;top:150px;font-family:Inter;font-style:italic;font-weight:700;font-size:110px;color:#e6f1f6"></div><div class="lbl26" style="position:absolute;left:60px;top:40px;color:#ff6b3d">HE WRITES</div>`) +
  ICO('b7_q', 1560, 470, I.quill(220)) + ST('b7_st', 980, 720, 'THE ONLY CLEAR ANSWER', 58) + TX('b7_k', 96, 780, 96, '"I don\'t ' + OR('know') + '"'),
  (t, w, s) => { pop('b7_h', t, s + .05); pop('b7_lg', t, s + .1); [0, 1, 2].forEach(i => pop('b7_lgr' + i, t, s + .3 + i * .5, .3, 10)); glt('b7_k', t, w('know') - .3); pop('b7_p', t, w('pen') - .4); pop('b7_q', t, w('pen') - .2);
    ty('b7_n', t, w('careful') - .1, w('hauser') + .3, 'Kaspar Hauser'); stp('b7_st', t, w('only') - .1, -4); });
// 8 food, candle, clock
scene(CH('b8_h', 96, 120, '// His first days') + ROW('b8_r0', 'Meat', 110, 230, true, 72) + ROW('b8_r1', 'Beer', 110, 370, true, 72) + ROW('b8_r2', 'Bread', 110, 510, false, 72) + ROW('b8_r3', 'Water', 110, 650, false, 72) +
  ICO('b8_c', 760, 300, I.candle(200, 'b8c')) + ST('b8_st', 620, 770, 'BURNED HIS FINGERS', 64) + ICO('b8_k', 1300, 160, I.pclock(330, 'b8k')) + TX('b8_t', 96, 920, 90, 'Never seen ' + OR('the world?')),
  (t, w, s) => { pop('b8_h', t, s + .05); tk('b8_r0', t, w('meat'), true); tk('b8_r1', t, w('beer'), true); tk('b8_r2', t, w('bread')); tk('b8_r3', t, w('water'));
    pop('b8_c', t, w('candle') - .4); $('b8cf').style.transform = `scale(${1 + Math.sin(t * 13) * .06},${1 + Math.sin(t * 9) * .1})`; $('b8cf').style.transformOrigin = '60px 96px'; stp('b8_st', t, w('burns') - .1, -4);
    pop('b8_k', t, w('clock') - .5); $('b8kp').style.transform = `rotate(${Math.sin(t * 3.2) * 14}deg)`; glt('b8_t', t, w('town') - .2); });
// 9 the tower: two months, visitors
scene(KHFLOOR() + ICO('b9_tw', 150, 190, I.ltower(680)) + CH('b9_h', 96, 120, '// A tower called Luginsland') + BIGN('b9_n', 620, 200, 'MONTHS IN THE TOWER (ABOUT)', '#ff6b3d', 150, 640) +
  ICO('b9_v', 620, 560, [...Array(7)].map((_, i) => `<svg x="${i * 110}" y="0" width="90" height="180" viewBox="0 0 70 140"><circle cx="35" cy="22" r="16" fill="#7fd6ff"/><path d="M14 132 V66 Q14 44 35 44 Q56 44 56 66 V132 H42 V92 H28 V132Z" fill="#7fd6ff"/></svg>`).reduce((a, b) => a + b, '<svg width="780" height="180" viewBox="0 0 780 180">') + '</svg>') +
  LBL('b9_vl', 620, 760, 'VISITORS LINE UP') + TX('b9_t', 1360, 300, 110, 'His ' + OR('story')),
  (t, w, s) => { pop('b9_h', t, s + .05); pop('b9_tw', t, s + .1); pop('b9_n', t, w('months') - .6); cnt('b9_nn', t, w('two') - .2, .6, 0, 2); pop('b9_v', t, w('visitors') - .3); pop('b9_vl', t, w('visitors')); glt('b9_t', t, w('story') - .3); });
// 10 the dark room (his account)
scene(CH('c0_h', 96, 120, '// His account · never verified') + ICO('c0_c', 110, 190, I.cell(1100, 'c0')) + LBL('c0_l0', 180, 760, 'STRAW') + LBL('c0_l1', 520, 660, 'BREAD + WATER') + LBL('c0_l2', 830, 820, 'TWO WOODEN HORSES') +
  TX('c0_t0', 1300, 230, 90, 'Never saw') + TX('c0_t1', 1300, 340, 90, OR('his face')) + KQ('c0_k', 1300, 520, 'BITTER WATER = SLEEP', '#ff3b47', 48),
  (t, w, s) => { pop('c0_h', t, s + .05); pop('c0_c', t, s + .1); SET('c0dk', 'opacity', (.75 - .55 * p(t, w('dark'), 1.5)).toFixed(2)); pop('c0_l0', t, w('straw') - .2, .3, 15); pop('c0_l1', t, w('bread') - .2, .3, 15); pop('c0_l2', t, w('horses') - .4, .3, 15);
    glt('c0_t0', t, w('face') - .5); glt('c0_t1', t, w('face') - .2); pop('c0_k', t, w('bitter') - .2, .3, 15); });
// 11 one name, one sentence, then left in the city
scene(CH('c1_h', 96, 120, '// His account, continued') + ICO('c1_m', 1240, 240, I.hood(330)) + ICO('c1_b', 1560, 380, I.khboy(220, 'c1b')) + KQ('c1_k0', 96, 240, '1 NAME', '#7fd6ff', 70) + KQ('c1_k1', 460, 240, '1 SENTENCE', '#7fd6ff', 70) +
  TX('c1_t', 96, 420, 130, 'Then ' + OR('left there')) + ST('c1_st', 150, 700, 'NO WAY TO CHECK IT', 80),
  (t, w, s) => { pop('c1_h', t, s + .05); pop('c1_m', t, s + .1); pop('c1_b', t, s + .3); pop('c1_k0', t, w('name') - .3, .3, 20); pop('c1_k1', t, w('sentence') - .3, .3, 20); glt('c1_t', t, w('left') - .3);
    $('c1_m').style.opacity = 1 - p(t, w('left'), .6) * .85; stp('c1_st', t, w('check') - .1, -4); });
// 12 Daumer, then Feuerbach's 1832 book
scene(CH('c2_h', 96, 120, '// Nuremberg · 1828-1832') + ICO('c2_p', 120, 230, I.person(250)) + LBL('c2_pl', 100, 520, 'TEACHER · F. DAUMER') + ROW('c2_r0', 'Reads', 600, 220, false, 64) + ROW('c2_r1', 'Writes', 600, 350, false, 64) + ROW('c2_r2', 'Draws', 600, 480, false, 64) +
  ICO('c2_bk', 1080, 200, I.book(420, '1832', 'K. HAUSER', '#3a2a5a')) + LBL('c2_bl', 1000, 760, 'JUDGE FEUERBACH · HIS 1832 BOOK') + TX('c2_t', 96, 800, 100, 'A stolen ' + OR('childhood?')),
  (t, w, s) => { pop('c2_h', t, s + .05); pop('c2_p', t, s + .1); pop('c2_pl', t, s + .3); tk('c2_r0', t, w('read')); tk('c2_r1', t, w('write')); tk('c2_r2', t, w('draws'));
    pop('c2_bk', t, w('book') - .5, .4, 50); pop('c2_bl', t, w('judge') - .2); glt('c2_t', t, w('stolen') - .3); });
// 13 the lost-prince rumor
scene(CH('c3_h', 96, 120, '// A rumor across Europe') + ICO('c3_cr', 110, 250, I.crown(480, 'c3c')) + ICO('c3_cd', 200, 640, I.cradle(400)) + TX('c3_t', 700, 200, 110, 'The lost ' + OR('prince') + ' of Baden?') +
  TILE('c3_t0', 700, 420, 360, 280, `<div class="anton" style="font-size:96px;color:#d6b25a;line-height:1">1812</div>`, 'Born') + TILE('c3_t1', 1090, 420, 360, 280, `<div class="anton" style="font-size:96px;color:#9dbccd;line-height:1">WEEKS</div>`, 'Reported dead') +
  TILE('c3_t2', 1480, 420, 360, 280, `<div class="anton" style="font-size:110px;color:#ff3b47;line-height:1">?</div>`, 'Swapped') + SRC('c3_s', 'The theory, as told by its believers. Never proven.', 790),
  (t, w, s) => { pop('c3_h', t, s + .05); pop('c3_cr', t, w('noble') - .4); pop('c3_cd', t, w('baby') - .4); glt('c3_t', t, w('rumor') - .2); pop('c3_t0', t, w('born') - .3, .35, 30); pop('c3_t1', t, w('dead') - .3, .35, 30); pop('c3_t2', t, w('swapped') - .3, .35, 30); pop('c3_s', t, w('swapped') + .3); });
// 14 the holes in the story
scene(CH('c4_h', 96, 120, '// The holes in the story') + TX('c4_t', 96, 180, 120, 'Years in the ' + OR('dark') + '?') + ROW('c4_r0', 'Weak and sick', 110, 380, true, 64) + ROW('c4_r1', 'A sturdy young man', 110, 520, false, 64) + ROW('c4_r2', 'Learns to speak fast', 110, 660, false, 64) +
  ICO('c4_b', 1360, 260, I.khboy(260, 'c4b')) + TX('c4_x', 1100, 860, 90, 'Then: ' + OR('strange things')),
  (t, w, s) => { glt('c4_t', t, s + .05); pop('c4_b', t, s + .2); tk('c4_r0', t, w('weak'), true); tk('c4_r1', t, w('sturdy')); tk('c4_r2', t, w('faster')); glt('c4_x', t, w('strange') - .3); });
// 15 Oct 1829: the cellar incident
scene(CH('c5_h', 96, 120, '// October 1829 · Daumer\'s cellar') + ICO('c5_m', 120, 220, I.hood(380)) + QUOTEP('c5_q', 640, 200, 1180, 330, 'THE WARNING HE SAYS HE HEARD', 64) + KQ('c5_k', 640, 590, 'A CUT ON HIS FOREHEAD', '#ff6b3d', 52) +
  ST('c5_st', 1200, 700, 'NO OTHER WITNESS', 72) + ROW('c5_r', 'Just caught in a lie', 640, 820, true, 60),
  (t, w, s) => { pop('c5_h', t, s + .05); pop('c5_k', t, w('cut') - .3, .3, 20); pop('c5_m', t, w('hooded') - .4); $('c5_m').style.opacity = Math.min(+$('c5_m').style.opacity, .35 + .65 * Math.abs(Math.sin(t * 2))); pop('c5_q', t, w('warned') - .4);
    ty('c5_qt', t, w('warned') - .1, w('city') + .2, '"...BEFORE YOU LEAVE THE CITY."'); stp('c5_st', t, w('nobody') - .1, -4); tk('c5_r', t, w('lie'), true); });
// 16 1830: the pistol; hunted or attention?
scene(CH('c6_h', 96, 120, '// 1830 · a pistol goes off') + ICO('c6_g', 140, 300, I.gun(460)) + KQ('c6_k', 140, 620, 'HE SAYS: AN ACCIDENT', '#9dbccd', 52) +
  P('c6_a', 900, 260, 440, 380, `<div class="anton" style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:96px;color:#ff3b47">HUNTED?</div>`) + TX('c6_or', 1365, 390, 90, 'OR') +
  P('c6_b', 1460, 260, 400, 380, `<div class="anton" style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:80px;color:#7fd6ff">ATTENTION?</div>`),
  (t, w, s) => { pop('c6_h', t, s + .05); pop('c6_g', t, s + .15); shake('c6_g', t, w('pistol'), .4, 16); pop('c6_k', t, w('accident') - .3, .3, 20); pop('c6_a', t, w('hunting') - .4); pop('c6_or', t, w('or') - .1); pop('c6_b', t, w('attention') - .4); });
// 17 Lord Stanhope, Hungary, Ansbach
scene(KHMAP('d7m') + CH('d7_h', 96, 120, '// 1831 · Lord Stanhope') + LBL('d7_ln', KHM.nur[0] + 30, KHM.nur[1] - 70, 'NUREMBERG') + LBL('d7_la', KHM.ans[0] - 260, KHM.ans[1] + 20, 'ANSBACH') + LBL('d7_lh', KHM.hun[0] - 270, KHM.hun[1] + 30, 'TO HUNGARY') +
  ICO('d7_p', 110, 200, I.person(200)) + LBL('d7_pl', 90, 440, 'LORD P. STANHOPE') + ROW('d7_r', 'Recognizes anything', 110, 560, true, 56) + KQ('d7_k', 110, 700, 'NO PALACE · NO LANGUAGE · NO FACE', '#ff6b3d', 40),
  (t, w, s) => { pop('d7_h', t, s + .05); pop('d7_p', t, s + .1); pop('d7_pl', t, s + .3); pop('d7_ln', t, s + .2); drawP('d7mr2', t, w('hungary') - .5, 1.2); pop('d7_lh', t, w('hungary')); tk('d7_r', t, w('recognizes') + .1, true);
    pop('d7_k', t, w('palace') - .2, .3, 20); drawP('d7mr1', t, w('ansbach') - .6, .9); pop('d7_la', t, w('ansbach')); pulse('d7ma', t, w('ansbach'), 14, 60); });
// 18 Ansbach: the warmth fades
scene(CH('d8_h', 96, 120, '// Ansbach · 1833') + ICO('d8_c0', 120, 260, I.cal(400, 'MAY', '1833', '#9dbccd')) + LBL('d8_l0', 120, 700, 'FEUERBACH DIES') + ICO('d8_c1', 720, 260, I.cal(400, 'DEC', '9', '#ff6b3d')) + LBL('d8_l1', 720, 700, 'A SERIOUS ARGUMENT') +
  ICO('d8_c2', 1320, 260, I.cal(400, 'DEC', '14', '#ff3b47')) + LBL('d8_l2', 1320, 700, 'THE LAST CHAPTER') + TX('d8_t', 120, 820, 90, 'A strict teacher ' + OR('who doubts him')),
  (t, w, s) => { pop('d8_h', t, s + .05); glt('d8_t', t, w('strict') - .3); pop('d8_c0', t, w('dies') - .5); pop('d8_l0', t, w('dies')); pop('d8_c1', t, w('ninth') - .4); pop('d8_l1', t, w('argument') - .2); pop('d8_c2', t, w('five') - .3); pop('d8_l2', t, w('last') - .2); });
// 19 14 Dec 1833: the court garden, the purse, the stranger
scene(SVG(`<rect x="0" y="780" width="1920" height="300" fill="#0f2a22"/><path d="M700 1080 Q900 860 1060 780 L1160 780 Q1080 880 1000 1080Z" fill="#3a4650"/>`) + ICO('d9_tr', 1180, 360, I.trees(700)) +
  CH('d9_h', 96, 120, '// Ansbach court garden · 14 December 1833') + KQ('d9_k', 96, 200, 'HE COMES HOME BADLY HURT', '#ff6b3d', 56) + ICO('d9_pu', 230, 380, I.purse(300, 'd9p')) + ICO('d9_m', 800, 400, I.hood(260)) +
  TX('d9_t', 96, 780, 100, 'A ' + OR('stranger') + '? He says so.'),
  (t, w, s) => { pop('d9_h', t, s + .05); pop('d9_tr', t, s + .1); pop('d9_k', t, w('wound') - .4, .3, 20); pop('d9_pu', t, w('purse') - .4, .4, 50); pop('d9_m', t, w('stranger') - .4);
    $('d9_m').style.opacity = +$('d9_m').style.opacity * (1 - p(t, w('ran'), .5)); glt('d9_t', t, w('stranger') - .2); });
// 20 the violet purse and the note in mirror writing
scene(CH('e0_h', 96, 120, '// Found in the garden') + ICO('e0_pu', 110, 300, I.purse(300, 'e0p')) +
  KHNOTE('e0_n', 520, 190, 1300, ['Hauser will be able to tell you', 'quite precisely how I look', 'and where I am from...', '...from the Bavarian border...', '...on the river...', '<span id="e0_i" style="color:#b3262f;font-size:56px">M. L. O.</span>']) +
  ST('e0_st', 120, 760, 'MIRROR WRITING', 72),
  (t, w, s) => { pop('e0_h', t, s + .05); pop('e0_pu', t, s + .1); pop('e0_n', t, w('note') - .4, .4, 60); stp('e0_st', t, w('mirror') - .1, -5); flipKH('e0_n', t, w('says') - .3);
    $('e0_i').style.background = t > w('initials') ? 'rgba(255,211,107,.6)' : 'none'; });
// 21 the note's problems
scene(CH('e1_h', 96, 120, '// The court\'s doubts') + ICO('e1_tri', 1320, 220, `<svg width="420" height="380" viewBox="0 0 420 380"><path d="M20 30 H400 L210 360Z" fill="${KHP}" stroke="#9dbccd" stroke-width="6"/><path d="M20 30 L210 200 L400 30" fill="none" stroke="#c9bb98" stroke-width="5"/></svg>`) + LBL('e1_tl', 1320, 620, 'FOLDED INTO A TRIANGLE') +
  ROW('e1_r0', 'Folded the way he folded notes', 110, 240, false, 58) + ROW('e1_r1', 'His kind of spelling mistakes', 110, 380, false, 58) + ST('e1_st', 160, 620, 'SELF-INFLICTED?', 100) + SRC('e1_s', 'What the court suspected at the time. It was never proven either way.', 860),
  (t, w, s) => { pop('e1_h', t, s + .05); pop('e1_tri', t, w('triangle') - .4, .4, 50); pop('e1_tl', t, w('triangle')); tk('e1_r0', t, w('same')); tk('e1_r1', t, w('spelling')); stp('e1_st', t, w('self') - .1, -5); pop('e1_s', t, w('self') + .4); });
// 22 death, no one charged, the gravestone
scene(KHFLOOR() + CH('e2_h', 96, 120, '// 17 December 1833') + ICO('e2_g', 1300, 250, I.khgrave(480)) + ST('e2_st', 110, 230, 'NO ONE CHARGED', 90) +
  QUOTEP('e2_q', 96, 430, 1100, 380, 'HIS GRAVESTONE IN ANSBACH (LATIN, TRANSLATED)', 60),
  (t, w, s) => { pop('e2_h', t, s + .05); stp('e2_st', t, w('charged') - .1, -4); pop('e2_g', t, w('gravestone') - .5, .5, 60); pop('e2_q', t, w('gravestone') - .2);
    ty('e2_qt', t, w('riddle') - .3, w('mysterious') + .3, '"RIDDLE OF HIS TIME. HIS BIRTH WAS UNKNOWN, HIS DEATH MYSTERIOUS."'); });
// 23 the prince theory would not die
scene(CH('e3_h', 96, 120, '// 1833 → 1996') + BIGN('e3_n', 96, 200, 'YEARS OF ARGUING', '#ff6b3d', 150, 640) + DOC('e3_d', 820, 200, 980, 420, 'OFFICIAL PAPERS', 'THE BABY PRINCE, 1812', [['RECORD:', 'e3_f0', 3], ['VERDICT:', 'e3_f1', 2]]) +
  ST('e3_st', 900, 680, 'PART OF A COVER-UP?', 70) + ICO('e3_dna', 260, 560, I.dna(240)) + LBL('e3_dl', 200, 960, 'ONLY BIOLOGY CAN SETTLE IT'),
  (t, w, s) => { pop('e3_h', t, s + .05); pop('e3_n', t, s + .1); cnt('e3_nn', t, s + .2, 2.5, 0, 163); pop('e3_d', t, w('historians') - .4); ty('e3_f0', t, w('papers') - .1, w('papers') + .7, 'DEATH OF THE INFANT');
    ty('e3_f1', t, w('believers') - .2, w('believers') + .5, 'DISPUTED'); stp('e3_st', t, w('cover') - .1, -4); pop('e3_dna', t, w('biology') - .4); pop('e3_dl', t, w('biology')); });
// 24 1996: the Munich test on the blood trace
scene(CH('e4_h', 96, 120, '// 1996 · a lab in Munich') + ICO('e4_c', 120, 230, I.khcase(420, `<g transform="translate(60 80)">${I.khcloth(180).replace('<svg', '<svg x="0" y="0"')}</g>`)) + LBL('e4_cl', 110, 720, 'CLOTHING KEPT IN ANSBACH') +
  ROW('e4_r', 'DNA matches Baden family', 700, 240, true, 60) + TX('e4_t', 700, 400, 120, 'Case ' + OR('closed?')) + QUOTEP('e4_q', 700, 590, 1120, 300, 'THE BELIEVERS ASKED', 64),
  (t, w, s) => { pop('e4_h', t, s + .05); pop('e4_c', t, s + .1); pop('e4_cl', t, w('museum') - .2); tk('e4_r', t, w('match') + .1, true); glt('e4_t', t, w('closed') - .3); pop('e4_q', t, w('fair') - .3);
    ty('e4_qt', t, w('was') - .2, w('really') + .5, '"WAS THAT BLOOD REALLY HIS?"'); });
// 25 early 2000s: the Muenster hair test, stalemate
scene(CH('e5_h', 96, 120, '// Early 2000s · a lab in Münster') + ICO('e5_hr', 120, 220, I.hair(360)) + LBL('e5_hl', 120, 640, 'HAIR SAID TO BE HIS') +
  TILE('e5_t0', 620, 220, 560, 360, `<div class="anton" style="font-size:150px;color:#ff3b47;line-height:1">NO</div>`, 'Test 1 · 1996') + TILE('e5_t1', 1220, 220, 600, 360, `<div class="anton" style="font-size:150px;color:#ffd36b;line-height:1">MAYBE</div>`, 'Test 2 · close to Baden') +
  ST('e5_st', 800, 700, 'STALEMATE', 110),
  (t, w, s) => { pop('e5_h', t, s + .05); pop('e5_hr', t, w('hair') - .4); pop('e5_hl', t, w('hair')); pop('e5_t1', t, w('close') - .4, .35, 30); pop('e5_t0', t, w('no') - .3, .35, 30); stp('e5_st', t, w('stalemate') - .1, -5); });
// 26 2024: single hairs, a blind second lab
scene(CH('e6_h', 96, 120, '// 2024 · new methods') + KQ('e6_k', 96, 190, 'TEAM LED BY WALTHER PARSON', '#7fd6ff', 48) +
  SVG([...Array(6)].map((_, i) => `<path id="e6_s${i}" d="M${200 + i * 110} 900 C ${150 + i * 110} 700, ${260 + i * 110} 560, ${210 + i * 110} 380" fill="none" stroke="#c98a4b" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join('')) +
  LBL('e6_sl', 180, 940, 'ONE STRAND AT A TIME') + ICO('e6_mg', 820, 380, I.magnify(260)) +
  TILE('e6_t0', 1150, 280, 330, 340, I.vials(180), 'Lab 1') + TILE('e6_t1', 1510, 280, 330, 340, `<div class="anton" style="font-size:80px;color:#ffd36b;line-height:1">BLIND</div>`, 'Lab 2', 'NOT TOLD WHOSE HAIR'),
  (t, w, s) => { pop('e6_h', t, s + .05); pop('e6_k', t, w('walther') - .3, .3, 20); [...Array(6)].forEach((_, i) => drawP('e6_s' + i, t, w('single') - .3 + i * .25, .6)); pop('e6_sl', t, w('strand') - .2); pop('e6_mg', t, w('single'));
    osc('e6_mg', t, w('single'), 30, .8, 90); pop('e6_t0', t, w('methods') - .4, .35, 30); pop('e6_t1', t, w('second') - .3, .35, 30); });
// 27 the result: W vs H
scene(CH('e7_h', 96, 120, '// Mitochondrial DNA · the mother\'s line') + TILE('e7_t0', 96, 200, 520, 380, `<div class="anton" style="font-size:200px;color:#7fd6ff;line-height:1">W</div>`, 'Kaspar Hauser') +
  TILE('e7_t1', 660, 200, 520, 380, `<div class="anton" style="font-size:200px;color:#d6b25a;line-height:1">H</div>`, 'House of Baden') + ROW('e7_r0', 'Hair matches the blood', 1230, 240, false, 52) + ROW('e7_r1', 'Lost prince', 1230, 380, true, 52) +
  ST('e7_st', 300, 700, 'PRINCE THEORY: RULED OUT', 90),
  (t, w, s) => { pop('e7_h', t, s + .05); pop('e7_t0', t, w('called') + .2, .35, 30); pop('e7_t1', t, w('baden') - .3, .35, 30); tk('e7_r0', t, w('matched') + .1); tk('e7_r1', t, w('prince') + .1, true); stp('e7_st', t, w('ruled') - .1, -4); });
// 28 who he was not vs who he was
scene(CH('e8_h', 96, 120, '// What the DNA can and cannot say') + ROW('e8_r0', 'Who he was NOT', 110, 220, false, 80) + ROW('e8_r1', 'Who he WAS', 110, 380, true, 80) + KQ('e8_k', 110, 560, 'MOTHER\'S LINE: WEST EURASIAN', '#9dbccd', 48) +
  QUOTEP('e8_q', 960, 220, 860, 520, 'TURI KING, UNIVERSITY OF BATH (2024)', 70),
  (t, w, s) => { pop('e8_h', t, s + .05); tk('e8_r0', t, w('not')); tk('e8_r1', t, w('does') + .3, true); pop('e8_k', t, w('eurasian') - .5, .3, 20); pop('e8_q', t, w('researchers') - .4);
    ty('e8_qt', t, w('data') - .2, w('was', 3) + .3, '"...STILL CAN\'T TELL US WHO HE WAS."'); });
// 29 where the case stands
scene(CH('e9_h', 96, 120, '// Where the case stands') + ROW('e9_r0', 'Two letters', 110, 200, false, 60) + ROW('e9_r1', 'An unnamed place', 110, 330, true, 60) + ROW('e9_r2', 'The prince story', 110, 460, true, 60) +
  ROW('e9_r3', 'The man in the dark room', 110, 590, true, 60) + ROW('e9_r4', 'Who wrote the note', 110, 720, true, 60) + ICO('e9_l', 1300, 300, I.khlet(500, 'e9l')) + LBL('e9_s', 1300, 700, 'DEAD · NEVER FOUND · UNKNOWN'),
  (t, w, s) => { pop('e9_h', t, s + .05); tk('e9_r0', t, w('letters')); tk('e9_r1', t, w('unnamed'), true); tk('e9_r2', t, w('dead'), true); tk('e9_r3', t, w('found'), true); tk('e9_r4', t, w('knows'), true); pop('e9_l', t, s + .2); pop('e9_s', t, w('knows') + .2); });
// 30 the twist
scene(ICO('f0_l', 120, 300, I.khlet(560, 'f0l')) + TX('f0_t0', 800, 260, 150, 'A place') + TX('f0_t1', 800, 430, 150, 'with ' + OR('no name.')) + KQ('f0_k', 800, 680, '~200 YEARS · 3 DNA TESTS LATER', '#7fd6ff', 52) +
  ST('f0_st', 900, 820, 'STILL UNKNOWN', 84),
  (t, w, s) => { pop('f0_l', t, s + .05); glt('f0_t0', t, w('place') - .3); glt('f0_t1', t, w('name') - .3); pop('f0_k', t, w('dna') - .4, .3, 20); stp('f0_st', t, w('honest') - .1, -4); });
// 31 CTA
scene(CH('f1_h', 96, 120, '// Your verdict') + KQ('f1_k0', 110, 240, 'A VICTIM?', '#7fd6ff', 90) + KQ('f1_k1', 700, 240, 'A HOAXER?', '#ff3b47', 90) + KQ('f1_k2', 1330, 240, 'BOTH?', '#d6b25a', 90) +
  TX('f1_t', 110, 520, 110, 'Tell me in the ' + OR('comments')) + SRC('f1_s', 'Sources are in the description.', 760),
  (t, w, s) => { pop('f1_h', t, s + .05); pop('f1_k0', t, w('victim') - .3, .3, 20); pop('f1_k1', t, w('hoaxer') - .3, .3, 20); pop('f1_k2', t, w('both') - .3, .3, 20); glt('f1_t', t, w('tell') - .2); pop('f1_s', t, w('sources') - .2); });
