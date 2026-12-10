import json
K = '#1a1a1a'
def POST(x=600, word="CROATOAN", cross=False, s=0.85):
    cr = f'<path d="M0 -205 V-150 M-26 -178 H26" stroke="#c0392b" stroke-width="12" stroke-linecap="round"/>' if cross else ''
    return {"k": "raw", "svg": f'<g transform="translate({x},640) scale({s})" stroke="{K}" stroke-width="4"><rect x="-70" y="-560" width="140" height="560" fill="#6b4a2e"/><rect x="-52" y="-470" width="104" height="400" rx="20" fill="#ecd9ae"/>{cr}<text x="0" y="-330" transform="rotate(-90 0 -330)" text-anchor="middle" dominant-baseline="middle" font-family="Anton" font-size="50" letter-spacing="3" fill="#3a2414" stroke="none">{word}</text></g>'}
PAL = {"k": "raw", "svg": ''.join(f'<path d="M{200 + i * 52} 640 V{330 + (i * 37) % 50} L{226 + i * 52} {300 + (i * 37) % 50} L{252 + i * 52} {330 + (i * 37) % 50} V640Z" fill="{"#8a6440" if i % 2 else "#6e4b2e"}" stroke="{K}" stroke-width="4"/>' for i in range(17))}
GALLEON = {"k": "ship", "x": 640, "y": 470, "s": 0.9, "sails": "set"}
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
YOU = lambda **k: dict({"k": "p", "role": "captain28", "x": 640, "y": 650, "s": 1.15, "face": "calm", "pose": "idle"}, **k)
blocks = [
 {"text": "but there is no cross.", "prompt": None, "v": V("sands", [POST(600), YOU(x=760, face="look", flip=True), {"k": "text", "text": "NO CROSS", "fs": 46, "y": 140, "c": "#ff6a4a", "at": 0}], time="day", badge=["AUG 18, 1590", "ROANOKE ISLAND"], focus=640)},
 {"text": "POV: It's 1590. You're John White, governor of the Lost Colony, and you've been gone for three years.", "prompt": None,
  "v": V("sea", [GALLEON, {"k": "count", "to": 3, "post": " YEARS", "at": 4.6, "dur": 1.0, "y": 150, "fs": 46}], time="dawn", badge=["AUGUST 1590", "OFF ROANOKE"], focus=640)},
 {"text": "Your daughter and your baby granddaughter are on that island. You promised you'd be back in months.", "prompt": None,
  "v": V("sands", [YOU(face="worry", pose="walk")], time="day", bubble={"text": "Eleanor?", "x": 760, "y": 300, "at": 2.6, "tail": "left"}, focus=640)},
 {"text": "The houses are gone. In their place, a wall of tree trunks. And total silence.", "prompt": None,
  "v": V("sands", [PAL, YOU(x=640, face="shock", s=1.0), {"k": "text", "text": "SILENCE", "fs": 46, "y": 150, "c": "#ffffff", "at": 4.0}], time="day", focus=640)},
 {"text": "On the gatepost, someone carved one word: CROATOAN.", "prompt": None,
  "v": V("sands", [POST(600), YOU(x=760, face="shock", pose="point", flip=True)], time="day", bubble={"text": "CROATOAN?", "x": 800, "y": 250, "at": 2.4, "tail": "left"}, focus=640)},
 {"text": "Before you left, you all agreed: if they were in danger, they'd carve a cross above it. So you look, again and again,", "prompt": None,
  "v": V("sands", [POST(600, cross=False), YOU(x=760, face="worry", flip=True), {"k": "text", "text": "CROSS = DANGER", "fs": 44, "y": 140, "c": "#ff6a4a", "at": 2.4}], time="day", focus=640)},
]
EP = {"slug": "roanoke-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "NO CROSS", "footer": "Full story: The Lost Colony of Roanoke", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
