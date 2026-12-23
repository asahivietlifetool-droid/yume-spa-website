// Khách muốn nói chuyện với nhân viên, nhiều cách nói, 4 thứ tiếng (giám đốc 23/12/2026: "nhiều khách bảo muốn nói với staff
// hay những câu tương tự mà AI không nhận biết được"). Câu mẫu tự soạn, không phải tin nhắn của khách.
import test from "node:test";
import assert from "node:assert/strict";
import { route } from "../src/intents.js";
import { harness } from "./helpers.js";

const lines = (s) => s.trim().split("\n").map((l) => l.trim()).filter(Boolean);
const STAFF = {
  ja: lines(`
    スタッフの方とお話しできますか
    スタッフさんに聞きたいことがあります
    担当の方いらっしゃいますか
    お店の人に直接聞きたいです
    直接やり取りしたい
    人に代わってください
    ボットじゃなくて人がいい
    AIじゃない方に相談したいです
    自動応答やめてください
    誰かいますか
    これ誰か見てる？
    返事まだですか
    話が通じない
    定型文ばっか返ってきて先に進めないです
    オペレーター希望です
    日本語わかる方に代わってもらえますか
    予約のことで受付の方と直接やりとりしたいです`),
  vi: lines(`
    muốn nói với staff
    cho mình gặp chủ quán
    em muốn hỏi trực tiếp
    noi chuyen voi nv
    nói chuyện với ng thật đc k shop
    e k mún chat với máy nữa ạ
    đừng trả lời tự động nữa
    có ai ở đó không
    co ai ko
    shop trả lời mình với
    bot không hiểu
    Mình bấm hoài nó cứ quay về menu, có bạn nào hỗ trợ ko
    Có cách nào chuyển qua chat với tiệm ko
    muốn gặp nhân viên nói tiếng Việt
    Nhân viêng đâu ạ mình cần hỏi gấp xíu`),
  en: lines(`
    can I chat with a person
    is anyone there
    can someone reply
    put me through to someone
    customer service
    I don't want to talk to a bot
    turn off auto reply
    speak to the owner
    Front desk please
    you don't understand
    i need someone who can reply in english, can u connect me?`),
  tl: lines(`
    may tao ba dyan
    gusto ko ng tao hindi bot
    magtanong sa staff
    pakitawag ang staff
    Pano po i-off yung bot at makausap ung staff
    Sino po pwedeng ka-chat na tao?`),
};
for (const [lang, list] of Object.entries(STAFF)) {
  test(`Gặp nhân viên (${lang}): ${list.length} cách nói đều chuyển ngay`, () => {
    for (const t of list) assert.equal(route(t).intent, "handoff", t);
  });
}

test("Câu hỏi thường không bị nhầm thành xin gặp nhân viên", () => {
  for (const [t, intent] of [
    ["大人いくら", "menu"], ["一人で行ってもいいですか", "unknown"], ["友達と二人で行きたい", "unknown"], ["人気のデザインは？", "unknown"],
    ["予約確定の返信って来ますか？", "booking"], ["最終受付は何時まで対応してますか", "hours"], ["人差し指のネイルだけ直すといくらですか", "menu"],
    ["shop ơi giá bao nhiêu", "menu"], ["nhân viên ơi giá bao nhiêu", "menu"], ["một người bao nhiêu tiền", "menu"], ["có nhân viên nói tiếng Việt không?", "language"],
    ["da mặt gói 40 phút bao nhiêu", "category"], ["có cần gấp không, mai còn chỗ không", "availability"], ["Vậy có ổ cắm sạc điện thoại không?", "unknown"],
    ["how much is it per person", "menu"], ["does the staff speak English?", "language"], ["can I bring someone", "unknown"],
    ["dalawang tao magkano", "menu"], ["ベトナム人スタッフはいますか", "language"],
  ]) assert.equal(route(t).intent, intent, t);
});

test("Hỏi 'bạn là bot à' / gọi 'shop ơi' → câu chào nói rõ là trả lời tự động và cách gặp nhân viên", async () => {
  const h = harness();
  assert.match(await h.say("H1", "are you a real person?"), /automated assistant[\s\S]*send "staff"/);
  assert.match(await h.say("H2", "shop ơi"), /trợ lý trả lời tự động[\s\S]*nhắn "nhân viên"/);
  assert.match(await h.say("H3", "これってAIですか？"), /自動応答のアシスタント[\s\S]*「スタッフ」/);
});

test("Muốn gọi điện / hỏi số → số của tiệm + cách nhắn nhân viên; 'không tiện gọi' thì chuyển nhân viên", async () => {
  const h = harness();
  assert.match(await h.say("P1", "電話で話したい"), /070-2813-6693[\s\S]*10:00〜22:00/);
  assert.match(await h.say("P2", "gọi điện được không"), /070-2813-6693/);
  assert.match(await h.say("P3", "can I call you"), /070-2813-6693/);
  assert.match(await h.say("P4", "pwede po tumawag"), /070-2813-6693/);
  assert.equal(route("電話じゃなくてLINEでお店の人と話したいです").intent, "handoff");
  assert.equal(route("mình cần bạn lễ tân trả lời qua line, giờ ko tiện gọi").intent, "handoff");
});

test("Bot chưa hiểu lần đầu: báo nhân viên sẽ đọc tin và chỉ chữ cần gửi, đủ 4 thứ tiếng", async () => {
  const h = harness();
  assert.match(await h.say("K1", "ネイルしない友達も一緒に入っていいですか"), /スタッフがメッセージを確認し[\s\S]*「スタッフ」とお送りください/);
  assert.match(await h.say("K2", "bạn em đi cùng ngồi chờ thôi được không"), /nhân viên sẽ xem tin nhắn[\s\S]*nhắn "nhân viên"/);
  assert.match(await h.say("K3", "can my friend sit with me while I wait"), /our staff will read your message[\s\S]*send "staff"/);
  assert.match(await h.say("K4", "Pwede po kami sabay ng kaibigan ko?"), /babasahin ng staff[\s\S]*"tao po"/);
  assert.equal((await h.user("K1")).mode, "bot"); // chưa tắt trả lời tự động, khách vẫn hỏi giá được
  assert.match(await h.say("K1", "ワンカラーはいくら？"), /¥5,500/);
});

test("Hỏi tầng mấy → địa chỉ có ghi tầng 1 như website", async () => {
  const h = harness();
  assert.match(await h.say("F1", "建物の何階ですか？"), /アーバンステージ 1階/);
  assert.match(await h.say("F2", "Tiệm ở tầng mấy vậy shop?"), /tầng 1/);
  assert.match(await h.say("F3", "hey what floor are you on"), /Urban Stage 1F/);
});

test("Đã xin gặp nhân viên rồi nhắn lại: không im lặng khi chưa ai nhận", async () => {
  const h = harness();
  await h.say("R1", "gusto ko po makausap ang staff");
  h.advance(2 * 60_000);
  assert.match(await h.say("R1", "I want to talk to a real person please"), /already passed you to our staff/);
  h.advance(2 * 60_000);
  assert.match(await h.say("R1", "có ai trả lời không"), /đã chuyển bạn sang nhân viên rồi/);
  assert.equal(await h.say("R1", "ワンカラーはいくら？"), null); // vẫn không chen vào câu khác
  // Nhân viên đã nhận và đang chat tay: khách nhắc tới nhân viên trong câu chuyện thì bot im lặng
  await h.adminApi({ act: "mode", code: (await h.user("R1")).code, mode: "human" });
  assert.match(await h.say("R1", "có nhân viên nào ở đó không"), /Nhân viên đang hỗ trợ bạn/);
  h.advance(20 * 60_000);
  assert.equal(await h.say("R1", "Mai nhân viên xem móng giúp em nhé"), null);
});
