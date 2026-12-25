const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array};
vm.createContext(ctx);vm.runInContext('const I={};const $=()=>null;const SET=()=>0;'+fs.readFileSync('/home/claude/gc/ep/hh_icons.js','utf8')+';globalThis.I=I;globalThis.PIR=PIR;',ctx);const {I,PIR}=ctx;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 50%,#17405e 0%,#06131f 60%,#02080e 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:50px;color:#7fd6ff;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}</style></head><body>
<div style="position:absolute;left:24px;top:110px;transform:rotate(-3deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.tv(640,PIR(640,'tp'),'11','tt')}</div>
<div class="t1" style="left:705px;top:80px">CHICAGO · NOV 22, 1987</div>
<div class="t2" style="left:700px;top:160px;font-size:150px">TV PIRATE<br><span class="t3">NEVER<br>CAUGHT</span></div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
