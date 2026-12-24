# Standalone Short for 2026-12-24: the NORAD Santa tracker (1955). Sources: Smithsonian National Air and Space Museum, "Why NORAD Tracks Santa";
# Chicago Sun-Times, "How NORAD's Santa Tracker started with one Air Force colonel in 1955" (red phone, one digit off, Shoup's daughter); ABC7, "Oops, wrong number!".
SHOUP = mk("airman47", {"coat": "#3a4a6a", "hatc": "#3a4a6a", "hair": "#8a7a6a"})
KID = mk("modern", {"coat": "#b8322a", "hair": "#c89a4a"})
PHONE = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-120 60 L-90 -40 L90 -40 L120 60Z" fill="#c8202a"/><circle cy="10" r="38" fill="#f3efe6"/><circle cy="10" r="14" fill="#c8202a"/>'
         '<path d="M-150 -60 Q-150 -110 -100 -110 L100 -110 Q150 -110 150 -60 L120 -50 Q110 -80 80 -78 L-80 -78 Q-110 -80 -120 -50Z" fill="#c8202a"/></g>')
SLEIGH = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-80 0 L60 0 Q90 0 90 -30 L90 -50 L-60 -50 Q-80 -50 -80 -30Z" fill="#c8202a"/><path d="M-90 20 L90 20 Q120 20 110 0" fill="none" stroke-width="7"/>'
          + ''.join(f'<g transform="translate({140 + i * 70},-40)"><ellipse rx="26" ry="14" fill="#8a5a32"/><path d="M14 -10 L20 -34 M18 -30 L30 -36" stroke-width="4"/></g>' for i in range(3)) + '</g>')
BOARD = ('<rect x="-20" y="-20" width="1320" height="760" fill="#14202e"/><rect x="140" y="60" width="1000" height="560" fill="#1e3a52" stroke="#9fd0e8" stroke-width="8"/>'
         '<path d="M200 160 L420 120 L560 200 L700 150 L900 190 L1080 140 L1060 400 L900 520 L700 560 L520 500 L360 540 L220 420Z" fill="none" stroke="#9fd0e8" stroke-width="6"/>'
         + ''.join(f'<path d="M{x} 60 L{x} 620" stroke="#9fd0e8" stroke-width="2" opacity=".35"/>' for x in range(240, 1140, 100))
         + ''.join(f'<path d="M140 {y} L1140 {y}" stroke="#9fd0e8" stroke-width="2" opacity=".35"/>' for y in range(140, 620, 80)))
AD = I("paper", title="CALL SANTA!", sub="KIDS: DIAL ME DIRECT", at=.1, rot=-3)
OFF = lambda items=(), **kw: V("office", items, **lk({"time": "day"}, **kw))
ST1 = {"label": "SANTA", "footer": "Follow for a new story every day", "rate": "+6%", "kind": "standalone",
 "title": "A Wrong Number Made the US Military Track Santa Claus #Shorts",
 "description": "November 1955: a child's call meant for Santa rang on a secret Air Force line in Colorado Springs. The colonel who answered didn't hang up. Newest full story: {LONG_URL}\n\nAnimated story based on historical accounts (Smithsonian National Air and Space Museum; Chicago Sun-Times). Accounts differ on whether the ad was misprinted or the child misdialed.\n\n#NORAD #Santa #History #Shorts" + SUB,
 "blocks": [B("tracking Santa Claus.", v=PLAIN([R(BOARD), R(SLEIGH, 560, 330, .8), SO("TRACKING SANTA", y=120, fs=33)], "#14202e", focus=640)),
            B("1955, Colorado Springs. An Air Force colonel has a red phone on his desk. Almost nobody has the number.", v=OFF([SHOUP(560, 650, 1.1, face="stern"), R(PHONE, 730, 480, .5)], badge=["1955", "COLORADO SPRINGS"], focus=640)),
            B("Then it rings. A small voice asks, Is this Santa Claus?", v=OFF([SHOUP(560, 650, 1.1, face="shock"), R(PHONE, 730, 480, .5)], bubble={"text": "IS THIS SANTA?", "x": 640, "y": 170, "at": "@voice"}, fx=["shake"], focus=640)),
            B("A store's newspaper ad told kids to call Santa. Most accounts say the number was one digit off.", v=PLAIN([AD], "#4a3a32", focus=640)),
            B("Colonel Harry Shoup doesn't hang up. He plays along, and has his staff tell every child where Santa is.", v=OFF([SHOUP(560, 650, 1.1, face="happy"), R(PHONE, 730, 480, .5)], bubble={"text": "HO HO HO!", "x": 600, "y": 160, "at": "@plays"}, focus=640)),
            B("Seventy years later, NORAD still answers those calls every Christmas Eve. All because one colonel didn't hang up, and started", v=PLAIN([R(BOARD), R(SLEIGH, 560, 300, .7)], "#14202e", focus=640))]}
