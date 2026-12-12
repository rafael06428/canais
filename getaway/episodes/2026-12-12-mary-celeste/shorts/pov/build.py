import json
K = '#1a1a1a'
PUMP = {"k": "raw", "svg": f'<g stroke="{K}" stroke-width="4"><rect x="680" y="470" width="70" height="170" rx="8" fill="#8a5a34"/><rect x="670" y="460" width="90" height="20" fill="#5a3a22"/><rect x="760" y="610" width="34" height="34" fill="#9aa8b4" transform="rotate(20 777 627)"/></g>'}
ROD = {"k": "raw", "svg": f'<g stroke="{K}" stroke-width="3"><rect x="440" y="680" width="330" height="14" rx="6" fill="#c98a4b"/>' + ''.join(f'<line x1="{460 + i * 30}" y1="680" x2="{460 + i * 30}" y2="{688 if i % 2 else 694}" stroke="{K}"/>' for i in range(10)) + '</g>'}
def BARRELS(x0=570):
    s = f'<g stroke="{K}" stroke-width="4">'
    for i in range(6):
        x, y = x0 + (i % 3) * 110, 520 + (i // 3) * 70
        s += f'<path d="M{x} {y} q-10 40 0 80 q45 12 90 0 q10 -40 0 -80 q-45 -12 -90 0z" fill="#b07a47"/><path d="M{x - 4} {y + 22} q49 10 98 0 M{x - 4} {y + 58} q49 10 98 0" fill="none" stroke="#3c2a1a" stroke-width="6"/>'
    return {"k": "raw", "svg": s + '</g>'}
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
YOU = lambda **k: dict({"k": "p", "role": "you", "x": 560, "y": 650, "s": 1.15, "face": "calm", "pose": "idle"}, **k)
blocks = [
 {"text": "and nobody answers. Not one person is on board.", "prompt": None,
  "v": V("deck", [YOU(x=600, face="shock", pose="armsup"), {"k": "text", "text": "EMPTY SHIP", "fs": 34, "y": 180, "c": "#ff6a4a", "at": 0}], time="grey", badge=["DEC 4, 1872", "MARY CELESTE"], focus=600)},
 {"text": "POV: It's December 4, 1872. You're the first mate of the Dei Gratia, and the ship ahead is sailing all wrong.", "prompt": None,
  "v": V("deck", [{"k": "ship", "x": 760, "y": 430, "s": .35, "sails": "set"}, YOU(x=530, pose="point", face="look")], time="day", badge=["DEC 4, 1872", "ATLANTIC"], bubble={"text": "Drifting!", "x": 560, "y": 260, "at": 3.0, "tail": "left"}, focus=640)},
 {"text": "Nobody is at her wheel. You row across with one sailor and climb aboard the Mary Celeste.", "prompt": None,
  "v": V("sea", [{"k": "ship", "x": 800, "y": 430, "s": .55, "sails": "set"}, {"k": "boat", "x": 520, "y": 600}, YOU(x=480, y=610, s=.8, pose="row"), {"k": "p", "role": "sailor", "x": 580, "y": 610, "s": .8, "pose": "row"}], time="day", focus=640)},
 {"text": "Her only lifeboat is gone. Down in the hold, there's water. About three and a half feet.", "prompt": None,
  "v": V("deck", [YOU(x=560, face="worry"), {"k": "text", "text": "BOAT: GONE", "fs": 36, "y": 175, "c": "#ff6a4a", "at": 0.3}, {"k": "text", "text": "3.5 FT OF WATER", "fs": 30, "y": 235, "c": "#7fd6ff", "at": "@three"}], time="grey", focus=600)},
 {"text": "One pump is in pieces. A sounding rod lies on the deck. Someone was measuring the water.", "prompt": None,
  "v": V("deck", [PUMP, ROD, YOU(x=560, y=640, face="look", pose="kneel")], time="grey", bubble={"text": "Measured?", "x": 640, "y": 300, "at": 3.2, "tail": "left"}, focus=640)},
 {"text": "The cargo is here. The food is here. You shout again,", "prompt": None,
  "v": V("deck", [BARRELS(), YOU(x=480, face="worry", pose="cover")], time="grey", bubble={"text": "HELLO?!", "x": 560, "y": 260, "at": 2.0, "tail": "left"}, focus=600)},
]
EP = {"slug": "mary-celeste-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "NOBODY ABOARD", "footer": "Full story: The Mary Celeste", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
