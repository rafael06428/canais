# Reels "IA na prática": daily production agent

Owner: Rafael (Portuguese, short reports). One vertical Reel per day, in Portuguese (Brazil), AI narration, for new accounts
(Instagram Reels, TikTok, YouTube Shorts) that do not exist yet: **for now, produce and store; do not post anywhere.**
Approved style (2026-12-15): the test `reels/r01` ("Zero editor de vídeo"). Every new Reel must look like it.

## Style sheet v1 (rules, keep all)
- 1080×1920, 30 fps, 28–45 s. Near-black background with a slow drifting grid and a lime glow; ONE accent: lime `#c6ff3d` (pink `#ff2e88` only for a strike/"no").
- Titles Archivo Black uppercase; captions Montserrat 800 uppercase, 3 words max per group, the spoken word lit in lime (template does it); code/terminal JetBrains Mono.
- One scene per sentence: white flash + punch-in (scale 1.12→1, back.out) on every change; inside each scene ONE clear visual idea (a card, a list, a waveform, a terminal, a 2×2 tool grid, a before/after, a big number).
- Everything inside the shared safe area (x 120–888, y 288–1248; below y 840 keep x ≤ 780). Captions sit at y ≈ 990.
- Frame 0 = the hook already on screen (big bold line). The last sentence repeats/echoes the first so the video **loops** (the last frame equals the first frame).
- Voice: Edge TTS `pt-BR-AntonioNeural`, rate +12%, pitch -2Hz (`voice.py` gives word timings itself). Music: `music.py` (100 bpm beat, whoosh on cuts, ducked under the voice). Loudness -14 LUFS.

## Steps
1. `add_repo rafael06428/canais (push)`, `git clone --depth 1 https://github.com/rafael06428/canais /home/claude/canais`. Read `reels/state.json`: if `last` is today (America/Sao_Paulo), stop quietly.
2. Setup: `python3 -m venv /tmp/etts && /tmp/etts/bin/pip install -q edge-tts numpy soundfile`; HyperFrames CLI: the `hyperframes` plugin skills if this session has them, else `npx hyperframes@latest` (follow its skill rules: `check`, `snapshot`, `render`).
   GSAP must be local: `npm pack gsap@3.14.2` and copy `dist/gsap.min.js` to `proj/assets/lib/` (the renderer cannot reach CDNs).
3. Topic: first entry of `reels/topics.json` not in `state.done`. Research it on the web (3+ sources, current state: is it still free? does it still exist? exact names). When fewer than 6 topics remain, append 10 new practical "IA na prática" topics. Never promise what a tool does not do; no prices or numbers you did not verify.
4. Script `reels/<date>-<slug>/lines.json`: 6–9 sentences, ≤ 18 words each, spoken Portuguese, hook first ("Esse…", a surprising claim or result), one concrete tip per sentence, last sentence echoes the first (loop). Then `HTTPS_PROXY=$HTTPS_PROXY /tmp/etts/bin/python reels/voice.py <dir>`; add ~1.3 s to `words.json` `total` for the closing hold.
5. Scenes: write `<dir>/scenes.py` modelled on `reels/r01/scenes.py` (same helpers: hook with strike, list of chips, card with waveform, code card, terminal with progress bar, 2×2 tiles, tag stamp). One scene per sentence, ids prefixed by scene. Build: `hyperframes init proj --skip-skills`, copy GSAP and `voice.wav` into `proj/assets/...`, `python reels/build_r.py <dir> proj`, replace `%TOT%` left in scene js with the number, set the `vo` audio duration to the real voice length, `python reels/music.py <dir> proj/assets/audio/music.wav`.
6. Check: `hyperframes check` (fix every error; fix `outside_safe_zone` and `line_unread` warnings), `hyperframes snapshot --at <one time per scene> --no-end`, tile and LOOK: no overlap, nothing tiny, text readable, frame 0 is the hook. Two passes minimum.
7. Render (`hyperframes render -o <dir>/reel.mp4`), two-pass loudnorm to -14 LUFS (`-c:v copy`), name it `<date>-<slug>.mp4`.
8. Store: push the mp4 + `<date>-<slug>.txt` (caption for the post: 1 hook line, 2–3 lines of value, a question for comments, 5 hashtags) to branch `reels-media` (do not force-push). Save the source (`lines.json`, `words.json`, `scenes.py`, no audio/video) in `reels/<date>-<slug>/` on main, append to `state.done`, set `state.last`, commit, push.
9. Send ONE push notification in Portuguese: the topic and the raw link of the mp4 (`https://raw.githubusercontent.com/rafael06428/canais/reels-media/<file>`). If something blocks you, notify what is blocked and stop.

When the owner creates the accounts, posting will be added here (Windsor connector or the built-in browser).
