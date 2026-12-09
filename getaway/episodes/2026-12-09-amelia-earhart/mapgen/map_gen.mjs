import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import fs from 'fs';
const land10 = feature(JSON.parse(fs.readFileSync('node_modules/world-atlas/land-10m.json')), 'land');
const P = { LAE: [146.99, -6.73], HOW: [-176.62, 0.81], NIK: [-174.52, -4.67], MAR: [171.2, 7.1], SAI: [145.75, 15.18], MIA: [-80.2, 25.8] };
// destination along great circle
function dest(p, brg, nm) { const R = 3440.065; const d = nm / R; const la1 = p[1] * Math.PI / 180, lo1 = p[0] * Math.PI / 180, b = brg * Math.PI / 180;
  const la2 = Math.asin(Math.sin(la1) * Math.cos(d) + Math.cos(la1) * Math.sin(d) * Math.cos(b));
  const lo2 = lo1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la1), Math.cos(d) - Math.sin(la1) * Math.sin(la2));
  return [lo2 * 180 / Math.PI, la2 * 180 / Math.PI]; }
const out = {};
function build(name, bbox, extent, W, H) {
  const proj = geoMercator().rotate([-165, 0]).fitExtent(extent, { type: 'MultiPoint', coordinates: [[bbox[0], bbox[1]], [bbox[2], bbox[3]]] }).clipExtent([[-20, -20], [W + 20, H + 20]]);
  const path = geoPath(proj).digits(1);
  const r = { land: path(land10), pts: {} };
  for (const k in P) r.pts[k] = proj(P[k]).map(v => +v.toFixed(1));
  r.route = path({ type: 'LineString', coordinates: [P.LAE, P.HOW] });
  const a = dest(P.HOW, 337, 260), b = dest(P.HOW, 157, 420);
  r.lop = path({ type: 'LineString', coordinates: [a, P.HOW, b] });
  r.lopN = path({ type: 'LineString', coordinates: [dest(P.HOW, 337, 120), dest(P.HOW, 157, 120)] });
  r.nikDist = Math.round(Math.acos(Math.sin(P.HOW[1]*Math.PI/180)*Math.sin(P.NIK[1]*Math.PI/180)+Math.cos(P.HOW[1]*Math.PI/180)*Math.cos(P.NIK[1]*Math.PI/180)*Math.cos((P.NIK[0]-P.HOW[0])*Math.PI/180))*3440.065);
  out[name] = r;
}
build('W', [143, -12, -168, 18], [[120, 200], [1800, 1000]], 1920, 1080);   // Pacific wide (16:9)
build('Z', [-179.5, -7, -172, 3.5], [[300, 170], [1620, 1030]], 1920, 1080);  // Howland - Nikumaroro zoom
build('V', [-179.5, -7, -172, 3.5], [[80, 240], [1000, 1200]], 1080, 1920);   // vertical for Shorts
fs.writeFileSync('../map.js', 'window.MAP=' + JSON.stringify(out) + ';');
console.log(JSON.stringify(out.W.pts), JSON.stringify(out.Z.pts), JSON.stringify(out.V.pts), out.Z.nikDist, fs.statSync('../map.js').size);
