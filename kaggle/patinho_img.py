# imagens das cenas com FLUX.2 klein (uma GPU). uso: python patinho_img.py INI FIM
import sys, os, json, time, gc, urllib.request, torch, numpy as np
from PIL import Image
from diffusers import Flux2KleinPipeline
from transformers import AutoModelForCausalLM
INI, FIM = int(sys.argv[1]), int(sys.argv[2])
W = '/kaggle/working'; os.makedirs(f'{W}/out', exist_ok=True)
st = json.loads(urllib.request.urlopen('https://raw.githubusercontent.com/rafael06428/canais/main/testes/bichinhos/patinho/story.json').read())
KM, dt = 'black-forest-labs/FLUX.2-klein-4B', torch.float16
need = [i for i in range(INI, FIM+1) if not os.path.exists(f'{W}/out/s{i:02d}.jpg')]
ref_p = f'{W}/out/ref.jpg'
if not need and os.path.exists(ref_p): print('imagens já prontas'); sys.exit()
t0 = time.time()
prompts = {i: st['scenes'][i-1]['img'] + ', ' + st['style'] for i in need}
prompts['hero'] = 'character sheet, ' + st['duck'] + ', full body, standing on grass by a pond, ' + st['style']
te = AutoModelForCausalLM.from_pretrained(KM, subfolder='text_encoder', torch_dtype=dt, device_map='cuda')
pp = Flux2KleinPipeline.from_pretrained(KM, text_encoder=te, transformer=None, vae=None, torch_dtype=dt)
with torch.no_grad(): E = {k: pp.encode_prompt(p, device='cuda')[0] for k, p in prompts.items()}
del pp, te; gc.collect(); torch.cuda.empty_cache(); print('texto', round(time.time()-t0), 's', flush=True)
pipe = Flux2KleinPipeline.from_pretrained(KM, text_encoder=None, tokenizer=None, torch_dtype=dt).to('cuda')
def gen(k, ref=None, seed=11):
    kw = dict(prompt_embeds=E[k], width=768, height=1344, num_inference_steps=4, guidance_scale=1.0,
              generator=torch.Generator('cuda').manual_seed(seed))
    if ref is not None: kw['image'] = [ref]
    return pipe(**kw).images[0]
if not os.path.exists(ref_p): gen('hero').save(ref_p, quality=95)
ref = Image.open(ref_p).convert('RGB')
for i in need:
    try: im = gen(i, ref, seed=100+i)
    except Exception as e: print('sem ref', i, e); im = gen(i, None, seed=100+i)
    if np.asarray(im).mean() < 3: print('AVISO imagem preta', i)
    im.save(f'{W}/out/s{i:02d}.jpg', quality=95); print('img', i, round(time.time()-t0), 's', flush=True)
