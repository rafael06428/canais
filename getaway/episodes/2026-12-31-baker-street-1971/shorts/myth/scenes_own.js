// 0 hook (frame 0): the wall message, big
scene(ICO('h0', 70, 620, I.bwallm(940, 'h0w')) + TX('h1', 70, 230, 96, 'Baker Street 1971:') + TX('h2', 70, 360, 116, 'a note for ' + OR('Sherlock?')),
  (t, w, s) => { hook(['h0', 'h1'], t, 'h2'); $('h0').style.transform = `rotate(${Math.sin(t * 1.3) * 1.2}deg)`; });
// 1 the tunnel
scene(CH('a0', 74, 215, '// London · September 1971') + VBSX('a1x', 330) + TX('a2', 70, 1000, 96, OR('40 feet') + ' into a vault'),
  (t, w, s) => { pop('a0', t, s + .02); $('a1xtn').style.strokeDashoffset = 1 - eo(p(t, w('tunnels') - .2, 2)); glt('a2', t, w('forty') - .3); });
// 2 the legend
scene(CH('b0', 74, 215, '// The story everyone tells') + ICO('b1', 70, 330, I.bwallm(940, 'b1w')) + ST('b2', 300, 900, 'THE LEGEND', 110),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, s + .1); SET('b1wm', 'opacity', t > w('let') - .2 ? 1 : 0); SET('b1wm2', 'opacity', t > w('solve') - .3 ? 1 : 0); stp('b2', t, w('solve') + .4, -6); });
// 3 the record
scene(CH('c0', 74, 215, '// The record') + QUOTEP('c1', 70, 300, 940, 330, 'A LONDON NEWSPAPER, LOOKING BACK', 104) + ST('c2', 120, 760, 'NO 1971 RECORD FOUND', 72) + ICO('c3', 380, 930, I.magnify(260)),
  (t, w, s) => { pop('c0', t, s + .02); pop('c1', t, s + .1); ty('c1t', t, w('sadly') - .3, w('untrue') + .2, '"Sadly untrue."'); stp('c2', t, w('record', 1) - .1, -5); pop('c3', t, w('shows') - .4); });
// 4 the lease
scene(CH('d0', 74, 215, '// What cracked the case') + STK('d1', 70, 300, 100, 'A detective') + ICO('d2', 300, 470, I.lease(480, 'd2l')) + TX('d3', 70, 1100, 80, 'In his ' + OR('own name')),
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, w('detective') - .4); strike('d1k', t, w('detective') + .2); pop('d2', t, w('lease') - .4); drawP('d2lsg', t, w('signed') - .1, .9); glt('d3', t, w('own') - .3); });
// 5 loop line
scene(ICO('e0', 70, 620, I.bwallm(940, 'e0w')) + TX('e1', 70, 230, 104, 'No note for ' + OR('Sherlock.')) + TX('e2', 70, 380, 96, 'Just a name on a ' + CY('lease.')),
  (t, w, s) => { ONN(['e0']); $('e0').style.opacity = .35; glt('e1', t, s + .05); glt('e2', t, w('just') - .2); });
