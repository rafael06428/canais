import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
const all = feature(topo, topo.objects.countries).features;
const pick = ids => all.filter(f => ids.includes(f.id));
const us = pick(['840']), bs = pick(['044']), cu = pick(['192']);
const box = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-82.6, 24.2], [-82.6, 30.9], [-76.4, 30.9], [-76.4, 24.2], [-82.6, 24.2]]] } };
const P = { fll: [-80.15, 26.07], shoals: [-79.11, 26.05], east: [-77.87, 26.03], north: [-78.2, 27.21], fix: [-79.0, 29.25], fixN: [-79.0, 30.92], br: [-80.6, 28.3], boom: [-80.42, 28.98], keys: [-81.0, 24.75], keylargo: [-80.45, 25.1], abaco: [-77.2, 26.5], gb: [-78.4, 26.62], miami: [-80.19, 25.76] };
function make(ext) {
  const pr = geoMercator().fitExtent(ext, box); pr.clipExtent([[0, 0], [ext[1][0] + ext[0][0], ext[1][1] + 60]]); const gp = geoPath(pr);
  const r = n => Math.round(n);
  const pts = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, pr(v).map(r)]));
  const s = f => f.map(x => gp(x)).join('').replace(/(\d+)\.\d+/g, '$1');
  // clip paths are big; keep only US (Florida part visible via clip) etc.
  return { us: s(us), bs: s(bs), cu: s(cu), pts, R: Math.abs(pts.fixN[1] - pts.fix[1]) };
}
const H = make([[200, 120], [1720, 1040]]), V = make([[60, 220], [1020, 1230]]);
fs.writeFileSync('map.js', `const FLH = ${JSON.stringify(H)};\nconst FLV = ${JSON.stringify(V)};\n`);
console.log(H.pts, H.R, V.pts, V.R, fs.statSync('map.js').size);
