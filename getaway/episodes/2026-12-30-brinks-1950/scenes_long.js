// ===== The Great Brink's Robbery (Boston, 17 Jan 1950) · scenes, one per narration block (all drawn by code; documents are RECONSTRUCTIONS, figures are generic)
const BQ = (id, x, y, txt, col = '#e6f1f6', fs = 44) => CHIPR(id, x, y, txt, col, fs);
const MIL = v => '$' + v.toFixed(2) + 'M';
const K$ = v => '$' + Math.round(v).toLocaleString('en-US');
const GANG = (pre, n, x0, y0, dx, w) => [...Array(n)].map((_, i) => ICO(pre + i, x0 + i * dx, y0 + (i % 2) * 16, I.robber(w, pre + 'r' + i, ['#16324a', '#1b2a3a', '#14283a'][i % 3]))).join('');
const gangIn = (pre, n, t, a, gap = .12) => { for (let i = 0; i < n; i++) pop(pre + i, t, a + i * gap, .3, 30); };
const NAMES = ['Anthony Pino', 'Joseph McGinnis', "Joseph 'Specs' O'Keefe", "Adolph 'Jazz' Maffie", 'Stanley Gusciora', 'Vincent Costa', 'Michael Geagan', "Thomas 'Sandy' Richardson", 'Henry Baker', 'James Faherty', 'Joseph Banfield'];

// 0 cold open: rooftops, seven men, $2.7M, most of the cash never found
scene(BKROOF('a0f') + GANG('a0g', 7, 560, 640, 190, 120) + CH('a0_h', 96, 110, '// Boston · 17 Jan 1950 · 7:10 PM') + TX('a0_t', 96, 190, 120, 'Seven men. ' + OR('Copied keys.')) +
  BIGN('a0_n', 96, 360, 'WALKED OUT WITH', '#ff6b3d', 150, 640) + ST('a0_st', 900, 330, 'MOST CASH: NEVER FOUND', 64),
  (t, w, s) => { ONN(['a0_h', 'a0_t', 'a0_n']); for (let i = 0; i < 7; i++) { const e = $('a0g' + i); e.style.opacity = 1; e.style.transform = `translateX(${-60 * (1 - eo(p(t, w('walk'), 1.2)))}px)`; }
    cnt('a0_nn', t, w('two') - .4, 1.2, 0, 2.775, MIL); if (t < w('two') - .4) $('a0_nn').textContent = '$?'; stp('a0_st', t, w('never') - .1, -5); });
// 1 crime of the century, six years, days to spare, the money
scene(CH('a1_h', 96, 110, '// "The crime of the century"') + TX('a1_t', 96, 190, 120, 'The ' + OR('perfect') + ' crime?') +
  BIGN('a1_n0', 96, 380, 'YEARS OF CHASING', '#7fd6ff', 140, 520) + BIGN('a1_n1', 660, 380, 'TIPS FOLLOWED', '#7fd6ff', 140, 600) + ICO('a1_m', 1380, 300, I.magnify(320)) +
  ST('a1_st', 360, 760, 'THE MONEY: ?', 96),
  (t, w, s) => { pop('a1_h', t, s + .05); glt('a1_t', t, w('perfect') - .4); pop('a1_n0', t, w('six') - .5); cnt('a1_n0n', t, w('six') - .4, .6, 0, 6); pop('a1_n1', t, w('thousands') - .5); $('a1_n1n').textContent = t > w('thousands') - .2 ? '1000s' : '0';
    pop('a1_m', t, w('dead') - .4); if (t > w('dead')) osc('a1_m', t, w('dead'), 18, 1.2, 90); stp('a1_st', t, w('money') - .1, -4); });
// 2 case file checklist
scene(CH('a2_h', 96, 110, '// Case file · Brink\'s, Boston 1950') + ICO('a2_m', 1500, 200, I.hmask(260, 'a2m')) + ICO('a2_c', 1440, 640, I.bcap(330, 'a2c', true)) +
  [['Locks copied, door by door', 'copied'], ['Rubber Halloween masks', 'halloween'], ['Five false starts', 'false'], ['One cap left behind', 'cap'], ['A legal deadline', 'deadline'], ['$1 million+ vanished', 'vanished']].map(([x], i) => ROW('a2_r' + i, x, 110, 190 + i * 128, i === 5, 58)).join(''),
  (t, w, s) => { pop('a2_h', t, s + .05); ['copied', 'halloween', 'false', 'cap', 'deadline', 'vanished'].forEach((x, i) => tk('a2_r' + i, t, w(x) + .1, i === 5)); pop('a2_m', t, w('halloween') - .3); pop('a2_c', t, w('cap') - .3); });
// 3 North End 1948: the building, trucks, one room on the second floor
scene(SVG(`<rect width="1920" height="1080" fill="#071827"/><rect x="0" y="930" width="1920" height="150" fill="#0d1e2e"/>`) + ICO('a3_b', 1060, 300, I.bkbld(760, 'a3b')) + LBL('a3_bl', 1060, 900, "PRINCE ST · BOSTON'S NORTH END") +
  CH('a3_h', 96, 110, '// 1948') + TX('a3_t', 96, 190, 120, 'A new ' + OR('money building')) + ICO('a3_tr', 96, 760, I.van(300)) +
  BQ('a3_k0', 96, 420, 'CASH', '#7fd6ff', 56) + BQ('a3_k1', 330, 420, 'CHECKS', '#7fd6ff', 56) + BQ('a3_k2', 620, 420, 'MONEY ORDERS', '#7fd6ff', 56) + ST('a3_st', 300, 580, 'ONE ROOM · 2ND FLOOR', 70),
  (t, w, s) => { pop('a3_h', t, s + .05); glt('a3_t', t, s + .1); pop('a3_b', t, s + .2, .5, 60); pop('a3_bl', t, w('prince') - .2); slideX('a3_tr', t, w('trucks') - .3, 1.4, -400);
    ['cash', 'checks', 'money'].forEach((x, i) => pop('a3_k' + i, t, w(x) - .2, .3, 20)); [0, 1, 2].forEach(i => SET('a3bw' + i, 'fill', t > w('room') - .2 ? '#ffd36b' : '#0b1a26')); stp('a3_st', t, w('second') - .1, -4); });
// 4 Pino notices: just after 7 PM the vault is open, few employees inside
scene(CH('a4_h', 96, 110, '// What one man noticed') + TX('a4_t', 96, 190, 110, 'Locks. Alarms. ' + OR('Guards.')) + ICO('a4_cm', 1400, 160, I.conman(380, 'a4cm')) +
  ICO('a4_ck', 96, 420, I.clk(260)) + TX('a4_7', 400, 440, 140, OR('~7:00 PM')) + TX('a4_v', 400, 600, 90, 'Vault: ' + CY('OPEN')) + TX('a4_e', 96, 760, 90, 'Inside: a ' + OR('handful') + ' of employees'),
  (t, w, s) => { pop('a4_h', t, s + .05); pop('a4_cm', t, s + .1, .5); glt('a4_t', t, w('locks') - .3); pop('a4_ck', t, w('seven') - .4); glt('a4_7', t, w('seven') - .3); glt('a4_v', t, w('vault') - .3); glt('a4_e', t, w('handful') - .5); });
// 5 eleven men: names roll in
scene(CH('a5_h', 96, 110, '// The crew · all later convicted or dead before trial') + BIGN('a5_n', 1640, 160, 'MEN IN ALL', '#ff6b3d', 170, 240) +
  NAMES.map((n, i) => MO('a5_m' + i, 96 + (i >= 6 ? 760 : 0), 200 + (i % 6) * 118, 42, (i === 0 ? '▶ ' : '· ') + n, `color:${i === 0 ? '#ff6b3d' : '#e6f1f6'}`)).join('') + ST('a5_st', 1200, 900, 'NO HURRY', 90),
  (t, w, s) => { pop('a5_h', t, s + .05); const ks = ['pino', 'mcginnis', 'specs', 'jazz', 'gusciora', 'costa', 'geagan', 'sandy', 'baker', 'faherty', 'banfield']; ks.forEach((k, i) => slideX('a5_m' + i, t, (i === 0 ? s + .1 : w(k) - .3), .3, -50));
    pop('a5_n', t, w('eleven') - .4); cnt('a5_nn', t, w('eleven') - .3, .5, 0, 11); stp('a5_st', t, w('hurry') - .1, -5); });
// 6 rooftops + binoculars
scene(BKROOF('a6f') + ICO('a6_b', 1200, 260, I.bkbld(560, 'a6bb')) + ICO('a6_bi', 260, 470, I.binoc(300)) + CH('a6_h', 96, 110, '// Months of watching') + TX('a6_t', 96, 190, 110, 'From the ' + OR('rooftops')) +
  ROW('a6_r0', 'Trucks roll in', 96, 700, false, 52) + ROW('a6_r1', 'Lights go off', 96, 800, false, 52) + ROW('a6_r2', 'The money room windows', 96, 900, false, 52) + SVG(LINE('a6_l', 'M560 540 L1500 480', '#7fd6ff', 5, '')),
  (t, w, s) => { pop('a6_h', t, s + .05); glt('a6_t', t, w('rooftops') - .4); pop('a6_b', t, s + .2, .5); pop('a6_bi', t, w('binoculars') - .4); drawP('a6_l', t, w('binoculars'), .6); tk('a6_r0', t, w('trucks')); tk('a6_r1', t, w('lights')); tk('a6_r2', t, w('windows'));
    [0, 1, 2].forEach(i => SET('a6bbw' + i, 'fill', t > w('windows') ? '#ffd36b' : '#0b1a26')); });
// 7 the locks: take the cylinder out, copy a key, put it back
scene(CH('a7_h', 96, 110, '// The trick that made the case famous') + ICO('a7_d', 120, 300, I.bdoor(300, 'a7d')) + ICO('a7_cy', 520, 420, I.cyl(460, 'a7cy')) +
  ROW('a7_r0', 'Take the lock out', 1100, 260, false, 54) + ROW('a7_r1', 'Have a key made', 1100, 380, false, 54) + ROW('a7_r2', 'Lock back by morning', 1100, 500, false, 54) + BIGN('a7_n', 1100, 660, 'KEYS FOR EVERY LOCK', '#ff6b3d', 130, 640),
  (t, w, s) => { pop('a7_h', t, s + .05); pop('a7_d', t, s + .1); const out = p(t, w('lock') - .2, .6), back = p(t, w('morning') - .3, .5); $('a7dc').style.transform = `translate(${(out - back) * 60}px,0)`;
    pop('a7_cy', t, w('lock') + .2); SET('a7cyk', 'opacity', t > w('key') - .2 ? 1 : 0); tk('a7_r0', t, w('lock') + .1); tk('a7_r1', t, w('key') + .1); tk('a7_r2', t, w('morning') + .1); pop('a7_n', t, w('door', 2) - .3); $('a7_nn').textContent = t > w('every') - .2 ? 'ALL' : '1, 2, 3…'; });
// 8 alarm plans copied and returned; little use; walk in while open
scene(CH('a8_h', 96, 110, '// The alarm (according to later accounts)') + DOC('a8_d', 96, 200, 760, 460, 'ALARM PLANS', 'RECONSTRUCTION', [['CLIENT', 'a8f0'], ['ZONES', 'a8f1'], ['STATUS', 'a8f2']]) +
  ICO('a8_cp', 920, 260, `<svg width="220" height="220" viewBox="0 0 220 220"><rect x="20" y="40" width="130" height="160" fill="#efe6d2" stroke="#06131f" stroke-width="5"/><rect x="70" y="10" width="130" height="160" fill="#e6f1f6" stroke="#06131f" stroke-width="5"/></svg>`) + BQ('a8_k0', 920, 520, 'COPIED + RETURNED', '#7fd6ff', 50) +
  STK('a8_x', 96, 760, 90, 'Beat the alarm') + TX('a8_t', 96, 900, 90, 'Walk in while it is ' + OR('open')),
  (t, w, s) => { pop('a8_h', t, s + .05); pop('a8_d', t, s + .1); ty('a8f0', t, s + .4, s + 1.2, 'ARMORED CAR DEPOT'); ty('a8f1', t, w('copied') - .5, w('copied') + .3, 'DOORS · VAULT'); ty('a8f2', t, w('little') - .3, w('little') + .4, 'OF LITTLE USE');
    pop('a8_cp', t, w('copied') - .3); pop('a8_k0', t, w('returned') - .2); pop('a8_x', t, w('beat') - .4); strike('a8_xk', t, w('all') - .1); glt('a8_t', t, w('walk') - .3); });
// 9 rehearse, green truck, lookout flashlight, five false starts
scene(BKROOF('a9f') + ICO('a9_tr', 96, 300, I.ftruck(520, 'a9tr')) + LBL('a9_tl', 96, 240, 'STOLEN · GREEN 1949 FORD (GENERIC DRAWING)', 28) + ICO('a9_fl', 1440, 470, I.flash(300, 'a9fl')) +
  CH('a9_h', 96, 110, '// Ready… and wait') + [0, 1, 2, 3, 4].map(i => TX('a9_x' + i, 96 + i * 170, 680, 150, '<span style="color:#ff3b47">✕</span>')).join('') + TX('a9_t', 96, 880, 80, 'Five times: ' + OR('no signal')),
  (t, w, s) => { pop('a9_h', t, s + .05); pop('a9_tr', t, w('truck') - .5); pop('a9_tl', t, w('truck') - .3); pop('a9_fl', t, w('flashlight') - .5); SET('a9flb', 'opacity', t > w('flashlight') && t < w('five') ? .6 : 0);
    [0, 1, 2, 3, 4].forEach(i => pop('a9_x' + i, t, w('five') + i * .25, .2, 20)); glt('a9_t', t, w('never') - .3); });
// 10 Jan 17, 7 PM: flashlight blinks, 7 men, coats, caps, masks, gloves, rubber soles
scene(BKROOF('a10f') + ICO('a10_fl', 1560, 600, I.flash(260, 'a10fl')) + GANG('a10g', 7, 96, 620, 150, 110) + CH('a10_h', 96, 110, '// 17 Jan 1950 · just after 7 PM') + TX('a10_t', 96, 190, 120, 'The ' + OR('signal')) +
  BQ('a10_k0', 1180, 160, 'NAVY PEA COATS', '#e6f1f6', 46) + BQ('a10_k1', 1180, 250, "CHAUFFEUR'S CAPS", '#e6f1f6', 46) + BQ('a10_k2', 1180, 340, 'HALLOWEEN MASKS', '#ff6b3d', 46) + BQ('a10_k3', 1180, 430, 'GLOVES', '#e6f1f6', 46) + BQ('a10_k4', 1460, 430, 'RUBBER SOLES', '#7fd6ff', 46),
  (t, w, s) => { pop('a10_h', t, s + .05); glt('a10_t', t, w('flashlight') - .4); pop('a10_fl', t, s + .1); SET('a10flb', 'opacity', (t > w('blinks') - .2 && t < w('blinks') + 1.4) ? (Math.floor((t - w('blinks')) * 4) % 2 ? .1 : .7) : 0);
    gangIn('a10g', 7, t, w('seven') - .3, .1); ['coats', 'caps', 'masks', 'gloves', 'rubber'].forEach((x, i) => pop('a10_k' + i, t, w(x) - .2, .3, 20)); });
// 11 door after door, every lock turns; 7:10, five employees
scene(CH('a11_h', 96, 110, '// Up to the second floor') + [0, 1, 2].map(i => ICO('a11_d' + i, 96 + i * 300, 260, I.bdoor(240, 'a11d' + i))).join('') + ST('a11_st', 120, 720, 'EVERY LOCK TURNS', 80) +
  ICO('a11_ck', 1150, 220, I.clk(240)) + TX('a11_tm', 1420, 250, 120, OR('7:10')) + BIGN('a11_n', 1150, 560, 'EMPLOYEES CLOSING UP', '#7fd6ff', 150, 640),
  (t, w, s) => { pop('a11_h', t, s + .05); [w('first'), w('next'), w('next', 1)].forEach((a, i) => { pop('a11_d' + i, t, a - .3); const c = $('a11d' + i + 'c'); c.style.transformOrigin = '230px 248px'; c.style.transform = `rotate(${90 * eo(p(t, a, .3))}deg)`; });
    stp('a11_st', t, w('single') - .1, -4); pop('a11_ck', t, w('ten') - .4); glt('a11_tm', t, w('ten') - .3); pop('a11_n', t, w('five') - .4); cnt('a11_nn', t, w('five') - .3, .4, 0, 5); });
// 12 no shot, no one hurt; rope, tape; canvas bags; garage attendant buzzes, walks away
scene(CH('a12_h', 96, 110, '// Inside the money room') + TX('a12_t', 96, 190, 104, 'No shot fired. ' + OR('No one hurt.')) + ICO('a12_r', 96, 400, I.rope(260)) + ICO('a12_tp', 420, 400, I.tape(200)) +
  [0, 1, 2].map(i => ICO('a12_b' + i, 760 + i * 190, 400, I.cbag(170, '$'))).join('') + P('a12_bz', 1340, 600, 480, 300, `<div class="lbl26" style="position:absolute;left:30px;top:24px">GARAGE DOOR</div><div class="abs anton" id="a12_bzt" style="left:30px;top:80px;font-size:90px;color:#ffd36b">BZZZT</div><div class="abs mono" id="a12_bzw" style="left:30px;top:210px;font-size:40px;color:#9dbccd;opacity:0">no answer…</div>`) +
  ICO('a12_m', 1180, 700, I.man(110, '#9dbccd')),
  (t, w, s) => { pop('a12_h', t, s + .05); glt('a12_t', t, s + .1); pop('a12_r', t, w('rope') - .3); pop('a12_tp', t, w('tape') - .3); [0, 1, 2].forEach(i => pop('a12_b' + i, t, w('canvas') - .3 + i * .2));
    pop('a12_bz', t, w('buzzes') - .4); $('a12_bzt').style.transform = ''; if (t > w('buzzes')) shake('a12_bzt', t, w('buzzes'), .6, 8); $('a12_bzw').style.opacity = t > w('nobody') - .2 ? 1 : 0;
    pop('a12_m', t, w('garage') - .3); $('a12_m').style.transform += ` translateX(${-260 * eo(p(t, w('walks'), 1.2))}px)`; if (t > w('walks') + .6) $('a12_m').style.opacity = 1 - p(t, w('walks') + .6, .6); });
// 13 twenty minutes: 14 bags, half a ton, $1.2M cash + $1.5M paper, coins left behind
scene(CH('a13_h', 96, 110, '// About 20 minutes') + [...Array(14)].map((_, i) => ICO('a13_b' + i, 96 + (i % 7) * 120, 200 + Math.floor(i / 7) * 150, I.cbag(110, ''))).join('') +
  BIGN('a13_n0', 96, 560, 'CASH', '#ff6b3d', 140, 560) + BIGN('a13_n1', 700, 560, 'CHECKS · MONEY ORDERS · SECURITIES', '#7fd6ff', 140, 700) + BQ('a13_w', 980, 220, '14 BAGS · OVER HALF A TON', '#e6f1f6', 50) +
  ICO('a13_c', 1500, 330, `<div style="position:relative;width:300px;height:200px">${[0, 1, 2].map(i => `<div style="position:absolute;left:${i * 60}px;top:${40 - i * 30}px"><svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="58" fill="#c9d6de" stroke="#06131f" stroke-width="6"/><circle cx="65" cy="65" r="42" fill="none" stroke="#8aa0ae" stroke-width="4"/><text x="65" y="84" font-family="Anton" font-size="52" fill="#5a6a76" text-anchor="middle">¢</text></svg></div>`).join('')}</div>`) + ST('a13_st', 1180, 860, 'COINS LEFT BEHIND', 60),
  (t, w, s) => { pop('a13_h', t, s + .05); for (let i = 0; i < 14; i++) pop('a13_b' + i, t, w('fourteen') - .6 + i * .08, .2, 20); pop('a13_w', t, w('half') - .3);
    pop('a13_n0', t, w('cash') - .8); cnt('a13_n0n', t, w('cash') - .7, .7, 0, 1.218, MIL); pop('a13_n1', t, w('checks') - .6); cnt('a13_n1n', t, w('checks') - .5, .7, 0, 1.557, MIL); pop('a13_c', t, w('coins') - .3); stp('a13_st', t, w('heavy') - .1, -5); });
// 14 7:30 out; alarm; rope, tape, one cap
scene(CH('a14_h', 96, 110, '// 7:30 PM · gone') + ICO('a14_tr', 96, 200, I.ftruck(460, 'a14tr')) + TX('a14_t', 96, 500, 100, 'Police find ' + OR('almost nothing')) +
  ICO('a14_r', 96, 700, I.rope(220)) + ICO('a14_tp', 400, 690, I.tape(180)) + ICO('a14_c', 700, 680, I.bcap(330, 'a14c')) + ST('a14_st', 1300, 640, 'ALARM!', 120),
  (t, w, s) => { pop('a14_h', t, s + .05); pop('a14_tr', t, s + .1); $('a14_tr').style.transform += ` translateX(${1900 * Math.pow(p(t, w('drive'), 1.6), 2)}px)`; stp('a14_st', t, w('alarm') - .1, -6);
    glt('a14_t', t, w('nothing') - .6); pop('a14_r', t, w('rope') - .2); pop('a14_tp', t, w('tape', 0) - .2); pop('a14_c', t, w('cap') - .3, .4, 60); });
// 15 the cap is in the FBI collection; small bills; $2.775M biggest at the time
scene(CH('a15_h', 96, 110, "// Evidence: one chauffeur's cap") + ICO('a15_c', 96, 200, I.bcap(560, 'a15c', true)) + SRC('a15_src', 'The real cap is held by the FBI. This drawing is a reconstruction.') +
  ST('a15_st', 180, 620, 'LED NOWHERE', 80) + [1, 5, 10, 20].map((v, i) => ICO('a15_b' + i, 1000 + i * 40, 160 + i * 46, I.bill(300, String(v), 'a15bb' + i))).join('') +
  BIGN('a15_n', 1000, 560, 'TOTAL · BIGGEST US ROBBERY AT THE TIME', '#ff6b3d', 150, 820),
  (t, w, s) => { pop('a15_h', t, s + .05); pop('a15_c', t, s + .1, .5, 50); pop('a15_src', t, w('collection') - .2); stp('a15_st', t, w('nowhere') - .1, -5); [0, 1, 2, 3].forEach(i => pop('a15_b' + i, t, w('ones') - .4 + i * .15, .25, 20));
    pop('a15_n', t, w('total') - .4); cnt('a15_nn', t, w('total') - .3, 1.2, 0, 2.775, MIL); });
// 16 Boston in overdrive: captains, FBI, reward, "inside job"
scene(CH('a16_h', 96, 110, '// Boston, the next days') + ICO('a16_p', 96, 220, I.people(320)) + TX('a16_t', 460, 230, 84, 'Every captain + detective') + ICO('a16_fb', 96, 440, I.folder(150)) + TX('a16_f', 300, 450, 84, 'The ' + CY('FBI') + ' takes the case') +
  BIGN('a16_n', 96, 640, 'REWARD OFFERED', '#ff6b3d', 140, 600) + QUOTEP('a16_q', 900, 640, 940, 330, 'POLICE SUPERINTENDENT, 1950', 66),
  (t, w, s) => { pop('a16_h', t, s + .05); pop('a16_p', t, w('captain') - .3); glt('a16_t', t, w('captain') - .2); pop('a16_fb', t, w('fbi') - .3); glt('a16_f', t, w('fbi') - .2); pop('a16_n', t, w('reward') - .5); cnt('a16_nn', t, w('reward') - .4, .6, 0, 100000, K$);
    pop('a16_q', t, w('superintendent') - .3); ty('a16_qt', t, w('superintendent'), w('doubt') + .9, '"No doubt… an inside job."'); });
// 17 It wasn't. Dead ends. Atlantic tip. 1952 grand jury: nobody named
scene(CH('a17_h', 96, 110, '// The record') + STK('a17_x', 96, 190, 120, 'Inside job') + TX('a17_t', 96, 340, 84, 'Worked for Brink\'s: ' + OR('0 of 11')) +
  LOG('a17_l', 96, 480, 860, ['TIP: LOOT IN THE ATLANTIC  ✕', 'TIP: MAN IN NEW JERSEY  ✕', 'HUNDREDS OF DEAD ENDS  ✕'], 'TIP LOG (RECONSTRUCTION)') + DOC('a17_d', 1180, 260, 660, 400, 'FEDERAL GRAND JURY', '1952', [['CASE', 'a17f0'], ['NAMED', 'a17f1']]),
  (t, w, s) => { pop('a17_h', t, s + .05); pop('a17_x', t, s + .05); strike('a17_xk', t, s + .3); glt('a17_t', t, w('worked') - .3); pop('a17_l', t, w('investigators') - .3); [w('atlantic'), w('jersey'), w('dead')].forEach((a, i) => { $('a17_lr' + i).style.opacity = t > a - .3 ? 1 : 0; $('a17_lr' + i).style.fontSize = '42px'; });
    pop('a17_d', t, w('grand') - .4); ty('a17f0', t, w('grand'), w('grand') + .6, "BRINK'S 1950"); ty('a17f1', t, w('single') - .3, w('single') + .3, 'NO ROBBER'); });
// 18 truck parts in Stoughton, cut with a torch; two suspects live nearby
scene(BKMAP('a18m') + CH('a18_h', 96, 110, '// March 1950 · a dump in Stoughton') + LBL('a18_lne', BKM.ne[0] + 30, BKM.ne[1] - 60, 'NORTH END') + LBL('a18_ls', BKM.sto[0] + 30, BKM.sto[1] - 20, 'STOUGHTON') +
  ICO('a18_tr', 1240, 560, I.ftruck(520, 'a18tr', true)) + ICO('a18_to', 1240, 440, I.torch(200)) + BQ('a18_k', 1240, 880, '2 SUSPECTS LIVE NEARBY', '#ff6b3d', 48),
  (t, w, s) => { pop('a18_h', t, s + .05); pop('a18_lne', t, s + .1); drawP('a18mr', t, w('dump') - .2, 1); pop('a18_ls', t, w('stoughton') - .2); pop('a18_tr', t, w('pieces') - .3); pop('a18_to', t, w('torch') - .3); osc('a18_to', t, w('torch'), 12, 3, 0); pop('a18_k', t, w('suspects') - .3); });
// 19 the pact: wait six years (statute of limitations)
scene(CH('a19_h', 96, 110, '// The pact') + ICO('a19_p', 96, 200, I.pact(420)) + ROW('a19_r0', 'Nobody spends big', 96, 480, false, 60) + ROW('a19_r1', 'Nobody talks', 96, 600, false, 60) + ROW('a19_r2', 'Wait six years', 96, 720, false, 60) +
  ICO('a19_hg', 1000, 200, I.hglass(220, 'a19hg')) + ICO('a19_cal', 1360, 220, I.cal(300, 'JAN', '17', '#ff3b47')) + TX('a19_y', 1360, 560, 120, OR('1956')) + BQ('a19_k', 960, 880, 'MASS. STATUTE OF LIMITATIONS: 6 YEARS', '#7fd6ff', 44),
  (t, w, s) => { pop('a19_h', t, s + .05); pop('a19_p', t, s + .1); tk('a19_r0', t, w('spends')); tk('a19_r1', t, w('talks')); tk('a19_r2', t, w('wait')); pop('a19_hg', t, w('wait') - .3); const k = p(t, w('wait'), 6); $('a19hgt').style.transformOrigin = '100px 146px'; $('a19hgt').style.transform = `scaleY(${1 - k * .8})`; $('a19hgb').style.transform = `scaleY(${.2 + k * .8})`;
    pop('a19_k', t, w('statute') - .3); pop('a19_cal', t, w('january') - .3); glt('a19_y', t, w('january') + .3); });
// 20 June 1950: O'Keefe + Gusciora jailed in Pennsylvania; his $98,000 share gone
scene(CH('a20_h', 96, 110, '// June 1950 · Pennsylvania') + ICO('a20_j', 96, 220, I.jail(300)) + TX('a20_t', 460, 230, 96, "O'Keefe + Gusciora") + TX('a20_t2', 460, 340, 70, 'Arrested for a ' + OR('different') + ' burglary') +
  BIGN('a20_n', 96, 600, "O'KEEFE'S SHARE (HIS ACCOUNT)", '#ff6b3d', 150, 760) + ICO('a20_b', 1060, 560, I.cbag(220, '$')) + ST('a20_st', 1320, 720, 'GONE', 130),
  (t, w, s) => { pop('a20_h', t, s + .05); pop('a20_j', t, w('arrested') - .4); glt('a20_t', t, w('arrested') - .3); glt('a20_t2', t, w('different') - .4); pop('a20_n', t, w('share') - .4); cnt('a20_nn', t, w('ninety') - .4, .8, 0, 98000, K$);
    pop('a20_b', t, w('safekeeping') - .5); if (t > w('gone') - .3) $('a20_b').style.opacity = 1 - p(t, w('gone') - .3, .4) * .85; stp('a20_st', t, w('gone') - .1, -8); });
// 21 lawyers, threats; the FBI says partners saw a problem; 1954 hit man; wounded, survives
scene(CH('a21_h', 96, 110, "// O'Keefe wants his money") + ICO('a21_l', 96, 230, I.envelope(440, 'TO: THE GANG')) + BQ('a21_k0', 650, 260, 'LAWYERS', '#7fd6ff', 54) + BQ('a21_k1', 650, 360, 'THREATS', '#ff6b3d', 54) +
  P('a21_p', 1080, 200, 760, 300, `<div class="lbl26" style="position:absolute;left:36px;top:24px">1954 · BOSTON</div><div class="abs anton" style="left:36px;top:80px;font-size:88px;line-height:1.05">A hired hit man</div>`) +
  TX('a21_t', 1080, 560, 100, OR('Wounded.')) + TX('a21_t2', 1080, 690, 120, CY('He survives.')) + SRC('a21_src', 'Per the FBI history of the case and later accounts.'),
  (t, w, s) => { pop('a21_h', t, s + .05); pop('a21_l', t, w('messages') - .4); pop('a21_k0', t, w('lawyers') - .3); pop('a21_k1', t, w('threats') - .3); pop('a21_p', t, w('hired') - .4); if (t > w('fire')) shake('a21_p', t, w('fire'), .4, 12);
    glt('a21_t', t, w('wounded') - .3); glt('a21_t2', t, w('survives') - .3); pop('a21_src', t, w('survives')); });
// 22 the FBI's chance; visits; 6 Jan 1956, 11 days before the deadline, he talks
scene(CH('a22_h', 96, 110, '// What the FBI had waited for') + TX('a22_t', 96, 190, 110, 'A robber who feels ' + OR('betrayed')) + ICO('a22_j', 96, 420, I.prison(400)) +
  ICO('a22_cal', 600, 400, I.cal(280, 'JAN', '6', '#ff3b47')) + BIGN('a22_n', 1000, 400, 'DAYS BEFORE THE DEADLINE', '#ff6b3d', 170, 760) + ST('a22_st', 1000, 820, 'HE TALKS', 110),
  (t, w, s) => { pop('a22_h', t, s + .05); glt('a22_t', t, w('betrayed') - .5); pop('a22_j', t, w('visiting') - .4); pop('a22_cal', t, w('sixth') - .4); pop('a22_n', t, w('eleven') - .4); cnt('a22_nn', t, w('eleven') - .3, .5, 0, 11); stp('a22_st', t, w('talk') - .1, -5); });
// 23 he tells everything; arrests Jan 12; 11 indicted; deadline 5 days later
scene(CH('a23_h', 96, 110, '// January 1956') + [['Rooftops', 'rooftops'], ['Locks + keys', 'locks'], ['False starts', 'false'], ['Masks', 'masks'], ['The split', 'split']].map(([x], i) => ROW('a23_r' + i, x, 96, 200 + i * 110, false, 54)).join('') +
  DOC('a23_d', 860, 200, 960, 400, 'CASE TIMELINE', 'RECONSTRUCTION', [['JAN 12', 'a23f0'], ['JAN 1956', 'a23f1'], ['JAN 17', 'a23f2']]) + BIGN('a23_n', 860, 680, 'DAYS TO SPARE', '#ff3b47', 170, 520),
  (t, w, s) => { pop('a23_h', t, s + .05); ['rooftops', 'locks', 'false', 'masks', 'split'].forEach((x, i) => tk('a23_r' + i, t, w(x))); pop('a23_d', t, w('twelfth') - .6);
    ty('a23f0', t, w('twelfth'), w('twelfth') + .7, 'FBI ARRESTS SIX MEN'); ty('a23f1', t, w('indicts') - .2, w('indicts') + .5, 'GRAND JURY INDICTS 11'); ty('a23f2', t, w('deadline') - .2, w('deadline') + .5, '6-YEAR DEADLINE ENDS'); pop('a23_n', t, w('five') - .4); cnt('a23_nn', t, w('five') - .3, .4, 0, 5); });
// 24 two never face a jury; O'Keefe star witness; eight on trial in August
scene(CH('a24_h', 96, 110, '// Before the trial') + TX('a24_a', 96, 200, 80, 'Banfield: ' + CY('died before trial')) + TX('a24_b', 96, 310, 80, 'Gusciora: ' + CY('died July 1956')) + TX('a24_c', 96, 420, 80, "O'Keefe: " + OR('pleads guilty · star witness')) +
  GANG('a24_g', 8, 96, 560, 140, 90) + ICO('a24_gv', 1450, 560, I.gavel(300)) + BQ('a24_k', 1300, 900, 'AUGUST 1956 · 8 ON TRIAL', '#e6f1f6', 48),
  (t, w, s) => { pop('a24_h', t, s + .05); glt('a24_a', t, w('banfield') - .3); glt('a24_b', t, w('gusciora') - .3); glt('a24_c', t, w('guilty') - .6); gangIn('a24_g', 8, t, w('eight') - .5, .08); pop('a24_gv', t, w('trial') - .4); pop('a24_k', t, w('august') - .3); });
// 25 Oct 5 1956: 3.5 hours, all guilty, life; O'Keefe 4 years; 2 die in prison; rest paroled by 1971
scene(CH('a25_h', 96, 110, '// 5 October 1956 · verdict') + BIGN('a25_n', 96, 200, 'HOURS OF DELIBERATION', '#7fd6ff', 150, 640) + ST('a25_st', 96, 520, 'ALL 8 GUILTY', 110) +
  P('a25_p', 900, 200, 920, 640, `<div class="lbl26" style="position:absolute;left:36px;top:24px;color:#ff6b3d">SENTENCES</div>` + [['8 men', 'LIFE'], ["O'Keefe", '4 YEARS'], ['Died in prison', '2'], ['Paroled by 1971', 'THE REST']].map(([a, b], i) => `<div class="abs" id="a25_s${i}" style="left:36px;top:${90 + i * 130}px;font-size:60px;white-space:nowrap;opacity:0"><span class="anton">${a}</span><span class="anton" style="color:#ff6b3d"> · ${b}</span></div>`).join('')),
  (t, w, s) => { pop('a25_h', t, s + .05); pop('a25_n', t, w('three') - .5); cnt('a25_nn', t, w('three') - .4, .6, 0, 3.5, v => v.toFixed(1)); stp('a25_st', t, w('guilty') - .1, -5); pop('a25_p', t, w('life') - .5); ['life', 'four', 'die', 'paroled'].forEach((x, i) => slideX('a25_s' + i, t, w(x) - .3, .3, -40)); });
// 26 solved... but where did the money go?
scene(CH('a26_h', 96, 110, '// Case closed?') + ROW('a26_r0', 'Named', 96, 220, false, 70) + ROW('a26_r1', 'Tried', 96, 350, false, 70) + ROW('a26_r2', 'Convicted', 96, 480, false, 70) +
  TX('a26_q', 760, 240, 130, 'Where did the') + TX('a26_q2', 760, 400, 170, OR('money go?')) + BIGN('a26_n', 760, 640, 'CASH STOLEN', '#ff6b3d', 140, 600) + ST('a26_st', 1300, 860, 'ALMOST ALL GONE', 70),
  (t, w, s) => { pop('a26_h', t, s + .05); tk('a26_r0', t, w('named')); tk('a26_r1', t, w('tried')); tk('a26_r2', t, w('convicted')); glt('a26_q', t, w('where') - .3); glt('a26_q2', t, w('money') - .3); pop('a26_n', t, w('point') - .8); cnt('a26_nn', t, w('point') - .7, .6, 0, 1.218, MIL); stp('a26_st', t, w('disappeared') - .1, -5); });
// 27 June 1956: Baltimore arcade, Brink's bills; Tremont St office; cooler in the wall, ~$57,000
scene(CH('a27_h', 96, 110, '// June 1956 · what was found') + ICO('a27_ar', 96, 200, I.arcade(240, 'a27ar')) + LBL('a27_al', 96, 640, 'BALTIMORE · AN ARCADE') + ICO('a27_bl', 380, 330, I.bill(280, '20', 'a27b')) +
  ICO('a27_w', 1060, 160, I.wallc(760, 'a27w')) + LBL('a27_wl', 1060, 720, 'TREMONT ST, BOSTON · AN OFFICE WALL') + BIGN('a27_n', 96, 760, 'INSIDE THE COOLER', '#ff6b3d', 140, 700),
  (t, w, s) => { pop('a27_h', t, s + .05); pop('a27_ar', t, s + .1); SET('a27arl', 'fill', Math.floor(t * 3) % 2 ? '#ffd36b' : '#ff6b3d'); pop('a27_al', t, w('baltimore') - .2); pop('a27_bl', t, w('bills') - .3); if (t > w('bills')) osc('a27_bl', t, w('bills'), 10, 1.5, 0);
    pop('a27_w', t, w('tremont') - .4); pop('a27_wl', t, w('tremont') - .2); $('a27wp').style.transform = `translateX(${-320 * eo(p(t, w('cooler') - .2, .8))}px)`; pop('a27_n', t, w('inside', 1) - .4); cnt('a27_nn', t, w('inside', 1) - .3, .9, 0, 57000, v => '~' + K$(v)); });
// 28 that is about it: >$1.15M never accounted for; Minnesota rumor; nothing proven
scene(CH('a28_h', 96, 110, "// The FBI's own case history") + BIGN('a28_n', 96, 200, 'CASH NEVER ACCOUNTED FOR', '#ff3b47', 190, 900) + BQ('a28_k0', 96, 560, 'SPENT?', '#e6f1f6', 60) + BQ('a28_k1', 400, 560, 'LOST?', '#e6f1f6', 60) + BQ('a28_k2', 680, 560, 'HIDDEN?', '#ff6b3d', 60) +
  P('a28_mn', 1100, 200, 720, 420, `<div class="lbl26" style="position:absolute;left:36px;top:24px">RUMOR (UNPROVEN)</div><div class="abs anton" style="left:36px;top:90px;right:36px;font-size:80px;line-height:1.1;white-space:normal">Buried in the woods of <span style="color:#7fd6ff">Minnesota?</span></div>`) +
  ST('a28_st', 1150, 760, 'NOTHING PROVEN', 90) + SRC('a28_src', 'Accounts disagree on recoveries. Figure: FBI famous-case history.'),
  (t, w, s) => { pop('a28_h', t, s + .05); pop('a28_n', t, w('fbi') - .4); cnt('a28_nn', t, w('point') - .7, 1, 0, 1.15, v => '$' + v.toFixed(2) + 'M+'); pop('a28_src', t, w('accounts')); ['spent', 'lost', 'hidden'].forEach((x, i) => pop('a28_k' + i, t, w(x) - .2, .3, 20)); pop('a28_mn', t, w('rumors') - .4); stp('a28_st', t, w('proven') - .1, -5); });
// 29 years later: "an adventure"; "a hundred grand all your own"; the money keeps its secret
scene(CH('a29_h', 96, 110, '// Years later, two of the robbers') + QUOTEP('a29_q0', 96, 200, 820, 300, 'ONE ROBBER, ~30 YEARS LATER', 70) + QUOTEP('a29_q1', 980, 200, 840, 420, 'ANOTHER, TO A REPORTER', 58) +
  TX('a29_t', 96, 700, 96, 'The men: ' + CY('~6 years') + ' of silence') + TX('a29_t2', 96, 840, 96, 'The money: ' + OR('75+ years')),
  (t, w, s) => { pop('a29_h', t, s + .05); pop('a29_q0', t, w('adventure') - .8); ty('a29_q0t', t, w('adventure') - .4, w('adventure') + .3, '"An adventure."'); pop('a29_q1', t, w('reporter') - .3);
    ty('a29_q1t', t, w('have') - .2, w('six') + .5, '"Have you ever had a hundred grand all your own for six years?"'); glt('a29_t', t, w('kept') - .3); glt('a29_t2', t, w('seventy') - .4); });
// 30 twist + CTA
scene(BKROOF('a30f') + CH('a30_h', 96, 110, '// The twist') + TX('a30_a', 96, 200, 110, 'Solved: ' + CY('5 days') + ' before the deadline.') + TX('a30_b', 96, 360, 110, 'The cash: ' + OR('never solved.')) +
  ICO('a30_c', 1300, 540, I.bcap(400, 'a30c')) + TX('a30_t', 96, 640, 90, 'Which part surprised you ' + OR('most?')) + LBL('a30_s', 96, 800, 'SOURCES IN THE DESCRIPTION'),
  (t, w, s) => { glt('a30_a', t, s + .05); pop('a30_h', t, s + .02); glt('a30_b', t, w('never') - .3); pop('a30_c', t, w('walked') - .4, .5, 40); glt('a30_t', t, w('surprised') - .4); pop('a30_s', t, w('comments') - .2); });
