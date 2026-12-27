import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
def ts(s): s=int(s); return f"{s//60}:{s%60:02d}"
CH=[(0,'Intro'),(3,'The Apollo Gallery'),(4,'The stolen moving truck'),(5,'9:30 a.m.'),(6,'Through the window'),(8,'The eight jewels'),(10,'What they left'),(11,'The getaway'),(13,'Under eight minutes'),(14,'The camera that faced west'),(15,'The password'),(17,'The investigation'),(18,'The airport arrest'),(19,'Charged, not convicted'),(21,'"Still time to give them back"'),(22,'Last seen in a lock-up'),(23,'The theories'),(25,'The price'),(26,'The empty cases'),(28,'Where the case stands'),(29,'The twist')]
chap='\n'.join(f"{ts(V[b]['start']) if b else '0:00'} {t}" for b,t in CH)
SRC="""Sources:
- AP via ABC7, "The Louvre heist: A timeline of how it happened" (Oct 2025): https://abc7.com/post/louvre-heist-timeline-how-happened/18052799/
- AP via Yahoo News, "5 more arrests as Louvre jewel heist probe deepens and key details emerge" (lift truck, DNA, prosecutor's quote): https://www.yahoo.com/news/articles/5-more-arrests-made-investigation-075014799.html
- AP via RNZ, "No security cameras covered Louvre balcony where thieves entered, director says" (Senate testimony): https://www.rnz.co.nz/news/world/576779/no-security-cameras-covered-louvre-balcony-where-thieves-entered-director-says
- RNZ, "Password to Louvre's CCTV network was recently just 'Louvre'" (2014 audit reported by Libération): https://www.rnz.co.nz/news/world/578140/password-to-louvre-s-cctv-network-was-recently-just-louvre
- ASIS Security Management, "Avoidable Security Failures Enabled Louvre Heist" (French Senate report): https://www.asisonline.org/security-management-magazine/latest-news/today-in-security/2025/december/Avoidable-Security-Failures-Enabled-Louvre-Heist/
- CBS News, "See the jewels the Louvre thieves stole": https://www.cbsnews.com/news/louvre-theft-heist-paris-france
- PBS NewsHour / AP, "Louvre's director resigns in the wake of brazen French crown jewels heist" (Feb 2026): https://www.pbs.org/newshour/world/louvres-director-resigns-in-the-wake-of-brazen-french-crown-jewels-heist-and-other-troubles
- AFP via Malay Mail, "Louvre jewel thieves are in jail, but where's the loot?" (Oct 2026): https://www.malaymail.com/news/life/2026/10/19/louvre-jewel-thieves-are-in-jail-but-wheres-the-loot/239662
- Türkiye Today, "Louvre jewels still missing 1 year after heist, despite 4 arrests" (Oct 2026): https://www.turkiyetoday.com/culture/louvre-jewels-still-missing-1-year-after-heist-despite-4-arrests-3230592
- Art in Context, France's museum security review (Dec 2026): https://artincontext.org/france-museum-security-review-louvre-theft-december-2026/
- Wikipedia, "2025 Louvre heist" (used as a map to the sources above): https://en.wikipedia.org/wiki/2025_Louvre_heist"""
D=("October 19, 2025: four men stole eight pieces of the French crown jewels from the Louvre in under eight minutes, with a stolen moving truck and a disc cutter. They dropped one piece on the way out: the empress's crown.\n"
"Suspects were in custody within weeks. More than a year later, the jewels have never been found. Here is the heist, minute by minute, and what the investigation shows.\n\n"
+chap+"\n\nNo one has been convicted: the people charged are awaiting trial and are presumed innocent, so no suspect is named in this video. Details of the investigation are attributed to the Paris prosecutor, investigators, the museum's director and French Senate and audit reports, as reported by the sources below. The password detail comes from a 2014 audit reported in the press.\n\n"
+SRC+"\n\nThe jewels, the crown, the building and the documents are invented drawings and reconstructions made with code; no photos or footage of real people or of the real objects are used.\n"
"Narration and visuals were made with AI voice and code-generated animation.\n\n#TrueCrime #LouvreHeist #UnsolvedMysteries")
M={"title":"Louvre Jewel Heist: They Dropped the Crown and Kept the Rest","description":D,
"tags":["Louvre heist","Louvre jewel heist","Louvre crown jewels","2025 Louvre robbery","French crown jewels","Apollo Gallery","Empress Eugenie crown","museum heist","jewel heist","Paris heist","true crime","unsolved","famous heists","missing jewels","true story"],
"thumb_lines":["THEY DROPPED THE CROWN","LOUVRE · 8 MINUTES · 2025"]}
json.dump(M,open('/home/claude/gc/meta.json','w'),indent=1)
print(len(M['title']),len(D)); print(chap)
