const fs=require('fs'),vm=require('vm');const ctx={rnd:s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)},$:()=>({}),Math,Object,Array,sfx:()=>{},eo:x=>x,p:()=>0};
vm.createContext(ctx);const E='/home/claude/canais/getaway/episodes/2026-12-18-carroll-deering-1921/deer_icons.js';
vm.runInContext('const I={};'+fs.readFileSync(E,'utf8').replace(/^const resetT.*$/m,'')+fs.readFileSync('/home/claude/gc/mapgen/map.js','utf8')+fs.readFileSync('/home/claude/gc/ep/jy_icons.js','utf8')+';globalThis.I=I;globalThis.WAVES=WAVES;',ctx);
const {I,WAVES}=ctx;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 45%,#17405e 0%,#06131f 60%,#02080e 100%);font-family:Anton}
.t1{position:absolute;font-size:64px;color:#e2bd4e;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}</style></head><body>
<div style="position:absolute;left:-10px;top:200px;transform:rotate(16deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))">${I.joy(700,{wreck:1,lights:1})}</div>
<svg style="position:absolute;left:0;top:0" width="1280" height="720">${WAVES('tw',540,4,1280,45,'#0c3550',720)}</svg>
<div style="position:absolute;left:40px;top:40px;filter:drop-shadow(0 10px 20px rgba(0,0,0,.6))">${I.clk(170)}</div>
<div class="t2" style="left:230px;top:70px;font-size:96px">10:25</div>
<div class="t1" style="left:720px;top:60px">MV JOYITA · 1955</div>
<div class="t2" style="left:714px;top:150px;font-size:150px">COULDN'T<br><span class="t3">SINK</span></div>
<div class="t2" style="left:720px;top:500px;font-size:76px;color:#e6f1f6">25 PEOPLE GONE</div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
