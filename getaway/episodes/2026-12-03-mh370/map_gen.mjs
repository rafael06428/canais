import { geoMercator, geoPath, geoCircle, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const land50 = feature(JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json')), 'land');
const land10 = feature(JSON.parse(fs.readFileSync('node_modules/world-atlas/land-10m.json')), 'land');
const out = {};
function run(cs, f) { const n = cs.length; let best = [], cur = []; for (let i = 0; i < 2 * n; i++) { const p = cs[i % n]; if (f(p)) { cur.push(p); if (cur.length > best.length) best = cur.slice(); if (cur.length >= n) break; } else cur = []; } return best; }
const P = { KL: [101.71, 2.745], IGARI: [103.585, 6.936], PEN: [100.33, 5.41], LAST: [96.34, 6.65], SAT: [64.5, 0], REU: [55.5, -21.1], PERTH: [115.86, -31.95], SEARCH: [92.8, -35.5], BJ: [116.4, 39.9], MOZ:[35.5,-21.5], MAU:[57.55,-20.25], TAN:[39.3,-6.8], SA:[31,-29.5] };
function build(name, bbox, extent, land) {
  const proj = geoMercator().fitExtent(extent, { type: 'MultiPoint', coordinates: [[bbox[0], bbox[1]], [bbox[2], bbox[3]]] }).clipExtent([[-20, -20], [1940, 1100]]);
  const path = geoPath(proj).digits(1);
  const r = { land: path(land), pts: {} };
  for (const k in P) r.pts[k] = proj(P[k]).map(v => +v.toFixed(1));
  const d1 = geoDistance(P.SAT, P.LAST) * 180 / Math.PI, d7 = geoDistance(P.SAT, P.SEARCH) * 180 / Math.PI;
  r.arcs = [];
  for (let i = 0; i < 7; i++) { const rad = d1 + (d7 - d1) * (i / 6); r.arcs.push(path({ type: 'LineString', coordinates: run(geoCircle().center(P.SAT).radius(rad).precision(.5)().coordinates[0], p => p[0] > 74 && p[1] < 22 && p[1] > -46) })); }
  r.d1 = d1; r.d7 = d7;
  // ocean search zones (approx strip along 7th arc)
  const strip = (lat0, lat1) => run(geoCircle().center(P.SAT).radius(d7).precision(.25)().coordinates[0], p => p[1] <= lat0 && p[1] >= lat1 && p[0] > 70);
  const seg = strip(-31, -40); r.arc7seg = path({ type: 'LineString', coordinates: seg });
  const seg2 = strip(-34.5, -36.5); r.arc7new = path({ type: 'LineString', coordinates: seg2 });
  // route KL -> IGARI -> turn back -> Penang -> LAST
  r.route1 = path({ type: 'LineString', coordinates: [P.KL, [102.6, 4.6], P.IGARI] });
  r.route2 = path({ type: 'LineString', coordinates: [P.IGARI, [102.9, 6.2], [101.5, 5.6], P.PEN, [98.6, 6.0], P.LAST] });
  r.south = path({ type: 'LineString', coordinates: [P.LAST, [94.5, 5.5], [93.0, 0], [92.5, -12], [92.6, -25], P.SEARCH] });
  r.planned = path({ type: 'LineString', coordinates: [P.IGARI, [106.0, 9.5], [108.5, 12.5]] });
  out[name] = r;
}
build('W', [45, -42, 128, 24], [[60, 120], [1860, 1050]], land50);
build('Z', [95, 0, 110, 11], [[80, 120], [1840, 1060]], land50);
fs.writeFileSync('../map.js', 'window.MAP=' + JSON.stringify(out) + ';');
console.log(out.W.d1, out.W.d7, JSON.stringify(out.W.pts), JSON.stringify(out.Z.pts), fs.statSync('../map.js').size);
