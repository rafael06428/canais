import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (generic reconstruction, not the real broadcast)."
SRC="Sources: Motherboard/Vice (2013), WTTW News (2017), Chicago Sun-Times (2014), WBUR Endless Thread. Full list in the long video."
base=["max headroom incident","1987","chicago","unsolved mystery","true crime","tv hijack","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\nNobody was ever identified or charged.\n{AI}\n#Shorts #TrueCrime #MaxHeadroom","tags":tags+base}
U={"stamp":"20261225-max-headroom-1987","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-25 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-25 18:00","Max Headroom Hijack Wasn't a Computer Hack #Shorts",
     "Everyone calls the 1987 Max Headroom incident a hack. The record: no computer, no password. The pirate sent a stronger microwave signal to the TV towers, and the receivers locked onto it.",["capture effect","microwave"]),
 cut("cut-roan","cuts/roan.mp4","2026-12-25 21:00","\"So Am I\": Max Headroom Hijack Hits Chicago's Nine O'Clock News #Shorts",
     "November 22, 1987: a masked figure replaces WGN's nine o'clock news in Chicago. When the picture came back, sports anchor Dan Roan said: \"Well, if you're wondering what's happened, so am I.\"",["WGN","Dan Roan"]),
 cut("cut-facts","cuts/facts.mp4","2026-12-26 09:00","Max Headroom Hijack: 5 Facts That Sound Made Up #Shorts",
     "Two Chicago TV stations, one night, one masked pirate, and the FCC and FBI never found a name. Five true facts about the 1987 Max Headroom signal hijacking.",["facts","WTTW"]),
 cut("cut-open","cuts/open.mp4","2026-12-26 12:00","Max Headroom Hijack: Who Was Behind the Mask? #Shorts",
     "In 1987 a masked pirate hijacked two Chicago TV stations. Theories point to an insider or the city's hacker scene, but nothing was ever proven, and since 1992 nobody can be charged.",["open question","FCC"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
