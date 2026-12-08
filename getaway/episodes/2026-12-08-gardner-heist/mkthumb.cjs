const fs = require('fs');
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 30% 50%,#1a2a30 0%,#06131f 60%,#02080e 100%);font-family:Inter}
.wall{position:absolute;left:0;top:70px;width:690px;height:580px;background:linear-gradient(180deg,#2c2a22,#1d1c17);box-shadow:inset 0 0 120px rgba(0,0,0,.7)}
.fr{position:absolute;background:#b8862e;border-radius:6px;box-shadow:0 30px 70px rgba(0,0,0,.8)}
.fr i{position:absolute;inset:14px;border:6px solid #e0b450}
.fr b{position:absolute;inset:30px;background:#0b1a26;border:4px dashed #5d7486}
.stamp{position:absolute;border:9px solid #ff3b47;color:#ff3b47;font-family:Anton;font-size:60px;padding:2px 26px;transform:rotate(-10deg);letter-spacing:3px;background:rgba(6,19,31,.7)}
.t1{position:absolute;left:730px;top:110px;font-family:Anton;font-size:52px;color:#9dbccd;letter-spacing:2px;line-height:1}
.t2{position:absolute;left:725px;top:190px;font-family:Anton;font-size:116px;white-space:nowrap;color:#e6f1f6;line-height:.97;text-shadow:0 6px 30px rgba(0,0,0,.6)}
.t3{color:#ff6b3d}
.bar{position:absolute;left:730px;top:625px;width:500px;height:14px;background:#ff6b3d}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(0,0,0,.6))}
</style></head><body>
<div class="wall"></div>
<div class="fr" style="left:60px;top:140px;width:330px;height:420px"><i></i><b></b></div>
<div class="fr" style="left:420px;top:190px;width:230px;height:300px"><i></i><b></b></div>
<div class="stamp" style="left:120px;top:470px">STILL MISSING</div>
<div style="position:absolute;left:24px;top:668px;font-family:'DejaVu Sans Mono';font-size:15px;letter-spacing:2px;color:#5d7486">ILLUSTRATION · EMPTY FRAMES, GARDNER MUSEUM</div>
<div class="t1">$500M ART HEIST · 1990</div>
<div class="t2">THE FRAMES<br>ARE STILL<br><span class="t3">EMPTY</span></div>
<div class="bar"></div><div class="vig"></div>
</body></html>`;
fs.writeFileSync('thumb.html', html);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+__dirname+'/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'thumb.jpg',type:'jpeg',quality:90});await b.close();})();
