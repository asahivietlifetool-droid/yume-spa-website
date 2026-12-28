// 期間限定 ネイルモデル募集 (giám đốc 18/12/2026; menu-data.js cat "model", A10, campaign: true, period).
// Kiểm: kho giá thường không có A10; câu trả lời = nguyên văn 2 bong bóng JSON giai đoạn A, đúng ngôn ngữ; chuyển nhân viên móng;
// hạn đọc từ menu-data.js (18/2/2027 23:59 giờ Nhật còn, 19/2/2027 00:00 hết → bot như trước);
// câu hỏi giá nail / triệt lông / da mặt không đổi; từ khóa ngắn ("モデル", "Model", "Mẫu nail"…) không làm hiểu nhầm câu khác.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { harness, textEvent } from "./helpers.js";
import { KB } from "../src/kb-data.js";
import { CONSULT } from "../src/consult-data.js";
import { idByCode, kbText } from "../src/kb.js";
import { route } from "../src/intents.js";
import { matchButton } from "../src/consult.js";
import { A } from "../src/answers.js";
import { MODEL_PERIOD, MODEL_PAUSE, modelPaused, modelActive, modelGreetingLine, jstDate } from "../src/campaign.js";
import { findForbidden } from "../src/safety.js";
import { hasPictograph } from "../src/text.js";
import { buildKb, loadMenu } from "../tools/build-kb.mjs";
import { buildConsult } from "../tools/build-consult.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOT = path.resolve(HERE, "..");
const SNAPSHOT = path.join(BOT, "data/tra-loi-tu-dong.json");
const REPO_JSON = path.resolve(BOT, "../docs/line/tra-loi-tu-dong.json");
const J = JSON.parse(fs.readFileSync(fs.existsSync(REPO_JSON) ? REPO_JSON : SNAPSHOT, "utf8"));
const TITLE = { ja: "ネイルモデル", vi: "VI Làm mẫu nail", en: "EN Nail model", tl: "TL Nail model" };
const entry = (lang) => J[lang].find((e) => e.title === TITLE[lang]);
const LANGS = ["ja", "vi", "en", "tl"];

const M = loadMenu();
const MODEL_CAT = M.cats.find((c) => c.id === "model");
// Mốc giờ Nhật (UTC+9)
const DURING = Date.parse("2026-12-20T05:00:00Z"); // 20/12/2026 14:00
const END = Date.parse("2027-02-18T14:59:00Z"); // 18/2/2027 23:59 – còn
const AFTER = Date.parse("2027-02-18T15:00:00Z"); // 19/2/2027 00:00 – hết
const LAST_DAY_2PM = Date.parse("2027-02-18T05:00:00Z"); // 18/2/2027 14:00
const NEXT_DAY_2PM = Date.parse("2027-02-19T05:00:00Z"); // 19/2/2027 14:00

async function send(h, userId, text) {
  const ev = textEvent(userId, text);
  await h.post([ev]);
  const r = h.repliesFor(ev.replyToken);
  return r.length ? r[0].body.messages : [];
}
const textOf = (ms) => ms.map((m) => m.text || "").join("\n");
const qrOf = (ms) => (ms.at(-1)?.quickReply?.items || []).map((i) => i.action.uri || i.action.data);
const MODEL_TEXT = new RegExp(["ネイルモデル募集", "Tuyển mẫu nail", "Nail models wanted"].join("|"));

test("M1 Kho giá thường KHÔNG có đợt làm mẫu A10; hạn chỉ đọc từ menu-data.js", () => {
  assert.ok(MODEL_CAT?.campaign, "menu-data.js có cat model (campaign: true)");
  assert.ok(!KB.cats.some((c) => c.id === "model" || c.no === MODEL_CAT.no), "không có nhóm A10");
  assert.ok(!KB.items.some((i) => i.cat === "model" || String(i.code).startsWith(`${MODEL_CAT.no}-`)), "không có món A10-*");
  assert.equal(idByCode(`${MODEL_CAT.no}-1`), null);
  assert.doesNotMatch(kbText(), /ネイルモデル|Nail model|A10/);
  // Chỉ còn thông tin hạn (không giá, không tên món)
  assert.deepEqual(KB.campaigns, [{ id: "model", no: MODEL_CAT.no, t: { ja: MODEL_CAT.t.ja, vi: MODEL_CAT.t.vi, en: MODEL_CAT.t.en }, period: [...MODEL_CAT.period], ...(MODEL_CAT.pause ? { pause: [...MODEL_CAT.pause] } : {}) }]);
  assert.deepEqual(MODEL_PERIOD, [...MODEL_CAT.period]);
  // Mục có thời hạn thiếu period → dựng lỗi (không lặng lẽ thành món thường)
  const bad = { ...M, cats: [...M.cats.filter((c) => !c.campaign), { ...MODEL_CAT, period: undefined }] };
  assert.throws(() => buildKb(bad), /period/);
  // Đổi period trong menu-data.js là đổi hạn của bot (một chỗ duy nhất)
  const moved = buildKb({ ...M, cats: M.cats.map((c) => (c.campaign ? { ...c, period: ["2026-12-19", "2027-03-31"] } : c)) });
  assert.deepEqual(moved.campaigns[0].period, ["2026-12-19", "2027-03-31"]);
  assert.deepEqual(moved.items, buildKb(M).items);
});

test("M2 Câu làm mẫu = nguyên văn JSON 4 ngôn ngữ (2 bong bóng, không icon, không từ cấm); dòng câu chào lấy từ greeting", () => {
  for (const lang of LANGS) {
    const e = entry(lang);
    assert.ok(e, lang);
    assert.equal(e.bubbles.length, 2, lang);
    assert.deepEqual(CONSULT.model[lang].bubbles, e.bubbles, lang);
    assert.deepEqual(CONSULT.model[lang].keywords, e.keywords, lang);
    for (const b of e.bubbles) {
      assert.equal(hasPictograph(b), false, b);
      assert.deepEqual(findForbidden(b), [], b);
      assert.doesNotMatch(b, /美白|永久脱毛|治療|改善|マッサージ/);
    }
  }
  assert.ok(J.greeting[0].split("\n").includes(CONSULT.modelGreeting.ja));
  assert.match(CONSULT.modelGreeting.ja, /ネイルモデル/);
  // Sau hạn xóa 4 câu khỏi JSON → dựng vẫn chạy, bot không còn câu làm mẫu; xóa thiếu ngôn ngữ → báo lỗi
  const without = Object.fromEntries(Object.entries(J).map(([k, v]) => [k, Array.isArray(v) && k !== "greeting" ? v.filter((e) => !Object.values(TITLE).includes(e.title)) : v]));
  const built = buildConsult(without);
  assert.equal(built.model, null);
  assert.equal(built.modelGreeting, null);
  const partial = { ...J, tl: J.tl.filter((e) => e.title !== TITLE.tl) };
  assert.throws(() => buildConsult(partial), /thiếu ngôn ngữ/);
});

test("M3 Hỏi làm mẫu bằng 4 ngôn ngữ (đúng từ khóa hoặc câu tự gõ, mã A10) → đúng 2 bong bóng, chuyển nhân viên móng", async () => {
  const h = harness({ now: DURING });
  const cases = [
    ["Mja1", "ネイルモデル", "ja"],
    ["Mja2", "ネイルモデル希望です。日程を相談したいです", "ja"],
    ["Mja3", "ねいるもでる", "ja"],
    ["Mja4", "ジェル載せ放題はいくらですか", "ja"],
    ["Mja4b", "ジェルのせ放題はいくらですか", "ja"],
    ["Mja4c", "のせ放題", "ja"],
    ["Mja5", "A10-4でお願いします", "ja"],
    ["Mja6", "モデル", "ja"],
    ["Mvi1", "Làm mẫu nail", "vi"],
    ["Mvi2", "Tiệm còn tuyển mẫu không ạ?", "vi"],
    ["Mvi3", "Em muốn làm mẫu nail ạ", "vi"],
    ["Men1", "Nail model", "en"],
    ["Men2", "Are you still looking for nail models?", "en"],
    ["Mtl1", "Nail model po", "tl"],
    ["Mtl2", "Mag-model", "tl"],
    ["Mtl3", "Pwede po bang mag nail model?", "tl"],
  ];
  for (const [uid, text, lang] of cases) {
    const m = await send(h, uid, text);
    const want = entry(lang).bubbles;
    assert.equal(m.length, 2, `${uid}: ${textOf(m)}`);
    assert.ok(m[0].text.endsWith(want[0]), uid); // tin đầu tiên với khách có thêm dòng "trợ lý tự động" ở đầu
    assert.equal(m[1].text, want[1], uid);
    assert.deepEqual(qrOf(m), ["a=menu", "a=access", "a=hours"], uid); // không có nút WEB予約: làm mẫu đặt qua chat
    const u = await h.user(uid);
    assert.equal(u.lang, lang, uid);
    assert.equal(u.topic, "nail", uid);
    assert.equal(u.mode, "human", uid);
    assert.equal(u.handoffStatus, "waiting", uid);
    assert.equal(u.handoffBy, "model", uid);
  }
  // Khách gửi ngày giờ / kiểu muốn làm → bot im lặng để nhân viên trả lời ("Simple" không bị hiểu thành giá 定額 thường)
  assert.deepEqual(await send(h, "Mja1", "12月21日の15時、Simpleでお願いします"), []);
  // Đã chọn tiếng Tagalog (nút ngôn ngữ) rồi gõ từ khóa tiếng Anh → vẫn trả lời tiếng Tagalog
  await send(h, "Mtl9", "Tagalog");
  assert.deepEqual((await send(h, "Mtl9", "Nail model")).map((x) => x.text), entry("tl").bubbles);
  // Đúng từ khóa lúc nhân viên đang xử lý → gửi lại câu làm mẫu (như nút cố định), không đổi trạng thái
  assert.deepEqual((await send(h, "Mja1", "ネイルモデル")).map((x) => x.text), entry("ja").bubbles);
  assert.equal((await h.user("Mja1")).handoffStatus, "waiting");
});

test("M4 Hạn: 18/2/2027 23:59 (giờ Nhật) còn, 19/2/2027 00:00 hết → bot cư xử như trước, câu chào không nhắc làm mẫu", async () => {
  assert.equal(jstDate(END), "2027-02-18");
  assert.equal(jstDate(AFTER), "2027-02-19");
  assert.equal(modelActive(END), true);
  assert.equal(modelActive(AFTER), false);
  assert.equal(modelActive(Date.parse("2026-12-18T14:00:00Z")), true, "18/12 (đã đăng tuyển) cũng trả lời");

  const before = harness({ now: END });
  const m = await send(before, "Mend", "ネイルモデル");
  assert.deepEqual(m.map((x) => x.text.slice(-60)), entry("ja").bubbles.map((b) => b.slice(-60)));
  assert.equal((await before.user("Mend")).mode, "human");
  assert.match(textOf(await send(before, "Mend-g", "こんにちは")), /ネイルモデル/);

  const after = harness({ now: AFTER });
  for (const [uid, q] of [["Ma1", "ネイルモデル"], ["Ma2", "Làm mẫu nail"], ["Ma3", "Nail model"], ["Ma4", "Mag-model"], ["Ma5", "A10-4でお願いします"], ["Ma6", "ネイルモデル希望です"]]) {
    assert.equal(matchButton(q, AFTER), null, q);
    assert.notEqual(route(q, { now: AFTER }).intent, "model", q);
    const t = textOf(await send(after, uid, q));
    assert.doesNotMatch(t, MODEL_TEXT, q);
    assert.equal((await after.user(uid)).mode, "bot", q);
  }
  // "như trước": câu trả lời giống hệt khi chưa có đợt làm mẫu (ネイルモデル → chưa hiểu, hỏi lại)
  assert.ok(after.logs.some((l) => l.intent === "unknown"));
  assert.doesNotMatch(textOf(await send(after, "Ma-g", "こんにちは")), /ネイルモデル/);

  // Câu chào của bot: dòng làm mẫu chỉ tiếng Nhật, chỉ trong hạn
  const g = (lang, now) => A.greeting({ lang, now, code: "1", flags: {}, items: [], cat: null }).map((x) => x.text).join("\n");
  assert.ok(g("ja", END).includes(modelGreetingLine("ja", END)));
  assert.doesNotMatch(g("ja", AFTER), /ネイルモデル/);
  assert.equal(modelGreetingLine("ja", AFTER), null);
  for (const lang of ["vi", "en", "tl"]) assert.equal(g(lang, END), g(lang, AFTER), lang);
});

test("M4b Tạm ngưng 28/12/2026 – hết 5/1/2027 (giám đốc 28/12): báo ngày nhận lại, không mời, không chuyển nhân viên; 6/1 tự mời lại", async () => {
  assert.deepEqual(MODEL_PAUSE, ["2026-12-28", "2027-01-05"]);
  const at = (s) => Date.parse(`${s}+09:00`);
  for (const [s, on] of [["2026-12-27T23:59:00", false], ["2026-12-28T00:00:00", true], ["2027-01-05T23:59:00", true], ["2027-01-06T00:00:00", false]]) {
    assert.equal(modelPaused(at(s)), on, s);
    assert.equal(modelActive(at(s)), !on, s);
  }
  const RE = { ja: /1月5日までお休み.*1月6日から再開/, vi: /tạm ngưng nhận làm mẫu nail tới hết ngày 5\/1\. Từ 6\/1/, en: /not taking nail models.*again on 6 January/, tl: /hanggang Enero 5\. .*simula Enero 6/ };
  const h = harness({ now: at("2026-12-28T15:30:00") });
  for (const [uid, q, l] of [["P1", "ネイルモデル", "ja"], ["P2", "ネイルモデル希望です", "ja"], ["P3", "Làm mẫu nail", "vi"], ["P4", "Nail model", "en"], ["P5", "Mag-model", "tl"], ["P6", "A10-4でお願いします", "ja"]]) {
    const t = textOf(await send(h, uid, q));
    assert.match(t, RE[l], q);
    assert.doesNotMatch(t, MODEL_TEXT, q);
    assert.equal((await h.user(uid)).mode, "bot", q);
  }
  assert.doesNotMatch(textOf(await send(h, "P7", "こんにちは")), /ネイルモデル/);
  const back = harness({ now: at("2027-01-06T10:00:00") });
  assert.match(textOf(await send(back, "Q1", "ネイルモデル")), MODEL_TEXT);
});

test("M5 Câu hỏi thường (giá nail, triệt lông, da mặt…) trả lời như cũ; câu dễ nhầm không thành làm mẫu", async () => {
  const normal = [
    ["ワンカラーはいくらですか", /¥5,500/],
    ["ジェルネイルのワンカラーはいくらですか", /¥5,500/],
    ["Simpleはいくら", /¥6,600/],
    ["ワキ脱毛はいくら？", /¥1,650/],
    ["フェイシャルはいくらですか", /¥5,500/],
    ["Sơn gel một màu bao nhiêu?", /¥5,500/],
    ["Triệt lông nách giá bao nhiêu?", /¥1,650/],
    ["Giá chăm sóc da mặt bao nhiêu?", /¥5,500/],
    ["How much is a facial?", /¥5,500/],
    ["How much is underarm hair removal?", /¥1,650/],
    ["Magkano po ang one colour gel?", /¥5,500/],
    ["Magkano po ang facial?", /¥5,500/],
    ["メニュー", /¥/],
    ["オフ料金はいくら？", /¥/],
  ];
  const during = harness({ now: LAST_DAY_2PM });
  const after = harness({ now: NEXT_DAY_2PM });
  let i = 0;
  for (const [q, re] of normal) {
    const a = route(q, { now: LAST_DAY_2PM });
    const b = route(q, { now: NEXT_DAY_2PM });
    assert.notEqual(a.intent, "model", q);
    assert.deepEqual([a.intent, a.items, a.cat, a.topic], [b.intent, b.items, b.cat, b.topic], q);
    const uid = `M5-${i++}`;
    const td = await send(during, uid, q);
    const ta = await send(after, uid, q);
    assert.match(textOf(td), re, q);
    assert.deepEqual(td, ta, `${q}: trả lời trong hạn phải giống hệt sau hạn`);
    assert.equal((await during.user(uid)).mode, "bot", q);
  }
  // Từ khóa ngắn chỉ khớp khi khách gửi đúng nguyên chữ; trong câu dài không làm hiểu nhầm
  for (const q of [
    "モデルナのワクチンを打った後でも大丈夫ですか",
    "モデルさんみたいな爪にしたい",
    "What model is your hair removal machine?",
    "Cho em xem mẫu nail với",
    "Em muốn làm mẫu này giá bao nhiêu",
    "Làm màu nail gì đẹp?",
    "Màu nail",
    "lam mau nail",
  ]) {
    assert.notEqual(route(q, { now: DURING }).intent, "model", q);
    assert.equal(matchButton(q, DURING), null, q);
  }
  // Ưu tiên giữ nguyên: xin gặp nhân viên, hủy lịch
  assert.equal(route("ネイルモデルについてスタッフと話したい", { now: DURING }).intent, "handoff");
  assert.equal(route("ネイルモデルの予約をキャンセルしたい", { now: DURING }).intent, "cancel");
});
