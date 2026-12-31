import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (people, places, the radio and the documents are invented drawings and reconstructions)."
SRC="Sources: Sky HISTORY; Crime Magazine; UK Parliament Hansard (28 Oct 1971); Camden New Journal; History.com. Full list with links in the long video."
base=["baker street robbery","baker street bank job","walkie talkie robbery","london 1971","famous heists","true crime","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\n{AI}\n#Shorts #TrueCrime #BakerStreetRobbery","tags":tags+base}
U={"stamp":"20261231-baker-street-1971","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-31 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-31 18:00","Baker Street Robbery 1971: The Sherlock Holmes Note Myth #Shorts",
     "London, 1971: the story says the Baker Street robbers wrote \"Let Sherlock Holmes try to solve this\" on the vault wall. A London newspaper looking back called it sadly untrue, and we found no 1971 record of it. What cracked the case was a shop lease signed in one robber's own name.",["myth vs record","sherlock holmes"]),
 cut("cut-tape","cuts/tape.mp4","2026-12-31 21:00","Baker Street Robbery 1971: The Heist Caught on a Radio Tape #Shorts",
     "September 1971: a radio amateur on Wimpole Street picked up the robbers' walkie-talkies and taped them. Scotland Yard detectives listened all night. They could hear the robbery, but not where it was.",["radio ham","walkie talkie"]),
 cut("cut-facts","cuts/facts.mp4","2027-01-01 09:00","Baker Street Robbery 1971: 5 Facts That Sound Made Up #Shorts",
     "A vault measured with an umbrella (as the story goes), a 40-foot tunnel dug only on weekends, a robbery taped live by a radio amateur, police at a locked vault door, and files closed until 2071.",["5 facts","strange history"]),
 cut("cut-ask","cuts/ask.mp4","2027-01-01 12:00","Baker Street Robbery: Why Are the Files Closed Until 2071? #Shorts",
     "268 safe deposit boxes opened, four men convicted, most of the loot never found, and hundreds of pages of records closed at the National Archives until January 2071. Rumors about royal secrets have never been backed by evidence.",["open question","national archives"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
