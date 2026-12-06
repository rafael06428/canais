// 0 hook (visible at frame 0)
scene(TX('h0', 70, 230, 80, 'Everyone thinks', 'color:#9dbccd') + TX('h1', 70, 340, 150, 'El Chapo<br>dug his<br>way ' + OR('out')) + ICO('h2', 720, 640, I.ladder(420)) + ST('h3', 90, 1080, 'Myth?', 110),
  (t, w, s) => {
    $('h0').style.opacity = 1; $('h1').style.opacity = 1; const k = .85 + .15 * eo(p(t, 0, .35)); $('h1').style.transform = `scale(${k})`; $('h1').style.transformOrigin = '0 0'; rgb('h1', t < .3 ? 10 : 0);
    $('h2').style.opacity = 1; $('h2').style.transform = `translateY(${Math.sin(t * 3) * 8}px)`; stp('h3', t, w('prison') + .1, -7);
  });
// 1 no digging
scene(TX('a0', 70, 240, 150, "He didn't<br>" + OR('dig') + '<div class="strike" id="a0s"></div>') + ICO('a1', 330, 640, I.shower(400)) + MO('a2', 70, 1150, 36, 'THE TUNNEL WAS ALREADY THERE', 'color:#ff6b3d'),
  (t, w, s) => { glt('a0', t, s + .02); strike('a0s', t, w('dig') + .1); pop('a1', t, w('shower') - .3, .35, 60); pop('a2', t, w('already') - .3, .3, 10); });
// 2 others dug it
scene(MO('b0', 70, 230, 40, 'FROM A BUILDING OUTSIDE', 'color:#ff6b3d') + ICO('b1', 70, 320, I.house(440)) + LBL('b2', 560, 640, '≈ 1 MILE →', 56, 'color:#ff6b3d') + ICO('b3', 560, 760, I.prison(440)) + TX('b4', 70, 1080, 110, 'Dug by ' + OR('others')),
  (t, w, s) => { pop('b0', t, s + .02, .3, 10); pop('b1', t, w('building') - .3, .35, 60); pop('b2', t, w('mile') - .3, .3, 20); pop('b3', t, w('prison') - .3, .35, 60); glt('b4', t, w('other') - .2); });
// 3 GPS watch
scene(ICO('c0', 330, 240, I.watch(420)) + LBL('c1', 70, 820, 'GPS TRACKER INSIDE', 56, 'color:#ff6b3d') + MO('c2', 70, 930, 34, 'US COURT DOCUMENTS · 2021', 'color:#9dbccd') + TX('c3', 70, 1020, 110, 'Aimed at ' + OR('his cell')),
  (t, w, s) => { pop('c0', t, s + .02, .35, 60); pop('c1', t, w('gps') - .2, .3, 20); pop('c2', t, w('us') - .3, .3, 10); glt('c3', t, w('aimed') - .2); $('c0').style.transform += ` rotate(${Math.sin(t * 2) * 4}deg)`; });
// 4 blind spot
scene(P('d0', 70, 240, 940, 800, `<div class="lbl26" style="position:absolute;left:30px;top:22px;color:#ff3b47">● REC · ILLUSTRATION</div><div class="abs" id="d2" style="left:40px;top:80px;width:860px;height:690px;background:rgba(127,214,255,.2);clip-path:polygon(0 0,100% 30%,100% 55%,62% 100%,0 100%)"></div><div class="abs" id="d3" style="left:580px;top:470px;width:320px;height:300px;background:#ff6b3d"></div><div class="abs" style="left:570px;top:470px;width:12px;height:300px;background:#e6f1f6"></div>`) +
  ICO('d1', 60, 250, I.cam(170)) + TX('d4', 70, 1090, 100, 'The one ' + OR('blind spot')),
  (t, w, s) => { pop('d0', t, s + .02, .35); pop('d1', t, w('camera') - .3, .3, 20); $('d3').style.opacity = .15 + .25 * p(t, w('spot') - .2, .3) * (1 + Math.sin(t * 6)) / 2; glt('d4', t, w('couldn') - .2); });
// 5 payoff
scene(TX('e0', 70, 240, 96, 'All he had to do:', 'color:#9dbccd') + TX('e1', 70, 380, 170, 'Take a<br>' + OR('shower')) + ICO('e2', 380, 800, I.shower(330)),
  (t, w, s) => { glt('e0', t, w('all') - .2); pop('e2', t, s + .2, .35, 50); glt('e1', t, w('shower') - .4); sfx('e1', { t: w('shower') - .2, fx: 'thump' }); });
