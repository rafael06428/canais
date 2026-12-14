"""subtitles_pt.srt from the same LINES table as film.js (subtitles are burned in, so the .srt is not named like the video)."""
import os, json, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.abspath(os.path.join(HERE, '../..'))
js = ("const fs=require('fs');const lerp=(a,b,t)=>a+(b-a)*t;eval(fs.readFileSync(process.argv[2],'utf8').replace(/.use strict.;/,'').replace(/const /g,'var '));const s=fs.readFileSync(process.argv[1],'utf8');const a=s.indexOf('const LINES = [');const b=s.indexOf('const SUBS = [];');"
      "const c=s.indexOf('let FR,');eval(s.slice(a,c).replace(/const /g,'var '));console.log(JSON.stringify(SUBS.map(x=>({t0:+x[0].toFixed(3),t1:+x[1].toFixed(3),text:x[2]}))));")
out = subprocess.run(['node', '-e', js, os.path.join(HERE, 'film.js'), os.path.join(HERE, 'warp.js')], capture_output=True, text=True, check=True).stdout
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); open(os.path.join(HERE, 'out', 'cues.json'), 'w').write(out)
subprocess.run([sys.executable, os.path.join(LIB, 'core/render/srt.py'), os.path.join(HERE, 'out', 'cues.json'), os.path.join(HERE, 'subtitles_pt.srt')], check=True)
