const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array};
vm.createContext(ctx);vm.runInContext('const I={};const $=()=>null;const cl=x=>Math.max(0,Math.min(1,x));const rnd=s=>{const x=Math.sin(s*12.9898)*43758.5453;return x-Math.floor(x)};'+fs.readFileSync('/home/claude/gc/ep/lv_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 55%,#17405e 0%,#06131f 60%,#02080e 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:44px;color:#7fd6ff;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7);white-space:nowrap}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}
.tag{position:absolute;left:300px;top:110px;transform:rotate(-10deg);background:#ff3b47;color:#fff;font-size:70px;padding:4px 28px;border:6px solid #fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6)}
.floor{position:absolute;left:0;top:560px;width:700px;height:160px;background:#132a3b;border-top:6px solid #9dbccd}</style></head><body>
<div class="floor"></div>
<div style="position:absolute;left:20px;top:150px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.crown(640,'tc',true).replace(/<g id="tceg"[\s\S]*?<\/g>/,'')}</div>
<div class="tag">&euro;88M HEIST</div>
<div class="t1" style="left:705px;top:70px">LOUVRE · 8 MINUTES · 2025</div>
<div class="t2" style="left:690px;top:150px;font-size:128px">THEY<br>DROPPED<br><span class="t3">THE CROWN</span></div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
