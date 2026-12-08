import sys,json,asyncio,runpy
src=open('voice.py').read().replace('asyncio.run(main())','')
g={'__name__':'vw'}; exec(compile(src,'voice.py','exec'),g)
a,b=int(sys.argv[1]),int(sys.argv[2]); bl=json.load(open('script.json'))
async def go():
    for i in range(a,min(b,len(bl))): await g['block'](i,bl[i]); print('ok',i,flush=True)
asyncio.run(go())
