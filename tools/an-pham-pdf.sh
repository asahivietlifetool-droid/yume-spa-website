#!/usr/bin/env bash
# Xuất bộ ấn phẩm in (print/an-pham.html) ra PDF + ảnh xem trước, mỗi loại một thư mục con.
# Chạy từ thư mục repo:  bash tools/an-pham-pdf.sh [k...]
#   print/an-pham/00-Phieu-dat-in/00-Phieu-dat-in.pdf
#   print/an-pham/01-To-roi-A5/01-To-roi-A5-JA.pdf, ...-VI.pdf, xem-truoc-JA.png, xem-truoc-VI.png
#   ... đến 07-Thu-nho-dat-the/
# Sau đó nén cả thư mục thành print/YUME-AN-PHAM-IN.zip (không đưa vào git) để gửi nhà in.
set -e
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
ROOT="$(cd "$(dirname "$0")/.." && pwd -W 2>/dev/null || pwd)"
OUT="print/an-pham"; mkdir -p "$OUT"
KS="${*:-flyer rack card pop window info letter}"
declare -A D=( [flyer]=01-To-roi-A5 [rack]=02-The-gioi-thieu-100x210 [card]=03-Danh-thiep-91x55 [pop]=04-POP-dat-canh-the-148x105
               [window]=05-Poster-A3 [info]=06-Bang-thong-tin-A4 [letter]=07-Thu-nho-dat-the-A4 )
declare -A W=( [window]=1220 [flyer]=1300 [info]=900 [rack]=950 [pop]=700 [card]=850 [letter]=900 )
declare -A H=( [window]=1680 [flyer]=950 [info]=1250 [rack]=950 [pop]=520 [card]=330 [letter]=1250 )
for k in $KS; do
  d="$OUT/${D[$k]}"; mkdir -p "$d"
  for l in ja vi; do
    L="${l^^}"; url="file:///$ROOT/print/an-pham.html?k=$k&lang=$l"
    "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --run-all-compositor-stages-before-draw \
      --print-to-pdf="$ROOT/$d/${D[$k]}-$L.pdf" "$url" 2>/dev/null
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=15000 --force-device-scale-factor=1 \
      --window-size=${W[$k]},${H[$k]} --screenshot="$ROOT/$d/xem-truoc-$L.png" "$url&view=1" 2>/dev/null
    echo "${D[$k]}-$L"
  done
done
# Phiếu đặt in gửi nhà in (tiếng Việt, có ảnh xem trước lấy từ các thư mục trên)
mkdir -p "$OUT/00-Phieu-dat-in"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --run-all-compositor-stages-before-draw \
  --print-to-pdf="$ROOT/$OUT/00-Phieu-dat-in/00-Phieu-dat-in.pdf" "file:///$ROOT/print/huong-dan-in.html" 2>/dev/null
echo "00-Phieu-dat-in"
# Nén cả thư mục để gửi (Windows: PowerShell Compress-Archive; nơi khác: zip)
ZIP="print/YUME-AN-PHAM-IN.zip"; rm -f "$ZIP"
if command -v powershell.exe >/dev/null 2>&1; then
  powershell.exe -NoProfile -Command "Compress-Archive -Path '$ROOT/$OUT/*' -DestinationPath '$ROOT/$ZIP' -Force" && echo "=> $ZIP"
elif command -v zip >/dev/null 2>&1; then (cd "$OUT" && zip -qr "../YUME-AN-PHAM-IN.zip" .) && echo "=> $ZIP"; fi
