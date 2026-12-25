export NODE_PATH=$(npm root -g) VW=1080 VH=1920
for s in myth facts open; do cd /home/claude/gc/shorts/$s && node sfx.cjs >/dev/null 2>&1 && node render.cjs > render.log 2>&1 && python3 mix.py > mix.log 2>&1 && bash finish.sh > fin.log 2>&1 && mv long.mp4 short.mp4; done
echo ALLDONE > /home/claude/gc/shorts/done.txt
