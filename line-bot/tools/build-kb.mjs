// Sinh line-bot/src/kb-data.js từ assets/js/menu-data.js (nguồn giá duy nhất = YumeSpa Menu.docx).
// Chạy:   node line-bot/tools/build-kb.mjs          (ghi tệp)
//         node line-bot/tools/build-kb.mjs --check  (chỉ kiểm, lệch thì thoát mã 1)
// Không sửa tay src/kb-data.js.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOT = path.resolve(HERE, "..");
const ROOT = path.resolve(BOT, "..");
const SRC = path.join(ROOT, "assets/js/menu-data.js");
const OUT = path.join(BOT, "src/kb-data.js");

export function loadMenu(file = SRC) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, "utf8"), sandbox);
  return sandbox.window.YUME_MENU;
}

const pick = (o) => (o ? { ja: o.ja, vi: o.vi, en: o.en } : undefined);

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

export function buildKb(M) {
  const items = [];
  const cats = [];
  const campaigns = [];
  for (const c of M.cats) {
    // Đợt có thời hạn (campaign: true, vd. A10 期間限定 ネイルモデル募集): KHÔNG đưa vào kho giá thường (cats/items),
    // nếu không bot sẽ báo giá như món thường, không điều kiện, không hạn. Chỉ giữ id / mã / tên / period để bot biết hạn
    // (src/campaign.js); câu trả lời là nguyên văn JSON giai đoạn A (consult-data.js › model).
    if (c.campaign) {
      const p = c.period;
      if (!p || p.length !== 2 || !ISO_DAY.test(p[0]) || !ISO_DAY.test(p[1]) || p[0] > p[1]) {
        throw new Error(`Mục có thời hạn "${c.id}" thiếu period ["YYYY-MM-DD", "YYYY-MM-DD"] hợp lệ`);
      }
      const q = c.pause; // khoảng tạm ngưng nhận (tùy chọn)
      if (q && (q.length !== 2 || !ISO_DAY.test(q[0]) || !ISO_DAY.test(q[1]) || q[0] > q[1])) throw new Error(`Mục "${c.id}" có pause không hợp lệ`);
      campaigns.push({ id: c.id, no: c.no || null, t: pick(c.t), period: [p[0], p[1]], ...(q ? { pause: [q[0], q[1]] } : {}) });
      continue;
    }
    cats.push({ id: c.id, no: c.no, t: pick(c.t), note: pick(c.note), hasTime: !!c.time });
    c.items.forEach((it, i) => {
      items.push({
        id: `${c.id}.${i + 1}`,
        code: c.no ? `${c.no}-${i + 1}` : null, // mã dịch vụ trên web (A1-1, C1-6…)
        cat: c.id,
        n: pick(it.n),
        d: pick(it.d),
        min: it.min ?? null,
        price: it.price ?? null,
        ...(it.five ? { five: it.five } : {}), // giá 5回コース (da mặt)
        ...(it.six ? { six: it.six } : {}), // giá 6回コース (chăm sóc lông)
        from: !!it.from,
        free: !!it.free,
        soon: !!it.soon,
        ask: !!it.ask, // giá báo tại quán (liệu trình B2, gói C4)
        star: !!it.star,
      });
    });
  }
  const sets = M.sets.items.map((it, i) => ({
    id: `set.${i + 1}`,
    cat: "set",
    n: pick(it.n),
    d: pick(it.d),
    price: it.price ?? null,
    ask: !!it.ask,
  }));
  const opening = {
    t: pick(M.opening.t),
    cond: pick(M.opening.cond),
    items: M.opening.items.map((it, i) => ({ id: `open.${i + 1}`, n: pick(it.n), price: it.price })),
  };
  return { source: "assets/js/menu-data.js", cats, items, sets, setsTitle: pick(M.sets.t), opening, campaigns };
}

export function render(kb) {
  return (
    "// TỆP SINH TỰ ĐỘNG – không sửa tay. Nguồn: assets/js/menu-data.js (= YumeSpa Menu.docx).\n" +
    "// Dựng lại: node line-bot/tools/build-kb.mjs\n" +
    "export const KB = " +
    JSON.stringify(kb, null, 1) +
    ";\n"
  );
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const text = render(buildKb(loadMenu()));
  if (process.argv.includes("--check")) {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
    if (cur !== text) {
      console.error("kb-data.js KHÔNG khớp menu-data.js → chạy: node line-bot/tools/build-kb.mjs");
      process.exit(1);
    }
    console.log("kb-data.js khớp menu-data.js.");
  } else {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, text);
    console.log("Đã ghi", path.relative(ROOT, OUT));
  }
}
