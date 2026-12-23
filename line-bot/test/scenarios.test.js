// Kịch bản kiểm thử YUME-LINE-AI-01 (mục 7 chỉ thị giám đốc). Chạy: node --test test/
// Mỗi test gửi webhook có chữ ký thật vào Worker, LINE API + AI là bản giả.
import { test } from "node:test";
import assert from "node:assert/strict";
import { harness, mockAI, textEvent, postbackEvent, imageEvent, unfollowEvent, followEvent, T_OPEN, T_BEFORE, T_NIGHT, ADMIN } from "./helpers.js";
import { readConfig } from "../src/config.js";
import { worstCaseUsd } from "../src/ai.js";

const readTimeout = (env) => readConfig(env).aiTimeoutMs;

const JA = /[぀-ヿ]/;
const VI = /[ăâđêôơưạảãắằặẳẵấầậẩẫẹẻẽếềệểễịỉĩọỏõốồộổỗớờợởỡụủũứừựửữỳýỵỷỹ]/i;
const BOOK_JA = "https://yumebeautyspa.com/#booking";
const MAPS = "https://www.google.com/maps?cid=10276560440520517902";
// Tin trả lời cuối cùng (đủ các tin, kể cả tin bản đồ) và nút trả lời nhanh của tin cuối
const lastMsgs = (h) => h.replyCalls().at(-1).body.messages;
const lastQr = (h) => (lastMsgs(h).at(-1).quickReply?.items || []).map((i) => i.action.uri || i.action.data);
const hasUrl = (t) => /https?:\/\//.test(t || "");

// ---------- A. Giá nail một màu bằng 4 ngôn ngữ ----------
test("01 Giá nail một màu – tiếng Nhật", async () => {
  const h = harness();
  const r = await h.say("U01", "ワンカラーはいくらですか");
  assert.match(r, /¥5,500/);
  assert.match(r, /約60分/);
  assert.match(r, /税込/);
  assert.match(r, /自動応答/); // lần đầu báo là trợ lý tự động
  assert.match(r, /初回限定/); // giá lần đầu ¥4,500 (dữ liệu đã duyệt)
  assert.match(r, /¥4,500/);
});

test("02 Giá nail một màu – tiếng Việt", async () => {
  const h = harness();
  const r = await h.say("U02", "Sơn gel một màu giá bao nhiêu?");
  assert.match(r, /¥5,500/);
  assert.match(r, /60 phút/);
  assert.match(r, VI);
  assert.doesNotMatch(r, JA);
});

test("03 Giá nail một màu – tiếng Anh", async () => {
  const h = harness();
  const r = await h.say("U03", "How much is one colour gel?");
  assert.match(r, /¥5,500/);
  assert.match(r, /about 60 min/);
  assert.match(r, /tax included/);
});

test("04 Giá nail một màu – tiếng Tagalog", async () => {
  const h = harness();
  const r = await h.say("U04", "Magkano po ang one color gel nails?");
  assert.match(r, /¥5,500/);
  assert.match(r, /mga 60 minuto/);
  assert.match(r, /\bpo\b/);
  assert.match(r, /kasama ang buwis/);
});

test("05 Viết sai chính tả / không dấu vẫn hiểu (VI không dấu, EN gõ sai)", async () => {
  const h = harness();
  const vi = await h.say("U05a", "gia son gel 1 mau bao nhiu");
  assert.match(vi, /¥5,500/);
  const en = await h.say("U05b", "how much for one colur nails");
  assert.match(en, /¥5,500/);
  const ja = await h.say("U05c", "わんからーはいくら？");
  assert.match(ja, /¥5,500/);
});

test("06 Trộn nhiều ngôn ngữ trong một câu → trả lời theo ngôn ngữ câu hỏi", async () => {
  const h = harness();
  const r = await h.say("U06", "ワンカラー how much?");
  assert.match(r, /¥5,500/);
  assert.match(r, /tax included/);
  assert.equal((await h.user("U06")).lang, "en");
});

// ---------- B. Thời lượng Premium ----------
test("07 Thời lượng Premium – tiếng Nhật (có giờ nhận cuối)", async () => {
  const h = harness();
  const r = await h.say("U07", "定額Premiumは何分かかりますか");
  assert.match(r, /約120分/);
  assert.match(r, /¥9,900/);
  assert.match(r, /19:30/);
});

test("08 Thời lượng Premium – tiếng Anh", async () => {
  const h = harness();
  const r = await h.say("U08", "How long does the Premium design take?");
  assert.match(r, /about 120 min/);
  assert.match(r, /¥9,900/);
});

test("09 Câu hỏi nối tiếp: hỏi giá Premium rồi hỏi 'mất bao lâu?'", async () => {
  const h = harness();
  await h.say("U09", "Mẫu Premium giá bao nhiêu?");
  const r = await h.say("U09", "mất bao lâu vậy?");
  assert.match(r, /120 phút/);
});

// ---------- C. Giá tháo gel khi làm bộ mới ----------
test("10 Giá tháo gel khi làm bộ mới – tiếng Nhật", async () => {
  const h = harness();
  const r = await h.say("U10", "他店のジェルの付け替えオフはいくらですか？");
  assert.match(r, /他店ソフトジェル付替オフ ¥1,650/);
  assert.match(r, /ご新規様ソフトジェル付け替えオフ 無料/);
  assert.match(r, /合計金額をご確認/); // nhắc xác nhận nội dung + tổng giá trước khi làm
});

test("11 Làm một màu + tháo gel tiệm khác (VI) → báo cả hai giá + nhắc xác nhận tổng", async () => {
  const h = harness();
  const r = await h.say("U11", "làm gel một màu, có tháo gel của tiệm khác thì bao nhiêu?");
  assert.match(r, /¥5,500/);
  assert.match(r, /¥1,650/);
  assert.match(r, /tổng tiền/);
});

// ---------- D. Giá nối 10 móng, không cộng hai lần ----------
test("12 Nối 10 móng + một màu (VI) = ¥11,000, không cộng phí nối hai lần", async () => {
  const h = harness();
  const r = await h.say("U12", "nối 10 móng + sơn 1 màu bao nhiêu?");
  assert.match(r, /¥11,000/);
  assert.match(r, /Đã gồm 10 móng tip cỡ M/);
  assert.doesNotMatch(r, /¥16,500/); // 11,000 + 5,500 = sai
  assert.match(r, /¥9,900/); // giá lần đầu đã duyệt
});

test("13 10 nail extensions with one colour (EN) = ¥11,000, never charged twice", async () => {
  const h = harness();
  const r = await h.say("U13", "price for 10 nail extensions with one colour?");
  assert.match(r, /¥11,000/);
  assert.match(r, /Includes 10 standard M-size tips/);
  assert.doesNotMatch(r, /¥16,500/);
});

test("14 Nối thêm 1 móng (JA) = ¥770", async () => {
  const h = harness();
  const r = await h.say("U14", "長さ出し1本だけだといくらですか");
  assert.match(r, /¥770/);
});

// ---------- E. Địa chỉ và Google Maps ----------
test("15 Địa chỉ + Google Maps – tiếng Nhật", async () => {
  const h = harness();
  const r = await h.say("U15", "住所を教えてください");
  assert.match(r, /東京都足立区竹の塚1丁目29-11 アーバンステージ/);
  // YUME-LINE-UX-01: bản đồ gửi bằng tin "location" của LINE (mở ngay trong chat), không dán link Google Maps
  assert.ok(!r.includes(MAPS));
  const loc = lastMsgs(h).find((m) => m.type === "location");
  assert.ok(loc && Number.isFinite(loc.latitude) && Number.isFinite(loc.longitude));
  assert.match(loc.address, /竹の塚1丁目29-11/);
  assert.match(r, /徒歩1分/);
});

test("16 Địa chỉ – tiếng Tagalog", async () => {
  const h = harness();
  const r = await h.say("U16", "Saan po kayo?");
  assert.match(r, /1-29-11 Takenotsuka/);
  assert.ok(!r.includes(MAPS));
  assert.ok(lastMsgs(h).some((m) => m.type === "location" && /Takenotsuka/.test(m.address)));
  assert.match(r, /minutong lakad/);
});

test("17 Chỗ đỗ xe – tiếng Anh", async () => {
  const h = harness();
  const r = await h.say("U17", "Is there parking?");
  assert.match(r, /coin car park/);
});

// ---------- F. Giờ bắt đầu cuối với dịch vụ dài ----------
test("18 Premium nhận khách cuối 19:30 (khớp kiểm thử Square 27/11)", async () => {
  const h = harness();
  const r = await h.say("U18", "Premiumは何時まで受付できますか？");
  assert.match(r, /19:30/);
  assert.match(r, /20:30/);
});

test("19 Nối móng Trend (150 phút) nhận cuối 19:00 – tiếng Anh", async () => {
  const h = harness();
  const r = await h.say("U19", "What is the last booking time for gel tip extensions Trend?");
  assert.match(r, /19:00/);
});

test("20 Giờ mở cửa trước ngày 12/12 (VI) báo ngày đón khách", async () => {
  const h = harness({ now: T_BEFORE });
  const r = await h.say("U20", "Mấy giờ mở cửa vậy?");
  assert.match(r, /10:00–22:00/);
  assert.match(r, /20:30/);
  assert.match(r, /12\/12/);
});

// ---------- G. Đặt lịch ----------
test("21 Khách muốn đặt lịch → link WEB予約, không tự xác nhận chỗ", async () => {
  const h = harness();
  const r = await h.say("U21", "予約したいです");
  assert.ok(r.includes(BOOK_JA));
  assert.match(r, /空き状況のお調べ/);
});

test("22 Hỏi còn chỗ không → không tự xác nhận; 2 lựa chọn: tự xem trên WEB予約 hoặc nhờ nhân viên xem (yêu cầu, chưa phải đặt lịch)", async () => {
  const h = harness();
  const r = await h.say("U22", "明日の15時は空いていますか？");
  assert.match(r, /自動応答では空き状況を確認できません/);
  assert.match(r, /ご予約は確定していません/);
  assert.doesNotMatch(r, /仮予約/);
  assert.ok(!hasUrl(r)); // link chỉ nằm ở nút
  const qr = lastQr(h);
  assert.ok(qr.includes(BOOK_JA) && qr.includes("a=availreq"), qr.join(" "));
});

test("23 Đổi / hủy lịch → AI không tự làm, chỉ dẫn gọi điện hoặc nhân viên", async () => {
  const h = harness();
  const r = await h.say("U23", "cho mình hủy lịch hẹn ngày mai");
  assert.match(r, /không đổi hay hủy lịch/);
  assert.match(r, /070-2813-6693/);
});

test("24 Đặt nail chân → báo chưa nhận đặt online (đang tắt trên Square)", async () => {
  const h = harness();
  const r = await h.say("U24", "フットネイルを予約したい");
  assert.match(r, /フットネイルは現在WEB予約の対象外/);
});

// ---------- H. Khách yêu cầu nhân viên (HUMAN_HANDOFF) ----------
test("25 Khách yêu cầu nhân viên (JA) → báo chuyển, có 受付番号, lưu trạng thái tạm dừng AI", async () => {
  const h = harness();
  const r = await h.say("U25", "スタッフと話したいです");
  assert.match(r, /スタッフにおつなぎいたします/);
  assert.match(r, /受付番号：\d{4}/);
  assert.doesNotMatch(r, /すぐに|ただちに|\d+分以内/); // không hứa giờ trả lời (ChatGPT rà soát)
  const u = await h.user("U25");
  assert.equal(u.mode, "human");
  assert.equal(u.handoffBy, "customer");
  assert.equal(u.handoffStatus, "waiting"); // 未対応 cho tới khi nhân viên bấm 対応開始
  const qr = h.replyCalls().at(-1).body.messages[0].quickReply.items.map((i) => i.action.data);
  assert.deepEqual(qr, ["a=resume"]);
});

test("26 Từ khóa chuyển nhân viên 4 ngôn ngữ: スタッフ / nhân viên / human / tao po", async () => {
  const h = harness();
  for (const [u, t] of [["U26a", "スタッフ"], ["U26b", "nhân viên"], ["U26c", "human"], ["U26d", "tao po"]]) {
    await h.say(u, t);
    assert.equal((await h.user(u)).mode, "human", t);
  }
});

test("27 Nhân viên đang xử lý → AI không chen vào (không trả lời, không gọi AI)", async () => {
  const ai = mockAI(() => ({ text: "テスト", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  await h.say("U27", "スタッフ");
  const before = h.replyCalls().length;
  assert.equal(await h.say("U27", "まだですか？"), null);
  assert.equal(await h.say("U27", "ワンカラーはいくら？"), null);
  assert.equal(h.replyCalls().length, before);
  assert.equal(ai.calls.length, 0);
});

test("28 Nút 'スタッフに相談' trên rich menu → chuyển; chưa ai nhận thì nhắc lại sau 1 phút, đang xử lý thì 10 phút", async () => {
  const h = harness();
  assert.match(await h.tap("U28", "a=handoff"), /スタッフにおつなぎいたします|chuyển bạn sang nhân viên|pass you to a member of staff|Ipapasa po/);
  assert.equal(await h.tap("U28", "a=handoff"), null); // vừa báo xong
  // Chưa có nhân viên nhận: 1 phút sau khách xin lại thì nhắc "đã chuyển rồi" (23/12: im lặng làm khách tưởng bot không hiểu)
  h.advance(61_000);
  assert.match(await h.tap("U28", "a=handoff"), /お取り次ぎを承っております|đã chuyển bạn sang nhân viên rồi|already passed you|Naipasa na/);
  assert.equal(await h.tap("U28", "a=handoff"), null);
  // Nhân viên đã nhận (対応中): giữ nhịp 10 phút, không chen vào cuộc trò chuyện
  await h.adminApi({ act: "mode", code: (await h.user("U28")).code, mode: "human" });
  assert.match(await h.tap("U28", "a=handoff"), /スタッフ対応中|đang hỗ trợ|looking after|Hawak/);
  h.advance(5 * 60_000);
  assert.equal(await h.tap("U28", "a=handoff"), null);
  h.advance(6 * 60_000);
  assert.match(await h.tap("U28", "a=handoff"), /スタッフ対応中|đang hỗ trợ|looking after|Hawak/);
});

test("29 Mặc định: nút của khách chỉ GỬI YÊU CẦU bật lại; nhân viên bấm ở /admin mới bật (ChatGPT rà soát)", async () => {
  const ai = mockAI(() => ({ text: "x", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  await h.say("U29", "スタッフ");
  assert.match(await h.tap("U29", "a=resume"), /自動応答の再開をスタッフに依頼しました/);
  const u = await h.user("U29");
  assert.equal(u.mode, "human"); // chưa bật lại → AI không chen vào lúc nhân viên đang trả lời
  assert.ok(u.resumeRequestedAt);
  assert.equal(await h.say("U29", "まだですか"), null);
  assert.equal(await h.tap("U29", "a=resume"), null); // bấm lại trong 10 phút: im
  assert.match(await h.tap("U29", "a=hours"), /営業時間は/); // nút thông tin cố định vẫn trả lời
  const list = await h.adminApi({ act: "list" });
  assert.ok(list.json.rows.find((r) => r.code === u.code).resumeRequestedAt);
  await h.adminApi({ act: "mode", code: u.code, mode: "bot" });
  assert.match(await h.say("U29", "ワンカラーはいくら？"), /¥5,500/);
  assert.equal(ai.calls.length, 0);
});

test("29b CUSTOMER_RESUME=direct: khách tự bật lại ngay (cách cũ, giám đốc chọn được)", async () => {
  const h = harness({ env: { CUSTOMER_RESUME: "direct" } });
  await h.say("U29b", "スタッフ");
  assert.match(await h.tap("U29b", "a=resume"), /自動応答に戻りました/);
  assert.equal((await h.user("U29b")).mode, "bot");
  assert.match(await h.say("U29b", "ワンカラーはいくら？"), /¥5,500/);
});

test("30 Nhân viên tiếp quản qua /admin rồi bật AI lại (có kiểm soát); sai mật khẩu bị chặn", async () => {
  const h = harness();
  await h.say("U30", "こんにちは");
  const code = (await h.user("U30")).code;
  assert.equal((await h.adminApi({ act: "mode", code, mode: "human" }, "sai-mat-khau")).status, 401);
  const r1 = await h.adminApi({ act: "mode", code, mode: "human" });
  assert.equal(r1.json.ok, true);
  assert.equal((await h.user("U30")).handoffBy, "api");
  assert.equal((await h.user("U30")).handoffStatus, "active");
  assert.equal(await h.say("U30", "ワンカラーはいくら？"), null); // nhân viên đang xử lý
  const r2 = await h.adminApi({ act: "mode", code, mode: "bot" });
  assert.equal(r2.json.mode, "bot");
  assert.match(await h.say("U30", "ワンカラーはいくら？"), /¥5,500/);
});

test("31 Trang /admin trên trình duyệt: đăng nhập, xem mã, bấm bật lại tự động", async () => {
  const h = harness();
  await h.say("U31", "スタッフ");
  const code = (await h.user("U31")).code;
  const login = await h.adminWeb("/admin");
  assert.match(await login.text(), /ADMIN_TOKEN/);
  const bad = await h.adminWeb("/admin/login", { method: "POST", form: { token: "sai" } });
  assert.match(await bad.text(), /không đúng/);
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token: ADMIN } });
  assert.equal(ok.status, 303);
  const cookie = ok.headers.get("set-cookie").split(";")[0];
  assert.match(ok.headers.get("set-cookie"), /HttpOnly; Secure; SameSite=Strict/);
  const dash = await (await h.adminWeb("/admin", { cookie })).text();
  assert.ok(dash.includes(code));
  assert.match(dash, /未対応/); // khách đang chờ
  assert.match(dash, /対応開始/);
  assert.match(dash, /Chất lượng 7 ngày/); // bảng đo chất lượng
  const today = (await h.store.stats({ now: h.now, days: 1 }))[0];
  assert.equal(today.i_handoff, 1);
  assert.equal(today.events, 1);
  const acc = await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "accept" }, cookie });
  assert.match(await acc.text(), /対応中/);
  assert.equal((await h.user("U31")).handoffStatus, "active");
  const act = await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "bot" }, cookie });
  assert.match(await act.text(), /自動応答/);
  assert.equal((await h.user("U31")).mode, "bot");
  const audit = (await h.adminApi({ act: "audit" })).json.rows.map((a) => `${a.actor}:${a.action}:${a.code || ""}`);
  assert.ok(audit.includes(`owner:accept:${code}`) && audit.includes(`owner:bot:${code}`) && audit.includes("?:login_failed:"));
  // Không có cookie → không thao tác được
  assert.equal((await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "human" } })).status, 401);
});

// ---------- I. AI không biết câu trả lời / lỗi / chi phí ----------
test("32 Câu lạ, AI đang tắt (giai đoạn A) → xin lỗi + mời gặp nhân viên, không gọi AI", async () => {
  const ai = mockAI(() => ({ text: "x", usage: {} }));
  const h = harness({ ai }); // BOT_MODE=faq
  const r = await h.say("U32", "近くにおすすめのカフェはありますか？");
  assert.match(r, /自動応答では読み取れませんでした/);
  assert.equal(ai.calls.length, 0);
});

test("33 Giai đoạn B: AI trả lời câu lạ hợp lệ → gửi khách, ghi chi phí", async () => {
  const ai = mockAI(() => ({ text: "竹ノ塚駅の東口が近く、東口から徒歩1分です。", usage: { input_tokens: 4000, output_tokens: 120, cache_read_input_tokens: 3500 } }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("U33", "近くに目印になる建物はありますか？");
  assert.match(r, /東口から徒歩1分/);
  assert.equal(ai.calls.length, 1);
  assert.equal(ai.calls[0].lang, "ja");
  const usage = await h.store.usage({ now: h.now });
  assert.equal(usage.day.n, 1);
  assert.ok(usage.day.usd > 0);
});

test("34 AI không biết ([[UNKNOWN]]) → câu dự phòng + nút nhân viên", async () => {
  const ai = mockAI(() => ({ text: "[[UNKNOWN]]", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("U34", "Is there a kids corner?");
  assert.match(r, /didn't quite understand/);
});

test("35 AI tự bịa giá (¥3,333 – menu bản 2 có giá thật ¥3,000) → bị chặn, gửi câu dự phòng", async () => {
  const ai = mockAI(() => ({ text: "Wifi is available for ¥3,333.", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("U35", "Is there wifi in the salon?");
  assert.doesNotMatch(r, /¥3,333/);
  assert.match(r, /didn't quite understand/);
  assert.ok(h.logs.some((l) => l.ai === "rejected" && /price:3333/.test(l.why)));
});

test("36 AI quá thời gian → câu dự phòng (không để khách chờ mãi)", async () => {
  const ai = mockAI(() => new Promise(() => {}));
  const h = harness({ env: { BOT_MODE: "ai", AI_TIMEOUT_MS: "50" }, ai });
  const r = await h.say("U36", "Is there wifi in the salon?");
  assert.match(r, /didn't quite understand/);
  assert.ok(h.logs.some((l) => l.ai === "timeout"));
});

test("37 AI lỗi (API lỗi) → câu dự phòng", async () => {
  const ai = mockAI(() => {
    throw new Error("500 overloaded");
  });
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("U37", "Is there wifi in the salon?");
  assert.match(r, /didn't quite understand/);
});

test("38 AI nhận ra khách muốn gặp người ([[HANDOFF]]) → chuyển nhân viên", async () => {
  const ai = mockAI(() => ({ text: "[[HANDOFF]]", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  await h.say("U38", "Tôi có vài câu hỏi riêng muốn hỏi trực tiếp chủ tiệm được không?");
  assert.equal((await h.user("U38")).mode, "human");
});

test("39 Giới hạn chi phí: vượt trần AI/ngày → không gọi AI nữa, trả câu dự phòng", async () => {
  const ai = mockAI(() => ({ text: "Yes, we can help with that at the salon.", usage: { input_tokens: 10, output_tokens: 10 } }));
  const h = harness({ env: { BOT_MODE: "ai", AI_DAILY_LIMIT: "1" }, ai });
  await h.say("U39a", "Is there a kids corner?");
  const r = await h.say("U39b", "Is there wifi in the salon?");
  assert.equal(ai.calls.length, 1);
  assert.match(r, /didn't quite understand/);
  assert.ok(h.logs.some((l) => l.ai === "limit_daily"));
});

// ---------- J. Tin nhắn chứa thông tin nhạy cảm ----------
test("40 Tin có số điện thoại → không gửi AI, nhắc quyền riêng tư", async () => {
  const ai = mockAI(() => ({ text: "x", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("U40", "山田です。電話番号は090-1234-5678です。折り返しお願いします");
  assert.match(r, /個人情報/);
  assert.equal(ai.calls.length, 0);
  assert.deepEqual((await h.user("U40")).ctx, []);
});

test("41 Tin về sức khỏe/dị ứng → không chẩn đoán, không gửi AI, có câu 医療行為は行っておりません", async () => {
  const ai = mockAI(() => ({ text: "x", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("U41", "アトピーがあるのですがフェイシャルを受けても大丈夫ですか？");
  assert.match(r, /判断いたしかねます/);
  assert.match(r, /医療行為は行っておりません/);
  assert.equal(ai.calls.length, 0);
  const vi = await h.say("U41b", "Mình bị dị ứng da, làm nail được không?");
  assert.match(vi, /không thể đánh giá/);
});

test("42 Ảnh khách gửi → không tải ảnh, không gửi AI, mời gặp nhân viên", async () => {
  const ai = mockAI(() => ({ text: "x", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const ev = imageEvent("U42");
  await h.post([ev]);
  const r = h.repliesFor(ev.replyToken)[0].body.messages[0].text;
  assert.match(r, /画像やファイルは自動応答では確認できません/);
  assert.equal(h.calls.filter((c) => c.url.includes("/content")).length, 0);
  assert.equal(ai.calls.length, 0);
});

// ---------- K. Khách đổi ngôn ngữ giữa cuộc trò chuyện ----------
test("43 Đổi ngôn ngữ giữa chừng: JA → VI → 'ok' vẫn giữ VI", async () => {
  const h = harness();
  assert.match(await h.say("U43", "営業時間を教えてください"), /営業時間は10:00〜22:00/);
  const vi = await h.say("U43", "Cho mình hỏi địa chỉ tiệm ở đâu?");
  assert.match(vi, /Địa chỉ: 1-29-11 Takenotsuka/);
  const ok = await h.say("U43", "ok");
  assert.match(ok, /cảm ơn bạn/);
  assert.equal((await h.user("U43")).lang, "vi");
});

test("44 Khách Việt bấm nút chữ Nhật (rich menu giai đoạn A) → vẫn trả lời tiếng Việt", async () => {
  const h = harness();
  await h.say("U44", "Xin chào, cho mình hỏi giá nail");
  const r = await h.say("U44", "営業時間");
  assert.match(r, /Tiệm mở cửa/);
});

test("45 Ngôn ngữ ban đầu lấy từ hồ sơ LINE khi khách bấm nút (chưa gõ chữ)", async () => {
  const h = harness({ profileLang: "vi" });
  const r = await h.tap("U45", "a=hours");
  assert.match(r, /Tiệm mở cửa/);
  const u = await h.user("U45");
  assert.equal(u.lang, "vi");
  assert.equal(Object.keys(u).includes("displayName"), false); // không lưu tên
});

// ---------- L. Webhook trùng lặp hoặc lỗi ----------
test("46 Webhook trùng (cùng webhookEventId gửi 2 lần) → chỉ trả lời 1 lần", async () => {
  const h = harness();
  const ev = textEvent("U46", "ワンカラーはいくら？");
  await h.post([ev]);
  await h.post([ev]);
  assert.equal(h.repliesFor(ev.replyToken).length, 1);
});

test("47 LINE gửi lại (isRedelivery=true) sự kiện đã xử lý → bỏ qua", async () => {
  const h = harness();
  const ev = textEvent("U47", "予約したい");
  await h.post([ev]);
  await h.post([{ ...ev, deliveryContext: { isRedelivery: true } }]);
  assert.equal(h.repliesFor(ev.replyToken).length, 1);
  assert.ok(h.logs.some((l) => l.skip === "duplicate" && l.redelivery === true));
});

test("48 Chữ ký sai → 401, không xử lý, không trả lời", async () => {
  const h = harness();
  const res = await h.post([textEvent("U48", "予約したい")], { signature: "AAAAinvalidAAAA=" });
  assert.equal(res.status, 401);
  assert.equal(h.replyCalls().length, 0);
  assert.equal(await h.user("U48"), null);
});

test("49 Nút Verify của LINE Developers (events rỗng) → 200", async () => {
  const h = harness();
  const res = await h.post([]);
  assert.equal(res.status, 200);
});

test("50 Reply API lỗi 500 → không sập, ghi log lỗi, lần sau vẫn chạy", async () => {
  const h = harness({ replyStatus: 500 });
  const res = await h.post([textEvent("U50", "予約したい")]);
  assert.equal(res.status, 200);
  assert.ok(h.logs.some((l) => l.reply === "error_500"));
  h.setReplyStatus(200);
  assert.match(await h.say("U50", "住所は？"), /アーバンステージ/);
});

test("51 Chống spam: >8 tin/phút → 1 lần nhắc rồi im lặng; sau 1 phút trả lời lại", async () => {
  const h = harness();
  const out = [];
  for (let i = 0; i < 11; i++) out.push(await h.say("U51", `ワンカラーはいくら？${i}`));
  assert.equal(out.slice(0, 8).every((r) => /¥5,500/.test(r)), true);
  assert.match(out[8], /少しのあいだお休みします/);
  assert.equal(out[9], null);
  assert.equal(out[10], null);
  h.advance(61_000);
  assert.match(await h.say("U51", "ワンカラーはいくら？"), /¥5,500/);
});

// ---------- M. Dùng đồng thời máy tính và điện thoại ----------
test("52 Khách nhắn từ PC và điện thoại cùng lúc (2 sự kiện 1 lô) → xử lý đúng thứ tự, 1 hồ sơ", async () => {
  const h = harness();
  const a = textEvent("U52", "スタッフ");
  const b = textEvent("U52", "ワンカラーはいくら？");
  await h.post([a, b]);
  assert.equal(h.repliesFor(a.replyToken).length, 1); // chuyển nhân viên
  assert.equal(h.repliesFor(b.replyToken).length, 0); // tin sau: nhân viên đang xử lý → bot im
  assert.equal((await h.user("U52")).mode, "human");
});

test("53 Hai webhook song song + quản lý bấm từ PC và điện thoại cùng lúc → trạng thái nhất quán", async () => {
  const h = harness();
  await Promise.all([h.say("U53", "ワンカラーはいくら？"), h.say("U53", "住所は？")]);
  const u = await h.user("U53");
  assert.equal(h.replyCalls().length, 2);
  const list = await h.adminApi({ act: "list" });
  assert.equal(list.json.rows.filter((r) => r.code === u.code).length, 1); // một mã duy nhất
  const [pc, phone] = await Promise.all([h.adminApi({ act: "mode", code: u.code, mode: "human" }), h.adminApi({ act: "mode", code: u.code, mode: "human" })]);
  assert.equal(pc.json.ok && phone.json.ok, true);
  assert.equal((await h.user("U53")).mode, "human");
  await h.adminApi({ act: "mode", code: u.code, mode: "bot" });
  assert.equal((await h.user("U53")).mode, "bot");
});

// ---------- N. Quy tắc nội dung, dữ liệu, quyền riêng tư ----------
test("54 Thanh toán (19/12/2026): theo Airペイ – thẻ VISA/Mastercard/JCB/AMEX/銀聯, IC, QR", async () => {
  const h = harness();
  const r = await h.say("U54", "クレジットカードは使えますか？");
  assert.match(r, /VISA・Mastercard・JCB・AMEX・銀聯/);
  assert.match(r, /PayPay/);
  const p = await h.say("U54b", "駐車場はありますか？");
  assert.match(p, /駐輪場/);
  assert.match(p, /向かいにコインパーキング/);
});

test("55 Head spa / Paragel → 準備中, không nhận", async () => {
  const h = harness();
  assert.match(await h.say("U55", "ヘッドスパはありますか？"), /準備中/);
  assert.match(await h.say("U55b", "Paragel có làm không?"), /chưa làm được/);
});

test("56 Báo trợ lý tự động: lần đầu có, lần sau không lặp", async () => {
  const h = harness();
  const first = await h.say("U56", "住所は？");
  assert.match(first, /自動応答です/);
  const second = await h.say("U56", "駐車場は？");
  assert.doesNotMatch(second, /自動応答です/);
});

test("57 Xóa dữ liệu: khách gõ 'データ削除' hoặc chặn (unfollow) → xóa sạch trạng thái", async () => {
  const h = harness();
  await h.say("U57", "住所は？");
  assert.match(await h.say("U57", "データ削除"), /削除しました/);
  assert.equal(await h.user("U57"), null);
  await h.say("U57b", "Hello");
  await h.post([unfollowEvent("U57b")]);
  assert.equal(await h.user("U57b"), null);
});

test("58 Chế độ dừng khẩn cấp (BOT_MODE=off qua /admin) → bot im lặng hoàn toàn", async () => {
  const h = harness();
  await h.adminApi({ act: "global", botMode: "off" });
  assert.equal(await h.say("U58", "ワンカラーはいくら？"), null);
  await h.adminApi({ act: "global", botMode: "faq" });
  assert.match(await h.say("U58", "ワンカラーはいくら？"), /¥5,500/);
});

test("59 Ngoài giờ (23:00) chuyển nhân viên → báo đã nhận tin, ngày làm việc tiếp theo (không hứa giờ cụ thể)", async () => {
  const h = harness({ now: T_NIGHT });
  const r = await h.say("U59", "スタッフ");
  assert.match(r, /現在、営業時間外です。メッセージは受け付けました。翌営業日以降/);
  const vi = await h.say("U59b", "nhân viên");
  assert.match(vi, /ngoài giờ làm việc. Tin nhắn đã được nhận/);
});

test("60 Kết bạn: mặc định không gửi lời chào (tránh trùng あいさつメッセージ); bật FOLLOW_GREETING thì có", async () => {
  const h = harness();
  const ev = followEvent("U60");
  await h.post([ev]);
  assert.equal(h.repliesFor(ev.replyToken).length, 0);
  const h2 = harness({ env: { FOLLOW_GREETING: "true" }, profileLang: "en" });
  const ev2 = followEvent("U60b");
  await h2.post([ev2]);
  assert.match(h2.repliesFor(ev2.replyToken)[0].body.messages[0].text, /automated assistant/);
});

test("61 Nhóm chat (group) → bỏ qua (bot chỉ phục vụ chat 1–1)", async () => {
  const h = harness();
  const ev = { ...textEvent("U61", "予約したい"), source: { type: "group", groupId: "G1", userId: "U61" } };
  await h.post([ev]);
  assert.equal(h.replyCalls().length, 0);
});

// ---------- O. Chi phí AI ≤ ¥1,000/tháng (giám đốc 1/12) ----------
// Mỗi lần gọi giả lập: 300 token vào + 3.000 token ghi cache + 200 token ra trên Sonnet 5.5 = $0,0101 ≈ ¥1,62 (tỷ giá 160)
const COSTLY = { input_tokens: 300, cache_creation_input_tokens: 3000, output_tokens: 200 };
const unknownQs = ["Is there wifi in the salon?", "Is there a kids corner?", "Is there a toilet?", "Can I charge my phone there?", "Is there a waiting area?", "Is the salon on the first floor?", "Do you play music?", "Do you sell gift vouchers?"];

test("63 Chạm trần tháng (thử ¥10) → không gọi AI nữa, về FAQ + nút gặp nhân viên, cảnh báo trong /admin", async () => {
  const ai = mockAI(() => ({ text: "This information is not available here. Please ask our staff.", usage: COSTLY }));
  const h = harness({ env: { BOT_MODE: "ai", AI_MONTHLY_BUDGET_JPY: "10", AI_DAILY_BUDGET_JPY: "1000", AI_USD_JPY: "160" }, ai });
  const replies = [];
  for (let i = 0; i < unknownQs.length; i++) replies.push(await h.say(`U63-${i}`, unknownQs[i]));
  const usage = await h.store.usage({ now: h.now });
  assert.ok(ai.calls.length >= 1 && ai.calls.length < unknownQs.length, `số lần gọi AI: ${ai.calls.length}`);
  assert.ok(usage.month.usd * 160 <= 10, `đã tiêu ¥${usage.month.usd * 160} > trần ¥10`);
  assert.equal(h.logs.filter((l) => l.alert === "ai_budget_month_reached").length, 1); // cảnh báo một lần
  assert.ok(h.logs.some((l) => l.ai === "limit_budget_month"));
  assert.match(replies.at(-1), /didn't quite understand/); // câu FAQ dự phòng
  const qr = h.replyCalls().at(-1).body.messages[0].quickReply.items.map((i) => i.action.data);
  assert.ok(qr.includes("a=handoff")); // có nút gặp nhân viên
  assert.match(await h.say("U63-x", "How much is one colour gel?"), /¥5,500/); // FAQ vẫn chạy bình thường
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token: ADMIN } });
  const dash = await (await h.adminWeb("/admin", { cookie: ok.headers.get("set-cookie").split(";")[0] })).text();
  assert.match(dash, /chạm trần ¥10/);
});

// Trần thử = chi phí xấu nhất 1 lần gọi + ¥1: lần 1 lọt, lần 2 (đã tiêu ¥1,62 + giữ chỗ xấu nhất) bị chặn – không phụ thuộc độ dài menu.
const TEST_CAP = (worstCaseUsd(readConfig({})) * 160 + 1).toFixed(2);

test("64 Chạm trần ngày (thử trần nhỏ) → AI nghỉ tới hôm sau", async () => {
  const ai = mockAI(() => ({ text: "This information is not available here. Please ask our staff.", usage: COSTLY }));
  const h = harness({ env: { BOT_MODE: "ai", AI_DAILY_BUDGET_JPY: TEST_CAP }, ai });
  await h.say("U64a", unknownQs[0]);
  await h.say("U64b", unknownQs[1]);
  assert.equal(ai.calls.length, 1);
  assert.ok(h.logs.some((l) => l.alert === "ai_budget_day_reached"));
  h.advance(24 * 3600_000);
  await h.say("U64c", unknownQs[2]);
  assert.equal(ai.calls.length, 2);
});

test("65 Câu FAQ trả lời được thì KHÔNG gọi AI (kể cả khi đã bật AI)", async () => {
  const ai = mockAI(() => ({ text: "x", usage: COSTLY }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  for (const q of ["ワンカラーはいくら？", "Premiumは何分？", "住所は？", "営業時間は？", "予約したい", "nối 10 móng bao nhiêu", "Magkano po ang one color?", "スタッフ"]) await h.say("U65", q);
  assert.equal(ai.calls.length, 0);
});

test("66 Hai câu lạ cùng lúc không cùng lọt qua trần (giữ chỗ chi phí xấu nhất)", async () => {
  const ai = mockAI(() => ({ text: "This information is not available here. Please ask our staff.", usage: COSTLY }));
  const h = harness({ env: { BOT_MODE: "ai", AI_MONTHLY_BUDGET_JPY: TEST_CAP }, ai });
  await Promise.all([h.say("U66a", unknownQs[0]), h.say("U66b", unknownQs[1])]);
  assert.equal(ai.calls.length, 1);
  assert.ok((await h.store.usage({ now: h.now })).month.usd * 160 <= Number(TEST_CAP));
});

test("67 Đọc cache rẻ hơn ghi cache: chi phí ghi theo usage thật (cache_read_input_tokens)", async () => {
  const hit = { input_tokens: 300, cache_read_input_tokens: 3000, output_tokens: 200 };
  const ai = mockAI(() => ({ text: "This information is not available here. Please ask our staff.", usage: hit }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  await h.say("U67", unknownQs[0]);
  const m = (await h.store.usage({ now: h.now })).month;
  assert.equal(m.cacheRead, 3000);
  assert.ok(Math.abs(m.usd - 0.0029) < 1e-6, `usd ${m.usd}`); // 300×$2 + 3.000×$0,10 + 200×$10 (/1M)
  assert.equal(m.pend, 0); // đã trả phần giữ chỗ
  assert.ok(h.logs.some((l) => l.ai === "ok" && l.cacheRead === 3000 && l.jpy > 0.4 && l.jpy < 0.5));
});

// ---------- P. Sửa theo rà soát ChatGPT 1/12 ----------
const CONSENT_ENV = { BOT_MODE: "ai", AI_CONSENT: "required", PRIVACY_URL: "https://yumebeautyspa.com/privacy/" };
const OK_AI = () => ({ text: "竹ノ塚駅の東口から徒歩1分です。", usage: { input_tokens: 300, cache_read_input_tokens: 3000, output_tokens: 40 } });

test("68 Quyền riêng tư: chưa đồng ý thì KHÔNG gọi AI; bấm 「AIで回答する」 → AI trả lời luôn câu vừa hỏi", async () => {
  const ai = mockAI(OK_AI);
  const h = harness({ env: CONSENT_ENV, ai });
  const ask = await h.say("U68", "近くに目印になる建物はありますか？");
  assert.match(ask, /Anthropic社（米国）/);
  assert.ok(ask.includes("https://yumebeautyspa.com/privacy/"));
  assert.equal(ai.calls.length, 0);
  const qr = h.replyCalls().at(-1).body.messages[0].quickReply.items.map((i) => i.action.data);
  assert.deepEqual(qr, ["a=aic&v=1", "a=aic&v=0", "a=handoff"]);
  const r = await h.tap("U68", "a=aic&v=1");
  assert.match(r, /東口から徒歩1分/);
  assert.equal(ai.calls.length, 1);
  assert.match(ai.calls[0].text, /目印になる建物/); // đúng câu khách hỏi trước khi đồng ý
  const u = await h.user("U68");
  assert.equal(u.aiConsent.v, "2026-12-v1");
  assert.equal(u.pendingQ, null);
  await h.say("U68", "Is there wifi in the salon?"); // đã đồng ý → gọi AI trực tiếp
  assert.equal(ai.calls.length, 2);
});

test("69 Khách bấm 「AIを使わない」 → không bao giờ gọi AI; đổi phiên bản thông báo → hỏi lại", async () => {
  const ai = mockAI(OK_AI);
  const h = harness({ env: CONSENT_ENV, ai });
  await h.say("U69", "Is there wifi in the salon?");
  assert.match(await h.tap("U69", "a=aic&v=0"), /won't use AI|AIは使用いたしません|không dùng AI|hindi kami gagamit/);
  await h.say("U69", "Is there a kids corner?");
  assert.equal(ai.calls.length, 0);
  assert.ok(h.logs.some((l) => l.ai === "declined"));
  const h2 = harness({ env: { ...CONSENT_ENV, AI_CONSENT_VERSION: "2027-01-v2" }, ai });
  await h2.say("U69x", "Is there wifi in the salon?");
  await h2.tap("U69x", "a=aic&v=1");
  assert.equal(ai.calls.length, 1);
});

test("70 Chưa có PRIVACY_URL → AI không chạy dù đã bật; /admin cảnh báo", async () => {
  const ai = mockAI(OK_AI);
  const h = harness({ env: { BOT_MODE: "ai", AI_CONSENT: "required" }, ai });
  const r = await h.say("U70", "Is there wifi in the salon?");
  assert.match(r, /didn't quite understand/);
  assert.equal(ai.calls.length, 0);
  assert.ok(h.logs.some((l) => l.ai === "no_privacy_url"));
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token: ADMIN } });
  const dash = await (await h.adminWeb("/admin", { cookie: ok.headers.get("set-cookie").split(";")[0] })).text();
  assert.match(dash, /Chưa đặt PRIVACY_URL/);
});

test("71 replyToken: sự kiện LINE gửi lại hoặc đã cũ hơn 45 giây → không gọi AI (tránh tốn tiền, token có thể hết hạn)", async () => {
  const ai = mockAI(OK_AI);
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const old = textEvent("U71", "Is there wifi in the salon?", { timestamp: h.now - 60_000 });
  await h.post([old]);
  const re = textEvent("U71b", "Is there a kids corner?", { deliveryContext: { isRedelivery: true } });
  await h.post([re]);
  assert.equal(ai.calls.length, 0);
  assert.equal(h.logs.filter((l) => l.ai === "stale").length, 2);
  assert.match(h.repliesFor(old.replyToken)[0].body.messages[0].text, /didn't quite understand/); // vẫn thử trả lời câu dự phòng
  assert.equal(readTimeout({ AI_TIMEOUT_MS: "90000" }), 25000); // thời gian chờ AI bị kẹp ≤ 25 giây
});

test("72 FAQ thêm: sửa móng nứt, đá/phụ kiện, đến muộn, móng ngắn/cắn, gel giữ bao lâu, chỉ tháo gel", async () => {
  const h = harness();
  assert.match(await h.say("U72a", "爪が割れてしまったのですが補修できますか"), /¥550/);
  assert.match(await h.say("U72b", "ストーンはいくらですか"), /¥110〜/);
  assert.match(await h.say("U72c", "予約の時間に少し遅れそうです"), /お早めにお電話/);
  assert.match(await h.say("U72c2", "予約の時間に少し遅れそうです"), /30分過ぎても.*キャンセル/);
  const cond = await h.say("U72d", "噛み爪でもネイルできますか");
  assert.match(cond, /スタッフが確認/);
  assert.doesNotMatch(cond, /できます。/);
  const life = await h.say("U72e", "ワンカラーは何日くらい持ちますか？");
  assert.match(life, /日数のお約束はいたしかねます/);
  assert.match(await h.say("U72f", "How much is gel removal only?"), /Removal-only or care-only visits can't be booked online/);
  assert.match(await h.say("U72g", "Móng mình bị gãy, sửa được không?"), /¥550/);
});

test("73 Nhạy cảm thêm: số thẻ, mã bưu chính, chảy máu → không gửi AI", async () => {
  const ai = mockAI(OK_AI);
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  assert.match(await h.say("U73a", "カード番号は4111 1111 1111 1111です"), /個人情報/);
  assert.match(await h.say("U73b", "住所は123-4567の近くです"), /個人情報/);
  assert.match(await h.say("U73c", "爪の横から出血しています"), /判断いたしかねます/);
  assert.equal(ai.calls.length, 0);
});

test("74 Giá lần đầu: không ghi kiểu giảm giá (通常価格/今だけ/残りわずか), có dẫn tới điều kiện", async () => {
  const h = harness();
  const r = await h.say("U74", "ワンカラーはいくらですか");
  assert.match(r, /初回限定メニューもございます/);
  // YUME-LINE-UX-01: không dán link; điều kiện xem bằng nút 「初回限定価格」 (trả lời ngay trong LINE)
  assert.match(r, /ご利用条件は下の「初回限定価格」/);
  assert.ok(!hasUrl(r));
  assert.ok(lastQr(h).includes("a=opening"));
  assert.doesNotMatch(r, /通常価格|今だけ|残りわずか|あと\d+名|→/);
});

test("75 Tài khoản nhân viên (ADMIN_USERS): nhận/trả khách được, không đổi chế độ toàn bộ, không xóa dữ liệu; nhật ký ghi đúng người", async () => {
  const h = harness({ env: { ADMIN_USERS: "quanly:matkhau-quanly-123,naila:matkhau-naila-456" } });
  await h.say("U75", "スタッフ");
  const code = (await h.user("U75")).code;
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token: "matkhau-quanly-123" } });
  const cookie = ok.headers.get("set-cookie").split(";")[0];
  const dash = await (await h.adminWeb("/admin", { cookie })).text();
  assert.match(dash, /Đăng nhập: quanly/);
  assert.doesNotMatch(dash, /データ削除/); // nhân viên không thấy nút xóa
  await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "accept" }, cookie });
  assert.equal((await h.user("U75")).acceptedBy, "quanly");
  const g = await (await h.adminWeb("/admin/action", { method: "POST", form: { global: "off" }, cookie })).text();
  assert.match(g, /Chỉ chủ/);
  assert.equal((await h.store.getGlobal({})).botMode, undefined);
  const d = await (await h.adminWeb("/admin/action", { method: "POST", form: { code, act: "delete", confirm: "1" }, cookie })).text();
  assert.match(d, /chỉ chủ làm được/);
  assert.ok(await h.user("U75"));
  // Cookie bị sửa tên người dùng → không hợp lệ
  const forged = cookie.replace(".quanly.", ".owner.");
  assert.equal((await h.adminWeb("/admin/action", { method: "POST", form: { global: "off" }, cookie: forged })).status, 401);
  const audit = (await h.adminApi({ act: "audit" })).json.rows;
  assert.ok(audit.some((a) => a.actor === "quanly" && a.action === "accept" && a.code === code));
});

test("76 /admin: khách chờ quá 15 phút trong giờ mở cửa → báo đỏ; ngoài giờ không báo đỏ", async () => {
  const h = harness();
  await h.say("U76", "スタッフ");
  h.advance(16 * 60_000);
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token: ADMIN } });
  const cookie = ok.headers.get("set-cookie").split(";")[0];
  const dash = await (await h.adminWeb("/admin", { cookie })).text();
  assert.match(dash, /Có 1 khách chờ nhân viên quá 15 phút/);
  assert.match(dash, /st-red/);
  const night = harness({ now: T_NIGHT });
  await night.say("U76n", "スタッフ");
  night.advance(60 * 60_000);
  const ok2 = await night.adminWeb("/admin/login", { method: "POST", form: { token: ADMIN } });
  const dash2 = await (await night.adminWeb("/admin", { cookie: ok2.headers.get("set-cookie").split(";")[0] })).text();
  assert.match(dash2, /ngoài giờ/);
  assert.doesNotMatch(dash2, /Có 1 khách chờ/);
});

test("62 Giai đoạn B: AI nhận đúng ngôn ngữ + ngữ cảnh ngắn, không nhận tin nhạy cảm", async () => {
  const ai = mockAI(({ lang }) => ({ text: lang === "vi" ? "Dạ, thông tin này trợ lý chưa có. Bạn bấm \"Gặp nhân viên\" để nhân viên trả lời nhé." : "OK", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  await h.say("U62", "Tiệm có wifi không ạ?");
  await h.say("U62", "Vậy có ổ cắm sạc điện thoại không?");
  assert.equal(ai.calls[1].lang, "vi");
  assert.equal(ai.calls[1].history.length, 2);
  await h.say("U62", "số mình là 080-1111-2222");
  assert.equal(ai.calls.length, 2);
});

test("77 Menu bản 2 (giám đốc 2/12): không nhắc WAX; trẻ em dưới 15 (C2-1/2/3 ¥2,900 / ¥4,000 / ¥1,800); ムダ毛, soi da B2-1 miễn phí", async () => {
  const h = harness();
  // Trẻ em: chữ キッズ, hoặc từ chỉ trẻ em / tuổi dưới 15 + từ về lông, ở cả 4 thứ tiếng
  for (const [u, t, re] of [
    ["U77a", "キッズ脱毛はいくらですか", /15歳未満[\s\S]*¥2,900[\s\S]*¥4,000[\s\S]*¥1,800/],
    // Hỏi đúng một vùng → trả đúng vùng đó (YUME-LINE-UX-01), không đổ cả bảng
    ["U77b", "Bé 10 tuổi triệt lông tay giá bao nhiêu?", /dưới 15 tuổi[\s\S]*Cả tay[\s\S]*¥2,900(?![\s\S]*¥1,800)/],
    ["U77c", "My daughter is 12, how much for leg hair removal?", /under 15[\s\S]*¥4,000(?![\s\S]*¥1,800)/i],
    ["U77d", "Magkano po ang hair removal para sa anak ko na 9 taong gulang?", /¥2,900[\s\S]*¥4,000[\s\S]*¥1,800/],
  ]) assert.match(await h.say(u, t), re, t);
  // 15–17 tuổi → menu người lớn (C1); câu dẫn con theo không phải hỏi menu trẻ em
  assert.doesNotMatch(await h.say("U77e", "Con gái tôi 16 tuổi triệt lông được không"), /¥2,900/);
  assert.doesNotMatch((await h.say("U77f", "子どもを連れて行ってもいいですか")) || "", /キッズ/);
  // Lông người lớn, soi da miễn phí (không ghi "đã gồm thuế" cho dịch vụ miễn phí)
  assert.match(await h.say("U77g", "ワキ脱毛はいくら？"), /光ムダ毛ケア/);
  const free = await h.say("U77h", "肌診断は無料ですか");
  assert.match(free, /スコープ肌チェック＆カウンセリング[\s\S]*は無料、所要時間は約20分/);
  assert.doesNotMatch(free, /無料（税込）/);
  assert.match(await h.say("U77i", "Soi da có mất phí không?"), /miễn phí, làm khoảng 20 phút/);
  assert.match(await h.say("U77j", "B2-1"), /Scope skin check|スコープ/);
  // Bảng giá chung có nhóm lông + trẻ em; không câu nào nhắc wax
  const menu = await h.say("U77k", "メニュー");
  assert.match(menu, /光ムダ毛ケア ¥[\d,]+〜/);
  assert.match(menu, /キッズ光ムダ毛ケア（15歳未満） ¥1,800〜/);
  for (const t of ["Is waxing available?", "ワックス脱毛はありますか", "Có wax lông không?"]) assert.doesNotMatch((await h.say("U77w", t)) || "", /wax|ワックス/i, t);
});
