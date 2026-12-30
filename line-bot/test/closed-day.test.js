// Giám đốc 30/12/2026: nghỉ Tết 31/12, 1/1, 2/1, mở lại 3/1 (thay lệnh "không nghỉ" ngày 28/12) → CD0.
// CD1–CD3 thử thêm cơ chế nghỉ một ngày bằng một ngày giả định.
import { test } from "node:test";
import assert from "node:assert/strict";
import { route } from "../src/intents.js";
import { A } from "../src/answers.js";
import { renderTemplate } from "../src/answers.js";
import { FACTS } from "../src/facts.js";
import { harness } from "./helpers.js";

const D28 = Date.parse("2026-12-28T05:00:00Z"); // 28/12 14:00 JST
const D31 = Date.parse("2026-12-31T14:59:00Z"); // 31/12 23:59 JST
const D01 = Date.parse("2026-12-31T15:00:00Z"); // 1/1 00:00 JST
const D01N = Date.parse("2027-01-01T05:00:00Z"); // 1/1 14:00 JST
const D01E = Date.parse("2027-01-01T14:59:00Z"); // 1/1 23:59 JST
const D02 = Date.parse("2027-01-01T15:00:00Z"); // 2/1 00:00 JST
const LANGS = ["ja", "vi", "en", "tl"];
const hours = (lang, now) => JSON.stringify(renderTemplate("hours", { lang, code: "X", now, customerResume: "request" }));
const text = (m) => JSON.stringify(m);
const OFF = { iso: "2027-01-01", day: { ja: "1月1日", vi: "1/1", en: "1 January", tl: "Enero 1" }, next: { ja: "1月2日", vi: "2/1", en: "2 January", tl: "Enero 2" } };
const withOff = (fn) => { const cu = FACTS.closedDays; FACTS.closedDays = [OFF]; try { fn(); } finally { FACTS.closedDays = cu; } };

const SOON = { ja: /1月1日はお休み/, vi: /ngày 1\/1 tiệm nghỉ/, en: /closed on 1 January/, tl: /Sarado po kami sa Enero 1/ };
const TODAY = { ja: /本日1月1日はお休みです。1月2日から営業/, vi: /Hôm nay 1\/1 tiệm nghỉ\. Từ 2\/1/, en: /closed today, 1 January\. We open again on 2 January/, tl: /Sarado po kami ngayong Enero 1\. Bukas po ulit kami sa Enero 2/ };
const EVERY = { ja: /当面は毎日営業/, vi: /tạm thời mở cả 7 ngày/, en: /every day for now/, tl: /araw-araw sa ngayon/ };

const D30 = Date.parse("2026-12-30T05:00:00Z"); // 30/12 14:00 JST
const D31A = Date.parse("2026-12-30T15:00:00Z"); // 31/12 00:00 JST
const D02E = Date.parse("2027-01-02T14:59:00Z"); // 2/1 23:59 JST
const D03 = Date.parse("2027-01-02T15:00:00Z"); // 3/1 00:00 JST

test("CD0 Nghỉ Tết 31/12–2/1: báo trước, báo trong lúc nghỉ, từ 3/1 về câu mở mỗi ngày (4 tiếng)", () => {
  assert.equal(FACTS.closedDays.length, 1);
  const range = { ja: /12月31日〜1月2日はお休み/, vi: /31\/12, 1\/1 và 2\/1/, en: /closed on 31 December, 1 January and 2 January/, tl: /Disyembre 31, Enero 1 at Enero 2/ };
  const back = { ja: /1月3日から営業/, vi: /Từ 3\/1 tiệm mở lại/, en: /open again on 3 January/, tl: /ulit kami sa Enero 3/ };
  for (const lang of LANGS) {
    const c = (now) => ({ lang, now, code: "X", flags: {}, items: [], cat: null });
    assert.match(hours(lang, D30), range[lang]); assert.doesNotMatch(hours(lang, D30), back[lang]);
    for (const now of [D31A, D31, D01N, D02E]) { assert.match(hours(lang, now), range[lang]); assert.match(hours(lang, now), back[lang]); assert.doesNotMatch(hours(lang, now), /本日|Hôm nay|today|ngayong/); }
    assert.match(hours(lang, D03), EVERY[lang]); assert.doesNotMatch(hours(lang, D03), range[lang]);
    for (const k of ["booking", "availability"]) { assert.match(text(A[k](c(D30))), range[lang]); assert.match(text(A[k](c(D02E))), range[lang]); assert.doesNotMatch(text(A[k](c(D03))), range[lang]); }
  }
  const j = (now) => ({ lang: "ja", now, code: "X", flags: {}, items: [], cat: null });
  assert.doesNotMatch(text(A.availCheck(j(D30))), /営業時間外です/);
  assert.match(text(A.availCheck(j(D01N))), /営業時間外です/);
  assert.doesNotMatch(text(A.availCheck(j(D03 + 14 * 3600e3))), /営業時間外です/);
});

test("CD1 Giờ mở cửa: trước 1/1 báo nghỉ 1/1, đúng 1/1 báo hôm nay nghỉ, từ 2/1 về câu cũ (4 tiếng)", () => withOff(() => {
  for (const l of LANGS) {
    for (const t of [D28, D31]) { assert.match(hours(l, t), SOON[l]); assert.doesNotMatch(hours(l, t), EVERY[l]); }
    for (const t of [D01, D01N, D01E]) { assert.match(hours(l, t), TODAY[l]); assert.doesNotMatch(hours(l, t), EVERY[l]); }
    assert.match(hours(l, D02), EVERY[l]);
    assert.doesNotMatch(hours(l, D02), /1月1日|1\/1|1 January|Enero 1/);
  }
}));

test("CD2 Đặt lịch / hỏi còn chỗ: nhắc nghỉ 1/1 tới hết ngày đó", () => withOff(() => {
  const re = { ja: /1月1日はお休みです/, vi: /Tiệm nghỉ ngày 1\/1/, en: /closed on 1 January/, tl: /Sarado po kami sa Enero 1/ };
  for (const lang of LANGS) for (const k of ["booking", "availability"]) {
    const c = (now) => ({ lang, now, code: "X", flags: {}, items: [], cat: null });
    assert.match(text(A[k](c(D28))), re[lang], `${k} ${lang}`);
    assert.match(text(A[k](c(D01N))), re[lang], `${k} ${lang}`);
    assert.doesNotMatch(text(A[k](c(D02))), re[lang], `${k} ${lang}`);
  }
}));

test("CD3 Tin chờ nhân viên trong ngày 1/1 → báo ngoài giờ dù là 14:00", () => withOff(() => {
  const c = (now) => ({ lang: "ja", now, code: "X", flags: {}, items: [], cat: null });
  assert.match(text(A.availCheck(c(D01N))), /営業時間外です/);
  assert.doesNotMatch(text(A.availCheck(c(D02 + 14 * 3600e3))), /営業時間外です/);
}));

test("CD4 Câu hỏi về Tết → giờ mở cửa; móng Tết, giá, đặt lịch, lời chúc → như trước", () => {
  for (const q of ["年末年始は営業していますか", "年末年始は？", "お正月はやってますか", "お正月", "元日は休みですか", "三が日はお休みですか", "新年は何日からですか",
    "Tết có mở không", "mùng 1 có làm không", "1/1 có mở cửa không", "ngày 1 tháng 1 tiệm nghỉ à", "tết này tiệm nghỉ mấy ngày",
    "Are you open on New Year's Day?", "holiday schedule", "Bukas ba kayo sa Bagong Taon?", "may pasok ba kayo new year",
    "31/12 có mở không", "ngày 31 tháng 12 tiệm có mở không", "mùng 2 có mở không", "1/2 mở không", "12月31日やってますか", "1月2日はやってますか", "大晦日はやってますか", "Are you open on Dec 31?"])
    assert.equal(route(q, { now: D28 }).intent, "hours", q);
  for (const [q, i] of [["お正月ネイルはいくらですか", "menu"], ["新年ネイルのデザイン", "unknown"], ["年末に予約したい", "booking"], ["1月1日空いてますか", "availability"],
    ["tết này làm móng giá bao nhiêu", "menu"], ["mẫu nail tết", "unknown"], ["đặt lịch mùng 2 tết", "booking"], ["ngày 31 em muốn hủy lịch", "cancel"], ["đặt lịch 3/1 lúc 10h", "booking"], ["31日に予約したい", "booking"], ["tết này em muốn hủy lịch", "cancel"], ["年末のフェイシャル", "category"]])
    assert.equal(route(q, { now: D28 }).intent, i, q);
  for (const q of ["chúc mừng năm mới", "Happy new year", "あけましておめでとうございます", "よいお年を", "test", "tiết kiệm"])
    assert.notEqual(route(q, { now: D28 }).intent, "hours", q);
});

// Giám đốc 30/12/2026: "Kiểm tra lại full chắc chắn để không nhận lịch 3 ngày nghỉ" → mọi câu khách nói tới ngày nghỉ đều được nhắc.
const NOTE = { ja: /12月31日〜1月2日はお休み/, vi: /31\/12, 1\/1 và 2\/1/, en: /closed on 31 December, 1 January and 2 January/, tl: /Disyembre 31, Enero 1 at Enero 2/ };
test("CD6 Khách nói tới ngày nghỉ (kể cả câu bot không hiểu) → luôn có dòng nghỉ 31/12–2/1", async () => {
  const qs = {
    ja: ["大晦日にネイルお願いしたいです", "明日の14時いけますか", "明後日の夕方ジェルネイルできますか", "元旦やってますか", "２日空いてますか", "12/31予約できますか"],
    vi: ["mai em qua làm mặt nhé", "mồng 2 tết tây làm móng được không ạ", "31/12 đặt lịch lúc 3h chiều được không", "Mùng 1 tiệm có mở không"],
    en: ["Can I come tomorrow for a facial?", "Jan 2 facial available?", "Can I book for Dec 31 at 2pm?"],
    tl: ["Pwede po magpa-book bukas ng 3pm?", "Open po ba kayo sa Dec 31?"],
  };
  let i = 0;
  for (const [lang, list] of Object.entries(qs)) for (const q of list) {
    const a = await harness({ now: D30 }).say(`CD4-${i++}`, q);
    assert.match(a, NOTE[lang], `${q} → ${a}`);
  }
});

test("CD7 Trong đợt nghỉ: câu nào cũng nhắc và nói ngày mở lại; ngoài đợt nghỉ và câu không nói ngày thì không thêm", async () => {
  for (const now of [D31A, D01N, D02E]) assert.match(await harness({ now }).say("CD5-a", "今日これから行けますか"), /1月3日 10:00から営業/);
  for (const q of ["今日これから行けますか", "ワンカラーはいくらですか", "Sơn gel một màu bao nhiêu?"]) assert.doesNotMatch(await harness({ now: D30 }).say("CD5-b", q), /12月31日|31\/12/, q);
  for (const now of [D03 + 14 * 3600e3, Date.parse("2026-12-13T05:00:00Z")]) assert.doesNotMatch(await harness({ now }).say("CD5-c", "明日の14時いけますか"), /12月31日/);
});
