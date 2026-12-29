import sys, json, asyncio, runpy
a, b = int(sys.argv[1]), int(sys.argv[2])
src = open('voice.py').read().replace('asyncio.run(main())', '')
g = {'__name__': 'vw'}; exec(compile(src, 'voice.py', 'exec'), g)
B = json.load(open('script.json'))
async def go():
    for i in range(a, min(b, len(B))): await g['block'](i, B[i]); print('done', i, flush=True)
asyncio.run(go())
