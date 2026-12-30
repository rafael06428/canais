// Cartoon engine for "You Were There POV": every frame is a pure function of time.
// Scenes come from episode.json ("v" object per scene), timings from voice.json.
// Exposes window.seek(t) for the long video, window.seekShort(k, t) for Shorts, window.thumb().
(() => {
const E = window.EP, V = window.VOICE;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
const back = x => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const INDOOR = ['cbridge', 'radio', 'engine', 'saloon', 'museum', 'below', 'cellar', 'room', 'desk', 'church', 'plain', 'black', 'underwater', 'club', 'lounge', 'foyer', 'kitchen', 'hospital', 'office', 'depot'];
const K = '#1a1a1a';
let SHORT = null;   // set while drawing a vertical Short: {x0}      // outline colour
const SW = 4;             // outline width

// ---------- palette by time of day ----------
const SKY = { day: ['#bfe3f2', '#e8f4f8'], dusk: ['#e9a77a', '#f6d5a8'], night: ['#1c2a44', '#2d3e5e'], storm: ['#5d6b78', '#8a96a0'], stormnight: ['#141c2b', '#26324a'], dawn: ['#c9b6c9', '#f1d3b5'], grey: ['#9aa3a8', '#c4c9cb'] };
const SEA = { day: '#3a8fbf', dusk: '#4d7fa0', night: '#1b3352', storm: '#40606f', stormnight: '#14263a', dawn: '#5a7f95', grey: '#59707c' };
function skyKey(v) { const tm = v.time || 'day'; if ((v.storm || 0) >= 2) return tm === 'night' ? 'stormnight' : 'storm'; return tm; }

const DEFS = `<defs>
 <filter id="bl"><feGaussianBlur stdDeviation="3.5"/></filter>
 <radialGradient id="glow"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
 <radialGradient id="lamp"><stop offset="0" stop-color="#fff3c0" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
 <linearGradient id="uw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7fa8"/><stop offset="1" stop-color="#0b2f48"/></linearGradient>
</defs>`;

// ---------- people ----------
const ROLES = {
  you:      { coat: '#2f5d8c', cap: 'knit', capc: '#b8322a', hair: '#4a2f1c', scarf: '#b8322a' },
  sailor:   { coat: '#ece6d6', stripes: 1, cap: 'knit', capc: '#3b4a5a', beard: 1 },
  sailor2:  { coat: '#6b5a48', cap: 'none', hair: '#2b2018', beard: 1 },
  officer:  { coat: '#22385c', hat: 'tricorn', wig: '#e9e4da', long: 1, cuffs: '#d9b44a' },
  admiral:  { coat: '#1d2f4f', hat: 'tricorn', wig: '#f1eee8', long: 1, cuffs: '#e2bd4e', sash: '#b8322a' },
  townsman: { coat: '#6e4b2e', hat: 'tricorn', hair: '#3a2a1c', long: 1 },
  boatman:  { coat: '#5a4a3a', cap: 'knit', capc: '#556b2f', beard: 1 },
  woman:    { dress: '#7a3b4a', bonnet: '#f3efe6' },
  maid:     { dress: '#5d6e86', bonnet: '#f3efe6' },
  queen:    { dress: '#5b2a6e', crown: 1, hair: '#6b4a2a' },
  defoe:    { coat: '#5a3d2a', wig: '#4a3626', long: 1, cuffs: '#e8e0cc' },
  winstanley:{ coat: '#3d4f3a', wig: '#d8d0c0', long: 1, hat: 'tricorn' },
  bishop:   { coat: '#1e1e22', wig: '#efece6', long: 1, bands: 1 },
  wife:     { dress: '#3a3a52', bonnet: '#f3efe6' },
  diver:    { diver: 1 },
  modern:   { coat: '#3c6e5a', hair: '#3a2a1c' },
  // 1940s
  you42:    { coat: '#1f2c4a', hat: 'dixie', navy: 1, scarf2: '#1a1a1a' },
  sailor42: { coat: '#1f2c4a', hat: 'dixie', navy: 1, hair: '#6b4a2a' },
  soldier42:{ coat: '#6b6a3e', hat: 'garrison', hatc: '#6b6a3e', tie: '#5a5a32' },
  date:     { dress: '#b8322a', hair: '#6b3a1e', bob: 1 },
  woman42:  { dress: '#3d5a7a', hair: '#2b2018', bob: 1 },
  waitress: { dress: '#1f1f24', hair: '#c89a4a', bob: 1, apron: 1 },
  busboy:   { coat: '#f3efe6', hair: '#3a2a1c', bow: '#1a1a1a', short: 1 },
  waiter:   { coat: '#f3efe6', hair: '#1f1a14', bow: '#1a1a1a' },
  bartender:{ coat: '#f3efe6', hair: '#5a3a22', tie: '#7a1f1f', vest: '#3a2a24' },
  gent:     { coat: '#3a3a42', hat: 'fedora', hatc: '#2a2a30', tie: '#8a2a2a', lapel: 1 },
  gent2:    { coat: '#5a4636', hat: 'fedora', hatc: '#3a2e24', tie: '#2a4a6a', lapel: 1 },
  owner:    { coat: '#26262c', hair: '#2a2420', tie: '#b8a040', lapel: 1, glasses: 1 },
  cowboy:   { coat: '#e9e1cf', hat: 'cowboy', hatc: '#f3efe6', tie: '#1a1a1a', lapel: 1 },
  fireman:  { coat: '#1f1f24', hat: 'fire', hatc: '#1f1f24', long: 1, cuffs: '#e0b021' },
  doctor:   { coat: '#f7f7f2', hair: '#8a8a8a', long: 1, glasses: 1, tie: '#2a4a6a' },
  nurse:    { dress: '#f7f7f2', hat: 'nurse', hair: '#5a3a22', bob: 1 },
  doughboy: { coat: '#6b6a3e', hat: 'brodie', hatc: '#5a5a38', beard: 0 },
  major:    { coat: '#7a7448', hat: 'brodie', hatc: '#5a5a38', glasses: 1, sash: '#5a4a2a' },
  polar:    { coat: '#7a5a3a', hat: 'hood', hatc: '#c8b89a', beard: 1, hair: '#6b4a2a' },
  scientist:{ coat: '#e0662a', hat: 'beanie', hatc: '#2a4a6a', beard: 1, hair: '#bdbdbd' },
  // 1628 Stockholm (Vasa)
  wife28:   { dress: '#7a3b4a', bonnet: '#f3efe6' },
  captain28:{ coat: '#2a2a30', hat: 'brim', hatc: '#1f1f24', ruff: 1, beard: 1, hair: '#6b4a2a', long: 1, cuffs: '#d9b44a' },
  king28:   { coat: '#3a4a2a', hat: 'brim', hatc: '#2a2a2a', feather: '#e8e0c8', collar: 1, beard: 1, hair: '#b8864a', sash: '#2f5d9c', long: 1, cuffs: '#e2bd4e' },
  noble28:  { coat: '#1e1e22', hat: 'brim', hatc: '#1a1a1a', ruff: 1, beard: 1, hair: '#8a8a8a', long: 1 },
  wright28: { coat: '#6e4b2e', hat: 'brim', hatc: '#4a3a2a', beard: 1, hair: '#9a9a9a', collar: 1 },
  admiral28:{ coat: '#22385c', hat: 'brim', hatc: '#1f1f24', feather: '#b8322a', ruff: 1, beard: 1, hair: '#4a3626', long: 1, cuffs: '#d9b44a' },
  child28:  { dress: '#5d6e86', bonnet: '#f3efe6' },
  priest28: { coat: '#1e1e22', hair: '#5a4030', beard: 1, ruff: 1, long: 1 },
  engineer56:{ coat: '#4a5a6a', hair: '#3a2a1c', glasses: 1, tie: '#7a1f1f', lapel: 1 },
  tv61:     { coat: '#5a4636', hat: 'fedora', hatc: '#3a2e24', tie: '#2a4a6a', lapel: 1 },
  bear:     { bear: 1 },
  // 1857 SS Central America
  you57:    { coat: '#7a5a3a', hat: 'brim', hatc: '#5a4632', hair: '#4a2f1c', beard: 1, scarf: '#b8322a' },
  herndon:  { coat: '#1d2f4f', hat: 'peak', hatc: '#1d2f4f', beard: 1, hair: '#7a6a58', long: 1, cuffs: '#e2bd4e' },
  easton:   { coat: '#2a2a30', hat: 'top', hatc: '#1a1a1e', hair: '#3a2a1c', bow: '#1a1a1a', lapel: 1, long: 1 },
  addie:    { dress: '#5b3a6e', bonnet: '#f3efe6' },
  woman57:  { dress: '#3a5a4a', bonnet: '#f3efe6' },
  miner:    { coat: '#8a6a3a', hat: 'brim', hatc: '#6b5a40', beard: 1, hair: '#6b4a2a' },
  stoker:   { coat: '#3a3a3e', cap: 'knit', capc: '#2a2a2e', beard: 1, hair: '#2a2018' },
  johnsen:  { coat: '#2a3440', hat: 'peak', hatc: '#2a3440', beard: 1, hair: '#d8c8a8', long: 1 },
  child57:  { dress: '#8a5a3a', bonnet: '#f3efe6' },
  thompson: { coat: '#3a5a7a', hair: '#5a4030', beard: 1, glasses: 1 },
  // 1741 Wager pieces
  cheap:    { coat: '#22385c', hat: 'tricorn', wig: '#e9e4da', long: 1, cuffs: '#d9b44a', sling: 1 },
  byron:    { coat: '#22385c', hat: 'tricorn', hair: '#6b4a2a', cuffs: '#f3efe6' },
  bulkeley: { coat: '#4a4a3a', cap: 'knit', capc: '#2a3a2a', hair: '#3a2a1c', beard: 1 },
  cummins:  { coat: '#8a6a44', cap: 'knit', capc: '#6b4a2a', beard: 1, hair: '#8a6a4a' },
  king41:   { coat: '#b8322a', hat: 'tricorn', hair: '#2a2018', beard: 1, long: 1, cuffs: '#e2bd4e', lace: 1 },
  baynes:   { coat: '#2a3a5a', hat: 'tricorn', wig: '#d8d0c0', long: 1, cuffs: '#c9a54a' },
  kaw:      { coat: '#7a5a3a', hair: '#1f1a14', fur: 1 },
  kawwoman: { dress: '#6e5038', hair: '#1f1a14', bob: 1, fur: 1 },
  spanish:  { coat: '#7a1f1f', hat: 'tricorn', wig: '#e9e4da', long: 1, cuffs: '#e2bd4e' },
  marine41: { coat: '#b8322a', hat: 'tricorn', hair: '#5a4030', cuffs: '#f3efe6' },
  tar41:    { coat: '#ece6d6', stripes: 1, cap: 'knit', capc: '#3b4a5a', hair: '#6b4a2a' },
  pigman:   { coat: '#1f2c4a', hat: 'dixie', navy: 1, hair: '#6b4a2a' },
  franklin: { coat: '#1d2f4f', hat: 'peak', hatc: '#1d2f4f', long: 1, cuffs: '#e2bd4e', hair: '#d8d0c0' },
  inuk:     { coat: '#3a6a8a', hat: 'hood', hatc: '#b8322a', hair: '#1f1a14' },
  // Richard III
  richard:  { coat: '#3a1e3a', crown: 1, hair: '#3a2a1c', long: 1, cuffs: '#e2bd4e', sash: '#b8322a' },
  langley:  { dress: '#2f5d8c', hair: '#c89a4a', bob: 1 },
  digger:   { coat: '#e0662a', hat: 'hard', hatc: '#f3efe6', hair: '#3a2a1c' },
  prof:     { coat: '#4a4a52', hair: '#9a9a9a', glasses: 1, tie: '#2a4a6a', lapel: 1 },
  // 1915 Endurance
  you15:    { coat: '#2f5d8c', cap: 'knit', capc: '#b8322a', hair: '#4a2f1c', scarf: '#b8322a', beard: 1 },
  shack:    { coat: '#4a4a52', hat: 'peak', hatc: '#2a2a30', hair: '#2a2018', scarf: '#d8d0c0' },
  worsley:  { coat: '#1d2f4f', hat: 'peak', hatc: '#1d2f4f', hair: '#6b4a2a', beard: 1 },
  wild:     { coat: '#6b5a48', hat: 'beanie', hatc: '#3b4a5a', beard: 1, hair: '#b89a6a' },
  hurley:   { coat: '#3a4a3a', hat: 'beanie', hatc: '#b88a3a', hair: '#3a2a1c' },
  blackb:   { coat: '#8a6a44', cap: 'knit', capc: '#2f5d8c', hair: '#2a2018' },
  hussey:   { coat: '#5a3d2a', hair: '#3a2a1c', glasses: 1, beard: 1 },
  mcnish:   { coat: '#4a4a3a', cap: 'knit', capc: '#6b4a2a', beard: 1, hair: '#9a9a9a' },
  crean:    { coat: '#2a3440', hat: 'beanie', hatc: '#556b2f', beard: 1, hair: '#2a2018' },
  sorlle:   { coat: '#3a3a42', hair: '#c8b89a', tie: '#2a4a6a', lapel: 1, beard: 1 },
  // 1870s Plimsoll
  plimsoll: { coat: '#26262c', hat: 'top', hatc: '#1a1a1e', hair: '#8a8a8a', beard: 1, lapel: 1, long: 1, bow: '#1a1a1a' },
  owner76:  { coat: '#5a3d2a', hat: 'top', hatc: '#2a2a30', hair: '#3a2a1c', lapel: 1, long: 1, tie: '#b8a040' },
  tar76:    { coat: '#3b4a5a', cap: 'knit', capc: '#b8322a', beard: 1, hair: '#5a4030' },
  wife76:   { dress: '#3a3a52', bonnet: '#f3efe6' },
  // 1918 USS Cyclops
  you18:    { coat: '#8fa3b5', hat: 'dixie', navy: 1, hair: '#8a4a22' },
  bluej:    { coat: '#1f2c4a', hat: 'dixie', navy: 1, hair: '#3a2a1c' },
  worley:   { coat: '#e9e2d0', hat: 'derby', hatc: '#1f1f24', beard: 1, hair: '#8a8a8a', buttons: 1 },
  woman18:  { dress: '#4a3a5a', hair: '#5a3a22', bob: 1 },
  // 1945 Flight 19 / naval aviation
  you45:    { coat: '#8a7a52', hat: 'flight', hatc: '#6b4226', zip: 1, hair: '#4a2f1c' },
  flyer45:  { coat: '#5a4632', hat: 'flight', hatc: '#4a3222', zip: 1, hair: '#2b2018' },
  taylor:   { coat: '#6b4a2e', hat: 'flight', hatc: '#3a2618', zip: 1, scarf: '#f3efe6', hair: '#3a2a1c' },
  marine45: { coat: '#6b6a3e', hat: 'flight', hatc: '#5a4632', zip: 1, hair: '#6b4a2a' },
  khaki45:  { coat: '#b8a678', hat: 'peak', hatc: '#b8a678', tie: '#5a4a2a', hair: '#3a2a1c' },
  radio45:  { coat: '#c9b98a', hair: '#3a2a1c', phones: 1, tie: '#4a3a22' },
  radio45b: { coat: '#1f2c4a', hat: 'dixie', navy: 1, phones: 1, hair: '#6b4a2a' },
  mom45:    { dress: '#4a4a62', hair: '#9a9a9a', bob: 1 },
  airman47: { coat: '#1f2c4a', hat: 'peak', hatc: '#1f2c4a', tie: '#1a1a1a', lapel: 1, hair: '#3a2a1c' },
  climber:  { coat: '#d8462a', hat: 'beanie', hatc: '#2a4a6a', hair: '#3a2a1c', beard: 1 },
};
const FACES = {
  calm:  (b) => b ? `<path d="M-19 -4 L-7 -4 M7 -4 L19 -4" stroke="${K}" stroke-width="4" stroke-linecap="round"/>` : `<ellipse cx="-13" cy="-4" rx="4" ry="6"/><ellipse cx="13" cy="-4" rx="4" ry="6"/>`,
  worry: (b) => (b ? `<path d="M-19 -2 L-7 -2 M7 -2 L19 -2" stroke="${K}" stroke-width="4"/>` : `<ellipse cx="-13" cy="-2" rx="4" ry="6"/><ellipse cx="13" cy="-2" rx="4" ry="6"/>`) + `<path d="M-23 -17 L-6 -12 M23 -17 L6 -12" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  shock: () => `<circle cx="-13" cy="-4" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="13" cy="-4" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-13" cy="-4" r="3.5"/><circle cx="13" cy="-4" r="3.5"/>`,
  stern: () => `<rect x="-19" y="-6" width="12" height="5" rx="2"/><rect x="7" y="-6" width="12" height="5" rx="2"/><path d="M-23 -16 L-6 -10 M23 -16 L6 -10" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  sad:   (b) => (b ? `<path d="M-19 -2 L-7 -2 M7 -2 L19 -2" stroke="${K}" stroke-width="4"/>` : `<ellipse cx="-13" cy="-1" rx="4" ry="5"/><ellipse cx="13" cy="-1" rx="4" ry="5"/>`) + `<path d="M-22 -10 L-6 -15 M22 -10 L6 -15" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  happy: () => `<path d="M-19 -2 Q-13 -10 -7 -2 M7 -2 Q13 -10 19 -2" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  sleep: () => `<path d="M-19 -2 Q-13 3 -7 -2 M7 -2 Q13 3 19 -2" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  look:  (b) => b ? FACES.calm(1) : `<ellipse cx="-6" cy="-7" rx="4" ry="6"/><ellipse cx="20" cy="-7" rx="4" ry="6"/>`,
};
const MOUTH = { calm: `<path d="M-8 18 Q0 24 8 18" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`, worry: `<path d="M-8 21 Q0 16 8 21" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  shock: `<ellipse cx="0" cy="20" rx="7" ry="9"/>`, stern: `<path d="M-9 20 L9 20" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`, sad: `<path d="M-9 23 Q0 15 9 23" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  happy: `<path d="M-11 15 Q0 29 11 15 Z" fill="${K}"/>`, sleep: `<path d="M-6 19 L6 19" stroke="${K}" stroke-width="3"/>`, look: `<path d="M-6 18 Q0 22 6 18" stroke="${K}" stroke-width="3.5" fill="none"/>` };

function person(it, t, lt, wind) {
  const R = Object.assign({}, ROLES[it.role || 'sailor'] || ROLES.sailor, it.look || {});
  const s = it.s || 1, seed = it.seed ?? (it.x || 0) * .01;
  let x = it.x || 640, y = it.y || 560;
  if (it.enter) { const d = it.enterDur || 1.2, k = ease(lt / d); x += (it.enter === 'left' ? -1 : 1) * (1 - k) * 700; }
  if (it.dx) x += it.dx * ease(lt / (it.dxDur || 4));
  const walking = it.pose === 'walk' || it.pose === 'run' || (it.enter && lt < (it.enterDur || 1.2));
  const sp = it.pose === 'run' ? 13 : 8;
  const blink = ((t + seed * 7) % 3.4) < .12;
  const face = it.face || 'calm';
  const lean = (it.lean || 0) + wind * 4 * (it.flip ? -1 : 1) * (it.pose === 'sleep' ? 0 : 1) + (it.pose === 'cling' ? Math.sin(t * 3 + seed) * 4 : 0);
  const shiver = it.shiver ? Math.sin(t * 40) * 1.5 : 0;
  const bob = Math.sin((t + seed) * 2.4) * 1.6 + (walking ? -Math.abs(Math.sin(t * sp)) * 5 : 0);
  // limbs
  const P = it.pose || 'idle';
  const sw = Math.sin(t * sp) * 12;
  let legs = '', arms = '', extra = '';
  const L = (d) => `<path d="${d}" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  if (P === 'sit' || P === 'write' || P === 'row') legs = L(`M-14 160 L-10 200 L-30 220 M14 160 L18 200 L0 220`);
  else if (P === 'kneel') legs = L(`M-14 160 L-40 192 L-12 206 M14 160 L28 214`);
  else if (P === 'sleep') legs = '';
  else legs = walking ? L(`M-14 160 L${-16 + sw} 220 M14 160 L${16 - sw} 220`) : L(`M-14 160 L-18 220 M14 160 L18 220`);
  const wv = Math.sin(t * 7 + seed) * 12;
  if (P === 'point') arms = L(`M-28 72 L-46 132 M28 72 L96 ${40 + Math.sin(t * 2) * 3}`);
  else if (P === 'armsup' || P === 'cheer') arms = L(`M-28 72 L${-64 + (P === 'cheer' ? wv : 0)} 14 M28 72 L${64 - (P === 'cheer' ? wv : 0)} 14`);
  else if (P === 'cling') arms = L(`M-28 72 L-34 -40 M28 72 L34 -40`);
  else if (P === 'wave') arms = L(`M-28 72 L-46 132 M28 72 L${70 + wv} 6`);
  else if (P === 'write') arms = L(`M-28 72 L-30 128 M28 72 L${66 + Math.sin(t * 9) * 8} ${126 + Math.cos(t * 13) * 3}`);
  else if (P === 'pray') arms = L(`M-28 72 L-6 112 L0 76 M28 72 L6 112 L0 76`);
  else if (P === 'hold') { arms = L(`M-28 72 L-46 132 M28 72 L70 104`); extra = lantern(70, 104, t, 1); }
  else if (P === 'row') arms = L(`M-28 72 L${40 + Math.sin(t * 3) * 25} 110 M28 72 L${60 + Math.sin(t * 3) * 25} 112`) + `<path d="M${10 + Math.sin(t * 3) * 25} 100 L${140 + Math.sin(t * 3) * 30} 190" stroke="#7a4e2d" stroke-width="8" stroke-linecap="round"/>`;
  else if (P === 'bucket') { const by = Math.sin(t * 3 + seed) * 10; arms = L(`M-28 72 L44 ${116 + by} M28 72 L70 ${110 + by}`); extra = `<g transform="translate(58,${120 + by})"><path d="M-22 -6 L22 -6 L16 34 L-16 34Z" fill="#8a6a44" stroke="${K}" stroke-width="3.5"/><path d="M-22 -6 Q0 -30 22 -6" stroke="${K}" stroke-width="3" fill="none"/><ellipse cx="0" cy="-4" rx="20" ry="5" fill="#7ab8d8"/></g>`; }
  else if (P === 'cover') arms = L(`M-28 72 L-40 0 L-6 -40 M28 72 L40 0 L6 -40`);
  else if (P === 'sleep') arms = '';
  else arms = L(walking ? `M-28 72 L${-44 - sw} 130 M28 72 L${44 + sw} 130` : `M-28 72 L-46 132 M28 72 L46 132`);
  // body
  let body;
  if (R.bear) {
    const b = '#6b4a2e';
    const bh = `<g transform="translate(0,${bob})"><circle cx="-34" cy="-34" r="16" fill="${b}" stroke="${K}" stroke-width="4"/><circle cx="34" cy="-34" r="16" fill="${b}" stroke="${K}" stroke-width="4"/><circle r="46" fill="${b}" stroke="${K}" stroke-width="4.5"/><ellipse cx="0" cy="16" rx="22" ry="17" fill="#c9a77a" stroke="${K}" stroke-width="3"/><ellipse cx="0" cy="8" rx="8" ry="6" fill="${K}"/><g fill="${K}">${(FACES[face] || FACES.calm)(blink && face !== 'shock')}</g></g>`;
    const bl = L(`M-14 160 L-18 220 M14 160 L18 220`).replace(/stroke-width="6"/, 'stroke-width="18"').replace(K, b);
    const ba = (it.pose === 'hold' || it.pose === 'armsup') ? `<path d="M-30 72 L-40 ${it.pose === 'armsup' ? 0 : 40} M30 72 L40 ${it.pose === 'armsup' ? 0 : 40}" stroke="${b}" stroke-width="20" stroke-linecap="round"/>` + (it.pose === 'hold' ? `<rect x="-50" y="${it.pose === 'armsup' ? -40 : 0}" width="100" height="50" fill="#7a5a34" stroke="${K}" stroke-width="4"/><path d="M-30 25 L30 25" stroke="${K}" stroke-width="3"/>` : '') : `<path d="M-30 72 L-46 132 M30 72 L46 132" stroke="${b}" stroke-width="20" stroke-linecap="round"/>`;
    const bb = `<path d="M-36 50 Q-50 120 -38 168 L38 168 Q50 120 36 50 Z" fill="${b}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="0" cy="115" rx="20" ry="34" fill="#c9a77a"/>`;
    const op0 = it.op != null ? it.op : 1, sy0 = (it.flip ? -1 : 1);
    return `<g opacity="${op0}" transform="translate(${x},${y}) rotate(${lean}) scale(${sy0 * s},${s}) translate(0,-220)">${bl}<g transform="translate(0,${bob * .3})">${bb}${ba}</g>${bh}</g>`;
  }
  if (R.diver) body = `<path d="M-32 56 L32 56 L38 165 L-38 165 Z" fill="#1d1d24" stroke="${K}" stroke-width="${SW}"/><rect x="26" y="62" width="24" height="70" rx="10" fill="#e0b021" stroke="${K}" stroke-width="3"/>`;
  else if (R.dress) body = `<path d="M-28 56 L28 56 L58 172 L-58 172 Z" fill="${R.dress}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-18 56 L0 84 L18 56" fill="#f3efe6" stroke="${K}" stroke-width="3"/>` + (R.fur ? `<path d="M-40 54 Q0 40 40 54 L48 106 Q0 122 -48 106 Z" fill="#a08060" stroke="${K}" stroke-width="3"/>` : '') + (R.apron ? `<path d="M-30 110 L30 110 L36 160 L-36 160 Z" fill="#f7f7f2" stroke="${K}" stroke-width="3"/>` : '');
  else {
    const bot = R.long ? 180 : 165;
    body = `<path d="M-30 56 L30 56 L40 ${bot} L-40 ${bot} Z" fill="${R.coat}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
    if (R.stripes) body += [80, 104, 128, 152].map(yy => `<path d="M${-34 - (yy - 56) * .08} ${yy} L${34 + (yy - 56) * .08} ${yy}" stroke="#3b5a8a" stroke-width="7"/>`).join('');
    if (R.long) body += `<path d="M0 60 L0 ${bot}" stroke="${K}" stroke-width="2.5"/>` + [80, 100, 120, 140].map(yy => `<circle cx="7" cy="${yy}" r="3" fill="${R.cuffs || '#c9a54a'}"/>`).join('');
    if (R.scarf) body += `<path d="M-24 58 Q0 74 24 58 L20 66 Q0 82 -20 66 Z" fill="${R.scarf}" stroke="${K}" stroke-width="3"/>`;
    if (R.sash) body += `<path d="M-30 60 L36 150" stroke="${R.sash}" stroke-width="10"/>`;
    if (R.vest) body += `<path d="M-22 60 L22 60 L26 150 L-26 150 Z" fill="${R.vest}" stroke="${K}" stroke-width="3"/>`;
    if (R.lapel) body += `<path d="M-16 57 L0 96 L16 57 Z" fill="#f3efe6" stroke="${K}" stroke-width="2.5"/><path d="M-22 57 L0 110 L-12 57 M22 57 L0 110 L12 57" stroke="${K}" stroke-width="3" fill="none"/>`;
    if (R.zip) body += `<path d="M0 60 L0 165" stroke="${K}" stroke-width="2.5"/><path d="M-30 60 L-18 80 L0 66 L18 80 L30 60" fill="#3a2618" stroke="${K}" stroke-width="3"/><rect x="-26" y="100" width="18" height="14" fill="none" stroke="${K}" stroke-width="2"/>`;
    if (R.tie) body += `<path d="M-5 62 L5 62 L8 104 L0 114 L-8 104 Z" fill="${R.tie}" stroke="${K}" stroke-width="2.5"/>`;
    if (R.bow) body += `<path d="M0 64 L-16 56 L-16 72 Z M0 64 L16 56 L16 72 Z" fill="${R.bow}" stroke="${K}" stroke-width="2"/>`;
    if (R.navy) body += `<path d="M-30 56 L-34 88 L0 104 L34 88 L30 56 Z" fill="#26375c" stroke="${K}" stroke-width="3"/><path d="M-30 64 L-31 84 L0 98 L31 84 L30 64" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M-8 92 L0 112 L8 92" fill="#1a1a1a"/>`;
    if (R.ruff) body += `<ellipse cx="0" cy="54" rx="40" ry="13" fill="#fbf8f0" stroke="${K}" stroke-width="3"/>${[-26, -13, 0, 13, 26].map(a => `<path d="M${a} 44 L${a} 64" stroke="#c8c0b0" stroke-width="2"/>`).join('')}`;
    if (R.collar) body += `<path d="M-34 54 L34 54 L28 80 Q0 90 -28 80 Z" fill="#fbf8f0" stroke="${K}" stroke-width="3"/>`;
    if (R.fur) body += `<path d="M-38 54 Q0 40 38 54 L46 110 Q0 126 -46 110 Z" fill="#a08060" stroke="${K}" stroke-width="3"/>${[-30,-15,0,15,30].map(a=>`<path d="M${a} 108 l4 10" stroke="#6b4a2e" stroke-width="3"/>`).join('')}`;
    if (R.lace) body += `<path d="M-14 58 Q0 90 14 58 L10 96 Q0 104 -10 96 Z" fill="#fbf8f0" stroke="${K}" stroke-width="2.5"/>`;
    if (R.bands) body += `<path d="M-6 58 L-8 82 L0 80 L8 82 L6 58Z" fill="#fff" stroke="${K}" stroke-width="2.5"/>`;
  }
  // head
  let back = '', front = '';
  if (R.wig) back += [[-40, 10], [40, 10], [-42, 36], [42, 36], [-36, -20], [36, -20]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="17" fill="${R.wig}" stroke="${K}" stroke-width="3"/>`).join('');
  if (R.bob) back += `<path d="M-50 -10 Q-56 40 -40 58 Q-20 50 -30 10 L30 10 Q20 50 40 58 Q56 40 50 -10 Q48 -50 0 -50 Q-48 -50 -50 -10Z" fill="${R.hair}" stroke="${K}" stroke-width="3"/>`;
  if (R.hair && !R.cap && (!R.hat || R.hat === 'dixie' || R.hat === 'nurse') && !R.crown && !R.wig) front += `<path d="M-41 -12 Q-38 -48 0 -47 Q38 -48 41 -12 Q22 -30 0 -28 Q-22 -30 -41 -12Z" fill="${R.hair}" stroke="${K}" stroke-width="3"/>`;
  if (R.hair && R.crown) back += `<path d="M-46 -6 Q-50 50 -30 60 L30 60 Q50 50 46 -6 Z" fill="${R.hair}" stroke="${K}" stroke-width="3"/>`;
  if (R.cap === 'knit') front += `<path d="M-42 -14 Q-40 -58 0 -58 Q40 -58 42 -14 Z" fill="${R.capc}" stroke="${K}" stroke-width="3.5"/><rect x="-44" y="-20" width="88" height="12" rx="5" fill="${R.capc}" stroke="${K}" stroke-width="3"/>`;
  if (R.hat === 'tricorn') front += `<path d="M-62 -18 Q0 -36 62 -18 L42 -46 Q0 -74 -42 -46 Z" fill="#1f1f24" stroke="${K}" stroke-width="3.5"/><path d="M-60 -20 Q0 -36 60 -20" stroke="#d9b44a" stroke-width="3" fill="none"/>`;
  if (R.hat === 'fedora') front += `<path d="M-64 -16 Q0 -30 64 -16 Q60 -6 0 -12 Q-60 -6 -64 -16Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-38 -18 L-34 -58 Q0 -70 34 -58 L38 -18 Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-37 -26 L37 -26" stroke="#8a2a2a" stroke-width="7"/>`;
  if (R.hat === 'dixie') front += `<path d="M-40 -30 Q0 -44 40 -30 L44 -44 Q0 -60 -44 -44 Z" fill="#fff" stroke="${K}" stroke-width="3.5"/><path d="M-30 -34 Q-30 -66 0 -66 Q30 -66 30 -34" fill="#fff" stroke="${K}" stroke-width="3.5"/>`;
  if (R.hat === 'garrison') front += `<path d="M-40 -26 L-34 -52 L40 -40 L40 -26 Q0 -34 -40 -26Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/>`;
  if (R.hat === 'cowboy') front += `<path d="M-86 -12 Q-70 -30 -40 -22 L40 -22 Q70 -30 86 -12 Q60 -4 0 -14 Q-60 -4 -86 -12Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-36 -22 L-32 -66 Q-10 -56 0 -70 Q10 -56 32 -66 L36 -22 Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-35 -30 L35 -30" stroke="#1a1a1a" stroke-width="6"/>`;
  if (R.hat === 'fire') front += `<path d="M-70 -6 Q-60 -26 -42 -26 Q-40 -70 0 -72 Q40 -70 42 -26 Q60 -26 74 -2 Q40 -14 0 -16 Q-40 -14 -70 -6Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-12 -70 L12 -70 L10 -36 L-10 -36 Z" fill="#e0b021" stroke="${K}" stroke-width="3"/>`;
  if (R.hat === 'nurse') front += `<path d="M-30 -40 L30 -40 L24 -62 L-24 -62 Z" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M-6 -56 L6 -56 M0 -62 L0 -50" stroke="#b8322a" stroke-width="4"/>`;
  if (R.hat === 'brodie') front += `<path d="M-72 -14 Q0 -2 72 -14 Q60 -24 40 -26 Q30 -66 0 -66 Q-30 -66 -40 -26 Q-60 -24 -72 -14Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/>`;
  if (R.hat === 'slouch') front += `<path d="M-70 -14 Q0 -34 76 -14 Q62 -1 0 -10 Q-58 -2 -70 -14Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-36 -20 L-32 -62 Q-14 -72 0 -62 Q14 -72 32 -62 L36 -20 Q0 -30 -36 -20Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-36 -22 Q0 -32 36 -22 L35 -34 Q0 -43 -35 -34Z" fill="#6b5a3a" stroke="${K}" stroke-width="2.5"/><path d="M-70 -14 Q-78 -44 -60 -62 Q-46 -58 -38 -22Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><circle cx="-58" cy="-38" r="6" fill="#c9a54a" stroke="${K}" stroke-width="2.5"/>`;
  if (R.hat === 'kabalak') front += `<path d="M-47 -12 Q-54 -62 0 -67 Q54 -62 47 -12 Q0 -27 -47 -12Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-46 -28 Q0 -62 44 -40 M46 -28 Q0 -62 -44 -42 M-30 -60 Q0 -46 30 -60" stroke="${K}" stroke-width="2.5" fill="none" opacity=".7"/>`;
  if (R.hat === 'hood') { back += `<circle r="60" fill="${R.hatc}" stroke="${K}" stroke-width="4"/>`; front += `<path d="M-58 -2 Q-56 -60 0 -62 Q56 -60 58 -2 Q46 -40 0 -42 Q-46 -40 -58 -2Z" fill="${R.hatc}" stroke="${K}" stroke-width="3"/>`; }
  if (R.hat === 'brim') front += `<path d="M-74 -14 Q0 -34 74 -14 Q62 -2 0 -10 Q-62 -2 -74 -14Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-34 -20 L-30 -64 Q0 -74 30 -64 L34 -20 Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-33 -28 L33 -28" stroke="#5a4a2a" stroke-width="5"/>` + (R.feather ? `<path d="M24 -30 Q70 -80 40 -96 Q50 -60 18 -36Z" fill="${R.feather}" stroke="${K}" stroke-width="3"/>` : '');
  if (R.hat === 'derby') front += `<path d="M-60 -18 Q0 -32 60 -18 Q56 -6 0 -13 Q-56 -6 -60 -18Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-37 -20 Q-40 -74 0 -75 Q40 -74 37 -20 Q0 -30 -37 -20Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/>`;
  if (R.hat === 'top') front += `<path d="M-60 -16 Q0 -28 60 -16 Q56 -6 0 -12 Q-56 -6 -60 -16Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><rect x="-34" y="-100" width="68" height="86" rx="4" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-33 -28 L33 -28" stroke="#5a4a5a" stroke-width="8"/>`;
  if (R.hat === 'peak') front += `<path d="M-50 -38 Q0 -70 50 -38 L42 -22 L-42 -22Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><rect x="-42" y="-32" width="84" height="12" fill="#151518" stroke="${K}" stroke-width="3"/><path d="M-42 -20 Q-6 -2 40 -16 L42 -20Z" fill="#151518" stroke="${K}" stroke-width="3"/><circle cx="0" cy="-44" r="6" fill="#e2bd4e" stroke="${K}" stroke-width="2"/>`;
  if (R.hat === 'hard') front += `<path d="M-60 -14 L60 -14 L56 -6 L-56 -6Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-42 -14 Q-40 -62 0 -62 Q40 -62 42 -14 Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/>`;
  if (R.hat === 'flight') { back += `<path d="M-44 -6 Q-48 30 -30 40 L-24 4Z M44 -6 Q48 30 30 40 L24 4Z" fill="${R.hatc}" stroke="${K}" stroke-width="3"/>`; front += `<path d="M-45 0 Q-46 -54 0 -56 Q46 -54 45 0 Q40 -22 0 -26 Q-40 -22 -45 0Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-40 -30 Q0 -40 40 -30" stroke="#3a3a3a" stroke-width="7" fill="none"/><circle cx="-14" cy="-34" r="11" fill="#9fd0e8" stroke="${K}" stroke-width="3"/><circle cx="14" cy="-34" r="11" fill="#9fd0e8" stroke="${K}" stroke-width="3"/>`; }
  if (R.phones) front += `<path d="M-44 -4 Q-46 -62 0 -62 Q46 -62 44 -4" stroke="#2a2a2a" stroke-width="6" fill="none"/><rect x="-54" y="-18" width="16" height="30" rx="6" fill="#2a2a2a"/><rect x="38" y="-18" width="16" height="30" rx="6" fill="#2a2a2a"/>`;
  if (R.hat === 'pickel') front += `<path d="M-46 -14 Q-48 -62 0 -64 Q48 -62 46 -14 Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-52 -16 Q0 -24 52 -16 L50 -6 Q0 -12 -50 -6Z" fill="#2a2a2a" stroke="${K}" stroke-width="3"/><path d="M-8 -62 L0 -92 L8 -62Z" fill="${R.hatc}" stroke="${K}" stroke-width="3"/>`;   // 1914 German spiked helmet in a field-grey cloth cover
  if (R.hat === 'feld') front += `<path d="M-46 -20 Q-52 -52 0 -56 Q52 -52 46 -20 Q0 -30 -46 -20Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/><path d="M-45 -20 Q0 -30 45 -20 L44 -32 Q0 -42 -44 -32Z" fill="#b8322a" stroke="${K}" stroke-width="2.5"/><circle cx="0" cy="-44" r="5" fill="#f3efe6" stroke="${K}" stroke-width="2"/>`;   // 1914 German round field cap (Feldmuetze) with red band
  if (R.hat === 'mitre') front += `<path d="M-40 -16 L-26 -104 Q0 -118 26 -104 L40 -16 Q0 -26 -40 -16Z" fill="${R.hatc || '#c9a54a'}" stroke="${K}" stroke-width="3.5"/><path d="M-30 -60 Q0 -74 30 -60" stroke="#8a6a2a" stroke-width="4" fill="none"/><circle cx="0" cy="-84" r="10" fill="#f3efe6" stroke="${K}" stroke-width="2.5"/><path d="M-41 -16 Q0 -28 41 -16 L40 -6 Q0 -16 -40 -6Z" fill="#b8322a" stroke="${K}" stroke-width="2.5"/>`;   // 1776 Hessian grenadier mitre cap (brass front)
  if (R.hat === 'beanie') front += `<path d="M-42 -14 Q-40 -58 0 -58 Q40 -58 42 -14 Z" fill="${R.hatc}" stroke="${K}" stroke-width="3.5"/>`;
  if (R.glasses) front += `<circle cx="-13" cy="-4" r="11" fill="none" stroke="${K}" stroke-width="3"/><circle cx="13" cy="-4" r="11" fill="none" stroke="${K}" stroke-width="3"/><path d="M-2 -4 L2 -4" stroke="${K}" stroke-width="3"/>`;
  if (R.bonnet) front += `<path d="M-48 8 Q-52 -52 0 -54 Q52 -52 48 8 Q40 -30 0 -32 Q-40 -30 -48 8Z" fill="${R.bonnet}" stroke="${K}" stroke-width="3.5"/>`;
  if (R.crown) front += `<path d="M-30 -36 L-30 -64 L-15 -48 L0 -70 L15 -48 L30 -64 L30 -36 Z" fill="#e8c14a" stroke="${K}" stroke-width="3.5"/>`;
  if (R.diver) front += `<rect x="-36" y="-26" width="72" height="34" rx="12" fill="#bfe8ff" fill-opacity=".55" stroke="${K}" stroke-width="4"/><path d="M36 -4 Q60 0 54 40" stroke="${K}" stroke-width="5" fill="none"/>`;
  let beard = R.beard ? `<path d="M-36 4 Q-30 46 0 52 Q30 46 36 4 Q20 24 0 26 Q-20 24 -36 4Z" fill="${R.hair || '#5a4030'}" stroke="${K}" stroke-width="3"/>` : '';
  const eyes = (FACES[face] || FACES.calm)(blink && face !== 'shock');
  const mouth = R.beard && face === 'calm' ? '' : (MOUTH[face] || MOUTH.calm);
  const head = `<g transform="translate(0,${bob})">${back}<circle r="44" fill="#fff" stroke="${K}" stroke-width="4.5"/>${beard}<g fill="${K}">${eyes}</g>${mouth}${front}</g>`;
  const sy = (it.flip ? -1 : 1);
  if (P === 'sleep') {   // lying in bed: only the head on a pillow, body under the blanket (drawn by the bed)
    return `<g transform="translate(${x},${y}) scale(${s})"><g transform="rotate(-80)">${head}</g></g>`;
  }
  const op = it.op != null ? it.op : 1;
  const sling = R.sling ? `<path d="M-26 60 L22 116 L-30 120 Z" fill="#f3efe6" stroke="${K}" stroke-width="3"/>` : '';
  return `<g opacity="${op}" transform="translate(${x + shiver},${y}) rotate(${lean}) scale(${sy * s},${s}) translate(0,-220)">${legs}<g transform="translate(0,${bob * .3})">${body}${arms}${extra}${sling}</g>${head}</g>`;
}

// ---------- props ----------
function lantern(x, y, t, s = 1) {
  const f = .85 + Math.sin(t * 17) * .08 + Math.sin(t * 7) * .07;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle r="${60 * f}" fill="url(#lamp)"/><path d="M0 -24 L0 -14" stroke="${K}" stroke-width="3"/><rect x="-11" y="-14" width="22" height="28" rx="4" fill="#ffe08a" stroke="${K}" stroke-width="3"/><path d="M-13 -14 L13 -14 L8 -20 L-8 -20Z" fill="#333"/></g>`;
}
function candle(x, y, t, s = 1) {
  const f = Math.sin(t * 19) * 2;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-40" r="70" fill="url(#lamp)" opacity=".8"/><rect x="-8" y="-30" width="16" height="40" fill="#f3ecd8" stroke="${K}" stroke-width="3"/><path d="M0 -32 Q${-7 + f} -46 0 ${-58 + f} Q${7 + f} -46 0 -32Z" fill="#ffb02e" stroke="#e07a10" stroke-width="2"/><rect x="-18" y="8" width="36" height="8" rx="3" fill="#b08a4a" stroke="${K}" stroke-width="3"/></g>`;
}
function ship(it, t, lt, storm) {
  const s = it.s || 1, roll = storm * 2.2 * Math.sin(t * 1.3 + (it.x || 0)) + (it.tilt || 0) * ease(clamp((lt - (it.tiltAt || 0)) / (it.tiltDur || .01))) + (it.heel || 0) * Math.sin(Math.PI * clamp((lt - (it.heelAt || 0)) / (it.heelDur || 3))), heave = storm * 6 * Math.sin(t * 1.7 + (it.x || 0) * .1);
  const sink = (it.sink || 0) * ease((lt - (it.sinkAt || 0)) / (it.sinkDur || 3));
  const x = (it.x || 640) + (it.dx || 0) * ease(lt / (it.dxDur || 6)), y = (it.y || 470) + heave + sink * 200;
  const flip = it.flip ? -1 : 1, broken = it.broken || 0, sails = it.sails || 'furled', lights = it.lights;
  const hull = `<path d="M-210 -10 L-190 60 Q0 90 190 60 L230 -30 L170 -24 L170 -60 L240 -66 L236 -30 Z" fill="#6b3f22" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
   <path d="M-206 6 Q0 30 214 -2" stroke="#d9b44a" stroke-width="6" fill="none"/><path d="M-200 30 Q0 58 206 24" stroke="#2b1a10" stroke-width="12" fill="none"/>
   ${[-150, -100, -50, 0, 50, 100, 150].map(gx => `<rect x="${gx - 9}" y="${34 + Math.abs(gx) * .02}" width="18" height="14" fill="${lights ? '#ffd27a' : '#1a1a1a'}" stroke="${K}" stroke-width="2"/>`).join('')}
   <path d="M-210 -10 L-260 -40" stroke="${K}" stroke-width="7"/>`;
  const mast = (mx, h, i) => {
    if (i < broken) return `<path d="M${mx} -10 L${mx + 6} ${-h * .35} L${mx - 8} ${-h * .3}" stroke="#4a3020" stroke-width="10" fill="none" stroke-linejoin="bevel"/>`;
    const sw = Math.sin(t * 2 + i) * storm;
    let sl = '';
    if (sails === 'set') sl = [0.3, 0.6].map(f => `<path d="M${mx - 52} ${-h * f - 40} L${mx + 52} ${-h * f - 40} Q${mx + 62 + sw * 3} ${-h * f} ${mx + 52} ${-h * f + 20} L${mx - 52} ${-h * f + 20} Q${mx - 42 + sw * 3} ${-h * f} ${mx - 52} ${-h * f - 40}Z" fill="#f1e6cf" stroke="${K}" stroke-width="3"/>`).join('');
    else sl = [0.35, 0.65, 0.9].map(f => `<path d="M${mx - 48 + f * 10} ${-h * f} L${mx + 48 - f * 10} ${-h * f}" stroke="#4a3020" stroke-width="6"/><path d="M${mx - 40 + f * 10} ${-h * f + 4} Q${mx} ${-h * f + 14} ${mx + 40 - f * 10} ${-h * f + 4}" stroke="#e6dcc4" stroke-width="7" fill="none"/>`).join('');
    return `<path d="M${mx} -10 L${mx} ${-h}" stroke="#4a3020" stroke-width="9"/>${sl}<path d="M${mx} ${-h} L${mx + 26 + sw * 4} ${-h - 6} L${mx} ${-h - 12}" fill="#b8322a" stroke="${K}" stroke-width="2"/>
      <path d="M${mx} ${-h} L-205 -14 M${mx} ${-h} L200 -40" stroke="#3a2a1a" stroke-width="1.6" opacity=".6"/>`;
  };
  let masts = mast(-110, 230, 0) + mast(10, 280, 1) + mast(120, 220, 2);
  const lamp = lights ? lantern(200, -80, t, .9) : '';
  let H = hull;
  if (it.vasa) {   // 1628 Vasa: tall gilded stern castle, two gun decks with red lids, lion figurehead
    const open = it.ports !== false, flood = it.flood ? clamp((lt - (it.floodAt || 0)) / 1.2) : 0;
    const row = (yy, xs) => xs.map(gx => `<rect x="${gx - 10}" y="${yy}" width="20" height="16" fill="${open ? '#1a1a1a' : '#b8322a'}" stroke="${K}" stroke-width="2"/>` + (open ? `<rect x="${gx - 10}" y="${yy - 18}" width="20" height="16" fill="#c8302a" stroke="${K}" stroke-width="2" transform="rotate(-20 ${gx - 10} ${yy})"/>` : '') + (flood > 0 && yy > 20 ? `<path d="M${gx - 8} ${yy + 8} q8 ${10 + Math.sin(t * 20 + gx) * 3} 4 ${20 * flood}" stroke="#bfe3f2" stroke-width="5" fill="none"/>` : '')).join('');
    H = `<path d="M-230 -20 L-205 60 Q0 96 190 62 L250 -40 L250 -120 L196 -126 L190 -40 Z" fill="#5a3418" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
     <path d="M196 -126 L262 -132 L268 -40 L250 -40 L250 -120 Z" fill="#7a4a24" stroke="${K}" stroke-width="4"/>
     ${[-110, -90, -70].map(yy => `<path d="M198 ${yy} L262 ${yy - 3}" stroke="#d9b44a" stroke-width="5"/>`).join('')}
     <circle cx="230" cy="-108" r="9" fill="#d9b44a" stroke="${K}" stroke-width="2"/>
     <path d="M-222 -6 Q0 20 230 -18" stroke="#d9b44a" stroke-width="6" fill="none"/><path d="M-214 40 Q0 70 206 34" stroke="#2b1a10" stroke-width="10" fill="none"/>
     ${row(-4, [-170, -125, -80, -35, 10, 55, 100, 145])}${row(30, [-160, -115, -70, -25, 20, 65, 110, 150])}
     <path d="M-230 -20 L-282 -54" stroke="${K}" stroke-width="7"/>
     <g transform="translate(-246,-36)"><ellipse rx="22" ry="14" fill="#e0b021" stroke="${K}" stroke-width="3"/><circle cx="-16" cy="-8" r="11" fill="#e0b021" stroke="${K}" stroke-width="3"/><path d="M-22 -16 q-6 -8 2 -10 M-12 -18 q0 -9 7 -6" stroke="${K}" stroke-width="2.5" fill="none"/></g>
     ${it.flags !== false ? `<path d="M262 -132 L262 -200" stroke="${K}" stroke-width="4"/><path d="M262 -200 L${320 + Math.sin(t * 5) * 6} -190 L262 -176 Z" fill="#2f5d9c" stroke="${K}" stroke-width="2"/><path d="M262 -188 L${312 + Math.sin(t * 5) * 6} -188" stroke="#e0b021" stroke-width="5"/>` : ''}`;
    if (it.nsails != null) masts = mast(-110, 250, 0) + mast(10, 300, 1) + mast(120, 230, 2);
  }
  if (it.masts === 2) masts = mast(-90, 250, 0) + mast(70, 270, 1);
  if (it.steamer) {   // 1850s side-wheel steamer: black hull, white deckhouse, paddle box, funnel with smoke
    const ang = it.stopped ? 0 : t * 120, win = lights ? '#ffd27a' : '#2b3040';
    const smoke = it.smoke === false ? '' : Array.from({ length: 7 }, (_, i) => { const k = (t * .35 + i / 7) % 1; return `<circle cx="${30 + 120 * k}" cy="${-190 - k * 110}" r="${14 + k * 34}" fill="#4a4a50" opacity="${.65 * (1 - k)}"/>`; }).join('');
    const fd = it.flagDown ? `<path d="M262 -30 L262 -150" stroke="${K}" stroke-width="4"/><g transform="translate(262,-150)">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="0" y="${i * 8}" width="${74 + Math.sin(t * 6 + i) * 3}" height="8" fill="${i % 2 ? '#f3efe6' : '#b8322a'}"/>`).join('')}<rect x="0" y="24" width="30" height="24" fill="#2f4a8c"/><rect x="0" y="0" width="76" height="48" fill="none" stroke="${K}" stroke-width="2.5"/></g>` : '';
    H = `${smoke}<rect x="8" y="-200" width="40" height="150" fill="#1e1e22" stroke="${K}" stroke-width="${SW}"/><rect x="8" y="-196" width="40" height="16" fill="#b8322a" stroke="${K}" stroke-width="3"/>
     <path d="M-262 -26 L-236 52 Q0 84 236 52 L272 -34 Z" fill="#1e1e22" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
     <path d="M-256 -10 Q0 12 264 -20" stroke="#b8322a" stroke-width="6" fill="none"/>
     <rect x="-210" y="-66" width="400" height="42" fill="#ece5d4" stroke="${K}" stroke-width="4"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-196 + i * 32}" y="-56" width="16" height="18" rx="3" fill="${win}" stroke="${K}" stroke-width="2"/>`).join('')}
     <path d="M-262 -26 L-300 -60" stroke="${K}" stroke-width="7"/>
     <g transform="translate(-30,-24)"><path d="M-84 0 A84 84 0 0 1 84 0 Z" fill="#ece5d4" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 6 }, (_, i) => { const a = (ang + i * 30) * Math.PI / 180; return `<path d="M0 0 L${Math.cos(a) * 70} ${-Math.abs(Math.sin(a)) * 70}" stroke="#8a6a44" stroke-width="5"/>`; }).join('')}<path d="M-84 0 A84 84 0 0 1 84 0" fill="none" stroke="${K}" stroke-width="${SW}"/></g>${fd}`;
    masts = mast(-170, 230, 0) + mast(150, 210, broken > 1 ? 1 : 3);
  }
  if (it.cargo) {   // 1917 tramp steamer: dark hull, white bridge, one funnel, two pole masts with derricks; fire on the fore deck
    const hc = it.hullc || '#2a2c30', fc = it.funnelc || '#1e1e22', band = it.band || '#b8322a';
    const f = (it.fire || 0) * clamp((lt - (it.fireAt || 0)) / 2.5);
    const smoke = it.smoke === false || f > .3 ? '' : Array.from({ length: 6 }, (_, i) => { const k = (t * .3 + i / 6) % 1; return `<circle cx="${95 + 110 * k}" cy="${-200 - k * 90}" r="${12 + k * 28}" fill="#5a5a60" opacity="${.55 * (1 - k)}"/>`; }).join('');
    const pole = (mx, h) => `<path d="M${mx} -30 L${mx} ${-h}" stroke="#3a3530" stroke-width="9"/><path d="M${mx - 34} ${-h * .62} L${mx + 34} ${-h * .62}" stroke="#3a3530" stroke-width="6"/><path d="M${mx} ${-h * .45} L${mx + (mx < 0 ? 90 : -90)} -40" stroke="#3a3530" stroke-width="5"/><path d="M${mx} ${-h} L-262 -36 M${mx} ${-h} L262 -46" stroke="#3a2a1a" stroke-width="1.6" opacity=".55"/>`;
    masts = pole(-150, 230) + pole(185, 215);
    let fireSvg = '';
    if (f > 0) {
      fireSvg = Array.from({ length: 9 }, (_, i) => { const k = (t * .22 + i / 9) % 1; return `<circle cx="${150 - 60 * k + Math.sin(t + i) * 10}" cy="${-90 - k * 520 * (.5 + f)}" r="${(30 + k * 120) * (.4 + f * .8)}" fill="${i % 3 ? '#2a2a2e' : '#4a4448'}" opacity="${.85 * (1 - k * .8)}"/>`; }).join('')
        + `<circle cx="150" cy="-60" r="${120 + 60 * f}" fill="url(#glow)" opacity="${.9 * f}"/>`
        + Array.from({ length: 7 }, (_, i) => { const k = (t * 1.7 + i / 7) % 1, xx = 70 + i * 26; return `<g transform="translate(${xx},${-40 - k * 90 * f}) scale(${.7 + f})"><path d="M0 0 q18 -40 0 -80 q-18 38 0 80" fill="${i % 2 ? '#ff8a2a' : '#ffd24a'}" opacity="${f * (1 - k)}"/></g>`; }).join('')
        + Array.from({ length: 10 }, (_, i) => { const k = (t * (1.1 + rnd(i) * .8) + rnd(i + 3)) % 1; return `<circle cx="${100 + rnd(i) * 120 + Math.sin(t * 4 + i) * 20}" cy="${-60 - k * 260}" r="${3 + rnd(i + 9) * 4}" fill="${i % 2 ? '#ffd24a' : '#fff4c4'}" opacity="${f * (1 - k)}"/>`; }).join('');
    }
    const drums = it.barrels ? [60, 92, 124, 156, 188].map((dx, i) => `<rect x="${dx - 12}" y="${-62 - (i % 2) * 4}" width="24" height="30" rx="4" fill="#8a6a3a" stroke="${K}" stroke-width="3"/>`).join('') : '';
    H = `${smoke}<path d="M-272 -44 L-246 48 Q0 72 238 48 L262 -52 L190 -40 L-200 -36 Z" fill="${hc}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
     <path d="M-262 -16 Q0 2 252 -22" stroke="${band}" stroke-width="7" fill="none"/>
     <rect x="-266" y="-70" width="80" height="30" fill="${hc}" stroke="${K}" stroke-width="4"/><rect x="190" y="-76" width="70" height="30" fill="${hc}" stroke="${K}" stroke-width="4"/>
     <rect x="-40" y="-112" width="120" height="76" fill="#ece5d4" stroke="${K}" stroke-width="4"/><rect x="-52" y="-124" width="144" height="16" fill="#ece5d4" stroke="${K}" stroke-width="4"/>
     ${[-28, 0, 28, 56].map(wx => `<rect x="${wx - 8}" y="-100" width="18" height="16" rx="2" fill="${lights ? '#ffd27a' : '#2b3040'}" stroke="${K}" stroke-width="2"/>`).join('')}
     <rect x="88" y="-196" width="38" height="90" fill="${fc}" stroke="${K}" stroke-width="${SW}"/><rect x="88" y="-178" width="38" height="14" fill="${band}" stroke="${K}" stroke-width="3"/>
     <rect x="-170" y="-48" width="70" height="12" fill="#1a1a1a"/><rect x="120" y="-50" width="60" height="12" fill="#1a1a1a"/>${drums}${fireSvg}`;
  }
  if (it.funnel) H = `<rect x="58" y="-130" width="34" height="110" fill="#d8c8a0" stroke="${K}" stroke-width="${SW}"/><rect x="58" y="-130" width="34" height="16" fill="#1e1e22" stroke="${K}" stroke-width="3"/>` + H;
  if (it.name) H += `<text x="0" y="26" text-anchor="middle" font-size="26" font-weight="bold" fill="#f3efe6" transform="scale(${flip},1)">${it.name}</text>`;
  let g = `<g transform="translate(${x},${y}) rotate(${roll * flip}) scale(${flip * s},${s})">${masts}${H}${lamp}</g>`;
  if (it.waterY != null) {   // clip below the waterline and draw a foam line
    const id = `wc${Math.round(it.x || 640)}_${Math.round(it.waterY)}`;
    g = `<clipPath id="${id}"><rect x="-500" y="-1000" width="2300" height="${it.waterY + 1000}"/></clipPath><g clip-path="url(#${id})">${g}</g>` +
      `<path d="M${x - 260 * s} ${it.waterY} Q${x} ${it.waterY + 6 + Math.sin(t * 3) * 3} ${x + 260 * s} ${it.waterY}" stroke="#e8f4f8" stroke-width="6" fill="none" opacity=".8"/>`;
  }
  return g;
}
function boat(it, t, lt, storm) {
  const s = it.s || 1, x = (it.x || 640) + (it.dx || 0) * ease(lt / (it.dxDur || 6)), y = (it.y || 560) + Math.sin(t * 2 + (it.x || 0)) * (4 + storm * 4);
  const r = Math.sin(t * 1.6 + (it.x || 0)) * (3 + storm * 3);
  return `<g transform="translate(${x},${y}) rotate(${r}) scale(${(it.flip ? -1 : 1) * s},${s})"><path d="M-110 -10 Q0 40 110 -10 L96 22 Q0 62 -96 22Z" fill="#7a4e2d" stroke="${K}" stroke-width="${SW}"/><path d="M-100 -4 Q0 40 100 -4" stroke="#c9a06a" stroke-width="4" fill="none"/></g>`;
}
function chimneyRow(it, t, lt, storm) {   // rooftops with chimneys; some fall at given scene times
  const y = it.y || 420, n = it.n || 5, w = 1400 / n;
  let out = '';
  for (let i = 0; i < n; i++) {
    const x0 = -60 + i * w, h = 140 + (i % 3) * 40, c = ['#9a5a3e', '#8a4e36', '#a56446'][i % 3];
    out += `<path d="M${x0} ${y + 300} L${x0} ${y - h + 60} L${x0 + w / 2} ${y - h} L${x0 + w} ${y - h + 60} L${x0 + w} ${y + 300}Z" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
    out += `<path d="M${x0} ${y - h + 60} L${x0 + w / 2} ${y - h} L${x0 + w} ${y - h + 60}" stroke="#3b3b45" stroke-width="16" fill="none"/>`;
    for (let k = 0; k < 2; k++) out += `<rect x="${x0 + 30 + k * (w / 2)}" y="${y - h + 110}" width="40" height="50" fill="${it.lit ? '#ffd27a' : '#2b3040'}" stroke="${K}" stroke-width="3"/>`;
    const fallAt = (it.fall || [])[i];
    const cx = x0 + w * .7, cy = y - h + 30;
    let ang = Math.sin(t * 6 + i) * storm * .8, dy = 0;
    if (fallAt != null && lt > fallAt) { const k = clamp((lt - fallAt) / .8); ang = 70 * k * k; dy = 260 * k * k; }
    out += `<g transform="translate(${cx},${cy + dy}) rotate(${ang})"><rect x="-22" y="-80" width="44" height="80" fill="#7a3a2a" stroke="${K}" stroke-width="3.5"/><rect x="-28" y="-92" width="56" height="14" fill="#5a2a1e" stroke="${K}" stroke-width="3"/>
      ${[-60, -40, -20].map(yy => `<path d="M-22 ${yy} L22 ${yy}" stroke="#5a2a1e" stroke-width="2"/>`).join('')}</g>`;
    if (fallAt != null && lt > fallAt) for (let b = 0; b < 8; b++) { const k = clamp((lt - fallAt - .1) / 1.2); out += `<rect x="${cx + (rnd(b + i * 9) - .5) * 160 * k}" y="${cy + 40 + 300 * k * k - rnd(b) * 40}" width="16" height="9" fill="#8a4436" stroke="${K}" stroke-width="2" transform="rotate(${rnd(b) * 360 * k} ${cx} ${cy})"/>`; }
  }
  return out;
}
function tree(it, t, lt, storm) {
  const x = it.x || 640, y = it.y || 560, s = it.s || 1;
  let ang = (storm * 6 + Math.sin(t * 3 + x) * storm * 4) * (it.flip ? -1 : 1);
  if (it.fallAt != null && lt > it.fallAt) ang = Math.max(ang, 88 * ease((lt - it.fallAt) / 1.3));
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(${ang})"><path d="M-12 0 L-8 -150 L8 -150 L12 0Z" fill="#6b4226" stroke="${K}" stroke-width="${SW}"/>
   <circle cy="-200" r="72" fill="#4f7a3a" stroke="${K}" stroke-width="${SW}"/><circle cx="-50" cy="-160" r="44" fill="#5a8a42" stroke="${K}" stroke-width="${SW}"/><circle cx="52" cy="-164" r="46" fill="#5a8a42" stroke="${K}" stroke-width="${SW}"/></g>`;
}
function windmill(it, t, lt, storm) {
  const x = it.x || 640, y = it.y || 560, s = it.s || 1, sp = it.speed || (1 + storm * 3), a = (t * sp * 60) % 360;
  const fire = it.fireAt != null && lt > it.fireAt ? clamp((lt - it.fireAt) / 1.5) : 0;
  const flames = fire ? [0, 1, 2, 3, 4].map(i => { const k = (t * 1.4 + i / 5) % 1; return `<path d="M${-30 + i * 15} ${-150 - k * 90} q12 -26 0 -50 q-12 24 0 50" fill="${i % 2 ? '#ff8a2a' : '#ffd24a'}" opacity="${fire * (1 - k)}"/>`; }).join('') : '';
  return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-170" r="${130 * fire}" fill="url(#glow)" opacity="${fire}"/><path d="M-50 0 L-34 -170 L34 -170 L50 0Z" fill="#e3d2ad" stroke="${K}" stroke-width="${SW}"/><path d="M-40 -170 L0 -214 L40 -170Z" fill="#7a4a2a" stroke="${K}" stroke-width="${SW}"/>
   <rect x="-12" y="-50" width="24" height="50" fill="#5a4030" stroke="${K}" stroke-width="3"/>
   <g transform="translate(0,-170) rotate(${a})">${[0, 90, 180, 270].map(r => `<g transform="rotate(${r})"><rect x="-8" y="-150" width="16" height="150" fill="#6b4226" stroke="${K}" stroke-width="3"/><rect x="8" y="-146" width="34" height="110" fill="#f1e6cf" stroke="${K}" stroke-width="3"/></g>`).join('')}<circle r="10" fill="#333"/></g>${flames}</g>`;
}
function lighthouse(it, t, lt, storm) {
  const x = it.x || 640, y = it.y || 520, s = it.s || 1;
  const gone = it.goneAt != null && lt > it.goneAt ? clamp((lt - it.goneAt) / 1.2) : 0;
  const beam = (Math.sin(t * 1.2) + 1) / 2;
  const tower = `<g opacity="${1 - gone}" transform="translate(0,${gone * 40}) rotate(${gone * 8})">
    <path d="M-46 0 L-36 -220 L36 -220 L46 0Z" fill="#e9e1cf" stroke="${K}" stroke-width="${SW}"/>
    ${[-60, -120, -180].map(yy => `<path d="M-44 ${yy} L44 ${yy}" stroke="#8a7a62" stroke-width="3"/>`).join('')}
    <rect x="-56" y="-236" width="112" height="16" fill="#6b4226" stroke="${K}" stroke-width="3"/>
    <rect x="-30" y="-300" width="60" height="64" fill="#fff1b0" stroke="${K}" stroke-width="${SW}"/>
    <path d="M-40 -300 L0 -350 L40 -300Z" fill="#5a3a2a" stroke="${K}" stroke-width="${SW}"/>
    <path d="M-60 -236 Q-90 -260 -70 -290 M60 -236 Q90 -260 70 -290" stroke="${K}" stroke-width="4" fill="none"/>
    <circle cy="-268" r="${90 + beam * 30}" fill="url(#lamp)"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${tower}<path d="M-150 30 Q-100 -20 -40 -4 Q20 -20 90 -6 Q140 0 170 34Z" fill="#4a4a50" stroke="${K}" stroke-width="${SW}"/></g>`;
}
function bed(it, t, lt) {
  const x = it.x || 640, y = it.y || 560, s = it.s || 1, w = it.w || 1;
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="${-200 * w}" y="-150" width="22" height="150" fill="#6b4226" stroke="${K}" stroke-width="${SW}"/><rect x="${178 * w}" y="-90" width="22" height="90" fill="#6b4226" stroke="${K}" stroke-width="${SW}"/>
   <rect x="${-190 * w}" y="-70" width="${380 * w}" height="34" fill="#8a5a34" stroke="${K}" stroke-width="${SW}"/>
   <rect x="${-176 * w}" y="-112" width="80" height="40" rx="14" fill="#fff" stroke="${K}" stroke-width="3"/>
   <path d="M${-110 * w} -100 Q0 ${-126 + Math.sin(t * 1.5) * 3} ${180 * w} -96 L${180 * w} -66 L${-110 * w} -66Z" fill="${it.blanket || '#7d8fb8'}" stroke="${K}" stroke-width="${SW}"/></g>`;
}
function paper(it, t, lt) {   // newspaper / book page with a headline
  const x = it.x || 640, y = it.y || 360, s = (it.s || 1) * back((lt - (it.at || 0)) / .5), r = it.rot || -3;
  if (s <= 0) return '';
  const lines = Array.from({ length: 9 }, (_, i) => `<rect x="-150" y="${-40 + i * 22}" width="${240 + rnd(i) * 60}" height="8" fill="#9a907c"/>`).join('');
  return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-180" y="-150" width="360" height="330" fill="#f3ead2" stroke="${K}" stroke-width="${SW}"/>
   <text y="-100" text-anchor="middle" font-size="${it.fs || 34}" font-weight="bold" fill="#2a2018">${esc(it.title || '')}</text>
   <text y="-66" text-anchor="middle" font-size="18" fill="#2a2018">${esc(it.sub || '')}</text>${lines}</g>`;
}
function bigText(it, t, lt) {
  let sc = back((lt - (it.at || 0)) / .45);
  if (sc <= 0) return '';
  let x = it.x || 640;
  if (SHORT) { x = SHORT.x0 + 202; sc *= Math.min(1, 380 / (String(it.text).length * (it.fs || 96) * .72)); }
  return `<g transform="translate(${x},${it.y || 330}) scale(${sc})"><text text-anchor="middle" font-size="${it.fs || 96}" font-weight="bold" fill="${it.c || '#ffd21f'}" stroke="${K}" stroke-width="9" paint-order="stroke" stroke-linejoin="round" letter-spacing="3">${esc(it.text)}</text>
   ${it.sub ? `<text y="${(it.fs || 96) * .62}" text-anchor="middle" font-size="${(it.fs || 96) * .34}" font-weight="bold" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke">${esc(it.sub)}</text>` : ''}</g>`;
}
function counter(it, t, lt) {   // animated number
  const k = ease((lt - (it.at || 0)) / (it.dur || 2));
  if (lt < (it.at || 0)) return '';
  const v = Math.round((it.from || 0) + ((it.to || 0) - (it.from || 0)) * k).toLocaleString('en-US');
  return bigText({ ...it, text: (it.pre || '') + v + (it.post || ''), at: it.at || 0 }, t, lt);
}
function gauge(it, t, lt) {    // barometer with a falling needle
  const x = it.x || 640, y = it.y || 330, s = it.s || 1, k = ease((lt - (it.at || 0)) / (it.dur || 4));
  const a = -60 + 120 * (it.from ?? .8) + 120 * ((it.to ?? .1) - (it.from ?? .8)) * k - 60;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="#c9a86a" stroke="${K}" stroke-width="${SW}"/><circle r="100" fill="#f3ead2" stroke="${K}" stroke-width="3"/>
   ${Array.from({ length: 13 }, (_, i) => { const r = (-150 + i * 10) * Math.PI / 180 * 1.0; return ''; }).join('')}
   <text x="-62" y="44" font-size="18" font-weight="bold" fill="#8a2a1a">STORMY</text><text x="22" y="44" font-size="18" font-weight="bold" fill="#2a5a2a">FAIR</text>
   <g transform="rotate(${a})"><path d="M0 0 L0 -82" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M-8 -70 L0 -90 L8 -70Z" fill="${K}"/></g><circle r="10" fill="${K}"/></g>`;
}
function rope(it, t, lt) {   // anchor cable that snaps at a given time
  const x1 = it.x1, y1 = it.y1, x2 = it.x2, y2 = it.y2, snap = it.snapAt;
  if (snap == null || lt < snap) { const tw = Math.sin(t * 20) * (lt > snap - 1.5 ? 3 : .5); return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + tw} ${(y1 + y2) / 2 + 10} ${x2} ${y2}" stroke="#7a5a3a" stroke-width="8" fill="none"/>`; }
  const k = ease((lt - snap) / .6);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return `<path d="M${x1} ${y1} Q${x1 + (mx - x1) * .5} ${y1 + 60 * k} ${mx - 20} ${my + 120 * k}" stroke="#7a5a3a" stroke-width="8" fill="none"/>
    <path d="M${x2} ${y2} Q${x2 - (x2 - mx) * .5} ${y2 + 40 * k} ${mx + 20} ${my + 140 * k}" stroke="#7a5a3a" stroke-width="8" fill="none"/>
    ${k < 1 ? `<g transform="translate(${mx},${my}) scale(${1 + k})" opacity="${1 - k}"><path d="M-30 0 L-10 -8 L-24 -30 L0 -12 L10 -36 L14 -10 L36 -20 L18 2 L34 22 L8 10 Z" fill="#ffd21f" stroke="${K}" stroke-width="3"/></g>` : ''}`;
}
function cannon(it) { const x = it.x || 640, y = it.y || 600, s = it.s || 1, r = it.rot || 0; return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-90" y="-22" width="180" height="40" rx="18" fill="#3a3f3a" stroke="${K}" stroke-width="${SW}"/><circle cx="-90" cy="-2" r="16" fill="#3a3f3a" stroke="${K}" stroke-width="${SW}"/><path d="M90 -22 L100 -26 L100 22 L90 18" fill="#2a2f2a" stroke="${K}" stroke-width="3"/></g>`; }
function bubbleSvg(x, y, text, sc, tail) {
  if (sc <= 0) return '';
  const w = Math.max(text.length * 20 + 48, 110);
  if (SHORT) { x = Math.max(SHORT.x0 + 8 + w * .5 * Math.min(1, 385 / w), Math.min(SHORT.x0 + 397 - w * .5 * Math.min(1, 385 / w), x)); sc *= Math.min(1, 385 / w); }
  const tx = tail === 'right' ? w / 2 - 54 : tail === 'center' ? -14 : -w / 2 + 30;
  return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w / 2}" y="-30" width="${w}" height="60" rx="18" fill="#fff" stroke="${K}" stroke-width="4"/>
   <path d="M${tx} 28 l12 24 l16 -24" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="${tx - 2}" y="22" width="34" height="8" fill="#fff"/>
   <text x="0" y="11" text-anchor="middle" font-weight="bold" font-size="30" fill="${K}">${esc(text)}</text></g>`;
}


function palm(it, t, lt) {   // artificial palm; fireAt: fronds catch fire
  const x = it.x || 640, y = it.y || 560, s = it.s || 1;
  const f = it.fireAt != null && lt > it.fireAt ? clamp((lt - it.fireAt) / (it.fireDur || 2)) : (it.burning ? 1 : 0);
  const smk = it.smokeAt != null && lt > it.smokeAt ? clamp((lt - it.smokeAt) / 2) : 0;
  let o = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14 0 L-10 -260 L10 -260 L14 0Z" fill="#8a6a3a" stroke="${K}" stroke-width="${SW}"/>${[-200, -140, -80].map(yy => `<path d="M-12 ${yy} L12 ${yy + 10}" stroke="${K}" stroke-width="3"/>`).join('')}`;
  o += [-2, -1, 0, 1, 2].map(k => `<path d="M0 -262 q${k * 50} -40 ${k * 100} ${10 + Math.abs(k) * 30}" stroke="${f > .5 ? '#5a4a2a' : '#3f8a4a'}" stroke-width="20" fill="none" stroke-linecap="round"/>`).join('');
  if (smk) o += [0, 1, 2].map(i => { const k = (t * .5 + i / 3) % 1; return `<circle cx="${Math.sin(t + i) * 20}" cy="${-280 - k * 120}" r="${20 + k * 40}" fill="#5a5a60" opacity="${smk * .5 * (1 - k)}"/>`; }).join('');
  if (f) { o += `<circle cy="-270" r="${110 + 50 * f}" fill="url(#glow)" opacity="${f}"/>` + Array.from({ length: 9 }, (_, i) => { const k = (t * 1.6 + i / 9) % 1, xx = (i - 4) * 26 * (.4 + f); return `<g transform="translate(${xx},${-250 - k * 70 * f}) scale(${.6 + f})"><path d="M0 0 q16 -34 0 -68 q-16 32 0 68" fill="${i % 2 ? '#ff8a2a' : '#ffd24a'}" opacity="${f * (1 - k)}"/></g>`; }).join(''); }
  return o + `</g>`;
}
function flames(it, t, lt) { // a line of flames racing along (ceiling fire), from x0 to x1 starting at "at"
  const k = clamp((lt - (it.at || 0)) / (it.dur || 2)); if (k <= 0) return '';
  const x0 = it.x0 ?? 0, x1 = it.x1 ?? 1280, y = it.y ?? 100, xe = x0 + (x1 - x0) * k, n = Math.ceil(Math.abs(xe - x0) / 40);
  let o = `<rect x="${Math.min(x0, xe)}" y="${y - 70}" width="${Math.abs(xe - x0)}" height="120" fill="url(#glow)" opacity=".7"/>`;
  for (let i = 0; i < n; i++) { const xx = x0 + (xe - x0) * i / Math.max(n, 1), q = (t * 2.2 + rnd(i)) % 1, h = 70 + rnd(i + 3) * 60 + 20 * Math.sin(t * 9 + i); o += `<path d="M${xx - 26} ${y - 20} Q${xx - 20} ${y + h * .7} ${xx + 4 * Math.sin(t * 7 + i)} ${y + h} Q${xx + 22} ${y + h * .6} ${xx + 26} ${y - 20}Z" fill="${i % 2 ? '#ff8a2a' : '#ffc23a'}" stroke="#d0601a" stroke-width="2" opacity="${.95 - q * .3}"/>`; }
  return o;
}
function revdoor(it, t, lt) { // revolving door seen from inside; spins, then jams at jamAt
  const x = it.x || 640, y = it.y || 560, s = it.s || 1;
  const jam = it.jamAt != null && lt > it.jamAt;
  const sp = it.spin ?? 1.2, a = jam ? sp * it.jamAt + Math.sin(t * 30) * .02 : sp * lt;
  let o = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-330" width="300" height="330" fill="#1c2a44" stroke="${K}" stroke-width="${SW}"/>`;
  const wings = [0, 1, 2, 3].map(i => { const ang = a + i * Math.PI / 2, c = Math.cos(ang), sn = Math.sin(ang); return { c, sn }; }).sort((p, q) => p.sn - q.sn);
  o += wings.map(({ c, sn }) => `<path d="M0 -320 L${c * 140} ${-320 + sn * 8} L${c * 140} ${-6 + sn * 8} L0 -6Z" fill="#9fc3e0" fill-opacity="${.35 + .3 * (sn + 1) / 2}" stroke="${K}" stroke-width="4"/>`).join('');
  o += `<rect x="-8" y="-330" width="16" height="330" fill="#c9a050" stroke="${K}" stroke-width="3"/><path d="M-170 -350 L170 -350 L170 -330 L-170 -330Z" fill="#c9a050" stroke="${K}" stroke-width="3"/>`;
  if (jam && it.jamMark !== false) o += `<g transform="translate(0,-380)"><path d="M-30 0 L-10 -8 L-24 -30 L0 -12 L10 -36 L14 -10 L36 -20 L18 2 L34 22 L8 10 Z" fill="#ffd21f" stroke="${K}" stroke-width="3" transform="scale(${1 + .3 * Math.sin(t * 8)})"/></g>`;
  return o + `</g>`;
}
function door(it, t, lt) {   // plain door; locked shows a bolt; label below
  const x = it.x || 640, y = it.y || 560, s = it.s || 1, ok = it.open ? ease((lt - (it.openAt || 0)) / .8) : 0;
  let o = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-280" width="160" height="280" fill="#1a1410" stroke="${K}" stroke-width="${SW}"/>`;
  o += `<path d="M-74 -274 L${-74 + 148 * (1 - ok * .7)} ${-274 + ok * 20} L${-74 + 148 * (1 - ok * .7)} ${-6 - ok * 20} L-74 -6Z" fill="${it.c || '#6b4226'}" stroke="${K}" stroke-width="4"/><circle cx="${50 - ok * 100}" cy="-140" r="8" fill="#d9b44a" stroke="${K}" stroke-width="2"/>`;
  if (it.locked) o += `<rect x="-90" y="-160" width="180" height="22" fill="#5a5a60" stroke="${K}" stroke-width="3"/><g transform="translate(0,-110)"><rect x="-22" y="-10" width="44" height="36" rx="5" fill="#8a8a90" stroke="${K}" stroke-width="3"/><path d="M-12 -10 Q-12 -32 0 -32 Q12 -32 12 -10" stroke="${K}" stroke-width="5" fill="none"/></g>`;
  if (it.brick) o += `<rect x="-80" y="-280" width="160" height="280" fill="#8a4436" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 10 }, (_, r) => `<path d="M-80 ${-280 + r * 28} L80 ${-280 + r * 28}" stroke="#5a2a1e" stroke-width="2"/>`).join('')}`;
  if (it.label) o += `<text y="${it.labelY || -300}" text-anchor="middle" font-size="26" font-weight="bold" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke">${esc(it.label)}</text>`;
  return o + `</g>`;
}
function bulb(it, t, lt) {
  const x = it.x || 640, y = it.y || 150, s = it.s || 1;
  const on = it.offAt != null ? lt < it.offAt : it.onAt != null ? lt > it.onAt : it.on !== false;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -200 L0 -30" stroke="${K}" stroke-width="3"/>${on ? `<circle r="70" fill="url(#lamp)"/>` : ''}<circle r="22" fill="${on ? '#fff3b0' : '#8a8a80'}" stroke="${K}" stroke-width="3"/><rect x="-10" y="-34" width="20" height="16" fill="#9a9a9a" stroke="${K}" stroke-width="2"/></g>`;
}
function match(it, t, lt) {
  const x = it.x || 640, y = it.y || 400, s = it.s || 1, f = lt > (it.at || 0) ? 1 : 0;
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(-20)"><rect x="-4" y="0" width="8" height="90" fill="#e8d4a0" stroke="${K}" stroke-width="2"/><circle cy="0" r="8" fill="#b8322a"/>${f ? `<circle cy="-14" r="40" fill="url(#lamp)"/><path d="M0 -6 Q-12 -22 0 ${-44 + Math.sin(t * 20) * 3} Q12 -22 0 -6Z" fill="#ffb02e" stroke="#e07a10" stroke-width="2"/>` : ''}</g>`;
}
function pigeon(it, t, lt) {   // flying or standing pigeon; dx/dy move it, flap when flying
  const k = ease(lt / (it.dur || 4)), x = (it.x || 640) + (it.dx || 0) * k, y = (it.y || 300) + (it.dy || 0) * k + (it.fly ? Math.sin(t * 6) * 6 : 0), s = it.s || 1;
  const fl = it.fly ? Math.sin(t * 22) * 28 : 0;
  return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})"><path d="M-50 10 Q-10 -30 40 -6 Q60 4 40 18 Q0 34 -50 10Z" fill="${it.c || '#7a8090'}" stroke="${K}" stroke-width="3.5"/><circle cx="44" cy="-14" r="18" fill="${it.hc || '#6a7080'}" stroke="${K}" stroke-width="3.5"/><path d="M60 -16 L74 -10 L60 -6Z" fill="#e0a040" stroke="${K}" stroke-width="2"/><circle cx="48" cy="-18" r="${it.hurt ? 0 : 3.5}" fill="${K}"/>${it.hurt ? `<path d="M43 -22 L53 -14 M53 -22 L43 -14" stroke="${K}" stroke-width="3"/>` : ''}
   <path d="M-10 0 Q-30 ${-50 - fl} 10 ${-60 - fl} Q20 -20 10 0Z" fill="${it.wc || '#8a90a0'}" stroke="${K}" stroke-width="3.5"/><path d="M-50 10 L-74 0 L-70 20Z" fill="#5a6070" stroke="${K}" stroke-width="3"/>${it.note ? `<rect x="-6" y="24" width="18" height="12" rx="3" fill="#f3efe6" stroke="${K}" stroke-width="2"/>` : ''}${it.fly ? '' : `<path d="M-6 30 L-8 46 M10 30 L12 46" stroke="#d07a50" stroke-width="4"/>`}</g>`;
}
function car(it, t, lt) {   // 1940s car or fire engine (truck: true)
  const x = (it.x || 640) + (it.dx || 0) * ease(lt / (it.dxDur || 4)), y = it.y || 600, s = it.s || 1, c = it.c || (it.truck ? '#c0302a' : '#2a3a4a');
  const w = it.truck ? 1.5 : 1, flash = it.truck ? (Math.sin(t * 12) > 0 ? '#ff3a2a' : '#7a1a1a') : '#ffe08a';
  return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})"><path d="M${-160 * w} -20 L${-150 * w} -80 L${-60 * w} -84 L${-30 * w} -140 L${60 * w} -140 L${100 * w} -84 L${160 * w} -70 L${170 * w} -20 Z" fill="${c}" stroke="${K}" stroke-width="${SW}"/><rect x="${-20 * w}" y="-130" width="${70 * w}" height="40" fill="#bfe3f2" stroke="${K}" stroke-width="3"/>
   ${it.truck ? `<rect x="${-150 * w}" y="-110" width="${130 * w}" height="12" fill="#c9c9c0" stroke="${K}" stroke-width="3"/><circle cx="${40 * w}" cy="-150" r="12" fill="${flash}" stroke="${K}" stroke-width="3"/>` : ''}
   <circle cx="${-100 * w}" cy="-16" r="30" fill="#1a1a1a"/><circle cx="${-100 * w}" cy="-16" r="12" fill="#8a8a90"/><circle cx="${110 * w}" cy="-16" r="30" fill="#1a1a1a"/><circle cx="${110 * w}" cy="-16" r="12" fill="#8a8a90"/><circle cx="${165 * w}" cy="-56" r="10" fill="${flash}" stroke="${K}" stroke-width="2"/></g>`;
}
function piano(it) { const x = it.x || 640, y = it.y || 560, s = it.s || 1; return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120 -40 L-120 -170 Q40 -200 120 -110 L120 -40 Z" fill="#1a1a1e" stroke="${K}" stroke-width="${SW}"/><rect x="-130" y="-60" width="260" height="24" fill="#f3efe6" stroke="${K}" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-124 + i * 21}" y="-60" width="10" height="14" fill="#1a1a1a"/>`).join('')}<rect x="-110" y="-36" width="14" height="36" fill="#1a1a1e"/><rect x="96" y="-36" width="14" height="36" fill="#1a1a1e"/></g>`; }
function plane(it, t, lt, storm) {   // TBM Avenger side view (nose right). liner: 4-engine airliner; mariner: PBM flying boat
  const s = it.s || 1, flip = it.flip ? -1 : 1;
  const k = ease(clamp(lt / (it.dxDur || 6)));
  let x = (it.x || 640) + (it.dx || 0) * k, y = (it.y || 300) + Math.sin(t * 1.6 + (it.x || 0)) * (5 + storm * 6) + (it.dy || 0) * k;
  let rot = (it.bank || 0) + Math.sin(t * 1.1 + (it.x || 0)) * (1 + storm * 2.5);
  const sk = it.sink ? ease(clamp((lt - (it.sinkAt || 0)) / (it.sinkDur || 3))) : 0;
  if (sk) { rot += 12 * sk; y += it.sink * 260 * sk; }
  const prop = Math.abs(Math.cos(t * 40)), c = it.c || (it.jp ? '#a9ae95' : '#34557e'), K2 = K;
  let body = '';
  if (it.mariner) {
    const c2 = it.c || '#4a6a8a';
    body = `<path d="M-300 -10 L-220 -40 L120 -44 Q200 -40 230 -10 Q200 40 120 46 L-120 40 Q-250 30 -300 -10Z" fill="${c2}" stroke="${K2}" stroke-width="${SW}"/><path d="M-200 30 L180 38" stroke="#e6e8ea" stroke-width="12"/>`
      + `<path d="M-300 -10 L-330 -110 L-290 -110 L-250 -36Z" fill="${c2}" stroke="${K2}" stroke-width="${SW}"/><path d="M-120 -60 L-60 -150 L140 -150 L60 -60" fill="none"/>`
      + `<path d="M-260 -70 L360 -110 L370 -90 L-250 -50Z" fill="${c2}" stroke="${K2}" stroke-width="${SW}"/>`
      + [[-20], [180]].map(([ex]) => `<ellipse cx="${ex}" cy="-82" rx="64" ry="22" fill="#3a3f46" stroke="${K2}" stroke-width="3.5"/><ellipse cx="${ex + 66}" cy="-82" rx="8" ry="${10 + 56 * prop}" fill="#cfd6dc" opacity=".55"/>`).join('')
      + `<rect x="100" y="-40" width="70" height="22" rx="8" fill="#bfe3f2" stroke="${K2}" stroke-width="3"/>` + (it.lights ? `<circle cx="225" cy="-10" r="9" fill="#ffe08a"/>` : '');
  } else if (it.liner) {
    const c2 = it.c || '#c9ccd2';
    body = `<path d="M-280 -14 Q-120 -40 120 -36 Q230 -30 260 0 Q230 26 120 30 Q-120 34 -280 10Z" fill="${c2}" stroke="${K2}" stroke-width="${SW}"/>`
      + Array.from({ length: 7 }, (_, i) => `<circle cx="${-150 + i * 40}" cy="-10" r="8" fill="#9fd0e8" stroke="${K2}" stroke-width="2.5"/>`).join('')
      + `<path d="M-250 -14 L-290 -100 L-262 -100 L-220 -24Z" fill="${c2}" stroke="${K2}" stroke-width="${SW}"/><path d="M200 -26 Q220 -34 240 -16 L200 -12Z" fill="#9fd0e8" stroke="${K2}" stroke-width="3"/>`
      + `<ellipse cx="30" cy="14" rx="170" ry="15" fill="${it.c2 || '#9aa0a8'}" stroke="${K2}" stroke-width="3.5"/>`
      + [-40, 80].map(ex => `<ellipse cx="${ex}" cy="20" rx="46" ry="17" fill="#4a4f56" stroke="${K2}" stroke-width="3"/><ellipse cx="${ex + 48}" cy="20" rx="6" ry="${8 + 44 * prop}" fill="#cfd6dc" opacity=".55"/>`).join('')
      + (it.name ? `<text x="-60" y="-16" font-size="20" font-weight="bold" fill="#1d2f4f">${esc(it.name)}</text>` : '');
  } else {
    body = `<path d="M-250 -18 Q-120 -40 40 -46 Q150 -50 205 -24 Q222 0 205 26 Q150 44 40 40 Q-120 30 -250 6Z" fill="${c}" stroke="${K2}" stroke-width="${SW}"/>`
      + `<path d="M-230 -14 L-285 -125 L-250 -128 L-180 -30Z" fill="${c}" stroke="${K2}" stroke-width="${SW}"/><path d="M-250 -2 L-320 -12 L-310 6 L-240 10Z" fill="${c}" stroke="${K2}" stroke-width="3.5"/>`
      + `<path d="M-120 -40 Q-110 -78 -40 -80 L110 -76 Q140 -70 140 -46Z" fill="#bfe3f2" stroke="${K2}" stroke-width="3.5"/><path d="M-60 -79 L-56 -42 M10 -79 L12 -44 M80 -77 L80 -46" stroke="${K2}" stroke-width="3"/>`
      + `<circle cx="-118" cy="-52" r="28" fill="#bfe3f2" stroke="${K2}" stroke-width="3.5"/><path d="M-118 -52 L-160 -60" stroke="${K2}" stroke-width="5"/>`
      + `<ellipse cx="40" cy="18" rx="130" ry="15" fill="${it.c2 || (it.jp ? '#8e937b' : '#2a4668')}" stroke="${K2}" stroke-width="3.5"/>`
      + (it.torp && (it.dropAt == null || lt < it.dropAt) ? `<path d="M-70 42 L110 42 Q134 48 110 56 L-70 56 L-90 49Z" fill="#3a3a3a" stroke="${K2}" stroke-width="3"/>` : '')
      + (it.jp ? `<circle cx="-40" cy="-4" r="22" fill="#c8202a" stroke="#f3efe6" stroke-width="3"/>` : `<circle cx="-40" cy="-4" r="22" fill="#1d2f4f" stroke="#f3efe6" stroke-width="3"/><path d="M-40 -20 L-35 -8 L-22 -8 L-32 0 L-28 12 L-40 5 L-52 12 L-48 0 L-58 -8 L-45 -8Z" fill="#f3efe6"/>`)
      + `<path d="M205 -24 Q228 0 205 26" fill="#3a3f46" stroke="${K2}" stroke-width="3.5"/><ellipse cx="226" cy="0" rx="12" ry="${10 + 74 * prop}" fill="#cfd6dc" opacity=".5"/><circle cx="226" cy="0" r="9" fill="#3a3f46"/>`
      + (it.num ? `<text x="70" y="8" text-anchor="middle" font-size="24" font-weight="bold" fill="#f3efe6">${esc(it.num)}</text>` : '')
      + (it.gear ? `<path d="M60 30 L60 66 M-200 8 L-206 30" stroke="${K2}" stroke-width="6"/><circle cx="60" cy="72" r="18" fill="#1a1a1a"/><circle cx="-206" cy="34" r="9" fill="#1a1a1a"/>` : '')
      + (it.lights ? `<circle cx="-280" cy="-118" r="7" fill="#fff" opacity="${.5 + .5 * Math.sin(t * 8)}"/><circle cx="60" cy="20" r="7" fill="#ff4a3a"/>` : '');
  }
  const splash = sk > .55 ? `<g transform="translate(${x + 120 * flip * s},${(it.y || 300) + it.sink * 200})">${[0, 1, 2, 3, 4].map(i => `<path d="M${-80 + i * 40} 0 q${-10 + i * 5} ${-80 - 40 * rnd(i)} ${10 - i * 4} ${-140 * (sk - .5)}" stroke="#f3f8fb" stroke-width="12" fill="none" opacity="${1.6 - sk}" stroke-linecap="round"/>`).join('')}</g>` : '';
  let drop = '';
  if (it.torp && it.dropAt != null && lt >= it.dropAt && lt < it.dropAt + 1.2) { const q = lt - it.dropAt; drop = `<g transform="translate(${x + 30 * flip * s + q * 120 * flip * s},${y + (50 + 260 * q * q) * s}) rotate(${10 * q * flip}) scale(${flip * s},${s})"><path d="M-90 -7 L90 -7 Q114 0 90 7 L-90 7 L-110 0Z" fill="#3a3a3a" stroke="${K}" stroke-width="3"/></g>`; }
  return `<g transform="translate(${x},${y}) rotate(${rot * flip}) scale(${flip * s},${s})">${body}</g>${splash}${drop}`;
}
function wreck(it, t, lt) {   // a wooden hull resting on the seabed, with its name
  const x = it.x || 640, y = it.y || 560, s = it.s || 1, lt2 = clamp((lt - (it.lightAt || 0)) / 1.5);
  return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-90" r="${200 + 80 * lt2}" fill="url(#lamp)" opacity="${.15 + .5 * lt2}"/><path d="M-300 -40 L-270 30 Q0 60 270 30 L320 -80 L-300 -80 Z" fill="#3a2a1e" stroke="${K}" stroke-width="${SW}"/><path d="M-290 -50 Q0 -30 310 -60" stroke="#e8e0cc" stroke-width="10" fill="none"/>
   <path d="M-120 -80 L-120 -240 M40 -80 L40 -200" stroke="#2a1e14" stroke-width="12"/><circle cx="220" cy="-130" r="34" fill="none" stroke="#6b4a2a" stroke-width="8"/>${Array.from({ length: 8 }, (_, i) => `<path d="M220 -130 L${220 + Math.cos(i * .785) * 46} ${-130 + Math.sin(i * .785) * 46}" stroke="#6b4a2a" stroke-width="6"/>`).join('')}
   ${it.name ? `<text x="0" y="0" text-anchor="middle" font-size="40" font-weight="bold" fill="#d9c27a" letter-spacing="8" opacity="${lt2}">${esc(it.name)}</text>` : ''}</g>`;
}


// ---------- 1883 Krakatoa pieces ----------
function volcano(it, t, lt) {   // Krakatoa island: 3 peaks (or half: true = Rakata's broken cliff after 1883); plume 0-3 ash column, at = burst time, glow, bolts
  const x = it.x || 640, y = it.y || 440, s = it.s || 1, pl = it.plume || 0, burst = it.at != null ? clamp((lt - it.at) / 1.2) : 1;
  let o = `<g transform="translate(${x},${y}) scale(${s})">`;
  const H = pl * (45 + 45 * ease(burst));
  if (pl > 0) {
    const n = 10 + pl * 4;
    o += Array.from({ length: n }, (_, i) => { const k = (t * (.10 + pl * .04) + i / n) % 1, h = k * H, spread = 30 + k * (60 + pl * 30);
      return `<circle cx="${(rnd(i) - .5) * spread + Math.sin(t * .7 + i) * 10}" cy="${-150 - h}" r="${(30 + k * 60) * (.7 + pl * .2)}" fill="${i % 3 ? '#3a3638' : '#5a5456'}" stroke="${K}" stroke-width="3" opacity="${.95 - k * .2}"/>`; }).join('');
    if (pl >= 2) o += Array.from({ length: 9 }, (_, i) => { const a = (i - 4) / 4, w = 180 + pl * 90; return `<ellipse cx="${a * w + Math.sin(t * .5 + i) * 14}" cy="${-150 - H - 20 + Math.abs(a) * 40}" rx="${90 + pl * 20}" ry="${50 + pl * 8}" fill="${i % 2 ? '#3a3638' : '#4a4446'}" stroke="${K}" stroke-width="3"/>`; }).join('');
    if (it.bolts) { const f = Math.sin(t * 9) + Math.sin(t * 5.3) > 1.2; if (f) o += `<path d="M${-60 + rnd(Math.floor(t * 3)) * 120} ${-150 - H * .8} l30 60 l-24 10 l40 80" stroke="#fff6b0" stroke-width="7" fill="none"/>`; }
    if (it.glow !== false) o += `<circle cx="0" cy="-160" r="${70 + Math.sin(t * 8) * 8}" fill="url(#glow)" opacity="${.5 + pl * .12}"/>`;
  }
  if (it.half) o += `<path d="M-330 0 L-260 -40 L-160 -150 L-60 -260 L-30 -260 L-34 -120 L-10 -60 L0 0Z" fill="#5a5048" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-30 -260 L-34 -120 L-10 -60 L0 0" stroke="#8a6a4a" stroke-width="10" fill="none"/>`;
  else o += `<path d="M-360 0 L-300 -40 L-200 -130 L-120 -170 L-60 -120 L0 -150 L40 -175 L80 -150 L150 -90 L230 -110 L270 -80 L330 -30 L380 0Z" fill="${it.rock ? '#3a3430' : '#4e7a42'}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`
    + `<path d="M-200 -130 L-120 -170 L-60 -120" fill="none" stroke="#8a7a5a" stroke-width="8"/>` + (pl > 0 ? `<path d="M-40 -140 L0 -150 L40 -175 L70 -150 Q0 -120 -40 -140Z" fill="#7a7068"/>` : '');
  return o + '</g>';
}
function swell(it, t, lt) {   // a tsunami seen from the shore/sea: a dark wall rising on the horizon and coming closer (at, dur, y = horizon, h = final height)
  const k = ease(clamp((lt - (it.at || 0)) / (it.dur || 4))); if (k <= 0) return '';
  const y = it.y || 440, h = (it.h || 260) * k, yb = y + k * (it.down || 120);
  let d = `M-20 ${yb + 40} L-20 ${yb - h}`;
  for (let x = -20; x <= 1300; x += 40) d += ` Q${x + 20} ${yb - h - 14 - 10 * Math.sin(t * 3 + x * .03)} ${x + 40} ${yb - h}`;
  const foam = Array.from({ length: 16 }, (_, i) => `<circle cx="${i * 86 + Math.sin(t * 2 + i) * 10}" cy="${yb - h - 6}" r="${14 + rnd(i) * 12}" fill="#f4f8fa" stroke="${K}" stroke-width="2"/>`).join('');
  return `<path d="${d} L1300 ${yb + 40} L1300 760 L-20 760Z" fill="${it.c || '#22465a'}" stroke="${K}" stroke-width="5"/><path d="M-20 ${yb - h + 40} L1300 ${yb - h + 40}" stroke="#4a7a92" stroke-width="10" opacity=".6"/>${k > .15 ? foam : ''}`;
}
function surge(it, t, lt) {   // pyroclastic surge rolling over the sea: billowing grey-brown cloud from x0 to x1 (at, dur), y = ground line
  const k = ease(clamp((lt - (it.at || 0)) / (it.dur || 5))); if (k <= 0) return '';
  const x0 = it.x0 ?? -300, x1 = it.x1 ?? 1500, y = it.y || 520, front = x0 + (x1 - x0) * k, dir = x1 > x0 ? 1 : -1, s = it.s || 1;
  let o = '';
  for (let i = 0; i < 26; i++) { const f = i / 26, cx = front - dir * f * 1400, r = (60 + rnd(i) * 70) * s * (1 - f * .3), cy = y - rnd(i + 4) * 180 * s - f * 60;
    o += `<circle cx="${cx + Math.sin(t * 2 + i) * 12}" cy="${cy + Math.cos(t * 1.7 + i) * 8}" r="${r}" fill="${i % 3 ? '#7a6a5e' : '#9a8a7a'}" stroke="${K}" stroke-width="3"/>`; }
  return `<rect x="${dir > 0 ? -20 : front}" y="${y - 260 * s}" width="${dir > 0 ? front + 20 : 1300 - front}" height="${740 - y + 260 * s}" fill="#6a5a50"/>` + o;
}


// ---------- 1944 Gulf of Maine pieces ----------
function uboat(it, t, lt) {   // WWII U-boat (Type IX), side view, nose right. men: heads on the tower; peri: periscope up; dive/diveAt/diveDur; waterY clips; dx/dxDur; flip
  const s = it.s || 1, c = it.c || '#5e666c', c2 = '#454c52';
  const dv = (it.dive || 0) * ease(clamp((lt - (it.diveAt || 0)) / (it.diveDur || 3)));
  const x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 6))), y = (it.y || 500) + dv * 170 + Math.sin(t * 1.4 + (it.x || 0)) * 3;
  let g = `<path d="M-340 -4 L-300 -24 L280 -30 Q340 -24 360 -6 Q330 18 270 24 L-290 22 Q-330 14 -340 -4Z" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M-280 6 L270 4 Q320 2 340 -4" stroke="${c2}" stroke-width="14" fill="none"/>
    <path d="M-300 -24 L280 -30" stroke="#8a9096" stroke-width="5"/>
    <path d="M280 -30 L350 -66" stroke="${K}" stroke-width="4"/><path d="M-300 -24 L-360 -50" stroke="${K}" stroke-width="3"/>
    <path d="M-60 -28 L-44 -112 L70 -112 L96 -30Z" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M-44 -112 L-110 -96 L-118 -30 L-60 -28" fill="none" stroke="${K}" stroke-width="4"/><path d="M-110 -96 L-114 -62 M-90 -100 L-92 -60" stroke="${K}" stroke-width="3"/>
    <path d="M-40 -92 L76 -92" stroke="#8a9096" stroke-width="5"/>`;
  if (it.peri !== false) g += `<path d="M30 -112 L30 -176" stroke="${K}" stroke-width="7"/><rect x="24" y="-184" width="22" height="12" fill="${c}" stroke="${K}" stroke-width="3"/>`;
  const men = it.men || 0;
  for (let i = 0; i < men; i++) { const mx = -20 + i * 30; g += `<circle cx="${mx}" cy="-126" r="15" fill="#f0c9a0" stroke="${K}" stroke-width="3"/><path d="M${mx - 16} -132 Q${mx} -152 ${mx + 16} -132Z" fill="${i % 2 ? '#2a2a30' : '#f3f3ee'}" stroke="${K}" stroke-width="3"/>`; }
  if (it.foam !== false && !dv) g += `<path d="M330 10 q30 -10 60 4 M-340 4 q-30 -8 -60 4" stroke="#e8f4f8" stroke-width="5" fill="none" opacity=".8"/>`;
  g = `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})">${g}</g>`;
  if (it.waterY != null) {
    const id = `ub${Math.round(it.x || 640)}_${Math.round(it.waterY)}`;
    g = `<clipPath id="${id}"><rect x="-500" y="-1000" width="2300" height="${it.waterY + 1000}"/></clipPath><g clip-path="url(#${id})">${g}</g>` +
      `<path d="M${x - 360 * s} ${it.waterY} Q${x} ${it.waterY + 6 + Math.sin(t * 3) * 3} ${x + 360 * s} ${it.waterY}" stroke="#e8f4f8" stroke-width="6" fill="none" opacity=".8"/>`;
  }
  return g;
}
function raft(it, t, lt) {   // rubber dinghy (default) or Carley life raft (carley: true) with n people; row: oars move; dx/dxDur
  const s = it.s || 1, n = it.n ?? 2, x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 6))), y = (it.y || 600) + Math.sin(t * 2 + (it.x || 0)) * 5;
  const cols = it.cols || ['#3a3a42', '#5a4636', '#3b4a5a', '#7a5a3a', '#2a3440'];
  let ppl = '';
  for (let i = 0; i < n; i++) { const px = (i - (n - 1) / 2) * (it.carley ? 70 : 80), hc = cols[i % cols.length];
    ppl += `<path d="M${px - 26} -20 Q${px - 24} -78 ${px} -80 Q${px + 24} -78 ${px + 26} -20Z" fill="${hc}" stroke="${K}" stroke-width="3"/><circle cx="${px}" cy="-100" r="22" fill="#f0c9a0" stroke="${K}" stroke-width="3"/><circle cx="${px - 7}" cy="-102" r="3" fill="${K}"/><circle cx="${px + 7}" cy="-102" r="3" fill="${K}"/>`
      + (it.hats === false ? `<path d="M${px - 22} -106 Q${px} -128 ${px + 22} -106" stroke="${it.hair || '#3a2a1c'}" stroke-width="8" fill="none"/>` : `<path d="M${px - 22} -108 Q${px} -134 ${px + 22} -108Z" fill="${i % 2 ? '#2a2a30' : '#3b4a5a'}" stroke="${K}" stroke-width="3"/>`); }
  let boat;
  if (it.carley) boat = `<rect x="-170" y="-36" width="340" height="44" rx="18" fill="${it.c || '#e0662a'}" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${-150 + i * 42} -14 q21 22 42 0" stroke="#d8c8a0" stroke-width="4" fill="none"/>`).join('')}`;
  else boat = `<rect x="-150" y="-40" width="300" height="50" rx="25" fill="${it.c || '#3a3a3e'}" stroke="${K}" stroke-width="${SW}"/><path d="M-130 -26 L130 -26" stroke="#6a6a70" stroke-width="6"/>`;
  let oars = '';
  if (it.row) { const a = Math.sin(t * 2.4) * 20; oars = `<path d="M-60 -50 L${-200 + a} 20" stroke="#8a6a44" stroke-width="8"/><path d="M60 -50 L${200 - a} 20" stroke="#8a6a44" stroke-width="8"/>`; }
  return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})">${oars}${ppl}${boat}</g>`;
}

function balsa(it, t, lt) {   // 1947 Kon-Tiki balsa raft, side view, bow left: 9-log bundle, bamboo cabin with leaf roof, A-frame mast, square sail with the bearded Kon-Tiki face, steering oar at the stern.
  // sail: false; face: false; wreck: true (roof crushed, mast broken, sail down); roll (deg amplitude); tilt; dx/dxDur; lamp: true (oil lamp on the cabin)
  const s = it.s || 1, st = it.roll ?? 1.5, x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 6))), y = (it.y || 600) + Math.sin(t * 1.6 + (it.x || 0)) * 6;
  const rot = (it.tilt || 0) + Math.sin(t * 1.2) * st;
  const L = (x0, x1, y0, h, c) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${h}" rx="${h / 2}" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
  let o = '';
  // steering oar (behind the logs)
  o += `<path d="M230 -150 L430 40" stroke="#6b4a2a" stroke-width="13" stroke-linecap="round"/><path d="M230 -150 L430 40" stroke="${K}" stroke-width="3" fill="none" opacity=".4"/><path d="M392 6 L470 46 L446 82 L372 40Z" fill="#a8763e" stroke="${K}" stroke-width="${SW}"/>`;
  o += `<path d="M206 -170 L262 -130" stroke="#5a3a22" stroke-width="10"/>`;
  // logs: back, middle, front
  o += L(-280, 280, -58, 30, '#b8925a') + L(-300, 300, -44, 34, '#c9a46a') + L(-318, 312, -28, 40, '#d8b47a');
  o += [[-318, -8, 20], [-300, -27, 17], [-280, -43, 15]].map(([cx, cy, r]) => `<circle cx="${cx + r}" cy="${cy}" r="${r}" fill="#e8cf9a" stroke="${K}" stroke-width="3"/><circle cx="${cx + r}" cy="${cy}" r="${r * .45}" fill="none" stroke="#b8925a" stroke-width="3"/>`).join('');
  o += [-200, -60, 80, 220].map(xx => `<path d="M${xx} -58 L${xx + 6} 12" stroke="#8a6a3a" stroke-width="5"/>`).join('');   // rope lashings
  // bamboo deck strip
  o += `<path d="M-270 -60 L270 -60" stroke="#e2c98a" stroke-width="7"/><path d="M-270 -60 L270 -60" stroke="${K}" stroke-width="2" opacity=".5"/>`;
  if (!it.wreck) {
    // cabin
    o += `<rect x="-30" y="-160" width="210" height="100" fill="#c9a65a" stroke="${K}" stroke-width="${SW}"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${-8 + i * 23} -158 L${-8 + i * 23} -62" stroke="#9a7a3a" stroke-width="4"/>`).join('');
    o += `<rect x="40" y="-130" width="56" height="70" fill="#3a2a1c" stroke="${K}" stroke-width="4"/>`;
    o += `<path d="M-56 -150 L75 -214 L206 -150Z" fill="#8f9a52" stroke="${K}" stroke-width="${SW}"/>` + [-30, 10, 50, 90, 130, 170].map(xx => `<path d="M${xx} ${-150 - (xx < 75 ? (xx + 56) * .45 : (206 - xx) * .45)} L${xx - 6} -146" stroke="#6f7a3a" stroke-width="4"/>`).join('');
    if (it.lamp) o += `<g transform="translate(196,-150)"><path d="M0 0 L0 -26" stroke="${K}" stroke-width="3"/><rect x="-10" y="0" width="20" height="26" rx="5" fill="#ffd86a" stroke="${K}" stroke-width="3"/><circle cx="0" cy="13" r="${26 + Math.sin(t * 7) * 3}" fill="#ffd86a" opacity=".25"/></g>`;
    // A-frame mast + yard
    o += `<path d="M-170 -60 L-110 -470 L-50 -60" fill="none" stroke="#7a5232" stroke-width="16" stroke-linejoin="round"/><path d="M-170 -60 L-110 -470 L-50 -60" fill="none" stroke="${K}" stroke-width="3" opacity=".5"/><path d="M-158 -140 L-62 -140" stroke="#7a5232" stroke-width="9"/>`;
    o += `<path d="M-110 -470 L-330 -200 M-110 -470 L240 -160" stroke="#8a6a44" stroke-width="3"/>`;
    if (it.sail !== false) {
      const b = Math.sin(t * 1.3) * 6;
      o += `<path d="M-280 -430 L60 -430" stroke="#c9a46a" stroke-width="12" stroke-linecap="round"/>`;
      o += `<path d="M-270 -424 L50 -424 Q${66 + b} -310 46 -190 L-266 -190 Q${-250 + b} -310 -270 -424Z" fill="#efe4c8" stroke="${K}" stroke-width="${SW}"/>`;
      if (it.face !== false) {
        const fx = -112, fy = -306;
        o += `<g transform="translate(${fx},${fy})" stroke="#b8322a" stroke-width="7" fill="none" stroke-linecap="round">`
          + Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1.1 + i * .08); return `<path d="M${Math.cos(a) * 62} ${Math.sin(a) * 62} L${Math.cos(a) * 92} ${Math.sin(a) * 92}"/>`; }).join('')
          + `<circle r="56"/><path d="M-28 -12 Q-18 -22 -8 -12 M8 -12 Q18 -22 28 -12"/><circle cx="-18" cy="-6" r="5" fill="#b8322a"/><circle cx="18" cy="-6" r="5" fill="#b8322a"/><path d="M0 -4 L-6 16 L6 16"/><path d="M-20 28 Q0 38 20 28"/>`
          + `<path d="M-46 30 Q-40 86 0 100 Q40 86 46 30"/><path d="M-22 48 L-18 84 M0 50 L0 94 M22 48 L18 84"/></g>`;
      }
    }
  } else {
    o += `<path d="M-40 -60 L10 -110 L120 -96 L200 -60Z" fill="#c9a65a" stroke="${K}" stroke-width="${SW}"/><path d="M-60 -64 L40 -130 L190 -112 L230 -66Z" fill="#8f9a52" stroke="${K}" stroke-width="${SW}" opacity=".95"/>`;
    o += `<path d="M-170 -60 L-130 -250 M-50 -60 L-120 -240" stroke="#7a5232" stroke-width="16" stroke-linecap="round"/><path d="M-120 -245 L40 -170" stroke="#7a5232" stroke-width="14" stroke-linecap="round"/>`;
    o += `<path d="M-60 -170 Q0 -110 80 -140 Q140 -100 200 -120 L190 -66 L-40 -66Z" fill="#efe4c8" stroke="${K}" stroke-width="${SW}"/>`;
  }
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${(it.flip ? -1 : 1) * s},${s})">${o}</g>`;
}
function wshark(it, t, lt) {   // whale shark, side view, head left: broad flat head, white spots, pale stripes; dx/dxDur swim; under: true = semi-transparent (seen through the water)
  const s = it.s || 1, x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 8))), y = (it.y || 560) + Math.sin(t * .9) * 8, w = Math.sin(t * 2.2) * 14;
  const sp = Array.from({ length: 34 }, (_, i) => { const px = -230 + rnd(i + 7) * 480, py = -50 + rnd(i + 19) * 70; return `<circle cx="${px}" cy="${py}" r="${5 + rnd(i) * 4}" fill="#e8eef0"/>`; }).join('');
  const o = `<path d="M260 -6 L360 ${-90 + w} L330 ${-4 + w * .3} L370 ${70 + w} L258 16Z" fill="#4a6478" stroke="${K}" stroke-width="${SW}"/>`
    + `<path d="M-330 -6 Q-330 -70 -220 -78 Q0 -96 180 -50 Q262 -26 270 4 Q200 60 0 60 Q-200 64 -300 40 Q-336 26 -330 -6Z" fill="#4a6478" stroke="${K}" stroke-width="${SW}"/>`
    + `<path d="M-330 10 Q-200 40 0 44 Q160 40 262 8 Q200 60 0 60 Q-200 64 -300 40Z" fill="#d8e0e4" stroke="${K}" stroke-width="3"/>` + sp
    + `<path d="M-60 -88 L0 -170 L50 -78Z" fill="#4a6478" stroke="${K}" stroke-width="${SW}"/><path d="M-140 30 L-80 100 L-60 34Z" fill="#4a6478" stroke="${K}" stroke-width="${SW}"/>`
    + `<path d="M-334 2 L-250 4" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="-268" cy="-24" r="7" fill="${K}"/>`
    + [-215, -200, -185].map(gx => `<path d="M${gx} -30 Q${gx - 8} 0 ${gx} 26" stroke="${K}" stroke-width="3" fill="none"/>`).join('')
    + (it.pilot ? [[-400, -20], [-440, 20], [-380, 40]].map(([px, py], i) => `<g transform="translate(${px + Math.sin(t * 3 + i) * 8},${py})"><path d="M-22 0 Q0 -14 22 0 Q0 14 -22 0Z" fill="#e8c14a" stroke="${K}" stroke-width="3"/><path d="M-8 -10 L-8 10 M4 -11 L4 11" stroke="${K}" stroke-width="3"/><path d="M22 0 L34 -10 L34 10Z" fill="#e8c14a" stroke="${K}" stroke-width="3"/></g>`).join('') : '');
  return `<g opacity="${it.under ? .78 : 1}" transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})">${o}</g>`;
}

// ---------- backgrounds ----------
function waves(t, y0, storm, col, n = 8) {
  const amp = 4 + storm * 9;
  let out = '';
  for (let r = 0; r < 3; r++) {
    const yy = y0 + r * 50 + Math.sin(t + r) * storm * 3;
    let d = `M-20 ${yy}`;
    for (let x = -20; x <= 1300; x += 40) d += ` Q${x + 20} ${yy - amp * (1 + r * .4) * Math.sin(t * (1.4 + storm * .3) + x * .02 + r)} ${x + 40} ${yy}`;
    out += `<path d="${d}" stroke="${col}" stroke-width="${3 + r}" fill="none" opacity="${.55 - r * .1}"/>`;
  }
  return out;
}
function bigSwell(t, storm, y0, col) {
  if (storm < 2) return '';
  let d = `M-20 720 L-20 ${y0}`;
  for (let x = -20; x <= 1300; x += 20) d += ` L${x} ${y0 - (18 + storm * 10) * Math.sin(t * 1.3 + x * .009) - 10 * Math.sin(t * 2.1 + x * .023)}`;
  return `<path d="${d} L1300 720Z" fill="${col}" stroke="${K}" stroke-width="3" opacity=".95"/>` +
    Array.from({ length: 10 }, (_, i) => { const x = (i * 140 + t * 60) % 1400 - 60; const yy = y0 - (18 + storm * 10) * Math.sin(t * 1.3 + x * .009) - 10 * Math.sin(t * 2.1 + x * .023); return `<path d="M${x - 30} ${yy + 4} q15 -14 30 -4 q15 10 30 -2" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>`; }).join('');
}
function clouds(t, storm, key) {
  const c = storm >= 2 ? '#3d4652' : key === 'night' ? '#3a4a68' : '#ffffff';
  const op = storm >= 2 ? .9 : .75;
  return Array.from({ length: 6 }, (_, i) => { const x = ((i * 260 + t * (8 + storm * 30)) % 1600) - 200, y = 60 + (i % 3) * 50; return `<g opacity="${op}" fill="${c}"><ellipse cx="${x}" cy="${y}" rx="110" ry="34"/><ellipse cx="${x + 60}" cy="${y - 20}" rx="70" ry="34"/><ellipse cx="${x - 60}" cy="${y - 8}" rx="60" ry="26"/></g>`; }).join('');
}
function skyBg(v, t, horizon = 430) {
  const key = skyKey(v), [a, b] = SKY[key];
  const sun = key === 'day' ? `<circle cx="1040" cy="120" r="46" fill="#fff4c4"/>` : key === 'dusk' || key === 'dawn' ? `<circle cx="1000" cy="${horizon - 40}" r="56" fill="#ffe2a0"/>` : key === 'night' ? `<circle cx="1060" cy="110" r="34" fill="#f2f0dc"/>` + Array.from({ length: 40 }, (_, i) => `<circle cx="${rnd(i) * 1280}" cy="${rnd(i + 50) * horizon * .8}" r="${1 + rnd(i + 7) * 1.6}" fill="#fff" opacity="${.4 + .4 * Math.sin(t * 2 + i)}"/>`).join('') : '';
  return `<rect width="1280" height="720" fill="${a}"/><rect y="${horizon * .55}" width="1280" height="${horizon * .45}" fill="${b}" opacity=".5"/>${sun}${clouds(t, v.storm || 0, key)}`;
}
// ---------- 1941 Pearl Harbor pieces ----------
function smokeCol(x, y, t, s = 1, seed = 0, c = '#2a2a2e') {   // a rising black smoke column
  return Array.from({ length: 8 }, (_, i) => { const k = (t * .16 + i / 8 + seed * .13) % 1; return `<circle cx="${x + (k * 90 + Math.sin(t * .6 + i + seed) * 16) * s}" cy="${y - k * 520 * s}" r="${(18 + k * 70) * s}" fill="${i % 3 ? c : '#45454a'}" opacity="${.85 * (1 - k * .75)}"/>`; }).join('');
}
function fireTongues(x, y, t, s = 1, n = 6, w = 120) {
  return `<circle cx="${x}" cy="${y - 20 * s}" r="${(w + 40) * s}" fill="url(#glow)" opacity=".8"/>` + Array.from({ length: n }, (_, i) => { const k = (t * 1.6 + i / n + rnd(i)) % 1, xx = x + ((i / (n - 1 || 1)) - .5) * w * 1.6 * s; return `<g transform="translate(${xx},${y - k * 30 * s}) scale(${(.8 + rnd(i + 2) * .6) * s})"><path d="M0 0 q24 -54 0 -110 q-24 52 0 110" fill="${i % 2 ? '#ff8a2a' : '#ffd24a'}" opacity="${1 - k * .6}"/></g>`; }).join('');
}
function bship(it, t, lt) {   // 1941 battleship, side view, nose right. fire/fireAt, tilt/tiltAt/tiltDur, sink/sinkAt, waterY, name, flip
  const s = it.s || 1, flip = it.flip ? -1 : 1;
  const roll = (it.tilt || 0) * ease(clamp((lt - (it.tiltAt || 0)) / (it.tiltDur || .01)));
  const sink = (it.sink || 0) * ease(clamp((lt - (it.sinkAt || 0)) / (it.sinkDur || 3)));
  const x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 6))), y = (it.y || 470) + sink * 160 * s;
  const hc = it.hullc || '#7c848a', dk = '#5e666c', f = (it.fire || 0) * clamp((lt - (it.fireAt || 0)) / 1.5);
  const tur = (tx, dir, h = 0) => `<g transform="translate(${tx},${-58 - h})"><path d="M${dir * 70} -10 L${dir * 150} -16 M${dir * 70} 4 L${dir * 150} 0" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M${dir * 70} -10 L${dir * 150} -16 M${dir * 70} 4 L${dir * 150} 0" stroke="${hc}" stroke-width="4" stroke-linecap="round"/><path d="M-62 14 L-56 -20 Q0 -34 56 -20 L62 14Z" fill="${hc}" stroke="${K}" stroke-width="${SW}"/></g>`;
  const tripod = (mx, h) => `<path d="M${mx - 26} -70 L${mx} ${-h} L${mx + 26} -70 M${mx} -70 L${mx} ${-h}" stroke="${dk}" stroke-width="8" fill="none"/><rect x="${mx - 34}" y="${-h - 34}" width="68" height="34" fill="${hc}" stroke="${K}" stroke-width="4"/><path d="M${mx} ${-h - 34} L${mx} ${-h - 80}" stroke="${K}" stroke-width="4"/>`;
  let H = `<path d="M-330 -52 L-300 24 Q0 46 300 24 L346 -64 L300 -60 L-300 -56Z" fill="${hc}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
   <path d="M-296 18 Q0 40 298 18 L292 34 Q0 56 -292 34Z" fill="#8a3a2a" opacity=".9"/>
   ${tripod(-70, 230)}${tripod(110, 270)}
   <rect x="20" y="-170" width="44" height="110" fill="${dk}" stroke="${K}" stroke-width="${SW}"/><rect x="16" y="-178" width="52" height="14" fill="#2a2a2e" stroke="${K}" stroke-width="3"/>
   <rect x="-130" y="-100" width="300" height="44" fill="${hc}" stroke="${K}" stroke-width="4"/><rect x="70" y="-140" width="90" height="44" fill="${hc}" stroke="${K}" stroke-width="4"/>
   ${[90, 112, 134].map(wx => `<rect x="${wx}" y="-130" width="14" height="12" fill="${it.lights ? '#ffd27a' : '#2b3040'}"/>`).join('')}
   ${tur(200, 1, 14)}${tur(270, 1)}${tur(-190, -1, 14)}${tur(-260, -1)}
   ${[-220, -150, -80, -10, 60, 130, 200].map(px => `<circle cx="${px}" cy="-20" r="5" fill="#2b3040"/>`).join('')}`;
  if (it.flag !== false) H += `<path d="M-322 -54 L-322 -120" stroke="${K}" stroke-width="3"/><g transform="translate(-322,-120)">${[0, 1, 2, 3, 4].map(i => `<rect x="${-46 - Math.sin(t * 6 + i) * 2}" y="${i * 6}" width="46" height="6" fill="${i % 2 ? '#f3efe6' : '#b8322a'}"/>`).join('')}<rect x="-20" y="0" width="20" height="16" fill="#2f4a8c"/></g>`;
  if (it.name) H += `<text x="0" y="2" text-anchor="middle" font-size="30" font-weight="bold" fill="#f3efe6" transform="scale(${flip},1)">${esc(it.name)}</text>`;
  if (f > 0) H += smokeCol(it.fireX ?? 40, -120, t, 1.1 * (.5 + f), x * .01) + fireTongues(it.fireX ?? 40, -60, t, .9 * f, 7, 160);
  if (it.smoke) H += smokeCol(40, -180, t, .7, 3, '#5a5a60');
  let g = `<g transform="translate(${x},${y}) rotate(${roll * flip}) scale(${flip * s},${s})">${H}</g>`;
  if (it.waterY != null) {
    const id = `bw${Math.round(it.x || 640)}_${Math.round(it.waterY)}`;
    g = `<clipPath id="${id}"><rect x="-500" y="-1000" width="2300" height="${it.waterY + 1000}"/></clipPath><g clip-path="url(#${id})">${g}</g>` +
      `<path d="M${x - 340 * s} ${it.waterY} Q${x} ${it.waterY + 6 + Math.sin(t * 3) * 3} ${x + 340 * s} ${it.waterY}" stroke="#e8f4f8" stroke-width="6" fill="none" opacity=".8"/>`;
  }
  return g;
}
function bbfront(it, t, lt) {   // battleship seen bow-on; rolls over to `roll` degrees (rollAt, rollDur); waterY clips; hits: [times] torpedo splashes
  const s = it.s || 1, x = it.x || 640, wy = it.waterY ?? (it.y || 500), y = it.y || 500;
  const k = ease(clamp((lt - (it.rollAt || 0)) / (it.rollDur || 4))), a = (it.roll || 0) * k, drop = Math.min(1, Math.abs(a) / 120) * 70;
  const hc = it.hullc || '#7c848a';
  let H = `<path d="M-170 -70 L170 -70 L150 40 Q0 120 -150 40Z" fill="${hc}" stroke="${K}" stroke-width="${SW}"/>
   <path d="M-162 0 L162 0 L150 40 Q0 120 -150 40Z" fill="#9a3a2a" stroke="${K}" stroke-width="${SW}"/><path d="M0 52 L0 112" stroke="${K}" stroke-width="6"/>
   <rect x="-60" y="-120" width="120" height="50" rx="16" fill="${hc}" stroke="${K}" stroke-width="${SW}"/><circle cx="-24" cy="-96" r="9" fill="#1a1a1a"/><circle cx="24" cy="-96" r="9" fill="#1a1a1a"/>
   <rect x="-80" y="-190" width="160" height="70" fill="${hc}" stroke="${K}" stroke-width="4"/>${[-50, -16, 18, 52].map(wx => `<rect x="${wx - 8}" y="-172" width="16" height="14" fill="#2b3040"/>`).join('')}
   <path d="M-60 -190 L0 -380 L60 -190 M0 -190 L0 -380" stroke="#5e666c" stroke-width="10" fill="none"/><rect x="-46" y="-420" width="92" height="44" fill="${hc}" stroke="${K}" stroke-width="4"/>
   <path d="M-170 -70 L-230 -66 M170 -70 L230 -66" stroke="${K}" stroke-width="5"/>`;
  if (it.men) H += [-120, -70, 70, 120].map((mx, i) => `<g transform="translate(${mx},-84) scale(.32)"><circle r="44" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M-40 -30 Q0 -44 40 -30 L44 -44 Q0 -60 -44 -44 Z" fill="#fff" stroke="${K}" stroke-width="6"/></g>`).join('');
  const id = `bf${Math.round(x)}_${Math.round(wy)}`;
  let o = `<clipPath id="${id}"><rect x="-500" y="-1000" width="2300" height="${wy + 1000}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x},${y + drop * s}) rotate(${a}) scale(${s})">${H}</g></g>`;
  o += `<path d="M${x - 260 * s} ${wy} Q${x} ${wy + 8 + Math.sin(t * 3) * 3} ${x + 260 * s} ${wy}" stroke="#e8f4f8" stroke-width="7" fill="none" opacity=".85"/>`;
  (it.hits || []).forEach((ht, i) => { const q = lt - ht; if (q > 0 && q < 2.2) { const h = 380 * s * Math.sin(Math.PI * clamp(q / 2)); const sx = x + (i % 2 ? -1 : -1.1) * 190 * s + i * 8; o += `<path d="M${sx - 50 * s} ${wy} Q${sx - 30 * s} ${wy - h} ${sx} ${wy - h * 1.05} Q${sx + 30 * s} ${wy - h} ${sx + 50 * s} ${wy}Z" fill="#f3f8fb" stroke="${K}" stroke-width="4" opacity="${clamp(2.4 - q)}"/>`; } });
  return o;
}
function hull(it, t, lt) {   // capsized battleship: the bottom showing above water; tap: time the tapping starts (TAP marks)
  const x = it.x || 640, y = it.y || 520, s = it.s || 1;
  let o = `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})"><path d="M-420 0 Q-400 -80 -300 -96 L320 -100 Q420 -80 440 0Z" fill="#9a3a2a" stroke="${K}" stroke-width="${SW}"/>
    <path d="M-300 -96 L320 -100" stroke="#7a2a1e" stroke-width="10"/><path d="M-360 -50 L380 -54" stroke="#7a2a1e" stroke-width="5" opacity=".7"/>
    ${[-200, -40, 120, 280].map(px => `<path d="M${px} -98 L${px} -6" stroke="#7a2a1e" stroke-width="3" opacity=".6"/>`).join('')}
    <path d="M-420 -20 L-470 -40 M-420 -10 L-480 -12" stroke="#3a3a3a" stroke-width="8"/><path d="M-470 -40 l-14 -26 l28 0Z M-480 -12 l-14 -26 l28 0Z" fill="#c9a54a" stroke="${K}" stroke-width="3"/>`;
  if (it.holes) o += it.holes.map(hx => `<ellipse cx="${hx}" cy="-96" rx="26" ry="9" fill="#1a1a1a" stroke="${K}" stroke-width="3"/>`).join('');
  o += `</g><path d="M${x - 470 * s} ${y} Q${x} ${y + 8 + Math.sin(t * 2.5) * 3} ${x + 470 * s} ${y}" stroke="#e8f4f8" stroke-width="6" fill="none" opacity=".8"/>`;
  if (it.tap != null && lt > it.tap) o += [[-160, -150], [60, -170], [240, -140]].map(([tx, ty], i) => { const on = ((t * 2.2 + i * .37) % 1) < .45; return on ? `<text x="${x + tx * s}" y="${y + ty * s}" text-anchor="middle" font-size="${40 * s}" font-weight="bold" fill="#ffe14a" stroke="${K}" stroke-width="2" transform="rotate(${-8 + i * 8} ${x + tx * s} ${y + ty * s})">TAP</text>` : ''; }).join('');
  return o;
}
function wake(it, t, lt) {   // torpedo wake from (x0,y0) to (x1,y1) starting at `at`, taking `dur`; splash at the end if hit
  const k = ease(clamp((lt - (it.at || 0)) / (it.dur || 2.5)));
  if (lt < (it.at || 0)) return '';
  const x0 = it.x0, y0 = it.y0, x1 = it.x0 + (it.x1 - it.x0) * k, y1 = it.y0 + (it.y1 - it.y0) * k;
  let o = `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="#f3f8fb" stroke-width="${it.w || 12}" stroke-linecap="round" opacity=".85" stroke-dasharray="26 14"/>`
    + Array.from({ length: 6 }, (_, i) => { const q = clamp(k - i * .03); return `<circle cx="${x0 + (it.x1 - x0) * q + Math.sin(t * 9 + i) * 6}" cy="${y0 + (it.y1 - y0) * q + Math.cos(t * 7 + i) * 4}" r="${4 + i}" fill="#fff" opacity=".8"/>`; }).join('');
  const q = lt - (it.at || 0) - (it.dur || 2.5);
  if (it.hit && q > 0 && q < 2) { const h = 300 * Math.sin(Math.PI * clamp(q / 1.8)); o += `<path d="M${it.x1 - 60} ${it.y1} Q${it.x1 - 30} ${it.y1 - h} ${it.x1} ${it.y1 - h * 1.05} Q${it.x1 + 30} ${it.y1 - h} ${it.x1 + 60} ${it.y1}Z" fill="#f3f8fb" stroke="${K}" stroke-width="4"/>`; }
  return o;
}
function scope(it, t, lt) {   // SCR-270 radar: an A-scope screen; a big spike grows at `at` (px = position 0-1)
  const x = it.x || 640, y = it.y || 330, s = it.s || 1, k = it.at == null ? 1 : ease(clamp((lt - it.at) / 1.2)), px = it.px ?? .62;
  let tr = 'M-220 60';
  for (let i = 0; i <= 88; i++) { const xx = -220 + i * 5, f = (xx + 220) / 440; let yy = 60 - Math.abs(Math.sin(t * 23 + i * 1.7)) * 8 - (i < 4 ? 90 : 0); const d = Math.abs(f - px); if (d < .05) yy -= k * 150 * (1 - d / .05) * (.9 + .1 * Math.sin(t * 15)); tr += ` L${xx} ${yy}`; }
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-180" width="600" height="340" rx="20" fill="#5a5f52" stroke="${K}" stroke-width="6"/><rect x="-250" y="-140" width="500" height="250" rx="40" fill="#0c1f12" stroke="${K}" stroke-width="5"/>
    ${[-150, -50, 50, 150].map(gx => `<path d="M${gx} -130 L${gx} 100" stroke="#1f4a2a" stroke-width="2"/>`).join('')}<path d="${tr}" stroke="#7dff8a" stroke-width="4" fill="none"/><path d="${tr}" stroke="#7dff8a" stroke-width="12" fill="none" opacity=".2"/>
    ${[-200, 200].map(kx => `<circle cx="${kx}" cy="135" r="14" fill="#2a2a2a" stroke="${K}" stroke-width="3"/>`).join('')}</g>`;
}
function msub(it, t, lt) {   // Japanese midget submarine, side view (nose right); hole: shell hole at the conning tower; peri: only a periscope
  const s = it.s || 1, x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 6))), y = it.y || 520, c = it.c || '#3a3f44';
  if (it.peri) return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-6" y="-90" width="12" height="90" fill="#3a3f44" stroke="${K}" stroke-width="3"/><rect x="-6" y="-96" width="26" height="14" fill="#3a3f44" stroke="${K}" stroke-width="3"/><path d="M-40 0 Q0 -10 40 0" stroke="#f3f8fb" stroke-width="6" fill="none"/><path d="M-90 4 L-30 2 M-120 10 L-40 8" stroke="#f3f8fb" stroke-width="4" opacity=".7"/></g>`;
  let o = `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s},${s})"><path d="M-300 0 Q-300 -36 -220 -40 L220 -40 Q300 -36 320 0 Q300 36 220 40 L-220 40 Q-300 36 -300 0Z" fill="${c}" stroke="${K}" stroke-width="${SW}"/>
    <path d="M-300 0 L-340 -36 L-340 36Z" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M-60 -40 L-50 -96 L50 -96 L70 -40Z" fill="${c}" stroke="${K}" stroke-width="${SW}"/><path d="M0 -96 L0 -150" stroke="${K}" stroke-width="6"/>
    <path d="M240 -30 L330 -60 M240 30 L330 60" stroke="${K}" stroke-width="4" opacity=".6"/>`;
  if (it.hole) o += `<circle cx="-20" cy="-46" r="11" fill="#0a0a0a" stroke="#ffd24a" stroke-width="${2 + Math.abs(Math.sin(t * 3)) * 3}"/>`;
  if (it.rust) o += Array.from({ length: 9 }, (_, i) => `<circle cx="${-240 + i * 58}" cy="${(rnd(i) - .5) * 40}" r="${6 + rnd(i + 3) * 10}" fill="#7a4a2a" opacity=".6"/>`).join('');
  return o + '</g>';
}
function oilfire(it, t, lt) {   // burning oil spreading on the water: x, y (water line), w; grow from `at`
  const x = it.x || 640, y = it.y || 560, k = it.at == null ? 1 : ease(clamp((lt - it.at) / 3)), w = (it.w || 600) * (.3 + .7 * k);
  let o = `<ellipse cx="${x}" cy="${y + 10}" rx="${w / 2}" ry="${26 + 10 * k}" fill="#1e1c1a" opacity=".9"/>`;
  o += `<circle cx="${x}" cy="${y - 40}" r="${w * .55}" fill="url(#glow)" opacity=".55"/>`;
  const n = Math.max(4, Math.round(w / 70));
  o += Array.from({ length: n }, (_, i) => { const q = (t * 1.5 + rnd(i) ) % 1, xx = x - w / 2 + (i + .5) * w / n; return `<g transform="translate(${xx},${y + 6 - q * 20}) scale(${.8 + rnd(i + 4) * .7})"><path d="M0 0 q26 -60 0 -120 q-26 56 0 120" fill="${i % 2 ? '#ff8a2a' : '#ffd24a'}" opacity="${1 - q * .5}"/></g>`; }).join('');
  if (it.smoke !== false) o += smokeCol(x - w * .2, y - 80, t, .9, 1) + smokeCol(x + w * .25, y - 60, t, .8, 5);
  return o;
}

// ---------- 1918 USS Cyclops pieces ----------
function collier(it, t, lt) {   // Navy collier, side view, nose right: bridge on stilts, a row of coaling towers, two funnels aft.
  // rock (deg, slow roll) | tilt/tiltAt/tiltDur | sink/sinkAt/sinkDur | dx/dxDur | waterY (clip + foam) | lights | smoke | name | flex (deg: the hull works) | snap/snapAt (deg: breaks amidships)
  const s = it.s || 1, flip = it.flip ? -1 : 1;
  const roll = (it.tilt || 0) * ease(clamp((lt - (it.tiltAt || 0)) / (it.tiltDur || .01))) + (it.rock || 0) * Math.sin(t * 1.1 + (it.x || 0));
  const sink = (it.sink || 0) * ease(clamp((lt - (it.sinkAt || 0)) / (it.sinkDur || 4)));
  const x = (it.x || 640) + (it.dx || 0) * ease(clamp(lt / (it.dxDur || 6))), y = (it.y || 470) + (it.rock ? Math.sin(t * 1.5) * it.rock * 1.6 : 0) + sink * 170 * s;
  const hc = it.hullc || '#3a3f48', tw = it.towerc || '#b9a878', w = it.lights ? '#ffd27a' : '#2b3040';
  const bend = (it.flex || 0) * Math.sin(t * 1.4) + (it.snap || 0) * ease(clamp((lt - (it.snapAt || 0)) / 1.6));
  const tower = tx => `<path d="M${tx - 20} -58 L${tx - 9} -196 L${tx + 9} -196 L${tx + 20} -58 M${tx - 17} -96 L${tx + 14} -126 M${tx + 17} -96 L${tx - 14} -126 M${tx - 13} -140 L${tx + 10} -170" stroke="${K}" stroke-width="10" fill="none"/><path d="M${tx - 20} -58 L${tx - 9} -196 L${tx + 9} -196 L${tx + 20} -58 M${tx - 17} -96 L${tx + 14} -126 M${tx + 17} -96 L${tx - 14} -126 M${tx - 13} -140 L${tx + 10} -170" stroke="${tw}" stroke-width="5" fill="none"/><path d="M${tx} -186 L${tx + 44} -112" stroke="${K}" stroke-width="5"/>`;
  const aft = `<path d="M-350 -66 L-336 10 Q-330 34 -300 36 L0 40 L0 -56 L-240 -56 L-250 -70Z" fill="${hc}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-334 12 L0 14 L0 40 L-300 36 Q-328 34 -334 12Z" fill="#8a3a2a"/>
    ${it.smoke === false || sink >= .9 ? '' : `<g opacity="${1 - sink / .9}">${smokeCol(-246, -190, t, .55, 2, '#4a4a50')}</g>`}
    <rect x="-282" y="-186" width="32" height="90" fill="#c9b98a" stroke="${K}" stroke-width="${SW}"/><rect x="-282" y="-186" width="32" height="16" fill="#1f1f24" stroke="${K}" stroke-width="3"/><rect x="-240" y="-186" width="32" height="90" fill="#c9b98a" stroke="${K}" stroke-width="${SW}"/><rect x="-240" y="-186" width="32" height="16" fill="#1f1f24" stroke="${K}" stroke-width="3"/>
    <rect x="-312" y="-104" width="130" height="50" fill="#d8d2c0" stroke="${K}" stroke-width="${SW}"/>${[-300, -272, -244, -216].map(a => `<rect x="${a}" y="-90" width="16" height="14" fill="${w}"/>`).join('')}
    ${[-150, -90, -30].map(tower).join('')}<path d="M-166 -196 L0 -196" stroke="${K}" stroke-width="12"/><path d="M-166 -196 L0 -196" stroke="${tw}" stroke-width="6"/>
    <path d="M-340 -66 L-340 -124" stroke="${K}" stroke-width="3"/><g transform="translate(-340,-124)">${[0, 1, 2, 3, 4].map(i => `<rect x="${-44 - Math.sin(t * 6 + i) * 2}" y="${i * 6}" width="44" height="6" fill="${i % 2 ? '#f3efe6' : '#b8322a'}"/>`).join('')}<rect x="-20" y="0" width="20" height="16" fill="#2f4a8c"/></g>`;
  const fore = `<path d="M0 -56 L0 40 L290 36 Q320 30 330 0 L352 -84 L268 -84 L262 -56Z" fill="${hc}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M0 14 L326 10 Q318 32 290 36 L0 40Z" fill="#8a3a2a"/>
    ${[30, 90, 150].map(tower).join('')}<path d="M0 -196 L166 -196" stroke="${K}" stroke-width="12"/><path d="M0 -196 L166 -196" stroke="${tw}" stroke-width="6"/>
    <path d="M196 -56 L196 -120 M252 -56 L252 -120 M196 -60 L252 -116" stroke="${K}" stroke-width="7"/><rect x="182" y="-172" width="84" height="56" fill="#d8d2c0" stroke="${K}" stroke-width="${SW}"/><rect x="176" y="-182" width="96" height="12" fill="#8a8272" stroke="${K}" stroke-width="3"/>${[192, 216, 240].map(a => `<rect x="${a}" y="-158" width="16" height="16" fill="${w}"/>`).join('')}<path d="M224 -182 L224 -250 M204 -230 L244 -230" stroke="${K}" stroke-width="5"/>`;
  const nm = it.name ? `<text x="${flip * 130}" y="-14" text-anchor="middle" font-size="34" font-weight="bold" fill="#f3efe6" transform="scale(${flip},1)">${esc(it.name)}</text>` : '';
  let g = `<g transform="translate(${x},${y}) rotate(${roll * flip}) scale(${flip * s},${s})"><g transform="rotate(${-bend} 0 ${it.snap ? 40 : -10})">${aft}</g><g transform="rotate(${bend} 0 ${it.snap ? 40 : -10})">${fore}${nm}</g></g>`;
  if (it.waterY != null) {
    const id = `cw${Math.round(it.x || 640)}_${Math.round(it.waterY)}`;
    g = `<clipPath id="${id}"><rect x="-900" y="-1000" width="3100" height="${it.waterY + 1000}"/></clipPath><g clip-path="url(#${id})">${g}</g>` + (sink > .9 ? '' : `<path d="M${x - 350 * s} ${it.waterY} Q${x} ${it.waterY + 6 + Math.sin(t * 3) * 3} ${x + 350 * s} ${it.waterY}" stroke="#e8f4f8" stroke-width="6" fill="none" opacity=".8"/>`);
  }
  return g;
}

function xsec(it, t, lt) {   // ship's hull seen end-on, floating in a cutaway sea: the ore inside slides as she rolls (roll deg, at, dur); fill 0-1
  const s = it.s || 1, k = ease(clamp((lt - (it.at || 0)) / (it.dur || 3))), x = it.x || 640, y = (it.y || 400) + k * (it.drop || 0), idle = 4 * Math.sin(t * 1.1) * (1 - k), a = (it.roll || 60) * k + idle;
  const ta = Math.tan(clamp(a * .75, -40, 40) * Math.PI / 180), h = 40 - 150 * (it.fill || .45) + 60, L = h + ta * 150, Rr = h - ta * 150;
  const id = `xs${Math.round(x)}`;
  return `<clipPath id="${id}"><path d="M-150 -120 L-150 80 Q-146 116 -110 120 L110 120 Q146 116 150 80 L150 -120Z"/></clipPath><g transform="translate(${x},${y}) rotate(${a}) scale(${s})"><path d="M-170 -130 L-170 90 Q-166 136 -120 140 L120 140 Q166 136 170 90 L170 -130 L120 -130 L120 -116 L-120 -116 L-120 -130Z" fill="#3a3f48" stroke="${K}" stroke-width="6"/><path d="M-150 -116 L-150 80 Q-146 116 -110 120 L110 120 Q146 116 150 80 L150 -116Z" fill="#8a96a0" stroke="${K}" stroke-width="4"/>
   <g clip-path="url(#${id})"><path d="M-160 ${L} L-80 ${L + (Rr - L) * .25 - 12} L-20 ${L + (Rr - L) * .45 + 8} L50 ${L + (Rr - L) * .66 - 10} L160 ${Rr} L160 140 L-160 140Z" fill="#2c2b30" stroke="${K}" stroke-width="5"/></g>
   <path d="M-60 -130 L-24 -280 L24 -280 L60 -130 M-50 -176 L40 -226 M50 -176 L-40 -226" stroke="${K}" stroke-width="12" fill="none"/><path d="M-60 -130 L-24 -280 L24 -280 L60 -130 M-50 -176 L40 -226 M50 -176 L-40 -226" stroke="#b9a878" stroke-width="6" fill="none"/></g>`;
}
const BG = {
  // ---------- 1915 Gallipoli pieces ----------
  trench(v, t) {   // inside a WWI front-line trench: sandbag parapet, timbered earth wall, floor. snow: true; flood: 0-1 water; blankets: true (floor carpet); empty parapet top at y 200
    const key = skyKey(v), night = key === 'night', dim = night || key === 'dusk';
    const E1 = night ? '#4e4a4c' : dim ? '#8a6a4c' : '#a5804e', E2 = night ? '#3e3b40' : dim ? '#74583e' : '#8f6c40', BAG = night ? '#77746c' : dim ? '#b39a74' : '#cdb98c', WD = night ? '#4a3a30' : '#7a5232', FL = night ? '#3a3638' : dim ? '#6a5038' : '#8a6a42';
    let o = skyBg(v, t, 210);
    o += `<path d="M-20 230 L-20 150 L120 168 L260 120 L420 160 L600 132 L760 166 L920 126 L1080 158 L1300 130 L1300 230Z" fill="${v.snow ? '#d8dee2' : night ? '#2a3038' : dim ? '#9a7a5c' : '#b8a06c'}" stroke="${K}" stroke-width="4"/>`;
    o += `<rect x="-20" y="250" width="1320" height="340" fill="${E1}" stroke="${K}" stroke-width="${SW}"/>`;
    o += Array.from({ length: 26 }, (_, i) => `<ellipse cx="${rnd(i) * 1280}" cy="${330 + rnd(i + 40) * 230}" rx="${10 + rnd(i + 3) * 16}" ry="${5 + rnd(i + 5) * 8}" fill="${E2}"/>`).join('');
    for (let r = 0; r < 3; r++) o += Array.from({ length: 15 }, (_, i) => { const x = -50 + i * 96 + (r % 2) * 48, y = 196 + r * 34; return `<rect x="${x}" y="${y}" width="98" height="36" rx="15" fill="${BAG}" stroke="${K}" stroke-width="3.5"/><path d="M${x + 14} ${y + 9} l10 9 l-10 9" stroke="${K}" stroke-width="2" fill="none" opacity=".5"/>`; }).join('');
    o += [110, 430, 850, 1170].map(x => `<rect x="${x - 13}" y="290" width="26" height="300" fill="${WD}" stroke="${K}" stroke-width="${SW}"/>`).join('') + `<rect x="-20" y="430" width="1320" height="18" fill="${WD}" stroke="${K}" stroke-width="3.5"/>`;
    o += `<rect x="-20" y="560" width="1320" height="30" fill="${E2}" stroke="${K}" stroke-width="${SW}"/><rect x="-20" y="590" width="1320" height="150" fill="${FL}" stroke="${K}" stroke-width="${SW}"/>`;
    o += Array.from({ length: 12 }, (_, i) => `<path d="M${i * 120 - 10} 592 L${i * 132 - 70} 740" stroke="${K}" stroke-width="3" opacity=".35"/>`).join('');
    if (v.blankets) o += [[-30, '#8a8478'], [230, '#6f7a6a'], [500, '#9a8468'], [770, '#7a7a86'], [1030, '#8a7a5a']].map(([x, c], i) => `<path d="M${x} ${604 + i % 2 * 8} L${x + 276} ${600 + i % 2 * 10} L${x + 262} 742 L${x - 20} 742Z" fill="${c}" stroke="${K}" stroke-width="3.5"/><path d="M${x + 8} ${626 + i % 2 * 8} L${x + 270} ${622 + i % 2 * 8} M${x + 2} ${640 + i % 2 * 8} L${x + 268} ${636 + i % 2 * 8}" stroke="#c9bca0" stroke-width="5" opacity=".7"/>`).join('');
    if (v.snow) o += `<path d="M-20 206 Q30 176 90 190 Q160 172 230 190 Q310 174 380 192 Q460 172 540 190 Q620 174 700 192 Q790 172 860 190 Q950 174 1030 192 Q1120 172 1200 190 L1300 184 L1300 214 Q640 224 -20 214Z" fill="#f4f9fb" stroke="${K}" stroke-width="3.5"/><path d="M-20 592 Q300 570 640 588 Q980 572 1300 590 L1300 740 L-20 740Z" fill="#eef4f7" stroke="${K}" stroke-width="3.5"/>`;
    if (v.flood) { const y = 600 - 190 * v.flood; o += `<path d="M-20 ${y} q40 ${-8 + 4 * Math.sin(t * 2)} 80 0 ${'t80 0 '.repeat(16)}L1320 740 L-20 740Z" fill="${night ? '#31485a' : '#5f7f8c'}" opacity=".88" stroke="#d6eef8" stroke-width="4"/>`; }
    return o;
  },
  anzac(v, t) {   // Anzac Cove / North Beach looking inland from the sand: the Sphinx, steep yellow gullies, dugout terraces. tents:false, snow, crosses: [x...], trail: true (flour line down to the sea)
    const key = skyKey(v), night = key === 'night', dim = key === 'dusk' || key === 'dawn';
    const A = night ? '#39404e' : dim ? '#b08458' : '#d0ac68', B2 = night ? '#2e3442' : dim ? '#8e6a48' : '#b08c50', G = night ? '#2c3a36' : '#7f8a52', S = night ? '#565a64' : dim ? '#c8a478' : '#e2cc98';
    let o = skyBg(v, t, 330);
    o += `<path d="M-20 470 L-20 250 L60 226 L130 250 L200 190 L262 214 L330 150 L352 92 L384 70 L414 84 L430 140 L470 190 L540 160 L610 196 L690 140 L760 176 L850 120 L930 168 L1020 130 L1110 178 L1200 150 L1300 190 L1300 470Z" fill="${A}" stroke="${K}" stroke-width="4"/>`;
    o += `<path d="M352 100 L366 180 L350 300 M392 80 L396 200 L420 320 M200 200 L230 300 L210 400 M540 168 L520 280 L560 400 M690 148 L712 270 L680 390 M850 130 L838 260 L880 390 M1020 140 L1036 260 L1010 390 M1200 158 L1180 280 L1210 400" stroke="${B2}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    o += `<path d="M-20 560 L-20 400 Q120 350 260 396 Q420 350 600 400 Q780 352 960 398 Q1130 356 1300 396 L1300 560Z" fill="${B2}" stroke="${K}" stroke-width="4"/>`;
    o += Array.from({ length: 22 }, (_, i) => `<ellipse cx="${rnd(i + 2) * 1280}" cy="${410 + rnd(i + 21) * 110}" rx="${16 + rnd(i) * 18}" ry="${8 + rnd(i + 7) * 7}" fill="${G}"/>`).join('');
    if (v.tents !== false) o += [[90, 452], [210, 500], [470, 462], [1010, 462], [1150, 506], [760, 480]].map(([x, y], i) => i % 3 === 2 ? `<path d="M${x - 44} ${y} L${x} ${y - 46} L${x + 44} ${y}Z" fill="${night ? '#8a8a86' : '#efe6cc'}" stroke="${K}" stroke-width="3.5"/><path d="M${x - 9} ${y} L${x} ${y - 26} L${x + 9} ${y}Z" fill="#3a3a3e"/>` : `<rect x="${x - 34}" y="${y - 34}" width="68" height="36" fill="#2c2824" stroke="${K}" stroke-width="3.5"/>${[0, 1, 2].map(k => `<rect x="${x - 46 + k * 31}" y="${y - 50}" width="33" height="17" rx="7" fill="${night ? '#77746c' : '#cdb98c'}" stroke="${K}" stroke-width="2.5"/>`).join('')}`).join('');
    if (v.crosses) o += v.crosses.map((x, i) => `<path d="M${x} ${560 + i % 2 * 14} l0 -70 M${x - 20} ${510 + i % 2 * 14} l40 0" stroke="${K}" stroke-width="15"/><path d="M${x} ${558 + i % 2 * 14} l0 -66 M${x - 17} ${510 + i % 2 * 14} l34 0" stroke="${night ? '#a8a49a' : '#efe6cc'}" stroke-width="8"/>`).join('');
    o += `<path d="M-20 556 Q320 540 640 554 Q960 542 1300 556 L1300 740 L-20 740Z" fill="${S}" stroke="${K}" stroke-width="${SW}"/>`;
    if (v.snow) o += `<path d="M-20 470 Q300 440 640 470 Q980 440 1300 470 L1300 740 L-20 740Z" fill="#eef4f7" opacity=".8"/>`;
    if (v.trail) o += `<path d="M700 420 Q600 450 690 500 Q800 550 640 610 Q560 650 600 740" stroke="#fbf8f0" stroke-width="15" stroke-dasharray="46 15" fill="none" stroke-linecap="round"/>`;
    return o;
  },
  anzacsea(v, t) {   // looking out to sea from Anzac: islands on the horizon, dark ships, a long timber pier. ships: n, pier:false, blankets: true (carpet on the pier), wreckpier: true
    const key = skyKey(v), night = key === 'night', hz = 330, S = night ? '#565a64' : key === 'day' ? '#e2cc98' : '#c8a478', W = night ? '#5a4c40' : '#8a6440';
    let o = skyBg(v, t, hz);
    o += `<path d="M120 ${hz} L210 ${hz - 34} L330 ${hz - 60} L440 ${hz - 40} L560 ${hz - 22} L640 ${hz}Z M780 ${hz} L880 ${hz - 70} L960 ${hz - 110} L1040 ${hz - 74} L1150 ${hz}Z" fill="${night ? '#27324a' : '#8a96a8'}"/>`;
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 44, v.storm || 0, night ? '#5a7290' : '#d6eef8', 6);
    const n = v.ships ?? 3;
    o += Array.from({ length: n }, (_, i) => { const x = 150 + i * (960 / Math.max(1, n - 1 || 1)), y = hz + 26 + (i % 2) * 24, c = night ? '#141a26' : '#4a5058'; return `<path d="M${x - 92} ${y - 16} L${x - 78} ${y + 14} L${x + 76} ${y + 14} L${x + 96} ${y - 22} L${x - 10} ${y - 16}Z M${x - 24} ${y - 16} l0 -22 l54 0 l0 22Z M${x - 4} ${y - 38} l0 -34 l16 0 l0 34Z M${x - 62} ${y - 16} l0 -58 l5 0 l0 58Z M${x + 58} ${y - 18} l0 -60 l5 0 l0 60Z" fill="${c}" stroke="${K}" stroke-width="2.5"/>`; }).join('');
    if (v.pier !== false) { const br = v.wreckpier;
      o += (br ? [0, 2, 5] : [0, 1, 2, 3, 4, 5]).map(i => `<path d="M${300 + i * 10} ${0}" /><rect x="${250 - i * 4 + (i * 62)}" y="${560 - i * 26}" width="16" height="${130 - i * 14}" fill="${W}" stroke="${K}" stroke-width="3.5" ${br ? `transform="rotate(${(i * 23) % 30 - 12} ${250 + i * 58} ${600 - i * 20})"` : ''}/>`).join('');
      if (!br) o += `<path d="M-20 640 L-20 540 L640 400 L690 412 L200 740 L-20 740Z" fill="${W}" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 13 }, (_, i) => { const k = i / 13, k2 = k * k * .3 + k * .7; return `<path d="M${-20 + k2 * 650} ${560 - k2 * 152} L${100 + k2 * 570} ${740 - k2 * 324}" stroke="${K}" stroke-width="3" opacity=".5"/>`; }).join('')}`;
      if (!br && v.blankets) o += [[40, 560, '#8a8478'], [200, 530, '#6f7a6a'], [350, 496, '#9a8468'], [470, 468, '#7a7a86']].map(([x, y, c], i) => { const f = 1 - i * .2; return `<path d="M${x} ${y} L${x + 130 * f} ${y - 28 * f} L${x + 170 * f} ${y + 66 * f} L${x + 34 * f} ${y + 112 * f}Z" fill="${c}" stroke="${K}" stroke-width="3"/>`; }).join('');
      if (br) o += `<g stroke="${K}" stroke-width="4" fill="${W}"><rect x="300" y="560" width="230" height="20" transform="rotate(-18 400 570)"/><rect x="520" y="470" width="200" height="18" transform="rotate(24 600 480)"/><rect x="120" y="590" width="240" height="22" transform="rotate(9 240 600)"/></g>`;
    }
    if (v.beach !== false) o += `<path d="M-20 700 Q300 640 640 622 Q960 606 1300 622 L1300 740 L-20 740Z" fill="${S}" stroke="${K}" stroke-width="${SW}"/>`;
    return o;
  },
  cdeck(v, t) {   // steel deck of a WWI collier: grey plates, hatch covers, coaling towers against the sky; rolls with v.roll (deg)
    const key = skyKey(v), st = v.storm || 0, roll = (v.roll ?? 1) * Math.sin(t * 1.1) + st * 3 * Math.sin(t * 1.2);
    const tw = x => `<path d="M${x - 60} 480 L${x - 26} -30 M${x + 60} 480 L${x + 26} -30 M${x - 54} 400 L${x + 44} 270 M${x + 54} 400 L${x - 44} 270 M${x - 42} 230 L${x + 32} 110 M${x + 42} 230 L${x - 32} 110" stroke="${K}" stroke-width="16"/><path d="M${x - 60} 480 L${x - 26} -30 M${x + 60} 480 L${x + 26} -30 M${x - 54} 400 L${x + 44} 270 M${x + 54} 400 L${x - 44} 270 M${x - 42} 230 L${x + 32} 110 M${x + 42} 230 L${x - 32} 110" stroke="#a8986a" stroke-width="9"/>`;
    return `<g transform="rotate(${roll} 640 360)">${skyBg(v, t, 400)}<rect x="-200" y="400" width="1680" height="400" fill="${SEA[key]}"/>${waves(t, 430, st, '#d6eef8')}</g>
     ${tw(150)}${tw(1130)}<path d="M-20 60 L1300 60" stroke="${K}" stroke-width="22"/><path d="M-20 60 L1300 60" stroke="#a8986a" stroke-width="14"/><path d="M150 60 L420 250 M1130 60 L860 250" stroke="${K}" stroke-width="5"/>
     <rect x="-20" y="480" width="1320" height="260" fill="#5f666c" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 5 }, (_, i) => `<path d="M-20 ${520 + i * 44} L1300 ${520 + i * 44}" stroke="#4c5258" stroke-width="3"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 160 - 20} 480 L${i * 190 - 140} 740" stroke="#4c5258" stroke-width="3"/>`).join('')}
     <path d="M-20 440 L1300 440 M-20 462 L1300 462" stroke="${K}" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 116} 436 L${i * 116} 482" stroke="${K}" stroke-width="6"/>`).join('')}`;
  },
  cbridge(v, t) {   // inside a ship's bridge, 1918: wooden walls, wide windows on the sea, wheel and engine telegraph at the sides
    const key = skyKey(v), st = v.storm || 0, roll = (v.roll ?? 1) * Math.sin(t * 1.1) + st * 2 * Math.sin(t * 1.2);
    let o = `<rect width="1280" height="720" fill="#7a5a3a"/><g transform="rotate(${roll} 640 300)">${`<rect x="-200" y="60" width="1700" height="380" fill="${SKY[key][0]}"/>`}<rect x="-200" y="290" width="1700" height="200" fill="${SEA[key]}"/>${waves(t, 310, st, '#d6eef8')}${key === 'night' ? Array.from({ length: 26 }, (_, i) => `<circle cx="${rnd(i) * 1280}" cy="${110 + rnd(i + 30) * 160}" r="2" fill="#fff"/>`).join('') : ''}</g>`;
    o += `<path d="M-20 -20 L1300 -20 L1300 110 L-20 110Z M-20 420 L1300 420 L1300 580 L-20 580Z" fill="#8a6a44" stroke="${K}" stroke-width="${SW}"/>${[0, 256, 512, 768, 1024, 1280].map(x => `<rect x="${x - 14}" y="100" width="28" height="330" fill="#8a6a44" stroke="${K}" stroke-width="${SW}"/>`).join('')}${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 100} 424 L${i * 100} 578" stroke="#6a4e30" stroke-width="3"/>`).join('')}
     <rect x="-20" y="576" width="1320" height="160" fill="#5a3e26" stroke="${K}" stroke-width="${SW}"/>`;
    o += `<g transform="translate(1120,470)"><rect x="-16" y="0" width="32" height="130" fill="#c9a54a" stroke="${K}" stroke-width="4"/><circle cy="-30" r="52" fill="#c9a54a" stroke="${K}" stroke-width="5"/><circle cy="-30" r="36" fill="#f3efe6" stroke="${K}" stroke-width="3"/><path d="M0 -30 L22 -56" stroke="#b8322a" stroke-width="7"/></g>`;
    o += `<g transform="translate(160,500) rotate(${Math.sin(t * .8) * 12})"><circle r="62" fill="none" stroke="#5a3418" stroke-width="14"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 0 L${Math.cos(i * .785) * 84} ${Math.sin(i * .785) * 84}" stroke="#5a3418" stroke-width="8"/>`).join('')}<circle r="14" fill="#c9a54a" stroke="${K}" stroke-width="3"/></g>`;
    return o;
  },
  pearl(v, t) {   // Pearl Harbor 1941: green Ko'olau ridges, harbor water; ford: Ford Island strip with hangars; shore: sandy foreground; smoke: [x...]
    const key = skyKey(v), hz = v.horizon || 330, night = key === 'night';
    let o = skyBg(v, t, hz);
    o += `<path d="M-20 ${hz} L-20 ${hz - 70} Q80 ${hz - 150} 190 ${hz - 100} Q280 ${hz - 190} 380 ${hz - 120} Q470 ${hz - 200} 580 ${hz - 110} Q700 ${hz - 180} 820 ${hz - 90} Q940 ${hz - 160} 1060 ${hz - 80} Q1180 ${hz - 130} 1300 ${hz - 60} L1300 ${hz}Z" fill="${night ? '#24342a' : '#5d8a56'}" stroke="${K}" stroke-width="4"/>`;
    o += `<path d="M-20 ${hz} L-20 ${hz - 30} Q160 ${hz - 70} 330 ${hz - 40} Q520 ${hz - 80} 700 ${hz - 36} Q900 ${hz - 70} 1100 ${hz - 34} Q1200 ${hz - 50} 1300 ${hz - 30} L1300 ${hz}Z" fill="${night ? '#2c3e30' : '#78a06a'}" stroke="${K}" stroke-width="3"/>`;
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 60, v.storm || 0, '#d6eef8', 6);
    if (v.ford) { const fx0 = v.fordX0 ?? -20, fx1 = v.fordX1 ?? 1300, fy = hz + (v.fordY || 34);
      o += `<path d="M${fx0} ${fy + 22} L${fx0 + 30} ${fy} L${fx1 - 30} ${fy} L${fx1} ${fy + 22}Z" fill="#b9b08a" stroke="${K}" stroke-width="4"/>`;
      o += [fx0 + 140, fx0 + 330].filter(hx => hx < fx1 - 120).map(hx => `<path d="M${hx} ${fy + 2} L${hx} ${fy - 34} Q${hx + 60} ${fy - 62} ${hx + 120} ${fy - 34} L${hx + 120} ${fy + 2}Z" fill="#d8d2bc" stroke="${K}" stroke-width="4"/>`).join('');
      o += [fx0 + 60, fx0 + 520, fx0 + 700, fx0 + 900].filter(px => px < fx1 - 40).map(px => `<path d="M${px} ${fy + 4} Q${px + 6} ${fy - 30} ${px + 2} ${fy - 60}" stroke="#6b4a2a" stroke-width="6" fill="none"/><path d="M${px + 2} ${fy - 60} q-34 4 -44 22 M${px + 2} ${fy - 60} q34 4 44 22 M${px + 2} ${fy - 60} q-20 -18 -40 -16 M${px + 2} ${fy - 60} q22 -18 42 -14" stroke="#3f6a3e" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('');
    }
    if (v.shore) o += `<path d="M-20 ${v.shoreY || 640} Q400 ${(v.shoreY || 640) - 20} 800 ${(v.shoreY || 640) - 6} Q1100 ${(v.shoreY || 640) - 16} 1300 ${(v.shoreY || 640) - 4} L1300 740 L-20 740Z" fill="#d8c48e" stroke="${K}" stroke-width="${SW}"/>`;
    (v.smoke || []).forEach((sx, i) => { o += smokeCol(sx, hz + 70, t, 1.3, i * 3); });
    if (v.glow) o += `<circle cx="${v.glowX || 640}" cy="${hz + 90}" r="${260 + Math.sin(t * 6) * 16}" fill="url(#glow)" opacity=".55"/>`;
    return o;
  },
  harbor(v, t) {   // Stockholm 1628: castle Tre Kronor and spires across the water
    const key = skyKey(v), hz = v.horizon || 410, dim = key === 'night' ? '#3a4458' : '#8a8fa0';
    let o = skyBg(v, t, hz);
    o += `<path d="M-20 ${hz} L-20 ${hz - 30} L80 ${hz - 40} L180 ${hz - 34} L260 ${hz - 50} L360 ${hz - 44} L460 ${hz - 60} L560 ${hz - 50} L700 ${hz - 70} L820 ${hz - 56} L940 ${hz - 48} L1060 ${hz - 62} L1180 ${hz - 40} L1300 ${hz - 46} L1300 ${hz}Z" fill="${dim}" opacity=".8"/>`;
    o += [[300, 120], [620, 150], [1000, 110]].map(([sx, h]) => `<path d="M${sx - 16} ${hz - 40} L${sx - 16} ${hz - h} L${sx} ${hz - h - 60} L${sx + 16} ${hz - h} L${sx + 16} ${hz - 40}Z" fill="${dim}"/>`).join('');
    if (v.castle !== false) o += `<g fill="${dim}" opacity=".95"><rect x="740" y="${hz - 130}" width="160" height="90"/><rect x="800" y="${hz - 210}" width="40" height="90"/><path d="M800 ${hz - 210} L820 ${hz - 270} L840 ${hz - 210}Z"/>${[805, 820, 835].map(cx => `<circle cx="${cx}" cy="${hz - 278}" r="5" fill="#d9b44a"/>`).join('')}</g>`;
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 30, v.storm || 0, '#d6eef8');
    if (v.quay) o += `<rect x="-20" y="600" width="1320" height="140" fill="#8a8478" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 100} 600 L${i * 100} 740" stroke="#6e695f" stroke-width="3"/>`).join('')}<path d="M-20 640 L1300 640" stroke="#6e695f" stroke-width="3"/>`;
    if (v.yard) o += `<rect x="-20" y="560" width="1320" height="180" fill="#9a8460" stroke="${K}" stroke-width="${SW}"/>${[120, 1120].map(cx => `<g>${[0, 1, 2, 3].map(r => `<rect x="${cx - 90 + r * 12}" y="${520 - r * 24}" width="${180 - r * 24}" height="24" rx="10" fill="#b08654" stroke="${K}" stroke-width="3"/>`).join('')}</g>`).join('')}`;
    return o;
  },
  museum(v, t) { return `<rect width="1280" height="720" fill="#1d2228"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 230}" y="0" width="14" height="720" fill="#262c34"/>`).join('')}<rect y="610" width="1280" height="110" fill="#2e343c"/><circle cx="640" cy="200" r="420" fill="url(#lamp)" opacity=".25"/>`; },
  sea(v, t) { const key = skyKey(v), st = v.storm || 0, hz = v.horizon || 430; return skyBg(v, t, hz) + `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 40, st, '#d6eef8'); },
  seaFront(v, t) { const key = skyKey(v); return bigSwell(t, v.storm || 0, v.swellY || 600, SEA[key]); },
  deck(v, t) {   // on a ship's deck, horizon rolling
    const st = v.storm || 0, key = skyKey(v), roll = st * 3 * Math.sin(t * 1.2);
    return `<g transform="rotate(${roll} 640 360)">${skyBg(v, t, 400)}<rect x="-200" y="400" width="1680" height="400" fill="${SEA[key]}"/>${waves(t, 430, st, '#d6eef8')}</g>
     <rect x="-20" y="470" width="1320" height="270" fill="#8a5a34" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 8 }, (_, i) => `<path d="M-20 ${500 + i * 30} L1300 ${500 + i * 30}" stroke="#6b4226" stroke-width="3"/>`).join('')}
     <rect x="-20" y="440" width="1320" height="34" fill="#6b4226" stroke="${K}" stroke-width="${SW}"/><rect x="1000" y="-20" width="34" height="500" fill="#5a3a22" stroke="${K}" stroke-width="${SW}"/>
     <path d="M1017 40 L760 446 M1017 40 L1260 446 M1017 160 L800 446" stroke="#3a2a1a" stroke-width="3"/>`;
  },
  below(v, t) {  // between decks: hammocks, cannon, lantern
    const sw = Math.sin(t * 1.2) * (2 + (v.storm || 0) * 3);
    return `<rect width="1280" height="720" fill="#5a3d26"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${i * 200 - 20}" y="0" width="30" height="720" fill="#4a3020"/>`).join('')}<rect y="0" width="1280" height="60" fill="#3d2818"/>
     <rect y="560" width="1280" height="160" fill="#6b4a2e"/>${[180, 520, 860, 1180].map((x, i) => `<path d="M${x - 120} 90 Q${x} ${170 + sw} ${x + 120} 90" stroke="#e6dcc4" stroke-width="26" fill="none"/>`).join('')}
     <rect x="1020" y="380" width="120" height="80" fill="#2b1a10"/>` ;
  },
  beach(v, t) {  // Deal: shingle beach, sea behind, houses left
    const key = skyKey(v), st = v.storm || 0;
    return skyBg(v, t, 380) + `<rect y="380" width="1280" height="200" fill="${SEA[key]}"/>${waves(t, 410, st, '#d6eef8')}
     ${[0, 1, 2, 3].map(i => `<g><path d="M${i * 120 - 30} 520 L${i * 120 - 30} ${360 - (i % 2) * 30} L${i * 120 + 30} ${320 - (i % 2) * 30} L${i * 120 + 90} ${360 - (i % 2) * 30} L${i * 120 + 90} 520Z" fill="${['#b08a62', '#c49a6c', '#a87c56', '#bd9468'][i]}" stroke="${K}" stroke-width="${SW}"/><rect x="${i * 120 + 10}" y="${400 - (i % 2) * 30}" width="34" height="40" fill="${key.includes('night') ? '#ffd27a' : '#3a3040'}" stroke="${K}" stroke-width="3"/></g>`).join('')}
     <path d="M-20 500 Q640 470 1300 520 L1300 740 L-20 740Z" fill="#a99f8e" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${rnd(i) * 1280}" cy="${520 + rnd(i + 3) * 200}" r="${3 + rnd(i + 1) * 5}" fill="#8f8676"/>`).join('')}`;
  },
  london(v, t) { return skyBg(v, t, 500) + `<path d="M760 420 L760 250 L790 220 L820 250 L820 420 M880 420 L880 250 L910 220 L940 250 L940 420 M760 330 L940 330" fill="#7a7a86" stroke="#55555f" stroke-width="10" opacity=".55"/><rect y="500" width="1280" height="220" fill="#6b6258"/>`; },
  river(v, t) { const key = skyKey(v); return skyBg(v, t, 420) + `<rect y="420" width="1280" height="300" fill="${SEA[key]}"/>${waves(t, 450, v.storm || 0, '#c9dfe8')}<path d="M-20 400 L300 380 L520 400 L800 370 L1300 400 L1300 430 L-20 430Z" fill="#6a6a6e" opacity=".7"/>`; },
  cellar(v, t) { return `<rect width="1280" height="720" fill="#4a4652"/>${[0, 1, 2, 3].map(i => `<path d="M${i * 380 - 100} 720 L${i * 380 - 100} 260 Q${i * 380 + 90} 40 ${i * 380 + 280} 260 L${i * 380 + 280} 720" fill="#5a5664" stroke="#3a3642" stroke-width="10"/>`).join('')}<rect y="580" width="1280" height="140" fill="#3a3640"/>`; },
  room(v, t) {   // bedroom/interior with window; lightning flashes in the window
    const fl = flashAmt(v, t);
    return `<rect width="1280" height="720" fill="${v.wall || '#c8b08a'}"/><rect y="560" width="1280" height="160" fill="#7a5a3a"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${580 + i * 26} L1280 ${580 + i * 26}" stroke="#6a4a2e" stroke-width="2"/>`).join('')}
     <rect x="${v.winX ?? 900}" y="120" width="180" height="230" fill="${fl > 0 ? '#e8f0ff' : (v.time === 'day' ? '#9fd3ee' : '#1c2a44')}" stroke="#5a4030" stroke-width="12"/><path d="M${(v.winX ?? 900) + 90} 120 L${(v.winX ?? 900) + 90} 350 M${v.winX ?? 900} 235 L${(v.winX ?? 900) + 180} 235" stroke="#5a4030" stroke-width="8"/>
     ${v.fireplace ? `<rect x="120" y="360" width="240" height="200" fill="#8a6a4a" stroke="${K}" stroke-width="${SW}"/><rect x="170" y="420" width="140" height="140" fill="#2b1a10"/><circle cx="240" cy="520" r="${50 + Math.sin(t * 9) * 4}" fill="url(#glow)"/>` : ''}`;
  },
  desk(v, t) { return `<rect width="1280" height="720" fill="#8a6a4a"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${60 + i * 200}" y="60" width="150" height="260" fill="#6b4a32" stroke="#4a3020" stroke-width="6"/>`).join('')}${Array.from({ length: 30 }, (_, i) => `<rect x="${70 + (i % 6) * 200 + (i % 5) * 26}" y="${80 + Math.floor(i / 6) * 50}" width="20" height="44" fill="${['#8a2a1a', '#2a4a6a', '#3a5a2a', '#6a4a1a'][i % 4]}"/>`).join('')}
     <rect x="-20" y="520" width="1320" height="220" fill="#5a3a22" stroke="${K}" stroke-width="${SW}"/>`; },
  fields(v, t) { const st = v.storm || 0; return skyBg(v, t, 470) + `<path d="M-20 470 Q320 430 640 460 Q960 490 1300 450 L1300 740 L-20 740Z" fill="#6f9a52" stroke="${K}" stroke-width="${SW}"/><path d="M-20 560 Q640 520 1300 580 L1300 740 L-20 740Z" fill="#5f8a44"/>` + (v.flood ? `<rect y="${600 - v.flood * 140 * ease((v._lt || 0) / 4)}" width="1280" height="400" fill="#5a7f95" opacity=".9"/>${waves(t, 610 - v.flood * 140, st, '#c9dfe8')}` : ''); },
  underwater(v, t) { return `<rect width="1280" height="720" fill="url(#uw)"/>${Array.from({ length: 5 }, (_, i) => `<path d="M${200 + i * 230 + Math.sin(t + i) * 20} 0 L${120 + i * 230} 720 L${200 + i * 230} 720 Z" fill="#fff" opacity=".06"/>`).join('')}
     <path d="M-20 600 Q400 560 800 600 Q1100 630 1300 590 L1300 740 L-20 740Z" fill="#c9b890" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 20 }, (_, i) => { const k = ((t * .15 + rnd(i)) % 1); return `<circle cx="${rnd(i + 3) * 1280 + Math.sin(t * 2 + i) * 8}" cy="${700 - k * 720}" r="${3 + rnd(i) * 5}" fill="none" stroke="#dff4ff" stroke-width="2" opacity=".6"/>`; }).join('')}`; },
  sands(v, t) { const key = skyKey(v); return skyBg(v, t, 400) + `<rect y="400" width="1280" height="320" fill="${SEA[key]}"/>${waves(t, 420, v.storm || 0, '#d6eef8')}<path d="M80 600 Q400 520 760 560 Q1050 590 1240 640 L1240 660 L80 660Z" fill="#d9c99a" stroke="${K}" stroke-width="${SW}"/>`; },
  church(v, t) { return `<rect width="1280" height="720" fill="#d8cdb8"/>${[120, 400, 880, 1160].map(x => `<rect x="${x - 40}" y="0" width="80" height="620" fill="#c4b79e" stroke="#a89878" stroke-width="5"/>`).join('')}<path d="M500 420 L500 160 Q640 40 780 160 L780 420Z" fill="#9fc3e0" stroke="#a89878" stroke-width="10"/><rect y="600" width="1280" height="120" fill="#a8977a"/>`; },
  // ---- 1942 Boston nightclub and friends ----
  club(v, t) {   // main dining room: teal walls, palm columns, cloth ceiling swags, tables, bandstand
    const lit = v.dark ? 0 : 1;
    let o = `<rect width="1280" height="720" fill="#1f4a4f"/><rect y="0" width="1280" height="120" fill="#e6d7b0"/>`;
    o += Array.from({ length: 9 }, (_, i) => `<path d="M${i * 160 - 40} 110 Q${i * 160 + 40} ${170 + Math.sin(t * .8 + i) * 4} ${i * 160 + 120} 110" fill="#3a6aa0" stroke="${K}" stroke-width="3"/>`).join('');
    o += `<rect x="860" y="250" width="380" height="250" fill="#6b2f3a" stroke="${K}" stroke-width="${SW}"/><path d="M860 250 Q1050 300 1240 250" fill="#8a3a48" stroke="${K}" stroke-width="3"/><rect x="840" y="480" width="420" height="40" fill="#c9a050" stroke="${K}" stroke-width="${SW}"/>`;
    o += [120, 700].map(x => `<rect x="${x - 18}" y="120" width="36" height="460" fill="#8a6a3a" stroke="${K}" stroke-width="3"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${x} 140 q${(k - 2) * 50} -10 ${(k - 2) * 90} ${50 + Math.abs(k - 2) * 10}" stroke="#3f8a4a" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}`).join('');
    o += `<rect y="560" width="1280" height="160" fill="#5a3a2a"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${580 + i * 26} L1280 ${580 + i * 26}" stroke="#4a2e20" stroke-width="2"/>`).join('')}`;
    o += [250, 520, 1000].map(x => `<ellipse cx="${x}" cy="560" rx="110" ry="22" fill="#f7f3e8" stroke="${K}" stroke-width="3"/><path d="M${x - 100} 560 L${x - 90} 610 L${x + 90} 610 L${x + 100} 560" fill="#f7f3e8" stroke="${K}" stroke-width="3"/>${lit ? `<circle cx="${x}" cy="530" r="40" fill="url(#lamp)"/>` : ''}<rect x="${x - 8}" y="520" width="16" height="30" fill="#ffd27a" stroke="${K}" stroke-width="2"/>`).join('');
    return o;
  },
  lounge(v, t) {  // the Melody Lounge: low dark basement bar, blue cloth ceiling, bar at right, narrow stairs at left
    let o = `<rect width="1280" height="720" fill="#2a2030"/><rect width="1280" height="90" fill="#24345a"/>`;
    o += Array.from({ length: 8 }, (_, i) => `<path d="M${i * 180 - 40} 80 Q${i * 180 + 50} ${130 + Math.sin(t + i) * 3} ${i * 180 + 140} 80" fill="#2e4470" stroke="${K}" stroke-width="3"/>`).join('');
    o += Array.from({ length: 16 }, (_, i) => `<circle cx="${rnd(i) * 1280}" cy="${20 + rnd(i + 4) * 50}" r="2" fill="#fff6c0" opacity="${.5 + .4 * Math.sin(t * 2 + i)}"/>`).join('');
    o += Array.from({ length: 7 }, (_, i) => `<rect x="${i * 200}" y="90" width="12" height="470" fill="#3a2a30"/>`).join('');
    o += `<path d="M0 560 L0 300 L60 300 L60 340 L110 340 L110 380 L160 380 L160 420 L210 420 L210 560 Z" fill="#4a3a30" stroke="${K}" stroke-width="${SW}"/><path d="M0 300 L200 120" stroke="#8a7a5a" stroke-width="6"/>`;
    o += `<rect x="900" y="200" width="380" height="20" fill="#5a3a22"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${910 + i * 30}" y="${150 + (i % 3) * 6}" width="16" height="${50 - (i % 3) * 6}" rx="4" fill="${['#5a8a4a', '#8a5a2a', '#b8a050', '#4a6a8a'][i % 4]}" stroke="${K}" stroke-width="2"/>`).join('')}`;
    o += `<rect x="860" y="430" width="440" height="40" fill="#7a4a2a" stroke="${K}" stroke-width="${SW}"/><rect x="880" y="470" width="420" height="110" fill="#5a3420" stroke="${K}" stroke-width="${SW}"/>`;
    o += `<rect y="560" width="1280" height="160" fill="#3a2a24"/>`;
    return o;
  },
  foyer(v, t) {   // entrance hall: revolving door in the middle, coat check left, exit sign none
    let o = `<rect width="1280" height="720" fill="#7a5a48"/><rect width="1280" height="70" fill="#e6d7b0"/>`;
    o += `<rect x="40" y="250" width="300" height="310" fill="#5a3a2a" stroke="${K}" stroke-width="${SW}"/><rect x="40" y="250" width="300" height="40" fill="#c9a050" stroke="${K}" stroke-width="3"/><text x="190" y="279" text-anchor="middle" font-size="24" font-weight="bold" fill="#3a2010">CHECKROOM</text>`;
    o += Array.from({ length: 8 }, (_, i) => `<path d="M${70 + i * 34} 310 l0 30 q-14 20 0 60" stroke="${['#3a3a42', '#6b2f3a', '#5a4636', '#2a3a5a'][i % 4]}" stroke-width="22" fill="none"/>`).join('');
    o += `<rect y="560" width="1280" height="160" fill="#6a4a3a"/><path d="M0 560 L1280 560" stroke="${K}" stroke-width="4"/>`;
    return o;
  },
  street(v, t) {  // Piedmont Street at night: brick club front, neon sign
    let o = skyBg(v, t, 300) + `<rect x="0" y="120" width="1280" height="460" fill="#7a3a2a"/>`;
    o += Array.from({ length: 10 }, (_, r) => `<path d="M0 ${150 + r * 44} L1280 ${150 + r * 44}" stroke="#5a2a1e" stroke-width="2"/>`).join('');
    o += [140, 1060].map(x => `<rect x="${x}" y="200" width="110" height="140" fill="${v.fire ? '#ff9a3a' : '#2b3040'}" stroke="${K}" stroke-width="4"/>`).join('');
    o += `<rect x="400" y="150" width="480" height="76" rx="12" fill="#1a1a22" stroke="${K}" stroke-width="4"/><text x="640" y="203" text-anchor="middle" font-size="44" font-weight="bold" fill="#ff5a8a" stroke="#ff9ac0" stroke-width="1.5" opacity="${.85 + .15 * Math.sin(t * 9)}">COCOANUT GROVE</text>`;
    o += `<rect y="580" width="1280" height="140" fill="#3a3a40"/><rect y="572" width="1280" height="14" fill="#8a8a90"/>`;
    if (v.fire) o += `<circle cx="640" cy="420" r="${260 + Math.sin(t * 7) * 20}" fill="url(#glow)" opacity=".55"/>`;
    return o;
  },
  stadium(v, t) { // Fenway Park, afternoon
    let o = skyBg(v, t, 260) + `<path d="M-20 260 L1300 260 L1300 430 L-20 430 Z" fill="#4a5a6a" stroke="${K}" stroke-width="${SW}"/>`;
    o += Array.from({ length: 140 }, (_, i) => `<circle cx="${(i % 35) * 37 + 10 + (Math.floor(i / 35) % 2) * 18}" cy="${280 + Math.floor(i / 35) * 36 + Math.sin(t * 6 + i) * (v.cheer ? 3 : .5)}" r="10" fill="${['#b8322a', '#f3efe6', '#7a1f2a', '#2a3a5a', '#e0b021'][i % 5]}" stroke="${K}" stroke-width="2"/>`).join('');
    o += `<rect y="430" width="1280" height="290" fill="#4f8a3a"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 230 + 60} 430 L${i * 260 - 40} 720" stroke="#f3efe6" stroke-width="5" opacity=".8"/>`).join('')}`;
    return o;
  },
  kitchen(v, t) { // white tiles, stove, walk-in refrigerator
    let o = `<rect width="1280" height="720" fill="#e6e6dc"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 100} 0 L${i * 100} 560" stroke="#c8c8bc" stroke-width="2"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${i * 100} L1280 ${i * 100}" stroke="#c8c8bc" stroke-width="2"/>`).join('')}`;
    o += `<rect x="60" y="380" width="360" height="180" fill="#3a3a40" stroke="${K}" stroke-width="${SW}"/>${[0, 1, 2].map(i => `<circle cx="${130 + i * 110}" cy="380" r="26" fill="#2a2a2e" stroke="${K}" stroke-width="3"/>`).join('')}<rect x="80" y="160" width="320" height="40" fill="#8a8a90" stroke="${K}" stroke-width="3"/>`;
    const op = v.fridgeOpen ? 1 : 0;
    o += `<rect x="840" y="160" width="300" height="400" fill="#b9c0c4" stroke="${K}" stroke-width="${SW}"/><rect x="${op ? 1080 : 860}" y="180" width="${op ? 50 : 260}" height="370" fill="#d4dade" stroke="${K}" stroke-width="4"/>${op ? `<rect x="862" y="182" width="216" height="366" fill="#1d2a32"/>` : `<rect x="1080" y="330" width="26" height="70" rx="6" fill="#6a6a70" stroke="${K}" stroke-width="3"/>`}`;
    o += `<rect y="560" width="1280" height="160" fill="#9a9a8a"/>`;
    return o;
  },
  hospital(v, t) { // ward
    let o = `<rect width="1280" height="720" fill="#cfe0cf"/><rect y="560" width="1280" height="160" fill="#a8a89a"/><rect x="980" y="110" width="200" height="240" fill="${v.time === 'day' ? '#9fd3ee' : '#1c2a44'}" stroke="#5a6a5a" stroke-width="12"/>`;
    return o;
  },
  office(v, t) { // archive / office: filing cabinets
    let o = `<rect width="1280" height="720" fill="#b8a888"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${60 + i * 240}" y="200" width="160" height="360" fill="#6a6a62" stroke="${K}" stroke-width="${SW}"/>${[0, 1, 2].map(k => `<rect x="${80 + i * 240}" y="${220 + k * 110}" width="120" height="90" fill="#7a7a72" stroke="${K}" stroke-width="3"/><rect x="${125 + i * 240}" y="${255 + k * 110}" width="30" height="10" fill="#c9c9c0"/>`).join('')}`).join('')}<rect y="560" width="1280" height="160" fill="#6a5a44"/>`;
    return o;
  },
  forest(v, t) {  // Argonne 1918: grey sky, broken trees, mud, wire
    let o = skyBg(Object.assign({}, v, { time: v.time || 'grey' }), t, 420) + `<path d="M-20 440 Q300 400 640 430 Q980 460 1300 420 L1300 740 L-20 740Z" fill="#6a5a44" stroke="${K}" stroke-width="${SW}"/>`;
    o += [80, 300, 520, 860, 1100, 1220].map((x, i) => `<path d="M${x - 14} 470 L${x - 6} ${200 + i * 20} L${x + 4} ${230 + i * 18} L${x + 14} 470Z" fill="#4a3a2a" stroke="${K}" stroke-width="3"/><path d="M${x} ${300 + i * 10} l${i % 2 ? 40 : -40} -30" stroke="#4a3a2a" stroke-width="7"/>`).join('');
    o += `<path d="M-20 600 Q640 560 1300 610 L1300 740 L-20 740Z" fill="#5a4a36"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 100} 560 l20 -14 l20 14 l20 -14 l20 14" stroke="#3a3a3a" stroke-width="3" fill="none"/>`).join('')}`;
    return o;
  },
  ice(v, t) {     // Weddell Sea pack ice
    let o = skyBg(Object.assign({}, v, { time: v.time || 'grey' }), t, 400) + `<rect y="400" width="1280" height="320" fill="#e9f1f4"/>`;
    o += Array.from({ length: 9 }, (_, i) => `<path d="M${i * 150 - 40} ${430 + (i % 3) * 70} l${60 + rnd(i) * 80} ${(rnd(i + 2) - .5) * 30} l${40 + rnd(i + 1) * 60} ${(rnd(i + 3) - .5) * 30}" stroke="#7a9aa8" stroke-width="4" fill="none"/>`).join('');
    o += `<path d="M-20 420 L180 380 L260 420 L420 360 L520 410 L700 390 L900 350 L1000 405 L1300 370 L1300 430 L-20 430Z" fill="#f7fbfc" stroke="${K}" stroke-width="3"/>`;
    return o;
  },
  engine(v, t) {  // steamer engine room: two boilers with furnace doors; v.fires false = dead; v.flood 0-1 rising water
    const lit = v.fires !== false, fl = v.flood ? v.flood * ease((v._lt || 0) / (v.floodDur || 4)) + (v.flood0 || 0) : (v.flood0 || 0);
    let o = `<rect width="1280" height="720" fill="#2e2a26"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 170}" y="0" width="16" height="720" fill="#3a3530"/>`).join('')}<path d="M-20 90 L1300 90 M-20 120 L1300 120" stroke="#5a4a3a" stroke-width="14"/>`;
    o += [330, 950].map(cx => `<rect x="${cx - 220}" y="230" width="440" height="330" rx="60" fill="#5a4a3e" stroke="${K}" stroke-width="${SW}"/>${[0, 1].map(j => `<rect x="${cx - 150 + j * 170}" y="400" width="130" height="100" rx="10" fill="${lit ? '#ff8a2a' : '#1a1614'}" stroke="${K}" stroke-width="5"/>`).join('')}${lit ? `<circle cx="${cx}" cy="450" r="${200 + Math.sin(t * 9) * 8}" fill="url(#glow)" opacity=".6"/>` : ''}`).join('');
    o += `<rect y="560" width="1280" height="160" fill="#3a3430"/>`;
    if (fl > 0) { const wy = 700 - fl * 420; o += `<rect y="${wy}" width="1280" height="${740 - wy}" fill="#2f5468" opacity=".88"/>${waves(t, wy + 4, 1, '#bfe3f2')}`; }
    return o; },
  saloon(v, t) {  // dining saloon: wood panels, red curtains, swinging lamps
    const sw = Math.sin(t * 1.3) * (v.sway ?? 6);
    return `<rect width="1280" height="720" fill="#7a4e2e"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${30 + i * 180}" y="140" width="140" height="300" fill="#6a4226" stroke="#4a2e1a" stroke-width="6"/>`).join('')}${[240, 640, 1040].map(x => `<circle cx="${x}" cy="250" r="44" fill="${v.time === 'night' ? '#1c2a44' : '#9fc3e0'}" stroke="#d9b44a" stroke-width="8"/><path d="M${x - 70} 160 Q${x - 60} 260 ${x - 80} 380 L${x - 50} 380 Q${x - 40} 260 ${x - 40} 160Z M${x + 70} 160 Q${x + 60} 260 ${x + 80} 380 L${x + 50} 380 Q${x + 40} 260 ${x + 40} 160Z" fill="#9a2a2a" stroke="${K}" stroke-width="3"/>`).join('')}
     <rect y="0" width="1280" height="70" fill="#4a2e1a"/>${[420, 860].map(x => `<g transform="rotate(${sw} ${x} 70)"><path d="M${x} 70 L${x} 150" stroke="${K}" stroke-width="4"/>${lantern(x, 170, t, 1.2)}</g>`).join('')}<rect y="560" width="1280" height="160" fill="#5a3a22"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${580 + i * 26} L1280 ${580 + i * 26}" stroke="#4a2e1a" stroke-width="2"/>`).join('')}`; },
  tropic(v, t) {  // Panama coast: green hills, palms, pier
    const key = skyKey(v);
    return skyBg(v, t, 430) + `<path d="M-20 430 Q200 250 420 360 Q600 220 820 340 Q1040 260 1300 380 L1300 440 L-20 440Z" fill="#4e8a4a" stroke="${K}" stroke-width="${SW}"/><rect y="430" width="1280" height="290" fill="${SEA[key]}"/>${waves(t, 460, v.storm || 0, '#d6eef8')}
     <rect x="-20" y="590" width="1320" height="150" fill="#a8885a" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 100} 590 L${i * 100} 740" stroke="#7a6040" stroke-width="3"/>`).join('')}
     ${[90, 1180].map((x, i) => `<path d="M${x} 600 Q${x + 20} 450 ${x + (i ? -10 : 10)} 300" stroke="#7a5a3a" stroke-width="16" fill="none"/>${[-60, -20, 20, 60].map(a => `<path d="M${x + (i ? -10 : 10)} 300 q${a * 1.6} ${-30 + Math.abs(a) * .3 + Math.sin(t * 2 + a) * 4} ${a * 2.4} ${30 + Math.abs(a) * .6}" stroke="#3e7a3a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join('')}`).join('')}`; },
  carpark(v, t) { // Leicester car park: brick wall, asphalt, white bay lines, optional painted R
    return `<rect width="1280" height="720" fill="#9fc3e0"/><rect y="120" width="1280" height="300" fill="#a0584a" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${150 + i * 28} L1280 ${150 + i * 28}" stroke="#86463a" stroke-width="3"/>`).join('')}${[200, 640, 1080].map(x => `<rect x="${x - 70}" y="200" width="140" height="110" fill="#d8e4ea" stroke="${K}" stroke-width="5"/>`).join('')}
     <path d="M-20 420 L1300 420 L1300 740 L-20 740Z" fill="#55585e" stroke="${K}" stroke-width="${SW}"/>${[120, 420, 860, 1160].map(x => `<path d="M${x} 440 L${x + (x - 640) * .25} 740" stroke="#f3efe6" stroke-width="10"/>`).join('')}
     ${v.R !== false ? `<text x="640" y="640" text-anchor="middle" font-size="150" font-weight="900" fill="#f3efe6" opacity=".92" transform="scale(1,.7)" style="transform-origin:640px 600px">R</text>` : ''}
     ${v.dig ? `<path d="M300 560 L980 560 L940 720 L340 720Z" fill="#7a5a3a" stroke="${K}" stroke-width="${SW}"/><path d="M300 560 L980 560" stroke="#3a2a1a" stroke-width="8"/>` : ''}`; },
  bank(v, t) {    // 1857 New York: stone bank with columns
    return skyBg(v, t, 600) + `<rect x="140" y="140" width="1000" height="470" fill="#d8cdb8" stroke="${K}" stroke-width="${SW}"/><path d="M110 150 L640 40 L1170 150Z" fill="#cfc3aa" stroke="${K}" stroke-width="${SW}"/>${[230, 400, 570, 710, 880, 1050].map(x => `<rect x="${x - 26}" y="190" width="52" height="400" fill="#e8e0cc" stroke="${K}" stroke-width="4"/>`).join('')}<text x="640" y="125" text-anchor="middle" font-size="44" font-weight="bold" fill="#5a4a3a">BANK</text>
     <rect x="-20" y="600" width="1320" height="140" fill="#8a8478" stroke="${K}" stroke-width="${SW}"/>`; },
  island(v, t) {  // Wager Island 1741: grey sky, dark mountains, wet scrub forest, rocky shore; v.mount, v.hut, v.wreck, v.shore
    const key = skyKey(v), st = v.storm || 0, hz = v.horizon || 470;
    let o = skyBg(Object.assign({}, v, { time: v.time || 'grey' }), t, hz);
    o += `<path d="M-20 ${hz} L80 250 L190 330 L300 190 L420 300 L520 230 L640 340 L760 210 L880 310 L1000 170 L1120 290 L1300 220 L1300 ${hz}Z" fill="#5a6470" opacity=".75"/>`;
    o += `<path d="M1000 170 L1040 200 L980 210Z M300 190 L330 215 L275 218Z" fill="#eef2f4" opacity=".7"/>`;
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 25, st, '#d6eef8');
    if (v.wreck) { const wx = v.wreckX || 1020; o += `<g transform="translate(${wx},${hz + 18}) rotate(-8) scale(.45)"><path d="M-210 -10 L-190 60 Q0 90 190 60 L230 -30 L170 -24 L170 -60 L240 -66 L236 -30 Z" fill="#6b3f22" stroke="${K}" stroke-width="7"/><path d="M-110 -10 L-104 -80 M10 -10 L18 -120 L0 -110 M120 -10 L126 -60" stroke="#4a3020" stroke-width="14"/></g>` + `<path d="M${wx - 140} ${hz + 40} l40 -50 l30 30 l40 -60 l50 70 l40 -20 l40 30Z" fill="#2a2c30" stroke="${K}" stroke-width="4"/>`; }
    const gy = v.mount ? 330 : 420;
    o += `<path d="M-20 ${gy + 60} Q160 ${gy - 40} 360 ${gy + 20} Q520 ${gy + 70} 700 ${gy + 120} L700 740 L-20 740Z" fill="#3e5a3a" stroke="${K}" stroke-width="${SW}"/>`;
    if (v.mount) o += `<path d="M-20 520 L120 220 Q200 150 280 210 L470 520Z" fill="#4a5a44" stroke="${K}" stroke-width="${SW}"/><path d="M120 220 Q200 150 280 210 L250 250 L200 220 L150 250Z" fill="#e8eef0" stroke="${K}" stroke-width="3"/>`;
    o += Array.from({ length: 16 }, (_, i) => { const x = rnd(i + 40) * 640 - 20, y = gy + 40 + rnd(i + 41) * 160; return `<circle cx="${x}" cy="${y}" r="${30 + rnd(i) * 26}" fill="${['#2f4a2e', '#38563a', '#2a4030'][i % 3]}" stroke="${K}" stroke-width="3"/>`; }).join('');
    o += `<path d="M-20 600 Q300 560 640 590 Q980 620 1300 580 L1300 740 L-20 740Z" fill="#6a6660" stroke="${K}" stroke-width="${SW}"/>` + Array.from({ length: 40 }, (_, i) => `<ellipse cx="${rnd(i) * 1280}" cy="${610 + rnd(i + 3) * 110}" rx="${10 + rnd(i + 1) * 18}" ry="${6 + rnd(i + 2) * 8}" fill="#4f4c48"/>`).join('');
    if (v.hut) { const hx = v.hutX || 1000; o += `<g transform="translate(${hx},600)"><path d="M-150 0 L0 -170 L150 0Z" fill="#d8ccb0" stroke="${K}" stroke-width="${SW}"/><path d="M-150 0 L0 -170 L150 0" stroke="#8a6a44" stroke-width="10" fill="none"/><path d="M0 -170 L-20 -200 M0 -170 L20 -200" stroke="#6b4a2a" stroke-width="8"/><path d="M-40 0 L0 -80 L40 0Z" fill="#3a2e24"/>${[-90, -45, 45, 90].map(a => `<path d="M${a} -2 L${a * .2} -150" stroke="#b8a888" stroke-width="3"/>`).join('')}</g>`; }
    return o;
  },
  wagersea(v, t) { // rocky lee shore seen from the deck at night/dawn: breakers on black rocks
    const key = skyKey(v), st = v.storm || 0, hz = 400;
    let o = skyBg(v, t, hz) + `<path d="M-20 ${hz} L100 300 L220 360 L380 260 L520 340 L700 280 L860 350 L1000 250 L1160 330 L1300 290 L1300 ${hz}Z" fill="#3e4650" opacity=".85"/>`;
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 30, st, '#d6eef8');
    return o;
  },
  airfield(v, t) {  // NAS Fort Lauderdale 1945: hangar, control tower, palms, runway
    const hz = 470; let o = skyBg(v, t, hz);
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="#cdbf8e"/><rect y="560" width="1280" height="90" fill="#8a8a86"/><path d="M0 605 L1280 605" stroke="#f3efe6" stroke-width="6" stroke-dasharray="60 40"/>`;
    o += `<g stroke="${K}" stroke-width="${SW}"><path d="M40 ${hz} L40 330 Q240 220 440 330 L440 ${hz}Z" fill="#9aa0a4"/><rect x="150" y="380" width="180" height="${hz - 380}" fill="#4a4e52"/></g><text x="240" y="355" text-anchor="middle" font-size="22" font-weight="bold" fill="#1d2f4f">${esc(v.label || 'NAS FORT LAUDERDALE')}</text>`;
    o += `<g stroke="${K}" stroke-width="${SW}"><rect x="1000" y="300" width="60" height="${hz - 300}" fill="#e6dcc4"/><rect x="975" y="250" width="110" height="60" fill="#bfe3f2"/><path d="M965 250 L1095 250 L1080 232 L980 232Z" fill="#6b6258"/></g>`;
    o += [560, 640, 1180].map((px, i) => `<g transform="translate(${px},${hz})"><path d="M-6 0 Q-2 -90 6 -170" stroke="#7a5a3a" stroke-width="12" fill="none"/>${[-2, -1, 0, 1, 2].map(k2 => `<path d="M6 -170 q${k2 * 34} -26 ${k2 * 66} ${8 + Math.abs(k2) * 20}" stroke="#3f8a4a" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('');
    return o;
  },
  cockpit(v, t) {   // inside an Avenger cockpit, looking forward: sea + sky through the canopy, panel below
    const key = skyKey(v), st = v.storm || 0, hz = v.horizon || 360, tilt = (v.tilt || 0) * Math.sin(t * .7) + st * 2 * Math.sin(t * 1.3);
    let o = `<g transform="rotate(${tilt} 640 ${hz})">${skyBg(v, t, hz)}<rect x="-300" y="${hz}" width="1900" height="900" fill="${SEA[key]}"/>${waves(t, hz + 30, st, '#d6eef8')}${(v.isles || []).map(([ix, iw]) => `<path d="M${ix - iw} ${hz + 26} Q${ix} ${hz + 6} ${ix + iw} ${hz + 26}Z" fill="#c9b88a" stroke="${K}" stroke-width="3"/><path d="M${ix - iw * .5} ${hz + 18} Q${ix} ${hz + 2} ${ix + iw * .4} ${hz + 16}" fill="#4e8a4a"/>`).join('')}</g>`;
    o += `<g stroke="${K}" stroke-width="${SW}"><path d="M-20 -20 L300 -20 L230 470 L-20 470Z M1300 -20 L980 -20 L1050 470 L1300 470Z" fill="#3a4446"/><path d="M300 -20 L980 -20 L960 40 L320 40Z" fill="#3a4446"/><path d="M640 40 L640 470" stroke="#3a4446" stroke-width="16"/>`;
    o += `<path d="M-20 450 Q640 400 1300 450 L1300 740 L-20 740Z" fill="#2c3234"/></g>`;
    o += [[200, 560], [400, 590], [880, 590], [1080, 560]].map(([gx, gy], i) => `<circle cx="${gx}" cy="${gy}" r="58" fill="#1d2124" stroke="${K}" stroke-width="5"/><circle cx="${gx}" cy="${gy}" r="46" fill="#111"/><path d="M${gx} ${gy} L${gx + 38 * Math.cos(t * (i + 1) * .3 + i)} ${gy + 38 * Math.sin(t * (i + 1) * .3 + i)}" stroke="#f3efe6" stroke-width="4"/>`).join('');
    return o;
  },
  radio(v, t) {     // radio / operations room: green walls, chart of Florida, radio racks, desk
    let o = `<rect width="1280" height="720" fill="#7a8a78"/><rect y="560" width="1280" height="160" fill="#5a4a3a"/><rect y="540" width="1280" height="30" fill="#6b4226" stroke="${K}" stroke-width="${SW}"/>`;
    o += `<g stroke="${K}" stroke-width="${SW}"><rect x="460" y="80" width="360" height="300" fill="#e8dcb8"/><path d="M560 120 L600 110 L640 200 L690 300 L680 350 L650 330 L610 250 L570 160Z" fill="#c9b88a" stroke-width="3"/>${[[740, 260], [770, 300], [720, 320]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="14" ry="8" fill="#c9b88a" stroke-width="2.5"/>`).join('')}</g>`;
    o += [80, 1000].map(rx => `<g stroke="${K}" stroke-width="${SW}"><rect x="${rx}" y="120" width="200" height="420" fill="#4a5048"/>${[0, 1, 2].map(r => `<rect x="${rx + 20}" y="${150 + r * 130}" width="160" height="100" fill="#3a3f3a" stroke-width="3"/><circle cx="${rx + 60}" cy="${200 + r * 130}" r="18" fill="#2a2a2a" stroke-width="3"/><circle cx="${rx + 140}" cy="${185 + r * 130}" r="9" fill="${(Math.sin(t * 5 + r + rx) > 0) ? '#ffb02e' : '#7a5a2a'}" stroke-width="2"/>`).join('')}</g>`).join('');
    return o;
  },
  andes(v, t) {     // snowy Andes peaks and a glacier
    const hz = 520; let o = skyBg(v, t, hz);
    o += `<g stroke="${K}" stroke-width="${SW}"><path d="M-20 ${hz} L120 260 L260 380 L420 170 L560 330 L700 120 L860 300 L1000 200 L1160 340 L1300 240 L1300 ${hz}Z" fill="#6a6f7a"/>`
      + `<path d="M380 230 L420 170 L470 230 L440 220 L420 240Z M660 180 L700 120 L750 190 L720 175 L700 200Z M960 250 L1000 200 L1040 260 L1010 245Z" fill="#f3f6f8" stroke-width="3"/>`
      + `<path d="M-20 720 L-20 ${hz} Q300 470 560 560 Q800 520 1300 ${hz} L1300 720Z" fill="#e8eef2"/><path d="M420 720 Q520 600 700 560 Q860 600 900 720Z" fill="#cfe0ea"/></g>`
      + [0, 1, 2, 3].map(i => `<path d="M${500 + i * 90} 700 q30 -60 70 -80" stroke="#9ab8c8" stroke-width="4" fill="none"/>`).join('');
    return o;
  },
  halifax(v, t) {   // Halifax Narrows, 1917: Dartmouth hills across the water, wooden houses on the near slope (ruin, snow, fire)
    const key = skyKey(v), hz = v.horizon || 300, snow = v.snow, ruin = v.ruin;
    let o = skyBg(v, t, hz);
    o += `<path d="M-20 ${hz + 10} Q200 ${hz - 60} 420 ${hz - 30} Q700 ${hz - 80} 960 ${hz - 40} Q1150 ${hz - 70} 1300 ${hz - 30} L1300 ${hz + 20} L-20 ${hz + 20}Z" fill="${snow ? '#dfe6ea' : key === 'night' ? '#2a3a3a' : '#6f8a62'}" stroke="${K}" stroke-width="4"/>`;
    if (v.far !== false) o += [180, 330, 760, 900, 1100].map((hx, i) => `<rect x="${hx}" y="${hz - 28 - (i % 2) * 10}" width="34" height="26" fill="${ruin ? '#6a6460' : '#e6dcc4'}" opacity=".85"/>`).join('');
    o += `<rect y="${hz + 20}" width="1280" height="${480 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 50, v.storm || 0, '#d6eef8', 5);
    if (v.piers !== false) o += [120, 520, 980].map(px => `<rect x="${px}" y="470" width="150" height="26" fill="#7a5a3a" stroke="${K}" stroke-width="4"/>${[0, 50, 100, 140].map(q => `<rect x="${px + q}" y="494" width="10" height="24" fill="#5a4028"/>`).join('')}`).join('');
    o += `<path d="M-20 505 L1300 505 L1300 740 L-20 740Z" fill="${snow ? '#eef2f4' : '#8a8a72'}" stroke="${K}" stroke-width="${SW}"/>`;
    if (v.houses !== false) {
      const cols = ['#c8503a', '#e2d2a6', '#6a8aaa', '#d8b04a', '#7a9a6a', '#b8b0a0', '#a85a6a', '#e6dcc4', '#5a7a8a'];
      o += Array.from({ length: 9 }, (_, i) => {
        const hx = -30 + i * 150, hy = 640 + (i % 2) * 8, w = 110, h = 70 + (i % 3) * 12, c = cols[i];
        if (ruin) return `<path d="M${hx} ${hy} L${hx} ${hy - h * .5} L${hx + 20} ${hy - h * .7} L${hx + 40} ${hy - h * .45} L${hx + 70} ${hy - h * .8} L${hx + 90} ${hy - h * .4} L${hx + w} ${hy - h * .55} L${hx + w} ${hy}Z" fill="${snow ? '#cfd4d6' : '#6a5e52'}" stroke="${K}" stroke-width="4"/><path d="M${hx + 14} ${hy - 6} L${hx + 50} ${hy - 30} M${hx + 60} ${hy - 4} L${hx + 108} ${hy - 26}" stroke="#4a3a2a" stroke-width="8"/>`;
        return `<rect x="${hx}" y="${hy - h}" width="${w}" height="${h}" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M${hx - 10} ${hy - h} L${hx + w / 2} ${hy - h - 50} L${hx + w + 10} ${hy - h}Z" fill="${snow ? '#f3f6f8' : '#4a3e3a'}" stroke="${K}" stroke-width="4"/>`
          + [0, 1].map(j => `<rect x="${hx + 18 + j * 52}" y="${hy - h + 18}" width="32" height="30" fill="${v.time === 'night' ? '#ffd27a' : '#bfe3f2'}" stroke="${K}" stroke-width="3"/>`).join('') + `<rect x="${hx + 46}" y="${hy - 44}" width="28" height="44" fill="#4a3428" stroke="${K}" stroke-width="3"/>`;
      }).join('');
      if (ruin) o += Array.from({ length: 5 }, (_, i) => { const k = (t * .18 + i / 5) % 1; return `<circle cx="${120 + i * 260 + Math.sin(t * .7 + i) * 30}" cy="${520 - k * 260}" r="${20 + k * 60}" fill="#5a5a5e" opacity="${.45 * (1 - k)}"/>`; }).join('');
    }
    if (v.fire) o += `<circle cx="${v.fireX || 640}" cy="480" r="${300 + Math.sin(t * 7) * 20}" fill="url(#glow)" opacity=".5"/>`;
    return o;
  },
  depot(v, t) {   // railway dispatcher's office: wooden walls, big window on the harbour (smoke column if v.smoke)
    let o = `<rect width="1280" height="720" fill="#b08a5a"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 84} 0 L${i * 84} 720" stroke="#9a764a" stroke-width="3"/>`).join('')}`;
    o += `<rect x="700" y="90" width="460" height="300" fill="${v.time === 'night' ? '#1c2a44' : '#bfe3f2'}" stroke="#5a3a22" stroke-width="16"/>`;
    o += `<rect x="708" y="300" width="444" height="82" fill="#3a8fbf"/><path d="M708 300 Q860 270 1000 290 Q1080 280 1152 296 L1152 304 L708 304Z" fill="#6f8a62"/>`;
    if (v.smoke) o += `<circle cx="930" cy="320" r="${60 + Math.sin(t * 6) * 6}" fill="url(#glow)"/>` + Array.from({ length: 7 }, (_, i) => { const k = (t * .25 + i / 7) % 1; return `<circle cx="${930 - k * 40}" cy="${310 - k * 220}" r="${16 + k * 50}" fill="#2a2a2e" opacity="${.8 * (1 - k * .7)}"/>`; }).join('');
    o += `<path d="M930 90 L930 390 M700 240 L1160 240" stroke="#5a3a22" stroke-width="10"/>`;
    o += `<rect x="40" y="130" width="300" height="200" fill="#e6dcc4" stroke="${K}" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<path d="M60 ${160 + i * 28} L${300 - (i % 3) * 30} ${160 + i * 28}" stroke="#8a7a62" stroke-width="5"/>`).join('')}<text x="190" y="152" text-anchor="middle" font-size="20" font-weight="bold" fill="#3a2a1a">TRAIN ORDERS</text>`;
    o += `<rect y="560" width="1280" height="160" fill="#6b4a2e" stroke="${K}" stroke-width="${SW}"/>`;
    return o;
  },
  strait(v, t) {   // Sunda Strait 1883: sea, far hills of Sumatra/Java; v.coast = sandy Java shore in front with palms; v.huts = stilt houses; v.ashsky 0-1 darkens the sky
    const key = skyKey(v), hz = v.horizon || 440;
    let o = skyBg(v, t, hz);
    o += `<path d="M-20 ${hz} L-20 ${hz - 26} Q120 ${hz - 50} 260 ${hz - 30} Q360 ${hz - 44} 460 ${hz - 22} L460 ${hz}Z M900 ${hz} L900 ${hz - 18} Q1040 ${hz - 50} 1160 ${hz - 34} Q1240 ${hz - 44} 1300 ${hz - 30} L1300 ${hz}Z" fill="${key === 'night' ? '#2a3a4e' : '#7a9a8a'}" opacity=".9"/>`;
    o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 40, v.storm || 0, '#d6eef8', 6);
    if (v.ashsky) o += `<rect width="1280" height="${hz}" fill="#2a2426" opacity="${v.ashsky}"/>`;
    if (v.coast) { const cy = v.coastY || 600;
      o += `<path d="M-20 ${cy} Q300 ${cy - 16} 640 ${cy - 4} Q960 ${cy + 8} 1300 ${cy - 10} L1300 740 L-20 740Z" fill="#d8c48e" stroke="${K}" stroke-width="${SW}"/>`;
      (v.palms || [80, 1190]).forEach((x, i) => { const tx = x + (i % 2 ? -10 : 10);
        o += `<path d="M${x} ${cy + 10} Q${x + 20} ${cy - 150} ${tx} ${cy - 300}" stroke="#7a5a3a" stroke-width="16" fill="none"/>` + [-60, -20, 20, 60].map(a => `<path d="M${tx} ${cy - 300} q${a * 1.6} ${-30 + Math.abs(a) * .3 + Math.sin(t * 2 + a) * 4} ${a * 2.4} ${30 + Math.abs(a) * .6}" stroke="#3e7a3a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join(''); });
    }
    if (v.huts) v.huts.forEach(([hx, hy, hs]) => { o += `<g transform="translate(${hx},${hy}) scale(${hs || 1})" stroke="${K}" stroke-width="4"><path d="M-60 0 L-60 -50 M60 0 L60 -50 M0 0 L0 -50" stroke-width="7"/><rect x="-80" y="-110" width="160" height="60" fill="#b08a5a"/><path d="M-100 -106 L0 -170 L100 -106Z" fill="#8a6a3a"/><rect x="-20" y="-96" width="34" height="46" fill="#5a3a22"/></g>`; });
    return o;
  },
  maine(v, t) {   // Maine coast in winter, 1944: far island hills, bay, snowy rocky shore with pines. road: snowy road in front (no bay); prints: [x0,y0,x1,y1] footprints (printsAt); house: x of a lit farmhouse
    const key = skyKey(v), hz = v.horizon || 360, night = key === 'night' || key === 'stormnight';
    let o = skyBg(v, t, hz);
    o += `<path d="M-20 ${hz} L-20 ${hz - 30} Q160 ${hz - 120} 330 ${hz - 70} Q480 ${hz - 140} 640 ${hz - 60} Q820 ${hz - 100} 960 ${hz - 40} Q1120 ${hz - 70} 1300 ${hz - 30} L1300 ${hz}Z" fill="${night ? '#24324a' : '#6f7f8f'}" stroke="${K}" stroke-width="4"/>`;
    if (v.road) {
      o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${night ? '#c8d0dc' : '#eef2f4'}"/>`;
      o += Array.from({ length: 11 }, (_, i) => { const px = -40 + i * 132 + (i % 2) * 30, ph = 170 + rnd(i) * 90, py = hz + 70; return `<path d="M${px} ${py - ph} L${px - 52} ${py} L${px + 52} ${py}Z" fill="${night ? '#1e3a2e' : '#2f5a44'}" stroke="${K}" stroke-width="4"/><path d="M${px - 30} ${py - ph * .45} L${px} ${py - ph * .62} L${px + 30} ${py - ph * .45}" stroke="#f3f6f8" stroke-width="7" fill="none"/>`; }).join('');
      o += `<path d="M-20 560 L1300 540 L1300 660 L-20 680Z" fill="${night ? '#9aa4b0' : '#d6dde2'}" stroke="${K}" stroke-width="${SW}"/><path d="M-20 600 L1300 582 M-20 640 L1300 622" stroke="${night ? '#7a8490' : '#b8c0c8'}" stroke-width="6" stroke-dasharray="30 20"/>`;
    } else {
      o += `<rect y="${hz}" width="1280" height="${720 - hz}" fill="${SEA[key]}"/>` + waves(t, hz + 40, v.storm || 0, '#d6eef8', 5);
      const sy = v.shoreY || 560;
      o += `<path d="M-20 ${sy} Q200 ${sy - 30} 420 ${sy - 10} Q560 ${sy - 60} 760 ${sy - 90} Q980 ${sy - 130} 1300 ${sy - 140} L1300 740 L-20 740Z" fill="${night ? '#c8d0dc' : '#eef2f4'}" stroke="${K}" stroke-width="${SW}"/>`;
      o += [[380, sy - 4, 60], [560, sy - 40, 46], [250, sy - 14, 40]].map(([rx, ry, rr]) => `<path d="M${rx - rr} ${ry + 10} Q${rx - rr * .7} ${ry - rr * .8} ${rx} ${ry - rr * .7} Q${rx + rr * .8} ${ry - rr * .6} ${rx + rr} ${ry + 10}Z" fill="#6a6a70" stroke="${K}" stroke-width="4"/><path d="M${rx - rr * .5} ${ry - rr * .55} Q${rx} ${ry - rr * .8} ${rx + rr * .5} ${ry - rr * .5}" stroke="#f3f6f8" stroke-width="8" fill="none"/>`).join('');
      if (v.pines !== false) o += Array.from({ length: 6 }, (_, i) => { const px = 840 + i * 80 + (i % 2) * 20, py = sy - 100 - i * 8, ph = 160 + rnd(i + 4) * 80; return `<path d="M${px} ${py - ph} L${px - 46} ${py} L${px + 46} ${py}Z" fill="${night ? '#1e3a2e' : '#2f5a44'}" stroke="${K}" stroke-width="4"/><path d="M${px - 26} ${py - ph * .45} L${px} ${py - ph * .62} L${px + 26} ${py - ph * .45}" stroke="#f3f6f8" stroke-width="7" fill="none"/>`; }).join('');
    }
    if (v.house != null) { const hx = v.house, hy = v.road ? hz + 80 : (v.shoreY || 560) - 110; o += `<g stroke="${K}" stroke-width="4"><rect x="${hx - 70}" y="${hy - 80}" width="140" height="80" fill="#e6dcc4"/><path d="M${hx - 86} ${hy - 80} L${hx} ${hy - 140} L${hx + 86} ${hy - 80}Z" fill="#f3f6f8"/><rect x="${hx - 46}" y="${hy - 60}" width="30" height="28" fill="${night ? '#ffd27a' : '#bfe3f2'}"/><rect x="${hx + 16}" y="${hy - 60}" width="30" height="28" fill="${night ? '#ffd27a' : '#bfe3f2'}"/></g>`; }
    if (v.prints) { const [x0, y0, x1, y1] = v.prints, k = v.printsAt == null ? 1 : ease(clamp(((v._lt ?? t) - v.printsAt) / 3)), n = 16;
      for (let i = 0; i < n * k; i++) { const q = i / (n - 1), px = x0 + (x1 - x0) * q + (i % 2 ? 10 : -10), py = y0 + (y1 - y0) * q; o += `<ellipse cx="${px}" cy="${py}" rx="${9 + q * 5}" ry="${5 + q * 3}" fill="#7a8a9a" opacity=".85"/>`; } }
    return o;
  },
  black(v, t) { return `<rect width="1280" height="720" fill="${v.color || '#0c0f14'}"/>`; },
  plain(v, t) { return `<rect width="1280" height="720" fill="${v.color || '#e9e2d0'}"/>`; },
};
function flashAmt(v, t) {
  if (!(v.fx || []).includes('lightning')) return 0;
  const p = (t + 0.37) % 4.3; return p < .09 ? 1 : p > .18 && p < .24 ? .6 : 0;
}

// ---------- items dispatcher ----------
function items(v, t, lt) {
  const st = v.storm || 0, wind = INDOOR.includes(v.bg) ? 0 : (v.fx || []).includes('wind') ? 1 : st >= 2 ? .6 : 0;
  return (v.items || []).map(it => {
    const ilt = lt - (it.from || 0);
    if (it.from != null && ilt < 0) return '';
    if (it.until != null && lt > it.until) return '';
    switch (it.k) {
      case 'p': return person(it, t, ilt, wind);
      case 'ship': return ship(it, t, ilt, st);
      case 'boat': return boat(it, t, ilt, st);
      case 'roofs': return chimneyRow(it, t, ilt, st);
      case 'tree': return tree(it, t, ilt, st);
      case 'windmill': return windmill(it, t, ilt, st);
      case 'lighthouse': return lighthouse(it, t, ilt, st);
      case 'bed': return bed(it, t, ilt);
      case 'paper': return paper(it, t, ilt);
      case 'text': return bigText(it, t, ilt);
      case 'count': return counter(it, t, ilt);
      case 'gauge': return gauge(it, t, ilt);
      case 'rope': return rope(it, t, ilt);
      case 'cannon': return cannon(it);
      case 'lantern': return lantern(it.x, it.y, t, it.s || 1);
      case 'candle': return candle(it.x, it.y, t, it.s || 1);
      case 'table': return `<rect x="${it.x - (it.w || 300) / 2}" y="${it.y}" width="${it.w || 300}" height="24" fill="#6b4226" stroke="${K}" stroke-width="${SW}"/><rect x="${it.x - (it.w || 300) / 2 + 20}" y="${it.y + 24}" width="18" height="${560 - it.y}" fill="#6b4226" stroke="${K}" stroke-width="3"/><rect x="${it.x + (it.w || 300) / 2 - 38}" y="${it.y + 24}" width="18" height="${560 - it.y}" fill="#6b4226" stroke="${K}" stroke-width="3"/>`;
      case 'wave': { const k = ease((ilt) / (it.dur || 1.4)); const x = -700 + k * 2200; return k > 0 && k < 1 ? `<path d="M${x - 900} 760 L${x - 900} 300 Q${x - 300} 180 ${x} 260 Q${x + 120} 300 ${x + 60} 380 Q${x + 160} 420 ${x + 200} 760Z" fill="#2c5e7a" stroke="${K}" stroke-width="5" opacity=".95"/><path d="M${x - 200} 250 Q${x} 220 ${x + 40} 300" stroke="#fff" stroke-width="10" fill="none"/>` : ''; }
      case 'debris': return Array.from({ length: it.n || 10 }, (_, i) => { const k = ((t * (.5 + rnd(i) * .5) + rnd(i + 5)) % 1); return `<rect x="${-80 + k * 1440}" y="${(it.y || 200) + rnd(i + 2) * (it.h || 300) + Math.sin(t * 5 + i) * 30}" width="${18 + rnd(i) * 20}" height="${8 + rnd(i + 1) * 8}" fill="${['#8a4436', '#3b3b45', '#6b4226'][i % 3]}" stroke="${K}" stroke-width="2" transform="rotate(${t * 400 * rnd(i)} ${-80 + k * 1440} ${(it.y || 200) + rnd(i + 2) * (it.h || 300)})"/>`; }).join('');
      case 'flag': return `<g transform="translate(${it.x},${it.y})"><path d="M0 0 L0 -180" stroke="${K}" stroke-width="6"/><path d="M0 -180 Q40 ${-190 + Math.sin(t * 6) * 10} 90 -175 L90 -125 Q40 ${-140 + Math.sin(t * 6) * 10} 0 -130Z" fill="${it.c || '#b8322a'}" stroke="${K}" stroke-width="3"/></g>`;
      case 'palm': return palm(it, t, ilt);
      case 'flames': return flames(it, t, ilt);
      case 'revdoor': return revdoor(it, t, ilt);
      case 'door': return door(it, t, ilt);
      case 'bulb': return bulb(it, t, ilt);
      case 'match': return match(it, t, ilt);
      case 'pigeon': return pigeon(it, t, ilt);
      case 'car': return car(it, t, ilt);
      case 'piano': return piano(it);
      case 'wreck': return wreck(it, t, ilt);
      case 'rocks': { const x = it.x || 640, y = it.y || 600, s2 = it.s || 1, n = it.n || 5;
        let o = ''; for (let i = 0; i < n; i++) { const rx = (i - (n - 1) / 2) * 90 + (rnd(i + 7) - .5) * 30, h = 60 + rnd(i + 3) * 90; o += `<path d="M${rx - 55} 20 L${rx - 25} ${-h} L${rx + 5} ${-h * .7} L${rx + 30} ${-h - 10} L${rx + 60} 20Z" fill="#2a2c30" stroke="${K}" stroke-width="4"/>`; }
        const fo = Array.from({ length: 6 }, (_, i) => { const k = (t * .8 + i / 6) % 1; return `<ellipse cx="${(i - 2.5) * 80 + Math.sin(i) * 20}" cy="${10 - k * 50}" rx="${20 + k * 40}" ry="${6 + k * 8}" fill="#f4f8fa" opacity="${.85 * (1 - k)}"/>`; }).join('');
        return `<g transform="translate(${x},${y}) scale(${s2})">${o}${it.foam !== false ? fo : ''}</g>`; }
      case 'canoe': { const x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 6)), y = (it.y || 600) + Math.sin(t * 2 + (it.x || 0)) * 5, s2 = it.s || 1, f = Math.sin(t * 17) * 3;
        return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s2},${s2})"><path d="M-170 -24 Q0 36 170 -24 L150 10 Q0 50 -150 10Z" fill="#8a6a44" stroke="${K}" stroke-width="${SW}"/><path d="M-160 -16 Q0 34 160 -16" stroke="#5a4028" stroke-width="4" fill="none"/>` + (it.fire !== false ? `<circle cx="0" cy="-18" r="40" fill="url(#glow)" opacity=".8"/><path d="M-10 -6 Q${-14 + f} -30 0 ${-46 + f} Q${14 + f} -30 10 -6Z" fill="#ffb02e" stroke="#e07a10" stroke-width="2"/><path d="M0 -50 q-10 -30 6 -60" stroke="#8a8a90" stroke-width="6" fill="none" opacity=".5"/>` : '') + `</g>`; }
      case 'campfire': { const x = it.x || 640, y = it.y || 620, s2 = it.s || 1, f = Math.sin(t * 15) * 4, on = it.out == null || lt < it.out;
        return `<g transform="translate(${x},${y}) scale(${s2})">${on ? `<circle cy="-30" r="110" fill="url(#glow)" opacity=".7"/>` : ''}<path d="M-50 0 L50 -16 M-50 -16 L50 0" stroke="#5a3a22" stroke-width="14" stroke-linecap="round"/>${on ? `<path d="M-30 -8 Q${-34 + f} -60 0 ${-96 + f} Q${34 + f} -60 30 -8Z" fill="#ff8a2a" stroke="#e05a10" stroke-width="3"/><path d="M-12 -8 Q${-14 + f} -40 0 ${-60 + f} Q${14 + f} -40 12 -8Z" fill="#ffd24a"/>` : `<path d="M0 -20 q-10 -30 6 -60" stroke="#8a8a90" stroke-width="6" fill="none" opacity=".5"/>`}</g>`; }
      case 'celery': { const x = it.x || 640, y = it.y || 620, s2 = it.s || 1;
        return `<g transform="translate(${x},${y}) scale(${s2})">${[-40, -20, 0, 20, 40].map((a, i) => `<path d="M0 0 Q${a * .4} -60 ${a} ${-110 - (i % 2) * 20}" stroke="#7aa84a" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="${a}" cy="${-118 - (i % 2) * 20}" r="20" fill="#5f9a3a" stroke="${K}" stroke-width="3"/>`).join('')}</g>`; }
      case 'shells': { const x = it.x || 640, y = it.y || 640, n = it.n || 7;
        return Array.from({ length: n }, (_, i) => `<g transform="translate(${x + (i - n / 2) * 46},${y + (i % 2) * 14})"><path d="M-18 6 Q0 -22 18 6Z" fill="#3a3c48" stroke="${K}" stroke-width="3"/><path d="M-10 4 L-4 -8 M0 4 L0 -12 M10 4 L4 -8" stroke="#6a6c78" stroke-width="2"/></g>`).join(''); }
      case 'dog': { const x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 4)), y = it.y || 620, s2 = it.s || 1, w = Math.sin(t * 12) * 14;
        return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s2},${s2})"><path d="M-40 -60 L-40 0 M-20 -60 L-20 0 M30 -60 L30 0 M45 -60 L45 0" stroke="${K}" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-70" rx="62" ry="28" fill="${it.c || '#c8a070'}" stroke="${K}" stroke-width="4"/><path d="M-60 -78 q-30 ${-20 + w} -40 -40" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="62" cy="-104" r="26" fill="${it.c || '#c8a070'}" stroke="${K}" stroke-width="4"/><path d="M52 -128 L44 -100 L62 -110Z" fill="#8a6a44" stroke="${K}" stroke-width="3"/><circle cx="70" cy="-108" r="4"/><circle cx="88" cy="-98" r="5"/></g>`; }
      case 'pig': { const x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 4)), y = (it.y || 620) + (it.swim ? Math.sin(t * 3) * 6 : 0), s2 = it.s || 1;
        return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s2},${s2})">${it.swim ? '' : `<path d="M-40 -40 L-40 0 M-15 -40 L-15 0 M20 -40 L20 0 M40 -40 L40 0" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`}<ellipse cx="0" cy="-56" rx="64" ry="38" fill="#f2b8b0" stroke="${K}" stroke-width="4"/><path d="M-62 -62 q-18 -10 -10 -24 q8 8 -2 14" stroke="${K}" stroke-width="4" fill="none"/><circle cx="62" cy="-74" r="30" fill="#f2b8b0" stroke="${K}" stroke-width="4"/><ellipse cx="90" cy="-70" rx="12" ry="10" fill="#e89a90" stroke="${K}" stroke-width="3"/><circle cx="87" cy="-70" r="2.5"/><circle cx="94" cy="-70" r="2.5"/><circle cx="66" cy="-84" r="4"/><path d="M48 -102 L40 -84 L58 -92Z" fill="#e89a90" stroke="${K}" stroke-width="3"/></g>`; }
      case 'longboat': { const x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 6)), y = (it.y || 560) + Math.sin(t * 2 + (it.x || 0)) * (4 + st * 4), s2 = it.s || 1, r = Math.sin(t * 1.6 + (it.x || 0)) * (3 + st * 3);
        const crew = Array.from({ length: it.n ?? 7 }, (_, i) => `<circle cx="${-120 + i * 40}" cy="${-30 - (i % 2) * 6}" r="17" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M${-134 + i * 40} -40 Q${-120 + i * 40} -62 ${-106 + i * 40} -40" fill="${['#b8322a', '#3b4a5a', '#556b2f'][i % 3]}" stroke="${K}" stroke-width="2.5"/>`).join('');
        const sail = it.sail !== false ? `<path d="M0 -20 L0 -260" stroke="#4a3020" stroke-width="8"/><path d="M6 -250 Q${90 + Math.sin(t * 2) * 8} -150 6 -40Z" fill="#f1e6cf" stroke="${K}" stroke-width="3"/><path d="M-6 -230 Q${-70 + Math.sin(t * 2) * 6} -150 -6 -60Z" fill="#e6dcc4" stroke="${K}" stroke-width="3"/>` : '';
        return `<g transform="translate(${x},${y}) rotate(${r}) scale(${(it.flip ? -1 : 1) * s2},${s2})">${sail}${crew}<path d="M-170 -14 Q0 40 170 -14 L150 22 Q0 62 -150 22Z" fill="#7a4e2d" stroke="${K}" stroke-width="${SW}"/><path d="M-160 -6 Q0 40 160 -6" stroke="#c9a06a" stroke-width="4" fill="none"/>${it.name ? `<text x="0" y="28" text-anchor="middle" font-size="22" font-weight="bold" fill="#f3efe6">${it.name}</text>` : ''}</g>`; }
      case 'barrel': { const x = it.x || 640, y = it.y || 600, s2 = it.s || 1; return `<g transform="translate(${x},${y}) scale(${s2})"><path d="M-40 0 Q-52 -60 -40 -120 L40 -120 Q52 -60 40 0Z" fill="#8a5a34" stroke="${K}" stroke-width="4"/><path d="M-46 -30 L46 -30 M-46 -90 L46 -90" stroke="#3a3a3a" stroke-width="7"/>${it.label ? `<text x="0" y="-52" text-anchor="middle" font-size="22" font-weight="bold" fill="#f3efe6">${it.label}</text>` : ''}</g>`; }
      case 'blast': {   // the explosion: white flash, fireball, then a rising white mushroom cloud
        const x = it.x || 640, y = it.y || 520, s2 = it.s || 1, k = lt - (it.at || 0);
        if (k < 0) return '';
        const fl = clamp(1 - k / .7), fb = clamp(k / .45), up = ease(clamp(k / 5)), sz = .4 + .6 * ease(clamp(k / 3));
        let o = `<g transform="translate(${x},${y}) scale(${s2})">`;
        o += `<circle r="${520 * fb}" fill="url(#glow)" opacity="${.9 * clamp(1.4 - k / 3)}"/>`;
        o += `<path d="M-70 0 Q-40 ${-200 * up} -60 ${-380 * up} L60 ${-380 * up} Q40 ${-200 * up} 70 0Z" fill="#e8e6e2" stroke="${K}" stroke-width="5" opacity="${fb}"/>`;
        o += Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2; return `<circle cx="${Math.cos(a) * 150 * sz}" cy="${-420 * up + Math.sin(a) * 70 * sz}" r="${(90 + rnd(i) * 40) * sz}" fill="${i % 2 ? '#f3f1ec' : '#d8d6d0'}" stroke="${K}" stroke-width="5"/>`; }).join('');
        o += `<circle cy="${-420 * up}" r="${110 * sz}" fill="#fbfaf6"/>`;
        o += Array.from({ length: 6 }, (_, i) => `<circle cx="${(i - 2.5) * 60}" cy="-10" r="${50 + rnd(i) * 30}" fill="#d8d6d0" stroke="${K}" stroke-width="4" opacity="${fb}"/>`).join('');
        o += `</g><rect width="1280" height="720" fill="#fffbe8" opacity="${fl}"/>`;
        return o; }
      case 'train': {   // steam locomotive (nose right) + n cars; dx/dxDur to move; stop with brake
        const s2 = it.s || 1, x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 5)), y = it.y || 600, n = it.n == null ? 3 : it.n, rot = t * (it.dx ? 300 : 0);
        const wheel = (wx, r) => `<g transform="translate(${wx},-${r})"><circle r="${r}" fill="#2a2a2e" stroke="${K}" stroke-width="4"/><path d="M${-r * .8} 0 L${r * .8} 0" stroke="#8a8a90" stroke-width="4" transform="rotate(${rot})"/></g>`;
        let o = `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s2},${s2})">`;
        if (it.smoke !== false) o += Array.from({ length: 7 }, (_, i) => { const k = (t * .5 + i / 7) % 1; return `<circle cx="${150 - k * 260}" cy="${-230 - k * 90}" r="${14 + k * 36}" fill="#e6e6e8" stroke="${K}" stroke-width="2" opacity="${.85 * (1 - k)}"/>`; }).join('');
        o += `<rect x="-40" y="-150" width="200" height="90" rx="40" fill="#2a2c30" stroke="${K}" stroke-width="${SW}"/><rect x="-60" y="-200" width="90" height="140" fill="#3a3c40" stroke="${K}" stroke-width="${SW}"/><rect x="-46" y="-186" width="34" height="34" fill="#ffd27a" stroke="${K}" stroke-width="3"/>`;
        o += `<rect x="130" y="-220" width="30" height="70" fill="#2a2c30" stroke="${K}" stroke-width="4"/><rect x="122" y="-228" width="46" height="14" fill="#2a2c30" stroke="${K}" stroke-width="4"/><circle cx="190" cy="-110" r="14" fill="#ffe8a0" stroke="${K}" stroke-width="3"/><path d="M160 -60 L215 -60 L190 -30 L160 -30Z" fill="#b8322a" stroke="${K}" stroke-width="3"/><rect x="-70" y="-62" width="240" height="14" fill="#b8322a"/>`;
        o += wheel(-30, 30) + wheel(40, 30) + wheel(110, 30);
        for (let i = 0; i < n; i++) { const cx = -320 - i * 270; o += `<rect x="${cx}" y="-180" width="250" height="120" rx="8" fill="${it.c || '#6a2a22'}" stroke="${K}" stroke-width="${SW}"/><path d="M${cx - 6} -180 Q${cx + 125} -210 ${cx + 256} -180" fill="#3a3c40" stroke="${K}" stroke-width="4"/>${[0, 1, 2, 3, 4].map(j => `<rect x="${cx + 16 + j * 46}" y="-160" width="30" height="34" fill="${it.lights ? '#ffd27a' : '#bfe3f2'}" stroke="${K}" stroke-width="3"/>`).join('')}${wheel(cx + 40, 22)}${wheel(cx + 210, 22)}<path d="M${cx + 250} -80 L${cx + 270} -80" stroke="${K}" stroke-width="6"/>`; }
        o += `<path d="M${-340 - n * 270} 0 L400 0" stroke="#4a3a2a" stroke-width="8"/>`;
        return o + '</g>'; }
      case 'key': {   // telegraph key on a wooden base; taps while lt in [at, until]
        const x = it.x || 640, y = it.y || 600, s2 = it.s || 1, tapping = lt > (it.at || 0) && (it.stop == null || lt < it.stop);
        const dn = tapping && Math.sin(t * 22) + Math.sin(t * 9) > .4 ? 1 : 0;
        return `<g transform="translate(${x},${y}) scale(${s2})" stroke="${K}" stroke-width="5"><rect x="-180" y="-30" width="360" height="50" rx="8" fill="#7a4e2d"/><rect x="-40" y="-70" width="40" height="40" fill="#c9a54a"/><g transform="rotate(${dn ? 4 : -4},-20,-70)"><path d="M-120 -76 L130 -${dn ? 62 : 92}" stroke-width="16" stroke-linecap="round" stroke="#c9a54a"/><circle cx="135" cy="-${dn ? 62 : 92}" r="28" fill="#1e1e22"/></g>${dn ? '<path d="M150 -20 l14 -10 l-4 14 l16 -6" stroke="#ffd24a" stroke-width="4" fill="none"/>' : ''}</g>`; }
      case 'window': {   // a sash window seen from inside; at "at" the glass blows inward (shards fly at the camera and fade)
        const x = it.x || 640, y = it.y || 300, s2 = it.s || 1, k = it.at == null ? -1 : lt - it.at, view = it.view || '';
        let o = `<g transform="translate(${x},${y}) scale(${s2})"><rect x="-200" y="-150" width="400" height="300" fill="${it.sky || '#bfe3f2'}"/>${view}`;
        if (k < 0) o += `<rect x="-200" y="-150" width="400" height="300" fill="#ffffff" opacity=".18"/>`;
        else o += [[-200, -150, 1, 1], [200, -150, -1, 1], [-200, 150, 1, -1], [200, 150, -1, -1], [0, -150, 1, 1], [0, 150, -1, -1], [-200, 0, 1, -1], [200, 0, -1, 1]].map(([cx, cy, sx, sy]) => `<path d="M${cx} ${cy} L${cx + sx * 70} ${cy} L${cx + sx * 18} ${cy + sy * 34} L${cx} ${cy + sy * 80}Z" fill="#dff3fb" stroke="#6a8a9a" stroke-width="2" opacity=".9"/>`).join('');
        o += `<path d="M0 -150 L0 150 M-200 0 L200 0" stroke="#f3efe6" stroke-width="14"/><rect x="-200" y="-150" width="400" height="300" fill="none" stroke="#f3efe6" stroke-width="20"/><rect x="-212" y="-162" width="424" height="324" fill="none" stroke="${K}" stroke-width="5"/></g>`;
        if (k >= 0 && k < 1.6) o += Array.from({ length: 22 }, (_, i) => { const a = rnd(i) * Math.PI * 2, d = ease(clamp(k / 1.2)) * (300 + rnd(i + 3) * 500); return `<path d="M0 -14 L10 10 L-8 6Z" transform="translate(${x + Math.cos(a) * d * .9 + (rnd(i + 8) - .5) * 300 * s2},${y + Math.sin(a) * d * .6 + (rnd(i + 9) - .5) * 200 * s2}) scale(${1 + k * 3}) rotate(${k * 400 + i * 40})" fill="#dff3fb" stroke="#6a8a9a" stroke-width="1.5" opacity="${clamp(1.4 - k)}"/>`; }).join('');
        return o; }
      case 'drip': {   // the Gallipoli drip rifle: water drips from the top tin into a tin hung from the trigger; fires at `at`. fill0/dur: lower tin filling; bags:false; holes: drip on/off (`dripAt`)
        const x = it.x || 640, y = it.y || 400, s2 = it.s || 1, f = it.at != null ? ilt - it.at : -9, dr = ilt - (it.dripAt || 0);
        const fill = clamp((it.fill0 || 0) + (dr > 0 ? dr / (it.dur || 6) : 0)), sag = f > 0 ? Math.min(16, f * 160) : fill * 5, kick = f > 0 && f < .5 ? -18 * (1 - f / .5) : 0;
        const tin = (w, h, c) => `<path d="M${-w / 2} 0 L${-w / 2} ${h} L${w / 2} ${h} L${w / 2} 0Z" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="${h}" rx="${w / 2}" ry="9" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="0" rx="${w / 2}" ry="9" fill="#5a6068" stroke="${K}" stroke-width="4"/><path d="M${-w / 2 + 4} ${h * .35} L${w / 2 - 4} ${h * .35} M${-w / 2 + 4} ${h * .7} L${w / 2 - 4} ${h * .7}" stroke="${K}" stroke-width="2.5" opacity=".45"/>`;
        const drops = dr > 0 ? [0, 1, 2].map(i => { const k = (ilt * 1.1 + i / 3) % 1; return `<path d="M-64 ${-96 + k * k * 190} q-9 15 0 22 q9 -7 0 -22Z" fill="#8fd0ee" stroke="${K}" stroke-width="2.5"/>`; }).join('') : '';
        const flash = f > 0 && f < .34 ? `<g transform="translate(${312 + kick},-26) scale(${1 + f * 2})"><path d="M0 0 L60 -44 L52 -14 L112 -20 L70 4 L116 30 L54 22 L58 52 Z" fill="#ffd24a" stroke="${K}" stroke-width="4"/><circle cx="26" r="18" fill="#fff6d0"/></g>` : '';
        const bags = it.bags === false ? '' : [[60, 24], [176, 24], [292, 24], [116, 60], [232, 60]].map(([a, b]) => `<rect x="${a - 60}" y="${b}" width="122" height="42" rx="18" fill="#cdb98c" stroke="${K}" stroke-width="4"/>`).join('');
        return `<g transform="translate(${x},${y}) scale(${s2})">
          <path d="M-128 30 L-128 -150 M0 30 L0 -150 M-140 -106 L12 -106" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M-128 30 L-128 -150 M0 30 L0 -150 M-140 -106 L12 -106" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/>
          <g transform="translate(-64,-184)">${tin(92, 72, '#b8bec4')}</g>
          <g transform="translate(${kick},0)"><path d="M-264 -10 L-250 44 Q-200 40 -150 12 L-96 4 L250 -16 L250 -32 L-90 -28 Q-190 -32 -264 -10Z" fill="#8a5230" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-96 -34 L300 -36 L300 -24 L-96 -20Z" fill="#4a5058" stroke="${K}" stroke-width="4"/><rect x="-52" y="4" width="46" height="24" fill="#3a3f46" stroke="${K}" stroke-width="4"/><path d="M-104 6 Q-104 34 -62 30" fill="none" stroke="${K}" stroke-width="6"/><path d="M-86 8 Q-92 20 -80 ${26 + sag * .3}" fill="none" stroke="${K}" stroke-width="7"/><path d="M-70 -34 L-84 -52" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M286 -36 L286 -50" stroke="${K}" stroke-width="7"/></g>
          ${bags}${drops}
          <path d="M-82 26 L-64 ${76 + sag} M-106 ${106 + sag} L-64 ${76 + sag} L-22 ${106 + sag}" stroke="#f3e6c0" stroke-width="5" fill="none"/>
          <g transform="translate(-64,${106 + sag})">${tin(84, 70, '#c9a86a')}<rect x="-39" y="${66 - 56 * fill}" width="78" height="${4 + 56 * fill}" fill="#5fb4dc" opacity=".75"/></g>${flash}</g>`; }
      case 'raw': {   // raw SVG; optional dx/dy (+dxDur) slide and bob (vertical float amplitude)
        if (!it.dx && !it.dy && !it.bob) return it.svg || '';
        const k = ease(clamp(ilt / (it.dxDur || 4))), by = it.bob ? Math.sin(t * 1.6 + (it.dx || 0)) * it.bob : 0;
        return `<g transform="translate(${(it.dx || 0) * k},${(it.dy || 0) * k + by})">${it.svg || ''}</g>`; }
      case 'volcano': return volcano(it, t, ilt);
      case 'swell': return swell(it, t, ilt);
      case 'surge': return surge(it, t, ilt);
      case 'collier': return collier(it, t, ilt);
      case 'xsec': return xsec(it, t, ilt);
      case 'bship': return bship(it, t, ilt);
      case 'bbfront': return bbfront(it, t, ilt);
      case 'hull': return hull(it, t, ilt);
      case 'wake': return wake(it, t, ilt);
      case 'scope': return scope(it, t, ilt);
      case 'msub': return msub(it, t, ilt);
      case 'uboat': return uboat(it, t, ilt);
      case 'raft': return raft(it, t, ilt);
      case 'balsa': return balsa(it, t, ilt);
      case 'wshark': return wshark(it, t, ilt);
      case 'oilfire': return oilfire(it, t, ilt);
      case 'plane': return plane(it, t, ilt, st);
      case 'compass': { const x = it.x || 640, y = it.y || 360, s2 = it.s || 1, a = it.dead ? (40 * Math.sin(t * 1.7) + 90 * Math.sin(t * .6) + 20 * Math.sin(t * 5.3)) : (it.a || 0);
        return `<g transform="translate(${x},${y}) scale(${s2})"><circle r="120" fill="#2a2e30" stroke="${K}" stroke-width="6"/><circle r="98" fill="#f3efe6" stroke="${K}" stroke-width="4"/>${['N','E','S','W'].map((c, i) => `<text x="${Math.sin(i * 1.5708) * 72}" y="${-Math.cos(i * 1.5708) * 72 + 12}" text-anchor="middle" font-size="34" font-weight="bold" fill="${c === 'N' ? '#b8322a' : '#1a1a1a'}">${c}</text>`).join('')}<g transform="rotate(${a})"><path d="M0 -62 L14 0 L0 62 L-14 0Z" fill="#b8322a" stroke="${K}" stroke-width="3"/><path d="M0 62 L14 0 L-14 0Z" fill="#3a3a3a"/></g><circle r="9" fill="#d9b44a" stroke="${K}" stroke-width="3"/></g>`; }
      case 'fuel': { const x = it.x || 640, y = it.y || 380, s2 = it.s || 1, k = ease(clamp((ilt - (it.at || 0)) / (it.dur || 2.5))), v0 = it.from ?? 1, v1 = it.to ?? .1, val = v0 + (v1 - v0) * k, a = -120 + 240 * val, warn = val < .2 && Math.sin(t * 10) > 0;
        return `<g transform="translate(${x},${y}) scale(${s2})"><circle r="120" fill="#2a2e30" stroke="${K}" stroke-width="6"/><circle r="98" fill="#1d2124"/><path d="M-85 49 A98 98 0 0 1 -49 -85" stroke="#b8322a" stroke-width="14" fill="none"/><text x="-60" y="58" font-size="26" font-weight="bold" fill="#f3efe6">E</text><text x="44" y="58" font-size="26" font-weight="bold" fill="#f3efe6">F</text><text y="58" text-anchor="middle" font-size="22" font-weight="bold" fill="#d9c27a">FUEL</text><g transform="rotate(${a})"><path d="M-5 0 L0 -80 L5 0Z" fill="${warn ? '#ff3a2a' : '#f3efe6'}" stroke="${K}" stroke-width="2"/></g><circle r="10" fill="#8a8a8a"/></g>`; }
      case 'radioset': { const x = it.x || 640, y = it.y || 600, s2 = it.s || 1, on = .6 + .4 * Math.sin(t * 6);
        return `<g transform="translate(${x},${y}) scale(${s2})"><rect x="-170" y="-200" width="340" height="200" rx="8" fill="#4a5048" stroke="${K}" stroke-width="${SW}"/><rect x="-150" y="-180" width="150" height="70" fill="#d9c98a" stroke="${K}" stroke-width="3"/><path d="M-140 -130 L-10 -130" stroke="${K}" stroke-width="2"/><path d="M${-130 + (t * 20 % 110)} -175 L${-130 + (t * 20 % 110)} -115" stroke="#b8322a" stroke-width="4"/>${[-110, -50, 30, 100].map((cx, i) => `<circle cx="${cx}" cy="-60" r="${i > 1 ? 24 : 18}" fill="#2a2a2a" stroke="${K}" stroke-width="3"/><path d="M${cx} -60 L${cx + 12} ${-72}" stroke="#ddd" stroke-width="3"/>`).join('')}<circle cx="60" cy="-150" r="14" fill="#ffb02e" opacity="${on}" stroke="${K}" stroke-width="3"/><circle cx="110" cy="-150" r="14" fill="#5fd04a" opacity="${1.4 - on}" stroke="${K}" stroke-width="3"/></g>`; }
      case 'gold': { const x = it.x || 640, y = it.y || 560, s2 = it.s || 1, n = it.n || 6, sh = .5 + .5 * Math.sin(t * 4);
        let o = ''; for (let i = 0; i < n; i++) { const r = Math.floor(i / 3), c = i % 3; o += `<path d="M${-110 + c * 74 + r * 36} ${-r * 34} l14 -22 l52 0 l14 22 Z" fill="#e8b928" stroke="${K}" stroke-width="3.5"/>`; }
        for (let i = 0; i < 10; i++) o += `<ellipse cx="${-150 + i * 34}" cy="${18 + (i % 2) * 6}" rx="16" ry="7" fill="#f0c840" stroke="${K}" stroke-width="2.5"/>`;
        return `<g transform="translate(${x},${y}) scale(${s2})"><circle cy="-30" r="160" fill="url(#lamp)" opacity="${.25 + .2 * sh}"/>${o}</g>`; }
      case 'rov': { const x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 5)), y = (it.y || 300) + Math.sin(t * 1.5) * 8, s2 = it.s || 1;
        return `<g transform="translate(${x},${y}) scale(${s2})"><path d="M-60 40 L-700 340 L-500 360 Z" fill="#fff8d0" opacity=".18"/><rect x="-90" y="-60" width="180" height="110" fill="#e8b928" stroke="${K}" stroke-width="${SW}"/><path d="M-90 -20 L90 -20 M-30 -60 L-30 50 M30 -60 L30 50" stroke="${K}" stroke-width="4"/><circle cx="-70" cy="38" r="12" fill="#fff8d0" stroke="${K}" stroke-width="3"/><circle cx="-40" cy="38" r="9" fill="#2a3040" stroke="${K}" stroke-width="3"/><rect x="60" y="-80" width="24" height="24" fill="#3a3a40" stroke="${K}" stroke-width="3"/><path d="M90 20 L130 40" stroke="${K}" stroke-width="6"/></g>`; }
      case 'plank': { const x = it.x || 640, y = (it.y || 600) + Math.sin(t * 2 + (it.x || 0)) * 8, r = (it.r || 0) + Math.sin(t * 1.4 + (it.x || 0)) * 4, w = it.w || 260;
        return `<g transform="translate(${x},${y}) rotate(${r})"><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="5" fill="#8a5a34" stroke="${K}" stroke-width="${SW}"/><path d="M${-w / 2 + 10} 0 L${w / 2 - 10} 0" stroke="#6b4226" stroke-width="3"/></g>`; }
      case 'bell': { const x = it.x || 640, d = it.y || 300, s2 = it.s || 1, k = ease(clamp(ilt / (it.dur || 3))), y = (it.y0 ?? d) + (d - (it.y0 ?? d)) * k;
        return `<path d="M${x} -20 L${x} ${y - 90 * s2}" stroke="${K}" stroke-width="4"/><g transform="translate(${x},${y}) scale(${s2})"><path d="M-70 40 L-60 -60 Q0 -110 60 -60 L70 40 Z" fill="#6a6f76" stroke="${K}" stroke-width="${SW}"/><path d="M-70 40 L70 40" stroke="#bfe8ff" stroke-width="6"/><path d="M-40 40 L-40 150 M40 40 L40 150" stroke="${K}" stroke-width="3"/><rect x="-55" y="150" width="110" height="14" fill="#555" stroke="${K}" stroke-width="3"/></g>`; }
      case 'gears': { const x = it.x || 640, y = it.y || 360, s2 = it.s || 1, sp = (it.spin ?? 1) * t * 40;
        const gear = (cx, cy, r, n, dir) => `<g transform="translate(${cx},${cy}) rotate(${sp * dir * (60 / r)})"><circle r="${r}" fill="${it.c || '#7a8a5a'}" stroke="${K}" stroke-width="4"/>${Array.from({ length: n }, (_, i) => `<rect x="-5" y="${-r - 9}" width="10" height="12" fill="${it.c || '#7a8a5a'}" stroke="${K}" stroke-width="2" transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="${r * .3}" fill="#3a3a30" stroke="${K}" stroke-width="3"/></g>`;
        return `<g transform="translate(${x},${y}) scale(${s2})">${gear(-60, 0, 70, 24, 1)}${gear(70, -40, 44, 16, -1)}${gear(60, 70, 32, 12, -1)}</g>`; }
      case 'pontoon': { const x = it.x || 640, y = it.y || 400; return `<g transform="translate(${x},${y})"><rect x="-220" y="-40" width="440" height="70" fill="#3a3f46" stroke="${K}" stroke-width="${SW}"/><rect x="-160" y="-90" width="120" height="50" fill="#5a6068" stroke="${K}" stroke-width="3"/><path d="M80 -40 L80 -150 L170 -150" stroke="${K}" stroke-width="8" fill="none"/>${it.name ? `<text x="0" y="12" text-anchor="middle" font-size="30" font-weight="bold" fill="#fff">${esc(it.name)}</text>` : ''}</g>`; }
      case 'penguin': { const x = (it.x || 640) + (it.dx || 0) * ease(ilt / (it.dxDur || 4)), y = it.y || 620, s2 = it.s || 1, w = Math.sin(t * 8 + x) * 4;
        return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s2},${s2}) rotate(${w})"><ellipse cx="0" cy="-50" rx="30" ry="50" fill="#1e1e22" stroke="${K}" stroke-width="4"/><ellipse cx="6" cy="-42" rx="19" ry="38" fill="#f7f7f2"/><circle cx="2" cy="-104" r="20" fill="#1e1e22" stroke="${K}" stroke-width="4"/><circle cx="10" cy="-108" r="4" fill="#fff"/><path d="M18 -104 L36 -98 L18 -94Z" fill="#e0a021" stroke="${K}" stroke-width="2"/><path d="M-14 4 l-10 6 M14 4 l10 6" stroke="#e0a021" stroke-width="6" stroke-linecap="round"/></g>`; }
      case 'seal': { const x = it.x || 640, y = it.y || 630, s2 = it.s || 1, b = Math.sin(t * 2 + x) * 3;
        return `<g transform="translate(${x},${y}) scale(${(it.flip ? -1 : 1) * s2},${s2})"><path d="M-110 0 Q-60 ${-50 + b} 30 -44 Q80 -50 96 -20 Q100 0 70 0 Z" fill="#6a6a72" stroke="${K}" stroke-width="4"/><circle cx="74" cy="-30" r="4" fill="${K}"/><path d="M-110 0 l-24 -14 l4 22Z" fill="#5a5a62" stroke="${K}" stroke-width="3"/></g>`; }
      case 'tent': { const x = it.x || 640, y = it.y || 630, s2 = it.s || 1;
        return `<g transform="translate(${x},${y}) scale(${s2})"><path d="M-110 0 Q-100 -130 0 -140 Q100 -130 110 0 Z" fill="${it.c || '#e8dcc0'}" stroke="${K}" stroke-width="${SW}"/><path d="M-60 0 Q-55 -110 0 -116 M60 0 Q55 -110 0 -116" stroke="#b8a888" stroke-width="3" fill="none"/><path d="M-26 0 L0 -70 L26 0Z" fill="#3a3a3e" stroke="${K}" stroke-width="3"/></g>`; }
      case 'ridge': { const x = it.x || 640, y = it.y || 600, s2 = it.s || 1, n = it.n || 5, up = it.grow ? ease(clamp((ilt - (it.growAt || 0)) / (it.growDur || 2))) : 1;
        return `<g transform="translate(${x},${y}) scale(${s2},${s2 * (.3 + .7 * up)})">${Array.from({ length: n }, (_, i) => { const bx = (i - (n - 1) / 2) * 70, h = 60 + rnd(i + x) * 70, r = (rnd(i + 7) - .5) * 50; return `<path d="M${bx - 40} 0 L${bx - 30 + r * .3} ${-h} L${bx + 36 + r * .2} ${-h + 18} L${bx + 40} 0Z" fill="${i % 2 ? '#dbe8ee' : '#f4f9fb'}" stroke="${K}" stroke-width="4" transform="rotate(${r * .4} ${bx} 0)"/>`; }).join('')}</g>`; }
      case 'crack': { const x = it.x || 640, y = it.y || 560, w2 = (it.w || 18) * ease(clamp((ilt - (it.at || 0)) / (it.dur || 1.5)));
        return w2 > 0 ? `<path d="M${x - 640} ${y + 10} L${x - 300} ${y - 6} L${x - 120} ${y + 14} L${x + 80} ${y - 4} L${x + 300} ${y + 12} L${x + 640} ${y - 2}" stroke="#1f3e5a" stroke-width="${w2}" fill="none" stroke-linejoin="round"/>` : ''; }
      case 'snug': { const x = it.x || 640, y = it.y || 630, s2 = it.s || 1;
        return `<g transform="translate(${x},${y}) scale(${s2})"><rect x="-230" y="-50" width="460" height="50" fill="#7a7a80" stroke="${K}" stroke-width="${SW}"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${-210 + i * 52}" cy="-26" r="14" fill="#8a8a90" stroke="${K}" stroke-width="2"/>`).join('')}<path d="M-240 -50 Q-120 -150 0 -60 Q120 -150 240 -50 Z" fill="#7a4e2d" stroke="${K}" stroke-width="${SW}"/><path d="M-230 -56 Q-120 -140 -6 -62 M6 -62 Q120 -140 230 -56" stroke="#c9a06a" stroke-width="4" fill="none"/>${it.smoke ? Array.from({ length: 5 }, (_, i) => { const k = (t * .3 + i / 5) % 1; return `<circle cx="${10 + 40 * k}" cy="${-110 - k * 120}" r="${8 + k * 20}" fill="#8a8a90" opacity="${.6 * (1 - k)}"/>`; }).join('') : ''}</g>`; }
      case 'banjo': { const x = it.x || 640, y = it.y || 560, s2 = it.s || 1, r = it.r ?? -30;
        return `<g transform="translate(${x},${y}) scale(${s2}) rotate(${r})"><rect x="-8" y="-170" width="16" height="140" fill="#7a4e2d" stroke="${K}" stroke-width="3"/><rect x="-14" y="-196" width="28" height="30" rx="5" fill="#5a3a22" stroke="${K}" stroke-width="3"/><circle cx="0" cy="0" r="46" fill="#f3efe6" stroke="#9a9a9a" stroke-width="10"/><circle cx="0" cy="0" r="46" fill="none" stroke="${K}" stroke-width="3"/>${[-6, -2, 2, 6].map(d => `<path d="M${d} -190 L${d} 30" stroke="#5a5a5a" stroke-width="1.5"/>`).join('')}</g>`; }
      case 'plimsoll': { const x = it.x || 640, y = it.y || 360, s2 = it.s || 1, k = ease(clamp((ilt - (it.at || 0)) / (it.dur || .8))), c = it.c || '#f3efe6';
        return `<g transform="translate(${x},${y}) scale(${s2 * k})" stroke="${c}" fill="none" stroke-width="12"><circle r="90"/><path d="M-140 0 L140 0"/><path d="M180 -150 L180 120 M180 -150 L290 -150 M180 -100 L260 -100 M180 -40 L260 -40 M180 0 L260 0 M180 60 L260 60"/><text x="-70" y="-110" font-size="54" font-weight="900" fill="${c}" stroke="none">L</text><text x="40" y="-110" font-size="54" font-weight="900" fill="${c}" stroke="none">R</text></g>`; }
      case 'coins': { const x = it.x || 640, y = it.y || 620, n = it.n || 6;
        return Array.from({ length: n }, (_, i) => `<ellipse cx="${x - n * 18 + i * 36 + rnd(i) * 10}" cy="${y + rnd(i + 3) * 16}" rx="15" ry="7" fill="#e0b021" stroke="${K}" stroke-width="3"/>`).join(''); }
      default: return '';
    }
  }).join('');
}

// ---------- fx ----------
function fx(v, t, lt) {
  const f = v.fx || [], st = INDOOR.includes(v.bg) ? 0 : (v.storm || 0);
  let out = '';
  if (f.includes('rain') || st >= 2) { const n = 40 + st * 25; for (let i = 0; i < n; i++) { const k = (t * (1.6 + rnd(i)) + rnd(i + 9)) % 1; const x = (rnd(i) * 1500 - 100) + k * 260; const y = -40 + k * 800; out += `<path d="M${x} ${y} l${-14 - st * 6} 30" stroke="#dfe8f0" stroke-width="2.5" opacity=".55"/>`; } }
  if (f.includes('wind') || st >= 2) { for (let i = 0; i < 8 + st * 4; i++) { const k = (t * (.8 + rnd(i) * .7) + rnd(i + 3)) % 1; const x = -300 + k * 1900, y = 80 + rnd(i + 11) * 520; out += `<path d="M${x} ${y} q80 -14 160 0 q40 8 70 -6" stroke="#fff" stroke-width="3.5" fill="none" opacity="${.5 * Math.sin(k * Math.PI)}" stroke-linecap="round"/>`; } }
  if (f.includes('snow') || f.includes('ash')) for (let i = 0; i < 60; i++) out += `<circle cx="${(rnd(i) * 1280 + t * 30) % 1280}" cy="${(rnd(i + 9) * 720 + t * (30 + rnd(i) * 40)) % 720}" r="${2 + rnd(i) * 3}" fill="#e8e6e2" opacity=".75"/>`;
  if (f.includes('spray')) for (let i = 0; i < 14; i++) { const k = (t * .9 + rnd(i)) % 1; out += `<circle cx="${rnd(i + 2) * 1280}" cy="${600 - k * 300}" r="${6 + rnd(i) * 10}" fill="#fff" opacity="${.6 * (1 - k)}"/>`; }
  const fl = flashAmt(v, t); if (fl) out += `<rect width="1280" height="720" fill="#eaf2ff" opacity="${fl * .45}"/>`;
  if (v.smoke) { const k = v.smokeDur ? clamp((lt - (v.smokeAt || 0)) / v.smokeDur) : 1, h = 720 * v.smoke * k; out += `<rect width="1280" height="${h}" fill="#2a2a30" opacity=".66"/>` + Array.from({ length: 12 }, (_, i) => `<ellipse cx="${(i * 120 + t * 30) % 1400 - 60}" cy="${h}" rx="90" ry="${26 + 10 * Math.sin(t + i)}" fill="#2a2a30" opacity=".66"/>`).join(''); }
  if (f.includes('embers')) for (let i = 0; i < 30; i++) { const k = (t * (.3 + rnd(i) * .4) + rnd(i + 5)) % 1; out += `<circle cx="${rnd(i + 1) * 1280 + Math.sin(t * 3 + i) * 20}" cy="${720 - k * 760}" r="${2 + rnd(i) * 3}" fill="#ffb02e" opacity="${.9 * (1 - k)}"/>`; }
  if (f.includes('dark')) out += `<rect width="1280" height="720" fill="#05060a" opacity="${.62 + .06 * Math.sin(t * 13)}"/>`;
  if (f.includes('glow')) out += `<rect width="1280" height="720" fill="#ff6a1a" opacity="${.12 + .05 * Math.sin(t * 9)}"/>`;
  if (f.includes('night') || (v.time === 'night')) out += `<rect width="1280" height="720" fill="#0a1530" opacity=".18"/>`;
  if (f.includes('sepia')) out += `<rect width="1280" height="720" fill="#a07a40" opacity=".18"/>`;
  return out;
}

// ---------- one scene ----------
function sceneSvg(v, t, lt, dur) {
  v._lt = lt;
  const bgf = BG[v.bg] || BG.plain;
  // camera: slow push-in by default
  const cam = v.cam || 'in', k = clamp(lt / Math.max(dur, .1));
  let z = 1, px = 0, py = 0;
  if (cam === 'in') z = 1 + .06 * k; else if (cam === 'out') z = 1.08 - .07 * k; else if (cam === 'left') px = 40 - 80 * k; else if (cam === 'right') px = -40 + 80 * k; else if (cam === 'zoom') z = 1 + .25 * ease((lt - (v.zoomAt || 0)) / 1.2);
  const cx = v.cx || 640, cy = v.cy || 380;
  const shake = (v.fx || []).includes('shake') || (v.shakeAt != null && lt > v.shakeAt && lt < v.shakeAt + 1.5) ? (Math.sin(t * 61) * 5 + Math.sin(t * 43) * 3) * ((v.storm || 1) / 2 + .5) : 0;
  const bg = bgf(v, t);
  const blurBg = v.blur !== false && !['black', 'plain', 'underwater'].includes(v.bg);
  const front = v.bg === 'sea' || v.bg === 'sands' ? BG.seaFront(v, t) : '';
  const bubble = v.bubble ? bubbleSvg(v.bubble.x || 640, v.bubble.y || 150, v.bubble.text, back((lt - (v.bubble.at || .3)) / .35), v.bubble.tail) : '';
  const bubble2 = v.bubble2 ? bubbleSvg(v.bubble2.x || 640, v.bubble2.y || 150, v.bubble2.text, back((lt - (v.bubble2.at || .8)) / .35), v.bubble2.tail) : '';
  return `<g transform="translate(${shake + px},${shake * .6 + py}) translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})">
    <g ${blurBg ? 'filter="url(#bl)"' : ''}>${bg}</g>${items(v, t, lt)}${front}${fx(v, t, lt)}${bubble}${bubble2}</g>`;
}

// ---------- timeline of the long video ----------
const SC = [];
E.chapters.forEach((c, ci) => c.scenes.forEach((s, si) => SC.push({ v: s.v || { bg: 'plain' }, ci, first: si === 0, chap: c })));
const B = V.blocks;
const starts = B.map((b, i) => i === 0 ? 0 : b[0] - .2);
const DUR = V.dur;
const TC = E.title_card ? E.title_card.after_scene : -1;       // title card inserted before this scene
const TCD = 3.2;                                               // the voice has a pause there (voice.json gap)
// words of each block, relative trigger lookup: scene v.at can be "word"
function wordTime(block, word) {
  const w = V.words.find(x => x[3] === block && x[0].toLowerCase().replace(/[^a-z0-9'-]/g, '') === word.toLowerCase());
  return w ? w[1] : null;
}
function resolveAts(v, i) {   // replace {"at":"word"} with seconds relative to the scene start
  if (v._resolved) return v;
  const rel = w => { const x = wordTime(i, w); return x == null ? 0 : x - starts[i]; };
  const walk = o => { for (const k in o) { const val = o[k]; if (typeof val === 'string' && /^@/.test(val)) o[k] = rel(val.slice(1)); else if (val && typeof val === 'object') walk(val); } };
  walk(v); v._resolved = 1; return v;
}
SC.forEach((s, i) => resolveAts(s.v, i));

function captionSvg(t, vertical, words) {
  const W = words || V.words;
  // chunks of up to 6 words inside one block
  if (!captionSvg.ch || captionSvg.src !== W) {
    const ch = []; let cur = [];
    W.forEach((w, k) => { cur.push(k); const nx = W[k + 1]; if (!nx || cur.length >= (vertical ? 3 : 6) || /[.,?!;:]$/.test(w[0]) || nx[3] !== w[3]) { ch.push(cur); cur = []; } });
    captionSvg.ch = ch; captionSvg.src = W;
  }
  const ch = captionSvg.ch;
  let c = null;
  for (let i = 0; i < ch.length; i++) { const a = W[ch[i][0]][1] - .05, b = i + 1 < ch.length ? W[ch[i + 1][0]][1] - .05 : W[ch[i][ch[i].length - 1]][2] + .3; if (t >= a && t < Math.min(b, W[ch[i][ch[i].length - 1]][2] + .6)) { c = ch[i]; break; } }
  if (!c) return '';
  const spans = c.map(k => `<tspan fill="${t >= W[k][1] - .02 && t < W[k][2] + .08 ? '#ffd21f' : '#fff'}">${esc(W[k][0])} </tspan>`).join('');
  return vertical ? `<text x="540" y="1330" text-anchor="middle" font-weight="bold" font-size="76" stroke="#000" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${spans}</text>`
    : `<text x="640" y="672" text-anchor="middle" font-weight="bold" font-size="38" stroke="#000" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${spans}</text>`;
}
function badgeSvg(text, sub, a, vertical) {
  if (!text || a <= 0) return '';
  const w = Math.max(text.length * 17 + 40, sub ? sub.length * 15 + 34 : 0, 150);
  const x = vertical ? 540 : 1240 - w / 2, y = vertical ? 330 : 58;
  return `<g opacity="${a}" transform="translate(${x},${y})"><rect x="${-w / 2}" y="-34" width="${w}" height="${sub ? 78 : 64}" rx="8" fill="rgba(15,15,20,.9)" stroke="rgba(255,255,255,.3)" stroke-width="2"/>
   <text y="${sub ? -4 : 8}" text-anchor="middle" fill="#fff" font-size="28" font-weight="bold">${esc(text)}</text>${sub ? `<text y="28" text-anchor="middle" fill="#ffd21f" font-size="19" font-weight="bold" letter-spacing="2">${esc(sub)}</text>` : ''}</g>`;
}
function chapterSvg(title, lt) {
  if (!title || lt > 3.4) return '';
  const a = clamp(lt / .3) * clamp((3.4 - lt) / .4);
  const w = title.length * 19 + 70;
  return `<g opacity="${a}" transform="translate(${40 - (1 - clamp(lt / .35)) * 60},40)"><rect width="${w}" height="52" rx="6" fill="#b8322a" stroke="${K}" stroke-width="3"/><text x="${w / 2}" y="35" text-anchor="middle" fill="#fff" font-size="26" font-weight="bold" letter-spacing="1">${esc(title)}</text></g>`;
}
function titleCard(lt) {
  const L = E.title_card.lines, a = clamp(lt / .35), b = clamp((lt - .5) / .35);
  return `<rect width="1280" height="720" fill="#0c0f14"/><g opacity="${a}" transform="translate(640,320) scale(${.9 + .1 * ease(lt / .6)})"><text text-anchor="middle" font-size="${Math.min(62, 1750 / L[0].length)}" font-weight="bold" fill="#fff" letter-spacing="2">${esc(L[0])}</text></g>
   <g opacity="${b}"><rect x="440" y="360" width="400" height="8" fill="#b8322a"/><text x="640" y="420" text-anchor="middle" font-size="32" font-weight="bold" fill="#ffd21f">${esc(L[1] || '')}</text></g>`;
}
function badgeFor(i) { // latest badge defined at or before scene i
  for (let k = i; k >= 0; k--) if (SC[k].v.badge !== undefined) return SC[k].v.badge;
  return null;
}

function frameLong(t) {
  let i = 0; while (i + 1 < SC.length && t >= starts[i + 1]) i++;
  const s = SC[i], lt = t - starts[i], dur = (i + 1 < SC.length ? starts[i + 1] : DUR) - starts[i];
  let out = sceneSvg(s.v, t, lt, dur);
  // crossfade from previous scene
  const cf = s.v.cut ? 1 : clamp(lt / .28);
  if (i > 0 && cf < 1) out = sceneSvg(SC[i - 1].v, t, t - starts[i - 1], starts[i] - starts[i - 1]) + `<g opacity="${ease(cf)}">${out}</g>`;
  // title card sits in the pause before scene TC
  const inTC = TC > 0 && i === TC - 1 && t > B[i][1] + .15;
  if (inTC) out = titleCard(t - B[i][1] - .15);
  const bd = badgeFor(i);
  const hideOverlay = inTC || s.v.bg === 'black';
  let ov = `<rect width="1280" height="720" fill="url(#vig)"/>`;
  if (!hideOverlay) {
    ov += badgeSvg(bd && bd[0], bd && bd[1], 1, false);
    if (s.first && s.chap.title) ov += chapterSvg(s.chap.title, lt);
  }
  ov += captionSvg(t, false);
  return DEFS + out + ov;
}

// ---------- Shorts (vertical): block k shows long scene src, cropped around focus x ----------
function frameShort(k, t) {
  const S = E.shorts[k], SV = window.SHORTV[k], bl = SV.blocks, n = bl.length;
  const st = bl.map((b, i) => i === 0 ? 0 : b[0] - .12);
  let i = 0; while (i + 1 < n && t >= st[i + 1]) i++;
  const blk = i === n - 1 ? Object.assign({}, S.blocks[i], { src: S.blocks[0].src, v: S.blocks[0].v, fx: S.blocks[0].fx, offset: (S.blocks[0].offset || 0) }) : S.blocks[i], src = blk.src;
  const v = blk.v || SC[src].v, lt = t - st[i] + (blk.offset || 0);   // standalone Shorts give each block its own "v"
  const fx_ = blk.fx != null ? blk.fx : (v.fx_short != null ? v.fx_short : (v.focus || 640));
  const x0 = clamp(fx_ - 202.5, 0, 1280 - 405);
  SHORT = { x0 };
  const inner = sceneSvg(v, t, lt, 6);
  const cf = clamp((t - st[i]) / .2);
  let prev = '';
  if (i > 0 && cf < 1) { const pb = S.blocks[i - 1], pv = pb.v || SC[pb.src].v, pfx = pb.fx != null ? pb.fx : (pv.focus || 640); SHORT = { x0: clamp(pfx - 202.5, 0, 875) }; prev = `<svg x="0" y="0" width="1080" height="1920" viewBox="${clamp(pfx - 202.5, 0, 875)} 0 405 720" preserveAspectRatio="xMidYMid slice">${DEFS}${sceneSvg(pv, t, t - st[i - 1], 6)}</svg>`; }
  SHORT = { x0 }; const inner2 = inner; SHORT = null;
  const main = `<svg x="0" y="0" width="1080" height="1920" viewBox="${x0} 0 405 720" preserveAspectRatio="xMidYMid slice" opacity="${prev ? ease(cf) : 1}">${DEFS}${inner}</svg>`;
  const lab = S.label, lw = lab.length * 30 + 70;
  const ov = `<rect width="1080" height="1920" fill="url(#vig)"/><g transform="translate(540,190)"><rect x="${-lw / 2}" y="-46" width="${lw}" height="84" rx="12" fill="#b8322a" stroke="${K}" stroke-width="4"/><text y="14" text-anchor="middle" fill="#fff" font-size="46" font-weight="bold">${esc(lab)}</text></g>
    <text x="540" y="1760" text-anchor="middle" fill="#fff" font-size="38" font-weight="bold" stroke="#000" stroke-width="6" paint-order="stroke">${esc(S.footer || ('Full story: ' + E.title))}</text>` + captionSvg(t, true, SV.words);
  return DEFS + prev + main + ov;
}

// ---------- thumbnail ----------
function frameThumb() {
  const v = JSON.parse(JSON.stringify(SC[E.thumb_scene || 0].v)); (v.items || []).forEach(it => { if (it.x != null) it.x += (E.thumb_dx || 0); }); v.cam = 'none';
  const lines = (E.thumb_text || E.title).toUpperCase().split('\n');
  const tx = lines.map((l, k) => `<text x="60" y="${300 + k * 120}" font-size="${k === 0 ? 112 : 96}" font-weight="bold" fill="${k === 0 ? '#ffd21f' : '#fff'}" stroke="#000" stroke-width="14" paint-order="stroke" stroke-linejoin="round">${esc(l)}</text>`).join('');
  return DEFS + `${sceneSvg(v, E.thumb_t || 3, E.thumb_t || 3, 6)}<rect width="760" height="720" fill="url(#thg)"/><defs><linearGradient id="thg" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` + tx + `<rect x="60" y="${300 + lines.length * 120 - 70}" width="280" height="14" fill="#b8322a"/>`;
}

window.DUR = DUR;
window.seek = t => { document.getElementById('sv').innerHTML = frameLong(t); };
window.seekShort = (k, t) => { document.getElementById('sv').innerHTML = frameShort(k, t); };
window.thumb = () => { document.getElementById('sv').innerHTML = frameThumb(); };
window.SCENE_STARTS = starts;
})();
