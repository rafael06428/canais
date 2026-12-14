import json
K = '#1a1a1a'
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
LOOK = {"coat": "#1f2f4f", "cap": None, "scarf": None, "hat": "peak", "hatc": "#1f2f4f", "tie": "#111111"}
YOU = lambda **k: dict({"k": "p", "role": "you", "look": LOOK, "x": 520, "y": 650, "s": 1.1, "face": "calm", "pose": "idle"}, **k)
B = ["AUG 13, 1963", "BUCKINGHAMSHIRE"]
NOTES = ''.join(f'<rect x="{560 + i * 46}" y="{438 - (i % 2) * 6}" width="40" height="18" fill="#b9d7a6" stroke="{K}" stroke-width="2" transform="rotate({-8 + i * 5} {580 + i * 46} 446)"/>' for i in range(5))
BOARD = {"k": "raw", "svg": f'<g transform="translate(120,0)"><path d="M490 470 L790 470 L750 426 L530 426 Z" fill="#cfe3c8" stroke="{K}" stroke-width="4"/><path d="M506 462 L774 462 L740 432 L540 432 Z" fill="none" stroke="#b8322a" stroke-width="6" stroke-dasharray="14 10"/>' + NOTES + '</g>'}
TABLE = {"k": "table", "x": 760, "y": 470, "w": 380}
FARM = {"k": "raw", "svg": f'<path d="M820 600 V430 L930 360 L1040 430 V600 Z" fill="#d9cdb0" stroke="{K}" stroke-width="4"/><path d="M806 436 L930 350 L1054 436" fill="none" stroke="#6d4628" stroke-width="14" stroke-linecap="round"/><rect x="852" y="460" width="44" height="44" fill="#2a2c30" stroke="{K}" stroke-width="3"/><rect x="960" y="460" width="44" height="44" fill="#2a2c30" stroke="{K}" stroke-width="3"/><rect x="908" y="530" width="44" height="70" fill="#6d4628" stroke="{K}" stroke-width="3"/>'}
SACKS = {"k": "raw", "svg": ''.join(f'<path d="M{560 + i * 120} 600 Q{550 + i * 120} 520 {576 + i * 120} 490 L{640 + i * 120} 490 Q{666 + i * 120} 520 {656 + i * 120} 600 Z" fill="#c8b48a" stroke="{K}" stroke-width="4"/><rect x="{590 + i * 120}" y="535" width="36" height="22" fill="#b8322a"/>' for i in range(3))}
TRUCK = {"k": "raw", "svg": f'<rect x="660" y="470" width="260" height="120" rx="8" fill="#4b5d3a" stroke="{K}" stroke-width="4"/><path d="M920 510 H990 L1030 556 V590 H920 Z" fill="#d9b44a" stroke="{K}" stroke-width="4"/>' + ''.join(f'<circle cx="{x}" cy="600" r="26" fill="#2a2a2e" stroke="{K}" stroke-width="4"/>' for x in (710, 860, 980))}
blocks = [
 {"text": "a Monopoly board. They played it with real money.", "prompt": None,
  "v": V("room", [TABLE, BOARD, YOU(x=560, face="shock", pose="armsup"), {"k": "text", "text": "REAL MONEY", "fs": 44, "y": 180, "c": "#ff6a4a", "at": 0}], wall="#b9a27a", time="day", badge=B, focus=720)},
 {"text": "POV: It's August 13, 1963. You're a police officer in Buckinghamshire. Five days ago, a gang robbed a mail train of two and a half million pounds.", "prompt": None,
  "v": V("fields", [{"k": "train", "x": 300, "y": 470, "s": .55, "n": 3, "dx": 500, "dxDur": 8}, YOU(x=560, pose="walk", dx=120, dxDur=8), {"k": "text", "text": "£2.6 MILLION", "fs": 44, "y": 170, "c": "#ff6a4a", "at": 6.2}], time="day", badge=B, focus=600)},
 {"text": "A local herdsman tells you something odd is going on at a lonely farm up the lane.", "prompt": None,
  "v": V("fields", [{"k": "p", "role": "townsman", "look": {"hat": "brim", "hatc": "#5a4632", "wig": None}, "x": 720, "y": 650, "s": 1.05, "face": "worry", "pose": "point", "flip": True}, YOU(x=500, face="look")], time="day", bubble={"text": "Up that lane...", "x": 700, "y": 260, "at": 1.4, "tail": "right"}, focus=610)},
 {"text": "You drive up to Leatherslade Farm. You knock. Nobody answers. The gang is gone.", "prompt": None,
  "v": V("fields", [FARM, {"k": "car", "x": 300, "y": 640, "s": .8, "c": "#1a1a1a"}, YOU(x=660, pose="walk", dx=110, dxDur=3, face="look")], time="day", bubble={"text": "Hello?", "x": 700, "y": 270, "at": 1.9, "tail": "left"}, focus=780)},
 {"text": "Down in the cellar, you find empty mailbags. Bank wrappers. Food for weeks.", "prompt": None,
  "v": V("cellar", [SACKS, YOU(x=400, face="worry", pose="hold"), {"k": "lantern", "x": 460, "y": 520}, {"k": "text", "text": "MAILBAGS", "fs": 40, "y": 170, "c": "#e8eef2", "at": 2.1}, {"k": "text", "text": "WRAPPERS", "fs": 40, "y": 240, "c": "#e8eef2", "at": 3.1}, {"k": "text", "text": "FOOD", "fs": 40, "y": 310, "c": "#ff6a4a", "at": 3.9}], focus=600)},
 {"text": "Out in the yard, an old army truck, and two Land Rovers.", "prompt": None,
  "v": V("fields", [TRUCK, {"k": "car", "x": 360, "y": 640, "s": .75, "c": "#5d7a5a"}, YOU(x=560, face="shock", pose="idle"), {"k": "text", "text": "ARMY TRUCK", "fs": 42, "y": 170, "c": "#e8eef2", "at": 1.2}], time="day", focus=700)},
 {"text": "And inside, they've left you a gift. Their fingerprints are all over", "prompt": None,
  "v": V("room", [TABLE, BOARD, YOU(x=560, face="look", pose="point")], wall="#b9a27a", time="day", bubble={"text": "Fingerprints!", "x": 560, "y": 250, "at": 2.2, "tail": "left"}, focus=720)},
]
EP = {"slug": "train-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "THE HIDEOUT", "footer": "Full story: The Great Train Robbery", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
