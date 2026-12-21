const fs=require('fs'),vm=require('vm');const ctx={rnd:s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)},$:()=>({}),Math,Object,Array,sfx:()=>{},eo:x=>x,p:()=>0};
vm.createContext(ctx);vm.runInContext('const I={};'+fs.readFileSync('vm_icons.js','utf8')+';globalThis.I=I;',ctx);
const {I}=ctx;
fs.writeFileSync('thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 30% 50%,#17405e 0%,#06131f 62%,#02080e 100%);font-family:Anton}
.t1{position:absolute;font-size:70px;color:#e2bd4e;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.02;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.5))}#tvl0,#tvl1,#tvl2,#tvl3,#tvl4{stroke:#b83a2a}</style></head><body>
<div style="position:absolute;left:60px;top:40px;transform:rotate(-4deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))">${I.vpage(460,'tv',{seed:7})}</div>
<div class="t1" style="left:600px;top:60px">VOYNICH MANUSCRIPT</div>
<div class="t2" style="left:594px;top:150px;font-size:190px">NOBODY<br><span class="t3">CAN READ</span></div>
<div class="t2" style="left:600px;top:580px;font-size:74px;color:#9dbccd">600 YEARS · 0 WORDS</div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+__dirname+'/thumb.html');await p.waitForTimeout(300);await p.screenshot({path:'thumb.jpg',type:'jpeg',quality:90});await b.close();})();
