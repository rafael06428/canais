# Fake-voice preview: python3 fake_voice.py <scratch_dir_with_episode.json>  (0.36 s/word), then cartoon.py <dir> shots / render.cjs sshots
import json, os, shutil, sys
ED = sys.argv[1]; SRC = "/home/claude/canais/agent/cartoon"
EP = json.load(open(f"{ED}/episode.json"))
def fake(texts, gap=.55, gaps=None):
    t = 0; words = []; blocks = []
    for i, tx in enumerate(texts):
        t0 = t
        for w in tx.split():
            words.append([w.strip('.,?!;:"'), t, t + .32, i]); t += .36
        blocks.append([t0, t]); t += gap + ((gaps or {}).get(i, 0))
    return {"dur": t, "words": words, "blocks": blocks}
SC = [s for c in EP["chapters"] for s in c["scenes"]]
tc = EP["title_card"]["after_scene"]
V = fake([s["text"] for s in SC], gaps={tc - 1: 3.2})
json.dump(V, open(f"{ED}/voice.json", "w"))
SV = [fake([b["text"] for b in sh["blocks"]], .28) for sh in EP["shorts"]]
os.makedirs(f"{ED}/cartoon", exist_ok=True)
for f in ("engine.js", "page.html", "render.cjs"): shutil.copy(f"{SRC}/{f}", f"{ED}/cartoon/{f}")
open(f"{ED}/cartoon/data.js", "w").write("window.EP=" + json.dumps(EP) + ";\nwindow.VOICE=" + json.dumps(V) + ";\nwindow.SHORTV=" + json.dumps(SV) + ";\n")
for k, sh in enumerate(EP["shorts"]):
    os.makedirs(f"{ED}/shorts/{k}", exist_ok=True); json.dump(SV[k], open(f"{ED}/shorts/{k}/voice.json", "w"))
print("fake ok", V["dur"])
