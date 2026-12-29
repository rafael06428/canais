import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
CH=[(0,'Intro'),(3,'July 14, 1518'),(4,'Frau Troffea'),(5,'Sent to the shrine'),(6,'30, then 400?'),(7,"The doctors' verdict"),(8,'The four humors'),(9,'The cure: hire a band'),(11,'Picture the scene'),(12,'The ban'),(13,'No drums allowed'),(14,'Saint Vitus'),(16,'Red shoes'),(17,'It stops'),(18,'Why did it happen?'),(19,'1374'),(21,'Theory 1: ergot'),(22,'Theory 2: mass psychogenic illness'),(23,'Paracelsus'),(24,'The death toll'),(25,'The archives'),(26,'Not a single death'),(28,'Did Frau Troffea exist?'),(29,'Where the case stands'),(30,'The twist')]
def ts(x): x=int(x); return f"{x//60}:{x%60:02d}"
chap="\n".join(f"{ts(V[i]['start'] if i else 0)} {n}" for i,n in CH)
desc=f"""July 1518, Strasbourg: a woman starts dancing in the street and cannot stop. Within weeks, one chronicle says, 400 people have joined her, and the city's cure is to hire musicians.
The legend says up to 15 dancers a day died. But the records the city kept that summer describe the dancing, the music ban and the trips to a saint's shrine, and not a single death.

{chap}

The dancing is documented; its cause is still debated (ergot poisoning vs mass psychogenic illness vs other ideas), and the death toll comes from later accounts, not from the 1518 Strasbourg records. Numbers of dancers vary by source (about 50 at once in an early count, 400 in a family chronicle). Whether "Frau Troffea" existed is disputed.

Sources:
- John Waller, "A forgotten plague: making sense of dancing mania", The Lancet 373 (2009), via Medievalists.net: https://www.medievalists.net/?p=49632
- Ned Pennant-Rea, "The Dancing Plague of 1518", The Public Domain Review (2018): https://publicdomainreview.org/essay/the-dancing-plague-of-1518/
- National Geographic, "The dancing plague of 1518": https://www.nationalgeographic.com/history/article/dancing-plague-of-1518-strasbourg-choreomania
- History.com, "What Was the Dancing Plague of 1518?": https://www.history.com/articles/what-was-the-dancing-plague-of-1518
- Popular Science, "The mysterious dancing plague of 1518": https://www.popsci.com/science/dancing-plague-medieval-strasbourg/
- "Dancing Plague of 1518: What Strasbourg's Archives Say" (summary of the council records transcribed by historian Elisabeth Clementz): https://www.monkeyandelf.com/dancing-plague-1518-strasbourg/
- Wikipedia, "Dancing plague of 1518" (used as a map to the sources above): https://en.wikipedia.org/wiki/Dancing_plague_of_1518

The dancers, documents, places and the saint's image are invented drawings and reconstructions made with code; no portraits, paintings or photos of real people are used.
Narration and visuals were made with AI voice and code-generated animation.

#UnsolvedMysteries #DancingPlague #TrueStory"""
M={"title":"Dancing Plague of 1518: The Deaths That Aren't in the Records","description":desc,
"tags":["dancing plague","dancing plague of 1518","Strasbourg 1518","dancing mania","choreomania","Frau Troffea","unsolved mysteries","historical mysteries","mass hysteria","ergot","history mystery","true story","medieval mystery","unexplained"],
"thumb_lines":["DANCED TO DEATH?","STRASBOURG · 1518"]}
json.dump(M,open('/home/claude/gc/meta.json','w'),indent=1)
print(len(M['title']),len(desc)); print(chap)
b9,b10=V[9],V[10]
C=[{"slug":"band","hook":["DANCING PLAGUE 1518:","*THE CURE WAS MORE MUSIC*"],"intro":"In 1518, hundreds of people in Strasbourg could not stop dancing. This was the city's cure.","segments":[[round(b9['start']-.05,2),round(b10['start']+b10['dur']+.15,2)]]}]
json.dump(C,open('/home/claude/gc/cuts.json','w'),indent=1); print(C)
