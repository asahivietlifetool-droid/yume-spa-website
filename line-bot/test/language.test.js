// Giám đốc 2/12 khuya – ngôn ngữ trả lời:
//  (1) tự động trả lời (câu cố định + AI) chỉ bằng đúng tiếng khách nhắn trong 4 tiếng ja / vi / en / tl, không trộn 2 thứ tiếng;
//      AI trả lời sai tiếng / trộn tiếng → không gửi, dùng câu dự phòng đúng tiếng;
//  (2) khách hỏi "nói được tiếng … không?" (kể cả không dấu, viết sai) → đổi tiếng, xác nhận bằng tiếng đó, nhớ cho các tin sau;
//      tiếng ngoài 4 tiếng → báo lịch sự tiệm hỗ trợ 4 tiếng;
//  (3) /admin › 返信テンプレ: nhân viên chọn câu soạn sẵn + ngôn ngữ (mặc định ngôn ngữ của khách) để chép / gửi.
import { test } from "node:test";
import assert from "node:assert/strict";
import { harness, mockAI, ADMIN } from "./helpers.js";
import { askedLanguage } from "../src/lang-ask.js";
import { clearLang } from "../src/lang.js";
import { langIssues } from "../src/lang-guard.js";
import { validateAiReply } from "../src/safety.js";
import { A, STAFF_TEMPLATES, renderTemplate, TL_NOTES, TL_DESC, OPENING_COND_TL, srcHash, tlFresh } from "../src/answers.js";
import { KB } from "../src/kb-data.js";
import { catNote, nameOf } from "../src/kb.js";
import { createAI, systemPrompt } from "../src/ai.js";
import { readConfig } from "../src/config.js";

const LANGS = ["ja", "vi", "en", "tl"];
const STAFF = "lan:Lan-matkhau-0001:nail+vi+ja";
const KANA = /[぀-ヿ]/;

async function login(h, token) {
  const ok = await h.adminWeb("/admin/login", { method: "POST", form: { token } });
  return ok.headers.get("set-cookie").split(";")[0];
}
/** Chữ trong các ô câu mẫu (textarea) của trang /admin/reply. */
const boxes = (html) => [...html.matchAll(/<textarea[^>]*>([\s\S]*?)<\/textarea>/g)].map((m) =>
  m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"));
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));

test("L1 Nhận câu hỏi 'nói được tiếng … không?' bằng 4 thứ tiếng, không dấu, viết sai chính tả", () => {
  const cases = {
    ja: ["Do you speak Japanese?", "do u speak japanese", "日本語大丈夫ですか", "日本語でお願いします", "日本語話せませんか", "Có ai nói tiếng Nhật không"],
    vi: ["Nói tiếng Việt được không?", "noi tieng viet dc ko", "nói tiếng việt đc k", "Can you speak vietnamese", "ベトナム語できますか"],
    en: ["英語話せますか", "英語は話せますか？", "Do you speak Englsh?", "Speak English please", "English please", "Bạn nói được tiếng Anh không?", "Tiếng Anh được không?", "Pwede po ba mag English?"],
    tl: ["Marunong ba kayo mag-Tagalog?", "Marunong po ba kayong mag Tagalog", "Nakakapagsalita ba kayo ng Tagalog", "Pwede ba Tagalog?", "Tagalog po", "タガログ語でもいいですか"],
  };
  for (const [lang, xs] of Object.entries(cases)) {
    for (const x of xs) assert.equal(askedLanguage(x)?.lang, lang, x);
  }
  // Câu có tiếng Việt và tiếng Nhật: khách xin tiếng Việt, chỉ kể không biết tiếng Nhật
  assert.equal(askedLanguage("Nói tiếng Việt được không? Tôi không biết tiếng Nhật")?.lang, "vi");
});

test("L2 Không nhầm câu thường thành câu hỏi ngôn ngữ; tiếng ngoài 4 tiếng → báo mã tiếng đó", () => {
  for (const x of [
    "English menu?", "Can you do French?", "French nail bao nhiêu", "Korean style nails", "日本語のメニューで予約できますか",
    "日本語わかりません", "日本語話せません", "I don't speak Japanese", "I can't speak Japanese", "Không biết tiếng Nhật",
    "Tôi đang mang thai có làm nail được không", "Hapon po?", "Hindi po pwede bukas", "Hindi po ako marunong mag Tagalog",
    "ワンカラーはいくら？", "Tôi muốn làm nail", "ok", "Premium?",
  ]) assert.equal(askedLanguage(x), null, x);
  const other = (x) => askedLanguage(x);
  assert.deepEqual([other("Do you speak Korean?").other, other("Do you speak Korean?").native], ["ko", false]);
  assert.deepEqual([other("韓国語は大丈夫ですか").other, other("韓国語は大丈夫ですか").native], ["ko", false]);
  assert.deepEqual([other("한국어 가능해요?").other, other("한국어 가능해요?").native], ["ko", true]);
  assert.equal(other("Nói tiếng Trung được không").other, "zh");
  assert.equal(other("Hablan español?").other, "es");
  assert.equal(other("Do you speak Hindi?").other, "hi");
});

test("L3 '英語話せますか' → xác nhận bằng tiếng Anh, nhớ (langSource ask); câu mơ hồ giữ tiếng Anh; câu viết rõ tiếng khác thì đổi", async () => {
  const h = harness();
  const r1 = await h.say("L3", "英語話せますか");
  assert.match(r1, /we'll reply in English from now on/);
  assert.doesNotMatch(r1, KANA);
  assert.deepEqual(langIssues(r1, "en"), []);
  let u = await h.user("L3");
  assert.deepEqual([u.lang, u.langSource], ["en", "ask"]);
  // Tên dịch vụ katakana / "ok" = mơ hồ → vẫn tiếng Anh
  const r2 = await h.say("L3", "ワンカラー");
  assert.match(r2, /tax included|One colou?r/i);
  assert.doesNotMatch(r2.replace(/ワンカラー/g, ""), KANA);
  assert.equal((await h.user("L3")).lang, "en");
  // Khách viết rõ ràng bằng tiếng Việt → đổi sang tiếng Việt
  const r3 = await h.say("L3", "Tiệm mở cửa đến mấy giờ vậy bạn?");
  assert.deepEqual(langIssues(r3, "vi"), [], r3);
  u = await h.user("L3");
  assert.deepEqual([u.lang, u.langSource], ["vi", "msg"]);
});

test("L4 Hỏi bằng tiếng này xin tiếng kia: trả lời đúng tiếng được hỏi, chỉ một tiếng", async () => {
  const h = harness();
  const cases = [
    ["L4a", "Do you speak Japanese?", "ja", /日本語でご案内いたします/],
    ["L4b", "noi tieng viet dc ko", "vi", /trả lời bạn bằng tiếng Việt/],
    ["L4c", "Marunong ba kayo mag-Tagalog?", "tl", /sa Tagalog na po sasagot/],
    ["L4d", "Bạn nói được tiếng Anh không?", "en", /reply in English/],
  ];
  for (const [uid, text, lang, re] of cases) {
    const r = await h.say(uid, text);
    assert.match(r, re, text);
    assert.deepEqual(langIssues(r, lang), [], `${text} → ${r}`);
    const u = await h.user(uid);
    assert.deepEqual([u.lang, u.langSource], [lang, "ask"], text);
  }
  // Đã đổi rồi, câu sau "ok" / "Premium?" vẫn tiếng đó
  const r = await h.say("L4c", "ok po");
  assert.deepEqual(langIssues(r, "tl"), [], r);
});

test("L5 Hỏi tiếng ngoài 4 tiếng → báo lịch sự (tiếng khách đang viết; chữ Hàn / Trung → tiếng Anh), không lưu tiếng đó", async () => {
  const h = harness();
  const r1 = await h.say("L5a", "Do you speak Korean?");
  assert.match(r1, /Sorry, this automated LINE assistant can't reply in Korean/);
  assert.match(r1, /Japanese, Vietnamese, English and Tagalog/);
  const r2 = await h.say("L5b", "韓国語は大丈夫ですか");
  assert.match(r2, /自動応答は韓国語には対応しておらず/);
  const r3 = await h.say("L5c", "한국어 가능해요?");
  assert.match(r3, /Sorry, this automated LINE assistant can't reply in Korean/);
  assert.deepEqual(langIssues(r3, "en"), []);
  const r4 = await h.say("L5d", "Nói tiếng Trung được không");
  assert.match(r4, /chưa trả lời được tiếng Trung/);
  assert.deepEqual(langIssues(r4, "vi"), []);
  for (const uid of ["L5a", "L5b", "L5c", "L5d"]) assert.ok(LANGS.includes((await h.user(uid)).lang), uid);
  // Khách đã chọn tiếng Việt rồi hỏi tiếng Hàn bằng chữ Hàn → trả lời tiếng Anh (khách có thể không đọc tiếng Việt), vẫn giữ tiếng Việt
  await h.say("L5e", "Nói tiếng Việt được không?");
  assert.match(await h.say("L5e", "한국어 돼요?"), /Sorry, this automated LINE assistant can't reply in Korean/);
  assert.equal((await h.user("L5e")).lang, "vi");
});

test("L6 Đang nhân viên xử lý: khách hỏi đổi tiếng → bot im, nhưng ghi ngôn ngữ mới cho nhân viên", async () => {
  const h = harness();
  await h.say("L6", "スタッフと話したい");
  assert.equal((await h.user("L6")).mode, "human");
  assert.equal(await h.say("L6", "Do you speak English?"), null);
  const u = await h.user("L6");
  assert.deepEqual([u.lang, u.langSource], ["en", "ask"]);
});

test("L7 Bộ kiểm trộn tiếng (langIssues): bắt câu tiếng khác chen vào; cho phép tên dịch vụ tiếng Nhật, giá, mã", () => {
  const has = (t, l, r) => assert.ok(langIssues(t, l).includes(r), `${l}: ${t} → ${langIssues(t, l)}`);
  has("We are open until 8 PM. 東口から徒歩1分です。", "en", "mix:ja");
  has("営業時間は20時までです。", "en", "mix:ja");
  has("Dạ, tiệm mở cửa đến 20:00 ạ. We also speak English.", "vi", "mix:en");
  has("We are open until 8 PM. Tiệm có chỗ đậu xe miễn phí cho khách nhé.", "en", "mix:vi");
  has("Bukas po kami hanggang 8 PM. Please book online before you come to the salon.", "tl", "mix:en");
  has("ご来店をお待ちしております。Thank you so much!", "ja", "mix:en");
  has("Opo, bukas po kami hanggang 8 PM. Thank you for waiting!", "tl", "mix:en");
  has("Yes, we are open until 8 PM.", "ja", "lang");
  has("We are open until 8 PM.", "vi", "lang");
  // Hợp lệ: tên dịch vụ tiếng Nhật đúng như menu, giá, giờ, mã, tên tiếng Anh trong câu Tagalog
  const it = KB.items.find((i) => i.n?.ja && i.n?.en && i.n.ja !== i.n.en);
  assert.deepEqual(langIssues(`The ${nameOf(it, "en")} (${it.n.ja}) is on our menu page.`, "en"), []);
  assert.deepEqual(langIssues(`Ang ${nameOf(it, "en")} po ay nasa menu page namin.`, "tl"), []);
  assert.deepEqual(langIssues("Bạn gửi mã 1234 cho nhân viên nhé, tiệm mở cửa 10:00–20:00.", "vi"), []);
  assert.equal(clearLang("ok"), null);
  assert.equal(clearLang("営業時間は何時までですか"), "ja");
});

test("L8 Mọi câu trả lời cố định × 4 tiếng (mọi nhóm, mọi dịch vụ, mọi gói) chỉ một tiếng", () => {
  const T = Date.parse("2026-12-13T05:00:00Z");
  const ctxs = [];
  for (const [name, fn] of Object.entries(A)) {
    if (name.startsWith("_") || typeof fn !== "function" || ["category", "service", "lastStart"].includes(name)) continue;
    if (name === "note") continue;
    ctxs.push([name, {}]);
  }
  for (const c of ["light", "kids", "facial"]) ctxs.push(["note", { noteCat: c }]);
  for (const c of [...KB.cats.map((c) => c.id), "set"]) ctxs.push(["category", { cat: c }]);
  for (const it of [...KB.items, ...KB.sets]) {
    ctxs.push(["service", { items: [it.id] }]);
    ctxs.push(["lastStart", { items: [it.id] }]);
  }
  for (const k of ["ko", "zh", "es"]) ctxs.push(["langUnsupported", { askOther: k }]);
  const bad = [];
  let n = 0;
  for (const [intent, extra] of ctxs) {
    for (const lang of LANGS) {
      const ctx = { lang, now: T, code: "1234", flags: { foot: true, custom: true }, items: [], cat: null, customerResume: "request", privacyUrl: "https://yumebeautyspa.com/privacy/", ...extra };
      for (const m of A[intent](ctx)) {
        if (m.type !== "text") continue; // tin bản đồ (location) không có chữ
        n++;
        const iss = langIssues(m.text, lang);
        if (iss.length) bad.push(`${intent} ${JSON.stringify(extra)} ${lang}: ${iss.join(",")} :: ${m.text.slice(0, 120)}`);
      }
    }
  }
  assert.ok(n > 500, `đã kiểm ${n} bong bóng`);
  assert.deepEqual(bad, []);
});

test("L9 Bản dịch Tagalog: báo mục cần dịch lại khi menu đổi (không làm hỏng test); bản tl không chèn câu tiếng Anh", (t) => {
  const stale = [];
  for (const [c, e] of Object.entries(TL_NOTES)) {
    const en = catNote(c, "en");
    if (!tlFresh(e, en)) stale.push(`TL_NOTES.${c}: src mới ${en ? srcHash(en) : "(không còn ghi chú)"}`);
  }
  for (const [id, e] of Object.entries(TL_DESC)) {
    const it = [...KB.items, ...KB.sets].find((x) => x.id === id);
    if (!tlFresh(e, it?.d?.en)) stale.push(`TL_DESC.${id}: src mới ${it?.d?.en ? srcHash(it.d.en) : "(không còn mô tả)"}`);
  }
  if (!tlFresh(OPENING_COND_TL, KB.opening.cond.en)) stale.push(`OPENING_COND_TL: src mới ${srcHash(KB.opening.cond.en)}`);
  t.diagnostic(stale.length ? `Cần dịch lại Tagalog (đang dùng câu chung thay thế): ${stale.join("; ")}` : "Bản dịch Tagalog khớp menu hiện tại");
  // Nhóm có ghi chú tiếng Anh: bản tl không chứa câu tiếng Anh đó
  for (const c of KB.cats.filter((c) => c.note?.en)) {
    const txt = A.category({ lang: "tl", now: Date.now(), code: "1", flags: {}, items: [], cat: c.id }).map((m) => m.text).join("\n");
    assert.ok(!txt.includes(c.note.en), c.id);
  }
  for (const it of KB.items.filter((i) => i.d?.en)) {
    const txt = A.service({ lang: "tl", now: Date.now(), code: "1", flags: {}, items: [it.id], cat: null }).map((m) => m.text).join("\n");
    assert.ok(!txt.includes(it.d.en), it.id);
  }
});

test("L10 AI trả lời sai tiếng / trộn tiếng → không gửi, câu dự phòng đúng tiếng khách; AI đúng tiếng thì gửi", async () => {
  assert.ok(validateAiReply("Free Wi-Fi is available. 店内でご利用いただけます。", "en").reasons.includes("lang_mix:ja"));
  assert.ok(validateAiReply("Có wifi miễn phí ạ. You can use it in the salon.", "vi").reasons.includes("lang_mix:en"));
  assert.ok(validateAiReply("店内でWi-Fiをご利用いただけます。", "en").reasons.includes("lang_mix:ja"));
  assert.equal(validateAiReply("Yes, free Wi-Fi is available in the salon.", "en").ok, true);

  const ai = mockAI(() => ({ text: "店内でWi-Fiをご利用いただけます。", usage: {} }));
  const h = harness({ env: { BOT_MODE: "ai" }, ai });
  const r = await h.say("L10", "Is there wifi in the salon?");
  assert.equal(ai.calls[0].lang, "en");
  assert.doesNotMatch(r, KANA);
  assert.match(r, /didn't quite understand/);
  assert.ok(h.logs.some((l) => l.ai === "rejected" && /lang/.test(l.why)));

  const ai2 = mockAI(() => ({ text: "Opo, may libreng Wi-Fi sa salon. Thank you so much for asking, see you soon!", usage: {} }));
  const h2 = harness({ env: { BOT_MODE: "ai" }, ai: ai2 });
  await h2.say("L10b", "Marunong ba kayo mag-Tagalog?");
  const r2 = await h2.say("L10b", "May wifi po ba sa salon?");
  assert.equal(ai2.calls[0].lang, "tl");
  assert.doesNotMatch(r2, /Thank you so much for asking/);
  assert.ok(h2.logs.some((l) => l.ai === "rejected" && /lang_mix:en/.test(l.why)));
});

test("L11 Lời nhắc AI buộc đúng một tiếng: system prompt + mỗi lượt ghi rõ 'Target language … only'", async () => {
  assert.match(systemPrompt(), /Write every sentence of the reply in that language only/);
  assert.match(systemPrompt(), /Never add a translation or a second language/);
  const sent = [];
  class Fake {
    constructor() {
      const create = async (params) => (sent.push(params), { stop_reason: "end_turn", content: [{ type: "text", text: "Opo." }], usage: { input_tokens: 1, output_tokens: 1 } });
      this.messages = { create };
      this.beta = { messages: { create } };
    }
  }
  const ai = createAI(readConfig({ AI_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "fake-key-not-real" }), { anthropicFactory: async () => Fake });
  await ai.ask({ lang: "tl", text: "Do you have wifi?", history: [] });
  const last = sent[0].messages.at(-1).content;
  const s = typeof last === "string" ? last : last.map((b) => b.text).join("");
  assert.match(s, /^Target language: Tagalog \(Filipino\)\. Reply only in Tagalog \(Filipino\)\./);
  assert.match(s, /Write the whole reply in Tagalog \(Filipino\) only\.$/);
});

test("L12 /admin › 返信テンプレ (chép): mặc định ngôn ngữ + câu khách vừa hỏi; đổi rlang chỉ hiện đúng tiếng đó; CSP chỉ cho script nút chép", async () => {
  const h = harness({ env: { ADMIN_USERS: STAFF } });
  await h.say("L12", "Tiệm mở cửa đến mấy giờ vậy bạn?");
  const u = await h.user("L12");
  assert.deepEqual([u.lang, u.lastIntent], ["vi", "hours"]);
  const cookie = await login(h, ADMIN);
  const dash = await (await h.adminWeb("/admin?view=all", { cookie })).text();
  assert.ok(dash.includes(`/admin/reply?`) && dash.includes(`code=${u.code}`), "link 返信テンプレ trên danh sách");

  const res = await h.adminWeb(`/admin/reply?code=${u.code}`, { cookie });
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<option value="vi" selected>Tiếng Việt \(ngôn ngữ của khách\)<\/option>/);
  assert.match(html, /<option value="hours" selected>[^<]*← khách vừa hỏi<\/option>/);
  assert.doesNotMatch(html, /Khách đang dùng/);
  const vi = boxes(html);
  assert.ok(vi.length >= 1);
  assert.deepEqual(vi, renderTemplate("hours", { lang: "vi", code: u.code, now: h.now, customerResume: "request" }));
  for (const t of vi) assert.deepEqual(langIssues(t, "vi"), [], t);
  assert.match(html, /không tốn hạn mức tin/);
  assert.doesNotMatch(html, /<form method="post" action="\/admin\/reply"/, "chế độ chép: không có nút gửi thẳng");
  // CSP: chỉ cho đúng script nút chép (mã băm khớp nội dung)
  const csp = res.headers.get("content-security-policy");
  const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const hash = b64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(js)));
  assert.ok(csp.includes(`script-src 'sha256-${hash}'`), csp);
  assert.match(csp, /default-src 'none'/);

  // Nhân viên chọn bản tiếng Anh → chỉ tiếng Anh + cảnh báo khác ngôn ngữ của khách
  for (const lang of ["en", "ja", "tl"]) {
    const h2 = await (await h.adminWeb(`/admin/reply?code=${u.code}&tpl=access&rlang=${lang}`, { cookie })).text();
    assert.match(h2, /Khách đang dùng Tiếng Việt/);
    const xs = boxes(h2);
    assert.ok(xs.length >= 1, lang);
    for (const t of xs) assert.deepEqual(langIssues(t, lang), [], `${lang}: ${t}`);
  }
  // Mọi câu mẫu × 4 tiếng (có dịch vụ vừa hỏi) chỉ một tiếng, không câu "trợ lý tự động"
  for (const [k] of STAFF_TEMPLATES) {
    for (const lang of LANGS) {
      const xs = renderTemplate(k, { lang, code: "1234", items: [KB.items[0].id], now: h.now, customerResume: "request" });
      assert.ok(xs?.length >= 1 && xs.length <= 5, `${k}/${lang}`);
      for (const t of xs) assert.deepEqual(langIssues(t, lang), [], `${k}/${lang}: ${t}`);
    }
  }
  assert.equal(renderTemplate("handoff", { lang: "ja", code: "1", now: h.now }), null, "chỉ câu trong danh sách");
  assert.equal(renderTemplate("service", { lang: "ja", code: "1", items: [], now: h.now }), null, "service cần dịch vụ vừa hỏi");

  // Gửi thẳng đang tắt → POST chỉ báo, không gọi Push API
  const post = await (await h.adminWeb("/admin/reply", { method: "POST", cookie, form: { code: u.code, tpl: "hours", rlang: "vi", confirm: "1" } })).text();
  assert.match(post, /Gửi thẳng đang tắt/);
  assert.equal(h.calls.filter((c) => c.url.includes("/message/push")).length, 0);
  // Nhân viên (ADMIN_USERS) cũng dùng được; mã không có → 404
  const staff = await login(h, "Lan-matkhau-0001");
  const sp = await h.adminWeb(`/admin/reply?code=${u.code}`, { cookie: staff });
  assert.equal(sp.status, 200);
  assert.match(await sp.text(), /Đăng nhập: lan/);
  assert.equal((await h.adminWeb("/admin/reply?code=99999", { cookie })).status, 404);
  assert.equal((await h.adminWeb(`/admin/reply?code=${u.code}`)).status, 200, "chưa đăng nhập → trang đăng nhập");
  assert.doesNotMatch(await (await h.adminWeb(`/admin/reply?code=${u.code}`)).text(), /textarea/);
});

test("L13 ADMIN_SEND=push: phải tích 確認; gửi đúng ngôn ngữ đã chọn qua Push API có X-Line-Retry-Key; ghi nhật ký; trùng → không gửi lại", async () => {
  const h = harness({ env: { ADMIN_SEND: "push" } });
  await h.say("L13", "Do you speak English?");
  const u = await h.user("L13");
  const cookie = await login(h, ADMIN);
  const page = await (await h.adminWeb(`/admin/reply?code=${u.code}&tpl=access`, { cookie })).text();
  assert.match(page, /<form method="post" action="\/admin\/reply"/);
  assert.match(page, /name="confirm"/);
  assert.match(page, /đã tính 37 tin \/ hạn mức 200/);
  const pushes = () => h.calls.filter((c) => c.url.endsWith("/v2/bot/message/push"));

  const no = await (await h.adminWeb("/admin/reply", { method: "POST", cookie, form: { code: u.code, tpl: "access", rlang: "en" } })).text();
  assert.match(no, /Chưa đánh dấu 確認/);
  assert.equal(pushes().length, 0);

  const ok = await (await h.adminWeb("/admin/reply", { method: "POST", cookie, form: { code: u.code, tpl: "access", rlang: "en", confirm: "1" } })).text();
  assert.match(ok, /đã gửi \d tin bằng English/);
  assert.equal(pushes().length, 1);
  const p = pushes()[0];
  assert.equal(p.body.to, "L13");
  const texts = p.body.messages.map((m) => m.text);
  assert.deepEqual(texts, renderTemplate("access", { lang: "en", code: u.code, now: h.now, customerResume: "request" }));
  for (const t of texts) assert.deepEqual(langIssues(t, "en"), [], t);
  assert.match(p.headers["X-Line-Retry-Key"], /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-a[0-9a-f]{3}-[0-9a-f]{12}$/);
  const audit = (await h.adminApi({ act: "audit" })).json.rows.map((r) => r.action);
  assert.ok(audit.includes("send:access:en"), audit.join(","));

  // LINE báo trùng khóa (409) → không gửi lại, ghi :duplicate
  const h409 = harness({ env: { ADMIN_SEND: "push" }, pushStatus: 409 });
  await h409.say("L13b", "Nói tiếng Việt được không?");
  const u2 = await h409.user("L13b");
  const c2 = await login(h409, ADMIN);
  const dup = await (await h409.adminWeb("/admin/reply", { method: "POST", cookie: c2, form: { code: u2.code, tpl: "hours", rlang: "vi", confirm: "1" } })).text();
  assert.match(dup, /vừa được gửi trong phút này/);
  assert.ok((await h409.adminApi({ act: "audit" })).json.rows.some((r) => r.action === "send:hours:vi:duplicate"));
});

test("L14 lastIntent chỉ ghi câu có trong danh sách câu mẫu (để /admin chọn sẵn)", async () => {
  const h = harness();
  await h.say("L14", "駐車場はありますか");
  assert.equal((await h.user("L14")).lastIntent, "parking");
  await h.say("L14", "英語話せますか");
  assert.equal((await h.user("L14")).lastIntent, "parking", "câu xác nhận đổi tiếng không phải câu mẫu");
  assert.ok(STAFF_TEMPLATES.every(([k, label]) => typeof A[k] === "function" && /\/ /.test(label)));
});

test("L15 Quy tắc chung các kênh (3/12): nhân viên nói tiếng Nhật, tiếng Việt; tiếng Anh / tiếng khác qua công cụ dịch – không câu nào nói nhân viên nói tiếng Anh", () => {
  const ctx = (lang, extra = {}) => ({ lang, now: Date.parse("2026-12-13T05:00:00Z"), code: "1234", flags: {}, items: [], cat: null, customerResume: "request", ...extra });
  const texts = [];
  for (const lang of LANGS) {
    for (const k of ["language", "langSwitch"]) texts.push(...A[k](ctx(lang)).map((m) => m.text));
    texts.push(...A.langUnsupported(ctx(lang, { askOther: "ko" })).map((m) => m.text));
  }
  for (const t of texts) {
    assert.doesNotMatch(t, /we speak English|speak English|English OK|英語OK|英語対応|日本語・ベトナム語・英語で(?:ご案内|対応)|nói tiếng Anh|marunong.*English/i, t);
  }
  const all = texts.join("\n");
  assert.match(all, /Our staff speak Japanese and Vietnamese, and we reply in English with a translation tool\./);
  assert.match(all, /Hapon at Vietnamese po ang wika ng aming staff, kaya gumagamit po kami ng translation tool para sumagot sa Tagalog\./);
  assert.match(all, /スタッフは日本語・ベトナム語で対応/);
  assert.match(systemPrompt(), /our staff speak Japanese and Vietnamese; English and other languages are answered with a translation tool/);
});

test("L16 Giám đốc 3/12: 脱毛 / triệt lông / hair removal dùng lại được; vẫn chặn 永久脱毛, hứa không mọc lại", () => {
  assert.equal(validateAiReply("ワキの脱毛は光ムダ毛ケアで、¥1,650（税込）です。", "ja").ok, true);
  assert.equal(validateAiReply("Dạ, triệt lông nách ở Yume là ¥1,650 (đã gồm thuế) ạ.", "vi").ok, true);
  assert.equal(validateAiReply("Underarm hair removal is ¥1,650, tax included.", "en").ok, true);
  for (const [t, l] of [
    ["永久脱毛ができます。", "ja"],
    ["施術後は毛が生えなくなります。", "ja"],
    ["Dạ, làm xong lông không mọc lại nữa ạ.", "vi"],
    ["After the course, hair will never grow back.", "en"],
    ["Permanent hair removal is available.", "en"],
  ]) assert.equal(validateAiReply(t, l).ok, false, t);
  // Câu miễn trừ của menu (không hứa) vẫn qua
  assert.equal(validateAiReply("仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。", "ja").ok, true);
  assert.equal(validateAiReply("Kết quả mỗi người một khác, không cam kết lông sẽ không mọc lại.", "vi").ok, true);
  assert.match(systemPrompt(), /Words like 脱毛, triệt lông and hair removal are fine/);
  assert.match(systemPrompt(), /Never write 永久脱毛/);
});
