# Escrituras Iluminadas: production agent

> **MUDANÇA (25/12/2026, pedido do dono): a partir de 26/12 todo episódio é em animação 3D. Siga `AGENT3D.md` para os passos 2–5 (roteiro, clipes 3D no Canva, montagem, vertical). A iluminura em código abaixo NÃO deve mais ser usada; fica só como referência de tema, publicação e estado.**


Channel: **Escrituras Iluminadas** (@escriturasiluminadasbr, UCOyB2ogAw7RDBAqeA7SqhMQ), owner Rafael. Famous Bible chapters told as
animated medieval illuminations (style "Gilded Illumination" from the Lemo-Opuscar library), **in Portuguese (Brazil)**.
Every run: ONE new chapter, published twice: horizontal 1920×1080 (main video) + vertical 1080×1920 (Short). Cadence: every day (owner decision 2026-12-15).
Everything is drawn in code: no image generators, no GPU, no paid service. Cost per episode: US$ 0.

Reference episode to imitate (structure and code): `biblia/moises/` (Moisés e o Mar Vermelho). Older: `biblia/davi-golias/`.

## Owner's rules (do not change)
- Faithful to the biblical text; no invented doctrine; no mockery; reverent but dramatic. Quote words from a public-domain or plainly paraphrased wording.
- **More shots (owner decision 2026-12-18):** a cut every 2–3.5 s, about 30–40 shots per episode (never one shot per line). Inside each line cut between wide, medium and close/insert shots (a hand, a face, a prop, a detail of the gold, an animal, the fire), tracking shots that follow a moving figure, and a cut on every key action. Reference: `biblia/noe/shots.js` (`insert()` table).
- 65–90 s; hook in the first 3 s (a striking image + a striking first sentence); one native move at the peak; end on a line that echoes (a quote or the hero's name) and the **holy card** (quatrefoil on gold, title plaque in Uncial + book/chapter plaque).
- Voice: Microsoft Edge `pt-BR-AntonioNeural`, rate +8%, pitch -4Hz (`kit/gen_voice.py`). Subtitles: the vellum speech scroll (in the engine), digits on screen, numbers spelled out in the voice.
- Style rules: `STYLE.md` of gilded-illumination in the Opuscar library (flat pigment + firm ink + white-lead dots, real gold leaf that only shines where a light in the picture touches it, ultramarine skies, medieval rock spires). Read it every run.
- No faces of Jesus in close-up caricature: keep figures small-to-medium, dignified; Jesus in a vermilion robe with an ultramarine cloak and a gold aureole (`drawAureole`-style gold disc behind the head is fine).
- YouTube: Public, not made for kids, altered/synthetic content = Yes, language Português (Brasil), category Educação.

## Steps
### 0. Setup
```
add_repo rafael06428/canais (push)  →  git clone --depth 1 https://github.com/rafael06428/canais /home/claude/canais
git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar /home/claude/lemo && cd /home/claude/lemo
sh plugin/skills/lemo-opuscar/scripts/setup.sh deps          # core packages (a few minutes)
sh tools/fetch.sh instruments vcsl && sh tools/fetch.sh instruments vsco2ce
python3 -m venv /tmp/etts && /tmp/etts/bin/pip install -q edge-tts
```
Check the voice works: `/tmp/etts/bin/edge-tts --proxy "$HTTPS_PROXY" --voice pt-BR-AntonioNeural --text teste --write-media /tmp/t.mp3`.
Read `/home/claude/lemo/styles/gilded-illumination/STYLE.md`, `DIRECTOR.md` §3–§8, and `biblia/moises/*.js` before writing anything.

### 1. Topic
First read `biblia/state.json`: if `last` is today (America/Sao_Paulo), stop quietly. Take the first entry of `biblia/topics.json` that is
not in `state.done` and whose `date` (if any) is today or earlier; an entry whose `date` is within the next 3 days goes first on that day.
When fewer than 6 topics are left, append 10 more famous chapters (title, ref).

### 2. Script and voice
Read the chapter (any public online Bible). Write `films/<slug>/voice/lines.json` like `biblia/moises/voice/lines.json`: 9–12 lines
`{id, say, sub:[...], gap}`; `say` spells numbers, `sub` cuts each line into 1–3 short pieces (≤ 55 characters each) with digits;
`gap` (s) before a line gives the picture time (1.0–2.4 s before the peak and after it). Then:
`HTTPS_PROXY=$HTTPS_PROXY /tmp/etts/bin/python biblia/kit/gen_voice.py films/<slug>/voice` → wavs + `timing.json`.
Convert to `timing.js` (`const TIMING = <timing.json>;`).

### 3. Treatment and picture
Write `films/<slug>/TREATMENT.md` (3 candidate structures, choice, shot list tied to the lines). The film must not repeat the previous
episode's opening or signature shot. Copy `biblia/kit/{lib.js,paint.js,engine.js,fonts,index.template.html→index.html}`.
Plan the shot list with 30–40 shots (see the owner's rule above); put the extra close/insert/tracking shots in an `insert(t, ...)` table like `biblia/noe/shots.js`. Write `world.js` (layout, `buildWorld()` filling `WD` with `skyBits()` stars, spires, the cast; `drawWorld(g, st)`) and `shots.js`
(`EP = {title, ref, dur}`, `shot(t)` returning camera/state/lights, `episodeEvents()`), copying the patterns of `biblia/moises/`.
Reuse `drawFig` (cast: tunic colours, hair, beard, staff, crown, nemes, tambourine, shield, spear, kneel, step), `drawChariot`, `drawHorse`,
`drawWheel`, `drawPillar`, `drawTent`, `drawSheep`, `drawSpire`, `drawCloud`. Add new props to the episode's world.js (lions, a boat, a fish,
walls, a furnace...) in the same flat-pigment + ink + white-lead + gold-leaf recipe.
Night scenes: `night: 1` in the shot (the engine multiplies the frame blue); gold lit only by lights in the picture (`lights`), warm `pools` near fires.
Hero in vermilion. Keep subjects in the upper 70 % of the frame (the scroll sits low).

### 4. Look check (mandatory)
`node core/render/still.mjs films/<slug> <8–16 times>` and the same with `--size 1080x1920 --q 'v=1'`; tile with `core/render/sheet.py`
and LOOK at the sheets. Fix: subjects too small or cut by the frame, empty frames, text over faces, figures floating above the ground,
shapes left over outside the sea/walls. Two passes minimum.

### 5. Render and mix
```
node core/render/events.mjs films/<slug>
node core/render/video.mjs films/<slug> --fps 30 --workers 2 --out films/<slug>/out/video.mp4
node core/render/video.mjs films/<slug> --fps 30 --workers 2 --size 1080x1920 --q 'v=1' --out films/<slug>/out/vertical.mp4
.venv/bin/python films/<slug>/mix.py          # copy biblia/moises/mix.py; change the cues to this story's events
```
The container has ffmpeg 6, so `mux.sh` refuses: do the two-pass loudnorm (-14 LUFS, TP -1.2) on mix.wav, then mux each video with
libx264 crf 19 + aac 192k (see biblia/README.md). Check: duration, `ebur128` ≈ -14, no black frames, watch stills from the final files.

### 6. Publish
Push the two mp4 files (+ `thumb.jpg`, a frame of the holy card at 1280×720) to branch `biblia` under `<slug>/` (do not force-push;
the branch keeps old episodes). In the **built-in browser** on the owner's computer: YouTube Studio → avatar → Mudar de conta →
**Escrituras Iluminadas**. Paste `biblia/upload_pt.js` with javascript_tool (CSP blocks eval: paste the text), click once on an empty
part of the page and check `document.hasFocus()`, then run `ytUpload` for:
- main video, published now (Public): title `<Título>: <gancho curto> | <Livro capítulo>` (≤ 100 chars), description in Portuguese
  (2–3 sentences of the story, `📖 Capítulo: …`, `🎨 Animação feita em código, quadro a quadro, no estilo das iluminuras medievais`,
  `🎙️ Narração em português com voz sintética`, next episode teaser, 3 hashtags), 8–10 tags;
- Short (vertical.mp4), `publish_at` today 18:00 (Programar, see gcSchedule notes in the file): title `<Título> em 1 minuto #shorts`,
  description with the main video link.
Captions: YouTube's automatic Portuguese captions appear on their own; nothing to upload.
Note (2026-12-16): `set()` (execCommand) left the title as the file name and the description/tags empty ("title did not stick"); the upload itself
continued in the open dialog. Fix that worked: click the title box, ctrl+a, type with the `computer` tool; click the description and type;
click the tags field, type the tags with commas, press Return; thumbnail via `#file-loader` in JS; then Next ×3 in JS and PUBLIC / `gcSchedule`
(take a screenshot when gcSchedule says the month list is empty, then call it again).
Note (2026-12-18): with `document.hasFocus()` true (one real click on an empty spot right before `ytUpload`), title, description, tags, language and category all stuck on the first try.
Keep each mp4 under 100 MB (GitHub's limit): horizontal 2-pass at 8.3 Mbps, vertical crf 23. New reusable props in `biblia/jonas/world.js`: sea in section with storm/calm (`drawSea`), ship with crew and hold
(`drawShip`), the great fish (`drawFish`), the arc of heaven with rays (`drawHeaven`), a walled city, palms, splash; `shots.js` there is one table `SH` of [start, camera] (easier than `insert()`).
New in the kit (2026-12-19, `kit/paint.js`): each body part is inked as it is painted (no lines showing through robes); `drawFig` options `bare` (feet), `hem`, `longhair`, `aureole` (Jesus), `blow`+`flap` (cloak in the wind),
`wide` + `brow:'fear'`. Reusable in `biblia/jesus-aguas/world.js`: fishing boat with oars (`drawBoat`), two rows of waves and crests (`drawSeaBack`, `drawCrest`, big=1 for a great wave), wind scrolls (`drawWind`), stars mirrored in
still water (`drawMirror`), gold footsteps (`drawRing`), a half-sunk figure (`waterOver`), two clasped hands (`drawGrip`); `ik()` in its `shots.js` makes an arm reach a point.
Reusable in `biblia/jerico/world.js` (2026-12-20): a city wall built stone by stone that cracks and falls (`drawWall`, `brickAt`, `st.fall = {T0}`), dust (`puff`, `drawDust`), the city from above with people on rings (`drawPlan`, `planMarch`),
a marching column (`march`), priests with ram's horns (`priest`, `hornShape`), the ark of the covenant on poles (`drawArk`), gold sound waves (`drawSound`), a city in a hand (`drawHandCity`). In `shots.js` each `SH` row is [start, camera, scene].
Do not cull figures with `VR` inside `shot()` (it still holds the previous frame's view). `mix.py` there has a shofar, marching feet, a shout and a collapse.
Reusable in `biblia/fornalha/world.js` (2026-12-21): a kiln with an open mouth showing the fire and who is inside (`drawFurnaceBody`, `drawFurnaceInside`, `st.inside`), rows of flame tongues ending in gold leaf (`drawFlames`), a flame bursting out (`drawBurst`), cords bound round a figure (`bound: 1`), gold sparks (`drawSparks`), a seated king on a throne (`seat`, `kneel: 1`, `throneArm`), a crowd that bows in a wave (`crowdAt`, `st.bowT0`, `drawBowed`), musicians with horn, flute and harp (`musician`), a herald with a scroll, hats (`hat`: turban, cap, band, helm), a tall gold image on a pedestal (`drawStatue`), a ziggurat. Wings on a figure read as a gold blob in the fire: an aureole alone works better.
Reusable in `biblia/filho-prodigo/world.js` (2026-12-22): the father's house with a gold-ground gate (`drawHouse`), a road band (`drawLand`), gold coins that spin (`drawCoin`), a chest (`drawChest`), a purse (`drawPurse`), a feasting loggia and a table with bread, grapes and gold cups (`drawLoggia`, `drawTable`, `cupIn`), pigs (`drawPig`), a trough with carob pods (`drawTrough`, `drawPod`), famine (`st.famine`: dry land, cracks, bare trees), rags (`rags`), hanging lamps (`drawLamp`), gold flowers in the meadow that light in the touch, a hand putting a ring on a finger (`drawRingScene`), an embrace (`embrace()` in shots.js), a running figure (`runner()`).
Reusable in `biblia/elias-baal/world.js` (2026-12-25): a bull lying or standing (`drawBull`, `burn`), a woodpile (`drawPyre`), a hewn altar (`drawBaalAltar`), an altar of 12 stones laid one by one from rubble, each with a gold mark (`drawStones`, `st.stones`, `st.crumble`), a trench that is dug, filled and dried (`drawTrench`: `dig`, `water`, `dry`), a water jar and a poured stream (`drawJar`, `drawStream`, `servant({jar})`), a column of fire falling from the opened heaven (`drawFireFall`, `drawHeaven`), dancing prophets in a ring round an altar (`prophetsAt`), an oak (`drawOak`), cone hats. `shots.js` there: the altar state as a function of film time (`altar()`), the sun's course over the day (`sunPos`, `light`). A lower horizon (`HOR = 1880`) leaves more sky and spires behind medium shots.
If Studio shows the "Processando vídeo" dialog after the first upload, close it (Fechar) before the second `ytUpload`, or it fails with 'no file input'.
Encode the finals only after both renders end (2-pass with `-preset fast`): running them together made the encode time out.
Poll `window.__state + ' | ' + window.__res` every ~45 s. Never navigate away before "Envio em X%" ends. If the daily limit hits,
leave it as a draft and record it in `state.pending`.
**Always switch Studio back to You Were There POV at the end, even after an error** (the other agents expect it).

### 7. Save and report
Copy the episode source (no out/, no stills, no wavs) to `biblia/<slug>/`, append to `state.done` `{slug, date, url, short_url}`,
set `state.last`, update the README list, commit and push to main. Send ONE push notification in Portuguese, short: chapter, both links.
If something blocks you (computer offline, voice domain refused, YouTube error not fixed in 2 tries), push-notify what is blocked and
what is ready (files on branch biblia), switch Studio back to You Were There POV, and stop.
