// 0 hook
scene(TX('h0', 70, 230, 150, OR('5') + ' aviões') + TX('h1', 70, 410, 104, 'sumiram no mar') + ICO('h2', 120, 600, I.plane(170, 20)) + ICO('h3', 330, 560, I.plane(170, 20)) + ICO('h4', 540, 600, I.plane(170, 20)) + ICO('h5', 230, 760, I.plane(170, 20)) + ICO('h6', 440, 760, I.plane(170, 20)) + ICO('h7', 70, 1000, I.sea(940)),
  (t, w, s) => { ['h0','h1','h2','h3','h4','h5','h6','h7'].forEach(i => $(i).style.opacity = 1); rgb('h1', t < .35 ? 10 : 0); ['h2','h3','h4','h5','h6'].forEach((i, k) => { const g = p(t, 2.2 + k * .25, .5); $(i).style.opacity = 1 - g; $(i).style.transform = `translate(${g * 80}px,${g * 40}px)`; }); });
// 1
scene(TX('a0', 70, 230, 120, 'Flórida') + MO('a1', 74, 380, 44, '', 'color:#ff6b3d') + TX('a2', 70, 480, 84, 'Voo de treino') + TX('a3', 70, 600, 220, OR('14')) + TX('a4', 330, 680, 84, 'homens') + ICO('a5', 640, 800, I.plane(300, 30)),
  (t, w, s) => { glt('a0', t, s + .02); ty('a1', t, w('cinco') - .1, w('dezembro') + .8, '5 DE DEZEMBRO DE 1945'); glt('a2', t, w('voo') - .2); cnt('a3', t, w('catorze') - .5, .5, 0, 14, v => OR(Math.round(v))); $('a3').innerHTML = OR(Math.round(14 * eo(p(t, w('catorze') - .5, .5)))); pop('a3', t, w('catorze') - .5, .3, 20); glt('a4', t, w('homens') - .2); pop('a5', t, w('marinha') - .3, .35, 40); });
// 2
scene(ICO('b0', 360, 220, I.radio(340)) + ICO('b1', 140, 560, I.compass(300)) + ICO('b2', 620, 560, I.compass(300)) + ST('b3', 160, 900, 'Bússolas pararam', 80) + TX('b4', 70, 1080, 84, 'Onde está a ' + OR('Flórida') + '?'),
  (t, w, s) => { pop('b0', t, s + .05, .35, 40); pop('b1', t, w('duas') - .3, .3, 30); pop('b2', t, w('duas') - .1, .3, 30); const a = Math.sin(t * 7) * 40 + Math.sin(t * 2.3) * 70; document.querySelectorAll('#b1 .ndl,#b2 .ndl').forEach((n, k) => { n.setAttribute('transform', `rotate(${k ? -a : a} 100 100)`); }); stp('b3', t, w('parado') + .1, -5); glt('b4', t, w('sabia') - .2); });
// 3
scene(TX('c0', 70, 240, 104, 'Anoitecer') + MO('c1', 74, 400, 44, 'COMBUSTÍVEL', 'color:#9dbccd') + BARW('c2', 70, 470) + ICO('c3', 380, 640, I.radio(340)) + ST('c4', 200, 960, 'Silêncio', 96),
  (t, w, s) => { glt('c0', t, s + .02); pop('c1', t, w('combust') - .4, .3, 20); const k = 1 - .9 * eo(p(t, w('combust') - .3, 1.2)); $('c2f').style.width = (900 * k) + 'px'; $('c2f').style.background = k < .3 ? '#ff3b47' : '#ff6b3d'; pop('c2', t, w('combust') - .4, .3, 20); pop('c3', t, w('r') - .3, .3, 30); stp('c4', t, w('sil') + .1, -5); });
// 4
scene(TX('d0', 70, 230, 92, 'Avião de busca') + TX('d1', 70, 360, 180, OR('13')) + TX('d2', 280, 420, 84, 'homens') + ICO('d3', 330, 560, I.radar(420)) + TX('d4', 70, 1040, 92, OR('20 min') + ' depois'),
  (t, w, s) => { glt('d0', t, s + .02); glt('d1', t, w('treze') - .2); glt('d2', t, w('homens') - .2); pop('d3', t, w('decolou') - .3, .35, 40); $('d3').querySelector('.sw').setAttribute('transform', `rotate(${t * 140} 100 100)`); const gone = t > w('sumiu'); $('d3').querySelector('.blip').style.opacity = gone ? 0 : (.5 + .5 * Math.sin(t * 8)); glt('d4', t, w('vinte') - .2); sfx('d4', { t: w('sumiu'), fx: 'thump' }); });
// 5 payoff
scene(TX('e0', 70, 240, 200, OR('27') + ' homens') + ST('e1', 120, 470, 'Nenhum destroço', 84) + ICO('e2', 280, 640, I.tri(520)) + TX('e3', 70, 1100, 76, 'Triângulo das Bermudas'),
  (t, w, s) => { glt('e0', t, s + .02); stp('e1', t, w('nenhum') + .1, -6); pop('e2', t, w('lenda') - .3, .4, 40); glt('e3', t, w('tri') - .3); });
