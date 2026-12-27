import sys, subprocess, numpy as np, soundfile as sf
for c in sys.argv[1:]:
    subprocess.run(f'ffmpeg -v error -y -i canva/{c}.mp4 -ac 1 -ar 16000 -af highpass=f=150,lowpass=f=3500 -f wav /tmp/{c}_v.wav',shell=True)
    x,sr=sf.read(f'/tmp/{c}_v.wav'); w=int(.05*sr)
    e=np.array([20*np.log10(np.sqrt(np.mean(x[i:i+w]**2))+1e-9) for i in range(0,len(x)-w,w)])
    floor=np.percentile(e,10); th=max(floor+12,-38)
    on=e>th; segs=[]; s=None
    for i,v in enumerate(on):
        if v and s is None: s=i
        if not v and s is not None:
            segs.append([s*.05,i*.05]); s=None
    if s is not None: segs.append([s*.05,len(on)*.05])
    m=[]
    for a,b in segs:
        if m and a-m[-1][1]<0.3: m[-1][1]=b
        else: m.append([a,b])
    m=[(round(a,2),round(b,2)) for a,b in m if b-a>0.15]
    print(c, 'th',round(th), m)
