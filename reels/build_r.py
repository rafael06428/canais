"""Builds the HyperFrames page for one Reel from <dir>/words.json + style 'ia-pratica' (STYLE.md)."""
import json, sys, html
D, P = sys.argv[1], sys.argv[2]
W = json.load(open(f'{D}/words.json')); L = W['lines']; TOT = W['total']
starts = [0.0] + [L[i]['s'] - .12 for i in range(1, len(L))]
ends = starts[1:] + [TOT]
# caption groups: up to 3 words, break after punctuation
words = W['words']; groups = []; cur = []
for i, w in enumerate(words):
    if cur and sum(len(words[k]['w']) + 1 for k in cur) + len(w['w']) > 18: groups.append(cur); cur = []
    cur.append(i)
    if len(cur) == 3 or w.get('p') or w['w'][-1:] in '.,:?!' or (i + 1 < len(words) and words[i + 1]['line'] != w['line']): groups.append(cur); cur = []
if cur: groups.append(cur)
G = []
for gi, g in enumerate(groups):
    nxt = words[groups[gi + 1][0]]['s'] if gi + 1 < len(groups) else TOT
    G.append({'w': g, 's': words[g[0]]['s'], 'e': min(words[g[-1]]['e'] + .35, nxt - .02)})
scenes = json.load(open(f'{D}/scenes.json'))
def esc(s): return html.escape(s)
clips = []
for i, sc in enumerate(scenes):
    clips.append(f'<div class="clip scene" id="sc{i}" data-start="{starts[i]:.3f}" data-duration="{ends[i]-starts[i]:.3f}" data-track-index="1">{sc["html"]}</div>')
cap = []
for gi, g in enumerate(G):
    spans = ''.join(f'<span class="cw" id="cw{k}"><span class="cbg" id="cb{k}"></span><span class="ct">{esc(words[k]["w"].upper())}</span></span>' for k in g['w'])
    cap.append(f'<div class="clip cap" id="cg{gi}" data-start="{g["s"]:.3f}" data-duration="{g["e"]-g["s"]:.3f}" data-track-index="2">{spans}</div>')
anim = '\n'.join(sc.get('js', '') for sc in scenes)
page = open('template.html').read().replace('%TOT%', f'{TOT:.3f}').replace('%SCENES%', '\n'.join(clips)).replace('%CAPS%', '\n'.join(cap)) \
    .replace('%WORDS%', json.dumps([{'s': w['s'], 'e': w['e']} for w in words])).replace('%STARTS%', json.dumps(starts)).replace('%ANIM%', anim)
open(f'{P}/index.html', 'w').write(page); print('scenes', len(scenes), 'groups', len(G), 'dur', TOT)
