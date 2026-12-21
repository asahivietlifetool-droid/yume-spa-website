// Kiểm dữ liệu và quy tắc nội dung: giá khớp menu-data.js, không từ cấm, không emoji, rich menu hợp lệ.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KB } from "../src/kb-data.js";
import { buildKb, loadMenu, render } from "../tools/build-kb.mjs";
import { lastStart, allowedPrices } from "../src/kb.js";
import { A } from "../src/answers.js";
import { detectLang } from "../src/lang.js";
import { findForbidden, extractAmounts, validateAiReply, sensitiveKind } from "../src/safety.js";
import { hasPictograph } from "../src/text.js";
import { buildMenu } from "../tools/richmenu.mjs";
import { systemPrompt, createAI, estimateUsd, worstCaseUsd, roughTokens } from "../src/ai.js";
import { readConfig } from "../src/config.js";

/** Lớp client Anthropic giả: ghi lại tham số gửi đi, trả về phản hồi định sẵn. */
function fakeAnthropic(response) {
  const sent = [];
  class Fake {
    constructor(opts) {
      this.opts = opts;
      const create = (kind) => async (params) => {
        sent.push({ kind, params, opts });
        return response;
      };
      this.messages = { create: create("messages") };
      this.beta = { messages: { create: create("beta") } };
    }
  }
  return { factory: async () => Fake, sent };
}
const OK_RES = { stop_reason: "end_turn", content: [{ type: "text", text: "東口から徒歩1分です。" }], usage: { input_tokens: 300, cache_read_input_tokens: 3000, output_tokens: 40 } };
const aiFor = (env, res = OK_RES) => {
  const f = fakeAnthropic(res);
  const ai = createAI(readConfig({ AI_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "fake-key-not-real", ...env }), { anthropicFactory: f.factory });
  return { ai, sent: f.sent };
};
import { LineClient, verifySignature, hmacBase64 } from "../src/line-api.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LANGS = ["ja", "vi", "en", "tl"];

/** Mọi câu trả lời cố định × 4 ngôn ngữ × các biến thể (dùng cho kiểm quy tắc). */
function allAnswers() {
  const out = [];
  const base = { now: Date.parse("2026-12-01T03:00:00Z"), code: "1234", flags: {}, items: [], cat: null };
  const itemSets = KB.items.map((i) => [i.id]).concat([["hand.2", "hand.4"], ["tips.1"], ["foot.1"], ["custom.1"]]);
  for (const lang of LANGS) {
    for (const [name, fn] of Object.entries(A)) {
      if (name.startsWith("_") || typeof fn !== "function") continue;
      if (name === "service" || name === "lastStart") {
        for (const items of itemSets) for (const off of [false, true]) out.push({ lang, name, msgs: fn({ ...base, lang, items, flags: { off } }) });
      } else if (name === "category") {
        for (const c of [...KB.cats.map((c) => c.id), "set"]) out.push({ lang, name, msgs: fn({ ...base, lang, cat: c }) });
      } else if (name === "note") {
        // Nút 注意事項 (YUME-LINE-UX-01): toàn văn lưu ý của nhóm da mặt / lông / trẻ em
        for (const c of ["light", "kids", "facial", "special", "program", "mens", "menlight"]) out.push({ lang, name, msgs: fn({ ...base, lang, noteCat: c }) });
      } else {
        for (const now of [base.now, Date.parse("2026-12-20T14:00:00Z")]) out.push({ lang, name, msgs: fn({ ...base, now, lang, flags: { foot: true, custom: true } }) });
      }
    }
  }
  return out;
}

test("U1 kb-data.js khớp 100% assets/js/menu-data.js (nguồn giá duy nhất)", () => {
  assert.deepEqual(JSON.parse(JSON.stringify(buildKb(loadMenu()))), KB);
  const file = fs.readFileSync(path.join(HERE, "../src/kb-data.js"), "utf8");
  assert.equal(file, render(buildKb(loadMenu())));
});

test("U2 Giờ nhận khách cuối theo thời lượng (khớp Square 27/11)", () => {
  assert.equal(lastStart(40), "20:30"); // Facial cơ bản
  assert.equal(lastStart(60), "20:30"); // ワンカラー
  assert.equal(lastStart(90), "20:00");
  assert.equal(lastStart(120), "19:30"); // 定額 Premium
  assert.equal(lastStart(150), "19:00"); // 長さ出し Trend
  assert.equal(lastStart(180), "18:30");
});

test("U3 Mọi câu trả lời cố định (4 ngôn ngữ): không emoji/icon, không từ cấm, không quảng cáo thẻ", () => {
  const all = allAnswers();
  assert.ok(all.length > 500);
  for (const { lang, name, msgs } of all) {
    for (const m of msgs) {
      const where = `${name}/${lang}`;
      if (m.type === "location") {
        // Tin bản đồ (YUME-LINE-UX-01): giới hạn của LINE – title, address ≤ 100 ký tự
        assert.ok(m.title.length <= 100 && m.address.length <= 100 && Number.isFinite(m.latitude) && Number.isFinite(m.longitude), where);
        continue;
      }
      assert.equal(hasPictograph(m.text), false, `emoji trong ${where}`);
      assert.deepEqual(findForbidden(m.text), [], `từ cấm trong ${where}: ${m.text}`);
      // 19/12/2026: quán đã nhận thẻ/IC/QR qua Airペイ (giám đốc) → bỏ "クレジット|VISA|au PAY" khỏi danh sách cấm; JCB/AMEX: giám đốc xác nhận đã nhận (19/12) → bỏ khỏi danh sách cấm.
      assert.doesNotMatch(m.text, /美白|永久|治療|エステ|tụi mình/, where);
      // Giám đốc 1/12: link menu = bảng menu trượt trang chủ (#menu-list), không dẫn tới /menu/ (bản in A4 / PDF)
      assert.doesNotMatch(m.text, /yumebeautyspa\.com\/(?:(?:vi|en)\/)?menu\//, `link /menu/ trong ${where}`);
      assert.ok(m.text.length < 5000, `quá dài ${where}`);
      for (const q of m.quickReply?.items || []) assert.ok([...q.action.label].length <= 20, `nhãn nút quá 20 ký tự ${where}`);
      assert.ok((m.quickReply?.items || []).length <= 13);
    }
    assert.ok(msgs.length <= 5);
  }
});

test("U4 Mọi số tiền trong câu trả lời cố định đều có trong dữ liệu giá", () => {
  const prices = allowedPrices();
  // Đợt có thời hạn (A10 làm mẫu nail) KHÔNG nằm trong kho giá thường: số tiền trong câu nguyên văn JSON phải là giá của chính mục đó
  const campaignPrices = new Set(loadMenu().cats.filter((c) => c.campaign).flatMap((c) => c.items.map((i) => i.price)));
  for (const { lang, name, msgs } of allAnswers()) {
    for (const m of msgs) for (const n of extractAmounts(m.text || "")) assert.ok((name === "model" ? campaignPrices : prices).has(n), `${name}/${lang}: ¥${n} không có trong menu-data.js`);
  }
});

test("U5 Tiếng Nhật đúng ngôn ngữ: câu trả lời ja có kana, vi có dấu tiếng Việt", () => {
  for (const { lang, name, msgs } of allAnswers()) {
    const t = msgs.filter((m) => m.text).map((m) => m.text).join("\n");
    if (lang === "ja") assert.match(t, /[぀-ヿ]/, name);
    if (lang === "vi") assert.match(t, /[ạảãắằặẳẵấầậẩẫẹẻẽếềệểễịỉĩọỏõốồộổỗớờợởỡụủũứừựửữ]/, name);
  }
});

test("U6 Nhận diện ngôn ngữ (gồm sai chính tả, không dấu, trộn tiếng)", () => {
  const cases = [
    ["ネイルの予約をしたいです", "ja"],
    ["わんからーいくら", "ja"],
    ["Cho mình hỏi giá nail", "vi"],
    ["cho minh hoi gia son gel", "vi"],
    ["How much is a french manicure?", "en"],
    ["Magkano po ang pedicure?", "tl"],
    ["Saan po kayo located?", "tl"],
    ["ワンカラー how much?", "en"],
    ["Giá ワンカラー bao nhiêu", "vi"],
  ];
  for (const [t, want] of cases) assert.equal(detectLang(t, null).lang, want, t);
  assert.equal(detectLang("ok", "vi").lang, "vi");
  assert.equal(detectLang("?", "tl").lang, "tl");
});

test("U7 Kiểm câu AI: chặn giá bịa, giờ lạ, link lạ, từ cấm, sai ngôn ngữ; cho qua câu đúng", () => {
  assert.equal(validateAiReply("ワンカラーは¥5,500（税込）、約60分です。", "ja").ok, true);
  assert.equal(validateAiReply("ワンカラーは¥4,321です。", "ja").ok, false);
  assert.equal(validateAiReply("23:00まで受け付けております。", "ja").ok, false);
  assert.equal(validateAiReply("詳しくは https://example.com をご覧ください。", "ja").ok, false);
  assert.equal(validateAiReply("美白効果があります。", "ja").ok, false);
  assert.equal(validateAiReply("One colour is ¥5,500.", "ja").ok, false);
  assert.equal(validateAiReply("Giá ¥5,500 ạ", "vi").ok, true);
  assert.equal(validateAiReply("A manicure is relaxing.", "en").ok, true); // "cure" trong "manicure" không bị chặn nhầm
  assert.equal(validateAiReply("We guarantee results.", "en").ok, false);
  assert.equal(validateAiReply("ok ✨", "en").text, "ok");
});

test("U8 Phát hiện thông tin nhạy cảm, không nhầm ngày giờ là số điện thoại", () => {
  assert.equal(sensitiveKind("090-1234-5678に電話ください"), "pii");
  assert.equal(sensitiveKind("+84 912 345 678"), "pii");
  assert.equal(sensitiveKind("mail: abc@example.com"), "pii");
  assert.equal(sensitiveKind("My name is Anna"), "pii");
  assert.equal(sensitiveKind("妊娠中でもネイルできますか"), "health");
  assert.equal(sensitiveKind("buntis po ako, puwede ba?"), "health");
  assert.equal(sensitiveKind("2026-12-12 15:00に予約したい"), null);
  assert.equal(sensitiveKind("ワンカラー5500円ですか"), null);
  assert.equal(sensitiveKind("card: 4111-1111-1111-1111"), "pii");
  assert.equal(sensitiveKind("số tài khoản của mình là"), "pii");
  assert.equal(sensitiveKind("〒123-4567に住んでいます"), "pii");
  assert.equal(sensitiveKind("móng bị chảy máu"), "health");
  assert.equal(sensitiveKind("子ども連れでも大丈夫ですか"), null); // câu hỏi bình thường không bị chặn
  assert.equal(sensitiveKind("住所は？"), null); // hỏi địa chỉ quán không phải thông tin cá nhân
});

test("U9 Rich Menu: 4 ngôn ngữ, cỡ nhỏ 2500×843, 6 ô không chồng nhau, ảnh PNG < 1MB", () => {
  for (const lang of LANGS) {
    const m = buildMenu(lang);
    const saved = JSON.parse(fs.readFileSync(path.join(HERE, `../richmenu/richmenu-${lang}.json`), "utf8"));
    assert.deepEqual(saved, m, `richmenu-${lang}.json cũ → chạy node tools/richmenu.mjs`);
    assert.deepEqual(m.size, { width: 2500, height: 843 });
    assert.equal(m.areas.length, 6);
    assert.ok([...m.chatBarText].length <= 14);
    let area = 0;
    for (const a of m.areas) {
      const b = a.bounds;
      assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.width <= 2500 && b.y + b.height <= 843);
      area += b.width * b.height;
      assert.ok([...a.action.label].length <= 20, a.action.label);
      if (a.action.type === "uri") assert.match(a.action.uri, /^https:\/\/yumebeautyspa\.com\/((vi|en)\/)?#(booking|menu-list)$/);
    }
    assert.equal(area, 2500 * 843);
    // YUME-LINE-UX-01 (giám đốc 3/12): ô メニュー・料金 trả lời bảng giá ngay trong LINE, không mở trang web
    assert.deepEqual([m.areas[0].action.type, m.areas[0].action.data], ["postback", "a=menu"]);
    const png = fs.readFileSync(path.join(HERE, `../richmenu/richmenu-${lang}.png`));
    assert.equal(png.readUInt32BE(16), 2500);
    assert.equal(png.readUInt32BE(20), 843);
    assert.ok(png.length < 1024 * 1024);
  }
});

test("U11 Hồi quy: LineClient gọi fetch không kèm `this` (Workers báo Illegal invocation) + chữ ký HMAC", async () => {
  function strictFetch() {
    if (this !== undefined && this !== globalThis) throw new TypeError("Illegal invocation");
    return Promise.resolve(new Response("{}", { status: 200 }));
  }
  const r = await new LineClient("t", strictFetch).reply("rt", [{ type: "text", text: "x" }]);
  assert.equal(r.ok, true);
  const sig = await hmacBase64("secret", '{"events":[]}');
  assert.equal(await verifySignature("secret", '{"events":[]}', sig), true);
  assert.equal(await verifySignature("secret", '{"events":[] }', sig), false);
  assert.equal(await verifySignature("", '{"events":[]}', sig), false);
});

test("U12 Tham số gửi Claude mặc định: Sonnet 5.5, không suy nghĩ mở rộng, effort low, 600 token, cache, fallback", async () => {
  const { ai, sent } = aiFor({});
  const r = await ai.ask({ lang: "ja", text: "竹ノ塚駅のどの出口ですか", history: [] });
  assert.equal(r.text, "東口から徒歩1分です。");
  const { kind, params, opts } = sent[0];
  assert.equal(kind, "beta");
  assert.equal(params.model, "claude-sonnet-5-5");
  assert.deepEqual(params.thinking, { type: "between_tools" }); // "disabled" trả 400 trên Sonnet 5.5
  assert.deepEqual(params.output_config, { effort: "low" });
  assert.equal(params.max_tokens, 600);
  assert.deepEqual(params.system[0].cache_control, { type: "ephemeral" });
  assert.deepEqual(params.betas, ["server-side-fallback-2026-07-01"]);
  assert.equal(params.fallbacks, "default");
  for (const k of ["tool_choice", "tools", "temperature", "top_p", "top_k"]) assert.equal(k in params, false, k);
  assert.equal(opts.maxRetries, 0);
});

test("U13 Đổi model / suy nghĩ / cache qua biến môi trường", async () => {
  const haiku = aiFor({ AI_MODEL: "claude-haiku-5-5" });
  await haiku.ai.ask({ lang: "en", text: "x" });
  assert.equal(haiku.sent[0].kind, "messages"); // Haiku 5.5: không có fallback phía máy chủ
  assert.equal(haiku.sent[0].params.model, "claude-haiku-5-5");
  assert.deepEqual(haiku.sent[0].params.thinking, { type: "disabled" });
  assert.equal("fallbacks" in haiku.sent[0].params, false);
  const opus = aiFor({ AI_MODEL: "claude-opus-5-5" });
  await opus.ai.ask({ lang: "en", text: "x" });
  assert.equal(opus.sent[0].params.model, "claude-opus-5-5");
  assert.equal("thinking" in opus.sent[0].params, false); // Opus 5.5 không tắt suy nghĩ được
  const adaptive = aiFor({ AI_THINKING: "adaptive" });
  await adaptive.ai.ask({ lang: "en", text: "x" });
  assert.equal("thinking" in adaptive.sent[0].params, false);
  const hour = aiFor({ AI_CACHE: "1h" });
  await hour.ai.ask({ lang: "en", text: "x" });
  assert.deepEqual(hour.sent[0].params.system[0].cache_control, { type: "ephemeral", ttl: "1h" });
  const off = aiFor({ AI_CACHE: "off", AI_MAX_TOKENS: "400" });
  await off.ai.ask({ lang: "en", text: "x" });
  assert.equal("cache_control" in off.sent[0].params.system[0], false);
  assert.equal(off.sent[0].params.max_tokens, 400);
  assert.equal(readConfig({ AI_EFFORT: "xhigh" }).aiEffort, "low"); // between_tools chỉ hợp lệ ở effort ≤ high
  // Mặc định an toàn theo rà soát ChatGPT 1/12
  const d = readConfig({});
  assert.equal(d.customerResume, "request");
  assert.equal(d.aiConsent, "required");
  assert.equal(d.privacyUrl, "");
  assert.equal(d.botMode, "faq");
  assert.equal(d.aiProvider, "none");
  assert.deepEqual(readConfig({ ADMIN_USERS: "quanly:abcdefghijkl,owner:abcdefghijkl,x:short,Bad Name:abcdefghijkl" }).adminUsers, [
    { name: "quanly", token: "abcdefghijkl", topics: ["nail", "skin"], langs: ["ja", "vi", "en", "tl"] },
  ]);
});

test("U14 stop_reason refusal / max_tokens → không gửi câu dở, dùng câu dự phòng", async () => {
  const refused = aiFor({}, { stop_reason: "refusal", stop_details: { category: "general_harms" }, content: [], usage: { input_tokens: 10, output_tokens: 0 } });
  assert.deepEqual(await refused.ai.ask({ lang: "en", text: "x" }), { text: "[[UNKNOWN]]", usage: { input_tokens: 10, output_tokens: 0 }, refusal: true });
  const cut = aiFor({}, { stop_reason: "max_tokens", content: [{ type: "text", text: "Our salon is loc" }], usage: { input_tokens: 10, output_tokens: 600 } });
  const r = await cut.ai.ask({ lang: "en", text: "x" });
  assert.equal(r.text, "[[UNKNOWN]]");
  assert.equal(r.truncated, true);
});

test("U15 Chi phí Sonnet 5.5 theo usage: ≤ ~¥1,000/tháng với 540 lần AI", () => {
  const rate = 160;
  const miss = estimateUsd("claude-sonnet-5-5", { input_tokens: 300, cache_creation_input_tokens: 3000, output_tokens: 200 });
  const hit = estimateUsd("claude-sonnet-5-5", { input_tokens: 300, cache_read_input_tokens: 3000, output_tokens: 200 });
  assert.ok(Math.abs(miss - 0.0101) < 1e-9 && Math.abs(hit - 0.0029) < 1e-9);
  assert.ok(hit < miss);
  const worst = worstCaseUsd(readConfig({}));
  assert.ok(worst >= miss && worst * rate < 5, `chi phí xấu nhất ¥${(worst * rate).toFixed(2)}`);
  const monthly = 540 * ((miss + hit) / 2) * rate; // một nửa trúng cache
  assert.ok(monthly < 1000, `ước tính ¥${monthly.toFixed(0)}/tháng`);
  // Ước tính theo đúng độ dài dữ liệu quán hiện tại (2/12 thêm ムダ毛ケア: ~5.100 token → ~¥800/tháng)
  const sys = roughTokens(systemPrompt());
  const realMiss = estimateUsd("claude-sonnet-5-5", { input_tokens: 300, cache_creation_input_tokens: sys, output_tokens: 200 });
  const realHit = estimateUsd("claude-sonnet-5-5", { input_tokens: 300, cache_read_input_tokens: sys, output_tokens: 200 });
  const realMonthly = 540 * ((realMiss + realHit) / 2) * rate;
  assert.ok(realMonthly < 1000, `ước tính theo dữ liệu thật ¥${realMonthly.toFixed(0)}/tháng`);
  assert.ok(sys < 6500, `lời dặn AI ${sys} token – cần làm gọn kbText()`); // dữ liệu quán gửi AI đã được làm gọn
  assert.ok(roughTokens(systemPrompt()) > 512); // vẫn đủ dài để cache (tối thiểu 512 token)
});

test("U10 Lời dặn AI cố định (cache được) và chứa đủ dữ liệu giá", () => {
  const s = systemPrompt();
  assert.equal(s, systemPrompt());
  assert.doesNotMatch(s, /\d{4}-\d{2}-\d{2}T/);
  for (const it of KB.items) if (it.price) assert.ok(s.includes(`¥${it.price.toLocaleString("en-US")}`), it.id);
  assert.match(s, /\[\[UNKNOWN\]\]/);
  assert.match(s, /\[\[HANDOFF\]\]/);
});

test("U20 Mã dịch vụ trên web (A1-1, C1-6, D-1…) tra đúng món, kể cả chữ thường, gạch dài, chữ toàn khổ", async () => {
  const { findItems } = await import("../src/intents.js");
  const { analyze } = await import("../src/text.js");
  const { idByCode, item } = await import("../src/kb.js");
  assert.equal(item(idByCode("C1-6")).n.ja, "両ワキ");
  assert.equal(item(idByCode("A1-1")).n.ja, "クリアジェル");
  assert.equal(idByCode("D-1"), "set.1");
  assert.equal(idByCode("Z9-9"), null);
  for (const [msg, ja] of [["C1-6の料金は？", "両ワキ"], ["c1-6 giá bao nhiêu", "両ワキ"], ["Ｃ１－６", "両ワキ"], ["B2-1 予約したい", "スコープ肌チェック＆カウンセリング"]]) {
    const ids = findItems(analyze(msg));
    assert.ok(ids.length && item(ids[0]).n.ja === ja, `${msg} → ${ids}`);
  }
  for (const it of KB.items) assert.match(it.code, /^[A-C][1-9]-\d+$/, it.id);
});
