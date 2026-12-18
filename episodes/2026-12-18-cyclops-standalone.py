# Standalone Short for 2026-12-18: Sue the T. rex, found because of a flat tire (12 Aug 1990, near Faith, South Dakota).
# Sources: Field Museum (fieldmuseum.org/blog/sue-t-rex); HISTORY "Sue, Tyrannosaurus rex facts" (Ratha Tep) and This Day in History, Aug 12;
# Wikipedia "Sue (dinosaur)". Formula: analyst rule 3 (2026-12-13), discovery ("Found because of [ordinary thing]: [famous thing]").
import math as _m
TIRE = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-108 0 A108 108 0 1 1 108 0 Q120 60 96 78 L-96 78 Q-120 60 -108 0Z" fill="#26262a"/><circle cx="0" cy="4" r="58" fill="#b8bec4"/><circle cx="0" cy="4" r="18" fill="#5a626a"/>'
        + ''.join(f'<circle cx="{36*_m.cos(a):.0f}" cy="{4+36*_m.sin(a):.0f}" r="6" fill="#5a626a" stroke-width="3"/>' for a in [i*_m.pi*2/5 for i in range(5)]) + '<path d="M-92 -56 l-16 -14 M-60 -90 l-10 -18 M-20 -104 l-2 -20 M24 -104 l4 -20 M62 -88 l12 -18 M92 -56 l18 -12" stroke-width="7"/></g>')
TRUCK = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-220 -60 L-220 -130 L-20 -130 L10 -210 L120 -210 L160 -130 L230 -116 L230 -60Z" fill="#b8522a"/><path d="M24 -198 L112 -198 L142 -132 L2 -132Z" fill="#bfe3f2"/>'
         '<circle cx="-140" cy="-46" r="46" fill="#26262a"/><circle cx="-140" cy="-46" r="20" fill="#b8bec4"/><path d="M108 -46 A46 46 0 1 1 200 -46 Q210 -8 192 0 L116 0 Q98 -8 108 -46Z" fill="#26262a"/><circle cx="154" cy="-40" r="20" fill="#b8bec4"/></g>')
SKULL = ('<g stroke="#1a1a1a" stroke-width="5" stroke-linejoin="round"><path d="M-170 -10 Q-176 -110 -90 -130 Q-20 -150 60 -120 L176 -74 Q206 -50 190 -14 L150 -8 L130 12 L110 -8 L90 14 L70 -6 L48 14 L28 -6 L4 12 L-16 -6 L-44 -4 L-70 30 L-150 34Z" fill="#8a6a48"/>'
         '<path d="M-140 44 L-60 48 L-30 34 L-14 20 L6 36 L28 20 L50 36 L72 20 L94 36 L114 20 L134 34 L164 24 Q172 60 130 72 L-60 88 Q-140 88 -140 44Z" fill="#7a5a3a"/><ellipse cx="-60" cy="-76" rx="26" ry="30" fill="#2a1e16"/><path d="M0 -84 Q40 -96 60 -64 Q30 -44 2 -56Z" fill="#2a1e16"/><ellipse cx="150" cy="-62" rx="16" ry="10" fill="#2a1e16"/><path d="M-130 -60 Q-110 -90 -100 -50 Q-112 -20 -130 -60Z" fill="#2a1e16"/></g>')
def BONE(x, y, r=0, s=1): return f'<g transform="translate({x},{y}) rotate({r}) scale({s})" stroke="#1a1a1a" stroke-width="4"><path d="M-44 -9 Q-66 -26 -72 -8 Q-84 2 -68 12 Q-62 26 -44 9 L44 9 Q62 26 68 12 Q84 2 72 -8 Q66 -26 44 -9Z" fill="#c8a880"/></g>'
REX = ('<g stroke="#1a1a1a" stroke-linecap="round" fill="none"><path d="M-330 60 Q-210 -30 -80 -60 Q40 -100 130 -170" stroke-width="30"/><path d="M-330 60 Q-210 -30 -80 -60 Q40 -100 130 -170" stroke="#8a6a48" stroke-width="20"/>'
       + ''.join(f'<path d="M{-70+i*26} {-64-i*9} Q{-84+i*28} {6-i*6} {-50+i*26} {30-i*8}" stroke-width="15"/><path d="M{-70+i*26} {-64-i*9} Q{-84+i*28} {6-i*6} {-50+i*26} {30-i*8}" stroke="#9a7a54" stroke-width="8"/>' for i in range(7))
       + '<path d="M-90 -50 L-50 70 L-96 150 L-60 220 L-10 222 M-70 -50 L-110 60 L-150 140 L-130 220 L-84 222" stroke-width="28"/><path d="M-90 -50 L-50 70 L-96 150 L-60 220 L-10 222 M-70 -50 L-110 60 L-150 140 L-130 220 L-84 222" stroke="#8a6a48" stroke-width="18"/><path d="M96 -100 L120 -60 L146 -70" stroke-width="16"/><path d="M96 -100 L120 -60 L146 -70" stroke="#8a6a48" stroke-width="9"/></g>' + at(SKULL, 230, -190, .62))
BLUFF = ('<rect width="1280" height="720" fill="#bfe3f2"/><circle cx="1040" cy="110" r="46" fill="#fff4c4"/><g stroke="#1a1a1a" stroke-width="5"><path d="M-20 260 L240 200 L520 230 L760 180 L1020 220 L1300 190 L1300 740 L-20 740Z" fill="#c8a070"/>'
         '<path d="M-20 350 L260 310 L540 340 L780 300 L1300 320" fill="none" stroke="#a87c50" stroke-width="14"/><path d="M-20 450 L300 420 L700 450 L1300 420" fill="none" stroke="#a87c50" stroke-width="14"/><path d="M-20 590 Q400 560 800 590 Q1100 604 1300 580 L1300 740 L-20 740Z" fill="#b88a58"/></g>')
SUEH = mk("langley", {"dress": "#8a9a5a", "hair": "#c89a4a"})
CREW = mk("modern", {"coat": "#5a6a7a", "hair": "#3a2a1c", "hat": "brim", "hatc": "#8a7a52"})
FBI = mk("owner", {"coat": "#1f2a44", "hat": "fedora", "hatc": "#1f2a44", "glasses": 0})
ST1 = {"label": "FLAT TIRE", "footer": FS, "rate": "+6%", "style": "cartoon",
  "title": "Found Because of a Flat Tire: A 40-Foot T. Rex #Shorts",
  "description": "August 12, 1990, South Dakota: a fossil team's truck had a flat tire. While the others went to town, Sue Hendrickson walked to a cliff nobody had checked and found Sue, one of the most complete T. rex skeletons in the world. Newest long video: {LONG_URL}\n\nAnimated story based on historical accounts. Sources: Field Museum, Chicago; HISTORY, \"Sue\" facts and This Day in History, August 12.\n\n#History #Dinosaur #TRex #Shorts" + SUB,
  "blocks": [
   B("a flat tire.", v=V("fields", [R(TIRE, 640, 480, 1.5), SO("FLAT TIRE")], time="day", focus=640)),
   B("August 1990, South Dakota. A team of fossil hunters is about to go home. Then their truck gets a flat.",
     v=V("fields", [R(TRUCK, 570, 640, .6), CREW(770, 650, .95, face="sad")], time="day", focus=680)),
   B("The others drive into town to fix it. Sue Hendrickson stays, and walks to a cliff nobody's checked.",
     v=PLAIN([R(BLUFF), SUEH(640, 655, 1.15, face="look", pose="walk")], "#bfe3f2", focus=640)),
   B("She sees bones on the ground. She looks up. More bones are sticking out of the cliff.",
     v=PLAIN([R(BLUFF), R(BONE(600, 350, 12) + BONE(720, 380, -20, 1.1) + BONE(660, 300, 40, .8) + BONE(560, 660, 8, .8)), SUEH(700, 665, 1, face="shock", pose="point")], "#bfe3f2", focus=650)),
   B("It's a Tyrannosaurus rex. Forty feet long, sixty-seven million years old, and about ninety percent complete.",
     v=PLAIN([R(SKULL, 632, 420, .88), SO("T. REX", y=210, fs=60)], "#4a3a32", focus=640)),
   B("The FBI seized her. A museum in Chicago paid over eight million dollars for her.",
     v=V("museum", [R(REX, 640, 430, .54), T("$8.36 MILLION", fs=44, y=170, at=1.6)], focus=640)),
   B("They named her Sue. And nobody would've found her that day without", v=V("fields", [R(TIRE, 640, 480, 1.5)], time="day", focus=640))]}
