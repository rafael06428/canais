import os, json, asyncio, subprocess, edge_tts
segs = json.load(open('/home/claude/davi/tts/segs_pm_alex.json'))
VOICE, RATE, PROXY = 'pt-BR-AntonioNeural', '+8%', os.environ.get('HTTPS_PROXY')
def dur(p): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
async def main():
    out = []
    for s in segs:
        for a in range(10):
            try: await edge_tts.Communicate(s['text'], VOICE, rate=('+25%' if s['id']=='09' else RATE), pitch='-4Hz', proxy=PROXY).save(f'{s["id"]}.mp3'); break
            except Exception as e: await asyncio.sleep(2)
        w = f'{s["id"]}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{s["id"]}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',w], check=True)
        out.append({'id': s['id'], 's': s['start'], 'e': s['end'], 'd': round(dur(w), 3)})
    # film clock: every line keeps the story's gaps, each line lasts as long as the new voice
    f = out[0]['s']; keys = [[0, 0]]
    for i, o in enumerate(out):
        if i: f = keys[-1][1] + (o['s'] - out[i-1]['e'])
        o['f'] = round(f, 3); keys += [[o['s'], round(f, 3)], [o['e'], round(f + o['d'], 3)]]
    keys.append([62.5, round(keys[-1][1] + (62.5 - out[-1]['e']), 3)])
    json.dump({'lines': out, 'keys': keys}, open('warp.json', 'w'), indent=1)
    for o in out: print(o)
    print('film duration', keys[-1][1])
asyncio.run(main())
