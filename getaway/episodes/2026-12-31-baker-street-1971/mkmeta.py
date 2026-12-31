import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
CH=[(0,'Intro'),(3,'Baker Street, 1971'),(4,'The planner and the Holmes story'),(5,'The inside man'),(6,'Measuring with an umbrella'),(7,'The leather shop'),(8,'The alarms'),(9,'Digging under the Chicken Inn'),(11,'Breaking into the vault'),(13,'The walkie-talkies'),(14,'The radio amateur'),(15,'"Record it"'),(16,'What the tape caught'),(17,'Scotland Yard listens'),(18,'750 banks'),(19,'"Change to the other channel"'),(20,'Police at the locked door'),(21,'Monday morning'),(22,'How much was taken?'),(23,'Caught by a lease'),(24,'The sentences'),(25,'Never caught, never found'),(26,'Legend 1: the D-Notice'),(27,'Legend 2: the royal photos'),(28,'Legend 3: the Sherlock message'),(29,'Files closed until 2071'),(30,'The twist')]
def ts(x): x=int(x); return f"{x//60}:{x%60:02d}"
chap="\n".join(f"{ts(V[i]['start'] if i else 0)} {n}" for i,n in CH)
desc=f"""London, September 1971: a gang tunnels 40 feet from a leather shop into a Lloyds Bank vault on Baker Street, and a radio amateur hears the robbery live on his radio.
Police listened to his tapes all night, checked more than 750 banks, and even stood at the right vault door. They still missed it.

{chap}

Anthony Gavin, Reg Tucker and Thomas Stephens pleaded guilty and Benjamin Wolfe was convicted in January 1973; the other members of the gang were never convicted, so they are not named here. Accounts disagree on details (the haul, the exact quotes on the tape, whether anyone was still inside when police checked the door). The D-Notice, the royal-photos story and the "Let Sherlock Holmes try to solve this" wall message are legends that have never been backed by evidence; we found no record from 1971 of the wall message. The link to the Sherlock Holmes story "The Red-Headed League" is how writers have long told it.

Sources:
- Sky HISTORY, "The Baker Street Robbery": https://www.history.co.uk/articles/the-baker-street-robbery
- Crime Magazine, "The Baker Street Bank Heist" (Robert Walsh, 2013): https://crimemagazine.com/baker-street-bank-heist
- UK Parliament, Hansard written answer, 28 October 1971 ("a Baker Street bank"): https://api.parliament.uk/historic-hansard/written-answers/1971/oct/28/london-stores-robberies
- Camden New Journal, "Policeman tells memories of the 1971 Baker Street bank burglary": https://www.camdennewjournal.co.uk/article/policeman-tells-memories-of-the-1971-baker-street-bank-burglary
- Camden New Journal, "King of Thieves film harks back to 1970s Baker Street bank break-in" (the wall message "sadly untrue"): https://www.camdennewjournal.co.uk/article/king-of-thieves-film-harks-back-to-1970s-baker-street-bank-break-in
- History.com, "Daring bank robbery heists" (Becky Little): https://www.history.com/articles/daring-bank-robbery-heists
- Woman & Home (files sealed until 2071): https://www.womanandhome.com/life/royal-news/was-princess-margaret-the-reason-for-an-armed-bank-robbery-lets-revisit-the-stranger-than-fiction-case-of-the-walkie-talkie-bank-job
- Wikipedia, "Baker Street robbery" (used as a map to the sources above, incl. Duncan Campbell's "Underworld" on the D-Notice): https://en.wikipedia.org/wiki/Baker_Street_robbery

The buildings, people, radio, tape recorder, documents and map are invented drawings and reconstructions made with code; no photos of real people, no film clips and no company logos are used.
Narration and visuals were made with AI voice and code-generated animation.

#TrueCrime #BakerStreetRobbery #Heist"""
M={"title":"Baker Street Robbery 1971: Police Heard It Live and Still Missed It","description":desc,
"tags":["baker street robbery","baker street bank job","walkie talkie robbery","lloyds bank 1971","1971 london heist","the bank job true story","robert rowlands radio ham","sherlock holmes bank robbery","famous heists","true crime","heist documentary","london history","unsolved loot","tunnel heist"],
"thumb_lines":["THEY HEARD IT LIVE","BAKER STREET · LONDON 1971"]}
json.dump(M,open('/home/claude/gc/meta.json','w'),indent=1)
print(len(M['title']),len(desc)); print(chap)
