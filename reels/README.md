# Reels (narração por IA) — fluxo v1

Vertical 1080×1920, 30–45 s, sem editor: Edge TTS (voz + tempo de cada palavra) → HyperFrames (cenas em código + legenda palavra por palavra) → FFmpeg.
Folha de estilo v1 "IA na prática": fundo quase preto com grade, um acento verde-limão, Archivo Black nos títulos, Montserrat 800 nas legendas, JetBrains Mono para código; corte com flash + punch-in a cada frase; batida 100 bpm com whoosh nas trocas; fim que volta ao começo (loop).

1. `r/lines.json` (frases) → `HTTPS_PROXY=… python voice.py r` → voice.wav + words.json
2. `r/scenes.py` (uma cena por frase: html + js GSAP) → `python build_r.py r proj` → index.html do projeto HyperFrames
3. `python music.py r proj/assets/audio/music.wav`; `hyperframes check`, `snapshot`, `render`; loudnorm -14 LUFS.
Teste: r01 ("Zero editor de vídeo"), 2026-12-15.
