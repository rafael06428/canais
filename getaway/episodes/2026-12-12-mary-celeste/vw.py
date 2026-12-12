import sys, json, asyncio
sys.argv_saved = sys.argv[:]
import importlib.util
spec = importlib.util.spec_from_file_location("v", "voice.py"); v = importlib.util.module_from_spec(spec)
src = open("voice.py").read().replace("\nasyncio.run(main())", "\n")
exec(compile(src, "voice.py", "exec"), v.__dict__)
B = json.load(open("script.json")); a, b = int(sys.argv[1]), int(sys.argv[2])
async def go():
    for i in range(a, min(b, len(B))): await v.block(i, B[i]); print("ok", i, flush=True)
asyncio.run(go())
