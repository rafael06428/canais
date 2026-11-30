// Collects the sound events the page registers (helpers call sfx()) and writes sfx.json for mix.py.
// usage (in the episode or Short folder): NODE_PATH=$(npm root -g) [VW=1080 VH=1920] node sfx.cjs
const { chromium } = require('playwright'); (async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: +process.env.VW || 1920, height: +process.env.VH || 1080 } });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('CERR', m.text()); });
  await pg.goto('file://' + process.cwd() + '/' + (process.env.PAGE || 'index.html')); await pg.waitForTimeout(500);
  const ev = await pg.evaluate(() => window.collectSFX()); require('fs').writeFileSync('sfx.json', JSON.stringify(ev)); console.log('events', ev.length); await b.close();
})();
