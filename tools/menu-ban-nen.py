#!/usr/bin/env python3
"""Nén ảnh trong PDF menu đặt bàn (JPEG 86%, giữ độ phân giải gốc) – chạy sau node tools/menu-ban.mjs."""
import glob, io, pikepdf
from PIL import Image
from pikepdf import PdfImage, Name
for f in sorted(glob.glob('print/menu-ban/yume-menu-ban-*.pdf')):
    pdf = pikepdf.open(f, allow_overwriting_input=True)
    for page in pdf.pages:
        for _, raw in list(page.images.items()):
            if raw.get('/SMask') is not None:
                continue
            try:
                im = PdfImage(raw).as_pil_image()
            except Exception:
                continue
            if im.mode not in ('RGB', 'L'):
                im = im.convert('RGB')
            buf = io.BytesIO(); im.save(buf, 'JPEG', quality=86, optimize=True)
            if buf.tell() < len(raw.read_raw_bytes()):
                raw.write(buf.getvalue(), filter=Name.DCTDecode)
                raw.ColorSpace = Name.DeviceRGB if im.mode == 'RGB' else Name.DeviceGray
                raw.BitsPerComponent = 8
                if '/DecodeParms' in raw:
                    del raw['/DecodeParms']
    pdf.save(f, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
    print('Đã nén', f)
