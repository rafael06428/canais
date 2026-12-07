const fs = require('fs'); const I = {}; eval(fs.readFileSync('mona_icons.js', 'utf8'));
const mona = I.mona(190);
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 35% 50%,#0f2a3e 0%,#06131f 60%,#02080e 100%);font-family:Inter}
.card{position:absolute;left:50px;top:120px;width:600px;height:470px;background:#0e2232;border:4px solid #5d7486;border-radius:10px;transform:rotate(-3deg);box-shadow:0 30px 80px rgba(0,0,0,.8);overflow:hidden}
.h{position:absolute;left:24px;top:18px;font-family:"DejaVu Sans Mono";font-size:20px;letter-spacing:3px;color:#9dbccd}
.out{position:absolute;left:170px;top:70px;width:230px;height:320px;border:5px dashed #9dbccd;background:#132a3b}
.hk{position:absolute;width:26px;height:26px;border-radius:13px;background:#5d7486;border:4px solid #e6f1f6}
.stamp{position:absolute;border:9px solid #ff3b47;color:#ff3b47;font-family:Anton;font-size:56px;padding:2px 26px;transform:rotate(-12deg);letter-spacing:3px;background:rgba(6,19,31,.6)}
.t1{position:absolute;left:690px;top:110px;font-family:Anton;font-size:62px;color:#9dbccd;letter-spacing:2px;line-height:1}
.t2{position:absolute;left:685px;top:195px;font-family:Anton;font-size:128px;white-space:nowrap;color:#e6f1f6;line-height:.98;text-shadow:0 6px 30px rgba(0,0,0,.6)}
.t3{color:#ff6b3d}
.bar{position:absolute;left:690px;top:600px;width:520px;height:14px;background:#ff6b3d}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(0,0,0,.65))}
</style></head><body>
<div class="card"><div class="h">LOUVRE · SALON CARRÉ · 1911</div><div class="out"></div>
<div class="hk" style="left:177px;top:77px"></div><div class="hk" style="left:367px;top:77px"></div><div class="hk" style="left:177px;top:357px"></div><div class="hk" style="left:367px;top:357px"></div>
<div style="position:absolute;left:24px;bottom:14px;font-size:13px;letter-spacing:2px;color:#5d7486;font-family:'DejaVu Sans Mono'">ILLUSTRATION · THE EMPTY WALL, AUGUST 1911</div></div>
<div style="position:absolute;left:470px;top:260px;transform:rotate(14deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${mona}</div>
<div class="stamp" style="left:90px;top:470px">STOLEN</div>
<div class="t1">THE MONA LISA</div>
<div class="t2">STOLEN.<br>THEN<br><span class="t3">FAMOUS</span></div>
<div class="bar"></div>
<div class="vig"></div>
</body></html>`;
fs.writeFileSync('thumb.html', html);
