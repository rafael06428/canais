import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (dancers, documents, places and the saint's image are invented drawings and reconstructions)."
SRC="Sources: J. Waller, The Lancet (2009); The Public Domain Review (2018); National Geographic; History.com; Popular Science. Full list with links in the long video."
base=["dancing plague","strasbourg 1518","unsolved mysteries","history mystery","dancing mania","true story","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\n{AI}\n#Shorts #UnsolvedMysteries #DancingPlague","tags":tags+base}
U={"stamp":"20261229-dancing-plague-1518","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-29 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-29 18:00","Dancing Plague 1518: Did They Really Dance to Death? #Shorts",
     "The legend: in Strasbourg in 1518, up to 15 dancers a day dropped dead. The record: the city's own papers from that summer describe the dancing, the hired musicians, the drum ban and the trips to a saint's shrine, and mention no deaths. The death toll appears in later chronicles.",["myth vs record","danced to death"]),
 cut("cut-band","cuts/band.mp4","2026-12-29 21:00","Dancing Plague 1518: The City's Cure Was More Music #Shorts",
     "Strasbourg, 1518: hundreds could not stop dancing. Physicians blamed overheated blood, and, according to a later chronicle, the city built stages, opened guild halls and paid musicians so they could dance it out. More people joined.",["dancing mania cure","strange history"]),
 cut("cut-facts","cuts/facts.mp4","2026-12-30 09:00","Dancing Plague 1518: 5 Facts That Sound Made Up #Shorts",
     "Red shoes marked with crosses in holy oil, a city that hired a band as the cure, a ban on drums and tambourines, a woman dancing with no music for days, and 400 dancers in a month (one chronicle's count).",["5 facts","strange history"]),
 cut("cut-ask","cuts/ask.mp4","2026-12-30 12:00","Dancing Plague 1518: Why Couldn't They Stop? Nobody Knows #Shorts",
     "Three theories for the Strasbourg dancing plague of 1518: ergot poisoning (but it causes convulsions, not days of dancing), the belief in a Saint Vitus curse, and mass psychogenic illness. 500 years later, nothing is proven. What's your theory?",["open question","mass hysteria"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
