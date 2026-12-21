# Standalone Short for 2026-12-21: the note taped to a drill bit that found the 33 Chilean miners (San José mine, Copiapó, 22 August 2010).
# Sources: Live Science, "Chile Mine Collapse: Facts About the Amazing Survival Story"; Al Jazeera, "Trapped miners in Chile are alive" (23 Aug 2010);
# Wikipedia/Wikiwand, "2010 Copiapó mining accident" (8th borehole, 688 m, note text, rescue 12-13 Oct, 69 days, Fénix 2).
# Formulas: analyst 2026-12-20 rule 2 ("[ordinary object] did [impossible job]") + rule 3 (a real note from ordinary people, first person, loops back).
NOTE33 = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-170 -150 L170 -160 L176 150 L-164 158Z" fill="#f6f0dc"/></g>'
          '<g font-weight="900" fill="#c8202a" text-anchor="middle" transform="rotate(-2)"><text y="-80" font-size="44">ESTAMOS BIEN</text><text y="-20" font-size="44">EN EL</text><text y="40" font-size="44">REFUGIO</text><text y="110" font-size="58">LOS 33</text></g>'
          '<rect x="-60" y="-178" width="120" height="34" fill="#d8d4c0" opacity=".85" stroke="#1a1a1a" stroke-width="3" transform="rotate(4)"/>')
BIT = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-26" y="-700" width="52" height="560" fill="#8a929a"/><path d="M-26 -560 L26 -560 M-26 -420 L26 -420 M-26 -280 L26 -280" stroke-width="4"/>'
       '<path d="M-40 -140 L40 -140 L46 -60 L0 0 L-46 -60Z" fill="#6a727a"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="#c8ccd2" stroke-width="3"/>' for x, y in ((-22, -80), (0, -60), (22, -80), (0, -30))) + '</g>')
def MINE(drill=0, men=4, glow=False):
    o = ('<rect width="1280" height="720" fill="#7a5a3a"/>' + ''.join(f'<path d="M-20 {y} Q320 {y - 20} 640 {y} T1300 {y}" stroke="{c}" stroke-width="40" fill="none" opacity=".55"/>' for y, c in ((140, "#6a4a2e"), (300, "#8a6a44"), (460, "#5e4430"), (620, "#6e5036")))
         + '<rect x="-20" y="0" width="1320" height="60" fill="#c8b48a" stroke="#1a1a1a" stroke-width="5"/>'
         + '<path d="M360 560 L920 560 L920 690 L360 690Z" fill="#3a2e26" stroke="#1a1a1a" stroke-width="5"/>'
         + (f'<rect x="360" y="560" width="560" height="130" fill="#ffd86a" opacity=".18"/>' if glow else ''))
    for i in range(men):
        x = 440 + i * 130
        o += f'<g transform="translate({x},680)"><path d="M-22 0 Q-20 -50 0 -52 Q20 -50 22 0Z" fill="#e0662a" stroke="#1a1a1a" stroke-width="3"/><circle cy="-70" r="20" fill="#e8b890" stroke="#1a1a1a" stroke-width="3"/><path d="M-22 -76 Q0 -102 22 -76Z" fill="#f3efe6" stroke="#1a1a1a" stroke-width="3"/></g>'
    if drill:
        o += f'<g transform="translate(700,{60 + drill})">' + '<rect x="-10" y="0" width="20" height="2000" fill="#8a929a" stroke="#1a1a1a" stroke-width="3" transform="translate(0,-2000)"/>' + '<path d="M-18 0 L18 0 L0 26Z" fill="#6a727a" stroke="#1a1a1a" stroke-width="3"/></g>'
    return o
RIG = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-70 0 L0 -330 L70 0" fill="none" stroke="#e8c14a" stroke-width="14"/><path d="M-50 -100 L50 -100 M-34 -180 L34 -180 M-20 -260 L20 -260" stroke="#e8c14a" stroke-width="8"/>'
       '<rect x="-140" y="-10" width="280" height="60" fill="#3a5a7a"/><path d="M0 -330 L0 50" stroke="#8a929a" stroke-width="10"/></g>')
TUNA = ('<g stroke="#1a1a1a" stroke-width="5"><ellipse cx="0" cy="-40" rx="80" ry="20" fill="#c8ccd2"/><rect x="-80" y="-40" width="160" height="50" fill="#c8ccd2"/><ellipse cx="0" cy="10" rx="80" ry="20" fill="#a8b0b8"/>'
        '<rect x="-80" y="-30" width="160" height="30" fill="#2f5d8c"/><text y="-8" text-anchor="middle" font-size="22" font-weight="bold" fill="#f3efe6" stroke="none">ATÚN</text></g>'
        '<g transform="translate(140,-60) rotate(30)" stroke="#1a1a1a" stroke-width="4"><ellipse cx="0" cy="-60" rx="18" ry="24" fill="#d8d8d0"/><path d="M0 -36 L0 50" stroke-width="8"/><path d="M0 -36 L0 50" stroke="#d8d8d0" stroke-width="4"/></g>')
DESERT = lambda items=(), **kw: V("sands", list(items), **lk({"time": "day", "horizon": 430}, **kw))
MINER = mk("digger", {"coat": "#e0662a", "hatc": "#f3efe6", "hair": "#2a2018", "beard": 1})
CHIEF = mk("modern", {"coat": "#3a3a42", "hair": "#8a8a8a", "glasses": 1})
ST1 = {"label": "THE NOTE", "footer": FS, "rate": "+9%", "style": "cartoon",
  "title": "A Note Taped to a Drill Bit Saved 33 Men Trapped 2,300 Feet Down #Shorts",
  "description": "Chile, August 22, 2010: after 17 days with no contact, a drill bit came back up from 2,300 feet down with a note taped to it: \"Estamos bien en el refugio los 33.\" All 33 miners came home. Newest long video: {LONG_URL}\n\nAnimated story based on historical accounts. Sources: Live Science, \"Chile Mine Collapse: Facts About the Amazing Survival Story\"; Al Jazeera (August 23, 2010); \"2010 Copiapó mining accident\" (Wikipedia).\n\n#History #Chile #Miners #Shorts" + SUB,
  "blocks": [
   B("We're okay in the shelter, the thirty-three of us.", v=PLAIN([R(NOTE33, 640, 350, .95), SO("DAY 17", y=150, fs=44)], "#2a2622", focus=640)),
   B("Chile, 2010. A mine collapses. Thirty-three men are trapped, two thousand three hundred feet down.",
     v=PLAIN([R(MINE(men=3), 0, 0, 1), T("2,300 FEET", fs=44, y=330, at=1.8, c="#e8c14a")], "#7a5a3a", focus=640)),
   B("Food for two or three days has to last. Each man gets two spoons of tuna and a sip of milk.",
     v=PLAIN([R(TUNA, 600, 380, 1.3)], "#3a2e26", focus=640)),
   B("Up top, drills search for them. Hole after hole misses.",
     v=DESERT([R(RIG, 640, 560, 1), CHIEF(480, 650, .8, face="worry")], focus=620)),
   B("On day seventeen, a drill bit breaks through right beside them. They tape a note to it.",
     v=PLAIN([R(MINE(drill=500, men=4, glow=True), 0, 0, 1)], "#7a5a3a", focus=700)),
   B("A whole country reads it. Fifty-two days later, all thirty-three come out alive.",
     v=DESERT([MINER(640, 650, 1.2, face="happy", pose="cheer")], bubble={"text": "33 ALIVE!", "x": 640, "y": 190, "at": 2.4}, focus=640)),
   B("Seven words in red, taped to a drill bit:", v=PLAIN([R(BIT, 640, 600, .8)], "#2a2622", focus=640))]}
