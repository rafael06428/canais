import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const all = feature(topo, topo.objects.countries).features;
const br = all.find(f => f.id === '076');
const sa = all.filter(f => ['032','068','152','170','218','254','328','600','604','740','858','862'].includes(f.id));
const P = { fortaleza: [-38.54, -3.73], bh: [-43.94, -19.92], sp: [-46.63, -23.55], brasilia: [-47.88, -15.79], interior: [-39.73, -5.13] };
function make(box) {
  const pr = geoMercator().fitExtent(box, br); const gp = geoPath(pr);
  const r = n => Math.round(n);
  const pts = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, pr(v).map(r)]));
  return { br: gp(br).replace(/(\d+)\.\d+/g, '$1'), sa: sa.map(f => gp(f)).join('').replace(/(\d+)\.\d+/g, '$1'), pts };
}
const H = make([[260, 110], [1120, 1000]]), V = make([[110, 260], [970, 1180]]);
fs.writeFileSync('map.js', `const BRH = ${JSON.stringify(H)};\nconst BRV = ${JSON.stringify(V)};\n`);
console.log(H.pts, V.pts, fs.statSync('map.js').size);
