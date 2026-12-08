// render frames [FA, FB) of index.html to OUT (mp4), 30 fps
const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async () => { const FA = +process.env.FA, FB = +process.env.FB, OUT = process.env.OUT;
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('file://' + process.cwd() + '/index.html'); await pg.waitForTimeout(400);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', OUT]);
  for (let f = FA; f < FB; f++) { await pg.evaluate(t => window.seek(t), f / 30); const buf = await pg.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if ((f - FA) % 300 === 0) console.log(OUT, f - FA, FB - FA); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('done', OUT); })();
