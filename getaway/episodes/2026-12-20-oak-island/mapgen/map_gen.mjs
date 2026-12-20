import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const load = f => { const t = JSON.parse(fs.readFileSync('node_modules/world-atlas/' + f)); return feature(t, t.objects.countries).features; };
const pick = (a, ids) => a.filter(f => ids.includes(f.id));
const P = { oak: [-64.30, 44.51], hfx: [-63.57, 44.65], bda: [-64.78, 32.31], ny: [-74.0, 40.7], bos: [-71.06, 42.36] };
const bx = (a, b, c, d) => ({ type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[a, b], [c, d]] } });
function make(file, box, ext, W, H) {
  const all = load(file), pr = geoMercator().fitExtent(ext, box); pr.clipExtent([[-20, -20], [W + 20, H + 20]]); const gp = geoPath(pr);
  const s = f => f.map(x => gp(x) || '').join('').replace(/(\d+)\.\d+/g, '$1');
  return { us: s(pick(all, ['840'])), ca: s(pick(all, ['124'])), pts: Object.fromEntries(Object.entries(P).map(([k, v]) => [k, pr(v).map(Math.round)])) };
}
const NSH = make('countries-10m.json', bx(-67.5, 43.3, -59.5, 47.2), [[700, 110], [1860, 1020]], 1920, 1080);
const ATH = make('countries-50m.json', bx(-76, 31, -58, 47), [[1000, 130], [1860, 1010]], 1920, 1080);
fs.writeFileSync('map.js', `const NSH = ${JSON.stringify(NSH)};\nconst ATH = ${JSON.stringify(ATH)};\n`);
console.log(NSH.pts, ATH.pts, fs.statSync('map.js').size);
