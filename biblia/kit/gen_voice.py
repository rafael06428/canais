"""Voice for an Escrituras Iluminadas episode: voice/lines.json -> voice/NN.wav (48 kHz mono, silence trimmed) + voice/timing.json
timing: each line starts after the previous one ends + GAP (bigger gaps where 'gap' is set on a line). Needs edge-tts; run with HTTPS_PROXY set."""
import os, sys, json, asyncio, subprocess, edge_tts
D = sys.argv[1]; L = json.load(open(f'{D}/lines.json'))
VOICE, RATE, PITCH, PROXY = 'pt-BR-AntonioNeural', '+8%', '-4Hz', os.environ.get('HTTPS_PROXY')
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
async def main():
    t = float(L[0].get('gap', .5)); out = []
    for l in L:
        for a in range(12):
            try: await edge_tts.Communicate(l['say'], VOICE, rate=l.get('rate', RATE), pitch=PITCH, proxy=PROXY).save(f'{D}/{l["id"]}.mp3'); break
            except Exception: await asyncio.sleep(2 + a)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{D}/{l["id"]}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',f'{D}/{l["id"]}.wav'], check=True)
        d = round(dur(f'{D}/{l["id"]}.wav'), 3)
        if l is not L[0]: t += float(l.get('gap', .6))
        out.append({'id': l['id'], 's': round(t, 3), 'e': round(t + d, 3), 'sub': l['sub']}); t += d
    json.dump(out, open(f'{D}/timing.json', 'w'), indent=1, ensure_ascii=False)
    for o in out: print(o['id'], o['s'], o['e'])
asyncio.run(main())
