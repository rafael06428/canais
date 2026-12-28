# Standalone Short for 2026-12-28 (analyst 12-27 rule 2: famous anchor + absurd fact, calendar anchor New Year's Eve).
# Sources: Times Square Alliance, "History of New Year's Eve & the Times Square Ball" (fireworks from 1904 banned by the city; 1907 ball of iron and wood,
# 5 ft, 700 lb, one hundred 25-watt bulbs, built by young immigrant metalworker Jacob Starr; time-balls from Greenwich 1833; no ball in 1942-43 dimout);
# Smithsonian Magazine 2024, "The First-Ever Times Square Ball Drop..." (time ball for ships' navigators; iron and wood, 700 lb, 100 bulbs; 1942-43 not held).
import math
def BALL(lit=True):
    o = '<circle r="150" fill="#8a6a44" stroke="#1a1a1a" stroke-width="6"/>'
    o += '<path d="M-150 0 L150 0 M0 -150 L0 150 M-106 -106 L106 106 M106 -106 L-106 106" stroke="#5a4028" stroke-width="5"/><ellipse rx="150" ry="60" fill="none" stroke="#5a4028" stroke-width="5"/><ellipse rx="60" ry="150" fill="none" stroke="#5a4028" stroke-width="5"/>'
    for i in range(40):
        a = i * 2.399; r = 135 * math.sqrt((i + .5) / 40)
        x, y = r * math.cos(a), r * math.sin(a)
        o += (f'<circle cx="{x:.0f}" cy="{y:.0f}" r="22" fill="#ffd86a" opacity=".35"/>' if lit else '') + f'<circle cx="{x:.0f}" cy="{y:.0f}" r="9" fill="{"#fff3c0" if lit else "#c8c0a0"}" stroke="#1a1a1a" stroke-width="2"/>'
    return o
def TOWER(ball_y=None, lit=True, dark=False):
    w = "#1e2230" if dark else "#c9b48a"
    o = f'<path d="M520 760 L540 120 L740 120 L760 760Z" fill="{w}" stroke="#1a1a1a" stroke-width="6"/><path d="M540 120 L560 80 L720 80 L740 120Z" fill="{w}" stroke="#1a1a1a" stroke-width="6"/>'
    for r in range(14):
        for c in range(5):
            on = (not dark) and ((r * 7 + c * 3) % 5 != 0)
            o += f'<rect x="{556 + c * 36}" y="{150 + r * 42}" width="20" height="26" fill="{"#ffd86a" if on else "#2a2e3a"}" stroke="#1a1a1a" stroke-width="2"/>'
    o += '<path d="M640 80 L640 -20" stroke="#5a5a60" stroke-width="10"/>'
    if ball_y is not None: o += f'<g transform="translate(640,{ball_y}) scale(.22)">{BALL(lit)}</g>'
    return o
def BURSTS():
    o = ''
    for cx, cy, c in ((300, 160, "#e8c14a"), (980, 140, "#c8382a"), (420, 300, "#7ad08a"), (880, 290, "#9fd4ef")):
        o += ''.join(f'<path d="M{cx} {cy} L{cx + 70 * math.cos(k * .524):.0f} {cy + 70 * math.sin(k * .524):.0f}" stroke="{c}" stroke-width="6" stroke-linecap="round"/>' for k in range(12))
    return o
NOFIRE = '<g stroke="#b8322a" stroke-width="16" fill="none"><circle r="150"/><path d="M-106 -106 L106 106"/></g>'
TIMEBALL = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-90" y="-40" width="180" height="140" fill="#b88a5a"/><path d="M-110 -40 L0 -110 L110 -40Z" fill="#7a4a2a"/>'
            '<path d="M0 -110 L0 -330" stroke-width="9"/><circle cx="0" cy="-300" r="40" fill="#c8382a"/></g>')
STARR = mk("modern", {"coat": "#5a4636", "hair": "#2a2018", "cap": "knit", "capc": "#3a3a3e"})
OCHS = mk("gent", {"coat": "#2a2a30", "hatc": "#1a1a1e"})
CROWD = lambda: [P(r, x, 700, .8, face="happy", pose=p, look=lk) for r, x, p, lk in (("gent", 150, "cheer", {}), ("date", 330, "wave", {}), ("gent2", 950, "cheer", {}), ("woman42", 1130, "wave", {}))]

ST1 = {"label": "THE BALL", "footer": FS, "rate": "+8%",
 "title": "New York Couldn't Have Fireworks, So It Dropped a 700-Pound Ball #Shorts",
 "description": "New Year's Eve, 1907: after the city stopped the rooftop fireworks, the New York Times lowered a 700-pound ball of iron, wood and 100 light bulbs down a pole at midnight. The Times Square ball drop was born.\n\nToday's full episode: 133 days alone on a raft, 1942: {LONG_URL}" + TAIL + "\n\n#NewYearsEve #TimesSquare #History #Shorts" + SUB,
 "blocks": [
  B("a 700-pound ball of light bulbs.", v=PLAIN([R(BALL(), 640, 400, 1.15), SO("700 LBS", y=150, fs=54)], "#141a2a", focus=640)),
  B("1904. The New York Times opens its tower in Times Square, with fireworks from the roof.",
    v=V("plain", [R(BURSTS(), 0, 0, 1), R(TOWER(), 0, 0, 1)] + CROWD(), color="#141a2a", badge=["DEC 31, 1904", "TIMES SQUARE"], focus=640)),
  B("Then the city stops the fireworks. So the owner, Adolph Ochs, needs a new trick.",
    v=PLAIN([R(NOFIRE, 640, 340, .8), OCHS(780, 660, .8, face="worry")], "#1e2230", focus=680)),
  B("He borrows a sailors' idea: time balls, dropped from towers so ships knew the exact time.",
    v=SEA([I("ship", x=760, y=500, s=.3, sails="furled"), R(TIMEBALL, 560, 470, .9)], time="day", focus=640)),
  B("Metalworker Jacob Starr builds one, iron and wood, with a hundred light bulbs.",
    v=PLAIN([R(BALL(False), 640, 330, .8), T("IRON + WOOD", fs=44, y=560, at=1.2, c="#e8c14a")], "#2a2f3a", focus=640)),
  B("At midnight, 1907, it slides down a pole, and the crowd cheers.",
    v=V("plain", [R(TOWER(ball_y=60), 0, 0, 1), T("1908", fs=70, y=575, at=1.5, c="#e8c14a")] + CROWD(), color="#141a2a", badge=["DEC 31, 1907", "MIDNIGHT"], focus=640)),
  B("Ever since, except two wartime years, the world watches New York drop", None)]}
