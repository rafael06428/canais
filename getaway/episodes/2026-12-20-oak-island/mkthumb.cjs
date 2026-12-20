const fs=require('fs'),vm=require('vm');const ctx={rnd:s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)},$:()=>({}),Math,Object,Array,sfx:()=>{},eo:x=>x,p:()=>0};
vm.createContext(ctx);vm.runInContext('const I={};'+fs.readFileSync('oak_icons.js','utf8')+';globalThis.I=I;globalThis.PIT=PIT;',ctx);
const {I,PIT}=ctx;
fs.writeFileSync('thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 30% 50%,#17405e 0%,#06131f 62%,#02080e 100%);font-family:Anton}
.t1{position:absolute;font-size:74px;color:#e2bd4e;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.02;text-shadow:0 6px 30px rgba(0,0,0,.7)}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.5))}#twt{opacity:.9}#tmk{filter:drop-shadow(0 0 10px #ff6b3d)}</style></head><body>
<div style="position:absolute;left:20px;top:-50px">${PIT(520,'t',{q:false,scale:false,tree:false,logs:[14,28]})}</div>
<div style="position:absolute;left:50px;top:400px;transform:rotate(-6deg)">${I.slab(470,true,'t')}</div>
<div class="t1" style="left:590px;top:50px">OAK ISLAND</div>
<div class="t2" style="left:584px;top:140px;font-size:200px">A SALES<br><span class="t3">PITCH?</span></div>
<div class="t2" style="left:590px;top:580px;font-size:78px;color:#9dbccd">THE CODE · 1893</div>
<div class="vig"></div></body></html>`.replace(/(id="twt"[^>]*) opacity="0"/,'$1').replace('id="twt" x="212" y="300"','id="twt" x="212" y="330"'));
