const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array};
vm.createContext(ctx);vm.runInContext('const I={};const $=()=>null;const LINE=()=>"";const DOT=()=>"";'+fs.readFileSync('/home/claude/gc/ep/kh_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 55%,#17405e 0%,#06131f 60%,#02080e 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:44px;color:#7fd6ff;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7);white-space:nowrap}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}
.tag{position:absolute;left:150px;top:520px;transform:rotate(-8deg);background:#ff3b47;color:#fff;font-size:62px;padding:4px 26px;border:6px solid #fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6)}</style></head><body>
<div style="position:absolute;left:30px;top:90px;transform:rotate(-7deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.khlet(520,'t1')}</div>
<div style="position:absolute;left:120px;top:270px;transform:rotate(6deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.khlet(480,'t2')}</div>
<div class="tag">DNA: NOT A PRINCE</div>
<div class="t1" style="left:705px;top:70px">KASPAR HAUSER · 1828</div>
<div class="t2" style="left:690px;top:150px;font-size:136px">WHO<br>WAS<br><span class="t3">THIS BOY?</span></div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
