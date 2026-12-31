# The Getaway Case: production agent (runs every day at 8:07 Brasília, makes 1 long + 4 Shorts per day)

Channel: **The Getaway Case**, @thegetawaycase, ID `UCr_vWFky1S1NzTMWirhhEIQ`
(Studio: https://studio.youtube.com/channel/UCr_vWFky1S1NzTMWirhhEIQ). English, US audience.
Owner talks Portuguese: every message to the owner is in Portuguese, short.
Separate from **You Were There POV** (`agent/AGENT.md`, ID `UCqNclACz0xvuvrYg3RP6BkQ`): never touch that channel's videos or files.

## Cadence (owner's decision, 2026-11-28 night: "post more, more often")
- **One long video EVERY DAY** (8 to 10 min, 16:9) + **4 Shorts** about it (3 built natively in vertical + 1 re-cut, see step 6), so the channel gets **1 long + 4 Shorts per day**.
- Every run starts by reading `getaway/state.json`. If `last_long` is already **today** (America/Sao_Paulo), **stop quietly** (no notification).
- Everything is uploaded in this run, scheduled with YouTube's **Programar** (times in Brasília, fuso "(GMT-0300) Horário local"):
  - long video: **day D 15:00** (≈ 1 pm US Eastern, best time for the US audience);
  - cuts: **D 18:00, D 21:00, D+1 09:00, D+1 12:00**.
  So every day has Shorts at 9h, 12h, 18h, 21h and the long at 15h.
  If a time is already past when uploading, use the next free hour (never two videos in the same hour).
- 5 uploads per run stays under YouTube's daily limit (~10 before phone verification).
- Topics: one famous topic per day, so the queue in `getaway/topics.json` runs out fast. When fewer than 5 items are left, add 10 new famous
  topics at the end (true crime, real mysteries, 1 classic public-domain tale every ~7 videos), checking they are not in `state.json` `videos`.

## Hard rules (owner)
1. Every real video is a **researched true story** with beginning, middle and end; **sources in the description** (at least 3, with links when possible).
2. **No graphic violence**, not even in fiction. Prefer heists, hijackings, cons, escapes, disappearances.
3. **Never accuse living people who were not convicted.** Where there is doubt, say it in the narration ("investigators believe…", "it has never been proven…").
4. Narration and on-screen text **in English**. Every upload: **Altered or synthetic content = Yes**, not made for kids, no paid promotion (gcUpload does it).
5. **No movie/TV clips, no photos of real people, no logos of real companies as artwork.** Draw everything with code; documents are labelled **RECONSTRUCTION** and cite their source in small text.
6. **Fiction** (only public-domain tales published before 1929) is always marked: title with "(Classic Tale)" or "| Author", narration starts with "This is a story by…", description says "a work of fiction".
7. Originality: each episode has its own research, script and scenes. Never reuse a script structure word for word (YouTube demonetizes repetitive channels).
8. **Famous topics first** (owner, 2026-11-26): take the next item of `getaway/topics.json` that isn't in `state.json` `videos`.

## Style (reference: episode 1, Frank Abagnale, https://youtu.be/uMQw3If6BYY)
Animated motion graphics drawn by code, inspired by the edit of the RunnyIA video the owner liked: dark navy background, glitch cuts, checklists that tick,
counters and rings that count up, a search bar that types itself, document/record cards with a stamp, timelines with a red block that slams down,
quote cards that type, a big two-line twist at the end. Palette: bg #06131f, ice #e6f1f6, orange #ff6b3d, cyan #7fd6ff, sub #9dbccd, red #ff3b47.
Fonts: Anton (titles, numbers), Inter (support), DejaVu Sans Mono (labels/records).
- Full working example: `getaway/engine/example_abagnale.html` (8 scenes, all helpers: `W(block, word)`, `pop`, `slideX`, `stamp`, `type`, `rgb`, counters, rings, timeline).
- **Text must stay readable when the frame is shrunk to 1080 px wide inside a vertical Short**: titles ≥ 90 px, body ≥ 44 px, labels ≥ 26 px.
- A new visual element at least every 2-3 s (pop-in, check, counter, stamp, zoom). Scene cut = glitch + whoosh.
- Optional maps: `npm install d3-geo topojson-client world-atlas` and draw an SVG route (see `motion/suspense/` on branch `claude/modelo-animacao` for a map camera).

## Steps

### 0. Setup
```
add_repo rafael06428/canais (push) → git clone --depth 1 https://github.com/rafael06428/canais /home/claude/canais
pip install -q --break-system-packages edge-tts numpy pillow
```
Playwright + Chromium, ffmpeg, Anton/Inter fonts are in the image (`NODE_PATH=$(npm root -g)` for node scripts).
Read `getaway/state.json` → stop quietly if today's long video was already made (see Cadence). Check that the PC is reachable
(`mcp__remote-devices__Claude_Browser__tabs_context`); if not, notify the owner (PushNotification, Portuguese) and stop.

### 1. Topic and research
**Weekly analyst input:** before choosing the topic, the cuts and the titles, read `getaway/insights.md` and follow its "Rules for next week" (the owner's rules in this file always win).
Take the next topic from `getaway/topics.json`. Do **6+ searches/fetches** on reliable sources (court records, FBI vault, major newspapers,
museum sites, books, Wikipedia only as a map to primary sources). Write down names, dates, numbers, quotes (short) and **what is disputed**.
Find the **twist** (the myth vs the record, the detail nobody remembers, the open question). That twist is the title, the thumbnail and the last line.

### 2. Script → `/home/claude/gc/script.json` (list of narration blocks, 1 block = 1 scene)
- **1,150 to 1,400 words** (8 to 10 min with the voice at +6%). 25 to 35 blocks of 30-60 words.
- Structure: cold open (first 15 s: the most shocking fact + "but the records say…"/question), the legend/setup, step by step (how the plan worked),
  the turning point, the evidence, what is still unknown (honest), the twist line, soft CTA ("Which part surprised you? Tell me in the comments.").
- Short sentences, concrete numbers, present-tense moments. No graphic detail. Attribute every disputed claim.
- Also write `/home/claude/gc/meta.json`: `title` (≤ 70 chars, concrete detail, no clickbait lies), `description` (2 hook lines, chapters added later, Sources list,
  "Narration and visuals were made with AI voice and code-generated animation.", 3 hashtags), `tags` (10-15), `thumb_lines` (≤ 4 words big + 1 small line).

### 3. Voice
```
mkdir -p /home/claude/gc && cp /home/claude/canais/getaway/engine/* /home/claude/gc/ && cd /home/claude/gc
python3 voice.py          # voice.wav, voice.json, timing.js
```
If edge-tts fails on certificates, check `SSL_CERT_FILE` / `/root/.ccr/ca-bundle.crt` (voice.py already loads it) and retry; if the proxy refuses
`speech.platform.bing.com`, notify the owner which domain to allow and stop.

### 4. Animation page → `/home/claude/gc/index.html`
Copy `example_abagnale.html` to `index.html` and rewrite the scenes for the new story (keep the CSS/helpers; one `.scene` per block or per 2 blocks;
sync every element to the narration with `W(b, 'word')`). Keep render(t) a pure function of time (no CSS animations, no timers).
Check before rendering: `NODE_PATH=$(npm root -g) node shot.cjs <8-12 times at the busiest moments>` then `python3 sheet.py sheet.jpg f_*.jpg` and **Read the sheet**.
Fix overlaps, cut text, empty frames. Repeat until clean.

### 5. Render, sound, thumbnail
```
NODE_PATH=$(npm root -g) node sfx.cjs        # sfx.json from the page's helpers (whoosh+glitch per scene, ticks, thumps, typing, rattles); also prints word-lookup MISSes
NODE_PATH=$(npm root -g) node render.cjs     # 2 workers, ~15-25 min for 8-9 min: run in background (nohup) and poll
python3 mix.py && bash finish.sh             # long.mp4
```
Thumbnail: edit `thumb.html` (1280x720: one record/object on the left, 3-4 huge words on the right, orange keyword) → `node thumb.cjs` → Read `thumb.jpg`.
Check `long.mp4`: ffprobe duration (8-12 min, never over 15 min), extract 4 frames and Read them.
Chapters: build "0:00 Intro" + one line per section from `voice.json` block starts and put them in the description.

### 6. Four Shorts (owner, 2026-11-30: "Shorts must be different, more viral")
Research behind it (vendor blogs + YouTube 2023, see 2026-11-30 chat): viewers decide in 1-2 s; 20-45 s story Shorts; something new on screen every
2-3 s; big word-by-word captions above the bottom 25 % and away from the right 15 %; one fact or question per Short (never a random slice of the long);
end on the strongest line so the loop restarts cleanly (no "follow/subscribe" outro); watch "Viewed vs swiped away" (>70 %) and "Avg % viewed".
Every day, 4 different formats (rotate the wording, never copy a script structure word for word):
| slot | format | how |
|---|---|---|
| D 18:00 | **Myth vs Record** ("Everyone thinks X. The record says Y.") | native vertical |
| D 21:00 | **Best moment, re-cut** (strongest quote/evidence block of the long) | `cuts.py` with `intro` |
| D+1 09:00 | **5 facts that sound made up** (rapid-fire, each fact 1 scene, last line "And not one of these is made up.") | native vertical |
| D+1 12:00 | **POV** ("POV: you are the FBI agent on Dec 11, 2008…") or **open question** (alternate days; never accuse living people) | native vertical |

**Style test (owner, 2026-12-08): from 2026-12-09 to 2026-12-15, the D+1 12:00 slot is a POV Short in the You Were There POV cartoon style.**
Build it with the sister channel's cartoon pipeline (`agent/cartoon/`: read `agent/cartoon/README.md`; a Short-only episode where every block has its own
`"v"` object, "you" as the main character, same 25-35 s, hook in the first second and audio loop). Title starts with "POV:" or "You…" and names the famous
case. Same facts, sources and hard rules as the long (no graphic violence, accuse no living unconvicted person, Altered/synthetic = Yes).
Log `"style": "cartoon"` on that Short and `"style": "motion"` on the other 3 in state.json. The analyst compares views on 2026-12-20; after 12-15 go back to the normal POV/open-question slot unless the owner says otherwise.

**Native vertical Short** (built from scratch, 1080x1920, 20-40 s, 60-110 words, 5-8 blocks of 1-2 sentences, 1 block = 1 scene):
```
mkdir -p /home/claude/gc/shorts/<slug> && cd /home/claude/gc/shorts/<slug>
cp /home/claude/canais/getaway/engine/{voice.py,mix.py,finish.sh,render.cjs,shot.cjs,sfx.cjs} .
# script.json = blocks. Block 0 is the hook: the most surprising fact in <= 10 words, also on screen AT FRAME 0 (no fade-in from empty).
# scenes.js = scene(html, run) calls, same helpers as the long page (W/pop/stp/ty/cnt/ringSet/TILE/DOC/I.* icons).
python3 voice.py
python3 -c "t=open('/home/claude/canais/getaway/engine/short_template.html').read();open('index.html','w').write(t.replace('/*SCENES*/',open('scenes.js').read()))"
NODE_PATH=$(npm root -g) VW=1080 VH=1920 node sfx.cjs            # sfx.json + lists word-lookup MISSes (fix them: TTS merges "May 2000", "in 1992"…)
NODE_PATH=$(npm root -g) VW=1080 VH=1920 node shot.cjs 0.05 3 8 … # check frames (Read a sheet), then:
NODE_PATH=$(npm root -g) VW=1080 VH=1920 node render.cjs && python3 mix.py && bash finish.sh && mv long.mp4 short.mp4
```
Layout of the template: brand at top, keep all text between y 200 and 1230 and x 70-1010; the page draws its own word-by-word caption at y 1250-1440
(spoken word orange); bottom 480 px stay clear for YouTube's title/buttons. Text ≥ 90 px for titles, ≥ 30 px labels. Example: `episodes/2026-11-30-madoff/shorts/facts/`.

**Re-cut Short** (`cuts.json` entry with `"intro"`): `python3 /home/claude/canais/getaway/cuts.py /home/claude/gc <slug>` voices a new one-sentence hook
("FBI agents asked Bernie Madoff for an innocent explanation. This was his answer."), shows it over a slowly zooming still, then 1-2 block segments of the long
(15-25 s), zoomed 1.12x, with captions. The segment must END on the payoff line so the loop goes back to the hook. Read every `cuts/<slug>.jpg`.

Titles: one concrete strange detail + "#Shorts", no clickbait the video doesn't pay off. Description: hook line, "Full story: {LONG_URL}", short sources line,
AI line, 3 hashtags (#Shorts #TrueCrime #<Topic>).

### 7. Publish (built-in browser on the owner's PC)
1. `upload_src.json` (see the Abagnale example): stamp `YYYYMMDD-<slug>`, items: long (file `long.mp4`, thumb `thumb.jpg`, `publish_at` D 15:00) and the 4 Shorts (file `shorts/<slug>/short.mp4` for native ones, `cuts/<slug>.mp4` for the re-cut)
   with their `publish_at` (D 18:00, D 21:00, D+1 09:00, D+1 12:00). Copy each native `shorts/<slug>/short.mp4` to `cuts/<slug>.mp4` first and point the item there: publish.py names files by basename, so three `short.mp4` would overwrite each other. `python3 /home/claude/canais/getaway/publish.py /home/claude/gc /home/claude/canais` → puts files on branch **`media-getaway`**
   (never use `media`, which belongs to the other agent) and prints the upload.json URL.
2. **Don't disturb the other agent.** The You Were There POV agent uses the same built-in browser from 9:13. Before switching channel, check the Studio tab
   has no upload in progress (`ytcp-uploads-dialog` visible with "Envio em"/"Enviando"); if it has, wait (up to 20 min), then go on.
3. Switch Studio to The Getaway Case: avatar (top right) → **Mudar de conta** (click it for real: it opens a submenu) → **The Getaway Case**.
   Check `location.href` contains `UCr_vWFky1S1NzTMWirhhEIQ`.
4. Open `https://studio.youtube.com/channel/UCr_vWFky1S1NzTMWirhhEIQ/videos/upload?d=ud`, click once on the page (focus), paste `getaway/upload.js` as text
   with javascript_tool (CSP blocks eval), then for each item: `window.__res=null; gcUpload(ITEM).then(r=>window.__res=r).catch(e=>window.__res='ERR '+e); 'started'`
   and poll `window.__state+' | '+window.__res` (the JS tool times out at ~45 s). Upload the **long first**, then replace `{LONG_URL}` in the cuts' descriptions
   with its link (`https://youtu.be/<id>`), then the cuts. Reload the upload URL and paste upload.js again before each item.
   - **Before `gcSchedule` runs, take a screenshot** (`Claude_Browser__computer` screenshot): with the pane hidden the date calendar only renders after one.
     The safest way: when `window.__state` is `steps`, take a screenshot.
   - `gcSchedule` = time first (type + Enter + blur), then click the day in the calendar; it checks the model and throws if it didn't stick.
     **Never press Escape with the calendar closed** (it closes the upload dialog and the video becomes a draft).
   - If an item ends as **Rascunho** (draft): Conteúdo > Shorts/Vídeos → "Editar rascunho" → Avançar 3x → paste gcSchedule → take a screenshot →
     `gcSchedule(document.querySelector('ytcp-uploads-dialog'), 'YYYY-MM-DD HH:MM')` → click `#done-button` (Programar). If scheduling fails twice,
     publish it as Público right away (never leave a draft) and say so in the notification.
   - "Ainda estamos verificando seu conteúdo": click Ok, keep the dialog open until "Verificações concluídas", then click Programar.
5. Distribution (owner, 2026-11-30): on the **previous day's long** (already public), post a question comment as the channel
   (watch page, scroll to comments with JS `ytd-comments#comments` → `scrollBy`, type in "Adicione um comentário…", click **Comentar**), e.g.
   "Which part surprised you most: X or Y? Sources are in the description." Then try ⋮ > **Fixar no topo** and the Shorts' **Vídeo relacionado**
   (Short `/edit` → pencil next to "Vídeo relacionado"). On 2026-11-30 both opened "Verifique seu número de telefone": while the channel is not
   phone-verified, click **Cancelar** and move on (the owner was told; once verified, pin the comment and link every Short to its long).
6. Verify: Conteúdo > Vídeos shows the long as **Programado** for D 15:00 and Conteúdo > Shorts shows the 4 cuts **Programado** at their times
   (18h, 21h, 09h and 12h of the next day).
7. **Switch Studio back to You Were There POV** (same menu) and check `location.href` contains `UCqNclACz0xvuvrYg3RP6BkQ`. Always, even after an error.

### 8. Wrap up
- Update `getaway/state.json`: `last_long` = D, append to `videos` {date, slug, kind:"long", title, url, publish_at} and one entry per cut (kind "cut").
- Save the episode sources in `getaway/episodes/<YYYY-MM-DD>-<slug>/` (script.json, voice.json, meta.json, cuts.json, upload_src.json, sfx.json, index.html)
  and each native Short's script.json, scenes.js, voice.json under `shorts/<slug>/`.
- Commit on `main` and push (end the message with the attribution lines from the system reminder).
- One **PushNotification** in Portuguese: topic, long link + time, the 4 Shorts times.
- On a failure you can't fix in 2 tries: notify the owner in Portuguese with what failed and what is ready, switch Studio back to You Were There POV, stop.

## Notes
- edge-tts takes ~30 s per block. If you insert blocks into script.json after voicing, rename the cached `b<i>.*` files to their new indexes before re-running voice.py (the cache is per index). Scene element ids must never be `s<number>` (the page uses them for the scene containers).
- Keep the long at 8 min or more (mid-roll ads need 8:00+): aim for ~1,300 words.
- Upload limit before phone verification: ~10/day; 5 uploads per day is safe.
- Shorts must be ≤ 60 s and vertical; cuts.py makes 1080x1920 with word-by-word captions (Anton, spoken word in orange).
- Owner's channel profile (Portuguese): project doc `claude/canal-crime-real/perfil.md`.
- 2026-12-02 (Theranos run): at 8:20 Studio was still on The Getaway Case (a previous run had not switched back): always check `location.href` first.
  All 5 uploads ended as **Rascunho** even though gcSchedule returned OK: the time box no longer takes typed text (model stayed at 00:00, tooltip
  "Selecione um horário posterior"). Fix that worked for every draft: Editar rascunho → Avançar 3x → screenshot → pick the day in the calendar FIRST →
  then click the time box and click the matching option in its 15-min list (`tp-yt-paper-item` with text "15:00") → model OK → Programar → "Vídeo programado".
  upload.js gcSchedule now does that option click after the day. After each run, open Conteúdo > Vídeos/Shorts and confirm **Programado** before switching back.
- A full `navigate` reloads Studio and drops the pasted functions; use the Shorts/Vídeos tabs inside the page when you still need them.
- Pinning the question comment ("Fixar no topo") opened its confirm dialog and was clicked on 2026-12-02, but the comment did not show as pinned after reload.
- 2026-12-03 (MH370 run): render of 8:40 at 2 workers took ~20 min on a 2-CPU box; voice ~80 s/block, so run 2 extra voice workers on the
  later block ranges in parallel (exec voice.py's `block()` for a range; voice.py then finds the cache). Maps: `episodes/2026-12-03-mh370/map_gen.mjs`
  (d3-geo + world-atlas → static SVG paths in map.js, also a vertical 1080x1920 version for Shorts).
  The long went to **Rascunho** because the next item was started by navigating the tab right after `done` while the "Ainda estamos verificando"
  popup was up: after each upload, click Ok on that popup and wait for "Verificações concluídas", click Programar, see "Vídeo programado", THEN move on.
  Uploading two items in parallel in two Studio tabs works (paste upload.js in each). Pinning the question comment worked (shows "Fixado por @thegetawaycase").
  "Vídeo relacionado" opened its picker without the phone prompt, but it only lists public videos: a Short can't be linked to a still-scheduled long.
- 2026-12-04 (Fyre Festival run): render of 8:02 + 3 native Shorts rendering at the same time took ~28 min on 2 CPUs. Uploads: after the first item,
  a closed dialog could not be reopened from the page (Criar menu didn't open, "no file input"): navigate to the ?d=ud URL again for every item.
  What worked best: a short helper that does details + Avançar 3x + opens the calendar and stops ("cal") -> screenshot -> pick day, then the 15-min time
  option -> wait for "Verificações concluídas" and done-button enabled -> click Programar -> "Vídeo programado". The long's first try with the full
  gcUpload clicked done during checks; the "Ainda estamos verificando" popup came up, Ok + waiting finished it as Programado. upload.json kept in localStorage('gcU').
  Question comment on the MH370 long posted and pinned (Fixar no topo -> confirm).
- 2026-12-05 (Anna Delvey run): all 5 uploads scheduled on the first try with a two-call split: `gcPrep(job)` (= gcUpload up to Avançar 3x,
  then expands the scheduler and opens the calendar, state 'cal') -> screenshot -> `gcFinish(when)` (gcSchedule + wait for done enabled + bytes + click
  Programar + Ok on "Ainda estamos verificando" + re-click Programar after "Verificações concluídas"). Success text can be "Vídeo programado" OR
  "Processando vídeo · Seu vídeo ficará público em ..." (the long showed the second). Code: `episodes/2026-12-05-anna-delvey/gc_paste.js`.
  Navigate to ?d=ud and paste it again for every item (CSP blocks eval, so it can't be reloaded from localStorage; upload.json is kept in localStorage('gcU')).
  Long scenes now live in a separate file (`scenes_long.js`) spliced into the Fyre page's head/tail; native Shorts reuse `shorts/shortcommon.js`.
  Render 8:02 at 2 workers took ~38 min on 2 CPUs (+3 Shorts ~10 min); voice in 4 parallel workers (`vw.py a b`) took ~8 min.
  The Fyre long had 0 views after 18 h (impressions are low): question comment posted and pinned on it.
- 2026-12-06 (El Chapo tunnel run): all 5 uploads scheduled on the first try with gcPrep -> screenshot -> gcFinish (the long's thumbnail took via
  #file-loader). gcFinish now also accepts "ficará público" as success (the long shows "Processando vídeo · Seu vídeo ficará público em ...").
  The Studio avatar is `#avatar-btn` (click it with JS when the pane is small); "Mudar de conta" then the channel name via find refs.
  First voice pass came out at 7:30: extended blocks + 1 new block to reach 8:03 (aim for ~1,330 words with this voice). Long render 8:03 ≈ 35 min
  with 3 native Shorts rendering in parallel. Cross-section tunnel helper `TUN()` and cell camera `FEED()` are in `episodes/2026-12-06-el-chapo-tunnel/scenes_long.js`.
  Question comment posted and pinned on the Anna Delvey long.
- 2026-12-07 (Mona Lisa 1911 run): all 5 scheduled. The long's first gcPrep failed with "title did not stick" because the page had not been
  clicked first: always click an empty spot (e.g. 400,560) after each navigate, before pasting. In the hidden pane, gcFinish does not see the
  "Ainda estamos verificando" popup (its innerText is empty): click its Ok by screenshot (≈ 536,389), then a small watcher clicks Programar once
  "Verificações concluídas" appears. Uploaded the last two Shorts in parallel in a second tab. Switching channel in one tab did NOT switch the
  other tab: switch every open Studio tab back to You Were There POV (or close the extra tab). The El Chapo watch page stayed a grey skeleton in
  the pane (twice), so no question comment was posted today. Voice 34 blocks in 4 workers (`vw.py a b`) ≈ 1 min; long render 8:17 ≈ 22 min.
- 2026-12-08 (Gardner heist run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish; upload.json fetched in-page from
  the media-getaway raw URL, `{LONG_URL}` replaced in-page). Studio was on You Were There POV at start (the Getaway upload URL gave a 403
  "Ops" page): switch first. Fact-check lesson: the FBI said in 2015 both suspects were dead but never officially named them (Smithsonian's
  summary says "named"): re-voiced one block after render had started, then re-rendered only the changed range with `render_range.cjs`
  (FA/FB frames) and spliced with `assemble.sh` (ffmpeg trim+concat), no full re-render. Careful: `pkill -f "node render.cjs"` also kills
  the Shorts renders. Question comment posted and pinned on the Mona Lisa long (confirm dialog "Fixar no topo" needs a real click).
- 2026-12-09 (Amelia Earhart run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, upload.json kept in localStorage('gcU') and
  `{LONG_URL}` replaced in-page). First cartoon POV Short (style test): a Short-only cartoon episode in `episodes/2026-12-09-amelia-earhart/shorts/pov/`
  (build.py writes episode.json + a dummy voice.json `{"dur":1,"blocks":[]}`; run `cartoon.py <dir> data` then `cartoon.py <dir> shorts`; needs
  `pip install soundfile scipy`). In cartoon Shorts, `"at": "@word"` does not resolve (it looks in the long's voice): use seconds from block start + 0.12;
  big text fs ≤ 46 (the 405 px crop magnifies 2.7x). Pacific map across the antimeridian: d3 `geoMercator().rotate([-165,0])` (`mapgen/map_gen.mjs`).
  Long 8:55 rendered in ~32 min with the Shorts in parallel. Uploads were done at ~9:00, before the You Were There POV agent's run.
- 2026-12-10 (Roanoke Lost Colony run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish; every item in the same tab after
  navigate ?d=ud + click + paste; gcPrep without the Criar-menu fallback since ?d=ud already opens the picker). Skipped "The Tell-Tale Heart"
  (murder/dismemberment vs the no-graphic-violence rule; note left in topics.json for the owner). Schematic coast map `RMAP()` (hand-drawn SVG,
  "not to scale") + vertical crop `RMAPV()` in `episodes/2026-12-10-roanoke-1590/` (no d3 needed for small regions). `finish.sh` takes > 2 min:
  run it with nohup (a tool timeout killed it once and left a truncated long.mp4). Long 8:04 rendered in ~20 min with the 3 Shorts in parallel.
  Question comment posted and pinned on the Amelia Earhart long. Lesson: a scene whose first element waits for a word 4 s into the block looks
  empty (scene 10): put something on screen at the block start.
- 2026-12-11 (Antwerp diamond heist run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, every item in the same tab after
  navigate ?d=ud + click + paste; a `gcRun(k)` helper reads upload.json from localStorage('gcU') and swaps `{LONG_URL}`). Skipped "5 facts" (analyst
  rule 3: mysteries only) and used a native "real quote" Short in the D+1 09:00 slot. Question comment posted and pinned on the Roanoke long
  (switched to The Getaway Case at ~8:35, before the uploads; scroll with `computer` scroll, JS scrollBy did not move the watch page).
  Diamond-heist icons (vault door, sensors, hairspray, sandwich, receipts, boxes grid) and a schematic Antwerp-E19-Brussels map `BMAP(ex, id)`
  are in `episodes/2026-12-11-antwerp-diamond-heist/scenes_long.js`. Long render 8:38 at 2 workers took ~25 min with the Shorts in parallel.
  Lesson: give each `BMAP`/SVG path its own id when a builder is used in two scenes (duplicate ids made the second scene's line invisible).
- 2026-12-12 (Mary Celeste run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, every item in the same tab after navigate
  ?d=ud + click + paste; pasted version in `episodes/2026-12-12-mary-celeste/gc_paste.js` also checks Altered content = Yes and accepts the
  "Vídeo publicado" share dialog, which a scheduled Short showed: the list still said Programado). Took Mary Celeste before Victor Lustig (analyst rule 2).
  Question comment posted and pinned on the Antwerp long at ~8:35. **Bug found:** `osc`/`spin`/`shake` append to `style.transform` (`+=`), so on an
  element with no `pop`/`slideX`/`glt` (which reset it) in the same frame the transform grows every frame during `render.cjs` (shot.cjs looks fine
  because it seeks fresh): the cold-open ship spun wildly. Always start the run with `$(id).style.transform = ''` for such elements (or pop them first);
  fixed by re-rendering only frames 0-480 with `render_range.cjs` + `assemble.sh`. Same bug in native Shorts hooks (h2/h4/h0). Long render 8:50 at
  2 workers took ~45 min with 3 Shorts rendering in parallel. Cartoon POV big text: fs 34 still clips 13-letter words in the 405 px crop; keep ≤ 10 letters.
- 2026-12-13 (Dyatlov Pass run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, same tab, navigate ?d=ud + click + paste for each
  item; the 4 Shorts used a gcPrep without the thumbnail block). Took Dyatlov Pass before Victor Lustig (analyst rule 2). Question comment posted and
  pinned on the Mary Celeste long at ~8:20 and Studio switched back right after; uploads at ~9:08-9:20. Schematic slope cross-section `SLOPE(id,x,y,sc)`
  (tent on a cut ledge, wind-drifted pile, slab + crack, hidden steeper terrain, angle arc, 24 footprints `prints()`, 3 markers, pine + fire) and a
  north-Urals map `UMAP()` are in `episodes/2026-12-13-dyatlov-pass/scenes_long.js` (also used in native Shorts via shorts/helpers.js).
  Cartoon POV: editing build.py needs `cartoon.py <dir> data` again before `shorts` (otherwise the old scene data is rendered); bg "andes"
  (snowy peaks), "maine" with `road` + `prints` for footprints in snow, item `tent`, fx `snow`. Long 9:18 rendered in ~30 min with Shorts in parallel.
- 2026-12-14 (Great Train Robbery run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish). Faster: after the first item, the
  helpers stay alive if you open the next upload with the page's **Criar > Enviar vídeos** menu (click the "Criar" button, then "Enviar vídeos"
  via find refs) instead of navigating; close the "Vídeo programado" dialog (Fechar) first or the Criar menu won't open. Question comment posted and
  pinned on the Dyatlov long at ~8:15, Studio switched back right after; uploads ~9:05-9:15. Took the Great Train Robbery before Victor Lustig
  (analyst rule 2). Heist icons (signal with glove + battery, diesel loco, HVP coach, mailbag, banknote, board game, ketchup, fingerprint, farm,
  army truck, Land Rover, van, trackside phone, bridge) + schematic rail map `LOCAL()` are in `episodes/2026-12-14-great-train-robbery/scenes_long.js`.
  Long 8:37 rendered in ~32 min with 3 Shorts in parallel. Lessons: `w('rob')` matched "Robbery" at the start of the block (pick a word that
  appears only where you mean it); cartoon.py skips a Short whose short.mp4 exists: delete shorts/0/short.mp4 + video.mp4 before re-rendering;
  the 9:16 cartoon crop is ~405 px wide around `focus`: keep "you" within ±150 px of focus.
- 2026-12-15 (Banco Central Fortaleza run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, same tab, next item via Criar > Enviar
  vídeos; close the "Vídeo programado" dialog first). Question comment posted and pinned on the Great Train Robbery long at ~8:15, Studio switched back
  right after; uploads 8:57-9:01. Took Banco Central before Victor Lustig (analyst rule 2); added 10 topics (queue was under 5). Brazil map from d3-geo +
  world-atlas (`episodes/2026-12-15-banco-central-fortaleza/map_gen.mjs`, horizontal BRH + vertical BRV), tunnel cross-sections `TUNB()` (16:9) and
  `TUNV()` (vertical, shorts/vert.js), icons R$50 note/stack, grass shop, cap, jackhammer, diamond disc, pulley, drum, car carrier, mole, armadillo, bell.
  Long 8:24 rendered in ~25 min at 2 workers with 3 Shorts in parallel. Page = build_page.sh (GTR head + Antwerp icons + map.js + scenes + tail).
- 2026-12-16 (Flannan Isles run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, same tab, next item via Criar > Enviar vídeos). Question
  comment posted and pinned on the Banco Central long at ~8:15, Studio switched back right after; uploads ~8:55-9:05. Took Flannan Isles (mystery) before
  Victor Lustig and the heists (analyst rule 2). The cartoon style test ended 12-15, so the D+1 12:00 POV was native motion (AGENT rule). Analyst 12-13 rules
  (in project doc claude/analista/2026-12-13.md, not delivered to the repo): case name in the first 3 words of titles, re-cut titled with the real quote + case name:
  followed. Icons (lighthouse with beam `I.lh(h,id)` + `beam()`, coat, boots, slate, rocket, lens, book, chair, plate, steamer, flagpole, register), schematic
  Lewis map `HMAP()` and Eilean Mor cross-section `ISLE()` with animated `wave()` are in `episodes/2026-12-16-flannan-isles-1900/scenes_long.js`
  (vertical `ISLEV()` = the 16:9 SVG scaled .5625 in shorts/flv.js). Shorts common.js lacks I.rain/door/wave/person: flv.js adds them as fallbacks.
  Long 8:12 rendered in ~27 min at 2 workers with 3 Shorts rendering in sequence alongside.
- 2026-12-17 (Flight 19 run): all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, same tab, next item via Criar > Enviar vídeos; after a Short the
  "Processando vídeo" dialog stays open: click Fechar before Criar, or the menu ref is off-screen and gcPrep finds no file input). Question comment posted and
  pinned on the Flannan Isles long at ~8:20, Studio switched back right after; uploads 8:58-9:06, back on You Were There POV at 9:07. Took Flight 19 (mystery)
  ahead of the heists (analyst rule 2); added the analyst's Carroll A. Deering and Millennium Dome to topics.json (from project doc claude/analista/2026-12-13.md).
  Florida-Bahamas map from d3-geo + world-atlas 10m with `clipExtent` (without it the US outline makes map.js 880 KB; with it 50 KB): `mapgen/map_gen.mjs`
  (horizontal FLH, vertical FLV; route, fix point + 100 nm radius in px). Icons: Avenger top/side, PBM Mariner, compass with id'd needle, gauge, frequency dial,
  flame, carrier, sun, shoal target. Shorts: the shared `SVG()` helper is 1920x1080, so a vertical map needs its own 1080x1920 svg (`VMAP` in shorts/fl19v.js).
  First voice pass was 7:50: added ~70 words in 5 blocks to reach 8:13. Long render 8:13 at 2 workers took ~35 min with the 3 Shorts rendering alongside.
- 2026-12-18 (Carroll A. Deering run): the run fired late (11:23) and still made every slot: all 5 scheduled on the first try (gcPrep -> screenshot -> gcFinish, same tab,
  next item via Criar > Enviar vídeos at ~(905,32) then (846,78) in the 1024x768 pane; the success dialog closed by itself after each Short). Question comment posted and pinned on
  the Flight 19 long at ~11:40, Studio switched back right after; uploads 12:04-12:10. Took the Carroll A. Deering (ghost ship) ahead of the heists (analyst rule 2).
  **Descriptions: never write "#" + a number in the sources ("Skeptoid #417" became the first hashtag of the Flight 19 long): write "no. 417".**
  Icons: five-masted schooner `I.deer(w, {torn, red, men})`, lightship, cat, bottle with note, megaphone, whole/smashed wheel, sledgehammer, stove, tug, steamer, 1920s wireless,
  Capitol, bell, jail (`deer_icons.js`, `I.bars` is gold bars: use `I.jail`); `WAVES()`/`wv()` animated sea; North Carolina map from us-atlas (npm) + Atlantic map from world-atlas
  (`mapgen/map_gen.mjs`, horizontal NCH/ATH, vertical NCV/ATV). 1,535 words = 9:03. Voice in 4-8 workers ~2 min. Long render at 2 workers took ~26 min with the 3 Shorts alongside.
- 2026-12-19 (Irish Crown Jewels run): all 5 scheduled on the first try by 9:00 (gcPrep -> screenshot -> gcFinish, same tab, next item via Criar > Enviar vídeos at (905,32) then (846,78);
  `gcRun(k)` reads localStorage('gcU')/('gcLong')). Question comment posted and pinned on the Carroll A. Deering long at ~8:15, Studio switched back right after (the avatar needs a real click at
  ~(982,32): the JS `#avatar-btn` click sometimes opens nothing after a fresh load). Took the Irish Crown Jewels ahead of Victor Lustig and the heists (analyst rule 2).
  **voice.json joins "In 1928" into one word: use `w('in 1928')`, not `w('1928')`.** For a native Short over 40 s, drop one block (rename b<i>.* files) instead of speeding up.
  Icons in `episodes/2026-12-19-irish-crown-jewels-1907/icj_icons.js` (shared by long and Shorts): jewelled star/badge/collar, `I.safe(w,{id})` with hinged door (`swing(id+'dr',…)`), arched door `I.adoor`,
  strong-room gate `I.sdoor`, jewel box full/empty with ghost outline `I.jbox(w,false,id)`, closed box, parcel, crown, graves, candle, bowler, whisky glass, bookshelf, sentry, mountains, floorboards; `WARN()` timeline strip.
  `mkthumb.cjs` builds thumb.html from the same icons. Long 8:33 rendered in ~22 min at 2 workers with the 3 Shorts alongside (Shorts ~8 min).
- 2026-12-20 (Oak Island run): all 5 scheduled on the first try by 9:15 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then (846,78); after the last Short
  the "Vídeo programado" dialog stays open: click Fechar at (706,544)). Question comment posted and pinned on the Irish Crown Jewels long at ~8:25, Studio switched back right after. Took Oak Island
  (mystery) ahead of Victor Lustig and the heists (analyst rule 2); Voynich is the last mystery left in the queue. Icons in `episodes/2026-12-20-oak-island/oak_icons.js`: pit cross-section
  `PIT(w,id,{logs,stone,tree,q,scale})` + `water(id,t,a,d,ft)`, island cross-section `ISX(id,{tun,lens,deep})`, carved slab with INVENTED marks (the published cipher is not copied), brochure, share certificate, chest, drill,
  chimney, boiler, dye flask, ox, salt. The Shorts' captions sit at y 1250: keep stamps/chips bottoms above ~1200. `vw.py` in 4 workers plus the Shorts' voices at once made voicing slow near the end (~5 min).
  Long 8:32 rendered in ~20 min at 2 workers with the 3 Shorts alongside.
- 2026-12-21 (Voynich manuscript run): all 5 scheduled on the first try by ~9:15 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then (846,78); after the long and the first
  Short the "Vídeo programado" dialog stays open: click Fechar at ~(706,535)). Question comment posted and pinned on the Oak Island long at ~8:20, Studio switched back right after. Applied the
  getaway part of the analyst's undelivered 12-20 patch (insights.md rules + Joyita, Somerton Man, Max Headroom in topics.json). Took Voynich (rule 1: mysteries first). Icons in
  `episodes/2026-12-21-voynich-manuscript/vm_icons.js`: INVENTED script `GL1/GWORD/GLINE` (not a copy of the real glyphs), herbal page `I.vpage(w,id,{seed})`, seeded `PLANT`, zodiac `I.zod`,
  pools with simple figures `I.pools`, jars, recipe page with stars, 6-page foldout, letter with seal, ducat, flask, hieroglyph tablet, microscope, magnified letter with ink cracks `I.crack`,
  punch card, cipher machine `I.purple`, sealed envelope `I.seal`, ruler strip, table + grille card, quills, bifolia. Long 8:10 rendered in ~21 min at 2 workers with the 3 Shorts alongside.
  **Lesson: `finish.sh` started with plain nohup inside a tool call was killed by the 2-min tool timeout and left a 2:57 long.mp4: run the final ffmpeg with `setsid nohup ... & disown` and check ffprobe duration.**
  The vpage's plant must leave the top 2 text lines clear (plant s≈400, roots ≤ .5·L), or the drawing covers the script.
- 2026-12-22 (MV Joyita run): all 5 scheduled on the first try by ~9:10 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref; the
  Studio list showed right after each item, no dialog to close). Question comment posted and pinned on the Voynich long at ~8:35 (it had 0 views after 17 h), Studio switched back right after.
  Took the Joyita (rule 1: mysteries first). Icons in `episodes/2026-12-22-joyita-1955/jy_icons.js`: side-view motor vessel `I.joy(w,{wreck,awning,lights,navy,id})` (awning group id+'aw',
  lit windows id+'l1/3/5'), cork block + `corkDots`, corroded pipe with drips `I.pipe(w,id)` (id+'d0..2'), Carley raft with people, doctor's bag (open/closed), stethoscope, scalpel,
  bandage roll, clock stopped at 10:25, radio dial `I.dial(w,id)` (digits id+'t', LED id+'led'), Sunderland flying boat, drum, medbox, timber, food sack, engine, mattress, gear, pump,
  light switch, moon, book, life jacket, submarine, knife, memorial stone, atoll; backgrounds `NIGHTBG()`, `DECK()`; Pacific map `PMAP()`/vertical `PMV()` from world-atlas 10m.
  **Map lesson: with `geoMercator().rotate([176,0])` (antimeridian) one country path came out as the whole frame (`M-60,-60L1980,-60...`) and painted every map land-coloured: filter paths
  that start with the clip rectangle (`mapgen/map_gen.mjs`).** Long 8:08 rendered in ~35 min at 2 workers while the 3 Shorts voiced and rendered alongside.
- 2026-12-23 (Somerton Man run): all 5 scheduled on the first try by ~9:00 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref;
  close the long's "Processando vídeo" dialog with Fechar at ~(705,513) first). Studio was on a THIRD channel (UCOyB2ogAw7RDBAqeA7SqhMQ, Escrituras Iluminadas) at start: switch via the menu as usual.
  Question comment posted and pinned on the Joyita long at ~8:35, Studio switched back right after. Took Somerton Man (rule 1: mysteries first); D+1 12:00 = open-question Short (Joyita had POV).
  Icons in `episodes/2026-12-23-somerton-man/sm_icons.js` (shared by long and Shorts): beach + seawall `BEACHBG()/WALL()/bbwave`, seated silhouette `I.sman(w,id)` (cigarette ember id+'emb'), scrap `I.scrap`,
  roll, trousers with fob pocket `I.trousers(w,id)` (id+'fob'), suitcase, comb, gum, cigs, striped tie, thread card, screwdriver, scissors, stencil brush, slippers, rotary phone `I.rotary(w,id)` (dial id+'d'),
  plaster bust `I.bust(w,id)` (hair group id+'h'), hair strands, poison bottle, station, cloakroom lockers, Rubaiyat cover `I.rubai`, last page `I.lastpage(w,torn,id)`, INVENTED code card `I.code`,
  grave, family tree `I.tree(w,id)` (nodes id+'n'k, edges id+'e'k); schematic Adelaide coast `AMAP()` + `AP` points. The 2022 DNA identification is not officially confirmed (said so in narration and description).
  Long 8:23 rendered in ~25 min at 2 workers with the 3 Shorts alongside.
- 2026-12-24 (Mexico museum 1985 run, dated item on its anniversary): all 5 scheduled on the first try by ~9:07 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the
  "Enviar vídeos" ref; close the "Vídeo programado" dialog with Fechar at ~(705,538) when it stays open). Studio was on a FOURTH channel (UCpyHSgD9GlNJrTuVUdy4rOw) at start: switch via the menu as usual.
  Question comment posted and pinned on the Somerton Man long at ~8:37, Studio switched back to You Were There POV until the render finished. Heist, so no "5 facts" (analyst rule 3): D+1 09:00 = real-quote
  Short, D+1 12:00 = POV inside the empty hall. **The second suspect was never caught or tried: he is never named (rule 3).** Icons in `episodes/2026-12-24-mexico-museum-1985/mx_icons.js`
  (shared by long, Shorts and thumbnail, all INVENTED drawings): seeded jade mosaic mask `I.jmask(w,id)`, bat god mask, obsidian monkey vessel, gold pectoral, glass case `I.vitrine(w,inner,id,empty)`
  (object group id+'in') with `VIN.{mask,monkey,gold,bat}`, air duct with crawling figure `I.duct(w,id)` (id+'cr'), generic 80s car `I.vw`, Christmas tree `I.xtree` (lights class .xl), cookies+glasses
  `I.party`, guard with cap, sports bag `I.sbag(w,open,id)` (bundles id+'b0..5', `bundles()` helper), wrapped bundle, schematic museum facade, fence, closet with doors id+'dl'/'dr', reel-to-reel
  wiretap `I.wtap(w,id)`, pesos stack, calendar `I.cal(w,top,num,col)`, student, camera, sketch, ribbon; Mexico map `MMAP()` from world-atlas (mapgen/map_gen.mjs, MXH/MXV with cdmx/aca/gdl).
  First voice pass was 7:58 (1,303 words): +75 words in 5 blocks = 8:23. Long render at 2 workers took ~20 min with the 3 Shorts rendering alongside; finish.sh with -preset veryfast ~2 min.
- 2026-12-25 (Max Headroom signal hijacking 1987 run): all 5 scheduled on the first try by ~9:05 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the
  "Enviar vídeos" ref; close the "Vídeo programado" dialog with Fechar at ~(705,535) when it stays open). Question comment posted and pinned on the Mexico museum long at ~8:28, Studio switched back right after.
  Took Max Headroom (rule 1: mysteries first): it was the **last mystery in the queue** (9 crime/fiction items left; add mysteries when the analyst or the queue allows). Nobody named (the 2010 online "two brothers" claim
  is mentioned without initials or names). The TV character is never drawn: `episodes/2026-12-25-max-headroom-1987/hh_icons.js` has a GENERIC masked figure `I.masked(w,id)` (sway with `sway(id,t)`), sliding ridged
  backdrop `I.ridges(w,h,id)` + `ridge(id,t)`, CRT set `I.tv(w,inner,ch,id)` with the pirate screen `PIR(w,id)`/`pirT(id,t)`, per-frame TV static `I.noise` + `staticT(id,t)`, microwave dish, schematic skyscrapers
  `I.sky(h,'tap'|'step',id)` (antenna light id+'a'), master control `I.console(w,id)` (alarm id+'l'), news desk, soda can (no brand), glove, flyswatter, VHS, satellite, roll-down door, tape-on-cardboard, football,
  lighthouse, signal waves `I.waves(w,id)` + `wvs(id,t,a)`, digital bits, padlock. `type()` sets textContent: for line breaks use white-space:pre-line + "\n" (not <br>). ARW is (id,x1,y1,x2,y2) + `draw()`, not pop.
  1,585 words = 9:18. Long render at 2 workers took ~30 min with the 3 Shorts rendering alongside; finish.sh with -preset veryfast ~3 min.
- 2026-12-26 (Victor Lustig run): all 5 scheduled on the first try by ~9:05 (gcPrep -> screenshot -> gcFinish, same tab, next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref;
  close the "Vídeo programado" dialog with Fechar at ~(705,535)). Question comment posted and pinned on the Max Headroom long at ~8:20, Studio switched back right after. No mysteries left in the queue,
  so took the next item (Victor Lustig, con): no "5 facts" (analyst rule 3), D+1 09:00 = twist Short (death certificate "apprentice salesman"), D+1 12:00 = POV. Twist: the Eiffel Tower sale was never tried
  in any court and comes from a 1961 book by ex-Secret Service agent James F. Johnson; the documented crime is the 1935 counterfeiting case (locker key, $51,000), escape, Alcatraz no. 300.
  Icons in `episodes/2026-12-26-victor-lustig/lu_icons.js` (shared by long, Shorts and thumbnail, all INVENTED): lattice tower `I.eiffel(h,id,col)` (top light id+'lt'), forged letterhead `I.letter(w,id)`
  (seal id+'sl', key line id+'k'), generic banknote `I.bill(w,v,id,fake)`, money box `I.mbox(w,id)` (rollers id+'r0/r1' turned with `rot()`, bill in/out id+'bi'/'bo', hidden bill id+'hd', LED id+'led'),
  copper plate, jail facade with bed-sheet rope `I.jailwin(w,id)` (rope id+'rope', figure id+'fig'), island prison `I.island`, death certificate `I.cert(w,id)` (highlight id+'hl'), fedora silhouette `I.conman(w,id)`
  (scar id+'sc'), hotel, scrap iron, passport, locker key with tag `I.lkey(w,n)`. voice.json merged "No French court" into one token: use `w('no french')`.
  First voice pass was 7:53 (1,378 words): +59 words in 6 blocks = 8:14. Long render at 2 workers took ~20 min with the 3 Shorts rendering alongside.
- 2026-12-27 (Louvre 2025 run): all 5 scheduled on the first try by ~9:02 (gcPrep -> screenshot -> gcFinish, same tab, next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref;
  the list showed right after each item). Question comment posted and pinned on the Victor Lustig long at ~8:25, Studio switched back right after. No mysteries left: took the next item (Louvre 2025, heist):
  D+1 09:00 = twist Short (the 2014-audit password "LOUVRE"), D+1 12:00 = open question (yesterday was POV). **Nobody convicted (five charged, awaiting trial): no suspect named, "presumed innocent" said
  in narration and description; jewels still missing as of Oct-Dec 2026 reports.** Icons in `episodes/2026-12-27-louvre-2025/lv_icons.js` (all INVENTED): imperial crown `I.crown(w,id,crushed)` (eagle id+'eg';
  crushed = bent arches + dashed "EAGLE MISSING"), tiaras `I.tiara(w,'pearl'|'sapph',id)` (sparkles id+'sp' with `SPK`), necklace, bow/round brooch, earring, big diamond `I.regent`, disc cutter `I.cutter(w,id)`
  (disc id+'d' spun via style.transform, sparks id+'sp'), helmet, vest, blowtorch, jerrycan, blanket, scooter, camera with cone `I.ccam`, server login `I.login(w,id)` (password box id+'pw'), Interpol globe,
  loose stones, furnace, monitor, glass case `I.gcase(w,inner,id)` (`INS(svg,x,y)` nests an icon inside); river-side palace wall `QUAY(id,w)` with balcony, west-facing camera, lift truck (`liftK(id,k)` raises the basket),
  fire id+'fire'; schematic Paris map `LPMAP(id)`. **Name clash lesson: `GLD`/`PMAP` already exist in older icon files (const redeclare kills the page): prefix new globals (LGD, LPMAP).**
  1,393 words = 8:18. Long render at 2 workers took ~27 min with the 3 Shorts rendering alongside; finish.sh with -preset veryfast ~3 min.
- 2026-12-28 (Kaspar Hauser run): all 5 scheduled on the first try by ~9:05 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref;
  close the "Processando/Vídeo programado" dialog with Fechar at ~(705,512-541)). Question comment posted and pinned on the Louvre long at ~8:15, Studio switched back right after. `add_repo` was not in
  the tool list, but the clone pushed fine. Applied the getaway part of the analyst's undelivered 12-27 patch (insights.md, analytics_log, Kaspar Hauser + Dancing Plague in topics.json) and took Kaspar Hauser
  (rule 2: mysteries first); D+1 09:00 = "5 Facts" with fact 1 = the two letters big at frame 0 (rule 4), D+1 12:00 = POV (yesterday open question). The 1833 death is told in one non-graphic line
  (wound, court suspected self-infliction, never solved). Icons in `episodes/2026-12-28-kaspar-hauser/kh_icons.js` (all INVENTED): sealed letter `I.khlet(w,id,label)` (seal id+'s'), boy silhouette with letter
  `I.khboy`, wooden toy horse `I.whorse`, bread, jug, candle `I.candle(w,id)` (flame id+'f'), pendulum clock `I.pclock(w,id)` (pendulum id+'p'), round tower `I.ltower`, dark cell cross-section `I.cell(w,id)`
  (dark overlay id+'dk'), violet purse `I.purse`, Latin gravestone `I.khgrave`, hooded figure `I.hood`, cradle, quill, horse head `I.hhead`, cloth with trace mark, small glass case `I.khcase(w,inner)`;
  `KHNOTE(id,x,y,w,lines)` mirror-written note + `flipKH(id,t,a)` turns it readable; schematic Bavaria map `KHMAP(id)` + `KHM` points. Long 8:16 rendered in ~20 min at 2 workers with the 3 Shorts alongside.
  First voice pass was 7:59 (1,438 words): +46 words in 4 blocks = 8:15.
- 2026-12-29 (Dancing Plague of 1518 run): all 5 scheduled on the first try by ~9:10 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref;
  close the "Vídeo programado" dialog with Fechar at ~(705,538) when it stays open). Question comment posted and pinned on the Kaspar Hauser long at ~8:25, Studio switched back right after. Took the Dancing Plague
  (rule 2: mysteries first; it was the last mystery in the queue). Twist: the 1518 Strasbourg council records mention no deaths; "15 a day" comes from later accounts. D+1 09:00 = "5 Facts" with fact 1 = the red shoes
  big at frame 0 (rule 4), D+1 12:00 = open question (yesterday POV). Icons in `episodes/2026-12-29-dancing-plague-1518/dp_icons.js` (all INVENTED): generic dancer `I.dpd(w,id,col,red,skirt)` with limb groups
  id+'aL/aR/lL/lR' animated by `DPDANCE(id,t,ph,amp,f)` (svg carries the id: pop the ICO wrapper, dance the svg), red shoe with holy-oil cross `I.rshoe(w,id)` (cross id+'x', glow id+'g'), drum `I.dpdrum`,
  tambourine, fiddle, flute, wooden stage `I.stage`, wagon with wheels id+'w0/w1' (rotate via setAttribute transform), chapel on a hill `I.shrine`, carved saint `I.saint(w,id)` (halo id+'h'), oil flask, rye with ergot
  spurs id+'e0..2', walled skyline with spire, physician `I.dpdoc`, sun, record book `I.ledger(w,id,rows)` (rows id+'r'k, opacity 0 until shown), `DPSTREET()` 16:9 street, schematic Alsace map `DPMAP(id)` + `DPM`;
  vertical `VSTREET/VCROWD/vdance` in shorts/vcommon.js. 1,425 words = 8:25. Long render at 2 workers took ~25 min with the 3 Shorts rendering alongside.
- 2026-12-30 (Great Brink's Robbery 1950 run): all 5 scheduled by ~10:00 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then (846,76); close the "Vídeo programado"
  dialog with Fechar at ~(705,543), sometimes it needs two clicks). Question comment posted and pinned on the Dancing Plague long at ~9:35, Studio switched back right after. No mysteries left: took the next item
  (Brink's, convicted heist, all members long dead, named). Twist: solved 5 days before the 6-year deadline, but the FBI case history says >$1,150,000 in cash was never accounted for (a 2007 FBI article says "more than half"
  was recovered: both stated in the description). D+1 09:00 = "5 Facts" (unsolved money; fact 1 = the chauffeur's cap big at frame 0), D+1 12:00 = POV (the garage attendant who buzzed the door).
  **Upload lesson: for 3 of the 4 Shorts gcPrep failed with "title did not stick" (the dialog was dimmed/unfocused right after the file was set): click inside the title box (~200,296), then run a resume helper
  (same as gcPrep from the details step, on the open dialog; only click #toggle-button if the Altered radio is not visible, or it collapses again) -> it worked every time. Code in `episodes/2026-12-30-brinks-1950/gc_paste.js` notes.**
  Icons in `episodes/2026-12-30-brinks-1950/bk_icons.js` (all INVENTED): chauffeur's cap with evidence tag `I.bcap(w,id,tag)`, rubber mask `I.hmask`, masked robber `I.robber(w,id,col)`, door with removable lock cylinder
  `I.bdoor(w,id)` (cylinder id+'c'), cylinder + cut key `I.cyl(w,id)` (key id+'k'), binoculars, flashlight with beam id+'b', green stake truck `I.ftruck(w,id,cut)`, canvas bag `I.cbag`, rope, brick wall with sliding panel
  and hidden cooler `I.wallc(w,id)` (panel id+'p'), arcade machine, hourglass `I.hglass(w,id)` (sand id+'t'/'b'), handshake `I.pact`, generic brick building `I.bkbld(w,id)` (money-room windows id+'w0..2'); `BKROOF()` night rooftops,
  schematic Boston map `BKMAP(id)` + `BKM`. I.coin is a POUND coin: draw a ¢ coin for US stories. Long 9:14 (1,573 words) rendered in ~23 min at 2 workers with the 3 Shorts alongside.
- 2026-12-31 (Baker Street robbery 1971 run): all 5 scheduled on the first try by ~9:20 (gcPrep -> screenshot -> gcFinish; next item via Criar > Enviar vídeos at (905,32) then the "Enviar vídeos" ref;
  the list showed right after each item). Question comment posted and pinned on the Brink's long at ~8:25, Studio switched back right after. No mysteries left: took the next item (Baker Street, convicted burglary;
  only the four convicted are named; lookout/alarm man/others never convicted, not named). Twist: the legends (D-Notice, royal photos, "Let Sherlock Holmes try to solve this" wall message) vs the record; caught through a lease signed in
  Wolfe's own name. D+1 09:00 = "5 Facts" (loot mostly never found; fact 1 = the umbrella big at frame 0), D+1 12:00 = open question (yesterday POV): files closed until 2071. Icons in `episodes/2026-12-31-baker-street-1971/bs_icons.js`
  (all INVENTED): walkie-talkie `I.walkie(w,id)` (signal arcs id+'s0..2', blink with `sig()`), umbrella-as-ruler `I.umbr`, floor tiles `I.tiles(w,id)` (row id+'r'), generic leather shop `I.shop`, safe deposit box `I.dbox(w,id,open)`,
  box wall `I.bwall(w,cols,rows,id)` (cells id+k), jack, thermal lance (flame id+'f'), cassette recorder `I.cass(w,id)` (reels id+'r0/1' via `recT()`, REC id+'rec'), ham receiver `I.ham(w,id)` (dial needle id+'n'), bucket, lease with
  signature path `I.lease(w,id)` (id+'sg', drawP), brick wall with two-line scrawl `I.bwallm`, archive box `I.arch`, blast, headphones; 3-building cross-section `BSX(id)` (tunnel id+'tn' drawP, hole id+'h', digger id+'dig', alarms id+'al')
  and schematic London map `BSMAP(id)` (bank dots id+'d'k, ring id+'rg', link id+'ln'); vertical `VBSX` (= BSX scaled .5625) in shorts/bsv.js. 1,549 words = 8:59. Long render at 2 workers took ~25 min with the 3 Shorts alongside.
  Lesson: a BSX header chip at y 150 covered the shop sign: the cross-section is drawn inside a translate(77,95) scale(.92) group so CH/chips fit above it.
