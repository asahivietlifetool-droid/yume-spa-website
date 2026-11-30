"""Yume – bộ tạo mã QR nhỏ, không cần thư viện ngoài (1/12/2026).
Theo chuẩn ISO/IEC 18004 (chế độ byte, mức sửa lỗi M, phiên bản 1–6, mặt nạ chọn theo điểm phạt chuẩn),
thuật toán theo thư viện QR Code generator của Project Nayuki (MIT).
Dùng:  python tools/qr.py "https://yumebeautyspa.com/?utm_source=poster" print/qr-booking-poster.svg
Xuất SVG (in sắc nét ở mọi cỡ). Trước khi in số lượng lớn: quét thử bằng điện thoại.
"""
import sys

# (tổng codeword, số codeword sửa lỗi mỗi khối, số khối) cho mức M, phiên bản 1..6
TABLE_M = {1: (26, 10, 1), 2: (44, 16, 1), 3: (70, 26, 1), 4: (100, 18, 2), 5: (134, 24, 2), 6: (172, 16, 4)}


def gf_mul(x, y):
    z = 0
    for i in reversed(range(8)):
        z = (z << 1) ^ ((z >> 7) * 0x11D)
        z ^= ((y >> i) & 1) * x
    return z


def rs_divisor(degree):
    result = [0] * (degree - 1) + [1]
    root = 1
    for _ in range(degree):
        for j in range(degree):
            result[j] = gf_mul(result[j], root)
            if j + 1 < degree:
                result[j] ^= result[j + 1]
        root = gf_mul(root, 0x02)
    return result


def rs_remainder(data, divisor):
    result = [0] * len(divisor)
    for b in data:
        factor = b ^ result.pop(0)
        result.append(0)
        for i, coef in enumerate(divisor):
            result[i] ^= gf_mul(coef, factor)
    return result


def encode(text):
    data = text.encode("utf-8")
    for ver in range(1, 7):
        total, ecc_per, nblocks = TABLE_M[ver]
        data_cap = total - ecc_per * nblocks
        if 4 + 8 + len(data) * 8 <= data_cap * 8:
            break
    else:
        raise ValueError("Chuỗi quá dài cho phiên bản 1–6")
    bits = []
    def put(val, n):
        for i in reversed(range(n)):
            bits.append((val >> i) & 1)
    put(0b0100, 4)
    put(len(data), 8)
    for b in data:
        put(b, 8)
    put(0, min(4, data_cap * 8 - len(bits)))
    put(0, (-len(bits)) % 8)
    pad = 0xEC
    while len(bits) < data_cap * 8:
        put(pad, 8)
        pad ^= 0xEC ^ 0x11
    codewords = [int("".join(map(str, bits[i:i + 8])), 2) for i in range(0, len(bits), 8)]

    # chia khối + sửa lỗi + xen kẽ
    short_len = total // nblocks
    n_short = nblocks - total % nblocks
    div = rs_divisor(ecc_per)
    blocks, k = [], 0
    for i in range(nblocks):
        dlen = short_len - ecc_per + (0 if i < n_short else 1)
        dat = codewords[k:k + dlen]
        k += dlen
        blocks.append((dat, rs_remainder(dat, div)))
    final = []
    for i in range(max(len(d) for d, _ in blocks)):
        for d, _ in blocks:
            if i < len(d):
                final.append(d[i])
    for i in range(ecc_per):
        for _, e in blocks:
            final.append(e[i])
    return ver, final


def build(text):
    ver, cw = encode(text)
    size = ver * 4 + 17
    mod = [[False] * size for _ in range(size)]
    fn = [[False] * size for _ in range(size)]

    def setf(x, y, dark):
        mod[y][x] = dark
        fn[y][x] = True

    for i in range(size):
        setf(6, i, i % 2 == 0)
        setf(i, 6, i % 2 == 0)
    for cx, cy in ((3, 3), (size - 4, 3), (3, size - 4)):
        for dy in range(-4, 5):
            for dx in range(-4, 5):
                x, y = cx + dx, cy + dy
                if 0 <= x < size and 0 <= y < size:
                    setf(x, y, max(abs(dx), abs(dy)) not in (2, 4))
    if ver >= 2:
        c = size - 7
        for dy in range(-2, 3):
            for dx in range(-2, 3):
                setf(c + dx, c + dy, max(abs(dx), abs(dy)) != 1)

    def format_bits(mask):
        d = (0 << 3) | mask          # mức M = 00
        rem = d
        for _ in range(10):
            rem = (rem << 1) ^ ((rem >> 9) * 0x537)
        bits = ((d << 10) | rem) ^ 0x5412
        b = lambda i: ((bits >> i) & 1) != 0
        for i in range(6):
            setf(8, i, b(i))
        setf(8, 7, b(6)); setf(8, 8, b(7)); setf(7, 8, b(8))
        for i in range(9, 15):
            setf(14 - i, 8, b(i))
        for i in range(8):
            setf(size - 1 - i, 8, b(i))
        for i in range(8, 15):
            setf(8, size - 15 + i, b(i))
        setf(8, size - 8, True)

    format_bits(0)  # giữ chỗ
    i = 0
    right = size - 1
    while right >= 1:
        if right == 6:
            right = 5
        for vert in range(size):
            for j in range(2):
                x = right - j
                upward = ((right + 1) & 2) == 0
                y = size - 1 - vert if upward else vert
                if not fn[y][x] and i < len(cw) * 8:
                    mod[y][x] = ((cw[i >> 3] >> (7 - (i & 7))) & 1) != 0
                    i += 1
        right -= 2

    masks = [
        lambda x, y: (x + y) % 2 == 0, lambda x, y: y % 2 == 0, lambda x, y: x % 3 == 0,
        lambda x, y: (x + y) % 3 == 0, lambda x, y: (x // 3 + y // 2) % 2 == 0,
        lambda x, y: x * y % 2 + x * y % 3 == 0, lambda x, y: (x * y % 2 + x * y % 3) % 2 == 0,
        lambda x, y: ((x + y) % 2 + x * y % 3) % 2 == 0,
    ]

    def apply(m):
        for y in range(size):
            for x in range(size):
                if not fn[y][x] and masks[m](x, y):
                    mod[y][x] = not mod[y][x]

    def penalty():
        p = 0
        for grid in (mod, [list(r) for r in zip(*mod)]):
            for row in grid:
                run, prev = 0, None
                for v in row:
                    if v == prev:
                        run += 1
                    else:
                        if run >= 5:
                            p += run - 2
                        run, prev = 1, v
                if run >= 5:
                    p += run - 2
                s = "".join("1" if v else "0" for v in row)
                p += 40 * (s.count("10111010000") + s.count("00001011101"))
        for y in range(size - 1):
            for x in range(size - 1):
                if mod[y][x] == mod[y][x + 1] == mod[y + 1][x] == mod[y + 1][x + 1]:
                    p += 3
        dark = sum(v for r in mod for v in r)
        p += (abs(dark * 20 - size * size * 10) // (size * size)) * 10
        return p

    best, best_p = 0, None
    for m in range(8):
        apply(m); format_bits(m)
        pen = penalty()
        if best_p is None or pen < best_p:
            best, best_p = m, pen
        apply(m)
    apply(best); format_bits(best)
    return mod


def to_svg(mod, color="#1F1F1F", quiet=4):
    n = len(mod) + quiet * 2
    path = "".join(f"M{x + quiet},{y + quiet}h1v1h-1z" for y, r in enumerate(mod) for x, v in enumerate(r) if v)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
            f'<rect width="{n}" height="{n}" fill="#fff"/><path d="{path}" fill="{color}"/></svg>')


def to_png(mod, out, scale=12, quiet=4):
    from PIL import Image  # chỉ cần khi xuất PNG
    n = len(mod) + quiet * 2
    img = Image.new("L", (n * scale, n * scale), 255)
    px = img.load()
    for y, r in enumerate(mod):
        for x, v in enumerate(r):
            if v:
                for dy in range(scale):
                    for dx in range(scale):
                        px[(x + quiet) * scale + dx, (y + quiet) * scale + dy] = 0
    img.save(out)


if __name__ == "__main__":
    text, out = sys.argv[1], sys.argv[2]
    m = build(text)
    if out.endswith(".png"):
        to_png(m, out)
    else:
        with open(out, "w", encoding="utf-8") as f:
            f.write(to_svg(m))
    print(f"{out}: {len(m)}x{len(m)} module")
