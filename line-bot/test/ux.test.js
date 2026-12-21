// YUME-LINE-UX-01 – giám đốc 3/12: "Toàn nhảy link web thôi làm khách dễ khó chịu lắm".
// Phương án chốt với ChatGPT (docs/chatgpt-ket-qua-YUME-LINE-UX-01.md): LINE để hỏi đáp, Square để đặt lịch,
// nhân viên xử lý phần bot không chắc. Kiểm: trả lời ngay trong chat, link chỉ ở nút khách tự chọn.
import { test } from "node:test";
import assert from "node:assert/strict";
import { harness, textEvent, postbackEvent } from "./helpers.js";
import { route } from "../src/intents.js";
import { FACTS } from "../src/facts.js";
import { systemPrompt } from "../src/ai.js";

const URL_RE = /https?:\/\//;
const MIN = 60_000;

async function send(h, userId, text) {
  const ev = textEvent(userId, text);
  await h.post([ev]);
  const r = h.repliesFor(ev.replyToken);
  return r.length ? r[0].body.messages : [];
}
async function tapMsgs(h, userId, data) {
  const ev = postbackEvent(userId, data);
  await h.post([ev]);
  const r = h.repliesFor(ev.replyToken);
  return r.length ? r[0].body.messages : [];
}
const textOf = (ms) => ms.map((m) => m.text || "").join("\n");
const qrOf = (ms) => (ms.at(-1)?.quickReply?.items || []).map((i) => i.action.uri || i.action.data);

test("UX1 Câu hỏi thường (giá, giờ, địa chỉ, đỗ xe, thanh toán, menu, lông, còn chỗ) ở 4 tiếng → không dán link vào chữ", async () => {
  const h = harness();
  const qs = [
    "ワンカラーはいくらですか", "何時まで営業していますか", "住所を教えてください", "駐車場はありますか", "メニュー", "ワキ脱毛はいくら？",
    "オフ料金はいくら？", "明日の15時は空いていますか？", "Premiumは何時まで受付できますか？",
    "Sơn gel một màu bao nhiêu?", "Tiệm ở đâu?", "Có nhận thẻ không?", "Bảng giá", "Mấy giờ mở cửa vậy?",
    "How much is underarm hair removal?", "Where are you?", "What are your opening hours?",
    "Magkano po ang one colour gel?", "Anong oras kayo bukas?", "Saan po kayo?",
  ];
  let i = 0;
  for (const q of qs) {
    const ms = await send(h, `UX1-${i++}`, q);
    assert.ok(ms.length, q);
    assert.ok(!URL_RE.test(textOf(ms)), `${q}\n${textOf(ms)}`);
  }
  // Hỏi cách đặt lịch thì vẫn đưa link đặt lịch (đúng chỗ cần link)
  assert.ok(textOf(await send(h, "UX1-book", "予約したいです")).includes(FACTS.bookingUrl.ja));
});

test("UX2 Lông: hỏi một vùng → trả đúng vùng đó + điều kiện chính; 注意事項 xem bằng nút, trả lời trong LINE", async () => {
  const h = harness();
  const ms = await send(h, "UX2", "ワキ脱毛はいくら？");
  const t = textOf(ms);
  assert.match(t, /両ワキ ¥1,650/);
  assert.doesNotMatch(t, /全身|顔|うなじ/); // không đổ cả bảng 20 dòng
  assert.ok(t.split("\n").filter((l) => l.startsWith("・")).length <= 4);
  assert.match(t, /女性のお客様向け/);
  assert.match(t, /医療行為ではなく/);
  assert.match(t, /シェービング/);
  assert.match(t, /16歳以上/); // gói có VIO → ghi điều kiện tuổi
  assert.deepEqual(qrOf(ms).slice(0, 1), ["a=note&c=light"]);
  const note = await tapMsgs(h, "UX2", "a=note&c=light");
  assert.match(textOf(note), /光ムダ毛ケアの注意事項/);
  assert.match(textOf(note), /妊娠中・授乳中/);
  assert.ok(!URL_RE.test(textOf(note)));
  assert.ok(qrOf(note).includes("a=cat&c=light"));
  // VI / EN cũng trả đúng vùng
  assert.match(textOf(await send(h, "UX2v", "Triệt lông nách giá bao nhiêu?")), /¥1,650/);
  assert.match(textOf(await send(h, "UX2e", "How much is underarm hair removal?")), /¥1,650/);
});

test("UX3 Nam hỏi triệt lông → bảng riêng cho nam C4 + ai làm + không nhận VIO / toàn thân (menu bản 3, 21/12/2026)", async () => {
  const h = harness();
  for (const [u, q, re] of [
    ["UX3j", "メンズ脱毛はできますか", /両ワキ ¥2,200[\s\S]*女性スタッフ[\s\S]*男性スタッフ[\s\S]*VIO・全身は承っておりません/],
    ["UX3e", "Men hair removal?", /Both underarms: ¥2,200[\s\S]*female staff[\s\S]*male staff[\s\S]*do not offer men's VIO or full body/],
  ]) {
    const ms = await send(h, u, q);
    assert.match(textOf(ms), re, q);
    assert.doesNotMatch(textOf(ms), /¥1,650/);
    assert.ok(qrOf(ms).includes("a=note&c=menlight") && qrOf(ms).includes("a=cat&c=mens"));
  }
});

test("UX3b Menu bản 3 (giám đốc duyệt 21/12/2026): da mặt nam, combo, Privé, gói 6回/5回; không còn gói 12 lần / 1年プラン / 店頭でご案内", async () => {
  const h = harness();
  for (const [u, q, re] of [
    ["M1", "メンズフェイシャルはいくらですか", /メンズ ベーシックフェイシャル[\s\S]*¥6,050/],
    ["M2", "Chăm sóc da mặt cho nam giá bao nhiêu?", /¥6,050[\s\S]*¥9,350/],
    ["M3", "Petit Set はいくら", /¥5,980/],
    ["M4", "ネイルとフェイシャルのセットはありますか", /Petit Set[\s\S]*¥5,980|¥11,000[\s\S]*¥5,980/],
    ["M5", "6回コースはありますか？", /12％OFF[\s\S]*5回コース[\s\S]*¥24,200[\s\S]*6回コース[\s\S]*両ワキ/],
    ["M6", "Có gói 6 lần không?", /giảm 12%/],
    ["M7", "Yume プリヴェについて教えてください", /¥99,000[\s\S]*¥176,000[\s\S]*¥258,000[\s\S]*35％/],
    ["M8", "1年プランはありますか", /プリヴェ[\s\S]*¥99,000/],
    ["M9", "うるおいベーシックフェイシャルの料金", /¥5,500/],
    ["M10", "How much is the Aqua Veil Moisture Facial?", /¥7,700/],
    ["M11", "毛穴クレンジングフェイシャルはいくら", /¥8,800[\s\S]*¥7,700/],
    ["M12", "リチュアルの料金", /¥24,200/],
  ]) {
    const t = textOf(await send(h, u, q));
    assert.match(t, re, q);
    assert.doesNotMatch(t, /12回|12 lần|12-visit|店頭でご案内|tư vấn tại tiệm/, q);
  }
  // bấm nút: mọi nhóm mới trả được cả bảng lẫn lưu ý
  for (const c of ["special", "program", "mens", "menlight", "set"]) assert.match(textOf(await tapMsgs(h, "M20", `a=cat&c=${c}`)), /¥/, c);
  for (const c of ["special", "program", "mens", "menlight"]) assert.ok(textOf(await tapMsgs(h, "M21", `a=note&c=${c}`)).length > 40, c);
  assert.match(textOf(await tapMsgs(h, "M22", "a=courses")), /5回コース/);
});

test("UX4 Sửa định tuyến sai: 営業時間 → giờ mở cửa; 'nhận thẻ' → thanh toán; 'openings' không bị hiểu là còn chỗ", () => {
  assert.equal(route("営業時間は？").intent, "hours");
  assert.equal(route("Có nhận thẻ không?").intent, "payment");
  assert.equal(route("Tiệm có trả bằng thẻ được không?").intent, "payment");
  assert.notEqual(route("When is the grand opening?").intent, "availability");
  assert.equal(route("Do you have any openings tomorrow?").intent, "availability");
});

test("UX5 Hỏi còn chỗ → 2 lựa chọn; bấm 'スタッフに確認' → chuyển nhân viên (yêu cầu xem, chưa phải đặt lịch)", async () => {
  const h = harness();
  const ms = await send(h, "UX5", "明日の15時は空いていますか？");
  assert.match(textOf(ms), /自動応答では空き状況を確認できません/);
  assert.ok(qrOf(ms).includes(FACTS.bookingUrl.ja) && qrOf(ms).includes("a=availreq"));
  const req = await tapMsgs(h, "UX5", "a=availreq");
  const t = textOf(req);
  assert.match(t, /受付番号/);
  assert.match(t, /ご予約は確定していません|予約の確定ではありません|ご予約ではありません/);
  assert.doesNotMatch(t, /仮予約/);
  const u = await h.user("UX5");
  assert.equal(u.mode, "human");
  assert.equal(u.handoffBy, "availability");
  // Bấm lại khi đang chờ nhân viên → không tạo mã mới; trong 10 phút im lặng (không gửi lặp), sau đó chỉ báo đang chuyển
  assert.equal((await tapMsgs(h, "UX5", "a=availreq")).length, 0);
  h.advance(11 * MIN);
  const again = textOf(await tapMsgs(h, "UX5", "a=availreq"));
  assert.equal((await h.user("UX5")).code, u.code);
  assert.ok(again.length > 0);
  assert.equal((await h.user("UX5")).mode, "human");
});

test("UX6 Chưa hiểu lần 1 → hỏi lại kèm ví dụ; lần 2 liên tiếp trong 10 phút → tự chuyển nhân viên", async () => {
  const h = harness(); // BOT_MODE=faq, AI tắt
  const first = textOf(await send(h, "UX6", "近くにおすすめのカフェはありますか？"));
  assert.match(first, /読み取れませんでした/);
  assert.match(first, /例：/);
  assert.equal((await h.user("UX6")).mode ?? "bot", "bot");
  h.advance(2 * MIN);
  const second = textOf(await send(h, "UX6", "猫は好きですか"));
  assert.match(second, /スタッフにおつなぎいたします/);
  assert.match(second, /もう一度お送りいただく必要はありません/);
  const u = await h.user("UX6");
  assert.equal(u.mode, "human");
  assert.equal(u.handoffBy, "unknown");
  assert.equal(u.unknownAt ?? null, null);
});

test("UX7 Đếm 'chưa hiểu' về 0 khi khách hỏi câu trả lời được, hoặc quá 10 phút", async () => {
  const h = harness();
  await send(h, "UX7", "近くにおすすめのカフェはありますか？");
  assert.ok((await h.user("UX7")).unknownAt);
  await send(h, "UX7", "営業時間は？"); // trả lời được → đếm lại
  assert.equal((await h.user("UX7")).unknownAt ?? null, null);
  assert.match(textOf(await send(h, "UX7", "猫は好きですか")), /読み取れませんでした/);
  assert.equal((await h.user("UX7")).mode ?? "bot", "bot");

  const h2 = harness();
  await send(h2, "UX7b", "近くにおすすめのカフェはありますか？");
  h2.advance(11 * MIN);
  assert.match(textOf(await send(h2, "UX7b", "猫は好きですか")), /読み取れませんでした/);
  assert.equal((await h2.user("UX7b")).mode ?? "bot", "bot");
});

test("UX8 Địa chỉ / đỗ xe → tin bản đồ (location) mở ngay trong LINE, không dán link Google Maps", async () => {
  const h = harness();
  for (const [u, q] of [["UX8a", "住所を教えてください"], ["UX8b", "Tiệm ở đâu?"], ["UX8c", "Is there parking?"]]) {
    const ms = await send(h, u, q);
    const loc = ms.find((m) => m.type === "location");
    assert.ok(loc, q);
    assert.ok(loc.title.length <= 100 && loc.address.length <= 100);
    assert.equal(loc.latitude, FACTS.geo.lat);
    assert.equal(loc.longitude, FACTS.geo.lng);
    assert.equal(ms.at(-1), loc); // nút trả lời nhanh gắn vào tin cuối
    assert.ok(loc.quickReply?.items?.length);
    assert.ok(!textOf(ms).includes(FACTS.mapsUrl));
  }
});

test("UX9 Bảng giá: nút từng nhóm trả lời trong LINE; trang web là nút cuối (khách tự chọn)", async () => {
  const h = harness();
  const ms = await send(h, "UX9", "メニュー");
  const qr = qrOf(ms);
  for (const c of ["hand", "fixed", "tips", "foot", "facial", "light", "kids"]) assert.ok(qr.includes(`a=cat&c=${c}`), c);
  assert.equal(qr.at(-1), FACTS.menuUrl.ja);
  assert.ok(qr.length <= 13);
  const cat = await tapMsgs(h, "UX9", "a=cat&c=hand");
  assert.match(textOf(cat), /ワンカラー/);
  assert.ok(!URL_RE.test(textOf(cat)));
  // Nút giả / nhóm không có 注意事項 → bot im lặng, không lỗi
  assert.equal((await tapMsgs(h, "UX9", "a=note&c=hand")).length, 0);
  assert.equal((await tapMsgs(h, "UX9", "a=cat&c=zzz")).length, 0);
  // Nhãn nút ≤ 20 ký tự (giới hạn LINE)
  for (const i of ms.at(-1).quickReply.items) assert.ok(i.action.label.length <= 20, i.action.label);
});

test("UX10 Lời dặn AI: trả lời trong chat, không tự thêm link", () => {
  assert.match(systemPrompt(), /Answer inside the chat\. Do not add links/);
  assert.match(systemPrompt(), /Never send the customer to the website instead of answering/);
});
