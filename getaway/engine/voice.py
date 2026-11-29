"""Narração (edge-tts, voz en-US-AndrewMultilingualNeural) com o tempo de cada palavra.

usage: python3 voice.py   (na pasta do episódio, com script.json = lista de blocos de texto em inglês)
Gera voice.wav (48 kHz mono), voice.json {"total", "blocks": [{"start","dur","text","words":[{"w","t","d"}]}]}
e timing.js (window.TIMING=...) para a página de animação.
Cada bloco = uma cena. Pausa de GAP s entre blocos.
"""
import ssl, os, json, asyncio, subprocess
import edge_tts.communicate as c

c._SSL_CTX = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE") or "/root/.ccr/ca-bundle.crt") \
    if os.path.exists(os.environ.get("SSL_CERT_FILE") or "/root/.ccr/ca-bundle.crt") else c._SSL_CTX
import edge_tts

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+6%"
GAP = 0.45
PROXY = os.environ.get("HTTPS_PROXY") or None


async def tts(text, tries):
    last = None
    for attempt in range(tries):   # o serviço da Edge às vezes derruba conexões: tenta de novo
        try:
            try:
                com = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary", proxy=PROXY)
            except TypeError:
                com = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
            words, audio = [], bytearray()
            async for ch in com.stream():
                if ch["type"] == "audio": audio += ch["data"]
                elif ch["type"] == "WordBoundary":
                    words.append({"w": ch["text"], "t": ch["offset"] / 1e7, "d": ch["duration"] / 1e7})
            if not audio: raise RuntimeError("empty audio")
            return words, bytes(audio)
        except Exception as e:
            last = e; await asyncio.sleep(min(6, 1 + attempt))
    raise last


def dur_of(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).decode())


async def block(i, text):
    # cache: a block that already has audio + word times for the same text is not requested again
    cache = f"b{i}.words.json"
    if os.path.exists(cache) and os.path.exists(f"b{i}.mp3"):
        c0 = json.load(open(cache))
        if c0.get("text") == text: return c0["words"]
    try:
        words, audio = await tts(text, 4)
        open(f"b{i}.mp3", "wb").write(audio)
    except Exception:
        # the service sometimes refuses a whole block: synthesize it piece by piece (sentences, then comma parts)
        import re
        parts = [x for x in re.split(r"(?<=[.?!])\s+", text) if x.strip()]
        words, t0, wavs = [], 0.0, []
        for j, part in enumerate(parts):
            try:
                ws, au = await tts(part, 8)
                pieces = [(ws, au)]
            except Exception:
                pieces = []
                for q in [x for x in re.split(r"(?<=,)\s+", part) if x.strip()]:
                    pieces.append(await tts(q, 20))
            for k, (ws, au) in enumerate(pieces):
                fn = f"b{i}_{j}_{k}"
                open(fn + ".mp3", "wb").write(au)
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", fn + ".mp3", "-ar", "48000", "-ac", "1", fn + ".wav"], check=True)
                words += [{**w, "t": w["t"] + t0} for w in ws]
                t0 += dur_of(fn + ".wav"); wavs.append(fn + ".wav")
        open(f"b{i}_parts.txt", "w").write("".join(f"file '{w}'\n" for w in wavs))
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"b{i}_parts.txt", "-c:a", "libmp3lame", "-b:a", "192k", f"b{i}.mp3"], check=True)
    json.dump({"text": text, "words": words}, open(cache, "w"))
    return words


async def main():
    blocks = json.load(open("script.json"))
    out, t0, parts = [], 0.0, []
    for i, text in enumerate(blocks):
        words = await block(i, text)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"b{i}.mp3", "-ar", "48000", "-ac", "1", f"b{i}.wav"], check=True)
        dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"b{i}.wav"]).decode())
        out.append({"start": t0, "dur": dur, "text": text, "words": [{**w, "t": w["t"] + t0} for w in words]})
        parts.append(f"b{i}.wav"); t0 += dur + GAP
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", str(GAP), "gap.wav"], check=True)
    open("concat.txt", "w").write("".join(f"file '{p}'\nfile 'gap.wav'\n" for p in parts))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "concat.txt", "-ar", "48000", "-ac", "1", "voice.wav"], check=True)
    V = {"total": t0, "blocks": out}
    json.dump(V, open("voice.json", "w"), indent=1)
    open("timing.js", "w").write("window.TIMING=" + json.dumps(V) + ";")
    print("total", round(t0, 2), "s,", len(out), "blocks")


asyncio.run(main())
