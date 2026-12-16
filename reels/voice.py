"""AI narration with word timings: lines.json -> voice.wav + words.json (each word: text, start, end in seconds).
Edge TTS (free, Microsoft) gives the word boundaries itself, so no transcription is needed."""
import os, sys, json, asyncio, subprocess, edge_tts
D = sys.argv[1]; L = json.load(open(f'{D}/lines.json')); VOICE = os.environ.get('VOICE', 'pt-BR-AntonioNeural'); RATE = os.environ.get('RATE', '+12%')
PROXY = os.environ.get('HTTPS_PROXY')
async def one(text, path):
    words = []; 
    for a in range(10):
        try:
            c = edge_tts.Communicate(text, VOICE, rate=RATE, pitch='-2Hz', proxy=PROXY, boundary='WordBoundary'); audio = b''; words = []
            async for ch in c.stream():
                if ch['type'] == 'audio': audio += ch['data']
                elif ch['type'] == 'WordBoundary': words.append({'w': ch['text'], 's': ch['offset'] / 1e7, 'e': (ch['offset'] + ch['duration']) / 1e7})
            open(path, 'wb').write(audio); return words
        except Exception as e: await asyncio.sleep(2 + a)
    raise SystemExit('tts failed')
async def main():
    t = 0.15; allw = []; parts = []
    for i, l in enumerate(L):
        mp3 = f'{D}/l{i:02d}.mp3'; ws = await one(l['say'], mp3)
        wav = f'{D}/l{i:02d}.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-ar', '48000', '-ac', '1', wav], check=True)
        d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]))
        lead = ws[0]['s'] if ws else 0; tail = d - (ws[-1]['e'] if ws else d)
        start = t - lead + (l.get('gap', 0))
        for w in ws: allw.append({'w': w['w'], 's': round(start + w['s'], 3), 'e': round(start + w['e'], 3), 'line': i})
        parts.append((wav, start)); l['s'] = round(start + lead, 3); l['e'] = round(start + (ws[-1]['e'] if ws else d), 3)
        t = l['e'] + .12
    total = t + .2
    cmd = ['ffmpeg', '-y', '-loglevel', 'error']; flt = []
    for k, (w, s) in enumerate(parts): cmd += ['-i', w]; flt.append(f'[{k}]adelay={int(max(0, s) * 1000)}|{int(max(0, s) * 1000)}[a{k}]')
    flt.append(''.join(f'[a{k}]' for k in range(len(parts))) + f'amix=inputs={len(parts)}:normalize=0,atrim=0:{total:.3f}[o]')
    subprocess.run(cmd + ['-filter_complex', ';'.join(flt), '-map', '[o]', '-ar', '48000', f'{D}/voice.wav'], check=True)
    json.dump({'total': round(total, 3), 'lines': L, 'words': allw}, open(f'{D}/words.json', 'w'), ensure_ascii=False, indent=1)
    print('total', round(total, 2), 'words', len(allw))
asyncio.run(main())
