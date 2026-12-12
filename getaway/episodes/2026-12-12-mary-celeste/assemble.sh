set -e
ffmpeg -y -loglevel error -i r0.mp4 -i video.mp4 -i mix.wav -filter_complex "[0:v]trim=start_frame=0:end_frame=480,setpts=PTS-STARTPTS[v0];[1:v]trim=start_frame=480,setpts=PTS-STARTPTS[v1];[v0][v1]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest -movflags +faststart long.mp4
ffprobe -v error -show_entries format=duration,size -of default=nw=1 long.mp4
