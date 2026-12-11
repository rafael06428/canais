import json
K = '#1a1a1a'
def WALL(x=640, opened=True, n_open=None):
    # wall of safe deposit boxes (9 x 5), many forced open
    s = f'<g transform="translate({x - 300},150)" stroke="{K}" stroke-width="4"><rect x="-10" y="-10" width="620" height="420" fill="#6f7b86"/>'
    for r in range(5):
        for c in range(9):
            i = r * 9 + c; op = opened and (i * 7) % 10 < 7
            bx, by = c * 66 + 4, r * 80 + 4
            s += f'<rect x="{bx}" y="{by}" width="58" height="72" fill="{"#1d232a" if op else "#b9c3cc"}"/>'
            if op: s += f'<rect x="{bx - 14}" y="{by + 4}" width="18" height="64" fill="#c9d2da" transform="rotate(-8 {bx} {by})"/>'
            else: s += f'<circle cx="{bx + 46}" cy="{by + 36}" r="5" fill="{K}"/>'
    return {"k": "raw", "svg": s + '</g>'}
FLOOR = {"k": "raw", "svg": ''.join(f'<rect x="{360 + (i * 97) % 560}" y="{600 + (i * 37) % 70}" width="{40 + (i % 3) * 14}" height="{28 + (i % 2) * 10}" fill="{"#efe6cf" if i % 2 else "#e8e1cf"}" stroke="{K}" stroke-width="3" transform="rotate({(i * 29) % 50 - 25} {380 + (i * 97) % 560} {610 + (i * 37) % 70})"/>' for i in range(16))}
DOOR = {"k": "raw", "svg": f'<g transform="translate(640,360)" stroke="{K}" stroke-width="5"><circle r="230" fill="#7c8893"/><circle r="190" fill="#a9b4bd"/>' + ''.join(f'<circle cx="{round(205 * __import__("math").cos(i * 0.5236), 1)}" cy="{round(205 * __import__("math").sin(i * 0.5236), 1)}" r="9" fill="#4b5560"/>' for i in range(12)) + '<circle r="56" fill="#4b5560"/>' + ''.join(f'<rect x="-8" y="-150" width="16" height="140" rx="8" fill="#eef2f5" transform="rotate({a})"/>' for a in (0, 120, 240)) + '</g>'}
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
YOU = lambda **k: dict({"k": "p", "role": "modern", "look": {"coat": "#2f5d8c"}, "x": 640, "y": 650, "s": 1.15, "face": "calm", "pose": "idle"}, **k)
blocks = [
 {"text": "and more than a hundred of them have been forced open.", "prompt": None,
  "v": V("plain", [WALL(), FLOOR, YOU(x=640, y=700, face="shock", pose="cover"), {"k": "text", "text": "100+ FORCED", "fs": 46, "y": 120, "c": "#ff6a4a", "at": 0}], color="#3a3f47", badge=["FEB 17, 2003", "THE VAULT"], focus=640)},
 {"text": "POV: It's Monday morning, February 17, 2003. You're the caretaker at the Antwerp Diamond Centre, and it's time to open the vault.", "prompt": None,
  "v": V("office", [YOU(pose="walk", face="calm")], badge=["MON, FEB 17, 2003", "ANTWERP"], bubble={"text": "Morning!", "x": 760, "y": 300, "at": 1.2, "tail": "left"}, focus=640)},
 {"text": "Two floors down. A steel door about a foot thick. Nothing looks wrong.", "prompt": None,
  "v": V("plain", [DOOR, YOU(x=640, y=700, face="calm", s=1.0), {"k": "text", "text": "2 FLOORS DOWN", "fs": 34, "y": 120, "c": "#ffffff", "at": 0.3}], color="#3a3f47", focus=640)},
 {"text": "No alarm went off all weekend. You step inside.", "prompt": None,
  "v": V("plain", [WALL(opened=False), YOU(x=640, y=700, face="look", pose="walk")], color="#3a3f47", bubble={"text": "Huh?", "x": 770, "y": 300, "at": 2.0, "tail": "left"}, focus=640)},
 {"text": "The floor is covered in envelopes, papers and empty trays.", "prompt": None,
  "v": V("plain", [WALL(), FLOOR, YOU(x=640, y=700, face="shock", pose="armsup")], color="#3a3f47", fx=["shake"], shakeAt=0.6, focus=640)},
 {"text": "The vault holds one hundred and eighty-nine safe deposit boxes,", "prompt": None,
  "v": V("plain", [WALL(opened=False), YOU(x=640, y=700, face="worry"), {"k": "count", "to": 189, "post": " BOXES", "at": 0.6, "dur": 1.2, "y": 120, "fs": 46}], color="#3a3f47", focus=640)},
]
EP = {"slug": "antwerp-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "100+ FORCED", "footer": "Full story: The Antwerp Diamond Heist", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
