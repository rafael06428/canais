// 0 hook (frame 0): a letter held out to you
scene(ICO('h0', 170, 560, I.khlet(740, 'h0a')) + TX('h1', 70, 230, 100, 'POV: a stranger') + TX('h2', 70, 360, 100, 'hands you a ' + OR('letter')),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); $('h0').style.transform = `scale(${1 + .06 * Math.min(1, t / 3)}) rotate(${-3 + Math.sin(t * 1.3)}deg)`; });
// 1 Nuremberg 1828, you are a shoemaker; boots that do not fit
scene(CH('a0', 74, 215, '// Nuremberg · 26 May 1828') + CHIPR('a1', 70, 280, 'YOU: A SHOEMAKER', '#d6b25a', 60) + ICO('a2', 360, 400, I.khboy(320, 'a2b')) + TX('a3', 70, 1100, 96, 'Boots that ' + OR("don't fit")),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('shoemaker') - .3, .3, 20); pop('a2', t, w('sixteen') - .4); osc('a2', t, w('swaying'), 8, 1.2, 90); glt('a3', t, w('boots') - .2); });
// 2 the envelope and the one sentence
scene(CH('b0', 74, 215, '// For a cavalry captain') + ICO('b1', 230, 270, I.khlet(620, 'b1a', 'TO: THE CAPTAIN')) + QUOTEP('b2', 70, 760, 940, 440, 'HIS ONLY SENTENCE', 64),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .05); pop('b2', t, w('says') - .3); ty('b2t', t, w('want') - .1, w('was') + .1, '"I WANT TO BE A CAVALRYMAN, LIKE MY FATHER WAS."'); });
// 3 the stable: Horse. Horse.
scene(CH('c0', 74, 215, '// The stable') + ICO('c1', 240, 330, I.hhead(600)) + TX('c2', 70, 1000, 150, OR('Horse.') + ' Horse.'),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, w('horses') - .3, .4, 50); glt('c2', t, w('horse', 1) - .2); });
// 4 the police station, he writes his name
scene(CH('d0', 74, 215, '// Police station') + ROW('d1', 'Where from?', 70, 280, true, 70) + ROW('d2', 'How old?', 70, 410, true, 70) +
  P('d3', 70, 600, 940, 360, `<div class="abs" id="d3n" style="left:50px;top:120px;font-family:Inter;font-style:italic;font-weight:700;font-size:120px;color:#e6f1f6"></div><div class="lbl26" style="position:absolute;left:50px;top:36px;color:#ff6b3d">HE WRITES</div>`) + ICO('d4', 760, 980, I.quill(220)),
  (t, w, s) => { pop('d0', t, s + .02); tk('d1', t, w('single') - .2, true); tk('d2', t, w('question') - .2, true); pop('d3', t, w('pen') - .4); pop('d4', t, w('pen') - .2); ty('d3n', t, w('writes') + .2, w('hauser') + .4, 'Kaspar Hauser'); });
// 5 loop: still all anyone knows
scene(ICO('e0', 270, 300, I.khlet(540, 'e0a')) + TX('e1', 70, 780, 100, 'Still all anyone') + TX('e2', 70, 900, 100, OR('knows for sure.')),
  (t, w, s) => { pop('e0', t, s + .05); glt('e1', t, w('still') - .2); glt('e2', t, w('knows') - .2); });
