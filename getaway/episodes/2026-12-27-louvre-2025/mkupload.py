import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (jewels, buildings and documents are invented drawings and reconstructions)."
SRC="Sources: AP (Oct-Nov 2025), RNZ (Oct-Nov 2025), French Senate report via ASIS (Dec 2025), AFP (Oct 2026). Nobody has been convicted; suspects are presumed innocent. Full list in the long video."
base=["louvre heist","louvre jewels","crown jewels","paris","true crime","famous heists","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\n{AI}\n#Shorts #TrueCrime #LouvreHeist","tags":tags+base}
U={"stamp":"20261227-louvre-2025","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-27 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-27 18:00","Louvre Jewel Thieves Weren't Masterminds: They Dropped the Crown #Shorts",
     "The 2025 Louvre heist looked like a movie: 8 minutes, a moving truck, $102 million in crown jewels. The record: they dropped the empress's crown, left their tools behind, and suspects were arrested within days. The jewels are still missing.",["myth vs record","empress crown"]),
 cut("cut-giveback","cuts/giveback.mp4","2026-12-27 21:00","Louvre Heist Prosecutor: \"There's Still Time to Give Them Back\" #Shorts",
     "The Paris prosecutor on the stolen Louvre crown jewels: \"These jewels are now, of course, unsellable... There's still time to give them back.\" More than a year later, nobody has.",["prosecutor","stolen jewels"]),
 cut("cut-pass","cuts/pass.mp4","2026-12-28 09:00","Louvre's Video Password Was Once Reportedly \"LOUVRE\" #Shorts",
     "A 2014 security audit, reported by a French newspaper, found the Louvre's surveillance server password was simply \"LOUVRE\". In 2019 a review warned a balcony could be reached by ladder. In 2025, thieves reached it with a basket lift.",["security","password"]),
 cut("cut-where","cuts/where.mp4","2026-12-28 12:00","Louvre Crown Jewels: Where Are They Now? #Shorts",
     "Eight pieces of the French crown jewels, stolen from the Louvre in October 2025, were last seen on video in a lock-up garage north of Paris, according to investigators. Searches found nothing. Hidden, or already cut into stones?",["open question","missing jewels"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
