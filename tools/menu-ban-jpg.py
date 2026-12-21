#!/usr/bin/env python3
# Ảnh JPEG cho bản in menu (tools/menu-ban.mjs). Chrome nhúng ảnh WebP vào PDF dạng không nén
# (bản 19 MB), còn ảnh JPEG được giữ nguyên → PDF nhẹ (21/12/2026).
#   python tools/menu-ban-jpg.py      (cần Pillow; chạy lại khi đổi/thêm ảnh trong assets/img/menu)
# Đọc các ảnh mà bản in đang dùng (print/menu-ban/yume-menu-ban-*.html) → print/menu-ban/img/<tên>.jpg
# menu-ban.mjs tự dùng .jpg nếu có, không có thì dùng .webp như cũ.
import glob, os, re
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "img", "menu")
OUT = os.path.join(ROOT, "print", "menu-ban", "img")
os.makedirs(OUT, exist_ok=True)
names = set()
for f in glob.glob(os.path.join(ROOT, "print", "menu-ban", "yume-menu-ban-*.html")):
    names |= set(re.findall(r'(?:assets/img/menu/|src="img/)([\w.-]+)\.(?:webp|jpg)', open(f, encoding="utf-8").read()))
for n in sorted(names):
    im = Image.open(os.path.join(SRC, n + ".webp"))
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (251, 247, 240)); bg.paste(im, mask=im.split()[-1]); im = bg
    im.convert("RGB").save(os.path.join(OUT, n + ".jpg"), "JPEG", quality=84, optimize=True, progressive=False)
print(len(names), "ảnh →", OUT)
