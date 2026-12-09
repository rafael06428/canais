import json
K = '#1a1a1a'
CHART = {"k": "raw", "svg": f'<g stroke="{K}" stroke-width="4"><rect x="460" y="80" width="360" height="300" fill="#dfe9ee"/><text x="640" y="118" text-anchor="middle" font-size="22" font-weight="bold" fill="#2a3a4a" stroke="none">CENTRAL PACIFIC</text><circle cx="600" cy="220" r="9" fill="#e8c14a"/><text x="616" y="214" font-size="18" fill="#2a3a4a" stroke="none">HOWLAND</text><circle cx="690" cy="330" r="7" fill="#b8322a"/></g>'}
def SHIP(x=640, y=470, s=1.0, smoke=True):
    sm = ''.join(f'<circle cx="{40 + i * 26}" cy="{-150 - i * 60}" r="{30 + i * 12}" fill="#2b2b2b" opacity="{.85 - i * .12}" stroke="none"/>' for i in range(5)) if smoke else ''
    return {"k": "raw", "svg": f'<g transform="translate({x},{y}) scale({s})" stroke="{K}" stroke-width="5">{sm}<path d="M-260 0 L260 0 L220 70 L-230 70Z" fill="#f3efe6"/><rect x="-120" y="-70" width="170" height="70" fill="#f3efe6"/><rect x="-80" y="-110" width="90" height="40" fill="#f3efe6"/><rect x="20" y="-150" width="40" height="80" fill="#2a2a2a"/><path d="M-220 30 L210 30" stroke="#b8322a" stroke-width="10"/><line x1="-40" y1="-110" x2="-40" y2="-200"/></g>'}
ISL = {"k": "raw", "svg": f'<g stroke="{K}" stroke-width="4"><ellipse cx="770" cy="452" rx="60" ry="9" fill="#e8d8a6"/></g>'}
def V(bg, items, **kw): d = {"bg": bg, "items": items, "focus": kw.pop("focus", 640)}; d.update(kw); return d
YOU = lambda **k: dict({"k": "p", "role": "radio45b", "x": 640, "y": 640, "s": 1.25, "face": "calm", "pose": "sit"}, **k)
blocks = [
 {"text": "and nobody ever answers.", "prompt": None, "v": V("radio", [CHART, YOU(face="sad"), {"k": "text", "text": "NO ANSWER", "fs": 40, "y": 205, "c": "#ff6a4a", "at": 0}], badge=["JULY 2, 1937", "USCGC ITASCA"], bubble={"text": "KHAQQ?", "x": 760, "y": 300, "at": 0.0, "tail": "left"})},
 {"text": "POV: July 2, 1937. You're the radio operator on a Coast Guard ship off Howland Island, waiting for Amelia Earhart.", "prompt": None,
  "v": V("sea", [ISL, SHIP(600, 500, 0.6, False), {"k": "text", "text": "JULY 2, 1937", "fs": 40, "y": 150, "c": "#ffffff", "at": 1.0}], time="dawn", horizon=440, badge=["JULY 2, 1937", "HOWLAND ISLAND"], focus=600)},
 {"text": "At 7:42 in the morning, her voice comes in loud. We must be on you, but cannot see you. Gas is running low.", "prompt": None,
  "v": V("radio", [CHART, YOU(face="shock"), {"k": "text", "text": "GAS LOW", "fs": 46, "y": 205, "c": "#ff6a4a", "at": 6.2}], badge=["7:42 AM", None], bubble={"text": "Must be on you!", "x": 790, "y": 300, "at": 3.6, "tail": "left"})},
 {"text": "You call back. The ship pours black smoke into the sky. Everyone scans the horizon. No plane.", "prompt": None,
  "v": V("sea", [ISL, SHIP(610, 500, 0.55, True), {"k": "p", "role": "sailor42", "x": 760, "y": 660, "s": 0.95, "face": "worry", "pose": "point", "flip": True}, {"k": "text", "text": "NO PLANE", "fs": 46, "y": 150, "c": "#ff6a4a", "at": 5.6}], time="day", horizon=440, focus=760)},
 {"text": "At 8:43: We are on the line one five seven, three three seven. Running on line north and south.", "prompt": None,
  "v": V("radio", [CHART, YOU(face="worry", pose="write"), {"k": "text", "text": "157 / 337", "fs": 46, "y": 205, "c": "#ffd21f", "at": 2.2}], badge=["8:43 AM", None], bubble={"text": "North and south", "x": 780, "y": 320, "at": 5.2, "tail": "left"})},
 {"text": "Then, only static. Nearly ninety years on, she's still missing. And you keep calling her call sign, again and again,", "prompt": None,
  "v": V("radio", [CHART, YOU(face="sad"), {"k": "count", "to": 89, "post": " YEARS", "at": 1.8, "dur": 1.2, "y": 205, "fs": 46}], badge=["8:44 AM", None], bubble={"text": "KHAQQ...", "x": 760, "y": 300, "at": 4.9, "tail": "left"})},
]
EP = {"slug": "earhart-pov", "title": "The Getaway Case", "voice": "en-US-AndrewMultilingualNeural", "chapters": [], "style": "cartoon",
      "shorts": [{"label": "LAST CALL", "footer": "Full story: Amelia Earhart's last flight", "standalone": True, "style": "cartoon", "rate": "+10%", "blocks": blocks}]}
json.dump(EP, open("episode.json", "w"), indent=1)
json.dump({"dur": 1.0, "blocks": []}, open("voice.json", "w"))
print(sum(len(b["text"].split()) for b in blocks))
