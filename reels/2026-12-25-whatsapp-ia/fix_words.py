"""After voice.py (run once): closing hold + caption groups break where the sentence has punctuation."""
import json, os
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'words.json'); W = json.load(open(p))
W['total'] = round(W['words'][-1]['e'] + 1.35, 3)
for i, l in enumerate(W['lines']):
    ends = [x.strip('.,:?!').lower() for x in l['say'].split() if x[-1] in '.,:?!']
    for w in W['words']:
        if w['line'] == i and ends and w['w'].lower().strip('.,:?!') == ends[0]: w['p'] = 1; ends.pop(0)
json.dump(W, open(p, 'w'), ensure_ascii=False, indent=1); print('total', W['total'])
