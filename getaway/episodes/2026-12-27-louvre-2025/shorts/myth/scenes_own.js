// 0 hook (frame 0): the dropped crown + "not masterminds"
scene(ICO('h0', 220, 600, I.crown(640, 'h0c', true)) + TX('h1', 70, 230, 100, 'Louvre thieves:') + TX('h2', 70, 360, 100, 'not ' + OR('masterminds')) + ST('h4', 640, 470, 'MYTH', 90),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); stp('h4', t, w('masterminds') - .1, -6); });
// 1 the myth: perfect heist
scene(CH('a0', 74, 215, '// The myth') + TX('a1', 70, 290, 110, 'A ' + OR('perfect') + ' heist') + TILE('a2', 70, 500, 290, 320, `<div class="anton" style="font-size:110px;color:#ff6b3d;line-height:1">8</div>`, 'Minutes') +
  TILE('a3', 395, 500, 290, 320, I.truck(230), 'Moving truck') + TILE('a4', 720, 500, 290, 320, `<div class="anton" style="font-size:96px;color:#d6b25a;line-height:1">$102M</div>`, 'Crown jewels') + ICO('a5', 230, 870, I.tiara(620, 'sapph', 'a5')),
  (t, w, s) => { pop('a0', t, s + .02); glt('a1', t, w('perfect') - .3); pop('a2', t, w('eight') - .3, .35, 30); pop('a3', t, w('truck') - .4, .35, 30); pop('a4', t, w('hundred') - .4, .35, 30); pop('a5', t, w('jewels') - .4, .35, 30); SPK('a5sp', t, w('jewels')); });
// 2 the record: they dropped the crown
scene(CH('b0', 74, 215, '// The record') + TX('b1', 70, 290, 110, 'They ' + OR('dropped')) + TX('b2', 70, 410, 110, 'the crown') + ICO('b3', 170, 560, I.crown(740, 'b3c', true)) + ST('b4', 560, 1080, 'DROPPED', 90),
  (t, w, s) => { pop('b0', t, s + .02); glt('b1', t, w('dropped') - .3); glt('b2', t, w('crown') - .3); const k = p(t, w('crown') - .4, .8); $('b3').style.opacity = k > 0 ? 1 : 0; $('b3').style.transform = `translateY(${(1 - eo(k)) * -500}px) rotate(${eo(k) * -8}deg)`; SET('b3ceg', 'opacity', 0); stp('b4', t, w('crown') + .3, -6); });
// 3 left behind + DNA
scene(TX('c0', 70, 230, 110, 'Left ' + OR('behind')) + [['Disc cutters', I.cutter(220, 'c1x')], ['Gloves', I.glove(150)], ['Vest', I.vest(170)], ['Helmet', I.helmet(190)]].map(([l, ic], i) => TILE('c' + (i + 1), 70 + (i % 2) * 480, 380 + Math.floor(i / 2) * 360, 460, 340, ic, l)).join('') +
  CHIPR('c5', 70, 1120, 'DNA: helmet + scooter', '#ff3b47', 56),
  (t, w, s) => { glt('c0', t, s + .02); ['disc', 'gloves', 'vest', 'helmet'].forEach((x, i) => pop('c' + (i + 1), t, w(x) - .3, .3, 30)); pop('c5', t, w('dna') - .3, .3, 20); });
// 4 six days later: the airport
scene(CH('d0', 74, 215, '// 6 days later') + ICO('d1', 120, 300, I.plane(760, -12)) + ICO('d2', 120, 780, I.ticket(760, 'ONE WAY')) + ST('d3', 250, 1060, 'ARRESTED', 90),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, w('airport') - .5, .35, 30); pop('d2', t, w('ticket') - .5, .35, 30); stp('d3', t, w('arrested') - .1, -6); });
// 5 loop: men caught, jewels not
scene(ROW('e0', 'The men: caught', 70, 280, false, 84) + ROW('e1', 'The 8 jewels', 70, 430, true, 84) + ICO('e2', 360, 590, I.gcase(360, '', 'e2g')) + TX('e3', 70, 1110, 110, 'Still ' + OR('missing.')),
  (t, w, s) => { tk('e0', t, w('caught')); tk('e1', t, w('not'), true); pop('e2', t, w('jewels') - .3, .35, 30); glt('e3', t, w('missing') - .3); });
