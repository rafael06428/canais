import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
def ts(s): s=int(s); return f"{s//60}:{s%60:02d}"
CH=[(0,'Intro'),(3,'The man with 47 names'),(5,'Paris, 1925'),(7,'The forged letters'),(8,'The secret meeting'),(10,'The bribe'),(12,'The legend vs the record'),(13,'Where the story comes from'),(15,'The money box'),(17,'Capone and the Texas sheriff'),(18,'Real counterfeiting'),(20,'The locker key'),(22,'The bed sheet escape'),(24,'"Well, boys, here I am"'),(25,'Alcatraz, prisoner 300'),(27,'"His name was Victor"'),(28,'What the record says'),(29,'The twist')]
chap='\n'.join(f"{ts(V[b]['start']) if b else '0:00'} {t}" for b,t in CH)
SRC="""Sources:
- Smithsonian Magazine, Jeff Maysh (2016), "The Man Who Sold the Eiffel Tower. Twice." (prison records, Alcatraz no. 300, death certificate): https://www.smithsonianmag.com/history/man-who-sold-eiffel-tower-twice-180958370/
- Smithsonian Magazine, Gilbert King (2012), "The Smoothest Con Man That Ever Lived" (1935 arrest, locker, escape): https://www.smithsonianmag.com/history/the-smoothest-con-man-that-ever-lived-29861908/
- The Mob Museum, Christian Cipollini (2025), "The long con of underworld grifter 'Count' Victor Lustig": https://themobmuseum.org/blog/the-long-con-of-underworld-grifter-count-victor-lustig/
- Otago Daily Times, 26 Oct 1935, "Daring drop from gaol" (the bed sheet escape, via Papers Past): https://paperspast.natlib.govt.nz/newspapers/ODT19351026.2.58
- Official Eiffel Tower website, "Who sold the Eiffel Tower?": https://www.toureiffel.paris/en/news/history-and-culture/who-sold-eiffel-tower
- Mental Floss, "Smooth Operator: How Victor Lustig Sold the Eiffel Tower": https://www.mentalfloss.com/article/12809/smooth-operator-how-victor-lustig-sold-eiffel-tower
- Kirkus Reviews, "The Man Who Sold the Eiffel Tower" (1961 book by former Secret Service agent James F. Johnson with Floyd Miller): https://www.kirkusreviews.com/book-reviews/a/neil-hickey-2/the-man-who-sold-the-eiffel-tower
- Futura-Sciences, on the 1935 arrest and Alcatraz records: https://www.futura-sciences.com/en/in-1935-secret-service-agents-in-new-york-arrested-a-con-man-for-printing-fake-100-bills-victor-lustig-the-man-said-to-have-sold-the-eiffel-tower-died-a-federal-prisoner-12-years-later_903283/"""
D=("Victor Lustig is famous for selling the Eiffel Tower to a scrap dealer in 1925, twice. But no French court ever tried that case.\n"
"What put him on Alcatraz was a locker key and $51,000 in fake $100 bills. Here is the legend, step by step, and what the records actually show.\n\n"
+chap+"\n\n"+SRC+"\n\nThe Eiffel Tower sale, the money box sales and the Capone story come from later accounts and are presented as such; the 1935 counterfeiting case, escape and sentence are documented. Letters, documents and the money box are reconstructions drawn by code with invented wording; no photos of real people are used.\n"
"Narration and visuals were made with AI voice and code-generated animation.\n\n#TrueCrime #ConArtist #VictorLustig")
M={"title":"Victor Lustig \"Sold\" the Eiffel Tower. A Locker Key Caught Him","description":D,
"tags":["Victor Lustig","man who sold the Eiffel Tower","Eiffel Tower scam","con artist","famous con men","Count Lustig","Alcatraz","counterfeiting","Secret Service","1925 Paris","money box scam","true crime","history mysteries","famous cons","true story"],
"thumb_lines":["SOLD THE EIFFEL TOWER?","Paris 1925 · Victor Lustig"]}
json.dump(M,open('/home/claude/gc/meta.json','w'),indent=1)
print(len(M['title']),len(D)); print(chap)
