# Standalone Short for 2026-12-30 (analyst 12-27 rule 2: famous anchor + absurd fact, calendar anchor New Year's Day).
# Sources: History.com, "Remembering Annie Moore, Ellis Island's First Immigrant" (Christopher Klein): processed 1 January 1892, aged 17, from County Cork,
# with younger brothers Anthony and Philip, steamship Nevada; a $10 gold piece from superintendent John B. Weber; for years the Ellis Island Annie Moore was
# confused with a woman who died in Texas; in 2006 genealogist Megan Smolenyak and Brian Andersson showed that was another woman; the real Annie lived on
# Manhattan's Lower East Side; statues in Cobh and on Ellis Island. Wikipedia, "Annie Moore (immigrant)" (same facts; grave marked in 2008).
COIN = '<g stroke="#1a1a1a" stroke-width="6"><circle r="120" fill="#c9a54a"/><circle r="94" fill="none" stroke="#8a6a2a" stroke-width="5"/><text x="0" y="34" text-anchor="middle" font-size="110" font-weight="bold" fill="#5a4a1a" stroke="none">$10</text></g>'
ELLIS = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-360" y="-160" width="720" height="200" fill="#e6d8b8"/><path d="M-380 -160 L380 -160 L330 -220 L-330 -220Z" fill="#6a7a8a"/>'
         + ''.join(f'<rect x="{x - 40}" y="-300" width="80" height="340" fill="#e6d8b8"/><path d="M{x - 50} -300 L{x} -370 L{x + 50} -300Z" fill="#6a7a8a"/><path d="M{x} -370 L{x} -410" stroke-width="5"/>' for x in (-300, 300))
         + ''.join(f'<rect x="{x}" y="-120" width="40" height="60" fill="#9cc0d8"/>' for x in range(-240, 260, 90))
         + '<rect x="-50" y="-60" width="100" height="100" fill="#6a4a2a"/></g>')
BOOK = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 -160 Q-130 -190 0 -160 L0 160 Q-130 130 -260 160Z" fill="#f3ead0"/><path d="M260 -160 Q130 -190 0 -160 L0 160 Q130 130 260 160Z" fill="#f3ead0"/>'
        '<text x="-130" y="-70" text-anchor="middle" font-size="30" font-weight="bold" fill="#2a2018" stroke="none">ANNIE</text><text x="-130" y="-30" text-anchor="middle" font-size="30" font-weight="bold" fill="#2a2018" stroke="none">MOORE</text>'
        '<path d="M-220 20 L-40 20 M-220 50 L-40 50 M-220 80 L-60 80 M40 -80 L220 -80 M40 -50 L220 -50" stroke-width="3"/>'
        '<text x="130" y="60" text-anchor="middle" font-size="40" font-weight="bold" fill="#b8322a" stroke="none">TEXAS?</text></g>')
WRONG = '<g stroke="#b8322a" stroke-width="16" fill="none"><path d="M-150 -150 L150 150 M150 -150 L-150 150"/></g>'
PEDESTAL = '<rect x="-150" y="0" width="300" height="70" fill="#8a8a86" stroke="#1a1a1a" stroke-width="5"/>'
ANNIE = mk("langley", {"dress": "#5a6a4a", "hair": "#8a4a2a", "bob": 0, "glasses": 0})
BOY1 = mk("child57", {"dress": "#5a4a3a"})
BOY2 = mk("child57", {"dress": "#3a4a5a"})
WEBER = mk("easton", {"coat": "#2a2a30"})
SMOL = mk("modern", {"coat": "#8a3a5a", "hair": "#c89a4a", "glasses": 1})
BRONZE = {"dress": "#7a8a72", "hair": "#6a7a62", "skin": "#8a9a82"}
NY = "\n\n#EllisIsland #NewYearsDay #History #Shorts"
ST1 = {"label": "GOLD COIN", "footer": FS, "rate": "+8%", "standalone": True, "style": "cartoon", "kind": "standalone",
 "title": "Ellis Island's First Immigrant Got a Gold Coin. Then History Lost Her #Shorts",
 "description": "New Year's Day, 1892: the first person through the new Ellis Island station was Annie Moore, 17, from County Cork, with her two little brothers. She was handed a $10 gold piece. For over a century, the story of her life was told wrong.\n\nToday's full episode: forced down on the Greenland ice cap, 1942: {LONG_URL}" + TAIL + "\nSources: History.com, \"Remembering Annie Moore, Ellis Island's First Immigrant\"; Wikipedia, \"Annie Moore (immigrant)\"." + NY + SUB,
 "blocks": [
  B("a ten-dollar gold coin.", v=PLAIN([R(COIN, 640, 400, 1.3), SO("$10 GOLD", y=150, fs=54)], "#1e2a3a", focus=640)),
  B("New Year's Day, 1892. Ellis Island opens. First in line: Annie Moore, seventeen, from Ireland, with her two little brothers.",
    v=SEA([R(ELLIS, 640, 420, .9), ANNIE(560, 660, .9, face="happy"), BOY1(690, 660, .62, face="happy"), BOY2(770, 660, .56, face="look")], time="day", horizon=470, badge=["JAN 1, 1892", "ELLIS ISLAND"], focus=660)),
  B("An official hands her a ten-dollar gold piece. A fortune, for a girl from County Cork.",
    v=PLAIN([WEBER(740, 660, .95, face="happy", flip=True), ANNIE(560, 660, .95, face="shock"), R(COIN, 650, 290, .35, **{"from": 1.5})], "#4a5a6a", focus=650)),
  B("Then history lost her. For a century, books said she moved west, and died in Texas.",
    v=PLAIN([R(BOOK, 640, 380, 1.05)], "#3a2a22", focus=640)),
  B("In 2006, a genealogist proved that was another woman. The real Annie never left New York.",
    v=PLAIN([SMOL(640, 660, 1.1, face="happy"), R(WRONG, 640, 230, .6, **{"from": 1.4}), T("TEXAS", fs=46, y=240, at=0, c="#f3efe6")], "#3a4a5a", badge=["2006", "THE TRUTH"], focus=640)),
  B("Now her statue stands on Ellis Island. A new true story every day. It began with",
    v=SEA([R(PEDESTAL, 600, 580, 1), ANNIE(600, 580, .85, face="calm", look=BRONZE)], time="dusk", horizon=470, focus=620))]}
