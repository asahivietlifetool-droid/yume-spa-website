#!/usr/bin/env bash
# Xuất bộ ấn phẩm in (print/an-pham.html) ra PDF + ảnh xem trước. Chạy từ thư mục repo:  bash tools/an-pham-pdf.sh [k...]
# PDF vào print/an-pham/<k>-<lang>.pdf ; ảnh xem trước vào print/an-pham/xem-<k>-<lang>.png
set -e
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
ROOT="$(cd "$(dirname "$0")/.." && pwd -W 2>/dev/null || pwd)"
OUT="print/an-pham"; mkdir -p "$OUT"
KS="${*:-flyer info window rack pop card letter}"
declare -A W=( [window]=1220 [flyer]=1300 [info]=900 [rack]=950 [pop]=700 [card]=850 [letter]=900 )
declare -A H=( [window]=1680 [flyer]=950 [info]=1250 [rack]=950 [pop]=520 [card]=330 [letter]=1250 )
for k in $KS; do for l in ja vi; do
  url="file:///$ROOT/print/an-pham.html?k=$k&lang=$l"
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --run-all-compositor-stages-before-draw \
    --print-to-pdf="$ROOT/$OUT/$k-$l.pdf" "$url" 2>/dev/null
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=15000 --force-device-scale-factor=1 \
    --window-size=${W[$k]},${H[$k]} --screenshot="$ROOT/$OUT/xem-$k-$l.png" "$url&view=1" 2>/dev/null
  echo "$k-$l"
done; done
# Phiếu đặt in gửi nhà in (tiếng Việt, có ảnh xem trước ở trên)
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --run-all-compositor-stages-before-draw \
  --print-to-pdf="$ROOT/$OUT/00-PHIEU-DAT-IN.pdf" "file:///$ROOT/print/huong-dan-in.html" 2>/dev/null
echo "00-PHIEU-DAT-IN"
# Gộp tất cả thành 1 PDF gửi nhà in (cần pdf-lib; đặt NODE_PATH tới node_modules có pdf-lib)
NODE="${NODE:-node}"
if command -v "$NODE" >/dev/null 2>&1; then (cd "$ROOT" && "$NODE" tools/an-pham-gom.cjs) || echo "Không gộp được PDF (thiếu pdf-lib?)"; fi
