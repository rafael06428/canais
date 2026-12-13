import json
K = '#1a1a1a'
CUT = {"k": "raw", "svg": f'<path d="M742 520 L756 556 L744 582 L760 610" fill="none" stroke="#b8322a" stroke-width="8" stroke-linecap="round"/>'}
CUTB = {"k": "raw", "svg": f'<path d="M640 330 L672 410 L646 470 L680 560" fill="none" stroke="#b8322a" stroke-width="12" stroke-linecap="round"/>'}
MOUND = {"k": "raw", "svg": f'<path d="M560 640 Q600 540 680 560 Q760 520 830 580 Q880 600 900 640 Z" fill="#f3f6f8" stroke="{K}" stroke-width="4"/>'}
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
YOU = lambda **k: dict({"k": "p", "role": "you", "x": 520, "y": 650, "s": 1.1, "face": "calm", "pose": "idle"}, **k)
B = ["FEB 26, 1959", "URAL MOUNTAINS"]
blocks = [
 {"text": "and it was cut open, from the inside.", "prompt": None,
  "v": V("andes", [{"k": "tent", "x": 760, "y": 640, "s": 1.0}, CUT, YOU(x=470, face="shock", pose="armsup"), {"k": "text", "text": "CUT OPEN", "fs": 40, "y": 180, "c": "#ff6a4a", "at": 0}], time="grey", fx=["snow"], badge=B, focus=620)},
 {"text": "POV: It's February 26, 1959. You're a student volunteer, searching the Ural Mountains for nine missing hikers.", "prompt": None,
  "v": V("andes", [YOU(x=520, pose="walk", dx=180, dxDur=6), {"k": "p", "role": "modern", "x": 400, "y": 650, "s": 1.0, "pose": "walk", "dx": 180, "dxDur": 6}, {"k": "count", "to": 9, "post": " MISSING", "at": 3.5, "dur": 1.2}], time="grey", fx=["snow", "wind"], badge=B, focus=600)},
 {"text": "On a snowy slope, you spot something. A tent, half buried in snow.", "prompt": None,
  "v": V("andes", [{"k": "tent", "x": 730, "y": 640, "s": .9}, MOUND, YOU(x=420, pose="point", face="look")], time="grey", fx=["snow"], bubble={"text": "Over there!", "x": 470, "y": 270, "at": 1.4, "tail": "left"}, focus=600)},
 {"text": "Inside are their boots, their coats, their food. But nobody.", "prompt": None,
  "v": V("black", [YOU(x=420, face="worry", pose="hold"), {"k": "text", "text": "BOOTS", "fs": 40, "y": 170, "c": "#e8eef2", "at": 0.9}, {"k": "text", "text": "COATS", "fs": 40, "y": 240, "c": "#e8eef2", "at": 1.7}, {"k": "text", "text": "FOOD", "fs": 40, "y": 310, "c": "#e8eef2", "at": 2.4}, {"k": "text", "text": "NOBODY", "fs": 44, "y": 400, "c": "#ff6a4a", "at": 3.1}, {"k": "lantern", "x": 700, "y": 520}], color="#3a3228", focus=560)},
 {"text": "Below it, footprints. In socks, in one boot, in bare feet. They lead down toward the forest.", "prompt": None,
  "v": V("maine", [YOU(x=560, face="look", pose="kneel")], time="grey", road=True, prints=[640, 610, 1180, 480], printsAt=0.6, fx=["snow"], bubble={"text": "Bare feet?", "x": 600, "y": 270, "at": 2.6, "tail": "left"}, focus=640)},
 {"text": "You go back to the tent and look closer at the side wall. It wasn't torn by the wind,", "prompt": None,
  "v": V("andes", [{"k": "tent", "x": 660, "y": 660, "s": 1.9}, CUTB, YOU(x=360, face="look", pose="point")], time="grey", fx=["snow"], bubble={"text": "Not wind...", "x": 410, "y": 250, "at": 3.4, "tail": "left"}, focus=560)},
]
EP = {"slug": "dyatlov-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "CUT FROM INSIDE", "footer": "Full story: Dyatlov Pass", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
