// Nạp lịch Threads theo lô (Threads chỉ cho hẹn tối đa 25 bài cùng lúc).
// Dữ liệu: docs/sns/threads/lich-threads.json; công cụ trên trang: docs/sns/threads/hen-gio-*.js.txt
//   node tools/threads-next.mjs list N         → N bài "cho" kế tiếp (giờ đăng còn ≥ 60 phút): id, giờ, chủ đề, đường dẫn tệp
//   node tools/threads-next.mjs bundle N       → JSON {plan, prep, submit} để dán vào trang threads.com (qua clipboard)
//   node tools/threads-next.mjs mark id1,id2 [da-hen|cho|bo-qua]
//   node tools/threads-next.mjs missed         → bài "cho" đã quá giờ → đổi thành "bo-qua" và in ra
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const FILE = join(ROOT, "docs/sns/threads/lich-threads.json");
const data = JSON.parse(readFileSync(FILE, "utf8"));
const at = (b) => new Date(`${b.ngay}T${b.gio}:00+09:00`).getTime();
const soon = Date.now() + 60 * 60 * 1000;
const save = () => writeFileSync(FILE, JSON.stringify(data, null, 1) + "\n", "utf8");
const [cmd, arg, arg2] = process.argv.slice(2);
const next = (n) => data.bai.filter((b) => b.trang_thai === "cho" && at(b) >= soon).slice(0, Number(n) || 5);

if (cmd === "list") {
  for (const b of next(arg)) console.log([b.id, b.ngay, b.gio, b.chu_de, b.tep ? join(ROOT, b.tep) : "-"].join("\t"));
} else if (cmd === "bundle") {
  const plan = next(arg).map((b) => ({ id: b.id, d: Number(b.ngay.slice(8, 10)), hh: b.gio.slice(0, 2), mm: b.gio.slice(3, 5), topic: b.chu_de, text: b.noi_dung, m: b.tep ? 1 : 0 }));
  const rd = (f) => readFileSync(join(ROOT, "docs/sns/threads", f), "utf8");
  process.stdout.write(JSON.stringify({ plan, prep: rd("hen-gio-prep.js.txt"), submit: rd("hen-gio-submit.js.txt") }));
} else if (cmd === "mark") {
  const ids = new Set(String(arg).split(","));
  const st = arg2 || "da-hen";
  let n = 0;
  for (const b of data.bai) if (ids.has(b.id)) { b.trang_thai = st; n++; }
  save();
  console.log(`đã đổi ${n} bài → ${st}`);
} else if (cmd === "missed") {
  const miss = data.bai.filter((b) => b.trang_thai === "cho" && at(b) < Date.now());
  for (const b of miss) b.trang_thai = "bo-qua";
  save();
  console.log(miss.length ? "Quá giờ, chưa hẹn: " + miss.map((b) => `${b.id} (${b.ngay} ${b.gio})`).join(", ") : "Không có bài quá giờ.");
} else {
  const c = data.bai.reduce((a, b) => ((a[b.trang_thai] = (a[b.trang_thai] || 0) + 1), a), {});
  console.log(JSON.stringify(c));
}
