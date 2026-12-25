# Standalone Short for 2026-12-25: the night escape before Princeton, 2-3 January 1777. Sources: Wikipedia "Battle of Princeton" (500 men with two cannon kept
# the fires burning and dug with picks and shovels; guns wrapped in heavy cloth by midnight; frozen ground; march in silence by 2 AM); American Battlefield Trust,
# "The Ten Crucial Days: Princeton" (small force kept campfires going and dug entrenchments; on the road by 2 AM; won at Princeton at daybreak);
# Mount Vernon, "10 Facts About the Battle of Princeton" (deceptive campfires along the creek, about 4,500 troops).
REDC = mk("king41", {"coat": "#b8322a", "cuffs": "#f3efe6", "hair": "#d8d0c0", "beard": 0})
FIRES = [I("campfire", x=x, y=y, s=s) for x, y, s in ((180, 640, .8), (470, 610, .7), (760, 640, .9), (1060, 615, .75))]
RAGW = '<g stroke="#1a1a1a" stroke-width="5"><circle cx="20" cy="20" r="66" fill="none" stroke="#c8bca0" stroke-width="22"/><path d="M-30 -20 L60 70 M60 -30 L-20 70" stroke="#a89878" stroke-width="8"/></g>'
DIG = '<g stroke="#1a1a1a" stroke-width="6"><path d="M-80 -120 L40 40" stroke="#8a6a42" stroke-width="12"/><path d="M20 20 L80 0 L60 70Z" fill="#9aa0a8"/><path d="M60 -130 L-40 40" stroke="#8a6a42" stroke-width="12"/><path d="M-60 30 Q-40 80 -10 60 L-20 20Z" fill="#9aa0a8"/></g>'
ST1 = {"label": "CAMPFIRES", "footer": "Follow for a new story every day", "rate": "+6%", "kind": "standalone",
 "title": "They Kept Campfires Burning All Night to Hide an Army Sneaking Away #Shorts",
 "description": "January 2, 1777: Washington's army was trapped against a creek at Trenton with a British army right across from it. That night 500 men stayed behind to keep the fires burning and dig loudly, while everyone else slipped away. Newest full story: {LONG_URL}\n\nAnimated story based on historical accounts (American Battlefield Trust, \"The Ten Crucial Days: Princeton\"; Mount Vernon).\n\n#History #Washington #1777 #Shorts" + SUB,
 "blocks": [B("sneaking away.", v=ROAD(FIRES + [SO("CAMPFIRES", y=170, fs=44)], fx=["snow"], focus=640)),
            B("January 1777. Washington's army is trapped against a creek. A British army is camped right across it.", v=ROAD([WASH(640, 650, 1.2, face="worry")] + FIRES[:1], fx=["snow"], badge=["JAN 2, 1777", "TRENTON"], focus=640)),
            B("The British plan to attack in the morning, and finish the war.", v=ROAD([REDC(520, 650, 1.1, face="happy"), REDC(780, 650, 1.0, face="stern", flip=True, look={"hair": "#6b4a2a"})] + FIRES[2:3], fx=["snow"], focus=640)),
            B("So five hundred men stay behind. They keep the fires burning, and dig loudly all night.", v=ROAD(FIRES + [YOU(620, 660, 1.0, face="stern"), R(DIG, 880, 520, .7)], fx=["snow"], bubble={"text": "KEEP DIGGING!", "x": 620, "y": 150, "at": "@dig"}, focus=640)),
            B("Behind them, the cannons are wrapped in cloth, and the army slips away down a back road, in silence.", v=ROAD([R(GUN(), 640, 600, 1.1), R(RAGW, 660, 600, 1.1), T("SILENCE", fs=60, y=170, at="@silence", c="#f3efe6")], fx=["snow"], focus=640)),
            B("At dawn, they win a battle at Princeton, miles behind the British. Those fires had hidden an entire army", v=ROAD(FIRES, time="dawn", fx=["snow"], focus=640))]}
