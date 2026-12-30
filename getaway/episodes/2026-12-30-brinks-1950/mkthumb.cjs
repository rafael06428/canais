const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array,String};
vm.createContext(ctx);vm.runInContext('const I={};const $=()=>null;const LINE=()=>"";const DOT=()=>"";const SVG=()=>"";'+fs.readFileSync('/home/claude/gc/ep/bk_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
const stack=(x,y,r)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 12px 20px rgba(0,0,0,.7))"><svg width="260" height="130" viewBox="0 0 260 130">${[0,1,2,3,4].map(i=>`<rect x="${10+i*3}" y="${80-i*16}" width="230" height="44" rx="6" fill="#8fbf86" stroke="#06131f" stroke-width="4"/>`).join('')}<rect x="110" y="10" width="40" height="118" fill="#e6f1f6" opacity=".8"/></svg></div>`;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 55%,#1f3a50 0%,#0b1a26 55%,#06131f 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:42px;color:#7fd6ff;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7);white-space:nowrap}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}
.tag{position:absolute;left:50px;top:585px;transform:rotate(-5deg);background:#ff3b47;color:#fff;font-size:50px;padding:4px 24px;border:6px solid #fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6)}</style></head><body>
${stack(60,380,-8)}${stack(330,420,6)}
<div style="position:absolute;left:60px;top:90px;transform:rotate(-6deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.bcap(560,'tc',true)}</div>
<div class="tag">THE ONLY CLUE LEFT</div>
<div class="t1" style="left:690px;top:70px">BRINK'S ROBBERY · 1950</div>
<div class="t2" style="left:680px;top:135px;font-size:160px"><span class="t3">$1.1M</span><br>NEVER<br>FOUND</div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
