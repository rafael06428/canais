import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const wd = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
const ct = feature(wd, wd.objects.countries).features;
const P = { cdmx: [-99.13, 19.43], aca: [-99.88, 16.85], gdl: [-103.35, 20.67], sat: [-99.23, 19.51] };
function make(ext, mp, sz) {
  const pr = geoMercator().fitExtent(ext, { type: 'MultiPoint', coordinates: mp }); pr.clipExtent([[-60, -60], [sz[0] + 60, sz[1] + 60]]); const gp = geoPath(pr);
  const pts = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, pr(v).map(Math.round)]));
  return { d: ct.map(x => gp(x)).filter(s => s && s.length > 10 && !s.startsWith('M-60,-60')).map(s => s.replace(/(\d+)\.(\d)\d*/g, '$1.$2')), pts };
}
const o = { MXH: make([[560, 140], [1860, 1000]], [[-106.5, 15.2], [-96.5, 22.6]], [1920, 1080]), MXV: make([[60, 260], [1020, 1180]], [[-105.2, 15.6], [-97.0, 22.0]], [1080, 1920]) };
fs.writeFileSync('map.js', Object.entries(o).map(([k, v]) => `const ${k} = ${JSON.stringify(v)};`).join('\n') + '\n');
for (const k in o) console.log(k, JSON.stringify(o[k].pts), o[k].d.length); console.log(fs.statSync('map.js').size);
