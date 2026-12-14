#!/usr/bin/env python3
# Processes media manifest -> optimized site media. Usage: media.py manifest.json OUTDIR [jobs]
import json, os, sys, subprocess, urllib.request, tempfile, hashlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
man = json.load(open(sys.argv[1])); OUT = sys.argv[2]; JOBS = int(sys.argv[3]) if len(sys.argv) > 3 else 4
ONLY = os.environ.get('ONLY')  # img|vid
DL = os.environ.get('DLDIR', '/tmp/fpdl'); os.makedirs(DL, exist_ok=True)
import threading
_locks = {}; _lk = threading.Lock()
def src(m):
    if m.get('local') and os.path.exists(m['local']): return m['local']
    p = os.path.join(DL, hashlib.md5(m['url'].encode()).hexdigest())
    with _lk: L = _locks.setdefault(p, threading.Lock())
    with L:
      if not os.path.exists(p):
        for i in range(4):
            try:
                urllib.request.urlretrieve(m['url'], p + '.tmp'); os.rename(p + '.tmp', p); break
            except Exception as e:
                if i == 3: raise
    return p
_imcache = {}
def do(m):
    out = os.path.join(OUT, m['out'])
    if os.path.exists(out) and os.path.getsize(out) > 0: return 'skip'
    os.makedirs(os.path.dirname(out), exist_ok=True)
    k = m['kind']
    if k in ('copy', 'font'):
        s = src(m) if k == 'copy' else None
        if k == 'font':
            urllib.request.urlretrieve(m['url'], out + '.tmp')
        else:
            open(out + '.tmp', 'wb').write(open(s, 'rb').read())
        os.rename(out + '.tmp', out); return 'ok'
    if k == 'img':
        im = Image.open(src(m)); im.load()
        if im.mode not in ('RGB', 'RGBA'): im = im.convert('RGBA')
        if im.mode == 'RGBA' and im.getchannel('A').getextrema()[0] == 255: im = im.convert('RGB')
        if im.size != (m['w'], m['h']): im = im.resize((m['w'], m['h']), Image.LANCZOS)
        if m.get('crop'): im = im.crop(tuple(m['crop']))
        im.save(out + '.tmp', 'WEBP', quality=80, method=4)
        os.rename(out + '.tmp', out); return 'ok'
    if k == 'vid':
        s = src(m)
        pr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', s], capture_output=True, text=True).stdout.strip().split(',')
        w, h = int(pr[0]), int(pr[1])
        sc = min(1.0, 1280 / max(w, h), 720 / min(w, h))
        tw = max(2, int(w * sc) // 2 * 2); th = max(2, int(h * sc) // 2 * 2)
        cmd = ['ffmpeg', '-y', '-v', 'error', '-i', s, '-map', '0:v:0', '-map', '0:a:0?', '-vf', f'scale={tw}:{th}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '28', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', '-threads', '2', '-f', 'mp4', out + '.tmp']
        subprocess.run(cmd, check=True)
        os.rename(out + '.tmp', out); return 'ok'
    return 'unknown'
todo = [m for m in man if not ONLY or m['kind'] == ONLY]
err = []
def run(m):
    try: return do(m)
    except Exception as e:
        err.append((m['out'], repr(e))); return 'err'
with ThreadPoolExecutor(JOBS) as ex:
    res = list(ex.map(run, todo))
from collections import Counter
print(Counter(res)); print('errors', err[:20])
missing = [m['out'] for m in todo if not os.path.exists(os.path.join(OUT, m['out']))]
print('missing', len(missing), missing[:10])
sys.exit(1 if missing else 0)
