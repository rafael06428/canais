const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array,MG:()=>''};
vm.createContext(ctx);vm.runInContext('const I={};'+fs.readFileSync('/home/claude/gc/ep/map.js','utf8')+fs.readFileSync('/home/claude/gc/ep/mx_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 50%,#17405e 0%,#06131f 60%,#02080e 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:52px;color:#e2bd4e;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}</style></head><body>
<div style="position:absolute;left:30px;top:330px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))">${I.sbag(620,true,'tb')}</div>
<div style="position:absolute;left:170px;top:60px;transform:rotate(-8deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.jmask(300)}</div>
<div style="position:absolute;left:400px;top:150px;transform:rotate(10deg);filter:drop-shadow(0 16px 30px rgba(0,0,0,.8))">${I.wrap(230)}</div>
<div class="t1" style="left:700px;top:70px">MEXICO · DEC 24, 1985</div>
<div class="t2" style="left:694px;top:150px;font-size:138px">HIDDEN IN<br><span class="t3">TOILET<br>PAPER</span></div>
<div class="t2" style="left:700px;top:600px;font-size:62px">111 STOLEN TREASURES</div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
