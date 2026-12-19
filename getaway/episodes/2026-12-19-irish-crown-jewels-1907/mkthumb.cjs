const fs=require('fs'),vm=require('vm');const ctx={rnd:s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)},$:()=>({}),Math,Object,Array,sfx:()=>{},eo:x=>x,p:()=>0};
vm.createContext(ctx);vm.runInContext('const I={};'+fs.readFileSync('icj_icons.js','utf8')+';globalThis.I=I;',ctx);
const I=ctx.I;
fs.writeFileSync('thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 30% 50%,#17405e 0%,#06131f 62%,#02080e 100%);font-family:Anton}
.t1{position:absolute;font-size:52px;color:#e2bd4e;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.02;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}#gh{filter:drop-shadow(0 0 12px #9ac0ff)}#gh path,#gh ellipse{stroke:#cfe0ff;stroke-width:6}</style></head><body>
<div style="position:absolute;left:30px;top:60px;transform:rotate(-3deg)">${I.jbox(690,false)}</div>
<div class="t1" style="left:772px;top:64px">IRISH CROWN JEWELS</div>
<div class="t2" style="left:766px;top:140px;font-size:200px">EMPTY<br><span class="t3">BOX</span></div>
<div class="t2" style="left:770px;top:572px;font-size:70px;color:#9dbccd">MAILED BACK 1928</div>
<div class="vig"></div></body></html>`);
