import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const us = JSON.parse(fs.readFileSync('node_modules/us-atlas/states-10m.json'));
const wd = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
const st = feature(us, us.objects.states).features.filter(f => ['37', '45', '51', '24', '10', '54', '47', '13'].includes(f.id));
const ct = feature(wd, wd.objects.countries).features;
const bx = (a, b, c, d) => ({ type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[a, b], [a, d], [c, d], [c, b], [a, b]]] } });
const P1 = { fear: [-77.65, 33.55], ls: [-76.42, 34.38], lookout: [-76.53, 34.6], elon: [-75.62, 34.95], diamond: [-75.33, 35.12], hat: [-75.53, 35.25], norfolk: [-76.25, 36.95], hewitt: [-74.6, 34.2] };
const P2 = { bath: [-69.8, 43.9], norfolk: [-76.1, 36.95], lewes: [-75.0, 38.75], rio: [-43.1, -23.0], barb: [-59.6, 13.1], hat: [-75.3, 35.1], jup: [-79.0, 29.8], cr: [-34.5, -8], c2: [-50, 12] };
function make(ext, box, P, F, sz) {
  const pr = geoMercator().fitExtent(ext, box); pr.clipExtent([[-60, -60], [sz[0] + 60, sz[1] + 60]]); const gp = geoPath(pr);
  const pts = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, pr(v).map(Math.round)]));
  return { d: F.map(x => gp(x)).filter(Boolean).map(s => s.replace(/(\d+)\.(\d)\d*/g, '$1.$2')), pts };
}
const b1 = bx(-79.5, 33.2, -73.5, 37.2), b1v = bx(-78.4, 33.1, -74.2, 37.2), b2 = bx(-82, -27, -28, 46);
const o = { NCH: make([[-150, 60], [1370, 1040]], b1, P1, st, [1920, 1080]), NCV: make([[60, 220], [1020, 1230]], b1v, P1, st, [1080, 1920]), ATH: make([[100, 40], [1120, 1050]], b2, P2, ct, [1920, 1080]), ATV: make([[60, 220], [1020, 1230]], b2, P2, ct, [1080, 1920]) };
fs.writeFileSync('map.js', Object.entries(o).map(([k, v]) => `const ${k} = ${JSON.stringify(v)};`).join('\n') + '\n');
for (const k in o) console.log(k, JSON.stringify(o[k].pts)); console.log(fs.statSync('map.js').size);
