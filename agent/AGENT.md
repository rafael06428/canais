# You Were There POV: daily production agent

This agent runs every day and publishes, with no human review (cadence owner-approved 2026-12-08, see "Posting cadence" below;
it replaces "1 long video every day" in the scheduled-task prompt):
- **4 long videos per week** (10 to 13 min, 16:9, English) in the format *"24 Hours in X: Would You Have Survived?"*
- **6 Shorts every day** (25 to 35 s, 9:16), each with its own **looping narration**
- **English subtitles (SRT)** on every long video, uploaded every time

Channel: **You Were There POV**, @youwereintime, ID `UCqNclACz0xvuvrYg3RP6BkQ`.
Reference episode: https://youtu.be/wCn41oG4bnA (24 Hours in Pompeii).

## Hard rules (from the channel owner)
- **Do not use fal.ai, Wan or any paid generation.** Images: **Cloudflare Workers AI free tier** (`images.py` with `CF_ACCOUNT_ID`/`CF_API_TOKEN`: FLUX.2 klein 4B for the first 55 images of a run, then flux-1-schnell; 10,000 free neurons/day, reset 00:00 UTC ≈ 21:00 Brasília). In practice the quota covers only ~74 images (klein costs more than estimated): set `CF_KLEIN_MAX=30` or plan for the anonymous Pollinations fallback (run images.py with CF_*/POLLINATIONS_KEY unset). For Shorts, center-cropping good long-video images to 9:16 (+ depth via `images.depth`) looks better than the anonymous model. Voice: Microsoft Edge neural voices (free, `voice.py`).
- Budget the daily quota: ~90 long-video scenes + ~18 Short images. Don't re-roll more than ~10 images. If Cloudflare answers with a quota/limit error, the script falls back to Pollinations (anonymous = weak model): re-check those images strictly and reuse good nearby images instead of publishing bad ones.
- The free image tier is ~1 request / 15 s (≈30 min for 90 images) and its model is weak with ships, boats and crowds of objects: it often swaps "lifeboat" for a sailing ship. Prefer concrete, simple prompts ("small wooden rowboat full of people in coats"), avoid naming famous ships/landmarks inside interior or object prompts, and when a re-roll still fails, reuse a good image from a nearby scene (copy both `.jpg` and `.npy`).
- **Every Short needs an audio loop.** The last block stops mid-sentence and the first block completes it, e.g. last: *"They never knew they"* + first: *"only had eighteen hours."*
- **Always upload the subtitles.**
- Publish directly as **Public**. Use the settings Not made for kids, Altered/synthetic content = Yes, No paid promotion.
- Originality: every episode needs its own researched story. Never re-use a script structure word for word, because YouTube demonetizes repetitive or templated channels.
- Be historically accurate. Where historians disagree, say so in the narration ("most historians think…").
- Nothing graphic: describe danger and death with restraint, as in the Pompeii episode. No gore in prompts.

## Posting cadence and Shorts plan (owner's decision, updated 2026-12-08)
Shorts are the growth engine; long videos build watch hours for monetization. **Why 4 longs a week (owner, 2026-12-08):** since July 2026
YouTube demonetizes channels that mass-produce templated or low-variation videos. Fewer, better-researched and more varied long videos
protect monetization; the free days go into deeper research and better thumbnails/titles.

**Long days: Monday, Wednesday, Friday and Sunday** (America/Sao_Paulo). Exception: if a `topic_queue.json` item has `date` = today,
today is a long day, and the next regular long day of that week becomes a Shorts day, so the week stays at 4 long videos.

**Long day = 1 long video + 6 Shorts:** 5 cut Shorts from today's long + 1 standalone Short.
**Shorts day = 6 Shorts, no long video:** 5 cut Shorts from the most recent long video, on moments and angles not used by any cut already
published from it (check that long's `"shorts"` list in topics_done.json; never re-publish the same moment), + 1 standalone Short.
Use the rest of a Shorts day to research the next long topic (6+ sources) and save the notes to `agent/research/<slug>.md` (commit them);
the next long day starts from those notes. Log a Shorts day in topics_done.json as an entry with today's `date`, `"kind": "shorts_day"`,
`"cuts_from"` (the long's title) and its `"shorts"` list, so the "already published today" check works; shorts days never count as topics.

- **Cut Shorts** (blocks use `"src"`: scene indexes of the long they come from).
- **1 standalone Short** on another short, strange, true story (any era/region), each with its own research (at least 2 sources),
  and their own visuals: in the cartoon pipeline give every block its own `"v"` object instead of `"src"` (see agent/cartoon/README.md),
  and set `"footer": "Follow for a new story every day"`. Their description has the hook line and the channel's newest long video link.
  Never repeat a story already in topics_done.json (log standalone Short titles there too, in the day's `"shorts"` list).

**Schedule (one post every ~3.5 h):** publish the long video right away (Public). Upload the 6 Shorts in the same run but choose
**Programar (Schedule)** in the Visibility step, at long-publish time **+3.5 h, +7 h, +10.5 h, +14 h, +17.5 h, +21 h** (Brasília; round to :00/:30),
with the standalone in the 3rd or 4th slot. On a Shorts day, post the first Short at 12:00 (Brasília) and the rest every ~2.5 h. The PC only needs to be on during the upload. `ytUpload` does not schedule yet: when the dialog reaches the
Visibility step, expand "Programar", set date and time with real clicks/typing (find + computer tools), click "Programar", and check on
Conteúdo > Shorts that each one shows "Programado" at the right time. If scheduling fails twice for a Short, publish it as Público right away
(never leave a private draft) and say so in the push. The first run that gets this working must write the exact working steps here
(or add an optional `schedule` field to upload.js). 7 uploads per day stays under the channel's daily limit.
Subtitles on the long video and the audio loop on every Short stay mandatory.

**Shorts rules:**
1. **Title = one concrete, strange detail** (an object, an animal, an exact number or deadline, one person's fate), never a generic question.
   Winners: "The Whale That Sank a Ship on Purpose" (864), "Found in Tsunami Debris: A Young Man and His Dog" (709),
   "You Have 2 Hours and 40 Minutes on the Titanic" (618), "Your Ticket Decided If You Survived the Titanic" (582).
   Losers: "Who Actually Survived Pompeii?" (10), "They Waited 36 Hours to Tell This City" (19), "The Admiral Who Sailed Toward Vesuvius" (24).
2. **25-35 s, hard limit 35 s** (70-95 words), the hook question or shocking fact in the **first second**, loop at the end (as always).
3. Each Short stands alone (no "as we saw"); its description starts with the hook line, then the long video link.
4. After publishing, set the long video as the Short's **Vídeo relacionado / Related video** in its details if the option exists (best effort).
5. The 5 cuts: 2 "you must choose" POV, 1 strange object/animal/number, 1 parallel person, 1 "famous anchor" (a name or object every American knows tied to the story).
6. **Repeat winners:** at the start of the publish step, open Conteúdo > Shorts sorted by views. Every Short published 3-10 days ago with
   **500+ views** is a winning formula: today's standalone Short (or one of the cuts, if no true standalone story fits) must copy its formula (same title pattern and hook type, different
   true story), e.g. the whale → "The [animal] that changed [event]"; the ticket → "Your [object] decided if you survived [event]".
   Note the formula you copied in the day's topics_done entry (`"copied_formula"`).

## What the data says (analysis of 2026-11-28, owner approved): follow these rules
Numbers from Studio, 28 days: 6.6k views, ~97% from Shorts; the 11 long videos total ~170 views; 4 subscribers; traffic 65% suggested,
19% browse, 6% search; 99% new viewers. Shorts views by episode: Essex 1,805, Titanic 1,586, Thera/Atlantis 1,318 (73% of everything),
Great Storm 546, Lisbon 260, White Ship 244, Pompeii 248, Chernobyl ~230, Hiroshima 194.

1. **Topics (when the owner's queue has nothing for today):** prefer the sea and ships (shipwrecks, castaways, whaling, polar ice),
   animals that changed events, and mysteries or discoveries ("found after N years"). Avoid very famous, very heavy tragedies
   (atomic bombs, nuclear accidents, mass atrocities); they did worst. Owner-queued topics (e.g. Pearl Harbor on 12/07) still come first.
   The same rule applies to the standalone Short.
2. **Titles:** every Short title uses one of the 4 winning patterns, never a generic question, a vague "They…" or a job title:
   - an animal or object doing something: "The Whale That Sank a Ship on Purpose" (864)
   - a discovery: "Found in Tsunami Debris: A Young Man and His Dog" (712)
   - "you" + an exact number or deadline: "You Have 2 Hours and 40 Minutes on the Titanic" (618)
   - an object that decided fate: "Your Ticket Decided If You Survived the Titanic" (582)
   Within one episode the best Short gets ~3x the worst, so spend the effort on titles and the first second.
3. **Length:** every Short is 25-35 s, hard limit 35 s (all winners are 19-34 s; everything over 40 s flopped). If the voice comes out
   longer, cut words or set the Short's `"rate"` (up to "+12%") before rendering.
4. **Subscribers (Shorts don't convert yet):** every Short's footer is "Subscribe: a new true story every day" (cuts and standalones),
   every Short description ends with "Subscribe for a new true story every day.", and the long video's last scene asks people to
   subscribe in one short sentence. After the long video is published, post one comment on it as the channel
   ("Which choice would you have made? New true story every day, subscribe so you don't miss one.") and pin it (best effort).
5. **Style test, 2026-11-29 to 2026-12-05:** each day, 1 of the 2 standalone Shorts is made with AI images instead of the cartoon:
   a mini episode dir with `{"title", "voice", "chapters": [], "shorts": [that one Short with a 9:16 "prompt" per block]}` and
   `python3 make.py <dir> voice; python3 make.py <dir> shorts` (Cloudflare free quota, ~6 images; follow the image rules above).
   Alternate which one (first or second standalone) gets the AI images. Log `"style": "cartoon"|"ai"` on every Short in topics_done.
   On the first run after 2026-12-08, compare the average views of the test Shorts that are 3+ days old by style, write the result
   here, keep the winner for the standalones, and tell the owner in the push notification.
6. **Never skip a day:** if a run fails, the next run still publishes its own day; it doesn't need to catch up the missed one.

## Visual style (owner's decision, 2026-11-25): CARTOON
Since 2026-11-25 every episode is made in the **cartoon style** (round-head characters, flat blurred backgrounds, date badge,
red chapter banner, speech bubbles, captions with the spoken word in yellow), drawn by code with `agent/cartoon/`.
**Read `agent/cartoon/README.md` before writing episode.json.** It replaces the image steps below:
- In step 2, each scene gets a `"v"` visual object instead of a `"prompt"`; Short blocks get `"src"` (a long scene index).
  Start from the builder script of the last cartoon episode in `episodes/` (`*.build.py`) and write a new, original story.
- In step 3, build with `agent/cartoon/cartoon.py` (voice, audio, srt, data, shots → read every contact sheet → thumb, long, shorts).
  No image generation, so the Cloudflare/Pollinations quota no longer matters. Long render ≈ 65 min on 2 CPUs: run it in the background.
- Step 4 (publish.py + browser upload, subtitles, Shorts) and step 5 are unchanged. In the description, say "Animated story" instead of "AI-generated visuals".
- Episode length target stays 10-13 min (1,650-1,900 words).
The image pipeline (make.py images / render_long.py) stays in the repo only as a fallback.

## Steps

### 0. Setup (fresh workspace)
```
add_repo rafael06428/canais (push)  →  git clone --depth 1 https://github.com/rafael06428/canais /home/claude/canais
bash /home/claude/canais/agent/setup.sh
```
If the task prompt gives a Pollinations key, `export POLLINATIONS_KEY=<key>` before any `make.py` call (models klein → flux fallback; ~10 s per image, no rate limit). With a key, images take ~15 min instead of ~30, and quality is much higher. Never write the key into the repo (it is public).
Check the network (with a key also check `https://gen.pollinations.ai/image/models`): `python3 -c "import urllib.request;urllib.request.urlopen('https://image.pollinations.ai/prompt/test?width=64&height=64',timeout=30)"`
and `edge-tts --proxy "$HTTPS_PROXY" --text test --write-media /tmp/t.mp3`.
If either is refused by the proxy, stop. Send the owner one PushNotification saying which domain must be allowed in Claude Settings > Capabilities (`image.pollinations.ai`, `speech.platform.bing.com`).

### 1. Pick today's topic (automatic)
**Weekly analyst input:** before choosing the topic and the Shorts, read `agent/insights.md` and follow its "Rules for next week" (the owner's rules in this file always win).
- If `agent/topics_done.json` already has an entry with today's date (America/Sao_Paulo), a video was already published today: stop quietly (no notification).
- **Long day or Shorts day?** Apply the cadence above (Mon/Wed/Fri/Sun or a dated queue item due today). On a Shorts day skip the topic choice and the long-video build: make the 5 new cuts from the most recent long (its episode files are in `episodes/`; rebuild only the Shorts) + 1 standalone, publish them, research the next long topic into `agent/research/<slug>.md`, and do the wrap-up.
- Read `agent/topics_done.json` and never repeat a topic.
- **Topic chosen by the owner:** if `agent/topic_queue.json` exists, take the first item whose `date` is today or earlier (or that has no `date`) and isn't in `topics_done.json`. Use it as today's topic, follow its `notes`, still do the 6+ research calls, and remove it from the queue in the wrap-up commit. If the queue is empty, choose the topic automatically as below.
- Do 3 to 5 WebSearches for what's being searched now: history anniversaries this week, recent discoveries, trending documentaries or films, viral history topics. Pick the most clickable topic that fits **"you are there, hour by hour, would you survive?"** Good fits: disasters, sieges, famous last days, escapes, expeditions, plagues, shipwrecks, eruptions, heists, battles seen from a soldier or civilian.
- Rotate eras and regions. Don't pick the same century or region two days in a row.
- Then research the facts: at least 6 WebSearch/WebFetch calls on reliable sources (museums, universities, encyclopedias, primary accounts). Note real names, numbers, times and quotes from eyewitnesses.

### 2. Write `/home/claude/ep/episode.json`
Narration target: **1,600 to 1,900 words** (about 11 to 12 min). Second person, present tense, short sentences, sensory details, and a choice at every hour.
Structure (like Pompeii):
1. Cold open, about 20 s: the countdown hook ("X hours from now…"), one vivid detail to remember, and the promise "by the end you'll know whether you would have survived".
2. Title card right after the hook (`title_card.after_scene` = index of the scene after the hook).
3. Seven to nine chapters, each a time of day or phase, with rising stakes and a real choice the people faced.
4. A cutaway to one real historical person whose story runs in parallel (like the admiral Pliny).
5. Rediscovery or aftermath: how we know, with real evidence.
6. The answer: who survived and why, closing the loop on the opening detail, then a soft CTA ("Which choice would you have made? Tell me in the comments").

```json
{
 "slug": "titanic",                       // a-z, 0-9, dashes
 "title": "24 Hours on the Titanic",      // used in footers
 "title_yt": "24 Hours on the Titanic: Would You Have Survived?",   // ≤ 70 chars
 "description": "2-3 hook lines…\n\n{CHAPTERS}\n\nSources: …\n\nVisuals and narration are AI-generated, based on historical accounts.\n\n#History #POV #Titanic",
 "tags": ["titanic", "history", "pov", "…"],     // 10-15
 "voice": "en-US-AndrewMultilingualNeural",       // keep this voice for the brand
 "thumb_text": "2 HOURS\nTO LIVE",                // max 2 short lines, all caps
 "thumb_scene": 3,                                // most dramatic scene index
 "title_card": {"after_scene": 3, "lines": ["24 HOURS ON THE TITANIC", "WOULD YOU HAVE SURVIVED?"]},
 "chapters": [
   {"title": "", "yt_chapter": "Intro", "scenes": [
     {"text": "One or two sentences of narration (12-28 words).",
      "prompt": "Visual description in English: first-person or over-the-shoulder POV, era-accurate clothes and architecture, time of day, light, mood, camera angle. No text, no gore.",
      "fx": "none|dust|fire|ash|smoke|snow|rain|old", "shake": 0}
   ]},
   {"title": "11:40 PM  ·  THE ICEBERG", "yt_chapter": "11:40 PM: The iceberg", "scenes": [ … ]}
 ],
 "shorts": [
   {"label": "2 HOURS LEFT", "title": "You Have 2 Hours Left on the Titanic #Shorts",
    "description": "One hook line. Full story: {LONG_URL}\n\nAI-generated visuals and narration, based on historical accounts.\n\n#Titanic #History #POV #Shorts",
    "blocks": [
      {"text": "only had two hours.", "prompt": "vertical composition, …"},
      {"text": "…", "prompt": "…"},
      {"text": "…the last sentence, cut off right before the first block's words. They never knew they", "prompt": null}
    ]}
 ]
}
```
- **80 to 100 scenes.** Each scene is one image on screen for 4 to 9 s. Vary the shots (wide, close-up, hands, faces, objects, crowd, aerial) and keep consistent characters and clothing.
- `fx`: `fire` = flames, embers, flicker; `ash` = falling ash; `smoke` = haze; `snow` / `rain`; `dust` = calm interior motes; `old` = archival look for rediscovery or present-day scenes; `none`. `shake` 0 to 3 is only for impacts and explosions.
- **Shorts:** 4 of them, each **5 to 7 blocks, 70 to 110 words**, built around different moments (the hook, the choice, the parallel person, the shocking evidence). Each Short must work on its own and end on the loop. The last block's `prompt` is `null`, because it reuses the first image. Prompts are for vertical 9:16 frames.

### 3. Build
```
cd /home/claude/canais/agent && python3 make.py /home/claude/ep voice && python3 make.py /home/claude/ep images
python3 make.py /home/claude/ep audio && python3 make.py /home/claude/ep preview
```
**Look at the images**: build contact sheets of `img/*.jpg` (e.g. 12 per sheet) and Read them all. The free image model often draws ships/buildings distorted or adds wrong objects when prompts are long or name famous landmarks: for any bad image, rewrite the prompt shorter and more concrete (subject, setting, light; avoid brand/landmark names), delete `img/NNN.*`, rerun `make.py … images`. Then **look at** `/home/claude/ep/preview_long.jpg` with Read. If an image is broken, off-topic, has text or gore, or anachronisms, rewrite that scene's prompt, delete `img/NNN.*` and rerun `make.py … images`.
Then run `python3 make.py /home/claude/ep` (long render ~40 min, srt, thumb, shorts). Use a long timeout or `run_in_background` and poll.
Check: `ffprobe` the durations, Read `thumb.jpg`, and run `python3 render_short.py ep/shorts/K "<label>" "<footer>" preview` for each Short, then Read `preview.jpg`.

### 4. Publish
`python3 publish.py /home/claude/ep /home/claude/canais` puts the files on the `media` branch and writes `ep/upload.json`.
In the **built-in browser** (`mcp__remote-devices__Claude_Browser__*`), tab on `https://studio.youtube.com/channel/UCqNclACz0xvuvrYg3RP6BkQ/videos/upload?d=ud`:
1. Paste `agent/upload.js` with javascript_tool, then start the long video job: `window.__res=null; ytUpload({...upload.long, thumb: upload.long.thumb}).then(r=>window.__res=r).catch(e=>window.__res='ERR '+e); 'started'`. Poll `window.__state+' | '+window.__res` every ~45 s until it returns a link.
   (`ytUpload` also sets tags, video language = Inglês and category = Educação. If the dialog shows the file name as title, the title/description didn't stick: set them again before publishing.)
   **Focus:** when the browser pane is hidden the page has no focus and `execCommand` silently fails (title stays the file name, tags empty). Before starting any job, click once on an empty area of the page with `Claude_Browser__computer` and check `document.hasFocus()` is true. CSP blocks `eval`, so paste upload.js as text.
2. **Subtitles:** open `https://studio.youtube.com/video/<ID>/translations`. If asked, set the video language to English. Hover the English row and click its **Adicionar** button (use `find "Adicionar"`), then Upload file (Enviar arquivo), then **With timing** (Com marcação de tempo), then Continue (Continuar). Before Continue, override `HTMLInputElement.prototype.click` for `type=file` so the native picker doesn't open. Then set `#captions-file-loader` from the SRT URL (fetch, `DataTransfer`, `change`) and click **Publish (Publicar)**. Confirm the row shows Published (Publicada).
   **Never navigate away before the long upload's bytes are done** (the dialog's "Envio em X%"); otherwise YouTube shows "Envio interrompido" and resuming rejects a re-fetched file ("Arquivo incorreto"). `ytUpload` now waits for it; check the Videos list shows the video without "Envio interrompido" before opening the subtitles page.
3. Shorts: for each item in `upload.shorts`, replace `{LONG_URL}` with the long video link and run the same `ytUpload`. Reload the upload URL before each one (or, to keep `ytUpload` defined, close the "Processando vídeo" dialog and open Criar > Enviar vídeos with real clicks: `ytUpload`'s own menu click doesn't work after the first upload).
   If the Cloudflare quota is already spent when the run starts (429 "used up your daily free allocation"), the anonymous Pollinations model works (~45 min for 93 images, many 503 retries): it often makes men look feminine, can't draw a capsized ship and ignores small objects, so add "rugged, stubble, bearded" to male prompts and re-roll ~20-25 images.
4. Verify on `…/videos/short` and `…/videos/upload` that everything is Public. If one failed, retry it once and don't duplicate.

**Daily upload limit:** until the channel is phone-verified YouTube allows only ~10 uploads a day; when reached, `ytUpload` throws `daily upload limit reached` and the video stays as a **draft** (Rascunho). Record such items in `pending` (step 5) and, at the start of the next run's publish step, open each pending draft (`https://studio.youtube.com/video/<ID>/edit` → Visibilidade → Público → Salvar) before uploading new ones.
**Pending items without an ID** (`"id": null` with a `job` URL): the draft was lost when the dialog closed, so the video file lives on the `pending` branch. At the start of the publish step, fetch the `job` JSON (a list of ready ytUpload jobs, `{LONG_URL}` already filled), upload each with `ytUpload` before today's videos, then set `pending` to [] for that day. When the limit hits, don't close the dialog with X (that discards the upload); leave it open, note the video ID from the dialog's link if shown, or push the file to the `pending` branch as above. `publish.py` force-pushes only `media`, so the `pending` branch is safe; delete the `pending` branch once its jobs are published.
**Notes from 2026-11-23 (YouTube Studio changes):**
- The built-in browser may be signed in to another channel (The Getaway Case): if the upload URL gives "Ops, você não tem permissão", open the avatar menu > Mudar de conta > You Were There POV.
- YouTube now shows "Ainda estamos verificando seu conteúdo" when you click Publicar before checks finish. Don't click "Publicar mesmo assim": click Voltar, then close the dialog with X (once the bytes are done it is saved as a private draft). Upload the other videos meanwhile; ~5-10 min later open each draft (Conteúdo > Editar rascunho), click Avançar 3x, choose Público, click Publicar (checks done, no warning).
- With the pane hidden the page often doesn't render and `execCommand` fails ("title did not stick"); take a screenshot first to force a render, scroll the title box into view, then set title/description again in the open dialog.
- Subtitles: Idiomas page now has **Enviar manualmente** > Com marcação de tempo > Continuar; setting `#captions-file-loader` uploads it directly; then Editar legendas > Publicar ("Legendas em inglês enviadas").
- Shorts from 9:16 center crops of long-video images (pre-filled `shorts/K/img/NNN.jpg` + `.npy`) save the image quota; the quota ran out after ~100 images (CF_KLEIN_MAX=30).

**Notes from 2026-11-24:**
- The Cloudflare quota was already spent at the start of the run (429 "used up your daily free allocation") and the Pollinations key answered 402: the anonymous fallback (`env -u CF_ACCOUNT_ID -u CF_API_TOKEN -u POLLINATIONS_KEY`) took ~75 min for 97 images with many 402/503 retries. Wrap `make.py … images` in a retry loop (it exits after 6 failed tries on one image). Don't `pkill -f "make.py … images"` while a watcher loop's own command line contains that text (it kills the loop too).
- "Ainda estamos verificando seu conteúdo": simplest fix is to click **Ok** in that warning, keep the upload dialog open, wait until the footer says "Verificações concluídas" (~4 min long, ~2 min Short), then click Publicar. No draft step needed.
- Shorts after the first: real clicks on Criar (top right) then Enviar vídeos keep `ytUpload` defined; check `ytcp-uploads-file-picker input[type=file]` exists before starting (the first menu click sometimes only opens the menu).
- After uploading the SRT, Editar legendas > Publicar must show the toast "Legendas em Inglês publicadas"; check it.

**Notes from 2026-11-28:**
- Scheduling: `agent/upload.js` now has `publish_at: 'YYYY-MM-DD HH:MM'` (Brasília) on a job, using the same `gcSchedule` the Getaway agent got working.
  When `window.__state` is `need-screenshot`, take a `Claude_Browser__computer` screenshot (the calendar renders only after one), then run
  `window.__shot = true`. Never press Escape with the calendar closed (closes the dialog, video becomes a draft).
- The Edge voice service dropped ~75% of requests: `voice.py` now retries 40 times and caches every block in `<ep>/voice_cache`, so a failed
  run only redoes missing blocks (just rerun the step). Voice for 95 scenes took ~20 min; start it early, in the background.
- New cartoon pieces for the 1940s (engine.js): roles you42, sailor42, soldier42, date, woman42, waitress, busboy, waiter, bartender, gent, gent2,
  owner, cowboy, fireman, doctor, nurse, doughboy, major, polar, scientist; backgrounds club, lounge, foyer, street, stadium, kitchen, hospital,
  office, forest (WW1), ice (Antarctic); items palm (fireAt), flames (ceiling fire), revdoor (spin, jamAt), door (locked, brick, open, label),
  bulb, match, pigeon, car (truck), piano, wreck (name); scene fields `smoke` (0-1, smokeAt/smokeDur) and fx `dark`, `glow`, `embers`.
  Short blocks accept `offset` (seconds into the picture) so a loop's first second can start mid-action.
- 2026-11-28 publish flow that worked end to end (long + subtitles + 6 scheduled Shorts in ~20 min): paste upload.js once, then for every
  Short close the share dialog (`ytcp-video-share-dialog #close-button`), real-click **Criar** then **Enviar vídeos** (find refs), start `ytUpload`
  with `publish_at`, screenshot at `need-screenshot`, set `window.__shot = true`. If "Ainda estamos verificando" appears, click its **Ok**
  (JS click works), wait for "Verificações concluídas", then click `#done-button` (Programar/Publicar) until the "Vídeo programado" dialog shows.
- Related video on Shorts works: Short's `/edit` page → scroll to "Vídeo relacionado" → pencil (≈ x 755, y 330 in an 800x600 frame) →
  "Escolha um vídeo específico" lists the newest long first → click it → check the field shows the long's title → **Salvar** ("Alterações salvas").
- Custom thumbnails now upload (the long's own thumb appeared in Studio).
- Never queue a step with `while pgrep -f "<cmd>"` inside `bash -c`: the loop's own command line matches and it waits forever.
- Pinned comment on the long video: on the watch page (youtube.com/watch?v=ID) type in "Adicione um comentário" and click **Comentar**,
  then the comment's ⋮ menu > **Fixar no topo** > confirm **Fixar no topo** with REAL clicks (a JS click on the confirm button doesn't stick).
  Check the comment shows "Fixado por @youwereintime". Pause the video first.
- Cut Shorts: set `"footer"` short (e.g. "Full story: Cocoanut Grove, 1942"); the default "Full story: <title>" is cut off at 1080 px.

**Notes from 2026-11-29 (Vasa, everything worked end to end in ~4.5 h):**
- AI-style standalone Short (style test): `/home/claude/ep_x/episode.json` with `chapters: []` and one Short (blocks with 9:16 `prompt`,
  last `null`), then only `python3 make.py <dir> shorts` (it does voice, images, music and render itself, ~3 min, 6 Cloudflare images).
  Example: `episodes/2026-11-29-wojtek-ai-short.json`. To publish it with the cartoon Shorts, build a publish dir (symlinks to long.mp4,
  subs.srt, thumb.jpg, voice.json and `shorts/K/short.mp4` in the posting order, plus an episode.json whose `shorts` list matches) and run publish.py on it.
- You can publish the long first (publish dir with `shorts: []`) while the Shorts still render, then run publish.py again with all Shorts.
- Captions: after setting `#captions-file-loader`, open Editar legendas and click Publicar; the first click may only close the editor:
  reopen it, click Publicar again and wait for the toast "Legendas em Inglês publicadas".
- Scheduled Shorts: "Ainda estamos verificando" appears every time; click its Ok, wait ~2 min for "Verificações concluídas", click `#done-button`.
  One Short's final dialog said "Vídeo publicado" but the Shorts list showed it "Programado" correctly: always check the list.
- Related video for all 6 Shorts with one browser_batch each: edit page → scroll "Vídeo relacionado" into view (JS) → click (680, 330) →
  first tile (115, 175) is the newest long → click `ytcp-button#save` ("Alterações salvas").
- New 1628 cartoon pieces (engine.js): roles wife28, captain28, king28, noble28, wright28, admiral28, child28, priest28, engineer56, tv61;
  hat `brim` (+`feather`), `ruff`, `collar`; backgrounds `harbor` (Stockholm skyline, `quay`, `yard`, `castle:false`), `museum`;
  ship `vasa:true` (two gun decks with red lids, `ports:false`, `flood`/`floodAt`, `flags:false`, `nsails`), any ship: `heel`/`heelAt`/`heelDur`
  (lean and come back), `tiltAt`, `waterY` (clips the hull at the waterline); items `bell` (diving bell, y0→y), `gears`, `pontoon` (name).
  People in the water: put them at y≈770 and add a `raw` sea band `<rect y="615" height="110">` in front.

**Notes from 2026-11-30 (SS Central America 1857, everything worked end to end in ~3 h):**
- New 1857 cartoon pieces (engine.js): roles you57, herndon, easton (top hat), addie, woman57, miner, stoker, johnsen, child57, thompson;
  Richard III roles richard, langley, digger, prof; hats `top`, `peak` (naval cap), `hard`; pose `bucket` (bailing line);
  ship `steamer:true` (side-wheeler: black hull, deckhouse, turning paddle box, funnel smoke; `stopped`, `smoke:false`, `flagDown` = US flag
  upside down) and `masts:2` (brig); items `gold` (bars + coins, `n`), `rov` (deep-sea robot with light beam), `plank` (floating wreckage);
  pigeon colours `c`/`hc`/`wc` (white seabird); backgrounds `engine` (boiler room: `fires:false`, `flood`/`flood0`/`floodDur` rising water),
  `saloon` (ship dining saloon, `sway`), `tropic` (Panama coast), `carpark` (`R:false`, `dig:true`), `bank` (1857 stone bank).
- Big `text` items (fs ≥ 56, long words) get cut in the 9:16 crop: don't use such a scene as a Short's first block (the loop shows it again).
- Long render took ~50 min with WORKERS=2. The long published first (publish dir with `shorts: []`) while Shorts rendered; then a second
  publish dir with all 6 Shorts in posting order. Every scheduled Short showed "Ainda estamos verificando": click its Ok (JS), wait ~90 s,
  then click `#done-button` once "Verificações concluídas" shows ("Vídeo programado").
- Related video: one browser_batch per Short (edit page → JS scrollIntoView "Vídeo relacionado" → screenshot → click (680,330) → wait 3 →
  click (115,200) → JS click `ytcp-button#save`) worked for all 6.

**Notes from 2026-12-01 (HMS Wager 1741, everything worked end to end in ~3 h):**
- New 1741 cartoon pieces (engine.js): roles cheap (tricorn + wig + arm `sling`), byron, bulkeley, cummins, king41 (red coat + `lace`), baynes,
  kaw / kawwoman (`fur` cape), spanish, marine41, tar41, pigman, franklin, inuk; backgrounds `island` (Patagonian island: dark mountains, scrub,
  rocky beach; `wreck`/`wreckX` stranded ship offshore, `hut`/`hutX` sail tent, `mount` big hill; water is only the right half, x>700, y 470-590)
  and `wagersea` (lee shore from the sea); items `rocks` (jagged rocks + foam, `n`), `canoe` (bark canoe with a fire), `campfire`, `celery`,
  `shells`, `dog`, `pig` (`swim`), `longboat` (crew heads, `sail`, `name`), `barrel` (`label`).
- Visual check before the voice is ready: copy episode.json to a scratch dir, write a fake voice.json (0.36 s per word) and cartoon/data.js,
  then `python3 cartoon.py <dir> shots` and `render.cjs <dir> sshots k ...`; caught crop and text problems 30 min earlier.
- In the 9:16 crop, big `paper`/`text` (fs >= 56) and long items get cut: use fs <= 44 for scenes a Short starts on; `wreck` with a name needs s<=.6.
- Upload flow: one paste of upload.js plus a small helper (`runShort(uploadJsonUrl, i, when)` fills {LONG_URL}; `finishShort()` clicks Ok,
  waits for "Verificações concluídas" and clicks Programar in the background, poll `window.__fin`) kept every JS call under the 45 s limit.
  The Criar menu often needs 2-3 real clicks with a screenshot after each before "Enviar vídeos" shows (then click it at about (650, 58)).
- Publishing the Shorts in two batches (publish dirs with slugs `<slug>-a`, `<slug>-b`) let 2 Shorts upload while the rest rendered.
- Related video: if the picker opens empty, reopen it and wait 6 s.

**Notes from 2026-12-02 (Endurance 1915, everything worked end to end in ~3 h):**
- New 1915/1876 cartoon pieces (engine.js): roles you15 (bearded "you"), shack, worsley, wild, hurley, blackb, hussey, mcnish, crean, sorlle;
  plimsoll, owner76, tar76, wife76; any ship: `funnel:true` (Endurance-style funnel) and `name` (text on the hull); items `penguin` (dx),
  `seal`, `tent` (hoop tent, `c`), `ridge` (pressure-ice slabs, `n`, `grow`/`growAt`/`growDur`; keep s <= .8 or they look like boxes),
  `crack` (dark lead opening across the ice, `at`, `w`), `snug` (two upturned boats on a stone wall, `smoke`), `banjo` (`r`), `plimsoll`
  (load-line mark), `coins`. Use the `ice` background for Antarctic floe camps and `island` (+ fx snow) for Elephant Island / South Georgia.
- Running the Shorts render at the same time as the long (2 CPUs) made the long take ~75 min; total time is the same either way.
- A Short whose loop picture is a scene with a big `text` item shows the text cut off for the last ~5 s: give the Short's first block
  its own `"v"` (same scene without the text) instead of `"src"`.
- `preview_start` opened the URL in the same tab (tabId seed), not a new one, so `ytUpload` was lost after the subtitles step; just
  re-paste upload.js (with the `runJob`/`finishShort` helpers) on the upload page. Publishing the long, then all 6 Shorts with
  `runJob(i, 'YYYY-MM-DD HH:MM')` → screenshot at `need-screenshot` → `__shot=true` → `finishShort()` took ~2 min per Short.
- AI-style Short: the first voice came out at 42 s; trimmed to 73 words with rate +10% → 29.5 s. Keep AI Shorts under ~75 words.

**Notes from 2026-12-03 (Mary Celeste 1872, everything worked end to end in ~1.5 h):**
- `agent/upload_helpers.js` now holds `loadUp(url)`, `runJob('long'|i, 'YYYY-MM-DD HH:MM')` and `finishShort()`: paste upload.js, then the
  helpers, then `await loadUp('<raw upload.json>')`. Each Short: real-click Criar (703,23) → Enviar vídeos (650,58) → `runJob(i, when)` →
  screenshot at `need-screenshot` → `__shot = true` → wait for `__res` → `finishShort()` (≈1 min per Short; the long also used finishShort for "Ainda estamos verificando").
- Voice for 90 scenes took ~12 min; meanwhile a fake voice.json (0.36 s/word) + data.js in a scratch dir gave all contact sheets and Short
  frames before the real voice was done. Long + Shorts rendering together (2 CPUs) ≈ 50 min.
- New pieces were not needed: 1872 brigantine = ship `masts: 2`; Flannan lighthouse = `lighthouse` item on a raw rock island; Briggs = role `johnsen`
  with `look` hair/coat; the "you" for 1870s = `tar76`. In a scene with `fx: ["dark"]` big text and barrels are hard to see: don't use dark with text.
- Ship `name` text sits where the caption is in the 9:16 crop: don't start a Short block on a zoomed ship with a name.

**Notes from 2026-12-04 (Bounty 1789, everything worked end to end in ~2.5 h):**
- No new engine pieces: Bligh/Christian = role `byron` with `look` (Christian `hat: None`; Bligh in nightshirt `coat: "#f3efe6"`); Tahitians =
  `kaw`/`kawwoman` with `look: {"fur": 0, ...}`; "you" standing in an open boat = people first, then `longboat` with `n: 0, sail: false,
  s: 2.4, y: 580` (the hull hides their legs). Breadfruit pots, coconut-shell scales, bullet, chronometer, Pitcairn, Pandora's Box, map:
  raw SVG helpers in `episodes/2026-12-04-bounty-1789.build.py` (reuse them). Burning ship = `ship` + 3 `campfire` items (s 1.2-1.6) on its deck + fx embers/glow.
- Fake-voice preview (`/tmp/claude-0/fake.py` idea: 0.36 s/word, writes voice.json + cartoon/data.js with SHORTV) caught all crop problems
  while the real voice ran. In 9:16, `count` with `post` text (e.g. "19 MEN" at fs 86+) and wide items (scales, maps) get cut: give such
  Short blocks their own `"v"`.
- Shorts 4-6 ended as **Rascunho** although `ytUpload` returned a link (`finishShort` said "no dialog"): always check the Shorts list.
  Fix: Editar rascunho → next ×3 → `gcSchedule(d, when)`; on the first one the time didn't stick (model showed 00:00): real triple-click on
  the time field (≈266,389), type, Enter, click outside, check the `ytcp-visibility-scheduler` model, then `finishShort()` ("Vídeo programado").
- After a navigation (subtitles, comment) re-paste upload.js + helpers; the related-video batch (edit → scrollIntoView → (680,330) → (115,200) → save) worked for all 6.

**Notes from 2026-12-05 (Flight 19 1945, first aviation episode, everything worked end to end in ~3.5 h):**
- New 1945 aviation pieces (engine.js): item `plane` (TBM Avenger side view, nose right: `num`, `c`, `flip`, `dx`/`dy`/`dxDur`, `bank`,
  `gear` (on the ground), `lights`, `sink`/`sinkAt`/`sinkDur` = ditching with splash; `mariner: true` = PBM flying boat; `liner: true` =
  4-engine airliner with `name`), `compass` (`dead: true` spins, `a` = angle), `fuel` gauge (`from`/`to` 0-1, `at`, `dur`, red blink < .2),
  `radioset`; backgrounds `cockpit` (view through the canopy + instrument panel, `isles: [[x, w], ...]`, `tilt`), `airfield` (hangar `label`,
  tower, palms, runway), `radio` (ops room with radio racks and a Florida chart), `andes` (snowy peaks + glacier); hat `flight` (leather
  helmet + goggles), `phones` (headset), `zip` (flight suit); roles you45, flyer45, taylor, marine45, khaki45, radio45, radio45b, mom45,
  airman47, climber. A "you" in the cockpit facing camera: `P(role, 640, 720, 1.7)` on bg `cockpit`. Formation helper `FORM()` and the
  Florida/Bahamas `MAP()` are in `episodes/2026-12-05-flight-19-1945.build.py`.
- At dusk, `skyBg` already draws a sun at about (1000, horizon-40): never add a second raw sun; planes flying "west toward the sun" face right.
- The bridge to the owner's computer dropped once in the middle of the long upload: the browser pane closed and the upload was lost (no draft).
  Just navigate again, re-paste upload.js + helpers and start the job again.
- `finishShort()` waited forever when YouTube showed the "Processando vídeo ... ficará público em <date>" dialog instead of "Vídeo programado":
  that dialog means the schedule worked. upload_helpers.js now handles it. A leftover "Vídeo programado" share dialog blocks the Criar menu:
  close it before the next Short. The last Short again ended as Rascunho although ytUpload returned a link: Editar rascunho (find) → next ×3 →
  screenshot → `gcSchedule(d, when)` → click `#done-button` until "Vídeo programado"; always check the Shorts list.
- Subtitles: the Idiomas page has one `#captions-file-loader` per language row. Override `HTMLInputElement.prototype.click` to save the input
  it is called on (`window.__pickedEl = this`), then real-click Enviar manualmente → Continuar (≈ 493, 355) and set the file on `__pickedEl`
  ("Legendas em Inglês enviadas"). Setting the first loader in the DOM did nothing. Then Editar legendas → Publicar twice → toast "Legendas em Inglês publicadas".
- Last day of the style test (11-29 to 12-05). Shorts render alongside the long (2 CPUs) took ~55 min total.

**Notes from 2026-12-06 (Halifax Explosion 1917, everything worked end to end in ~4 h):**
- New 1917 cartoon pieces (engine.js): any ship `cargo: true` (WWI tramp steamer: dark hull, white bridge, one funnel, two pole masts with
  derricks; `hullc`, `funnelc`, `band`, `barrels` (drums on deck), `fire` 0-1 + `fireAt` = flames, sparks and a tall black smoke column
  on the fore deck); flipped ships now keep their `name` readable; items `blast` (`at`: white flash, fireball, rising mushroom cloud),
  `train` (steam locomotive + `n` cars, `dx`/`dxDur`, `lights`), `key` (telegraph key tapping from `at` until `stop`), `window` (sash window
  from inside, `view` SVG, `sky`; at `at` the glass blows inward and leaves jagged edges); backgrounds `halifax` (harbour Narrows with
  far hills, piers, a row of wooden houses; `ruin`, `snow`, `fire`, `houses:false`, `piers:false`) and `depot` (railway office with a
  harbour window, `smoke` column). Harbour map helper `MAP()` and anchor/flag/tree SVGs are in `episodes/2026-12-06-halifax-explosion-1917.build.py`.
- Fake-voice preview: `voice.py` with VOICE_FAKE needs kokoro (not installed); a 25-line script that writes voice.json (0.36 s/word)
  + Short voice.json + cartoon/data.js did the job (see the builder idea in the 12-04 notes).
- The real voice (100 scenes) took ~55 min this time; the long render with the 5 Shorts in parallel took ~95 min (2 CPUs). Start the
  voice as soon as episode.json exists and do the visual checks with the fake voice meanwhile.
- 4 of 6 scheduled Shorts ended as **Rascunho** although ytUpload returned a link, and one kept the file name as title
  ("halifax explosion 1917 short4"). Fix that worked every time: Editar rascunho (find) → set title/description again if wrong →
  next ×3 → screenshot → `gcSchedule(d, when)` → click `#done-button` → `finishShort()` ("done"). Then reload the Shorts list and check
  all 6 show "Programado".

**Notes from 2026-12-07 (Pearl Harbor 1941, owner-queued topic):**
- New 1941 cartoon pieces (engine.js): item `bship` (1941 battleship side view, nose right: grey hull, 4 turrets, 2 tripod masts, funnel,
  US flag; `name`, `fire`/`fireAt`/`fireX`, `smoke`, `tilt`/`tiltAt`/`tiltDur`, `sink`/`sinkAt`/`sinkDur`, `waterY`, `dx`/`dxDur`, `lights`),
  `bbfront` (battleship bow-on that rolls over: `roll` degrees, `rollAt`, `rollDur`, `waterY`, `hits: [times]` torpedo splashes, `men`),
  `hull` (capsized hull bottom with propellers; `holes: [x]`, `tap` = time the yellow TAP marks start), `wake` (torpedo wake x0,y0 → x1,y1,
  `at`, `dur`, `hit`), `scope` (SCR-270 radar A-scope, spike grows at `at`, `px`), `msub` (midget submarine: `peri` periscope only, `hole`,
  `rust`, `dx`), `oilfire` (burning oil on water: x, y, w, `at`); plane `jp: true` (grey-green, red disc) + `torp: true` (`dropAt`);
  background `pearl` (green Ko'olau ridges + harbour: `ford` (Ford Island strip with hangars/palms, `fordY`, `fordX0/1`), `shore`/`shoreY`,
  `smoke: [x...]` black smoke columns, `glow`). Raw helpers (Hotel Street, bunks, hatch, carrier, radar truck, KGMB mic, wrench, Arizona
  memorial, oil sheen, DNA, Navy Cross, exit doors, Riace bronzes) are in `episodes/2026-12-07-pearl-harbor-1941.build.py`.
- Shorts views (Studio, 12-07): AI-image standalones keep flopping (Christmas trees 0, black box 29, Old Tom 3, Mayday 3, Plimsoll 2) while
  cartoon ones get 40-450: today both standalones were made in cartoon style. Winners copied: revolving door (1,044) → push bar; Vasa tube (722) → Riace bronzes.
- Fake-voice preview is now a script: `python3 agent/cartoon/fake_voice.py <scratch dir with episode.json>` then `cartoon.py <dir> shots`
  (and `render.cjs <dir> sshots k ...`); it caught every crop problem while the real voice ran (voice 93 scenes ≈ 20 min, long + 6 Shorts in parallel ≈ 55 min).
- The bridge dropped right after the first Short's Programar click: that Short became Rascunho. After reconnecting, re-paste upload.js + helpers,
  Editar rascunho → next ×3 → `gcSchedule` in the background (`.then(()=>__g='ok')`) + screenshots while it waits for the calendar → `#done-button` → finishShort.
  For every Short, taking 2 screenshots right after `__shot = true` let gcSchedule find the calendar on the first try.
- Related-video picker sometimes opens empty: wait 7 s and screenshot before clicking the first tile; reload the edit page to confirm it saved.

**Notes from 2026-12-08 (Krakatoa 1883, first volcano cartoon episode, everything worked end to end in ~3 h):**
- New 1883 cartoon pieces (engine.js): background `strait` (Sunda Strait: sea + far hills; `coast`/`coastY` sandy shore in front, `palms: [x...]`,
  `huts: [[x, y, s]...]` stilt houses, `ashsky` 0-1 darkens the sky); items `volcano` (3-peak island; `plume` 0-3 ash column + umbrella,
  `at` burst, `bolts` lightning in the plume, `half: true` = Rakata's broken cliff after the collapse, `rock: true` = black new island),
  `swell` (tsunami wall rising from the horizon: `at`, `dur`, `y`, `h`, `down`), `surge` (pyroclastic cloud rolling over the sea: `at`, `dur`,
  `y`, `x0`/`x1`). Town/map/globe/pumice/jungle/Munch-frame raw helpers are in `episodes/2026-12-08-krakatoa-1883.build.py`; standalone
  Shorts live in a separate `*-standalones.py` the builder execs (inserted at positions 1 and 3).
- Don't use the `blast` item for a volcano: its white mushroom reads as a nuclear bomb. A 0.25 s white flash raw rect + `shake` works.
- Choice bubbles side by side (x 380 / 900) get cut in the 9:16 crop: stack them (x 540, y 150 and x 750, y 300). In coast scenes put
  ships first, then the town raw at y offset +120 so houses sit on the beach, not on the water.
- Shorts list (12-08): winners 3-10 days old with 500+: only "The Sherlock Holmes Writer..." (861); copied as "The Frankenstein Writer Who
  Was Trapped Indoors by a Volcano". The Shorts list's "next page" button did nothing (same 30 rows).
- Publish flow exactly as 12-03/12-07 (upload.js + helpers pasted once, long, then 6 Shorts with runJob/finishShort, then subtitles via
  `__pickedEl`, pinned comment, related video): no drafts, no retries. Long render 2 workers + Shorts in parallel took ~65 min.

**Notes from 2026-12-09 (SS Cornwallis + U-1230 spies in Maine 1944, owner-queued topic):**
- New 1944 pieces (engine.js): item `uboat` (Type IX U-boat side view, nose right: `men` heads on the tower, `peri` (default on), `dive`/`diveAt`/
  `diveDur`, `waterY` clip, `dx`/`dxDur`, `flip`, `c`), item `raft` (rubber dinghy, or `carley: true` = orange Carley life raft; `n` people,
  `hats: false`, `row: true` oars, `dx`/`dxDur`); background `maine` (winter Maine coast: far island hills, bay, snowy rocky shore with pines;
  `road: true` = snowy road through pines (no bay), `shoreY`, `house: x` lit farmhouse, `prints: [x0,y0,x1,y1]` footprint trail + `printsAt`).
  Raw helpers (Gulf of Maine `MAP(dots)`, periscope view `PERI()`, side-scan `SONAR`, `BLUEPRINT`, suitcase, cash, `GEMS`, sugar sacks, Times
  Square + newsstand, courtroom, life jacket, crew bunks) are in `episodes/2026-12-09-cornwallis-u1230-1944.build.py`.
- `count` items must not use `from`: the engine reads `from` as the item's appear time. Use a `text` item for a fixed number.
- Pose `hold` draws a lantern; don't use it for people carrying suitcases (use `idle` + a raw suitcase).
- The thumbnail can be re-made in a scratch copy (episode.json with a bigger subject + voice.json, `cartoon.py <dir> data`, then `thumb`)
  while the long render runs, so the render doesn't need to restart.
- Style test result (first run after 12-08): cartoon standalones keep winning (avg ~90 views vs ~30 for AI-image standalones, 3+ days old;
  AI ones: Christmas trees 0, black box 31, Old Tom 3). **Standalones stay cartoon; the AI-image Short is retired.**

**Notes from 2026-12-10 (first Shorts day: 5 new Cornwallis cuts + Titanic standalone, everything worked in ~1.5 h):**
- Builder pattern for a Shorts day: `episodes/2026-12-10-cornwallis-shorts-day.py` loads the last long's builder with `runpy.run_path(..., run_name="lib")`
  (scenes, helpers, `B(text, key)` finds the src scene by text) and only replaces `EP["shorts"]`. The long's real voice.json isn't kept anywhere:
  a fake long voice.json (0.36 s/word, from `fake_voice.py`) in the ep dir is enough for `cartoon.py <ep> data` / `shorts` (Short voices are real).
- The last block of a Short always shows block 0's picture (the loop): a `"v"` given to the last block is ignored. Put the payoff visual in the block before.
- publish.py needs long.mp4/subs.srt/thumb.jpg: a publish dir with tiny dummy files + symlinks `shorts/K/short.mp4` works; only `upload.shorts` is used.
- Rendering Shorts 5 and 4 in a second process (render.cjs + ffmpeg, as cartoon.py does) while cartoon.py rendered 0-3 took ~14 min for all 6.
- Shorts 4-6 again ended as **Rascunho** (finishShort said "no dialog"); the 12-06 fix worked for all three (Editar rascunho → next ×3, check the
  dialog is on Visibilidade → screenshot → `gcSchedule` in the background + 2 screenshots → `#done-button` → finishShort).
- Related video: the picker is no longer "newest long first" (it lists Shorts too); use `find "24 Hours With..."` and click that ref, then save.
  If the edit page wasn't loaded yet, the (683,325) click hits the preview player: scroll "Vídeo relacionado" into view first and screenshot.

**Notes from 2026-12-11 (Franklin Expedition 1845-48, from the 12-10 research notes):**
- No new engine pieces. Raw helpers in `episodes/2026-12-11-franklin-1845.build.py`: Arctic `MAP(route, march, dots)` (labels with a dark
  `paint-order="stroke"` outline so white text stays readable on white land), `CAIRN`, `NOTE2` (cairn note with margin lines), `GRAVES`
  (3 headboards), `TIN`/`TINS`, `MONKEY`, `IGLOO`, `SLEDGE` (boat on runners), `FORKS`, `BELL` (1845), `HELI`, `PINTLE`, `CAMERA`, `MASTICE`
  (mast in the ice), `WINDOWS` (wreck interior), `WRECK` (upright hull on the seabed). Erebus/Terror = `ship` with `funnel: True` + `name`.
  Roles: "you" = `tar76` (beard 0, later `YOUB` beard 1), Franklin = `franklin`, Crozier = `herndon` (beard 0), Fitzjames/Gore/Hobson =
  `worsley` looks, Lady Jane = `addie`, Rae = `polar`, Dickens = `plimsoll`, Inuit = `inuk` looks.
- Pose `hold` (lantern) slipped into 6 scenes again: use `idle`. `count` items show mid-count values in sheets (normal).
- First draft was 2,190 words / 114 scenes (≈14.5 min): cut to 1,895 words / 101 scenes before the real voice (749 s). Count words first.
- Standalone Shorts list check (12-11): only winner 3-10 days old with 500+ = "The Sherlock Holmes Writer..." (862) → standalone
  "Mark Twain Got His First Big Scoop From 15 Starving Sailors" + the Dickens cut. Shorts at 87-89 words needed rate +8-12% to stay ≤ 35 s.
- Long render with 6 Shorts in parallel on 2 CPUs took ~55 min (render started 09:28, long.mp4 at 10:22).
- Publish (long + 6 scheduled Shorts + subtitles + pinned comment + related video on all 6) took ~1 h. Shorts 5-6 again ended as Rascunho
  (finishShort 'no dialog'); fixed with Editar rascunho → next ×3 → re-paste gcSchedule/finishShort → gcSchedule in the background +
  screenshots → `#done-button` → finishShort. Related video: JS scrollIntoView of the 'Vídeo relacionado' box, pencil at (754, 334),
  wait 6 s, `find "Trapped With..."` → click the option → `ytcp-button#save` worked for all 6.

**Notes from 2026-12-12 (second Shorts day: 5 new Franklin cuts + JFK coconut standalone, everything worked in ~1 h):**
- Builder: `episodes/2026-12-12-franklin-shorts-day.py` (same runpy pattern as 12-10). Raw helpers for the standalone: `PT` (PT boat with
  "109"), `DESTROYER` (dark 1940s destroyer), `ISLET` (small sand/green island), `COCONUT` (carved message); JFK = role `khaki45`,
  Solomon Islands scouts = `kaw` with `look: {"fur": 0}`. Next long topic researched in `agent/research/atocha-1622.md`.
- The `add_repo` tool wasn't available, but the plain clone could push (publish.py printed "push negotiation failed; proceeding anyway" and still worked).
- Workflow that saved time: run `cartoon.py <ep> data` (real Short voices) in the background while a scratch copy with `fake_voice.py` +
  `render.cjs <dir> sshots k <times>` shows every block's 9:16 frame; then render the 6 Shorts in 2 parallel shell loops (render.cjs + ffmpeg,
  3 each): ~13 min total. Changing only visuals in episode.json after the voices exist: re-run `cartoon.py <ep> data` (voices are kept).
- All 6 scheduled Shorts showed "Programado" on the first try (screenshot at need-screenshot → `__shot = true` → 2 more screenshots →
  wait for `__res` → `finishShort()`); the Criar menu needed a 1 s wait before the click twice. No drafts this time.
- Related video: the `find "Trapped With"` option ref stayed `ref_400` on every edit page, so one batch per Short (navigate → wait 3 →
  JS scrollIntoView → screenshot → click (690,330) → wait 6 → find) + one batch (click ref → wait → JS click `ytcp-button#save`) worked for all 6.
- Shorts list check (12-12): only winner 3-10 days old with 500+ was still the Sherlock Holmes writer (861). The 4 "famous writer" copies
  since then got 4-31 views, so today's standalone copied the mechanism with a much bigger name + an object (JFK + coconut) instead.

**Notes from 2026-12-13 (Atocha 1622, from the 12-12 research notes, everything worked end to end in ~1.5 h):**
- No new engine pieces. Spanish galleon = ship `vasa: true, flags: false, ports: false` (+ `sails: "set", nsails: 3`). Raw helpers in
  `episodes/2026-12-13-atocha-1622.build.py`: `MAST` (broken mast stump) + `MASTMEN()` (5 people clinging, mast at y 520 and a sea band at
  y 565 so heads stay above the caption area), `BARS(n)`/`BIGPILE` (silver ingots), `CHEST`, `EMER` (emeralds), `CANNONS`, `MAPFL()`
  (Florida Strait map, drawn 130 px higher so Cuba/Havana labels clear the captions), `DAUNTLESS` (1980s salvage boat), `SILVERREEF`, `COURT`.
  Standalone (Ben Franklin + Gulf Stream) in `*-atocha-standalone.py`; Ben Franklin = role `townsman` with `hat: None, wig, glasses`.
- The `diver` role is a modern scuba diver: don't use it before the 20th century (17th-century divers = a person with pose `armsup`).
- Things in the bottom ~70 px of a 1280x720 frame sit under the captions: keep piles, coins and people's heads above y ~600.
- Voice 93 scenes ≈ 12 min; long render (2 workers) + 6 Shorts in parallel ≈ 45 min. Long + subtitles + 6 scheduled Shorts + pinned
  comment + related video on all 6 ≈ 25 min. Shorts 5-6 again ended as Rascunho; the 12-06 fix (Editar rascunho → next ×3 → re-paste
  gcSchedule/finishShort → gcSchedule → `#done-button` → finishShort) worked for both. Related-video option ref stayed `ref_382` on all 6.
- Shorts list check (12-13): only winner 3-10 days old with 500+ was still the Sherlock Holmes writer (861) → standalone copied the
  mechanism with Ben Franklin (famous person + an exact number).

**Notes from 2026-12-14 (Race to the South Pole 1911, from the analyst's 12-13 queue, everything worked end to end in ~2 h):**
- The analyst's 12-13 push was refused, so its rules never reached the repo: this run applied the YWTP part (insights.md, topic_queue.json,
  analytics_log.json) from the Claude project doc `claude/analista/2026-12-13-commit.patch.txt`. If insights.md looks older than the last
  Sunday, check the project's `claude/analista/` docs for an undelivered patch.
- No new engine pieces. Raw helpers in `episodes/2026-12-14-south-pole-1911.build.py`: `PONY`, `MOTOR` (motor sledge) + `SMOKE`, `NORFLAG()`,
  `UKFLAG`, `BLACKFLAG` (black flag on a sledge runner), `POLHEIM` (Amundsen's conical tent with flag), `HUT` (snowy wooden hut), `SLEDGE`,
  `HAUL(x, y, s, [roles])` (men in harness pulling a sledge), `BISC` (biscuits + chocolate), `SNOWCAIRN` (cairn with ski cross), `DEPOT`,
  `FLAGLINE()`, `TINC` (paraffin can) + `DRIP`, `ROCKS`, Antarctica `MAP(scott, amund, depot)` (drawn at scale .85 so labels clear the captions).
  Roles: Scott = `worsley` (beard 0), Crean = `crean`, Amundsen/Norwegians/Gran/Wright = `polar` looks, Oates = `wild`, Wilson = `scientist`.
  Background `ice` works for the Barrier and the plateau (time day/grey/dusk/night). Standalone (Scott's fruitcake) in `*-south-pole-standalone.py`.
- `thumb_dx` shifts only normal items, not `raw` SVG: for a raw object in the thumbnail, place it at x ≈ 930 in that scene (and give the
  Short that starts on it its own `"v"` centred at 640).
- Paper titles (`paper` item) overflow above ~11 characters at fs 40+: use fs 32-38 for longer titles.
- First-second rule (insights 12-13): every Short's block 0 got its own `"v"` with the title's object + a ≤ 3-word overlay at fs 40-54
  (fs ≥ 60 gets cut in the 9:16 crop).
- Long render (WORKERS=2) + 6 Shorts in parallel ≈ 55 min. Publish (long + 6 scheduled + subtitles via `__pickedEl` + pinned comment + related
  video on all 6) ≈ 25 min: all 6 Shorts showed "Programado" on the first try (screenshot → `__shot=true` → 3 screenshots → `finishShort()`),
  no drafts. Related-video option ref stayed `ref_382` on all 6.

**Notes from 2026-12-15 (third Shorts day: 5 new South Pole cuts + Terracotta Army standalone, everything worked in ~1.5 h):**
- Builder: `episodes/2026-12-15-south-pole-shorts-day.py` (runpy pattern). New raw helpers: `EGG` (3 penguin eggs), `SKIS` (pair of skis in snow),
  `BIGROCKS` (fossil rocks + ferns), `CLAY()` (terracotta soldier, front view) + `ARMY(rows, n, s, y0, dy)`, `HEAD` (clay head), `WELL`;
  1970s Chinese farmers = role `modern` with `look`. Next long topic researched in `agent/research/donner-party-1846.md` (Forlorn Hope, 16 Dec).
- Shorts list check (12-15): no Short 3-10 days old with 500+ (best: 2 Broken Compasses 465, Glacier plane 448) → analyst rule 3 discovery formula.
- Shorts 3-4 again ended as **Rascunho** (ytUpload's own `done.click()` while checks were running; finishShort then saw no dialog). Fixed with
  the 12-06 recipe, and **upload.js now has `leave_open`** (set automatically by `runJob(i, when)`): ytUpload returns without clicking
  Programar and `finishShort()` clicks it once "Verificações concluídas" shows. Shorts 5-6 used it: both "Programado" on the first try.
- A leftover "Vídeo programado" / "Processando vídeo" dialog makes the Criar menu click land on nothing ("NO PICKER"): close it
  (JS `#close-button` or real click on Fechar) and click Criar again.
- Related video picker sometimes opens empty: wait 5 s more and `find` again (option ref was ref_400/ref_401).

**Notes from 2026-12-16 (Donner Party 1846, from the 12-15 research notes, everything worked end to end in ~2.5 h):**
- No new engine pieces. 1840s pioneers: "you" = `you57` (`beard` 0, then 1 in winter), Reed = `easton`, George Donner = `plimsoll`, Tamsen =
  `addie`, Stanton/Eddy/Stark = `miner` looks, Breen = `johnsen` with `hat: "brim"`, Luis/Salvador = `kaw` with `fur: 0`, kids = `child57` at s .6-.8.
  Raw helpers in `episodes/2026-12-16-donner-party-1846.build.py`: `WAGON` (covered wagon, `snow`), `OX`, `TEAM()` (wagon + oxen), `CABIN(drift)`
  (log cabin buried in a snow drift 0-1), `SNOWSHOE`, `DOLL`, `PLATE` (Christmas dinner), `POT` (boiled hides), `SIGN` (trail fork), `FORT`
  (stockade), `HILLS` (Wasatch over bg `fields`), `SALT` (salt flat over `fields`), `RANCH`, `MULE`/`MULES`, `MONUMENT`, `HEARTH`, US-West `MAP(stage)`.
  Sierra scenes: bg `maine` with `road: True` (snowy pines) or without (Donner Lake = the bay) and `andes` for the pass. Lascaux cave raw art in `*-donner-standalone.py`.
- Badges: the sub-line overflows when it is longer than the date line ("AUGUST 1846 / WASATCH MOUNTAINS"): keep sub-lines short or lengthen the top line.
- Upload: `ytUpload` threw "title did not stick" on the first Shorts until **2-3 screenshots were taken during the 'details' step** (≈4, 7, 10 s after
  `runJob`); with those, every Short set its title on the first try. A `resumeJob` (set title/description in the open dialog, next ×3, schedule,
  wait bytes) rescued the two that failed. `finishShort()` only sees "Vídeo programado" after a screenshot: wait with `computer wait` + screenshot.
  gcSchedule failed once ("month not found ... []"): re-run it in the background on the open dialog with screenshots at 0/1/3 s.
- Related video: after picking the first tile, check `ytcp-button#save` has `aria-disabled="true"` (= saved); reading the field right after
  navigation can say "Nenhum" before it renders, so take a screenshot first. Two of six needed a second try.

**Notes from 2026-12-17 (fourth Shorts day: 5 new Donner cuts + Hoxne Hoard standalone, everything worked in ~1.5 h):**
- Builder: `episodes/2026-12-17-donner-shorts-day.py` (runpy pattern). New raw helpers: `PIT` (snow pit for Starved Camp), `HAMMER`, `DETECTOR`
  (metal detector), `SPOONS`, `CHAIN`; 1990s English farmers = role `modern` with `look` (+ `glasses`). `count` with `to: 14865` prints "14,865".
  Next long topic researched in `agent/research/uss-cyclops-1918.md` (first undated queue item for Fri 12-18).
- Shorts list (12-17): no Short 3-10 days old with 500+; recent Shorts (12-15/16) sit at 0-70 views, much lower than late November.
- All 6 Shorts "Programado" on the first try, no drafts: per Short, real-click Criar (703,23) → `find "Enviar vídeos"` → click ref →
  `runJob(i, when)` → screenshots at 4/7/10 s → screenshot at `need-screenshot` → `__shot = true` → 3 screenshots → `finishShort()` + screenshots
  every 10 s (checks took 1-3 min). Related video: pencil at (772, 320) after JS scrollIntoView; option ref stayed `ref_400` (once `ref_401`
  when the picker loaded slowly: wait 5 s and `find` again).

**Notes from 2026-12-18 (USS Cyclops 1918, from the 12-17 research notes):**
- New 1918 pieces (engine.js): item `collier` (Navy collier side view, nose right: coaling towers, bridge on stilts, two funnels; `name`, `hullc`, `lights`,
  `rock` slow roll, `flex` hull bending, `snap`/`snapAt` breaks amidships, `sink` >= 2.4 goes fully under, `waterY`, `dx`), `xsec` (hull end-on, ore
  slides as she rolls: `roll`, `at`, `dur`, `drop`); backgrounds `cdeck` (steel deck with towers), `cbridge` (ship's bridge with windows, wheel, telegraph);
  roles you18, bluej, worley (hat `derby`), woman18. Raw helpers (`ORE`, `HOLD(fill)`, `CYL`, `LOADL`, `BUOY`, `ENV`, `IBEAM`, `REEL`, `OCT`, Atlantic
  `MAP(stage, tri, q, search)`) in `episodes/2026-12-18-uss-cyclops-1918.build.py`; T. rex `SKULL`/`REX`, `TIRE`, `TRUCK`, `BLUFF` in `*-cyclops-standalone.py`.
- The date badge now widens for long sub-lines. In Shorts, a ship at s >= .95 is cropped: give the block its own `"v"` with s ~.54.
- Thumbnail made in a scratch copy with its own scene (`thumb_text` accepts 3 lines).
- Primary source found late: Nervig's 1969 memoir is free on usni.org (Proceedings). Search usni.org early for any naval topic.
- **Slow-checks day:** YouTube's "Verificação inicial" took 30-60+ min per video (footer "As verificações estão demorando mais que o esperado"). What worked:
  upload all 7 one after another with `leave_open` and no `publish_at`, close each dialog with X (bytes done → saved as Rascunho with title, description,
  AI = Sim, language, category kept), do subtitles meanwhile (they can be published while the video is still a draft), then every ~8 min click the Vídeos tab
  and the Shorts tab (no reload, helpers stay) and read the "Avisos" column: "—" = checks done. Open that draft (Editar rascunho) → next ×3 → `gcSchedule` → `finishShort()`.
  Give the earliest slots to the Shorts whose checks finish first. If `gcSchedule` says the time didn't stick (00:00, happens when the date is today):
  real click on the time field, ctrl+a, type, Return, click outside, check the scheduler `model`, then `finishShort()`.
- Related video: after scrollIntoView, click the "Vídeo relacionado" box at (900, 424) in a 1024x768 frame; the newest long is the first tile (148, 260).
- browser_batch has a 50 s limit: keep the waits in one batch under ~40 s.
- Short narrations can be voiced in parallel with the long voice (same voice_in.json format as cartoon.py's data step): voices done in ~15 min in all.

**Notes from 2026-12-19 (Gallipoli evacuation 1915, owner-queued dated topic, so a Saturday became a long day and Sunday 12-20 becomes a Shorts day):**
- New 1915 trench pieces (engine.js): backgrounds `trench` (sandbag parapet + timbered wall; `snow`, `flood` 0-1, `blankets` carpet on the floor),
  `anzac` (cove looking inland, the Sphinx; `tents:false`, `snow`, `trail` flour line, `crosses`), `anzacsea` (looking out to sea: `ships` n, `pier:false`,
  `blankets`, `wreckpier`); hats `slouch` (Australian) and `kabalak` (Ottoman); item `drip` (self-firing rifle: `dripAt`, `dur`, `fill0`, `at` = fires, `bags:false`).
  Soldiers = role `doughboy` with `look`. Raw helpers in `episodes/2026-12-19-gallipoli-1915.build.py`: `TIN`, `TWOTINS`, `CUP`, `CLOCK(h, m)`, `BOOTS`, `BAT`/`BALL`/`STUMPS`,
  `CROSSES(n)`, `CRATES`, `BARGE(n)`, `SLEEPER`, `NOTE`, `BURST`, `MEDAL`, `DUGBG` (dugout wall), Gallipoli `MAPG(dots, arrow)`. The trench pieces fit the Christmas Truce (12-23).
- Cuts NOT used yet (for the 12-20 Shorts day): flour/sugar trail, ten-minute wait for the last boat, the November storm (16,000 frostbite cases), the beach fire at 1 AM,
  Scurry's lost trigger finger, the three days of silence, Birdwood's "3,000 stranded" storm, men arguing to be last.
- In the 9:16 crop the caption sits at world y ~500: keep a Short's key object above y 470.
- Timing: voice ~15 min, long + 6 Shorts in parallel ~43 min, publish ~1 h (YouTube checks took ~5 min per video; everything worked on the first try, no drafts):
  per Short two `browser_batch` calls (Criar (904,32) -> Enviar videos (846,76) -> guarded `runJob` + screenshots at 5/9/13/22 s; then `__shot = true` + 3 screenshots ->
  `finishShort()`), then ~290 s of `sleep` in Bash, check `__fin` is 'done'. `runJob('long')` with `leave_open` + `finishShort()` also works for the long.
- Related video in a 1024x768 frame: scrollIntoView -> click (900,431) -> wait 7 -> first tile (148,228) -> JS save. If the scroll returns 'none' the page hasn't rendered: wait 4 s more.
- Shorts views (12-19): everything since 12-14 sits at 0-69 views (most under 25), no 3-10-day winner. Reach dropped for the whole channel, not for one format.

**Notes from 2026-12-20 (fifth Shorts day: 5 new Gallipoli cuts + George L. Newman shipwreck standalone, everything worked in ~1 h 15 min):**
- Builder: `episodes/2026-12-20-gallipoli-shorts-day.py` (runpy pattern). New raw helpers: `SACK(label)`, `HAND` (finger pointing at the viewer), `BHAND` (bandaged
  finger), `POSTER(head)`, `SONAR(inner)` with `OCTO`/`HULLS` (fish finder), `MOTORB` (small motorboat), `SMOKE`; role look `SAM` (Uncle Sam style top hat).
- The last block always shows block 0's picture: split the loop sentence so the payoff visual sits in the block before it. 85-92 words at +6-10% = 28-32 s.
- All 6 "Programado" on the first try, no drafts: per Short the two `browser_batch` calls of 12-19, then `sleep 200` (checks ~3-4 min), `__fin` = 'done'.
- Related video: the picker lists every video by date; with 2 rows of newer Shorts the long was the 2nd tile of row 2 (316, 440 in a 1024x768 frame). Screenshot the picker on
  the first Short, then reuse the position; save only if the page shows the long's title.
- Shorts views (12-20): cricket 756 and 2 tins 326 (Gallipoli, 12-19/20) after a week at 0-69: a "They [did something absurd] to hide N men" title works. No 3-10-day winner.
- Cuts NOT used from Gallipoli: 3 days of silence, the November storm, the 1 AM fire, Birdwood's storm, men arguing to be last.
- Next longs: Mon 12-21 Lady Be Good (notes in `agent/research/lady-be-good-1943.md`), Wed 23, Thu 24, Fri 25 (dated queue) = 4, so **Sunday 12-27 becomes a Shorts day**.

**Notes from 2026-12-21 (Kon-Tiki 1947, first item of the analyst's 12-20 queue; the 12-20 analyst patch was undelivered again and applied from the project doc):**
- The analyst's 12-20 queue order (Kon-Tiki, Glacier Girl, Lady Be Good, Whydah) replaced the Lady Be Good plan of 12-20: Lady Be Good's research notes are still in `agent/research/lady-be-good-1943.md` for later (use its "found in 1958" angle, rule 1).
- New pieces (engine.js): item `balsa` (Kon-Tiki raft side view, bow left: 9-log bundle, bamboo cabin with leaf roof, A-frame mast, square sail with the bearded red Kon-Tiki face; `sail: false`, `face: false`, `wreck: true` (roof crushed, mast broken), `roll` deg, `tilt`, `lamp`, `dx`/`dxDur`; on bg `sea` put it at y 600 so the front swell is the waterline) and `wshark` (whale shark side view, head left: `under: true` semi-transparent, `pilot: true` pilot fish, `dx`/`dxDur`, `flip`). List the shark BEFORE the raft so it swims under it.
  Raw helpers in `episodes/2026-12-21-kon-tiki-1947.build.py`: `DECK()` (bamboo raft deck in front of the sea, optional cabin wall), Pacific `MAP(route, dot)`, `LOG`/`LOGS9`, `FLYF` (flying fish), `PAN`, `PARROT`, `COCO`, `CAN`/`CANS`, `PINE`/`PINES`, `SNAKEF`, `FINS()`, `HARP`, `RING` (lifebelt + line), `BAG`, `CRANK` (hand generator), `CANOE(n)`, `HOKU` (Hokule'a), `DNA()`, `BOOK`, `SAILF` (Kon-Tiki face sail), `REEFW` (breaking reef line), `ATOLL`; Chile mine pieces (`NOTE33`, `BIT`, `MINE()`, `RIG`, `TUNA`) in `*-kon-tiki-standalone.py`.
- Subtitles and the pinned comment were done in a second browser tab (`tabs_create`, then `tabs_select` to front it for real clicks) while the first tab's `finishShort()` waited for YouTube checks (~10 min per video today): it saved ~20 min.
- Captions check without the Studio page: on the watch page, `ytInitialPlayerResponse.captions.playerCaptionsTracklistRenderer.captionTracks` lists a manual "en" track once the SRT is published.
- Voice 100 scenes ~22 min; long render (2 workers) + 6 Shorts in parallel ~60 min.
- Slow-checks day again (Shorts 3-6 took 30-75 min of "Verificação"): the 12-18 recipe worked (upload with `leave_open`, close with X, schedule each draft once the Avisos column shows "—"). Keep the standalone in slot 3/4 even when a later cut finishes checks first. `finishShort()` runs slower in a background tab (timers throttled): front the tab while it waits; re-run it when `__fin` is "timeout".

**Notes from 2026-12-22 (sixth Shorts day: 5 new Kon-Tiki cuts + WWI dazzle-ship standalone):**
- Builder: `episodes/2026-12-22-kon-tiki-shorts-day.py` (runpy pattern). New raw helpers: `DAZ(c2)` (dazzle-painted ship side view: stripes clipped to the hull with a
  per-call `clipPath` id), `PLAINSHIP()`, `PERI` (periscope view), `BRUSH`, `CAMERA` (16 mm movie camera), `HAM` (ham radio operator look). Next long topic (dated, Wed 12-23)
  researched in `agent/research/christmas-truce-1914.md`.
- Voices: running the 6 `voice.py` Short jobs in parallel (own `voice_in.json` per Short, same format as cartoon.py's data step) took ~3 min instead of ~15;
  then `cartoon.py <ep> data` only makes the music beds and data.js. Kill the data step's own voice.py child if you kill cartoon.py (it keeps running).
- Slow-checks day again ("As verificações estão demorando mais que o esperado"): the 12-18 recipe worked. A `runDraft(i)` helper (ytUpload job with `leave_open: true`
  and no `publish_at`) uploads, then a real click on X (948, 76) saves the draft. An `openDraft(title)` helper (click the row's "Editar rascunho", next ×3) +
  `gcSchedule` in the background + 3 screenshots + `finishShort()` scheduled each draft as soon as its Avisos column showed "—" (checks finish in random order;
  fill the earliest free slot, keep the standalone in slot 3). Reading Avisos: switch the Vídeos/Shorts tabs by JS click to refresh the list without losing helpers.
- Three Shorts stayed at "Verificando…" for 75+ min. What finally worked: open the draft (`openDraft`), `gcSchedule`, then click `#done-button` (Programar) while the checks
  were still running, with `finishShort()` running (it clicks the warning's Ok): the dialog showed "Vídeo programado" and the list showed Programado (Avisos still "Verificando…").
  So on a slow-checks day, after ~15 min just schedule each draft this way instead of waiting. The JS tab switch does NOT refresh the Avisos column: reload the page in another tab.
- A second tab (`tabs_create`) needs upload.js + helpers pasted again (CSP blocks eval, and localStorage can't carry functions). Front the tab whose `finishShort()` is waiting.
- Related video: the picker lists only public videos, so the long stayed at row 2, tile 2 (316, 440 in a 1024x768 frame) on every Short; the box is at (850, 422) after JS scrollIntoView.
- Shorts list (12-22): "They Played Cricket Under Shellfire..." 1,111 and "2 Old Tins Kept This Rifle Firing..." 611 (3 days old) = the only 500+ winners; the standalone copied
  the cricket/tins formula. Kon-Tiki cuts of 12-21 sat at 0-84 views after a day.

**Notes from 2026-12-23 (Christmas Truce 1914, dated queue item, everything worked end to end in ~2 h 15 min):**
- New engine hats: `pickel` (1914 German spiked helmet in a grey cover) and `feld` (round German field cap with red band). British 1914 = role `doughboy`
  with `hat: "peak"` (khaki); a knit wool cap = `hat: None, cap: "knit"`. Raw helpers in `episodes/2026-12-23-christmas-truce-1914.build.py`: `NML()` (no man's land
  over bg `plain`: frozen ground, far sandbag parapet with `lights`/`trees`, wire, shell holes, `fog`, `time`), `FIR()` (Christmas tree with candles), `MARY`
  (Princess Mary tin), `CIGAR`, `BUTTON`, `BALL` (1914 football), `SCISS`, `STOOL`, `LETTER(lines)`, `PHOTO`, Western Front `MAPW()`. It reuses the Gallipoli
  helpers via `runpy` (TIN, CROSSES, DUGOUT, BOOTS). Silent Night standalone (guitar, flooded church, organ) in `*-christmas-truce-standalone.py`.
- Voice 88 scenes ~15 min; long render (2 workers) + 6 Shorts in parallel only ~25 min today. Publish (long + subs + 6 scheduled + pinned comment + related on 6) ~45 min.
- `preview_start` again opened in the SAME tab and closed the long's upload dialog after the bytes were done: the long became a draft. Fix that worked:
  do the subtitles on its Idiomas page, then the page's **Editar rascunho** banner → next ×3 → PUBLIC → `finishShort()` ("Vídeo publicado"). Next time do the
  subtitles only after the long is published, or open them with `tabs_create` + `navigate` instead of `preview_start`.
- Scheduled Shorts: clicking `#done-button` right after `ytUpload` returned (leave_open) + `finishShort()` gave "Vídeo programado" for all 6 on the first try,
  even with checks still running (the dialog greys out for ~30 s while it saves: just wait). Criar = (907, 32), then `find "Enviar vídeos"`.
- Related video: the edit page's box is at (880, 426) after a JS scrollIntoView of the exact text "Vídeo relacionado"; the long was the first tile; option ref ref_382/ref_386.

**Notes from 2026-12-24 (Juliane Koepcke / LANSA 508, 1971, dated queue item, everything worked end to end in ~1 h 50 min):**
- No new engine pieces. Raw helpers in `episodes/2026-12-24-koepcke-1971.build.py`: `JUNGLE(time, water=None|"creek"|"river", seed)` (full-frame rainforest
  over bg `plain`: trunks, vines, light shafts, leaf litter / creek / brown river with far tree line), `WF(y)` (river water band drawn AFTER a person so
  they look waist-deep), `CANOPY(river)` (top-down "broccoli" rainforest), `CABIN(storm, gifts, fallen)` + `SIDESEAT(x)` (1970s airliner cabin with
  presents in the racks; people with pose `sit` in front), `WINDOW`, `SEATROW()`/`FALLROW(angle)` (3-seat bench, optional mini girl), `SANDAL`
  (top-down thong), `CANDYF(full)`, `GLASSES`, `WATCH`, `FROG` (dart frog), `HOATZIN`, `RAY`, `SNAKE`, `LEAVES`, `CAIMAN`, `BOAT` (outboard), `HUT`
  (palm roof), `CAN` + `POUR`, `STATION` (Panguana), `MAPPE` (Peru), `DOWNSTREAM` (creek → river → people diagram), `CAMERA`, `FEATHER`.
  1971 airliner = item `plane` with `liner: true, name: "LANSA"` (set `name: ""` for search planes); bg `airfield` takes `label` for the hangar.
  NORAD Santa standalone (red `PHONE`, `SLEIGH`, plexiglass `BOARD`) in `*-koepcke-standalone.py`.
- Role `langley` with `look {"dress", "hair", "glasses": 0|1}` = a 1970s teenage girl; `glasses: 0` removes them. Pose `sleep` draws only a lying head
  at about y+40: give it y ≈ 520-540 or it sits under the captions.
- Long render (2 workers) + 6 Shorts in parallel ≈ 16 min (fast day). Publish: long with `leave_open` + JS `#done-button` + `finishShort()` (it said
  "Vídeo publicado" once the tab was fronted), subtitles in a second tab (`tabs_create` + `navigate`, NOT preview_start) while the long's dialog waited,
  then 6 Shorts with the 12-23 recipe (Criar (907,32) → Enviar vídeos (846,78) → `runJob(i, when)` → screenshots → `__shot=true` → click `#done-button`
  + `finishShort()`): all 6 "Programado" on the first try, no drafts. Related video: box (870,426) after scrollIntoView, wait 9 s, first tile (148,228).

**Notes from 2026-12-25 (Washington crosses the Delaware 1776, dated queue item, everything worked end to end in ~3 h 45 min):**
- New engine hat `mitre` (1776 Hessian grenadier cap, `hatc` = brass/silver front). Raw helpers in `episodes/2026-12-25-delaware-1776.build.py`: `DURHAM(n, poles, ice)`
  (60-ft Durham boat with standing men + polers), `MINI` (small standing soldier), `FLOES(seed, y0, n, y1=)` (ice floes), `GUN` (field cannon with wheels, nose right),
  `HORSE`, `TOWNROW(snow, night)` (1776 Trenton street), `SLIP` ("Victory or Death" paper), `HATPAPER`, `FOLDED` (sealed note), `RAGS`/`FEET`, `PRINTS` (footprints),
  `FIFE`, `DRUM`, `CRISIS()` (Paine pamphlet), `MAPD(stage)` (Delaware map), `FLAG13`, `PAINTING(flag, cross)` (Leutze frame), `ORCH`, `COLORS`, `SHOES`, `COIN`.
  Roles: "you" = `byron` look, Washington = `baynes` (`wig`), Knox = `byron` s 1.35, Marblehead men = `bulkeley` (`capc`), Hessians = `byron` + hat `mitre`, Rall = `king41`
  in blue. Snowy riverbank = bg `maine` (shoreY 580); snowy road = `maine` `road: True`. Princeton campfires standalone in `*-delaware-standalone.py`.
- Slow render container: long (2 workers) + 6 Shorts in parallel took ~75 min (~2 fps per worker); Shorts ~13 min each while the long rendered.
- The long's dialog stayed open waiting for checks (~10 min); subtitles and all 6 Shorts were done meanwhile in a second tab (`tabs_create` + `navigate`, re-paste
  upload.js + helpers there). All 6 "Programado" on the first try with the 12-23 recipe; the upload dialog's "Elementos do vídeo" step now has a "Vídeo relacionado" row.
- Related video: edit page -> JS scrollIntoView of "Vídeo relacionado" -> click (880, 426) -> wait 8 s -> first tile (148, 228) -> JS save: worked on all 6.

**Notes from 2026-12-26 (seventh Shorts day: 5 new Delaware cuts + WWII Ghost Army standalone, everything worked in ~1 h 15 min):**
- Builder: `episodes/2026-12-26-delaware-shorts-day.py` (runpy pattern). New raw helpers: `CAL(day, month)` (tear-off calendar), `DROPS` (water drops),
  `TANK(rubber)` (M4 Sherman side view, nose right; `rubber=True` adds seams + valve/hose), `BIKE`, `SPEAKER()` (sound truck with loudspeaker horn + sound rings),
  `PUMP`; WWII GIs = role `soldier42`, 1940s Frenchmen = `gent2` with `hat: None`. Next long (Mon 12-28, Glacier Girl) researched in `agent/research/glacier-girl-1942.md`.
- 9:16 crop is only ~405 px of the 1280 world: tanks/cannons/coins at s ≥ 1 get cut; GUN s .85, COIN s .95, TANK s .4-.52, overlay words of 9+ letters at fs 40-44.
- Voices: 6 `voice.py` jobs in parallel (~3 min); fake long voice.json from `fake_voice.py` is enough for `cartoon.py <ep> data`/`shorts`; a second shell loop rendering
  Shorts 5 and 4 while cartoon.py did 0-3: all 6 rendered in ~12 min. 92 words at +12% = 34.7 s (standalone), 87-91 words at +8% = 31-33.5 s.
- Shorts list (12-26): only 3-10-day winners with 500+ = cricket (1,113) and 2 old tins (610) → standalone copied their formula (rubber tanks).
- Publish: paste upload.js + helpers once; per Short: Criar (907,32) → `find "Enviar vídeos"` → click ref → `runJob(i, when)` → screenshots at 5/9/13/22 s → screenshot +
  `__shot = true` + 3 screenshots → `__res` = link → JS `#done-button` click + `finishShort()` → 'done'. All 6 "Programado" on the first try. Close a leftover "Vídeo programado"
  dialog (`ytcp-video-share-dialog #close-button`) before the next Criar click.
- Related video: picker lists public videos only; the long was row 2, tile 2 at (316, 415) in a 1024x768 frame (box (880,426) after scrollIntoView, wait 8 s). One save needed a second JS click.
- Never chain `cmd && ... || fallback` in the repo dir: a failed `ls` once ran the fallback in the repo root (stray files had to be removed before committing).

**Notes from 2026-12-27 (eighth Shorts day: 5 new Koepcke cuts + Lockheed feather-trees standalone, everything worked in ~1 h 30 min):**
- Cuts came from **Koepcke (12-24), not Delaware** (the most recent long): the 11 Delaware Shorts of 12-25/26 sat at 2-24 views, and the analyst's 12-20 data
  says a weak story's cuts flop again on the next day. When the most recent long's Shorts are all under ~25 views after a day, take the cuts from the
  recent long whose Shorts did best and still has unused moments, and log `why_not_latest_long` in topics_done.
- Builder: `episodes/2026-12-27-koepcke-shorts-day.py` (runpy pattern). New raw helpers: `FTREE` (fake tree of feather tufts on wire), `SUBURB()` (top-down
  fake suburb: roofs, trees, streets, green "alfalfa" fields), `LAUNDRY` (clothesline), `P38` (twin-boom fighter from above, unused). Next long topic researched
  in `agent/research/whydah-1717.md` (Mon 12-28 Glacier Girl and Wed 12-30 Lady Be Good already have notes).
- Voices: 6 `voice.py` jobs in parallel (~4 min), then `cartoon.py <ep> data` with the fake long voice.json; two shell loops (`render.cjs short` + ffmpeg, 3 Shorts each)
  rendered all 6 in ~6 min. 89-94 words at +8-10% = 31.3-34.6 s.
- Publish: all 6 "Programado" on the first try, no drafts, with one browser_batch per step: (Criar (907,32) → `find "Enviar vídeos"`), (click ref → `runJob(i, when)` →
  screenshots at 5/9/13/22 s), (screenshot → `__shot = true` → 3 screenshots → a JS step that waits for `__res`, clicks `#done-button` and starts `finishShort()`).
  Set `window.__LONG` to the newest long only for the standalone job, back to the cut source's long for the others.
- Related video: `find "<long title start>"` in the picker; the option ref stayed `ref_439` for Koepcke on all 5 cuts.

**Notes from 2026-12-28 (Poon Lim 1942-43, analyst 12-27 rule 1 "lone survivor"; the 12-27 analyst patch was undelivered again and applied from the project doc):**
- Topic: the analyst's 12-27 rule 1 named Poon Lim as the next undated pick (ahead of the queue's first item, Glacier Girl, which stays first in topic_queue.json).
- No new engine pieces. Raw helpers in `episodes/2026-12-28-poon-lim-1942.build.py`: `RAFTSVG(canopy, water, tilt, dry)` (8-ft wooden raft on two floats, 4 poles + tarp
  canopy, `dry` = fish strips on the canopy edge, `water` = full-width wavy sea band in front, None underwater), `RAFT()/RSEA(who, ...)` (person on the raft; pose `sleep`
  is lifted so the head shows), `RR()` (raft only), `SWIM(x, y)` (person + sea band at chest height = swimming), `BAND(y)`, `seac(time, storm)` (sea colours of engine.js),
  South Atlantic `MAPA(stage)`, `TORCH`, `SPRING`, `HOOK`, `NAIL`, `PLANKS`, `BISC`, `CHOC`, `FLARE`, `SUPPLIES`, `NEST`, `SHARK`, `CANVAS`, `DROPS`, `BUOY`, `FBOAT(n)`
  (sailing fishing boat), `MANUAL`, `SOLE` (book), `FEET`, `STAMP`. Times Square ball helpers (`BALL`, `TOWER`, `BURSTS`, `TIMEBALL`) in `*-poon-lim-standalone.py`.
- The `tilt` of a raw raft rotates only the raft, not the person on it: don't tilt rafts with people; use `storm` instead.
- Shorts rendered in a scratch copy (fake long voice.json + the real Short voices, `cartoon.py <scratch> data`, two `render.cjs short` loops) while the long voice was still
  running, then short.mp4 copied into the ep dir: Shorts were ready before the long render started. A long hyphenated word ("seven-hundred-pound") overflows the 9:16 caption: write "700-pound".
- Voice 99 scenes ≈ 35 min today (slow Edge service); 6 Short voices in parallel ≈ 2 min.
- Publish (long + subtitles in a second tab + 6 scheduled Shorts + pinned comment + related video on all 6) ≈ 45 min, all on the first try, no drafts: the 12-27 recipe; upload.js + helpers pasted in one javascript_tool call (with `await loadUp(...)` at the end). Long render (2 workers) ≈ 45 min after the Shorts finished.

**Notes from 2026-12-29 (ninth Shorts day: 5 new Gallipoli cuts + Julius Caesar 445-day-year standalone, everything worked in ~1 h 30 min):**
- Cuts came from **Gallipoli (12-19)**, not Poon Lim (12-28): Poon Lim's 6 Shorts sat at 0-7 views after up to ~20 h, and Gallipoli holds the only 500+ Shorts
  of the last 10 days (12-27 rule). Builder: `episodes/2026-12-29-gallipoli-shorts-day.py` (runpy pattern; Caesar raw helpers `CAL(day, month, fs)`, `LAUREL`, `WHEAT`, `CZ()` = Caesar
  (role `modern`, white coat + red sash + laurel)). Gallipoli moments still unused: mule drivers from India, the full moon + mist, men building their own drip rifles, Kitchener's visit.
  Next long research: `agent/research/molasses-flood-1919.md` (dated 15 Jan).
- 9:16 calendars: put `CAL` at y 330, s .8 so the big number sits above the caption (at y 430 the caption covered it). 94 words at +12% = 36.1 s: cut to 91 (34.7 s).
- Shorts render: two `render.cjs short` + ffmpeg shell loops (3 Shorts each) ≈ 25 min today. Cut descriptions had `{LONG_URL}` pre-filled in the publish dir's episode.json
  (cuts -> Gallipoli long, standalone -> newest long), so `window.__LONG` was not needed.
- Scheduling on today's date: the first Short's time didn't stick (`gcSchedule` threw "schedule did not stick", time 00:00): real triple-click on the time field (340, 560 in a
  1024x768 frame), type, Return, click outside, then JS `#done-button` + `finishShort()`. The other 5 stuck on the first try. All 6 "Programado".
- Related video: the picker no longer showed the Gallipoli long among the first tiles; its search box (click (400, 136), type "Gallipoli", Return, `find` the title) worked for all 6.

**Notes from 2026-12-30 (Lost Squadron / Glacier Girl 1942, queue item 1, from `agent/research/glacier-girl-1942.md`):**
- Engine: `raw` items now accept `dx`/`dy` (+`dxDur`) slides and `bob` (vertical float), so raw planes can fly/land/drop.
- Raw helpers in `episodes/2026-12-30-glacier-girl-1942.build.py`: `P38S(c, gear)` (P-38 side view, nose right), `P38FLIP()` (on its back in snow), `P38TOP(s)`,
  `B17(name, hotel=..., snow)` (B-17 side view with a "HOTEL ..." sign), `CLOUDS`/`PUFFS`/`FOG` + `AIR()` (flying above a cloud deck), `COCKPIT(who, ...)`
  ("you" from the chest up between canopy struts with a panel in front: use it instead of a person standing on clouds), `BASE()` (BW-8 gravel strip,
  brown hills, huts), Greenland/Iceland `MAPG(stage)`, `SWAP` (two weather reports), `HEATER`, `FOOD`, `CHUTE()`/`SILK`, `CREVASSE(w)`, `SLED(n)` (+ engine
  `dog` items), `LAUNCH`, `ICECLIFF`, `ROPELINE(xs)`, `LAYERS(n)` (planes buried under snow layers), `SHAFT(depth)` (ice cross-section with the 268-ft shaft),
  `GOPHER`, `ICECAVE()`, `HANGAR()`, `RADAR`, `WHEEL`, `PAINTER`. Ellis Island/Annie Moore pieces (`ELLIS`, `BOOK`, `WRONG`, `COIN`) in `*-glacier-girl-standalone.py`.
  Greenland coast = bg `andes` (no pine trees: bg `maine` has forests). Ice cap = bg `ice`.
- Raw items ignore `thumb_dx`: the thumbnail was made in a scratch copy whose scene 0 had the plane at x 960 + a fuel gauge at (1090, 190).
- Workflow that kept the run short: real long voice in the background (94 scenes ≈ 8 min today) while the fake-voice contact sheets and 9:16 block frames
  (`render.cjs sshots`) were checked; 6 Short voices in parallel (~2 min); Shorts rendered from a scratch copy whose `shorts/K` are symlinks to the ep dir.

**Notes from 2026-12-31 (tenth Shorts day: 5 new Glacier Girl cuts + 1902 Rose Bowl chariot-races standalone, everything worked in ~1 h 15 min):**
- Builder: `episodes/2026-12-31-glacier-girl-shorts-day.py` (runpy pattern; it also loads the Delaware builder for `HORSE`). New raw helpers: `HORSES(n)`, `CHARIOT()`,
  `TEAM()` (four-horse chariot, keep s .4-.5 in 9:16), `ELEPHANT`, `CAMEL`, `OSTRICH`, `SCORE(a, b)` (Michigan-Stanford scoreboard); 1902 football players = role
  `modern` in team colours, referee = `easton`. bg `stadium` (+ `cheer: True`) works for any crowd/sports scene. Next long researched in `agent/research/ada-blackjack-1921.md`.
- Shorts list (12-31): no Short 3-10 days old with 500+; Glacier Girl's "Found Under 268 Feet" had 45 in < 1 day, so the cuts stayed on the newest long.
- 92-93 words at +8-10% = 28-34.5 s; the standalone at 87 words/+10% was 36.4 s: cut to 82 words at +12% (34.4 s).
- Scheduling: only the first Short (today's date, 12:00) lost its time (00:00): real triple-click on the time field (340, 561), ctrl+a, type, Return, click (500, 230),
  check the scheduler `model`, then JS `#done-button` + `finishShort()`. The other 5 stuck on the first try. All 6 "Programado", no drafts.
- Related video: box (870, 424) after JS scrollIntoView; the Glacier Girl long was row 2, tile 2 (316, 440); one batch per Short, all 6 saved on the first try.

The thumbnail upload is skipped automatically until the channel is phone-verified. Once it is verified, the custom thumbnail goes up with the long video.

### 5. Wrap up
- Append `{"date", "slug", "title", "long_url", "shorts": [...], "pending": [{"id", "title"}]}` to `agent/topics_done.json`, commit on `main` (end the message with the attribution lines from the system reminder) and `git push`.
- Send the owner one **PushNotification** in Portuguese: topic and links, short.
- On a failure you can't fix in 2 tries, notify the owner in Portuguese with what failed and what is ready, then stop.
