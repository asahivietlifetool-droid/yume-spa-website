// Câu "1 lần là xong mà?" và lưu ý trước, sau khi làm (giám đốc 23/12/2026: "Bổ sung thông tin cho line nữa nha").
import { test } from "node:test";
import assert from "node:assert/strict";
import { harness, textEvent, postbackEvent } from "./helpers.js";
import { route } from "../src/intents.js";
import { ONCE_TEXT, TIPS_TEXT, GUIDE_URL } from "../src/guide.js";
import { findForbidden, extractAmounts } from "../src/safety.js";
import { langIssues } from "../src/lang-guard.js";
import { hasPictograph } from "../src/text.js";
import { renderTemplate, STAFF_TEMPLATES } from "../src/answers.js";

const say = async (h, u, t) => { const ev = textEvent(u, t); await h.post([ev]); return h.repliesFor(ev.replyToken)[0]?.body.messages || []; };
const tap = async (h, u, d) => { const ev = postbackEvent(u, d); await h.post([ev]); return h.repliesFor(ev.replyToken)[0]?.body.messages || []; };
const qr = (ms) => (ms.at(-1)?.quickReply?.items || []).map((i) => i.action.uri || i.action.data);
const kind = (t) => { const r = route(t); return `${r.intent}/${r.cat || "-"}`; };

const CASES = {
  "once/light": [
    "脱毛は1回で終わりますか？", "ワキ脱毛って何回くらい通えばいいですか", "全身脱毛は何回必要？", "脱毛したらもう生えないですか？", "また生えてきますか？", "脱毛は何週間おきに通いますか", "メンズ脱毛 何回で終わる？", "VIOは6回で終わりますか", "脱毛の効果はどのくらい持ちますか", "1回だけ脱毛を受けられますか",
    "Triệt lông 1 lần là hết đúng không?", "triet long nach may lan thi het", "Triệt lông phải làm bao nhiêu lần?", "Triệt lông xong có mọc lại không?", "lông có hết hẳn không", "Triệt lông cách nhau bao lâu?",
    "How many sessions for underarm hair removal?", "Will the hair grow back?", "Is one visit enough for hair removal?", "How often should I come for hair removal?",
    "Ilang beses po ang hair removal sa kili kili?", "Tutubo po ba ulit ang buhok?",
  ],
  "once/facial": [
    "フェイシャルは1回で変わりますか？", "フェイシャルは何回通えばいいですか", "毛穴ケアは1回だけでも大丈夫？", "フェイシャルの頻度を教えてください 続ける間隔は？", "シミは1回で消えますか",
    "Làm mặt 1 lần có đẹp không?", "làm da mặt mấy lần thì đẹp", "Chăm sóc da mặt bao lâu làm 1 lần?", "nám 1 lần có hết không",
    "How often should I get a facial?", "Is one facial enough?", "Gaano kadalas dapat mag-facial?",
  ],
  "once/-": ["1回で終わりますか？", "何回通えばいいですか？", "1 lần là xong hả?", "Phải làm mấy lần?", "How many visits do I need?", "Ilang beses po ba kailangan?"],
  "tips/light": [
    "脱毛の前に剃っていったほうがいいですか？", "シェービングは必要ですか？", "剃らずに行ってもいい？", "脱毛のあとお風呂に入れますか？ 施術後の注意は？", "脱毛の当日に気をつけることは？",
    "Triệt lông có cần cạo lông trước không?", "Trước khi đến triệt lông cần chuẩn bị gì?", "Sau khi triệt lông kiêng gì?",
    "Should I shave before hair removal?", "What should I do after the hair removal session?", "Kailangan po bang mag-ahit bago pumunta?",
  ],
  "tips/facial": [
    "メイクしたまま行ってもいいですか？", "フェイシャルのあとメイクしていい？", "フェイシャル当日の注意はありますか",
    "Trang điểm đến làm mặt được không?", "Sau khi làm mặt kiêng gì?", "Can I wear makeup after my facial?", "Puwede po bang naka makeup sa facial?",
  ],
};
for (const [want, qs] of Object.entries(CASES)) {
  test(`G1 Nhận đúng câu hỏi → ${want}`, () => {
    for (const q of qs) assert.equal(kind(q), want, q);
  });
}

test("G2 Không cướp câu khác: hỏi giá, đặt lịch, còn chỗ, móng, gói, giờ mở cửa vẫn như cũ", () => {
  const same = {
    "ワキ脱毛 1回いくら？": "service", "脱毛の料金を教えて": "category", "6回コースの料金は？": "courseInfo", "Làm mặt 1 lần bao nhiêu tiền?": "category", "Triệt lông nách 1 lần giá bao nhiêu?": "service",
    "How much is one facial?": "category", "Magkano po ang isang beses na facial?": "category", "予約したい": "booking", "明日空いてますか？": "availability", "ジェルは何週間持ちますか？": "longevity",
    "Sơn gel giữ được bao lâu?": "longevity", "How long do gel nails last?": "longevity", "ネイルは何回でもお直しできますか": null, "gói 5 lần": "courseInfo", "nail nam": null, "何時まで営業していますか": "hours",
    "Làm móng xong có cần kiêng gì không?": null, "オフだけでもできますか": "off", "ありがとうございます": "thanks", "男性でも脱毛できますか？": "lightMen", "フェイシャルを予約したい": "booking",
    "Cho mình đặt lịch triệt lông": "booking", "gel nail prepare": null, "回数券はありますか": "courseInfo", "da mặt cao cấp": null, "năm sau tiệm có mở không": null,
  };
  for (const [q, want] of Object.entries(same)) {
    const got = route(q).intent;
    assert.ok(!["once", "tips"].includes(got), `${q} → ${got}`);
    if (want) assert.equal(got, want, q);
  }
});

test("G3 Chữ: đúng một tiếng, không từ cấm, không giá, không link trong chữ, không icon; nêu rõ không hứa kết quả", () => {
  for (const [name, T] of [["once", ONCE_TEXT], ["tips", TIPS_TEXT]]) for (const [topic, o] of Object.entries(T)) for (const lang of ["ja", "vi", "en", "tl"]) {
    const t = o[lang], where = `${name}/${topic}/${lang}`;
    assert.ok(t && t.length <= 1000, `${where} ${t?.length}`);
    assert.deepEqual(findForbidden(t), [], where);
    assert.deepEqual(extractAmounts(t), [], where);
    assert.doesNotMatch(t, /https?:/, where);
    assert.equal(hasPictograph(t), false, where);
    assert.deepEqual(langIssues(t, lang), [], where);
    assert.doesNotMatch(t, /改善|美白|マッサージ|レーザー|laser|nặn|hết mụn/i, where);
  }
  for (const [l, re] of Object.entries({ ja: /お約束するものではなく/, vi: /không cam kết/, en: /can't promise/, tl: /Hindi namin maipapangako/ })) assert.match(ONCE_TEXT.hair[l], re);
  for (const [l, re] of Object.entries({ ja: /消すものではありません/, vi: /không xóa được/, en: /does not remove/, tl: /Hindi po natatanggal/ })) assert.match(ONCE_TEXT.face[l], re);
});

test("G4 Trả lời trong chat, nút đúng trang, đúng tiếng; chưa rõ mặt hay lông thì cho chọn bằng nút", async () => {
  const h = harness();
  let ms = await say(h, "G4a", "脱毛は1回で終わりますか？");
  assert.match(ms[0].text, /1回で終わるお手入れではありません/);
  assert.ok(qr(ms).includes(GUIDE_URL.hair.ja) && qr(ms).includes("a=tips&c=light"));
  ms = await say(h, "G4b", "Làm mặt 1 lần có đẹp không?");
  assert.match(ms[0].text, /không bắt buộc mua gói/);
  assert.ok(qr(ms).includes(GUIDE_URL.face.vi));
  ms = await say(h, "G4c", "How many visits do I need?");
  assert.deepEqual(qr(ms).slice(0, 2), ["a=once&c=facial", "a=once&c=light"]);
  ms = await tap(h, "G4c", "a=once&c=light");
  assert.match(ms[0].text, /isn't done in one go/);
  assert.ok(qr(ms).includes("https://yumebeautyspa.com/en/guide/hair/"));
  ms = await tap(h, "G4c", "a=tips&c=facial");
  assert.match(ms[0].text, /Make-up is fine/);
  assert.deepEqual(await tap(h, "G4c", "a=once&c=khongco"), []);
  ms = await tap(h, "G4a", "a=cat&c=light");
  assert.ok(qr(ms).includes("a=once&c=light") && qr(ms).length <= 13);
  ms = await tap(h, "G4b", "a=cat&c=facial");
  assert.ok(qr(ms).includes("a=once&c=facial") && qr(ms).length <= 13);
});

test("G5 Đang nói chuyện với nhân viên thì bot vẫn im", async () => {
  const h = harness();
  await say(h, "G5", "スタッフ");
  assert.deepEqual(await say(h, "G5", "脱毛は1回で終わりますか？"), []);
});

test("G6 Câu mẫu cho nhân viên ở /admin: đủ 4 câu × 4 tiếng, có liên kết đúng tiếng", () => {
  const keys = STAFF_TEMPLATES.map(([k]) => k);
  for (const [k, slug] of [["onceFace", "face"], ["onceHair", "hair"], ["tipsFace", "face"], ["tipsHair", "hair"]]) {
    assert.ok(keys.includes(k));
    for (const lang of ["ja", "vi", "en", "tl"]) {
      const out = renderTemplate(k, { lang, code: "0001" });
      assert.equal(out.length, 1);
      assert.ok(out[0].endsWith(GUIDE_URL[slug][lang]), `${k}/${lang}`);
    }
  }
});
