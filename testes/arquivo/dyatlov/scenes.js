// 0 hook
scene(TX('h0', 70, 230, 150, OR('9') + ' fugiram') + TX('h1', 70, 410, 96, 'da própria barraca') + ICO('h2', 120, 580, I.sock(260)) + ICO('h3', 600, 560, I.thermo(150)) + TX('h4', 420, 900, 130, RD('-25°C')),
  (t, w, s) => { ['h0','h1','h2','h3','h4'].forEach(i => $(i).style.opacity = 1); rgb('h0', t < .35 ? 10 : 0); $('h2').style.transform = `rotate(${Math.sin(t * 2) * 5}deg)`; });
// 1
scene(TX('a0', 70, 230, 110, 'Montes Urais') + MO('a1', 74, 370, 44, '', 'color:#ff6b3d') + ICO('a2', 290, 470, I.tent(500)) + ICO('a3', 460, 520, I.rip(200)) + ST('a4', 120, 900, 'Rasgada por dentro', 74),
  (t, w, s) => { glt('a0', t, s + .02); ty('a1', t, w('fevereiro') - .1, w('fevereiro') + .7, 'FEVEREIRO DE 1959'); pop('a2', t, w('barraca') - .4, .35, 50); const k = p(t, w('rasgada') - .1, .4); $('a3').style.opacity = k; $('a3').style.clipPath = `inset(0 0 ${100 - 100 * k}% 0)`; stp('a4', t, w('dentro') + .1, -5); });
// 2
scene(TX('b0', 70, 230, 120, OR('60') + ' anos') + TX('b1', 70, 380, 84, 'de teorias') + ROW('b2', 'Testes militares', 70, 560) + ROW('b3', 'Ventos', 70, 700) + ROW('b4', 'Abominável homem das neves', 70, 840, false, 52),
  (t, w, s) => { glt('b0', t, s + .02); glt('b1', t, w('culparam') - .2); tk('b2', t, w('testes') + .2); tk('b3', t, w('ventos') + .2); tk('b4', t, w('abomin') + .4); });
// 3
scene(MO('c0', 74, 240, 50, '2021', 'color:#ff6b3d') + TX('c1', 70, 330, 100, 'Cientistas da Suíça') + ICO('c2', 380, 520, I.computer(340)) + ICO('c3', 230, 850, I.mountain(600)),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('cientistas') - .3); pop('c2', t, w('recriaram') - .3, .35, 50); pop('c3', t, w('encosta') - .3, .4, 60); });
// 4
scene(TX('d0', 70, 230, 92, 'Avalanche ' + OR('pequena')) + ICO('d1', 400, 400, I.slab(300)) + TX('d2', 70, 600, 84, 'Do tamanho de um carro') + TX('d3', 70, 760, 110, OR('Horas') + ' depois') + ICO('d4', 250, 900, I.tent(400)),
  (t, w, s) => { glt('d0', t, w('avalanche') - .2); const k = p(t, w('desceu') - .2, 1); $('d1').style.opacity = p(t, w('avalanche'), .3); $('d1').style.transform = `translate(${-200 + 200 * eo(k)}px, ${-60 + 120 * eo(k)}px)`; glt('d2', t, w('tamanho') - .2); glt('d3', t, w('horas') - .2); pop('d4', t, w('corte') - .2, .35, 40); });
// 5 payoff
scene(TX('e0', 70, 280, 100, 'Ninguém sobreviveu') + TX('e1', 70, 440, 140, 'para ' + OR('contar')) + ICO('e2', 300, 700, I.tent(480)),
  (t, w, s) => { glt('e0', t, w('ningu') - .3); glt('e1', t, w('contar') - .3); pop('e2', t, s + .2, .35, 40); });
