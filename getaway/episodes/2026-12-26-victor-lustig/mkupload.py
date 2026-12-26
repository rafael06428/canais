import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (documents are reconstructions with invented wording)."
SRC="Sources: Smithsonian Magazine (2012, 2016), The Mob Museum (2025), Otago Daily Times (1935). Full list in the long video."
base=["victor lustig","eiffel tower","con artist","1925","true crime","famous cons","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\n{AI}\n#Shorts #TrueCrime #VictorLustig","tags":tags+base}
U={"stamp":"20261226-victor-lustig","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-26 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-26 18:00","Victor Lustig Was Never Tried for Selling the Eiffel Tower #Shorts",
     "Everyone knows Victor Lustig 'sold' the Eiffel Tower in 1925. No court ever tried that case. What sent him to Alcatraz was a locker key: printing plates and $51,000 in fake bills.",["myth vs record","alcatraz"]),
 cut("cut-hereiam","cuts/hereiam.mp4","2026-12-26 21:00","\"Well, Boys, Here I Am\": Victor Lustig's Last Escape Ends #Shorts",
     "September 1935: Victor Lustig escapes a New York federal jail on a rope of bed sheets. 27 days later, agents find him in Pittsburgh, scar hidden under tape. His reported words: \"Well, boys, here I am.\"",["escape","pittsburgh"]),
 cut("cut-cert","cuts/cert.mp4","2026-12-27 09:00","Victor Lustig's Death Certificate: \"Apprentice Salesman\" #Shorts",
     "The man famous for selling the Eiffel Tower died a federal prisoner in 1947. Under occupation, his death certificate reportedly says: apprentice salesman.",["death certificate","alcatraz"]),
 cut("cut-pov","cuts/pov.mp4","2026-12-27 12:00","Victor Lustig POV: You're Invited to Buy the Eiffel Tower #Shorts",
     "Paris, 1925, as the story is told: a letter on ministry paper invites you to bid on 7,000 tons of Eiffel Tower iron. Then the official hints he is badly paid.",["pov","paris"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
