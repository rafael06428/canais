# Natal 3D: clipes Wan 2.2 5B (832x480) + nitidez 2x numa GPU. uso: CUDA_VISIBLE_DEVICES=N python natal3d_clip.py 1,3,5,...
import sys, os, json, time, gc, urllib.request, torch, numpy as np
from PIL import Image
STEPS, FRAMES = 25, 81
todo = [int(x) for x in sys.argv[1].split(',')]
W = '/kaggle/working'; os.makedirs(f'{W}/raw', exist_ok=True)
st = json.loads(urllib.request.urlopen('https://raw.githubusercontent.com/rafael06428/canais/main/testes/natal3d/story.json').read())
dt = torch.float16
def free(): gc.collect(); torch.cuda.empty_cache()
def log(*a): print(*a, flush=True)
from diffusers import WanImageToVideoPipeline, AutoencoderKLWan, WanTransformer3DModel
from transformers import UMT5EncoderModel, AutoTokenizer
from diffusers.utils import export_to_video
from diffusers.video_processor import VideoProcessor
import spandrel, imageio.v3 as iio
WM = 'Wan-AI/Wan2.2-TI2V-5B-Diffusers'
neg = 'blurry, low quality, distorted face, deformed hands, extra fingers, extra limbs, extra people, text, letters, watermark, subtitles, static, jitter, flicker, morphing'
os.makedirs(f'{W}/out', exist_ok=True)
for i in todo:
    p = f'{W}/out/s{i:02d}.jpg'
    if not os.path.exists(p): urllib.request.urlretrieve(f'https://raw.githubusercontent.com/rafael06428/canais/main/testes/natal3d/img/s{i:02d}.jpg', p)
t0 = time.time()
lat_todo = [i for i in todo if not os.path.exists(f'{W}/raw/s{i:02d}.pt') and not os.path.exists(f'{W}/raw/s{i:02d}.mp4')]
if lat_todo:
    tok = AutoTokenizer.from_pretrained(WM, subfolder='tokenizer')
    te = UMT5EncoderModel.from_pretrained(WM, subfolder='text_encoder', torch_dtype=dt, device_map='cuda')
    def enc(s):
        ids = tok([s], padding='max_length', max_length=512, truncation=True, return_tensors='pt')
        with torch.no_grad(): e = te(ids.input_ids.cuda(), ids.attention_mask.cuda()).last_hidden_state
        e[:, int(ids.attention_mask.sum()):] = 0; return e.cpu()
    P = {i: enc(st['scenes'][i-1]['mov'] + ', 3D animated feature film, reverent, soft cinematic lighting, smooth gentle natural motion, high detail') for i in lat_todo}
    NE = enc(neg); del te; free(); log('texto', round(time.time()-t0), 's')
    tr = WanTransformer3DModel.from_pretrained(WM, subfolder='transformer', torch_dtype=dt, device_map='cuda')
    vae = AutoencoderKLWan.from_pretrained(WM, subfolder='vae', torch_dtype=torch.float32).cuda()
    pipe = WanImageToVideoPipeline.from_pretrained(WM, transformer=tr, vae=vae, text_encoder=None, tokenizer=None, torch_dtype=dt)
    log('load', round(time.time()-t0), 's')
    for i in lat_todo:
        t1 = time.time()
        img = Image.open(f'{W}/out/s{i:02d}.jpg').convert('RGB').resize((832, 480), Image.LANCZOS)
        with torch.no_grad():
            lat = pipe(image=img, prompt_embeds=P[i].cuda(), negative_prompt_embeds=NE.cuda(), height=480, width=832,
                       num_frames=FRAMES, num_inference_steps=STEPS, guidance_scale=5.0, output_type='latent',
                       generator=torch.Generator('cuda').manual_seed(7+i)).frames
        torch.save(lat.cpu(), f'{W}/raw/s{i:02d}.pt'); free(); log('clip', i, round(time.time()-t1), 's')
    del pipe, tr; free()
else:
    vae = AutoencoderKLWan.from_pretrained(WM, subfolder='vae', torch_dtype=torch.float32).cuda()
vp = VideoProcessor(vae_scale_factor=16)
mean = torch.tensor(vae.config.latents_mean).view(1, vae.config.z_dim, 1, 1, 1).cuda()
std = torch.tensor(vae.config.latents_std).view(1, vae.config.z_dim, 1, 1, 1).cuda()
for i in todo:
    rp = f'{W}/raw/s{i:02d}.mp4'
    if os.path.exists(rp) or not os.path.exists(f'{W}/raw/s{i:02d}.pt'): continue
    lat = torch.load(f'{W}/raw/s{i:02d}.pt').cuda().float()
    try:
        with torch.no_grad(): v = vae.decode(lat * std + mean, return_dict=False)[0]
    except torch.OutOfMemoryError:
        free(); vae.enable_tiling()
        with torch.no_grad(): v = vae.decode(lat * std + mean, return_dict=False)[0]
    export_to_video(vp.postprocess_video(v, output_type='np')[0], rp, fps=24); del v, lat; free(); log('video', i)
del vae; free()
mp = f'{W}/RealESRGAN_x2plus.pth'
if not os.path.exists(mp):
    try: urllib.request.urlretrieve('https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.1/RealESRGAN_x2plus.pth', mp + f'.{os.getpid()}'); os.replace(mp + f'.{os.getpid()}', mp)
    except Exception as e: log('download esrgan', e)
while not os.path.exists(mp): time.sleep(5)
up = spandrel.ModelLoader().load_from_file(mp).model.cuda().half().eval()
for i in todo:
    op = f'{W}/out/s{i:02d}.mp4'
    if os.path.exists(op) or not os.path.exists(f'{W}/raw/s{i:02d}.mp4'): continue
    v = iio.imread(f'{W}/raw/s{i:02d}.mp4'); outf = []
    with torch.no_grad():
        for f in v:
            x = torch.from_numpy(f).cuda().permute(2, 0, 1)[None].half() / 255
            outf.append((up(x).clamp(0, 1)[0].permute(1, 2, 0) * 255).byte().cpu().numpy())
    iio.imwrite(op, np.stack(outf), fps=24, codec='libx264', quality=9); log('2x', i)
log('pronto', round(time.time()-t0), 's')
