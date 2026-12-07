// Gộp phiếu đặt in + toàn bộ ấn phẩm (JA rồi VI) thành 1 file PDF gửi nhà in.
// Mỗi trang giữ nguyên khổ có lề tràn của file lẻ, nên in thẳng từ file gộp cũng được.
// Chạy: NODE_PATH=<thư mục node_modules có pdf-lib> node tools/an-pham-gom.cjs
const fs = require("fs");
const path = require("path");
const { PDFDocument } = require("pdf-lib");

const DIR = path.join(__dirname, "..", "print", "an-pham");
const OUT = path.join(DIR, "YUME-BO-AN-PHAM-IN.pdf");
const ORDER = ["00-PHIEU-DAT-IN"];
for (const k of ["flyer", "rack", "card", "pop", "window", "info", "letter"])
  for (const l of ["ja", "vi"]) ORDER.push(`${k}-${l}`);

(async () => {
  const out = await PDFDocument.create();
  out.setTitle("Yume Beauty Spa & Nail – Phiếu đặt in và bộ ấn phẩm khai trương (YUME-PRINT-03)");
  out.setAuthor("Yume Beauty Spa & Nail");
  for (const name of ORDER) {
    const src = await PDFDocument.load(fs.readFileSync(path.join(DIR, `${name}.pdf`)));
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach(p => out.addPage(p));
    const [w, h] = [pages[0].getWidth(), pages[0].getHeight()].map(v => (v / 72 * 25.4).toFixed(0));
    console.log(`${name}: ${pages.length} trang, ${w}×${h}mm`);
  }
  fs.writeFileSync(OUT, await out.save());
  console.log(`=> ${path.relative(process.cwd(), OUT)} (${out.getPageCount()} trang)`);
})();
