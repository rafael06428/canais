set -e
# file:startframe:endframe (relative to file)
SEGS="m0.mp4:0:1740 p4.mp4:0:538 m0.mp4:2278:3032 rA.mp4:0:2178 rB.mp4:0:2180 m1.mp4:0:3121 rC.mp4:0:1179 t1.mp4:0:1544 t2.mp4:0:1544"
IN=""; F=""; i=0
for s in $SEGS; do IFS=: read f a b <<< "$s"; IN="$IN -i $f"; F="$F[$i:v]trim=start_frame=$a:end_frame=$b,setpts=PTS-STARTPTS[v$i];"; i=$((i+1)); done
C=""; for j in $(seq 0 $((i-1))); do C="$C[v$j]"; done
ffmpeg -y -loglevel error $IN -i mix.wav -filter_complex "$F${C}concat=n=$i:v=1:a=0[v]" -map "[v]" -map $i:a -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest -movflags +faststart long.mp4
ffprobe -v error -show_entries format=duration,size -of default=nw=1 long.mp4
