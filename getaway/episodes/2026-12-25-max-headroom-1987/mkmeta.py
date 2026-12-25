import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
def ts(s): s=int(s); return f"{s//60}:{s%60:02d}"
CH=[(0,'Intro'),(3,'Channel 9 goes black'),(5,'Engineers fight back'),(6,'"So am I"'),(8,'Channel 11, now with sound'),(11,'Nobody can stop it'),(13,'How the signal was stolen'),(15,'The capture effect'),(18,'Captain Midnight, 1986'),(20,'The investigation'),(22,'Metal or a prop?'),(24,'The theories'),(26,'Why nobody can be charged'),(28,'What the record says'),(31,'The twist')]
chap='\n'.join(f"{ts(V[b]['start']) if b else '0:00'} {t}" for b,t in CH)
SRC="""Sources:
- Motherboard / Vice, Chris Knittel (2013), "The Mystery of the Creepiest Television Hack" (FCC investigator Michael Marcus; FBI report via FOIA): https://www.vice.com/en/article/pgay3n/headroom-hacker
- WTTW News (2017), "30 Years Later, Notorious 'Max Headroom Incident' Remains a Mystery": https://news.wttw.com/2017/11/21/30-years-later-notorious-max-headroom-incident-remains-mystery
- Chicago Sun-Times (2014), quoting the 1987 Chicago Tribune: https://chicago.suntimes.com/2014/11/22/18445550/27-years-ago-saturday-chicago-tv-got-hacked-in-the-max-headroom-incident
- WBUR Endless Thread, "Max Headroom": https://www.wbur.org/endlessthread/2022/01/07/encore-max-headroom
- CBS Chicago (2017), "30 Years Ago: Max Headroom Hijacked Chicago TV": https://www.cbsnews.com/chicago/news/30-years-ago-max-headroom-hijacked-chicago-tv/
- Atlas Obscura (2015): https://atlasobscura.com/articles/the-freakiest-tv-hack-of-the-1980s-max-headroom
- Mental Floss: https://www.mentalfloss.com/article/26493/weird-moments-tv-history-max-headroom-broadcast-signal-intrusion-incident
- Captain Midnight (HBO, 1986), overview with court sources: https://en.wikipedia.org/wiki/Captain_Midnight_broadcast_signal_intrusion
- Overview and list of 1987 newspaper sources: https://en.wikipedia.org/wiki/Max_Headroom_signal_hijacking"""
D=("On November 22, 1987, a masked figure took over two Chicago TV stations in one night: WGN's nine o'clock news and, two hours later, a Doctor Who rerun on WTTW.\n"
"Most people call it a hack. The record says it was a stronger microwave signal, and the FCC and FBI never found a name. Here is how it worked, what investigators tried, and what is still unknown.\n\n"
+chap+"\n\n"+SRC+"\n\nNobody has ever been identified, charged or convicted; theories in this video are presented as unproven. The visuals are generic reconstructions drawn by code: they do not show the real broadcast or the TV character it imitated.\n"
"Narration and visuals were made with AI voice and code-generated animation.\n\n#TrueCrime #UnsolvedMysteries #MaxHeadroom")
M={"title":"Max Headroom Hijack: The Chicago TV Pirate Nobody Ever Caught","description":D,
"tags":["Max Headroom incident","Max Headroom signal hijacking","broadcast signal intrusion","1987 Chicago","WGN","WTTW","TV hijack","unsolved mystery","Captain Midnight","FCC investigation","TV pirate","unsolved mysteries","true crime","famous mysteries","true story"],
"thumb_lines":["TV PIRATE NEVER CAUGHT","Chicago, Nov 22, 1987"]}
json.dump(M,open('/home/claude/gc/meta.json','w'),indent=1)
print(len(M['title']),len(D)); print(chap)
