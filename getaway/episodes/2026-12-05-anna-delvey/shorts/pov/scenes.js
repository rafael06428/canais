// 0 hook
scene(MO('h0', 70, 230, 40, 'POV · JANUARY 2017', 'color:#ff6b3d') + TX('h1', 70, 300, 130, 'You\'re vetting<br>a <span style="color:#ff6b3d">$22M</span> loan') +
  TILE('h2', 70, 640, 940, 520, I.person(260), 'A German heiress?'),
  (t, w, s) => {
    $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; sfx('h2', { t: w('heiress'), fx: 'tick' });
  });
// 1 lawyer + email
scene(TILE('a0', 70, 230, 940, 380, I.office(190), 'A top New York firm') +
  P('a1', 70, 650, 940, 480, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff6b3d">EMAIL · TRIAL EVIDENCE</div><div class="abs" style="left:36px;top:80px">${I.mail(130)}</div><div class="abs mono" id="a1t" style="left:36px;top:210px;right:30px;font-size:56px;line-height:1.3"></div>`),
  (t, w, s) => {
    pop('a0', t, s + .02, .35, 60); pop('a1', t, w('emails') - .3, .35, 60); ty('a1t', t, w('assets') - .1, w('us') + .3, 'assets "located outside the US"');
  });
// 2 deposit
scene(BIGN('b0', 70, 240, 'GOOD-FAITH DEPOSIT', '#ff6b3d', 150, 940) + ROW('b1', 'It arrives', 70, 600) + ROW('b2', 'On time', 70, 730) + ICO('b3', 330, 880, I.bank(340)),
  (t, w, s) => {
    pop('b0', t, s + .02); cnt('b0n', t, w('one') - .1, .8, 0, 100000, fmt); tk('b1', t, w('arrives')); tk('b2', t, w('time')); pop('b3', t, w('arrives') - .2, .35, 50);
  });
// 3 checks
scene(ROW('c0', 'Background firm #1', 70, 240, false, 58) + ROW('c1', 'Background firm #2', 70, 370, false, 58) + ROW('c2', 'Concerns', 70, 500, true, 80) + ICO('c3', 380, 700, I.paper(300, 5)) + ST('c4', 330, 900, 'Flagged', 90),
  (t, w, s) => {
    tk('c0', t, w('two') - .1); tk('c1', t, w('firms')); tk('c2', t, w('concerns'), true); pop('c3', t, w('come') - .3, .35, 50); stp('c4', t, w('concerns') + .2, -8);
  });
// 4 the meeting
scene(P('d0', 70, 260, 940, 430, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff6b3d">MEETING REQUEST</div><div class="abs anton" style="left:36px;top:90px;font-size:70px">Her banker</div><div class="abs anton" style="left:36px;top:180px;font-size:70px;color:#7fd6ff">Switzerland</div><div class="abs anton" style="left:36px;top:280px;font-size:110px;color:#ff6b3d">Confirm €60M</div>`) +
  ST('d1', 110, 800, 'She backs out', 110),
  (t, w, s) => {
    pop('d0', t, s + .02, .35, 60); stp('d1', t, w('backs') - .1, -6);
  });
// 5 payoff
scene(TX('e0', 70, 230, 150, 'Good call.', 'color:#ff6b3d') + MO('e1', 70, 430, 36, 'THE DEPOSIT CAME FROM', 'color:#9dbccd') + TX('e2', 70, 480, 96, 'Another bank\'s credit') +
  PL('e3', 70, 680, 940, 250, 'THE TRUST FUND', '€60,000,000', '#e6f1f6', 130) + TX('e4', 70, 980, 120, 'Never existed', 'color:#ff3b47'),
  (t, w, s) => {
    glt('e0', t, s + .02); pop('e1', t, w('deposit') - .2, .3, 10); glt('e2', t, w('another') - .2);
    pop('e3', t, w('sixty') - .3, .3); strike('e3x', t, w('never')); glt('e4', t, w('existed') - .2); sfx('e4', { t: w('existed') - .2, fx: 'thump' });
  });
