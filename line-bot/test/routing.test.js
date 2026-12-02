// Chia khách theo chủ đề (móng / da mặt) và ngôn ngữ (ja / vi / en / tl) cho nhân viên phụ trách – giám đốc 1/12 "Ok giao box line".
// Kiểm: chữ tư vấn lấy nguyên văn từ docs/line/tra-loi-tu-dong.json, nhận chủ đề + ngôn ngữ, lưu theo khách,
// ADMIN_USERS có kỹ năng, /admin "Khách của tôi" / "Tất cả" / lọc / giao khách, luồng handoff có duyệt giữ nguyên.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { harness, textEvent, postbackEvent, ADMIN } from "./helpers.js";
import { CONSULT } from "../src/consult-data.js";
import { buildConsult, render } from "../tools/build-consult.mjs";
import { matchButton } from "../src/consult.js";
import { route } from "../src/intents.js";
import { parseUsers, readConfig } from "../src/config.js";
import { findForbidden } from "../src/safety.js";
import { hasPictograph } from "../src/text.js";
import { QR_LABELS } from "../src/answers.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOT = path.resolve(HERE, "..");
const SNAPSHOT = path.join(BOT, "data/tra-loi-tu-dong.json");
const REPO_JSON = path.resolve(BOT, "../docs/line/tra-loi-tu-dong.json");
const J = JSON.parse(fs.readFileSync(fs.existsSync(REPO_JSON) ? REPO_JSON : SNAPSHOT, "utf8"));
const entry = (lang, title) => J[lang].find((e) => e.title === title);
const TITLES = {
  nail: { ja: "ネイルの相談", vi: "VI Tư vấn móng", en: "EN Nail advice", tl: "TL Tungkol sa kuko" },
  skin: { ja: "肌の相談", vi: "VI Tư vấn da mặt", en: "EN Skin advice", tl: "TL Tungkol sa balat" },
};

const STAFF = "lan:Lan-matkhau-0001:nail+vi+ja,minh:Minh-matkhau-002:skin+ja+en";

/** Gửi 1 tin, trả về mảng tin bot trả lời (đủ cấu trúc, để kiểm từng bong bóng và nút). */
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
async function login(h, token) {
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token } });
  return ok.headers.get("set-cookie").split(";")[0];
}
const codeOf = async (h, userId) => (await h.user(userId)).code;
const has = (page, code) => page.includes(`<b>${code}</b>`);

test("R1 Dữ liệu tư vấn = nguyên văn JSON giai đoạn A (đúng 2 bong bóng, không icon, không từ cấm); tệp sinh khớp nguồn", () => {
  for (const kind of ["nail", "skin"]) {
    for (const lang of ["ja", "vi", "en", "tl"]) {
      const e = entry(lang, TITLES[kind][lang]);
      assert.ok(e, `${kind}/${lang}`);
      assert.equal(e.bubbles.length, 2);
      assert.deepEqual(CONSULT[kind][lang].bubbles, e.bubbles);
      assert.deepEqual(CONSULT[kind][lang].keywords, e.keywords);
      for (const b of e.bubbles) {
        assert.equal(hasPictograph(b), false, b);
        assert.deepEqual(findForbidden(b), [], b);
      }
    }
  }
  const gen = fs.readFileSync(path.join(BOT, "src/consult-data.js"), "utf8");
  assert.equal(gen, render(buildConsult(J), "docs/line/tra-loi-tu-dong.json"), "chạy lại: node tools/build-consult.mjs");
  // Nút trả lời nhanh móng / da mặt dùng đúng chữ nút giai đoạn A
  assert.deepEqual(QR_LABELS.nail.label, { ja: "ネイルの相談", vi: "Tư vấn móng", en: "Nail advice", tl: "Tungkol sa kuko" });
  assert.deepEqual(QR_LABELS.facial.label, { ja: "肌の相談", vi: "Tư vấn da mặt", en: "Skin advice", tl: "Tungkol sa balat" });
});

test("R2 Khách bấm 「ネイルの相談」→ đúng 2 bong bóng JSON, chủ đề nail, chuyển nhân viên (未対応)", async () => {
  const h = harness();
  await send(h, "R2", "こんにちは"); // lời chào lần đầu kèm dòng "自動応答" – để tin sau là nguyên văn
  const m = await send(h, "R2", "ネイルの相談");
  assert.deepEqual(m.map((x) => x.text), entry("ja", "ネイルの相談").bubbles);
  assert.ok(m[1].quickReply, "nút trả lời nhanh gắn vào bong bóng cuối");
  const u = await h.user("R2");
  assert.equal(u.topic, "nail");
  assert.equal(u.topicSource, "pick");
  assert.ok(u.topicAt);
  assert.equal(u.mode, "human");
  assert.equal(u.handoffStatus, "waiting");
  assert.equal(u.handoffBy, "consult");
  // Sau đó khách gửi chi tiết → bot im lặng để nhân viên trả lời
  assert.deepEqual(await send(h, "R2", "フレンチで、12月14日の15時希望です"), []);
});

test("R3 Mỗi ngôn ngữ: chữ nút tư vấn → trả đúng bong bóng JSON bằng ngôn ngữ của nút; lưu lang + topic", async () => {
  const h = harness();
  const cases = [
    ["R3vi", "Tư vấn da mặt", "vi", "skin"],
    ["R3en", "Nail advice", "en", "nail"],
    ["R3tl", "Tungkol sa balat", "tl", "skin"],
    ["R3ja", "肌の相談", "ja", "skin"],
  ];
  for (const [uid, text, lang, topic] of cases) {
    await send(h, uid, { vi: "xin chào", en: "hello", tl: "kumusta po", ja: "こんにちは" }[lang]);
    const m = await send(h, uid, text);
    assert.deepEqual(m.map((x) => x.text), entry(lang, TITLES[topic][lang]).bubbles, uid);
    const u = await h.user(uid);
    assert.equal(u.lang, lang, uid);
    assert.equal(u.topic, topic, uid);
    assert.ok(u.langAt, uid);
  }
});

test("R4 Menu tư vấn (rich menu / chữ nút) → chữ JSON + nút móng / da mặt đúng ngôn ngữ; postback a=facial trả bong bóng da mặt", async () => {
  const h = harness();
  await send(h, "R4", "Xin chào, cho em hỏi giờ mở cửa ạ");
  const pick = await tapMsgs(h, "R4", "a=consult");
  assert.equal(pick.length, 1);
  assert.equal(pick[0].text, entry("vi", "VI Tư vấn").bubbles[0]);
  assert.deepEqual(pick[0].quickReply.items.map((i) => i.action.label), ["Tư vấn móng", "Tư vấn da mặt", "Gặp nhân viên"]);
  assert.equal((await h.user("R4")).mode, "bot", "menu tư vấn chưa chuyển nhân viên");
  const skin = await tapMsgs(h, "R4", "a=facial");
  assert.deepEqual(skin.map((x) => x.text), entry("vi", "VI Tư vấn da mặt").bubbles);
  assert.equal((await h.user("R4")).topic, "skin");
  // Chữ nút menu của giai đoạn A (tiếng Nhật) cũng nhận được
  const m = await send(h, "R4b", "ネイル・フェイシャル相談");
  assert.match(m[0].text, /ご相談の内容を、下のボタンからお選びください。/);
  assert.deepEqual(m[0].quickReply.items.map((i) => i.action.label), ["ネイルの相談", "肌の相談", "スタッフに相談"]);
});

test("R5 Khách tự gõ: nhận chủ đề qua intents (gel, ネイル, 肌, da mặt, skin, kuko…), không nhầm 'dạ em' / 'mỏng' / set có cả hai", () => {
  const T = (s) => route(s).topic;
  assert.equal(T("ジェルネイルのオフはいくらですか"), "nail");
  assert.equal(T("爪が割れやすいです"), "nail");
  assert.equal(T("肌が乾燥しています"), "skin");
  assert.equal(T("Giá chăm sóc da mặt bao nhiêu?"), "skin");
  assert.equal(T("Cho em hỏi giá làm móng tay"), "nail");
  assert.equal(T("How much is a facial?"), "skin");
  assert.equal(T("Do you do gel extensions?"), "nail");
  assert.equal(T("Magkano po ang gel sa kuko?"), "nail");
  assert.equal(T("Para sa balat po ba?"), "skin");
  assert.equal(T("Dạ em muốn hỏi giờ mở cửa"), null);
  assert.equal(T("Dạ mình mong được tư vấn"), null);
  assert.equal(T("Beauty Set はいくら？"), null);
  assert.equal(T("ネイルとフェイシャルどちらも興味あります"), null);
  // Câu xin tư vấn có chủ đề → như bấm nút; hỏi giá thì trả bảng giá
  assert.equal(route("ネイルの相談をしたいです").intent, "consultNail");
  assert.equal(route("tư vấn da mặt giúp em").intent, "consultFacial");
  assert.equal(route("ネイルの相談ですが、いくらくらいですか").intent, "menu");
  // Chỉ khớp NGUYÊN câu với chữ nút
  assert.deepEqual(matchButton(" ネイルの相談 "), { kind: "nail", lang: "ja" });
  assert.equal(matchButton("ネイルの相談をしたいです"), null);
});

test("R6 Chủ đề: câu tự do chỉ ghi khi chưa có; khách bấm nút thì ghi đè; đang được nhân viên xử lý thì câu tự do không đổi", async () => {
  const h = harness();
  await send(h, "R6", "ジェルネイルのワンカラーはいくらですか");
  let u = await h.user("R6");
  assert.equal(u.topic, "nail");
  assert.equal(u.topicSource, "msg");
  assert.equal(u.mode, "bot", "chỉ gắn nhãn, không chuyển nhân viên");
  await send(h, "R6", "フェイシャルの料金を教えてください");
  assert.equal((await h.user("R6")).topic, "skin", "chủ đề đoán từ câu được cập nhật theo câu mới");
  await send(h, "R6", "ネイルの相談");
  u = await h.user("R6");
  assert.equal(u.topic, "nail");
  assert.equal(u.topicSource, "pick");
  await send(h, "R6", "あと肌も乾燥しています");
  assert.equal((await h.user("R6")).topic, "nail", "đã chọn bằng nút → câu tự do không ghi đè");
  // Đang ở chế độ nhân viên: bấm nút da mặt → bot trả bong bóng da mặt, chủ đề đổi, vẫn chờ nhân viên
  const m = await send(h, "R6", "肌の相談");
  assert.deepEqual(m.map((x) => x.text), entry("ja", "肌の相談").bubbles);
  u = await h.user("R6");
  assert.equal(u.topic, "skin");
  assert.equal(u.mode, "human");
  // Khách mới đang chờ nhân viên, chưa có chủ đề → câu tự do vẫn gắn nhãn (bot vẫn im lặng)
  await send(h, "R6b", "スタッフと話したい");
  assert.deepEqual(await send(h, "R6b", "ネイルのデザインの相談です、画像送ります"), []);
  assert.equal((await h.user("R6b")).topic, "nail");
});

test("R7 Ngôn ngữ: khách bấm chọn > đoán từ câu > hồ sơ LINE; chọn rồi thì giữ cho câu mơ hồ, câu viết rõ tiếng khác thì đổi (giám đốc 2/12)", async () => {
  // Hồ sơ LINE tiếng Việt nhưng khách viết tiếng Nhật → tiếng Nhật (câu khách viết thắng hồ sơ)
  const hv = harness({ profileLang: "vi" });
  await send(hv, "R7a", "営業時間を教えてください");
  assert.equal((await hv.user("R7a")).lang, "ja");
  // Câu mơ hồ → dùng hồ sơ LINE
  const he = harness({ profileLang: "en" });
  await send(he, "R7b", "ok?");
  let u = await he.user("R7b");
  assert.equal(u.lang, "en");
  assert.equal(u.langSource, "profile");
  // Bấm chọn "English" (hồ sơ ja) → en; câu mơ hồ (tên katakana, "ok") vẫn tiếng Anh.
  // Giám đốc 2/12: khách nhắn tiếng nào trả lời tiếng đó → câu viết rõ ràng bằng tiếng Nhật thì trả tiếng Nhật.
  const h = harness({ profileLang: "ja" });
  const m = await send(h, "R7c", "English");
  // Câu JSON EN mới (website d7881a2, 3/12): nhân viên nói tiếng Nhật, tiếng Việt; tiếng Anh qua công cụ dịch
  assert.match(m.map((x) => x.text).join("\n"), /Our staff speak Japanese and Vietnamese, and we reply in English with a translation tool\./);
  u = await h.user("R7c");
  assert.equal(u.lang, "en");
  assert.equal(u.langSource, "pick");
  const amb = await send(h, "R7c", "ワンカラー");
  assert.match(amb[0].text, /One colour|tax included/);
  assert.equal((await h.user("R7c")).langSource, "pick");
  const r = await send(h, "R7c", "営業時間は何時までですか");
  assert.match(r[0].text, /です。/);
  assert.doesNotMatch(r[0].text, /Latest|We're open|tax included/);
  assert.equal((await h.user("R7c")).lang, "ja");
  await send(h, "R7c", "English");
  await send(h, "R7c", "日本語");
  u = await h.user("R7c");
  assert.equal(u.lang, "ja");
  assert.equal(u.langSource, "pick");
  // "Tiếng Việt" / "Tagalog" cũng là nút chọn
  await send(h, "R7d", "Tiếng Việt");
  assert.equal((await h.user("R7d")).lang, "vi");
  await send(h, "R7e", "Tagalog");
  assert.equal((await h.user("R7e")).lang, "tl");
  // Giám đốc 2/12: hỏi "ベトナム語は話せますか" → đổi sang tiếng Việt, trả lời bằng tiếng Việt (chi tiết ở test L1–L4)
  const q = await send(h, "R7c", "ベトナム語は話せますか");
  assert.match(q[0].text, /tiếng Việt/);
  assert.doesNotMatch(q[0].text, /[぀-ヿ]/);
  u = await h.user("R7c");
  assert.equal(u.lang, "vi");
  assert.equal(u.langSource, "ask");
});

test("R8 ADMIN_USERS có kỹ năng: chủ đề + ngôn ngữ, mặc định tất cả, cảnh báo mục sai (không lộ mật khẩu)", () => {
  const p = parseUsers("lan:Lan-matkhau-0001:nail+vi+ja; minh:Minh-matkhau-002:skin:ja+en\nquanly:Quanly-mk-00003,x:short,owner:Owner-matkhau-01,an:An-matkhau-0004:all,binh:Binh-matkhau-05:nail+xx,lan:Lan-trung-00006");
  assert.deepEqual(p.users.map((u) => [u.name, u.topics, u.langs]), [
    ["lan", ["nail"], ["ja", "vi"]],
    ["minh", ["skin"], ["ja", "en"]],
    ["quanly", ["nail", "skin"], ["ja", "vi", "en", "tl"]],
    ["an", ["nail", "skin"], ["ja", "vi", "en", "tl"]],
    ["binh", ["nail"], ["ja", "vi", "en", "tl"]],
  ]);
  const w = p.warnings.join("\n");
  assert.match(w, /x: mật khẩu ngắn/);
  assert.match(w, /"owner"/);
  assert.match(w, /binh: không hiểu kỹ năng "xx"/);
  assert.match(w, /lan: trùng tên/);
  assert.doesNotMatch(w, /matkhau|trung-0/i, "cảnh báo không chứa mật khẩu");
  assert.equal(readConfig({ ADMIN_USERS: STAFF }).adminUsers.length, 2);
});

test("R9 /admin: nhân viên mặc định thấy 'Khách của tôi' theo kỹ năng; khách không ai phụ trách hiện cho mọi người; chủ thấy tất cả", async () => {
  const h = harness({ env: { ADMIN_USERS: STAFF } });
  await send(h, "A", "Tư vấn móng"); //           vi + nail → lan
  await send(h, "B", "肌の相談"); //               ja + skin → minh
  await send(h, "C", "What time do you close?"); // en, chưa rõ chủ đề → minh (biết en)
  await send(h, "D", "ネイルの相談"); //            ja + nail → lan
  await send(h, "E", "Tungkol sa kuko"); //       tl + nail → không ai biết tl → hiện cho mọi người
  const c = {};
  for (const k of "ABCDE") c[k] = await codeOf(h, k);

  const lan = await (await h.adminWeb("/admin", { cookie: await login(h, "Lan-matkhau-0001") })).text();
  assert.match(lan, /class="on" href="\/admin\?view=mine">自分の担当 \/ Khách của tôi \(3\)/);
  assert.deepEqual("ABCDE".split("").filter((k) => has(lan, c[k])), ["A", "D", "E"]);
  assert.match(lan, /phụ trách: Móng · ja, vi/);
  assert.match(lan, /không ai có kỹ năng phù hợp/);
  assert.match(lan, /ネイル \/ Móng/);
  assert.match(lan, /Tiếng Việt/);
  assert.doesNotMatch(lan, /Lan-matkhau|Minh-matkhau/, "không lộ mật khẩu");

  const minh = await (await h.adminWeb("/admin", { cookie: await login(h, "Minh-matkhau-002") })).text();
  assert.deepEqual("ABCDE".split("").filter((k) => has(minh, c[k])), ["B", "C", "E"]);

  const ownerCookie = await login(h, ADMIN);
  const own = await (await h.adminWeb("/admin", { cookie: ownerCookie })).text();
  assert.deepEqual("ABCDE".split("").filter((k) => has(own, c[k])), ["A", "B", "C", "D", "E"]);
  assert.match(own, /class="on" href="\/admin\?view=all">すべて/);
  // Tab "Tất cả" của nhân viên + lọc chủ đề / ngôn ngữ
  const lanAll = await (await h.adminWeb("/admin?view=all", { cookie: await login(h, "Lan-matkhau-0001") })).text();
  assert.deepEqual("ABCDE".split("").filter((k) => has(lanAll, c[k])), ["A", "B", "C", "D", "E"]);
  const f1 = await (await h.adminWeb("/admin?view=all&topic=nail&lang=ja", { cookie: ownerCookie })).text();
  assert.deepEqual("ABCDE".split("").filter((k) => has(f1, c[k])), ["D"]);
  const f2 = await (await h.adminWeb("/admin?view=all&topic=none", { cookie: ownerCookie })).text();
  assert.deepEqual("ABCDE".split("").filter((k) => has(f2, c[k])), ["C"]);
  const f3 = await (await h.adminWeb("/admin?view=all&lang=tl", { cookie: ownerCookie })).text();
  assert.deepEqual("ABCDE".split("").filter((k) => has(f3, c[k])), ["E"]);
});

test("R10 /admin: 対応開始 → người nhận thành người phụ trách; giao tay cho người khác (người mới phải 対応開始); bỏ giao; ghi nhật ký", async () => {
  const h = harness({ env: { ADMIN_USERS: STAFF } });
  await send(h, "A", "Tư vấn móng");
  const code = await codeOf(h, "A");
  const lanCookie = await login(h, "Lan-matkhau-0001");
  const minhCookie = await login(h, "Minh-matkhau-002");
  await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "accept", view: "mine" }, cookie: lanCookie });
  let u = await h.user("A");
  assert.equal(u.assignee, "lan");
  assert.equal(u.handoffStatus, "active");
  // Giao cho minh (da mặt) – trang sau thao tác vẫn ở tab "Khách của tôi"
  const after = await (await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "assign", to: "minh", view: "mine" }, cookie: lanCookie })).text();
  assert.match(after, new RegExp(`${code}: đã giao cho minh \\(chờ người mới bấm 対応開始\\)`));
  assert.match(after, /class="on" href="\/admin\?view=mine"/);
  assert.equal(has(after, code), false, "không còn trong hộp của lan");
  u = await h.user("A");
  assert.equal(u.assignee, "minh");
  assert.equal(u.assignedBy, "lan");
  assert.equal(u.handoffStatus, "waiting");
  const minh = await (await h.adminWeb("/admin", { cookie: minhCookie })).text();
  assert.ok(has(minh, code));
  assert.match(minh, /担当: minh/);
  // Tên không có trong ADMIN_USERS → từ chối
  const bad = await (await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "assign", to: "ghost" }, cookie: minhCookie })).text();
  assert.match(bad, /không có nhân viên &quot;ghost&quot;/);
  assert.equal((await h.user("A")).assignee, "minh");
  // Bỏ giao → về hộp theo kỹ năng (vi + nail → lan)
  await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "assign", to: "" }, cookie: minhCookie });
  assert.equal((await h.user("A")).assignee, null);
  const lan2 = await (await h.adminWeb("/admin", { cookie: lanCookie })).text();
  assert.ok(has(lan2, code));
  // Kết thúc hỗ trợ → về bot, giữ người phụ trách cho lần sau
  await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "accept" }, cookie: lanCookie });
  await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "bot" }, cookie: lanCookie });
  u = await h.user("A");
  assert.equal(u.mode, "bot");
  assert.equal(u.assignee, "lan");
  const log = (await h.adminApi({ act: "audit" })).json.rows.map((r) => `${r.actor}:${r.action}:${r.code}`);
  assert.ok(log.includes(`lan:assign:minh:${code}`));
  assert.ok(log.includes(`minh:assign:-:${code}`));
  assert.ok(log.includes(`lan:accept:${code}`));
});

test("R11 API: list có lang / topic / người phụ trách; assign kiểm tên; luồng duyệt bật lại vẫn như cũ", async () => {
  const h = harness({ env: { ADMIN_USERS: STAFF } });
  await send(h, "K", "Nail advice");
  const code = await codeOf(h, "K");
  let rows = (await h.adminApi({ act: "list" })).json.rows;
  const row = rows.find((r) => r.code === code);
  assert.equal(row.lang, "en");
  assert.equal(row.topic, "nail");
  assert.equal(row.handoffStatus, "waiting");
  assert.equal("userId" in row, false, "không lộ userId LINE");
  assert.equal((await h.adminApi({ act: "assign", code, to: "nobody" })).status, 400);
  assert.equal((await h.adminApi({ act: "assign", code, to: "lan" })).json.assignee, "lan");
  rows = (await h.adminApi({ act: "list" })).json.rows;
  assert.equal(rows.find((r) => r.code === code).assignee, "lan");
  // Khách bấm "xin bật lại" → chỉ là yêu cầu; nhân viên bật lại ở /admin
  const req = await tapMsgs(h, "K", "a=resume");
  assert.match(req[0].text, /asked our staff/);
  assert.equal((await h.user("K")).mode, "human");
  await h.adminApi({ act: "mode", code, mode: "bot" });
  assert.equal((await h.user("K")).mode, "bot");
});

test("R12 Nhân viên đã bị xóa khỏi ADMIN_USERS → khách về hộp chung; chủ thấy cảnh báo cấu hình, nhân viên không thấy", async () => {
  const h = harness({ env: { ADMIN_USERS: `${STAFF},x:short,binh:Binh-matkhau-05:nail+xx` } });
  await send(h, "Z", "Tư vấn móng");
  const code = await codeOf(h, "Z");
  await h.store.assign({ code, to: "old", now: h.now, by: "owner" });
  const own = await (await h.adminWeb("/admin", { cookie: await login(h, ADMIN) })).text();
  assert.match(own, /担当: old \(không còn tài khoản\)/);
  assert.match(own, /ADMIN_USERS: x: mật khẩu ngắn/);
  assert.match(own, /ADMIN_USERS: binh: không hiểu kỹ năng &quot;xx&quot;/);
  const lan = await (await h.adminWeb("/admin", { cookie: await login(h, "Lan-matkhau-0001") })).text();
  assert.ok(has(lan, code), "vi + nail → về hộp của lan");
  assert.doesNotMatch(lan, /ADMIN_USERS:/);
});

test("R13 Xóa dữ liệu (khách gửi データ削除) xóa cả ngôn ngữ, chủ đề, người phụ trách", async () => {
  const h = harness({ env: { ADMIN_USERS: STAFF } });
  await send(h, "Q", "肌の相談");
  await h.adminApi({ act: "mode", code: await codeOf(h, "Q"), mode: "bot" });
  await h.store.assign({ code: await codeOf(h, "Q"), to: "minh", now: h.now, by: "owner" });
  await send(h, "Q", "データ削除");
  assert.equal(await h.user("Q"), null);
});
