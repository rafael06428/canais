"""After voice.py: split the long URL token for the captions and add the closing hold."""
import json, os
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'words.json'); W = json.load(open(p)); out = []
for w in W['words']:
    if w['w'].startswith('notebook.google'):
        m = round(w['s'] + (w['e'] - w['s']) * .38, 3)
        out += [{**w, 'w': 'notebook.', 'e': m}, {**w, 'w': 'google.com', 's': m, 'p': 1}]
    else: out.append(w)
if len(out) != len(W['words']): W['total'] = round(W['words'][-1]['e'] + 1.35, 3)
L = W['lines']; W['words'] = out
for i, l in enumerate(L):  # caption groups break where the sentence has punctuation
    ends = [x.strip('.,:?!').lower() for x in l['say'].split() if x[-1] in '.,:?!']
    for w in out:
        if w['line'] == i and ends and w['w'].lower() == ends[0]: w['p'] = 1; ends.pop(0)
json.dump(W, open(p, 'w'), ensure_ascii=False, indent=1); print('total', W['total'])
