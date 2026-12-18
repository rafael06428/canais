"""Trilha suave e emocional: piano + pad, 72 bpm, C-G-Am-F. uso: music_soft.py DUR out.wav"""
import sys, numpy as np, soundfile as sf
DUR=float(sys.argv[1]); SR=48000; N=int((DUR+6)*SR); out=np.zeros(N); BT=60/72
f=lambda m:440*2**((m-69)/12)
def piano(t0,m,d=1.6,g=.18):
    n=int(d*SR); t=np.arange(n)/SR; fr=f(m)
    w=(np.sin(2*np.pi*fr*t)+.4*np.sin(4*np.pi*fr*t)+.15*np.sin(6*np.pi*fr*t))*np.exp(-t*2.6)*g
    a=int(t0*SR); b=min(N,a+n)
    if b>a: out[a:b]+=w[:b-a]
def pad(t0,ms,d,g=.05):
    n=int(d*SR); t=np.arange(n)/SR; env=np.minimum(1,t/.6)*np.minimum(1,(d-t)/.6)
    w=sum(np.sin(2*np.pi*f(m)*t+np.sin(2*np.pi*.3*t))for m in ms)*env*g
    a=int(t0*SR); b=min(N,a+n)
    if b>a: out[a:b]+=w[:b-a]
CH=[[48,55,60,64],[43,50,55,59],[45,52,57,60],[41,48,53,57]]
t=0;k=0
while t<DUR:
    c=CH[k%4]; pad(t,[x+12 for x in c[1:]],4*BT+.5)
    piano(t,c[0],2.5,.22)
    for j,m in enumerate([c[1]+12,c[2]+12,c[3]+12,c[2]+12]): piano(t+j*BT,m,1.4,.12)
    t+=4*BT;k+=1
fade=int(.4*SR); out[:fade]*=np.linspace(0,1,fade)
out=out[:int(DUR*SR)]; out/=max(1e-9,np.abs(out).max())*1.4
sf.write(sys.argv[2],np.stack([out,out],1),SR)
