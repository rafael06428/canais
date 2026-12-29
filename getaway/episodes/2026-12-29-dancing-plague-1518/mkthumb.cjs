const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array};
vm.createContext(ctx);vm.runInContext('const I={};const $=()=>null;const LINE=()=>"";const DOT=()=>"";const SVG=()=>"";'+fs.readFileSync('/home/claude/gc/ep/dp_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
const pose=(s,a)=>s.replace(/<g id="(\w+)(aL|aR|lL|lR)">/g,(m,id,k)=>`<g id="${id}${k}" transform="rotate(${{aL:-70,aR:70,lL:20,lR:-25}[k]*a} ${{aL:'45 68',aR:'75 68',lL:'50 168',lR:'70 168'}[k]})">`);
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 55%,#4a1a22 0%,#1a0a10 55%,#06131f 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:44px;color:#7fd6ff;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7);white-space:nowrap}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}
.tag{position:absolute;left:60px;top:560px;transform:rotate(-6deg);background:#ff3b47;color:#fff;font-size:54px;padding:4px 26px;border:6px solid #fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6)}</style></head><body>
<div style="position:absolute;left:40px;top:120px;transform:rotate(-8deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${pose(I.dpd(190,'x1','#3a2a5a',true),1)}</div>
<div style="position:absolute;left:250px;top:80px;transform:rotate(6deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${pose(I.dpd(210,'x2','#4a2030',true),-1)}</div>
<div style="position:absolute;left:460px;top:150px;transform:rotate(-4deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${pose(I.dpd(170,'x3','#1f4a3a',true),.8)}</div>
<div class="tag">1518 RECORDS: NO DEATHS</div>
<div class="t1" style="left:700px;top:70px">STRASBOURG · 1518</div>
<div class="t2" style="left:690px;top:140px;font-size:150px">DANCED<br>TO<br><span class="t3">DEATH?</span></div>
<div class="vig"></div></body></html>`);
