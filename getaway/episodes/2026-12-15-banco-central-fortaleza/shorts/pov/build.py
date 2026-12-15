import json
K = '#1a1a1a'
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
LOOK = {"coat": "#1c2b44", "cap": None, "scarf": None, "hat": "peak", "hatc": "#1c2b44", "tie": None}
YOU = lambda **k: dict({"k": "p", "role": "you", "look": LOOK, "x": 600, "y": 640, "s": 1.1, "face": "calm", "pose": "idle"}, **k)
B = ["AUG 8, 2005", "FORTALEZA"]
GRASS = {"k": "raw", "svg": ''.join(f'<rect x="{650 + i * 90}" y="{470 + (i % 2) * 20}" width="70" height="{150 - (i % 2) * 20}" rx="30" fill="#3e8e41" stroke="{K}" stroke-width="4"/><ellipse cx="{685 + i * 90}" cy="{474 + (i % 2) * 20}" rx="35" ry="12" fill="#2e6b31" stroke="{K}" stroke-width="3"/>' for i in range(3)) +
         f'<rect x="420" y="250" width="380" height="64" rx="8" fill="#1f6f3a" stroke="{K}" stroke-width="4"/><text x="610" y="293" text-anchor="middle" font-family="Anton" font-size="32" fill="#e8eef2">PS GRAMA SINTÉTICA</text>'}
HOLE_SHOP = {"k": "raw", "svg": f'<ellipse cx="430" cy="650" rx="80" ry="20" fill="#120c08" stroke="{K}" stroke-width="4"/>'}
VAULT = {"k": "raw", "svg": ''.join(f'<rect x="{440 + c * 130}" y="{250 + r * 110}" width="110" height="90" fill="#8fa3b3" stroke="{K}" stroke-width="4"/><rect x="{455 + c * 130}" y="{265 + r * 110}" width="80" height="60" fill="#5d7486"/>' for r in range(3) for c in range(3)) +
         f'<ellipse cx="790" cy="640" rx="110" ry="30" fill="#120c08" stroke="#ff6a4a" stroke-width="6"/><path d="M690 640 l-16 -12 M890 640 l18 -10 M760 612 l-6 -16 M830 612 l8 -14" stroke="#8fa3b3" stroke-width="8" stroke-linecap="round"/>'}
TUN = {"k": "raw", "svg": f'<rect x="0" y="0" width="1280" height="720" fill="#2a1f16"/><rect x="0" y="300" width="1280" height="360" fill="#120c08"/>' +
       ''.join(f'<rect x="{x}" y="296" width="22" height="368" fill="#c98a4b" stroke="{K}" stroke-width="3"/>' for x in range(40, 1280, 180)) +
       f'<rect x="0" y="290" width="1280" height="16" fill="#c98a4b" stroke="{K}" stroke-width="3"/><rect x="0" y="652" width="1280" height="16" fill="#c98a4b" stroke="{K}" stroke-width="3"/>' +
       ''.join(f'<circle cx="{x}" cy="330" r="10" fill="#ffd36b"/><circle cx="{x}" cy="330" r="34" fill="#ffd36b" opacity=".18"/>' for x in range(130, 1280, 180))}
HOUSE = {"k": "raw", "svg": '<g transform="translate(-140,0)">' + ''.join(f'<rect x="{760 + (i % 4) * 92}" y="{560 - (i // 4) * 50}" width="88" height="48" rx="12" fill="#b59b72" stroke="{K}" stroke-width="3"/>' for i in range(8)) +
         f'<rect x="740" y="420" width="400" height="230" fill="#e8e1d0" opacity=".55" stroke="{K}" stroke-width="3" stroke-dasharray="12 8"/>' +
         ''.join(f'<ellipse cx="{x}" cy="660" rx="70" ry="10" fill="#f4f1ea"/>' for x in (200, 420, 640)) + '</g>'}
blocks = [
 {"text": "a shop that sells fake grass.", "prompt": None,
  "v": V("room", [GRASS, HOLE_SHOP, YOU(x=500, face="shock", pose="armsup"), {"k": "text", "text": "FAKE GRASS", "fs": 44, "y": 180, "c": "#ff6a4a", "at": 0}], wall="#d9cdb0", winX=120, time="day", badge=B, focus=620)},
 {"text": "POV: It's Monday, August 8, 2005. You're a police officer in Fortaleza, Brazil. Over the weekend, someone emptied the central bank's vault.", "prompt": None,
  "v": V("beach", [YOU(x=560, pose="walk", dx=120, dxDur=8), {"k": "text", "text": "VAULT EMPTY", "fs": 42, "y": 170, "c": "#ff6a4a", "at": 6.6}], time="day", badge=B, focus=620)},
 {"text": "There's a hole in the vault floor. No alarm went off.", "prompt": None,
  "v": V("room", [VAULT, YOU(x=620, face="shock", pose="point")], wall="#6b7780", winX=2000, time="day", bubble={"text": "No alarm?", "x": 640, "y": 250, "at": 2.0, "tail": "left"}, focus=720)},
 {"text": "You climb down. It's a tunnel, lined with wood, with lights along the ceiling.", "prompt": None,
  "v": V("plain", [TUN, YOU(x=600, y=650, s=.95, face="worry", pose="kneel")], color="#2a1f16", focus=620)},
 {"text": "You crawl for about fifty minutes. Seventy eight meters.", "prompt": None,
  "v": V("plain", [TUN, YOU(x=520, y=650, s=.95, face="worry", pose="kneel", dx=140, dxDur=4), {"k": "count", "to": 78, "pre": "", "post": " M", "at": 2.4, "dur": 1.0, "y": 170}, {"k": "text", "text": "50 MIN", "fs": 40, "y": 240, "c": "#e8eef2", "at": 1.0}], color="#2a1f16", focus=620)},
 {"text": "Then you see light, and climb up into a house across the street. Lime on the floor. Sandbags behind fake walls.", "prompt": None,
  "v": V("room", [HOUSE, YOU(x=560, face="look", pose="idle"), {"k": "text", "text": "SANDBAGS", "fs": 42, "y": 170, "c": "#e8eef2", "at": 4.6}], wall="#cbbd9e", winX=120, time="day", focus=620)},
 {"text": "The thieves are gone, with three and a half tonnes of cash. And the tunnel brought you up inside", "prompt": None,
  "v": V("room", [GRASS, HOLE_SHOP, YOU(x=500, face="worry", pose="idle"), {"k": "text", "text": "3.5 TONNES", "fs": 42, "y": 170, "c": "#ff6a4a", "at": 1.8}], wall="#d9cdb0", winX=120, time="day", focus=620)},
]
EP = {"slug": "bc-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "THE TUNNEL", "footer": "Full story: The Banco Central heist", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1, ensure_ascii=False)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
