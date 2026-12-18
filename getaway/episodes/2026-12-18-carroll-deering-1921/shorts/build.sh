E=/home/claude/canais/getaway/episodes
{ cat $E/2026-12-08-gardner-heist/shorts/shortcommon.js $E/2026-12-15-banco-central-fortaleza/shorts/helpers_base.js; grep -v "^const resetT" ../deer_icons.js; grep "^const NCV" ../mapgen/map.js; cat deer_v.js; } > common.js
for s in myth facts pov; do cat common.js $s/scenes_own.js > $s/scenes.js; (cd $s; python3 -c "t=open('/home/claude/canais/getaway/engine/short_template.html').read();open('index.html','w').write(t.replace('/*SCENES*/',open('scenes.js').read()))"); done
