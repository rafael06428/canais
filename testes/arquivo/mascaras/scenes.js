// 0 hook
scene(TX('h0', 70, 230, 120, 'Dois homens') + TX('h1', 70, 370, 120, 'de terno') + TX('h2', 70, 560, 104, 'Máscaras de ' + OR('chumbo')) + ICO('h3', 300, 720, I.mask(400)),
  (t, w, s) => { ['h0','h1','h2','h3'].forEach(i => $(i).style.opacity = 1); rgb('h2', t < .35 ? 10 : 0); $('h3').style.transform = `scale(${1 + .04 * Math.sin(t * 2)}) rotate(${Math.sin(t * 1.3) * 3}deg)`; });
// 1
scene(TX('a0', 70, 230, 110, 'Niterói') + MO('a1', 74, 370, 44, 'AGOSTO DE 1966', 'color:#ff6b3d') + ICO('a2', 250, 520, I.hill(580)) + TX('a3', 70, 880, 90, 'Morro do ' + OR('Vintém')) + ST('a4', 560, 1020, 'Achados', 70),
  (t, w, s) => { glt('a0', t, s + .02); ty('a1', t, w('agosto') - .1, w('agosto') + .7, 'AGOSTO DE 1966'); pop('a2', t, w('pipa') - .5, .4, 60); glt('a3', t, w('morro') - .2); stp('a4', t, w('encontrou') + .1, -7); });
// 2
scene(ST('b0', 70, 240, 'Sem ferimentos', 76) + ICO('b1', 330, 420, I.note(420)) + MO('b2', 70, 760, 46, '', 'color:#e6f1f6') + MO('b3', 70, 840, 46, '', 'color:#e6f1f6') + ICO('b4', 760, 940, I.capsule(200)),
  (t, w, s) => { stp('b0', t, s + .1, -5); pop('b1', t, w('bilhete') - .3, .35, 50); ty('b2', t, w('dezesseis') - .1, w('local') + .2, '16:30 ESTAR NO LOCAL'); ty('b3', t, w('dezoito') - .1, w('ingerir') + .5, '18:30 INGERIR CAPSULA'); pop('b4', t, w('ingerir') + .2, .35, 40); });
// 3
scene(TX('c0', 70, 240, 104, 'Proteger metais') + TX('c1', 70, 420, 120, OR('Aguardar sinal')) + ICO('c2', 300, 640, I.mask(380)),
  (t, w, s) => { glt('c0', t, s + .02); glt('c1', t, w('aguardar') - .2); pop('c2', t, w('m', 1) - .4, .3, 40); rgb('c1', t > w('sinal') && t < w('sinal') + .3 ? 12 : 0); });
// 4
scene(ICO('d0', 380, 230, I.chip(260)) + TX('d1', 70, 530, 84, 'Técnicos em eletrônica') + ICO('d2', 250, 680, I.ufo(560)) + TX('d3', 70, 1110, 84, 'Uma ' + OR('luz estranha')),
  (t, w, s) => { pop('d0', t, s + .05, .35, 40); glt('d1', t, w('t') - .5); const k = p(t, w('luz') - .3, .8); $('d2').style.opacity = k * (.75 + .25 * Math.sin(t * 9)); glt('d3', t, w('luz') - .2); sfx('d3', { t: w('luz'), fx: 'thump' }); });
// 5 payoff
scene(TX('e0', 70, 260, 100, 'Causa da morte') + ST('e1', 120, 420, 'Nunca esclarecida', 80) + TX('e2', 70, 720, 110, 'Que ' + OR('sinal') + '?') + ICO('e3', 600, 860, I.mask(300)),
  (t, w, s) => { glt('e0', t, s + .02); stp('e1', t, w('nunca') + .2, -6); glt('e2', t, w('sinal') - .3); pop('e3', t, w('sinal'), .35, 40); });
