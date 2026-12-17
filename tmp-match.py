from PIL import Image
import os

def ah(im):
    g = im.convert("L").resize((16, 16), Image.Resampling.BILINEAR)
    px = list(g.getdata())
    avg = sum(px) / len(px)
    return tuple(1 if p > avg else 0 for p in px)

target = ah(Image.open(r"public/photos/a10.webp"))
roots = [
    r"d:\Hieu_Que_Picture_Wedding\Ảnh gốc Quế-1-001",
    r"d:\Hieu_Que_Picture_Wedding\GOC",
    r"d:\Hieu_Que_Picture_Wedding\File le",
]
best = []
seen = 0
for root in roots:
    for dirpath, _, files in os.walk(root):
        for name in files:
            if not name.lower().endswith((".jpg", ".jpeg")):
                continue
            path = os.path.join(dirpath, name)
            try:
                with Image.open(path) as im:
                    im.draft("RGB", (96, 96))
                    score = sum(a != b for a, b in zip(target, ah(im)))
            except Exception:
                continue
            seen += 1
            if score <= 48:
                best.append((score, path))
best.sort(key=lambda item: item[0])
print("scanned", seen)
for score, path in best[:12]:
    print(score, path)
