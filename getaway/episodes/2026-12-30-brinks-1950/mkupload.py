import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (people, places, the cap and the documents are invented drawings and reconstructions)."
SRC="Sources: FBI famous-case history and FBI artifact page; Smithsonian Magazine; History.com; Boston Magazine. Full list with links in the long video."
base=["brinks robbery","great brinks robbery","boston 1950","famous heists","true crime","fbi","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\n{AI}\n#Shorts #TrueCrime #BrinksRobbery","tags":tags+base}
U={"stamp":"20261230-brinks-1950","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-30 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-30 18:00","Brink's Robbery 1950: An Inside Job? The Record Says No #Shorts",
     "Boston, 1950: police said the $2.7 million Brink's robbery was an inside job. When the gang was caught in 1956, not one of the eleven men had ever worked for Brink's. They had copied the locks, one door at a time.",["myth vs record","inside job"]),
 cut("cut-cooler","cuts/cooler.mp4","2026-12-30 21:00","Brink's Robbery 1950: The Cash Hidden in an Office Wall #Shorts",
     "June 1956: a man spent bills at a Baltimore arcade, and some were Brink's money. The trail led FBI agents to a Boston office on Tremont Street, and to a cooler hidden inside a wall with about $57,000.",["hidden money","fbi case"]),
 cut("cut-facts","cuts/facts.mp4","2026-12-31 09:00","Brink's Robbery 1950: 5 Facts That Sound Made Up #Shorts",
     "One chauffeur's cap left behind (the FBI still has it), locks copied one by one, five false starts, an arrest five days before the deadline, and cash hidden in a cooler inside a wall.",["5 facts","strange history"]),
 cut("cut-pov","cuts/pov.mp4","2026-12-31 12:00","POV: You Buzz the Door During the Brink's Robbery (1950) #Shorts",
     "Boston, January 17, 1950: a garage attendant buzzed to get into the Brink's vault area. Nobody answered, so he walked away. On the other side of the door, seven masked men were filling 14 bags. No one was hurt.",["pov","heist"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
