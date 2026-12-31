const fs=require('fs'),vm=require('vm');const ctx={Math,Object,Array,String};
vm.createContext(ctx);vm.runInContext('const I={};const $=()=>null;const SET=()=>{};'+fs.readFileSync('/home/claude/gc/ep/bs_icons.js','utf8')+';globalThis.I=I;',ctx);const {I}=ctx;
const wv=[0,1,2,3].map(i=>`<circle cx="330" cy="250" r="${120+i*70}" fill="none" stroke="#7fd6ff" stroke-width="8" opacity="${.8-i*.18}"/>`).join('');
fs.writeFileSync('/home/claude/gc/thumb.html',`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:radial-gradient(ellipse at 28% 45%,#1f3a50 0%,#0b1a26 55%,#06131f 100%);font-family:Anton}
.t1{position:absolute;white-space:nowrap;font-size:42px;color:#7fd6ff;letter-spacing:2px;line-height:1}.t2{position:absolute;color:#e6f1f6;line-height:1.0;text-shadow:0 6px 30px rgba(0,0,0,.7);white-space:nowrap}.t3{color:#ff6b3d}.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 62%,rgba(0,0,0,.55))}
.tag{position:absolute;left:40px;top:600px;transform:rotate(-4deg);background:#ff3b47;color:#fff;font-size:46px;padding:4px 24px;border:6px solid #fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6)}</style></head><body>
<svg style="position:absolute;left:0;top:0" width="700" height="720">${wv}</svg>
<div style="position:absolute;left:230px;top:40px;transform:rotate(-8deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.walkie(250,'tw').replace(/opacity="0"/g,'opacity="1"')}</div>
<div style="position:absolute;left:30px;top:380px;transform:rotate(4deg);filter:drop-shadow(0 20px 40px rgba(0,0,0,.8))">${I.cass(380,'tc').replace('opacity=".25"','opacity="1"')}</div>
<div class="tag">POLICE STILL MISSED IT</div>
<div class="t1" style="left:690px;top:70px">BAKER STREET ROBBERY · 1971</div>
<div class="t2" style="left:680px;top:135px;font-size:160px">THEY<br>HEARD IT<br><span class="t3">LIVE</span></div>
<div class="vig"></div></body></html>`);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file:///home/claude/gc/thumb.html');await p.waitForTimeout(400);await p.screenshot({path:'/home/claude/gc/thumb.jpg',type:'jpeg',quality:90});await b.close();})();
