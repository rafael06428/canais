import sys, numpy as np, soundfile as sf, subprocess
for c in sys.argv[1:]:
    subprocess.run(f'ffmpeg -v error -y -i canva/{c}.mp4 -ac 1 -ar 16000 -f wav /tmp/{c}_p.wav',shell=True)
    x,sr=sf.read(f'/tmp/{c}_p.wav'); w=int(.04*sr); hop=int(.02*sr)
    out=[]
    for i in range(0,len(x)-w,hop):
        f=x[i:i+w]*np.hanning(w); f=f-f.mean()
        ac=np.correlate(f,f,'full')[w-1:]
        if ac[0]<1e-6: out.append(0);continue
        lo,hi=int(sr/300),int(sr/70)
        r=ac[lo:hi].max()/ac[0]; rms=np.sqrt(np.mean(f**2))
        out.append(1 if (r>0.45 and rms>0.004) else 0)
    out=np.array(out)
    k=np.convolve(out,np.ones(10)/10,'same')>0.35
    segs=[];s=None
    for i,v in enumerate(k):
        if v and s is None:s=i
        if not v and s is not None: segs.append((round(s*.02,2),round(i*.02,2)));s=None
    if s is not None: segs.append((round(s*.02,2),round(len(k)*.02,2)))
    print(c,[g for g in segs if g[1]-g[0]>.15])
