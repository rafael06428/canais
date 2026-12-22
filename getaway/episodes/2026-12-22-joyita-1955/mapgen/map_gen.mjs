import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const wd = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
const ct = feature(wd, wd.objects.countries).features;
const P = { apia: [-171.76, -13.83], fakaofo: [-171.22, -9.38], nukunonu: [-171.85, -9.17], atafu: [-172.5, -8.55], found: [179.3, -15.75], vanua: [179.2, -16.45], suva: [178.44, -18.14], levuka: [178.83, -17.68], lost: [-171.6, -9.9] };
function make(ext, mp, sz) {
  const pr = geoMercator().rotate([176, 0]).fitExtent(ext, { type: 'MultiPoint', coordinates: mp }); pr.clipExtent([[-60, -60], [sz[0] + 60, sz[1] + 60]]); const gp = geoPath(pr);
  const pts = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, pr(v).map(Math.round)]));
  return { d: ct.map(x => gp(x)).filter(s => s && s.length > 10 && !s.startsWith('M-60,-60')).map(s => s.replace(/(\d+)\.(\d)\d*/g, '$1.$2')), pts };
}
const o = { PCH: make([[80, 60], [1840, 1020]], [[176.0, -19.2], [-169.0, -7.6]], [1920, 1080]), PCV: make([[60, 220], [1020, 1230]], [[176.8, -19.0], [-170.0, -7.8]], [1080, 1920]) };
fs.writeFileSync('map.js', Object.entries(o).map(([k, v]) => `const ${k} = ${JSON.stringify(v)};`).join('\n') + '\n');
for (const k in o) console.log(k, JSON.stringify(o[k].pts), o[k].d.length); console.log(fs.statSync('map.js').size);
