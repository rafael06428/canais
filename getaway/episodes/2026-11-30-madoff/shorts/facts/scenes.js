const FACT = (id, n) => CH(id, 70, 230, `// Fact #${n} of 5`, 'font-size:34px');
// 0 hook (visible from frame 0)
scene(`<div class="abs anton" id="h0" style="left:60px;top:200px;font-size:560px;line-height:1;color:#ff6b3d">5</div>` + TX('h1', 400, 300, 120, 'Facts<br>about', '') + TX('h2', 70, 790, 128, 'Bernie Madoff') + ST('h3', 120, 1020, 'That sound made up', 74),
  (t, w, s) => {
    const k = .7 + .3 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k + .03 * Math.sin(t * 8)})`; rgb('h0', t < .3 ? 10 : 0);
    $('h1').style.opacity = 1; $('h1').style.transform = `translateX(${(1 - eo(p(t, 0, .3))) * 60}px)`;
    glt('h2', t, w('bernie') - .15, .3); stp('h3', t, w('sound'), -6);
  });
// 1 $64.8B never existed
scene(FACT('a0', 1) + MO('a1', 70, 330, 30, 'ON THE CLIENT STATEMENTS', 'color:#9dbccd') + `<div class="abs big" id="a2" style="left:60px;top:380px;font-size:230px">$0<div class="strike" id="a2s"></div></div>` +
  `<div class="abs" id="a3" style="left:90px;top:700px;display:flex;gap:30px">${I.paper(170)}${I.paper(170, 5)}${I.paper(170, 3)}</div>` + ST('a4', 260, 960, 'Never existed', 96),
  (t, w, s) => {
    pop('a0', t, s + .02); pop('a1', t, s + .1, .3, 15); pop('a2', t, s + .05); const m = w('sixty'); $('a2').firstChild.textContent = B$(64.8 * eo(p(t, m - .2, 1.2))); sfx('a2', { t: m - .2, fx: 'rattle', d: 1.2 });
    pop('a3', t, w('statements') - .2, .35, 60); const tn = w('never'); $('a2s').style.transform = `scaleX(${eo(p(t, tn, .3))})`; stp('a4', t, tn + .05, -8); dim(['a3'], t, tn, .3);
  });
// 2 floor 17, past prices
scene(FACT('b0', 2) + `<div class="abs" id="b1" style="left:620px;top:300px">${I.tower(620)}<div id="b1f" style="position:absolute;left:68px;top:290px;width:250px;height:32px;background:#ff6b3d;opacity:0;border-radius:6px"></div></div>` +
  P('b2', 70, 360, 470, 230, `<div class="lbl26" style="position:absolute;left:30px;top:24px">FLOOR</div><div class="abs anton" style="left:30px;top:56px;font-size:150px;color:#ff6b3d">17</div>`) +
  P('b3', 70, 960, 940, 260, `<div class="lbl26" style="position:absolute;left:30px;top:20px">PRICES FROM THE PAST · ILLUSTRATION</div><svg style="position:absolute;left:20px;top:56px;overflow:visible" width="900" height="190"><path id="b3p" d="M0 95 ${[...Array(30)].map((_, i) => `L${30 * i + 30} ${95 + Math.sin(i * .7) * 60}`).join(' ')}" fill="none" stroke="#7fd6ff" stroke-width="6" stroke-dasharray="1500" stroke-dashoffset="1500"/><g id="b3b" opacity="0"><circle cx="${30 * 2 + 30}" cy="${95 + Math.sin(2 * .7) * 60}" r="20" fill="none" stroke="#7fd6ff" stroke-width="6"/><text x="${30 * 2 + 30}" y="${95 + Math.sin(2 * .7) * 60 - 30}" text-anchor="middle" font-family="Anton" font-size="40" fill="#7fd6ff">BUY</text></g><g id="b3s" opacity="0"><circle cx="${30 * 6 + 30}" cy="${95 + Math.sin(6 * .7) * 60}" r="20" fill="none" stroke="#ff6b3d" stroke-width="6"/><text x="${30 * 6 + 30}" y="${95 + Math.sin(6 * .7) * 60 + 62}" text-anchor="middle" font-family="Anton" font-size="40" fill="#ff6b3d">SELL</text></g></svg>`) +
  TX('b4', 70, 650, 96, 'Invented<br>trades', ''),
  (t, w, s) => {
    pop('b0', t, s + .02); pop('b1', t, s + .05, .4, 80); pop('b4', t, w('invented') - .2, .3); const tf = w('seventeenth'); slideX('b2', t, tf - .2, .3, -60); $('b1f').style.opacity = t > tf ? .6 + .4 * Math.sin((t - tf) * 7) : 0; sfx('b1f', { t: tf, fx: 'thump', g: .6 });
    pop('b3', t, w('stock') - .3, .3); $('b3p').style.strokeDashoffset = 1500 * (1 - p(t, w('stock') - .2, 1.2)); $('b3b').style.opacity = p(t, w('past') - .4, .2); $('b3s').style.opacity = p(t, w('past'), .2); sfx('b3b', { t: w('past') - .4, fx: 'tick' }); sfx('b3s', { t: w('past'), fx: 'tick' });
  });
// 3 six complaints since 1992
scene(FACT('c0', 3) + `<div class="ring" id="c1" style="left:90px;top:330px;transform-origin:0 0"><svg width="250" height="250"><circle cx="125" cy="125" r="105" fill="none" stroke="#1b3447" stroke-width="16"/><circle id="c1c" cx="125" cy="125" r="105" fill="none" stroke="#ff3b47" stroke-width="16" stroke-linecap="round" stroke-dasharray="660" stroke-dashoffset="660" transform="rotate(-90 125 125)"/></svg><div class="ringnum" id="c1n">0</div></div>` +
  TX('c2', 400, 360, 100, 'Complaints<br>to the SEC') + `<div class="abs" id="c3" style="left:90px;top:680px;display:flex;gap:40px">${[0, 1, 2, 3, 4, 5].map(i => `<div id="c3f${i}">${I.flag(100)}</div>`).join('')}</div>` + TX('c4', 70, 860, 150, 'Since <span style="color:#ff6b3d">1992</span>'),
  (t, w, s) => {
    pop('c0', t, s + .02); pop('c2', t, w('sec') - .2, .3); const ts = w('six'); pop('c1', t, ts - .3, .3); ringSet('c1', t, ts - .1, .8, 6, 6);
    for (let i = 0; i < 6; i++) { pop('c3f' + i, t, ts + i * .13, .2, 30); sfx('c3f' + i, { t: ts + i * .13, fx: 'tick', g: .6 }); }
    glt('c4', t, w('starting') - .1, .3);
  });
// 4 the memo
scene(FACT('d0', 4) + `<div class="paper" id="d1" style="left:70px;top:330px;width:940px;height:800px"><div class="hdr"><span>MEMO TO THE SEC · 2005</span><span style="color:#8a7f6e">RECONSTRUCTION</span></div><div id="d1t" style="font-family:Anton;font-size:110px;line-height:1.08;margin-top:50px;color:#1d1a16;white-space:normal"></div><div class="lbl" style="margin-top:30px">FROM: H. MARKOPOLOS, FINANCIAL ANALYST</div></div>`,
  (t, w, s) => {
    pop('d0', t, s + .02); const k = p(t, w('analyst') - .3, .4); $('d1').style.opacity = k; $('d1').style.transform = `rotate(-2deg) translateY(${(1 - eo(k)) * 120}px)`;
    ty('d1t', t, w('world') - .1, w('fraud') + .2, "THE WORLD'S LARGEST HEDGE FUND IS A FRAUD");
  });
// 5 confessed to his sons
scene(FACT('e0', 5) + ROW('e1', 'No regulator caught him', 70, 330, true, 70) + TILE('e2', 70, 520, 600, 560, `<div style="display:flex;gap:20px">${I.person(200)}${I.person(200)}</div>`, 'His own sons', 'DECEMBER 2008') + ST('e3', 520, 640, 'Confessed', 110),
  (t, w, s) => {
    pop('e0', t, s + .02); tk('e1', t, w('regulator'), true); pop('e2', t, w('he') - .2, .35, 60); stp('e3', t, w('confessed') + .1, -8);
  });
// 6 none made up (loops back to the hook)
scene(TX('f0', 70, 330, 170, 'Not one<br>of these is') + TX('f1', 70, 720, 230, 'Made up', 'color:#ff6b3d') + MO('f2', 70, 1010, 30, 'SOURCES IN THE DESCRIPTION ↓', 'color:#9dbccd'),
  (t, w, s) => { glt('f0', t, s + .02, .3); glt('f1', t, w('made') - .1, .3); rgb('f1', t > w('made') && t < w('made') + .3 ? 12 : 0); sfx('f1', { t: w('made'), fx: 'thump' }); pop('f2', t, w('made') + .2, .3, 10); });
