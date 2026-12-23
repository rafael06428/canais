const fs=require('fs'),vm=require('vm');const ctx={rnd:s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)},$:()=>null,Math,Object,Array,MG:()=>''};
vm.createContext(ctx);vm.runInContext('const I={};'+fs.readFileSync('/home/claude/gc/ep/sm_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 45%,#17405e 0%,#06131f 60%,#02080e 100%);font-family:Anton}
.t1{position:absolute;font-size:60px;color:#e2bd4e;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}</style></head><body>
<div style="position:absolute;left:90px;top:150px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))">${I.bust(470,'tb').replace('id="tbh" opacity="0"','id="tbh" opacity="1"').replace('M152 222 Q180 232 208 222','M156 224 H204').replace('viewBox="0 0 360 414"','viewBox="0 -20 360 434"')}</div>
<div style="position:absolute;left:20px;top:520px;transform:rotate(-7deg);filter:drop-shadow(0 16px 30px rgba(0,0,0,.8))">${I.scrap(560,'ts')}</div>
<div class="t1" style="left:690px;top:60px">SOMERTON MAN · 1948</div>
<div class="t2" style="left:684px;top:140px;font-size:150px">NAMED BY<br><span class="t3">A HAIR</span></div>
<div class="t2" style="left:690px;top:480px;font-size:72px">73 YEARS LATER</div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
