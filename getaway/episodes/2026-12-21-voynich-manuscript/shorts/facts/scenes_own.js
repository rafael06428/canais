// 0 hook
scene(TX('h0', 70, 215, 80, 'Voynich manuscript', 'color:#9dbccd') + TX('h1', 70, 310, 150, OR('5 facts')) + TX('h2', 70, 470, 96, 'that sound made up') + ICO('h3', 310, 600, I.vpage(440, 'h3', { seed: 12 })),
  (t, w, s) => { hook(['h0', 'h1', 'h2', 'h3'], t, 'h1'); sway('h3', t, 2, 1.6); sfx('hx', { t: .2, fx: 'thump' }); });
// 1 emperor
scene(TX('a0', 70, 215, 200, OR('1')) + ICO('a1', 330, 230, I.crown(380)) + BIGN('a2', 70, 560, 'GOLD DUCATS · REPORTEDLY', '#e2bd4e', 160, 700) + [...Array(6)].map((_, i) => ICO('a3' + i, 120 + i * 140, 900, I.ducat(120))).join('') + TX('a4', 70, 1060, 80, "For a book he couldn't read"),
  (t, w, s) => { glt('a0', t, s + .02); pop('a1', t, w('emperor') - .2, .35, 40); pop('a2', t, w('six') - .3, .3, 30); cnt('a2n', t, w('six') - .2, .8, 0, 600); for (let i = 0; i < 6; i++) pop('a3' + i, t, w('gold') + i * .08, .25, -80); glt('a4', t, w('couldn') - .3); });
// 2 plants
scene(TX('b0', 70, 215, 200, OR('2')) + [0, 1].map(i => ICO('b1' + i, 70 + i * 480, 420, I.plantc(440, 13 + i * 7, 'b1p' + i))).join('') + ST('b2', 70, 1010, 'Never identified', 96),
  (t, w, s) => { glt('b0', t, s + .02); for (let i = 0; i < 2; i++) { pop('b1' + i, t, w('plants') - .4 + i * .3, .35, 60); sway('b1' + i, t + i, 2); } stp('b2', t, w('identified') - .3, -4); });
// 3 cracked ink
scene(TX('c0', 70, 215, 200, OR('3')) + ICO('c1', 270, 300, I.crack(560, 'c1')) + STK('c2', 70, 900, 96, 'Microscopic code') + TX('c3', 70, 1040, 110, OR('Cracked ink')),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, s + .1, .35, 40); $('c1c').style.stroke = t > w('cracked') ? '#ff3b47' : '#e9dcb6'; $('c1c').style.strokeWidth = t > w('cracked') ? 6 : 3; pop('c2', t, w('microscopic') - .3, .3, 20); strike('c2k', t, w('cracked') - .1); glt('c3', t, w('cracked') - .1); });
// 4 Purple
scene(TX('d0', 70, 215, 200, OR('4')) + ICO('d1', 280, 260, I.purple(640, 'd1')) + LBL('d2', 70, 820, 'BROKE JAPAN\'S "PURPLE" CIPHER', 40) + ST('d3', 70, 960, "Couldn't read it", 100),
  (t, w, s) => { glt('d0', t, s + .02); pop('d1', t, s + .1, .35, 40); for (let i = 0; i < 4; i++) { $('d1w' + i).style.transform = `rotate(${t * (60 + i * 25)}deg)`; $('d1w' + i).style.transformOrigin = `${105 + i * 105}px 145px`; } pop('d2', t, w('purple') - .2, .3, 10); stp('d3', t, w('couldn') - .1, -4); });
// 5 anagram
scene(TX('e0', 70, 215, 200, OR('5')) + `<div class="abs" style="left:300px;top:250px;width:700px;height:300px">${'ANAGRAM'.split('').map((c, i) => `<div class="abs anton" id="e1${i}" style="left:${i * 96}px;top:40px;font-size:130px;width:90px;text-align:center">${c}</div>`).join('')}</div>` + ICO('e2', 200, 560, I.seal(680, 'e2')) + CHIPR('e3', 70, 1060, 'Opened after his death', '#7fd6ff', 70),
  (t, w, s) => { glt('e0', t, s + .02); for (let i = 0; i < 7; i++) { const k = Math.sin(eo(p(t, w('anagram') - .3, 1.2)) * Math.PI); $('e1' + i).style.transform = `translate(${Math.sin(i * 2.3) * 120 * k}px,${Math.cos(i * 1.7) * 80 * k}px) rotate(${Math.sin(i) * 30 * k}deg)`; $('e1' + i).style.color = t > w('anagram') ? '#ff6b3d' : '#e6f1f6'; } pop('e2', t, w('hid') - .3, .35, 40); $('e2wx').style.filter = `drop-shadow(0 0 ${10 + 8 * Math.sin(t * 5)}px #ff6b3d)`; pop('e3', t, w('opened') - .2, .3, 20); });
// 6 loop
scene(TX('f0', 70, 260, 120, 'Not one of these') + TX('f1', 70, 400, 150, OR('is made up')) + ICO('f2', 330, 600, I.vpage(420, 'f2', { seed: 4 })),
  (t, w, s) => { glt('f0', t, s + .02); glt('f1', t, w('made') - .3); pop('f2', t, s + .1, .35, 40); sway('f2', t, 1.5); });
