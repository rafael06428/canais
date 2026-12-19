"""Movimento grátis no CPU: profundidade (MiDaS small) + parallax 2.5D + zoom lento + chuva opcional.
uso: parallax.py img.jpg out.mp4 DUR [rain|none] [dir]"""
import sys, cv2, numpy as np, onnxruntime as ort, subprocess
img, out, DUR = sys.argv[1], sys.argv[2], float(sys.argv[3]); fx = sys.argv[4] if len(sys.argv) > 4 else 'none'
direc = int(sys.argv[5]) if len(sys.argv) > 5 else 1
W, H, FPS = 1080, 1920, 30
src = cv2.imread(img); src = cv2.resize(src, (int(H * src.shape[1] / src.shape[0]), H), interpolation=cv2.INTER_LANCZOS4)
if src.shape[1] < W: src = cv2.resize(src, (W, int(W * src.shape[0] / src.shape[1])))
# pad a margin so displacement never shows edges
M = 80; src = cv2.copyMakeBorder(src, M, M, M, M, cv2.BORDER_REFLECT)
sess = ort.InferenceSession('/home/claude/canais/agent/midas_small.onnx')
x = cv2.resize(cv2.cvtColor(src, cv2.COLOR_BGR2RGB).astype(np.float32) / 255, (256, 256), interpolation=cv2.INTER_CUBIC)
x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
d = sess.run(None, {"0": x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
d = (d - d.min()) / max(1e-6, d.max() - d.min()); d = cv2.GaussianBlur(cv2.resize(d.astype(np.float32), (src.shape[1], src.shape[0])), (0, 0), 9)
h, w = src.shape[:2]; gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
N = int(DUR * FPS); rng = np.random.default_rng(3)
drops = np.stack([rng.uniform(0, W, 420), rng.uniform(0, H, 420), rng.uniform(28, 60, 420), rng.uniform(.25, .6, 420)], 1)
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
for i in range(N):
    t = i / max(1, N - 1); e = t * t * (3 - 2 * t)
    sx = direc * (e - .5) * 46; sy = (e - .5) * -18          # camera slide, near pixels move more
    z = 1.0 + .06 * e
    mx = gx - sx * d; my = gy - sy * d
    fr = cv2.remap(src, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    cw, ch = int(W / z), int(H / z); x0 = (w - cw) // 2; y0 = (h - ch) // 2
    fr = cv2.resize(fr[y0:y0 + ch, x0:x0 + cw], (W, H), interpolation=cv2.INTER_LINEAR)
    if fx == 'rain':
        ov = np.zeros_like(fr)
        for k in range(len(drops)):
            xx, yy, L, a = drops[k]; yy = (yy + i * 38 * (L / 40)) % (H + 60) - 60; xx = (xx + i * 4) % W
            cv2.line(ov, (int(xx), int(yy)), (int(xx + L * .12), int(yy + L)), (int(220 * a),) * 3, 2, cv2.LINE_AA)
        fr = cv2.add(fr, ov)
    p.stdin.write(fr.tobytes())
p.stdin.close(); p.wait()
