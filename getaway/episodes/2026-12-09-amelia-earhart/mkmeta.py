import json
v=json.load(open('voice.json')); S=[b['start'] for b in v['blocks']]
CH=[(0,'Intro'),(2,'The last flight'),(4,'The plane and the navigator'),(6,'Lae to Howland Island'),(7,'The backup plan'),(8,'Through the night'),(9,'"We must be on you"'),(10,'Unable to get a minimum'),(12,'The last message, 8:43 AM'),(14,'What "the line" means'),(16,'The other end of the line'),(17,'The search'),(18,'The Gardner Island overflight'),(19,'Declared lost'),(20,'Theory 1: crash and sink'),(21,'The 2024 sonar image'),(22,'The 1940 bones'),(24,'The 2018 study'),(25,'The radio calls'),(26,'The 2025 files'),(27,'The 2026 expedition'),(29,'Theory 3: the Marshall Islands'),(30,'What is on the record')]
fmt=lambda s:f"{int(s//60)}:{int(s%60):02d}"
chap=[[fmt(0 if i==0 else S[i]),t] for i,t in CH]
src=[
"U.S. National Archives, \"Radio Log of the Last Communications of Amelia Earhart\": https://www.archives.gov/college-park/highlights/earhart-log",
"TIGHAR Research Bulletin, \"Last Words\" (analysis of the Itasca radio log): https://tighar.org/Projects/Earhart/Archives/Research/Bulletins/49_LastWords/49_LastWords.html",
"TIGHAR, \"We are on the line 157 337\": https://tighar.org/wiki/The_line",
"Naval History and Heritage Command, \"Naval Aviation and the Search for Amelia Earhart\": https://history.navy.mil/content/history/museums/nnam/education/articles/from-the-cockpit--stories-of-naval-aviation/naval-aviation-and-the-search-for-amelia-earhart.html",
"Lt. J.O. Lambrecht, report on the USS Colorado search flights, 1937 (transcription): https://tighar.org/Projects/Earhart/Archives/Documents/Lambrecht's_Report.html",
"National Geographic, Amelia Earhart's last flight: https://www.nationalgeographic.com/history/history-magazine/article/aviator-amelia-earhart-last-flight",
"National Geographic, forensic analysis of the Nikumaroro bones (2018): https://www.nationalgeographic.com/history/article/amelia-earhart-bones-forensic-analysis",
"Smithsonian Magazine, renewed claims that Earhart died as a castaway: https://www.smithsonianmag.com/smart-news/how-photo-amelia-earharts-arms-could-uncover-her-fate-1-180960995/",
"This Day in Aviation, 5 January 1939 (declared legally dead): https://www.thisdayinaviation.com/5-january-1939/",
"NPR, sonar image was a rock formation (2024): https://www.npr.org/2024/11/25/nx-s1-5205033/amelia-earhart-plane-rock-formation",
"FOX 5 NY, National Archives releases Earhart records (2025): https://www.fox5ny.com/news/government-releases-newly-declassified-amelia-earhart-disappearance-records-from-national-archives",
"WFYI, Taraia Object expedition result (October 2026): https://www.wfyi.org/statewide/2026-10-18/amelia-earhart-search-plane-nikumaroro-taraia-object",
]
hook="July 2, 1937: Amelia Earhart's last logged radio message wasn't a cry for help. It was a navigation line: \"We are on the line 157 337.\"\nFollow that line southeast from Howland Island and it reaches Nikumaroro, where bones were found in 1940. Nearly 90 years later, searchers are still working both ends of it."
note="What happened to Amelia Earhart and Fred Noonan has never been proven; the crash-and-sink, castaway and capture ideas are presented as theories, with the evidence for and against each. Radio log entries, documents, maps and places shown are code-drawn reconstructions; no photos of real people and no real logos are used."
ai="Narration and visuals were made with AI voice and code-generated animation."
tags=["amelia earhart","amelia earhart disappearance","fred noonan","howland island","nikumaroro","earhart last words","itasca radio log","unsolved mystery","aviation mystery","true story","1937","lockheed electra","famous disappearances","taraia object","mystery documentary"]
title="Amelia Earhart's Last Words Were a Line on a Map"
desc=hook+"\n\n"+"\n".join(f"{a} {b}" for a,b in chap)+"\n\nSources:\n"+"\n".join("- "+s for s in src)+"\n\n"+note+"\n"+ai+"\n\n#ameliaearhart #unsolvedmystery #truestory"
meta={"title":title,"hook":hook,"sources":src,"note":note,"ai":ai,"hashtags":"#ameliaearhart #unsolvedmystery #truestory","tags":tags,"thumb_lines":["LAST","WORDS:","A LINE"],"chapters":chap,"description":desc}
json.dump(meta,open('meta.json','w'),indent=1,ensure_ascii=False)
SL="Sources: U.S. National Archives (Itasca radio log); U.S. Navy; National Geographic; Smithsonian; NPR; WFYI. Full list in the long video."
AIS="Narration and visuals made with AI voice and code-generated animation."
def sd(h): return h+"\nFull story: {LONG_URL}\n\n"+SL+"\n"+AIS+"\n\n#Shorts #TrueCrime #AmeliaEarhart"
items=[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-09 15:00","title":title,"description":desc,"tags":tags},
 {"key":"cut-myth","file":"cuts/myth.mp4","thumb":None,"srt":None,"publish_at":"2026-12-09 18:00","title":"Amelia Earhart's Last Words Weren't a Mayday #Shorts",
  "description":sd("July 2, 1937: the Coast Guard radio log kept Amelia Earhart's last message. It wasn't a mayday. It was a navigation line, \"157 337\", and it points toward the atoll where bones were found in 1940."),"tags":["amelia earhart","earhart last words","unsolved mystery","aviation mystery","shorts"]},
 {"key":"cut-gaslow","file":"cuts/gaslow.mp4","thumb":None,"srt":None,"publish_at":"2026-12-09 21:00","title":"\"We Must Be on You but Cannot See You\": Earhart #Shorts",
  "description":sd("7:42 AM, July 2, 1937, on the Coast Guard cutter Itasca off Howland Island: Amelia Earhart's voice comes in loud and clear. \"We must be on you, but cannot see you. But gas is running low.\""),"tags":["amelia earhart","itasca radio log","earhart last words","unsolved mystery","shorts"]},
 {"key":"cut-facts","file":"cuts/facts.mp4","thumb":None,"srt":None,"publish_at":"2026-12-10 09:00","title":"5 Amelia Earhart Facts That Sound Made Up #Shorts",
  "description":sd("Her last message was a line on a map; Navy pilots flew over the island where bones turned up in 1940; the bones were measured and then lost; a 2024 sonar \"plane\" was a rock; a 2026 lagoon target was most likely trees. All on the record."),"tags":["amelia earhart","nikumaroro","unsolved mystery","facts","shorts"]},
 {"key":"cut-pov","file":"cuts/pov.mp4","thumb":None,"srt":None,"publish_at":"2026-12-10 12:00","title":"POV: You Hear Amelia Earhart's Last Radio Call #Shorts",
  "description":sd("POV: July 2, 1937. You're the radio operator on the Coast Guard cutter Itasca off Howland Island, waiting for Amelia Earhart. Animated reconstruction based on the Itasca radio log."),"tags":["amelia earhart","pov","itasca","unsolved mystery","shorts"]},
]
json.dump({"stamp":"20261209-amelia-earhart","items":items},open('upload_src.json','w'),indent=1,ensure_ascii=False)
json.dump([{"slug":"gaslow","hook":["\"WE MUST BE","*ON YOU\"*"],"intro":"Amelia Earhart's last hour. The ship waiting for her was listening when this came in.","segments":[[160.45,176.6]]}],open('cuts.json','w'),indent=1)
print(len(desc)); print(desc[:1400])
