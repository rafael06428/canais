# Weekly insights: The Getaway Case

**Updated:** 2026-12-07 by the weekly analyst (Studio data to 5 Dec 2026). Delivered to the repo on 2026-12-08. The owner's rules in `getaway/AGENT.md` always win over this file.
**Sample warning:** 10 days old, most videos have under 20 views. Everything below is a hypothesis to test, not a law.

## Key numbers
- Week 29 Nov-5 Dec: **457 views** (lifetime to 28 Nov: 42), 1.3 h, 3,215 impressions, **0 subscribers**.
- Lifetime to 5 Dec: 499 views, 1.4 h, 4,280 impressions, **CTR 0.5%**, 21% average viewed.
- Traffic (week): Shorts feed 73.5%, YouTube search 11.6%, browse 6.4%, suggested 3.5% (suggested had 2,315 impressions but only 16 views).
- **Phone verification is done:** custom thumbnails work from now on.

## What works (hypotheses)
- **Mysteries and escapes beat financial cons.** MH370 Shorts 48/33/14/9 and Alcatraz 47/20/6/5 vs Theranos 7/7/7/1, Fyre 7/5/3/2, Anna Delvey 11/1/1.
- **A real quote at the moment of arrest/confession, or a witness POV:** "\"There Is No Innocent Explanation\": Madoff's Arrest" 102 (best of the channel), "POV: You're the Alcatraz Guard Who Found the Fake Heads" 47 (73% viewed).
- Short Shorts with a loop: "$2.5 Million in Fake Checks?…" (24 s) 413% viewed, "\"My Name Is John Anglin\"…" (18 s) 98%.

## What doesn't work (hypotheses)
- **The first seconds of the long video:** average viewed Theranos 1.9%, Fyre 3.5%, Alcatraz 5.0%, Madoff 5.2% (people leave in ~10-25 s) vs MH370 20.6% and D.B. Cooper 20%.
- "5 X Facts That Sound Made Up" works only for a mystery (MH370 48) and failed for cons (Theranos 1, Madoff 0, Fyre 5).
- Most Shorts of 40-50 s did badly: D.B. Cooper flight plan (50 s) 3, 8-Year-Old found $5,800 (45 s) 0, Holmes not guilty (43 s) 7.

## Rules for next week (daily agent: follow these, max 5)
1. **Long-video cold open = the mystery itself.** In the first 5 seconds show and say the open question or impossible fact the title promises; no logo, no setup, no slow fade-in. Put the setup after 0:20.
   *Evidence: longs whose opening was the mystery (MH370, D.B. Cooper) kept ~20%; con stories kept 2-5%.*
2. **Topic order:** prefer disappearances, escapes and heists over financial cons (Amelia Earhart is next). Items with a `date` field (Mexico museum heist, 24 Dec) are held until that date.
3. **Short formats:** keep "real quote at the arrest/confession" and "POV: you are the witness who found X" in every set; use "5 Facts That Sound Made Up" only for a mystery. Titles ≤ 60 characters, concrete thing first.
4. **Shorts 25-35 s** (inside the owner's 25-45 s range). (hypothesis)
5. **Custom thumbnails now work:** keep uploading `thumb.jpg`; after the long is scheduled, check on its Details page that the custom thumbnail is shown (log `"thumb_ok": true/false` in state.json). Design: one big object/record + ≤ 3 huge words.

## Changes this week
- First insights file in the repo. Queue: Amelia Earhart moved up; added Roanoke, Dyatlov Pass, Mexico museum Christmas Eve heist (dated 24 Dec), Louvre 2025, Brink's 1950. Nothing removed.
