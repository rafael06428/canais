import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
CH=[(0,'Intro'),(3,'The money building, 1948'),(4,"What Pino noticed"),(5,'Eleven men'),(6,'Watching from the rooftops'),(7,'Copying the locks'),(8,'The alarm plans'),(9,'Five false starts'),(10,'January 17, 1950'),(12,'Inside the money room'),(13,'$2.7 million in 20 minutes'),(14,'One cap left behind'),(16,'"An inside job"'),(17,'Hundreds of dead ends'),(18,'The truck in Stoughton'),(19,'The six-year pact'),(20,"O'Keefe's missing share"),(22,"O'Keefe talks"),(23,'Five days to spare'),(25,'The verdict'),(26,'Where did the money go?'),(27,'The cooler in the wall'),(28,'$1.15 million never found'),(30,'The twist')]
def ts(x): x=int(x); return f"{x//60}:{x%60:02d}"
chap="\n".join(f"{ts(V[i]['start'] if i else 0)} {n}" for i,n in CH)
desc=f"""Boston, January 17, 1950: seven masked men open every door of the Brink's money room with keys they copied, and walk out with $2.775 million in about 20 minutes.
The FBI solved the case five days before the deadline. But of the $1.2 million in cash, more than $1.1 million was never found.

{chap}

The eight men tried in 1956 were convicted; all of the gang members are long dead. Accounts disagree on how much of the loot was recovered (a 2007 FBI article says "more than half the money was recovered"; the FBI's detailed case history says more than $1,150,000 in currency was never accounted for). Stories of money hidden in Minnesota are unproven rumors.

Sources:
- FBI, Famous Cases: "The Brink's Robbery" (case history; archived copy of the fbi.gov page): https://corpora.tika.apache.org/base/docs/govdocs1/127/127890.html
- FBI, "Brink's Robbery Cap" (Artifact of the Month, January 2020): https://www.fbi.gov/history/artifacts/brinks-robbery-cap
- FBI, "A Byte Out of History: The Brink's Robbery" (2007): https://archives.fbi.gov/archives/news/stories/2007/february/brinks_020907
- Smithsonian Magazine, "On This Day in 1950, Thieves Stole Millions in a Famous Robbery That Took Years for the Police to Solve": https://www.smithsonianmag.com/smart-news/on-this-day-in-1950-thieves-stole-millions-in-a-famous-robbery-that-took-years-for-the-police-to-solve-180985843/
- History.com, "Brink's armored car depot robbed in Boston": https://www.history.com/this-day-in-history/january-17/brinks-armored-car-depot-robbery-boston-1950
- Boston Magazine, "Throwback Thursday: The Brink's Armored Car Robbery" (2018): https://bostonmagazine.com/2018/01/18/brinks-robbery-tbt
- Wikipedia, "Great Brink's Robbery" (used as a map to the sources above): https://en.wikipedia.org/wiki/Great_Brink%27s_Robbery

The robbers, the building, the cap, the documents and the map are invented drawings and reconstructions made with code; no photos of real people, no film clips and no company logos are used.
Narration and visuals were made with AI voice and code-generated animation.

#TrueCrime #BrinksRobbery #Heist"""
M={"title":"Brink's Robbery 1950: The $1.1 Million That Was Never Found","description":desc,
"tags":["brinks robbery","great brinks robbery","brink's job","1950 boston robbery","specs o'keefe","famous heists","true crime","unsolved money","heist documentary","fbi famous cases","boston history","crime of the century","statute of limitations"],
"thumb_lines":["$1.1 MILLION","NEVER FOUND","BRINK'S ROBBERY · BOSTON 1950"]}
json.dump(M,open('/home/claude/gc/meta.json','w'),indent=1)
print(len(M['title']),len(desc)); print(chap)
