// Câu trả lời cố định 4 thứ tiếng (ja / vi / en / tl). Giá + thời gian luôn lấy từ kb-data.js (= menu-data.js), không gõ tay.
// Quy tắc chữ: không emoji/icon, tiếng Nhật kính ngữ ngắn gọn, không hứa hiệu quả, không dùng từ cấm (xem safety.js).
import { FACTS } from "./facts.js";
import { KB } from "./kb-data.js";
import { item, itemsOf, nameOf, catName, catNote, priceText, durText, lastStart, yen } from "./kb.js";
import { bubbles, buttonLabel } from "./consult.js";
import { modelBubbles, modelGreetingLine } from "./campaign.js";
import { ONCE_TEXT, TIPS_TEXT, GUIDE_URL, guideTopic } from "./guide.js";

// ---------- Tiện ích ----------
const L = (o, lang) => o[lang] ?? o.en;

// menu-data.js chỉ có ja/vi/en → câu ghi chú tiếng Tagalog dịch tại đây (tên dịch vụ giữ tiếng Anh như các salon ở Philippines).
// CHƯA có người bản xứ duyệt (xem báo cáo).
// Giám đốc 2/12: một câu trả lời chỉ một ngôn ngữ → câu Tagalog KHÔNG được chèn ghi chú / mô tả tiếng Anh.
// `src` = mã của câu tiếng Anh lúc dịch (srcHash). Menu đổi câu tiếng Anh → bản dịch cũ không dùng nữa, bot gửi câu chung
// tiếng Tagalog (TL_STALE) cho tới khi dịch lại; test "L9" in ra mục nào cần dịch lại và mã mới.
export function srcHash(s) {
  let h = 0x811c9dc5;
  for (const ch of String(s)) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}
export const TL_NOTES = {
  hand: { src: "218fc94e", tl: "Kasama na ang basic na pag-aalaga ng cuticle at paghubog ng kuko." },
  fixed: { src: "4404e94a", tl: "Pumili mula sa mga sample sa salon. Libre ang pagpapalit ng kulay; may dagdag na bayad ang parts na wala sa sample." },
  custom: { src: "af698a50", tl: "Ang special art, malalaking parts at 3D art ay bibigyan muna ng presyo bago magsimula." },
  tips: { src: "568eb5d9", tl: "Kasama na ang 10 standard na M-size na tip." },
  facial: { src: "45c69cc4", tl: "* Tinatayang oras lang ang nakasulat; may dagdag na oras para sa counselling sa unang bisita.\n* Ang 5-visit course ay 12% na mas mababa kaysa sa presyo ng bawat bisita, valid nang 6 na buwan. Para sa paulit-ulit na 120 minuto, tingnan ang B3 Yume Privé.\n* Hindi puwedeng bayaran ang 5-visit course gamit ang PayPay, ibang QR payment o e-money.\n* Kung namumula, namamaga at masakit ang tagihawat, magpatingin muna sa dermatologist (皮膚科).\n* Hindi ito medikal na serbisyo; iba-iba ang pakiramdam ng bawat tao." },
  special: { src: "3d8713af", tl: "* Sa unang bisita, nagsisimula kami sa libreng scope skin check. Ang huling booking para sa 150 minuto ay 19:00.\n* Kung regular kayong pupunta, ang B3 Yume Privé ay 12% na mas mababa.\n* Hindi kami gumagamit ng medikal na kagamitan. Kung namumula, namamaga at masakit ang tagihawat, magpatingin muna sa dermatologist (皮膚科).\n* Hindi ito medikal na serbisyo; iba-iba ang pakiramdam ng bawat tao." },
  program: { src: "85185c5b", tl: "* Gamitin ang lahat ng bisita sa loob ng panahon ng kontrata (ang pumirma lang, isang beses bawat araw). Pag-uusapan natin ang pagkakasunod-sunod ayon sa inyong balat.\n* Puwedeng mag-book nang maaga para sa ilang bisita, depende sa bakanteng oras.\n* Dalawang hakbang na bayad: 35% sa pagpirma, 65% pagkatapos ng ika-3 bisita. Kung titigil kayo bago matapos ang ika-3 bisita, walang cancellation fee; babayaran lang ang nagamit na bisita.\n* Cash o bank transfer lang. May nakasulat na kontrata ayon sa batas ng Japan (puwede ang cooling-off at pagkansela sa gitna ng kontrata).\n* Hindi ito medikal na serbisyo; iba-iba ang pakiramdam ng bawat tao." },
  mens: { src: "97787c08", tl: "* Tinatayang oras lang ang nakasulat; may dagdag na oras para sa counselling sa unang bisita.\n* Ang 5-visit course ay 12% na mas mababa kaysa sa presyo ng bawat bisita, valid nang 6 na buwan.\n* Hindi puwedeng bayaran ang 5-visit course gamit ang PayPay, ibang QR payment o e-money.\n* Kung namumula, namamaga at masakit ang tagihawat, magpatingin muna sa dermatologist (皮膚科).\n* Hindi ito medikal na serbisyo; iba-iba ang pakiramdam ng bawat tao." },
  light: { src: "3f377d25", tl: "* Hindi ito medikal na serbisyo; tumutulong ito para hindi gaanong mapansin ang buhok. Iba-iba ang resulta.\n* Kasama sa bawat area ang magkabilang gilid. Mga 15 minutong mas mahaba ang unang bisita para sa counselling.\n* Pakiahit po isang araw bago ang bisita (tutulungan namin kayo sa likod at batok). Hindi namin ginagawa ang kilay at ang paligid ng mata.\n* Hindi puwede habang buntis o nagpapasuso. Magtanong muna kung may sunburn, namamagang balat, o umiinom ng gamot.\n* Ang VIO ay para sa edad 16 pataas (hindi habang may regla). Kailangan ng pahintulot ng magulang kung wala pang 18.\n* Ang 6-visit course ay 12% na mas mababa kaysa sa presyo ng bawat bisita (valid nang 12 buwan). Ibinabalik ang bayad para sa hindi nagamit na bisita. Ang mga popular na set ay 12% na mas mababa sa bawat bisita.\n* Ang course na higit sa ¥50,000 ay may nakasulat na kontrata at binabayaran nang cash o bank transfer." },
  kids: { src: "72e091b7", tl: "* Para sa batang babae na 7 hanggang 14 na taong gulang: braso, binti, dibdib (at tiyan).\n* Kailangang kasama ang magulang sa bawat bisita at pipirma sa consent form sa unang bisita (ang magulang ang pipirma para sa course).\n* Gagawin lang kung gusto ng bata, sa mahinang setting, at tinitingnan namin kung komportable siya. Walang mukha, kili-kili o VIO.\n* Puwedeng dumami ang buhok habang lumalaki ang bata, kaya maaaring kailanganin ng mas maraming bisita.\n* Ang edad 15–17 ay gagamit ng adult menu (C1).\n* Hindi ito medikal na serbisyo; tumutulong ito para hindi gaanong mapansin ang buhok. Iba-iba ang resulta." },
  menlight: { src: "0fe0a035", tl: "* Hindi ito medikal na serbisyo; tumutulong ito para hindi gaanong mapansin ang buhok. Iba-iba ang resulta.\n* Kasama sa bawat area ang magkabilang gilid. Mga 15 minutong mas mahaba ang unang bisita para sa counselling.\n* Pakiahit po isang araw bago ang bisita (tutulungan namin kayo sa likod at batok). Hindi namin ginagawa ang kilay at ang paligid ng mata.\n* Magtanong muna kung may sunburn, namamagang balat, o umiinom ng gamot. Kailangan ng pahintulot ng magulang kung wala pang 18.\n* Ang 6-visit course ay 12% na mas mababa kaysa sa presyo ng bawat bisita (valid nang 12 buwan). Ibinabalik ang bayad para sa hindi nagamit na bisita.\n* Ang course na higit sa ¥50,000 ay may nakasulat na kontrata at binabayaran nang cash o bank transfer." },
};
export const TL_DESC = {
  "fixed.1": { src: "f8ca64e4", tl: "mga 2 kuko na may art; simple at bagay sa opisina" },
  "fixed.2": { src: "9dd01881", tl: "mga 4–6 kuko na may art; Korean style, pang-season" },
  "fixed.3": { src: "fb4c15f7", tl: "mga 6–10 kuko na may art; pang-bridal, wanghong style" },
  "set.1": { src: "340e7900", tl: "kamay at paa, one colour (mga 120 minuto)" },
  "set.2": { src: "e07a7dae", tl: "one colour sa kamay + Pure Moist Facial (mga 100 minuto)" },
  "set.3": { src: "4e5614b5", tl: "set design na Trend + Aqua Veil Moisture Facial (mga 150 minuto)" },
  "set.4": { src: "0f2e0589", tl: "one colour sa kamay at paa + Pure Moist Facial (mga 160 minuto)" },
  "set.5": { src: "79d0a138", tl: "Pure Moist Facial + paghubog ng kuko (mga 50 minuto, walang gel)" },
  "set.6": { src: "e55a3582", tl: "Pure Moist Facial + pag-aalaga ng kuko sa kamay (mga 70 minuto, walang gel)" },
};
// Điều kiện ưu đãi khai trương (menu-data.js › opening.cond.en, bản 21/12/2026)
export const OPENING_COND_TL = {
  src: "52591b68",
  tl: "* Para lang po sa unang bisita, isang beses bawat tao, kasama na ang buwis. Libre ang pagtanggal ng soft gel kapag magpapagawa ng bagong set.\n* Ang unang 50 bisita (bilang simula Disyembre 12) ay may ¥500 na bawas sa anumang serbisyo, kasama ang first-visit na presyo (hindi kasama ang booking sa minimo o Nailie).\n* Hindi maisasabay sa ibang diskuwento. Hanggang Lunes, Enero 25, 2027.",
};
// Bản dịch cũ (menu đã đổi): câu chung, vẫn giữ câu "không phải dịch vụ y tế, kết quả tùy người" cho nhóm da / lông.
const TL_STALE = "Para sa buong detalye at kondisyon, tingnan po ang menu page o magtanong sa staff.";
const TL_STALE_CARE = "Salon kami para sa relaxation at kagandahan; hindi kami nagbibigay ng medikal na serbisyo, at iba-iba ang resulta sa bawat tao.";
const CARE_CATS = new Set(["facial", "special", "program", "mens", "light", "kids", "menlight"]);
/** Bản dịch Tagalog còn khớp câu tiếng Anh hiện tại của menu không. */
export const tlFresh = (entry, en) => !!entry && !!en && entry.src === srcHash(en);
const noteOf = (c, lang) => {
  if (lang !== "tl") return catNote(c, lang);
  const en = catNote(c, "en");
  if (!en) return "";
  if (tlFresh(TL_NOTES[c], en)) return TL_NOTES[c].tl;
  return CARE_CATS.has(c) ? `${TL_STALE_CARE} ${TL_STALE}` : TL_STALE;
};
const descOf = (it, lang) => {
  if (!it.d) return "";
  // Tên hoặc mô tả đã có ngoặc → không lồng thêm ngoặc
  if (lang === "ja") return /）/.test(it.n.ja + it.d.ja) ? `｜${it.d.ja}：` : `（${it.d.ja}）`;
  // Tagalog: chỉ mô tả đã dịch và còn khớp menu; không chèn câu tiếng Anh
  if (lang === "tl") return tlFresh(TL_DESC[it.id], it.d.en) ? ` (${TL_DESC[it.id].tl})` : "";
  return /\)/.test(nameOf(it, lang) + it.d[lang]) ? ` – ${it.d[lang]}` : ` (${it.d[lang]})`;
};
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? ""));
const join = (...parts) => parts.flat().filter((p) => p !== null && p !== undefined && p !== "").join("\n");
const BULLET = { ja: "・", vi: "- ", en: "- ", tl: "- " };
const TAX = { ja: "（税込）", vi: " (đã gồm thuế)", en: " (tax included)", tl: " (kasama ang buwis)" };

export function bookingUrl(ctx) {
  return ctx.bookingUrl?.[ctx.lang] || L(FACTS.bookingUrl, ctx.lang);
}

/** Một dòng dịch vụ trong danh sách. */
export function line(it, lang, withTime = true) {
  const t = withTime && it.min ? durText(it.min, lang) : "";
  const desc = descOf(it, lang);
  if (lang === "ja") return `${BULLET.ja}${nameOf(it, lang)}${desc} ${priceText(it, lang)}${t ? `（${t}）` : ""}`;
  return `${BULLET[lang]}${nameOf(it, lang)}${desc}: ${priceText(it, lang)}${t ? `, ${t}` : ""}`;
}

// ---------- Nút trả lời nhanh ----------
const QR = {
  menu: { label: { ja: "メニュー・料金", vi: "Bảng giá", en: "Menu & prices", tl: "Menu at presyo" }, data: "a=menu" },
  book: { label: { ja: "WEB予約", vi: "Đặt lịch online", en: "Book online", tl: "Mag-book online" }, uri: true },
  access: { label: { ja: "アクセス", vi: "Địa chỉ", en: "Access", tl: "Lokasyon" }, data: "a=access" },
  hours: { label: { ja: "営業時間", vi: "Giờ mở cửa", en: "Hours", tl: "Oras" }, data: "a=hours" },
  staff: { label: { ja: "スタッフに相談", vi: "Gặp nhân viên", en: "Talk to staff", tl: "Kausapin ang staff" }, data: "a=handoff" },
  resume: { label: { ja: "自動応答に戻す", vi: "Bật lại tự động", en: "Back to auto-reply", tl: "Balik sa auto-reply" }, data: "a=resume" },
  resumeReq: { label: { ja: "自動応答の再開を依頼", vi: "Xin bật lại tự động", en: "Ask to resume bot", tl: "Auto-reply ulit" }, data: "a=resume" },
  aiYes: { label: { ja: "AIで回答する", vi: "Dùng AI trả lời", en: "Answer with AI", tl: "Sagot gamit ang AI" }, data: "a=aic&v=1" },
  aiNo: { label: { ja: "AIを使わない", vi: "Không dùng AI", en: "Don't use AI", tl: "Huwag gumamit ng AI" }, data: "a=aic&v=0" },
  // Nhãn = chữ nút giai đoạn A (docs/line/tra-loi-tu-dong.json) để khách thấy cùng một tên nút
  nail: { label: Object.fromEntries(["ja", "vi", "en", "tl"].map((l) => [l, buttonLabel("nail", l)])), data: "a=nail" },
  facial: { label: Object.fromEntries(["ja", "vi", "en", "tl"].map((l) => [l, buttonLabel("skin", l)])), data: "a=facial" },
  offer: { label: { ja: "初回限定価格", vi: "Ưu đãi lần đầu", en: "First-visit offers", tl: "Alok sa unang bisita" }, data: "a=opening" },
  off: { label: { ja: "オフ料金", vi: "Giá tháo gel", en: "Gel removal", tl: "Pagtanggal ng gel" }, data: "a=off" },
  // YUME-LINE-UX-01 (giám đốc 3/12: "toàn nhảy link web"): trả lời trong chat; link chỉ là nút khách tự chọn
  note: { label: { ja: "注意事項", vi: "Lưu ý", en: "Notes", tl: "Paalala" }, data: (ctx) => `a=note&c=${ctx.noteCat}` },
  web: { label: { ja: "全メニュー（Web）", vi: "Bảng giá trên web", en: "Full menu (web)", tl: "Buong menu (web)" }, uri: (ctx) => L(FACTS.menuUrl, ctx.lang) },
  availWeb: { label: { ja: "WEB予約で空きを見る", vi: "Xem giờ trống online", en: "Free times online", tl: "Bakanteng oras" }, uri: true },
  availStaff: { label: { ja: "スタッフに確認", vi: "Nhờ nhân viên xem", en: "Ask staff to check", tl: "Ipa-check sa staff" }, data: "a=availreq" },
  cHand: { label: { ja: "ハンドネイル", vi: "Nail tay", en: "Hand nails", tl: "Hand nails" }, data: "a=cat&c=hand" },
  cFixed: { label: { ja: "定額デザイン", vi: "Mẫu cố định", en: "Set designs", tl: "Set designs" }, data: "a=cat&c=fixed" },
  cTips: { label: { ja: "長さ出し", vi: "Nối móng", en: "Extensions", tl: "Extensions" }, data: "a=cat&c=tips" },
  cFoot: { label: { ja: "フットネイル", vi: "Nail chân", en: "Foot nails", tl: "Foot nails" }, data: "a=cat&c=foot" },
  cFacial: { label: { ja: "フェイシャル", vi: "Da mặt", en: "Facials", tl: "Facial" }, data: "a=cat&c=facial" },
  cLight: { label: { ja: "ムダ毛ケア", vi: "Chăm sóc lông", en: "Body hair care", tl: "Hair care" }, data: "a=cat&c=light" },
  cKids: { label: { ja: "キッズ", vi: "Cho bé", en: "Kids", tl: "Kids" }, data: "a=cat&c=kids" },
  cSet: { label: { ja: "お得なセット", vi: "Combo", en: "Set menus", tl: "Set menus" }, data: "a=cat&c=set" },
  cSpecial: { label: { ja: "プレミアム", vi: "Da mặt cao cấp", en: "Premium facials", tl: "Premium facials" }, data: "a=cat&c=special" },
  cProgram: { label: { ja: "Yume プリヴェ", vi: "Yume Privé", en: "Yume Privé", tl: "Yume Privé" }, data: "a=cat&c=program" },
  cMens: { label: { ja: "メンズフェイシャル", vi: "Da mặt cho nam", en: "Men's facials", tl: "Men's facials" }, data: "a=cat&c=mens" },
  cMenlight: { label: { ja: "メンズムダ毛ケア", vi: "Lông cho nam", en: "Men's hair care", tl: "Men's hair care" }, data: "a=cat&c=menlight" },
  // Trang giải thích cho khách mới (src/guide.js, 23/12/2026)
  onceFace: { label: { ja: "1回で変わる？", vi: "1 lần có đủ không?", en: "Is one enough?", tl: "Sapat ba ang isa?" }, data: "a=once&c=facial" },
  onceHair: { label: { ja: "1回で終わる？", vi: "1 lần là xong?", en: "Is one visit enough?", tl: "Isang bisita, sapat?" }, data: "a=once&c=light" },
  tipsFace: { label: { ja: "前とあとのお手入れ", vi: "Lưu ý trước, sau", en: "Before & after tips", tl: "Bago at pagkatapos" }, data: "a=tips&c=facial" },
  tipsHair: { label: { ja: "前とあとのお手入れ", vi: "Lưu ý trước, sau", en: "Before & after tips", tl: "Bago at pagkatapos" }, data: "a=tips&c=light" },
  pickFace: { label: { ja: "フェイシャル", vi: "Da mặt", en: "Facials", tl: "Facial" }, data: (ctx) => `a=${ctx.guideKind}&c=facial` },
  pickHair: { label: { ja: "ムダ毛ケア", vi: "Chăm sóc lông", en: "Body hair care", tl: "Hair care" }, data: (ctx) => `a=${ctx.guideKind}&c=light` },
  guideFace: { label: { ja: "くわしく見る（Web）", vi: "Xem kỹ hơn (web)", en: "Read more (web)", tl: "Basahin pa (web)" }, uri: (ctx) => L(GUIDE_URL.face, ctx.lang) },
  guideHair: { label: { ja: "くわしく見る（Web）", vi: "Xem kỹ hơn (web)", en: "Read more (web)", tl: "Basahin pa (web)" }, uri: (ctx) => L(GUIDE_URL.hair, ctx.lang) },
  courses: { label: { ja: "回数コース", vi: "Gói nhiều lần", en: "Visit courses", tl: "Visit courses" }, data: "a=courses" },
};
export const QR_LABELS = QR;

function quickReply(ctx, keys) {
  if (!keys?.length) return undefined;
  return {
    items: keys.map((k) => {
      const q = QR[k];
      const label = L(q.label, ctx.lang);
      if (q.uri) return { type: "action", action: { type: "uri", label, uri: typeof q.uri === "function" ? q.uri(ctx) : bookingUrl(ctx) } };
      const data = typeof q.data === "function" ? q.data(ctx) : q.data;
      return { type: "action", action: { type: "postback", label, data, displayText: label } };
    }),
  };
}

const DEFAULT_QR = ["menu", "book", "access", "hours", "staff"];
// Câu menu: nút theo nhóm (trả bảng nhóm trong chat), link web để cuối (LINE cho tối đa 13 nút)
const MENU_QR = ["cHand", "cFixed", "cTips", "cFoot", "cFacial", "cSet", "cLight", "cKids", "offer", "off", "book", "staff", "web"];

function msg(ctx, text, keys = DEFAULT_QR) {
  const m = { type: "text", text: text.slice(0, 4900) };
  const qr = quickReply(ctx, keys);
  if (qr) m.quickReply = qr;
  return [m];
}

/** Chữ + tin "location" (bản đồ trong LINE); nút trả lời nhanh gắn vào tin cuối. */
function withLocation(ctx, text, keys) {
  const loc = {
    type: "location",
    title: FACTS.name,
    address: L(FACTS.address, ctx.lang).slice(0, 100),
    latitude: FACTS.geo.lat,
    longitude: FACTS.geo.lng,
  };
  const qr = quickReply(ctx, keys);
  if (qr) loc.quickReply = qr;
  return [{ type: "text", text: text.slice(0, 4900) }, loc];
}

/** Nhiều bong bóng nguyên văn (giai đoạn A); nút trả lời nhanh gắn vào bong bóng cuối. */
function bubbleMsgs(ctx, texts, keys = DEFAULT_QR) {
  const out = texts.map((t) => ({ type: "text", text: t.slice(0, 4900) }));
  const qr = quickReply(ctx, keys);
  if (qr && out.length) out[out.length - 1].quickReply = qr;
  return out;
}

// ---------- Câu dùng chung ----------
const T = {
  disclosure: {
    ja: "こちらはYume Beauty Spa & Nailの自動応答です。",
    vi: "Đây là trợ lý trả lời tự động của Yume Beauty Spa & Nail.",
    en: "This is Yume Beauty Spa & Nail's automated assistant.",
    tl: "Ito po ang automated assistant ng Yume Beauty Spa & Nail.",
  },
  confirm: {
    ja: "オフやパーツ、持ち込みデザインなどがある場合は、施術前に内容と合計金額をご確認いただいてから始めます。",
    vi: "Nếu có tháo gel, đính đá/phụ kiện hay làm theo mẫu riêng, nhân viên sẽ xác nhận nội dung và tổng tiền với bạn trước khi làm.",
    en: "If your visit includes removal, parts or your own design, we confirm the details and total price with you before we start.",
    tl: "Kung may pagtanggal ng gel, dagdag na parts o sariling design, kukumpirmahin po muna namin ang detalye at kabuuang presyo bago magsimula.",
  },
  bookLine: { ja: "ご予約：{url}", vi: "Đặt lịch: {url}", en: "Book: {url}", tl: "Mag-book: {url}" },
  menuLine: { ja: "全メニュー：{url}", vi: "Bảng giá đầy đủ: {url}", en: "Full menu: {url}", tl: "Buong menu: {url}" },
  footOnline: {
    ja: "フットネイルは現在WEB予約の対象外です。ご希望の方はお電話（{phone}）または「スタッフに相談」からお問い合わせください。",
    vi: "Nail chân hiện chưa nhận đặt online. Bạn muốn làm thì gọi {phone} hoặc bấm \"Gặp nhân viên\" nhé.",
    en: "Foot nails can't be booked online at the moment. Please call {phone} or tap \"Talk to staff\".",
    tl: "Hindi pa po puwedeng i-book online ang foot nails. Tumawag po sa {phone} o pindutin ang \"Kausapin ang staff\".",
  },
  // Square chưa có dịch vụ "chỉ tháo gel / chỉ chăm sóc / tùy chọn" (BAN-GIAO mục 2) → không đặt online riêng được
  notOnline: {
    ja: "オフのみ・ケアのみのご予約は、現在WEB予約の対象外です。お電話（{phone}）または「スタッフに相談」からお問い合わせください。",
    vi: "Chỉ tháo gel hoặc chỉ chăm sóc móng hiện chưa đặt online được. Bạn gọi {phone} hoặc bấm \"Gặp nhân viên\" nhé.",
    en: "Removal-only or care-only visits can't be booked online at the moment. Please call {phone} or tap \"Talk to staff\".",
    tl: "Hindi pa po puwedeng i-book online ang pagtanggal lang o care lang. Tumawag po sa {phone} o pindutin ang \"Kausapin ang staff\".",
  },
  customOnline: {
    ja: "持ち込みデザインは現在WEB予約の対象外です。「スタッフに相談」を押してから、デザインの画像をお送りください。",
    vi: "Mẫu riêng bạn mang đến hiện chưa nhận đặt online. Bạn bấm \"Gặp nhân viên\" rồi gửi ảnh mẫu để nhân viên báo giá nhé.",
    en: "Bring-your-own designs can't be booked online at the moment. Tap \"Talk to staff\", then send a picture of the design.",
    tl: "Hindi pa po puwedeng i-book online ang sariling design. Pindutin ang \"Kausapin ang staff\", saka ipadala ang larawan ng design.",
  },
  // ChatGPT rà soát 1/12: không ghi kiểu giảm giá (通常価格→, 今だけ, 残りわずか); nói rõ là menu riêng cho lần đầu + dẫn tới điều kiện
  // YUME-LINE-UX-01: điều kiện xem ngay trong chat (nút 初回限定価格), không dẫn sang web
  opening1: {
    ja: "初めてご来店のお客様には、初回限定メニューもございます（「{name}」{price}・税込）。ご利用条件は下の「初回限定価格」からご覧いただけます。",
    vi: "Khách lần đầu có thêm menu dành riêng cho lần đầu (\"{name}\" {price}, đã gồm thuế). Điều kiện áp dụng: bấm \"Ưu đãi lần đầu\" bên dưới.",
    en: "First-time guests also have a first-visit menu (\"{name}\" {price}, tax included). Tap \"First-visit offers\" below for the conditions.",
    tl: "May first-visit menu din po para sa unang bisita (\"{name}\" {price}, kasama ang buwis). Pindutin ang \"Alok sa unang bisita\" sa ibaba para sa mga kondisyon.",
  },
  lastHint: {
    ja: "最終受付の目安：{time}",
    vi: "Giờ nhận khách cuối khoảng {time}.",
    en: "Latest start: around {time}.",
    tl: "Pinakahuling simula: mga {time}.",
  },
};

// Lưu ý ngắn cho da mặt / chăm sóc lông / trẻ em (YUME-LINE-UX-01, chốt với ChatGPT 3/12): chỉ các điều kiện trọng yếu
// (ai được làm, không phải dịch vụ y tế, kết quả tùy người, chuẩn bị trước). Toàn văn lưu ý của menu-data.js nằm sau nút
// "注意事項" (postback a=note). Không nhắc giá gói ở đây → điều kiện gói hiện đầy đủ khi khách hỏi gói (nhóm course / special).
const SHORT_NOTE = {
  light: {
    ja: "女性のお客様向けのメニューです（男性のお客様は「メンズムダ毛ケア」をご覧ください）。医療行為ではなく、仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。前日までにご自宅でシェービングをお願いします。",
    vi: "Bảng này dành cho khách nữ (khách nam xem \"Lông cho nam\"). Đây không phải hoạt động y tế, kết quả mỗi người một khác, không cam kết lông sẽ không mọc lại. Bạn vui lòng cạo lông ở nhà trước ngày hẹn.",
    en: "This menu is for women (men, please see \"Men's hair care\"). It is not a medical service, results vary from person to person, and we can't promise the hair will stop growing. Please shave at home the day before.",
    tl: "Para sa babae po ang menu na ito (para sa lalaki, tingnan ang \"Men's hair care\"). Hindi ito medikal na serbisyo, iba-iba ang resulta sa bawat tao, at hindi namin maipapangako na titigil ang pagtubo ng buhok. Pakiahit po sa bahay isang araw bago ang bisita.",
  },
  kids: {
    ja: "15歳未満（7歳以上）の女の子が対象です。毎回保護者の方の同伴と、初回に保護者の同意書が必要です。医療行為ではなく、仕上がりには個人差があります。",
    vi: "Dành cho bé gái từ 7 đến dưới 15 tuổi. Mỗi lần cần phụ huynh đi cùng, lần đầu cần giấy đồng ý của phụ huynh. Đây không phải hoạt động y tế, kết quả mỗi người một khác.",
    en: "For girls aged 7 to 14. A parent or guardian must come every time and sign a consent form on the first visit. It is not a medical service, and results vary.",
    tl: "Para sa batang babae na 7 hanggang 14 na taong gulang. Kailangang kasama ang magulang o guardian sa bawat bisita at pipirma sa consent form sa unang bisita. Hindi ito medikal na serbisyo, at iba-iba ang resulta.",
  },
  facial: {
    ja: "ご来店時はまず無料のスコープ肌チェックから始めます。赤く腫れて痛むニキビは、先に皮膚科へご相談ください。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。",
    vi: "Khi đến tiệm, bạn được soi da miễn phí trước. Mụn đang sưng đỏ, đau thì nên khám da liễu trước. Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.",
    en: "Every visit starts with a free scope skin check. If acne is red, swollen and sore, please see a dermatologist first. Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment.",
    tl: "Sa bawat bisita, nagsisimula kami sa libreng scope skin check. Kung namumula, namamaga at masakit ang tagihawat, magpatingin muna sa dermatologist. Ang Yume Beauty Spa & Nail ay salon para sa relaxation at kagandahan. Hindi kami nagbibigay ng medikal na serbisyo.",
  },
  special: {
    ja: "ご来店時はまず無料のスコープ肌チェックから始めます。赤く腫れて痛むニキビは、先に皮膚科へご相談ください。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。",
    vi: "Khi đến tiệm, bạn được soi da miễn phí trước. Mụn đang sưng đỏ, đau thì nên khám da liễu trước. Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.",
    en: "Every visit starts with a free scope skin check. If acne is red, swollen and sore, please see a dermatologist first. Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment.",
    tl: "Sa bawat bisita, nagsisimula kami sa libreng scope skin check. Kung namumula, namamaga at masakit ang tagihawat, magpatingin muna sa dermatologist. Ang Yume Beauty Spa & Nail ay salon para sa relaxation at kagandahan. Hindi kami nagbibigay ng medikal na serbisyo.",
  },
  mens: {
    ja: "ご来店時はまず無料のスコープ肌チェックから始めます。赤く腫れて痛むニキビは、先に皮膚科へご相談ください。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。",
    vi: "Khi đến tiệm, bạn được soi da miễn phí trước. Mụn đang sưng đỏ, đau thì nên khám da liễu trước. Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.",
    en: "Every visit starts with a free scope skin check. If acne is red, swollen and sore, please see a dermatologist first. Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment.",
    tl: "Sa bawat bisita, nagsisimula kami sa libreng scope skin check. Kung namumula, namamaga at masakit ang tagihawat, magpatingin muna sa dermatologist. Ang Yume Beauty Spa & Nail ay salon para sa relaxation at kagandahan. Hindi kami nagbibigay ng medikal na serbisyo.",
  },
  program: {
    ja: "単品料金の合計から12％OFFの集中プログラムです。安心ステップ払い：ご契約時に35％、3回目のご利用後に残りの65％（現金・銀行振込のみ）。特定商取引法にもとづく書面をお渡しします（クーリング・オフ・中途解約ができます）。医療行為ではありません。感じ方には個人差があります。まずは無料のスコープ肌チェックでご相談ください。",
    vi: "Chương trình tập trung, giảm 12% so với tổng giá lẻ. Trả 2 bước: 35% khi ký, 65% sau lần thứ 3 (chỉ nhận tiền mặt hoặc chuyển khoản). Có hợp đồng giấy, được hủy theo luật Nhật. Không phải dịch vụ y tế, cảm nhận mỗi người khác nhau. Bạn có thể đến soi da miễn phí để được tư vấn trước.",
    en: "Intensive programs at 12% off the single prices combined. Two-step payment: 35% when you sign, 65% after your 3rd visit (cash or bank transfer only). You receive written terms, with cooling-off and mid-term cancellation under Japanese law. Not a medical treatment; results feel different for everyone. Start with a free scope skin check to talk it over.",
    tl: "Intensive program na 12% na mas mababa kaysa sa kabuuang presyo ng bawat bisita. Dalawang hakbang na bayad: 35% sa pagpirma, 65% pagkatapos ng ika-3 bisita (cash o bank transfer lang). May nakasulat na kontrata, at puwedeng magkansela ayon sa batas ng Japan. Hindi ito medikal na serbisyo; iba-iba ang pakiramdam ng bawat tao. Magsimula po sa libreng scope skin check para makapag-usap muna.",
  },
  menlight: {
    ja: "ヒゲ・顔は女性スタッフ、顔以外は男性スタッフが担当します（顔以外は事前予約制）。男性のVIO・全身は承っておりません。医療行為ではなく、仕上がりには個人差があります。前日までにご自宅でシェービングをお願いします。",
    vi: "Râu và mặt do nhân viên nữ làm; các vùng khác do nhân viên nam làm, cần đặt trước. Chưa nhận VIO và toàn thân cho nam. Đây không phải hoạt động y tế, kết quả mỗi người một khác. Bạn vui lòng cạo ở nhà trước ngày hẹn.",
    en: "Beard and face are done by female staff; other areas by male staff, so please book in advance. We do not offer men's VIO or full body. It is not a medical service, and results vary. Please shave at home the day before.",
    tl: "Babaeng staff ang gagawa sa balbas at mukha; lalaking staff sa ibang area, kaya mag-book po nang maaga. Walang VIO at full body para sa lalaki. Hindi ito medikal na serbisyo, at iba-iba ang resulta. Pakiahit po sa bahay isang araw bago ang bisita.",
  },
};
// Vùng kín: điều kiện tuổi / kỳ kinh là điều kiện được làm hay không → luôn hiện khi câu trả lời có V / I / O / VIO
const VIO_IDS = new Set(["light.1", "light.2", "light.7", "light.8", "light.9", "light.10", "light.20"]);
const VIO_NOTE = {
  ja: "V・I・Oライン、VIOは16歳以上の方が対象です（生理中はお休みです）。",
  vi: "Vùng kín (V, I, O, VIO) từ 16 tuổi trở lên, không làm trong kỳ kinh.",
  en: "Bikini areas (V, I, O, VIO) are for ages 16 and over, and not during your period.",
  tl: "Ang bikini areas (V, I, O, VIO) ay para sa edad 16 pataas, at hindi habang may regla.",
};
// Nút dưới bảng da mặt / chăm sóc lông: đi tiếp sang nhóm gần nhất (menu bản 3, 21/12/2026)
const CARE_QR = {
  facial: ["note", "onceFace", "tipsFace", "courses", "cSpecial", "cProgram", "cMens", "cSet", "offer", "book", "menu", "staff"],
  special: ["note", "onceFace", "tipsFace", "cFacial", "cProgram", "book", "menu", "staff"],
  program: ["note", "cFacial", "cSpecial", "menu", "staff"],
  mens: ["note", "onceFace", "tipsFace", "courses", "cMenlight", "book", "menu", "staff"],
  light: ["note", "onceHair", "tipsHair", "courses", "cMenlight", "cKids", "book", "menu", "staff"],
  menlight: ["note", "onceHair", "tipsHair", "courses", "cMens", "menu", "staff"],
  kids: ["note", "onceHair", "tipsHair", "courses", "cLight", "book", "menu", "staff"],
};
/** Nhóm có lưu ý ngắn + nút 注意事項 (toàn văn). */
export const hasShortNote = (c) => !!SHORT_NOTE[c];

const sizesLine = (lang) => {
  const s = ["addon.12", "addon.13", "addon.14", "addon.15", "addon.16"].map((id) => yen(item(id).price));
  const v = `L ${s[0]}, XL ${s[1]}, 2XL ${s[2]}, 3XL ${s[3]}, 5XL ${s[4]}`;
  return {
    ja: `チップのサイズを長くする場合（10本）：${v.replace(/, /g, "／")}`,
    vi: `Nếu muốn tip dài hơn (10 móng): ${v}.`,
    en: `Longer tip sizes (10 nails): ${v}.`,
    tl: `Mas mahabang tip (10 kuko): ${v}.`,
  }[lang];
};

// Dịch vụ ↔ giá lần đầu (menu-data.js › opening)
const OPENING_FOR = { "hand.2": "open.1", "hand.3": "open.1", "hand.4": "open.2", "fixed.1": "open.3", "fixed.2": "open.4", "tips.1": "open.5", "foot.1": "open.6", "facial.1": "open.7", "set.2": "open.7", "facial.3": "open.8" };
const openingItem = (id) => KB.opening.items.find((o) => o.id === OPENING_FOR[id]);

function minPrice(catId) {
  const ps = itemsOf(catId).filter((i) => i.price).map((i) => i.price);
  return Math.min(...ps);
}

function timeInfo(ctx) {
  const now = new Date(ctx.now ?? Date.now());
  const jst = new Date(now.getTime() + 9 * 3600 * 1000);
  const date = jst.toISOString().slice(0, 10);
  const hhmm = jst.toISOString().slice(11, 16);
  // Ngày nghỉ riêng còn ở phía trước (hoặc chính hôm nay) – facts.js › closedDays
  const off = (FACTS.closedDays || []).find((d) => date <= d.iso);
  const closed = off ? { ...off, today: date >= (off.from || off.iso) } : null;
  return {
    date,
    hhmm,
    closed,
    beforeFirstDay: date < FACTS.firstDayISO,
    beforeGrandOpen: date < "2026-12-19",
    phase: closed?.today ? "after" : hhmm < FACTS.open ? "before" : hhmm >= FACTS.close ? "after" : "open",
  };
}

/** "1/1 nghỉ" – một câu ngắn cho các câu trả lời về đặt lịch, tới hết ngày nghỉ đó. */
function closedNote(ctx) {
  const c = timeInfo(ctx).closed;
  if (!c) return "";
  return L({
    ja: `${c.day.ja}はお休みです。`,
    vi: `Tiệm nghỉ ngày ${c.day.vi}.`,
    en: `We're closed on ${c.day.en}.`,
    tl: `Sarado po kami sa ${c.day.tl}.`,
  }, ctx.lang);
}

// Từ chỉ ngày rơi vào (hoặc quanh) đợt nghỉ: mai, mốt, giao thừa, Tết, 31/12, 1/1, 2/1… ở 4 tiếng (chữ đã NFKC + viết thường)
const CLOSED_DAY_WORDS = /明日|明後日|あした|あす(?!か)|あさって|明々後日|大晦日|大みそか|おおみそか|元日|元旦|正月|三が日|年末|年始|年明け|新年|今週|週末|31日|12月31|1月1日|1月2日|12\/31|31\/12|(?<!\d)(?:0?1\/0?[12]|2\/1)(?!\d)|(?<![\p{L}\d])(?:[12]日|mai|ngày mai|ngày kia|ngày mốt|mốt|tết|giao thừa|(?:mùng|mồng|ngày) ?(?:31|1|2)|cuối tuần|tomorrow|tmrw?|new year'?s?|dec(?:ember)? 31|31 dec(?:ember)?|jan(?:uary)? [12]|[12] jan(?:uary)?|this week(?:end)?|bukas|makalawa|bagong taon|enero|disyembre)(?![\p{L}\d])/u;

/**
 * Giám đốc 30/12/2026 "chắc chắn để không nhận lịch 3 ngày nghỉ": câu trả lời nào chưa nhắc đợt nghỉ thì thêm một dòng cuối,
 * khi khách nói tới những ngày đó (từ 7 ngày trước) hoặc khi đang trong đợt nghỉ. Hết đợt nghỉ tự thôi.
 */
export function withClosedNote(messages, ctx, text) {
  const ti = timeInfo(ctx);
  const c = ti.closed;
  if (!c || !messages.length) return messages;
  const from = c.from || c.iso;
  const daysLeft = (Date.parse(from) - Date.parse(ti.date)) / 86400000;
  const asks = daysLeft <= 7 && CLOSED_DAY_WORDS.test(String(text || "").normalize("NFKC").toLowerCase());
  if (!c.today && !asks) return messages;
  const day = L(c.day, ctx.lang);
  if (messages.some((m) => String(m.text || "").includes(day))) return messages;
  const i = messages.findIndex((m) => m.type === "text");
  if (i < 0) return messages;
  const note = L({
    ja: `※${c.day.ja}はお休みです。${c.next.ja} ${FACTS.open}から営業いたします。`,
    vi: `※ Tiệm nghỉ ngày ${c.day.vi}. Từ ${FACTS.open} ngày ${c.next.vi} tiệm mở lại.`,
    en: `* We're closed on ${c.day.en}. We open again on ${c.next.en} at ${FACTS.open}.`,
    tl: `* Sarado po kami sa ${c.day.tl}. Bukas po ulit kami sa ${c.next.tl}, ${FACTS.open}.`,
  }, ctx.lang);
  return messages.map((m, k) => (k === i ? { ...m, text: `${m.text.slice(0, 4700)}\n\n${note}` } : m));
}

function offLines(lang, foot = null) {
  const ids = itemsOf("off").map((i) => i.id).filter((id) => {
    if (foot === true) return ["off.7", "off.8", "off.9"].includes(id);
    if (foot === false) return !["off.7", "off.8", "off.9"].includes(id);
    return true;
  });
  return ids.map((id) => line(item(id), lang, false));
}
const OFF_INTRO = {
  ja: "ジェルの付け替えオフ料金です（新しいネイルと同時の場合・税込）。",
  vi: "Giá tháo gel khi làm bộ mới (đã gồm thuế):",
  en: "Gel removal prices when you get a new set (tax included):",
  tl: "Presyo ng pagtanggal ng gel kapag magpapagawa ng bagong set (kasama ang buwis):",
};
const OFF_ONLY = {
  ja: "オフのみの場合は{price}〜です。",
  vi: "Chỉ tháo gel (không làm bộ mới): từ {price}.",
  en: "Removal only (no new set): from {price}.",
  tl: "Pagtanggal lang (walang bagong set): mula {price}.",
};

// Tên các tiếng tiệm không hỗ trợ (lang-ask.js › OTHER), viết bằng từng ngôn ngữ trả lời
const OTHER_LANG_NAME = {
  ko: { ja: "韓国語", vi: "tiếng Hàn", en: "Korean", tl: "Korean" },
  zh: { ja: "中国語", vi: "tiếng Trung", en: "Chinese", tl: "Chinese" },
  th: { ja: "タイ語", vi: "tiếng Thái", en: "Thai", tl: "Thai" },
  es: { ja: "スペイン語", vi: "tiếng Tây Ban Nha", en: "Spanish", tl: "Spanish" },
  fr: { ja: "フランス語", vi: "tiếng Pháp", en: "French", tl: "French" },
  pt: { ja: "ポルトガル語", vi: "tiếng Bồ Đào Nha", en: "Portuguese", tl: "Portuguese" },
  id: { ja: "インドネシア語", vi: "tiếng Indonesia", en: "Indonesian", tl: "Indonesian" },
  ne: { ja: "ネパール語", vi: "tiếng Nepal", en: "Nepali", tl: "Nepali" },
  hi: { ja: "ヒンディー語", vi: "tiếng Hindi", en: "Hindi", tl: "Hindi" },
  ru: { ja: "ロシア語", vi: "tiếng Nga", en: "Russian", tl: "Russian" },
  my: { ja: "ミャンマー語", vi: "tiếng Myanmar", en: "Burmese", tl: "Burmese" },
  de: { ja: "ドイツ語", vi: "tiếng Đức", en: "German", tl: "German" },
  bisaya: { ja: "ビサヤ語", vi: "tiếng Bisaya", en: "Bisaya", tl: "Bisaya" },
};

/** Khi nào nhân viên trả lời (trong giờ / trước giờ / sau giờ) – dùng chung cho các câu chuyển nhân viên. */
function whenText(ctx) {
  return {
    open: { ja: "営業時間内にスタッフがメッセージを確認し、順番にご返信いたします。", vi: "Trong giờ mở cửa, nhân viên sẽ xem tin nhắn và trả lời lần lượt.", en: "During opening hours, our staff will read your message and reply in order.", tl: "Sa oras ng salon, babasahin ng staff ang inyong mensahe at sasagot ayon sa pagkakasunod-sunod." },
    before: { ja: `現在、営業時間前です。メッセージは受け付けました。営業時間（${FACTS.open}〜${FACTS.close}）にスタッフが確認のうえ、順番にご返信いたします。`, vi: `Hiện tiệm chưa đến giờ mở cửa. Tin nhắn đã được nhận; trong giờ mở cửa (${FACTS.open}–${FACTS.close}) nhân viên sẽ xem và trả lời lần lượt.`, en: `We're not open yet. Your message has been received, and our staff will read it and reply in order during opening hours (${FACTS.open}–${FACTS.close}).`, tl: `Hindi pa po bukas ang salon. Natanggap na ang inyong mensahe; sa oras ng salon (${FACTS.open}–${FACTS.close}) babasahin ito ng staff at sasagot ayon sa pagkakasunod-sunod.` },
    after: { ja: "現在、営業時間外です。メッセージは受け付けました。翌営業日以降、スタッフが確認のうえ、順番にご返信いたします。", vi: "Hiện tiệm đã ngoài giờ làm việc. Tin nhắn đã được nhận; nhân viên sẽ xem vào ngày làm việc tiếp theo và trả lời lần lượt.", en: "We're closed now. Your message has been received, and our staff will read it from the next business day and reply in order.", tl: "Sarado na po kami ngayon. Natanggap na ang inyong mensahe; babasahin ito ng staff sa susunod na araw ng trabaho at sasagot ayon sa pagkakasunod-sunod." },
  }[timeInfo(ctx).phase];
}

// ---------- Các câu trả lời ----------
export const A = {
  greeting(ctx) {
    const text = {
      ja: "こんにちは。Yume Beauty Spa & Nailです。\nこちらは自動応答のアシスタントです。メニュー・料金、ご予約の方法、アクセス、営業時間についてお答えいたします。\nスタッフへのご相談をご希望の場合は「スタッフ」とお送りいただくか、下の「スタッフに相談」を押してください。\nお名前・お電話番号などの個人情報や、肌・体調に関するご相談は、スタッフが直接承ります。",
      vi: "Xin chào, đây là Yume Beauty Spa & Nail.\nĐây là trợ lý trả lời tự động của tiệm. Trợ lý giúp bạn xem bảng giá, cách đặt lịch, địa chỉ và giờ mở cửa.\nMuốn nói chuyện với nhân viên, bạn nhắn \"nhân viên\" hoặc bấm nút \"Gặp nhân viên\" bên dưới.\nNhững gì liên quan đến thông tin cá nhân (tên, số điện thoại...) hoặc tình trạng da, sức khỏe, nhân viên sẽ trực tiếp tư vấn cho bạn.",
      en: "Hello, this is Yume Beauty Spa & Nail.\nThis is our automated assistant. It can help with our menu and prices, how to book, directions and opening hours.\nTo talk to a member of staff, send \"staff\" or tap \"Talk to staff\" below.\nFor anything personal (your name, phone number) or about your skin or health, our staff will help you directly.",
      tl: "Magandang araw po. Ito ang Yume Beauty Spa & Nail.\nIto po ang aming automated assistant. Makakatulong ito tungkol sa menu at presyo, paano mag-book, lokasyon at oras ng salon.\nKung gusto ninyong makausap ang staff, i-send ang \"tao po\" o pindutin ang \"Kausapin ang staff\" sa ibaba.\nPara sa personal na impormasyon (pangalan, numero ng telepono) o tungkol sa balat at kalusugan, ang staff po mismo ang tutulong sa inyo.",
    };
    // 期間限定 ネイルモデル募集: dòng của câu chào JSON (chỉ tiếng Nhật), chỉ khi còn hạn (campaign.js)
    const model = modelGreetingLine(ctx.lang, ctx.now);
    const t = L(text, ctx.lang);
    if (!model) return msg(ctx, t);
    const lines = t.split("\n");
    lines.splice(2, 0, model);
    return msg(ctx, lines.join("\n"));
  },

  thanks(ctx) {
    return msg(ctx, L({
      ja: "ありがとうございます。ほかにもご不明な点がございましたら、お気軽にお送りください。",
      vi: "Dạ, cảm ơn bạn. Có gì thắc mắc thêm bạn cứ nhắn nhé.",
      en: "Thank you. If you have any other questions, just send them over.",
      tl: "Salamat po. Kung may iba pa kayong tanong, mag-message lang po.",
    }, ctx.lang));
  },

  menu(ctx) {
    const lang = ctx.lang;
    const intro = { ja: "メニューと料金の一部です（税込）。", vi: "Một số dịch vụ và giá (đã gồm thuế):", en: "Some of our services and prices (tax included):", tl: "Ilan sa aming serbisyo at presyo (kasama ang buwis):" };
    const from = (p) => ({ ja: `${yen(p)}〜`, vi: `từ ${yen(p)}`, en: `from ${yen(p)}`, tl: `mula ${yen(p)}` })[lang];
    // Menu bản 2 (giám đốc 2/12): nail, da mặt và chăm sóc lông (cả trẻ em dưới 15) ngang nhau
    const lines = ["hand", "fixed", "tips", "foot", "care", "facial", "mens", "light", "menlight", "kids"].map((c) =>
      lang === "ja" ? `・${catName(c, lang)} ${from(minPrice(c))}` : `- ${catName(c, lang)}: ${from(minPrice(c))}`
    );
    const setMin = yen(Math.min(...KB.sets.map((s) => s.price)));
    lines.push({ ja: `・ネイル＋フェイシャルなどのセット ${setMin}〜`, vi: `- Combo da mặt + móng: từ ${setMin}`, en: `- Facial + nail set menus: from ${setMin}`, tl: `- Set menu na facial + nails: mula ${setMin}` }[lang]);
    const o = KB.opening.items[0];
    const offer = {
      ja: `初めてご来店のお客様には、初回限定メニューもございます（例：「${o.n.ja}」${yen(o.price)}・税込）。`,
      vi: `Khách lần đầu có thêm menu dành riêng cho lần đầu (ví dụ "${o.n.vi}" ${yen(o.price)}, đã gồm thuế).`,
      en: `First-time guests also have a first-visit menu (for example "${o.n.en}" ${yen(o.price)}, tax included).`,
      tl: `May first-visit menu din para sa unang bisita (halimbawa, "${o.n.en}" ${yen(o.price)}, kasama ang buwis).`,
    };
    // YUME-LINE-UX-01: bảng từng nhóm xem ngay trong chat (nút bên dưới); link menu web chỉ là nút cuối cùng
    const ask = {
      ja: "下のボタンで各メニューの料金と時間をご覧いただけます。メニュー名をお送りいただいてもお答えいたします。",
      vi: "Bấm nút bên dưới để xem giá và thời gian từng nhóm, hoặc gửi tên dịch vụ, trợ lý sẽ trả lời nhé.",
      en: "Tap a button below to see prices and times for each group, or send the name of a service.",
      tl: "Pindutin ang button sa ibaba para makita ang presyo at oras ng bawat grupo, o i-send ang pangalan ng serbisyo.",
    };
    return msg(ctx, join(L(intro, lang), lines, L(offer, lang), L(ask, lang)), MENU_QR);
  },

  category(ctx) {
    const lang = ctx.lang;
    const c = ctx.cat;
    if (c === "set") return A.sets(ctx);
    const head = lang === "ja" ? `${catName(c, lang)}（税込）` : `${catName(c, lang)}${TAX[lang]}:`;
    const timed = itemsOf(c).some((i) => i.min);
    const lines = itemsOf(c).map((i) => line(i, lang, timed));
    const extra = [];
    if (c === "tips") extra.push(sizesLine(lang));
    if (c === "foot") extra.push(fill(L(T.footOnline, lang), { phone: FACTS.phone }));
    if (c === "custom") extra.push(L(T.confirm, lang), L(T.customOnline, lang));
    if (c === "addon") extra.push(L(T.confirm, lang));
    if (c === "off") extra.push(L(T.confirm, lang));
    if (c === "care" || c === "offonly") extra.push(fill(L(T.notOnline, lang), { phone: FACTS.phone }));
    // YUME-LINE-UX-01: không tự thêm link đặt lịch (đã có nút WEB予約); lưu ý dài của da mặt / lông → câu ngắn + nút 注意事項
    if (hasShortNote(c)) {
      const vio = c === "light" ? L(VIO_NOTE, lang) : "";
      return msg({ ...ctx, noteCat: c }, join(head, lines, L(SHORT_NOTE[c], lang), vio, extra), CARE_QR[c] || ["note", "book", "menu", "staff"]);
    }
    return msg(ctx, join(head, lines, noteOf(c, lang), extra), c === "tips" ? ["offer", "off", "book", "staff"] : DEFAULT_QR);
  },

  /** Toàn văn lưu ý của một nhóm (nút 注意事項). */
  note(ctx) {
    const c = ctx.noteCat;
    const head = { ja: `${catName(c, "ja")}の注意事項`, vi: `Lưu ý – ${catName(c, "vi")}`, en: `Notes – ${catName(c, "en")}`, tl: `Paalala – ${catName(c, "en")}` }[ctx.lang] ?? "";
    const back = { light: "cLight", kids: "cKids", facial: "cFacial", special: "cSpecial", program: "cProgram", mens: "cMens", menlight: "cMenlight" }[c] || "menu";
    return msg(ctx, join(head, noteOf(c, ctx.lang)), [back, "book", "staff"]);
  },

  /** Nam hỏi chăm sóc lông: bảng riêng cho nam C4 (giám đốc duyệt 21/12/2026; ai.js cùng nội dung). */
  lightMen(ctx) {
    return A.category({ ...ctx, cat: "menlight" });
  },

  /** Gói nhiều lần: 5回 da mặt, 6回 chăm sóc lông (12% OFF, menu bản 3 – 21/12/2026). Giá gói lấy từ menu-data.js. */
  courseInfo(ctx) {
    const lang = ctx.lang;
    const row = (it, p) => (lang === "ja" ? `・${nameOf(it, lang)} ${yen(p)}` : `- ${nameOf(it, lang)}: ${yen(p)}`);
    const face = KB.items.filter((i) => i.five).map((i) => row(i, i.five));
    const hair = ["light.6", "light.10", "light.13", "light.19", "light.20"].map(item).filter((i) => i.six).map((i) => row(i, i.six));
    const head = L({ ja: "回数コースは、単品料金の12％OFFです（税込）。", vi: "Gói nhiều lần giảm 12% so với giá lẻ (đã gồm thuế).", en: "Visit courses are 12% off the single price (tax included).", tl: "Ang visit course ay 12% na mas mababa kaysa sa presyo ng bawat bisita (kasama ang buwis)." }, lang);
    const h1 = L({ ja: "フェイシャル 5回コース（6か月有効）", vi: "Da mặt, gói 5 lần (dùng trong 6 tháng):", en: "Facials, 5 visits (valid 6 months):", tl: "Facial, 5 bisita (valid nang 6 na buwan):" }, lang);
    const h2 = L({ ja: "光ムダ毛ケア 6回コース（12か月有効・一例）", vi: "Chăm sóc lông, gói 6 lần (dùng trong 12 tháng, một số vùng):", en: "Light-based hair care, 6 visits (valid 12 months, examples):", tl: "Light-based hair care, 6 bisita (valid nang 12 buwan, ilang halimbawa):" }, lang);
    const end = L({
      ja: "総額5万円を超えるコースは書面をお渡しし、現金・銀行振込でのお支払いとなります。1回ずつのご利用もできます。",
      vi: "Gói trên ¥50,000 có hợp đồng giấy, thanh toán tiền mặt hoặc chuyển khoản. Bạn vẫn có thể làm từng lần.",
      en: "Courses over ¥50,000 come with a written contract and are paid in cash or by bank transfer. Single visits are always fine.",
      tl: "Ang course na higit sa ¥50,000 ay may nakasulat na kontrata at binabayaran nang cash o bank transfer. Puwede rin pong isang bisita lang.",
    }, lang);
    return msg(ctx, join(head, h1, face, h2, hair, end), ["cFacial", "cLight", "cProgram", "menu", "staff"]);
  },

  /** "1 lần là xong mà?" / mấy lần / có mọc lại không (guide.js). ctx.cat = facial | light | null (chưa rõ → hỏi lại bằng nút). */
  once(ctx) {
    const t = guideTopic(ctx.cat);
    const keys = { face: ["guideFace", "tipsFace", "cFacial", "courses", "book", "staff"], hair: ["guideHair", "tipsHair", "cLight", "courses", "book", "staff"], both: ["pickFace", "pickHair", "menu", "staff"] }[t];
    return msg({ ...ctx, guideKind: "once" }, L(ONCE_TEXT[t], ctx.lang), keys);
  },

  /** Chuẩn bị trước khi đến, kiêng gì, chăm ở nhà (guide.js). */
  tips(ctx) {
    const t = guideTopic(ctx.cat);
    const keys = { face: ["guideFace", "onceFace", "cFacial", "book", "staff"], hair: ["guideHair", "onceHair", "cLight", "book", "staff"], both: ["pickFace", "pickHair", "menu", "staff"] }[t];
    return msg({ ...ctx, guideKind: "tips" }, L(TIPS_TEXT[t], ctx.lang), keys);
  },

  // Tên riêng cho câu mẫu của nhân viên (/admin)
  onceFace: (ctx) => A.once({ ...ctx, cat: "facial" }),
  onceHair: (ctx) => A.once({ ...ctx, cat: "light" }),
  tipsFace: (ctx) => A.tips({ ...ctx, cat: "facial" }),
  tipsHair: (ctx) => A.tips({ ...ctx, cat: "light" }),

  sets(ctx) {
    const lang = ctx.lang;
    const head = `${L(KB.setsTitle, lang === "tl" ? "en" : lang)}${lang === "ja" ? "（税込）" : TAX[lang] + ":"}`;
    const lines = KB.sets.map((s) => line(s, lang, false));
    return msg(ctx, join(head, lines), ["cFacial", "cHand", "offer", "book", "menu", "staff"]);
  },

  service(ctx) {
    const lang = ctx.lang;
    const its = ctx.items.map(item);
    // Chăm sóc lông theo vùng (YUME-LINE-UX-01): vùng khách hỏi + gói có vùng đó, lưu ý ngắn, toàn văn sau nút 注意事項
    const c0 = its[0]?.cat;
    if ((c0 === "light" || c0 === "kids") && its.every((i) => i.cat === c0)) {
      const head = lang === "ja" ? `${catName(c0, lang)}（税込）` : `${catName(c0, lang)}${TAX[lang]}:`;
      const vio = its.some((i) => VIO_IDS.has(i.id)) ? L(VIO_NOTE, lang) : "";
      return msg({ ...ctx, noteCat: c0 }, join(head, its.map((i) => line(i, lang, true)), L(SHORT_NOTE[c0], lang), vio), ["note", "book", "cLight", "staff"].map((k) => (k === "cLight" && c0 === "kids" ? "cKids" : k)));
    }
    const parts = [];
    for (const it of its) {
      const name = nameOf(it, lang);
      const cn = it.cat === "set" ? L(KB.setsTitle, lang === "tl" ? "en" : lang) : catName(it.cat, lang);
      const desc = descOf(it, lang);
      const p = priceText(it, lang);
      const d = it.min ? durText(it.min, lang) : "";
      if (it.soon) {
        parts.push(A._soonText(it, lang));
        continue;
      }
      const s = {
        // Dịch vụ miễn phí (B2-1 soi da, tháo gel miễn phí): không ghi "đã gồm thuế"
        ja: d ? `${cn}の「${name}」${desc}は${p}${it.free ? "" : "（税込）"}、所要時間は${d}です。` : `${cn}の「${name}」${desc}は${p}${it.free ? "" : "（税込）"}です。`,
        vi: d ? `Dạ, ${cn} – ${name}${desc}: ${it.free ? p : `giá ${p} (đã gồm thuế)`}, làm ${d} ạ.` : `Dạ, ${cn} – ${name}${desc}: ${p}${it.free ? "" : " (đã gồm thuế)"} ạ.`,
        en: d ? `${cn} – ${name}${desc}: ${p}${it.free ? "" : " (tax included)"}, ${d}.` : `${cn} – ${name}${desc}: ${p}${it.free ? "" : " (tax included)"}.`,
        tl: d ? `${cn} – ${name}${desc}: ${p}${it.free ? "" : " (kasama ang buwis)"}, ${d} po.` : `${cn} – ${name}${desc}: ${p}${it.free ? "" : " (kasama ang buwis)"} po.`,
      };
      parts.push(L(s, lang));
      if (it.min && it.min >= 90) parts.push(fill(L(T.lastHint, lang), { time: lastStart(it.min) }));
    }
    const first = its[0];
    const cats = new Set(its.map((i) => i.cat));
    const short = hasShortNote(first.cat);
    const note = first.cat !== "set" && (short ? L(SHORT_NOTE[first.cat], lang) : noteOf(first.cat, lang));
    if (note) parts.push(note);
    if (cats.has("tips")) parts.push(sizesLine(lang));
    for (const it of its) {
      const o = openingItem(it.id);
      if (o) parts.push(fill(L(T.opening1, lang), { name: L(o.n, lang === "tl" ? "en" : lang), price: yen(o.price) }));
    }
    const isFoot = cats.has("foot");
    const isCustom = cats.has("custom");
    if (ctx.flags?.off) parts.push(L(OFF_INTRO, lang), ...offLines(lang, isFoot));
    if (ctx.flags?.off || isCustom || its.some((i) => i.from)) parts.push(L(T.confirm, lang));
    if (isFoot) parts.push(fill(L(T.footOnline, lang), { phone: FACTS.phone }));
    if (isCustom) parts.push(L(T.customOnline, lang));
    // YUME-LINE-UX-01: không tự thêm dòng link đặt lịch – khách muốn đặt thì bấm nút WEB予約
    const qr = short ? ["note", ...(its.some((i) => OPENING_FOR[i.id]) ? ["offer"] : []), "book", "menu", "staff"] : its.some((i) => OPENING_FOR[i.id]) ? ["offer", "off", "book", "staff"] : DEFAULT_QR;
    return msg(short ? { ...ctx, noteCat: first.cat } : ctx, join(parts), qr);
  },

  _soonText(it, lang) {
    return L({
      ja: `${nameOf(it, lang)}は現在準備中です。開始時期が決まりましたら、ホームページでお知らせいたします。`,
      vi: `${nameOf(it, lang)} hiện đang chuẩn bị, chưa nhận khách. Khi có lịch bắt đầu, tiệm sẽ báo trên website.`,
      en: `${nameOf(it, lang)} is in preparation and not available yet. We'll announce the start date on our website.`,
      tl: `Inihahanda pa po ang ${nameOf(it, lang)} at hindi pa available. Ipapaalam namin sa website kapag magsisimula na.`,
    }, lang);
  },

  headspa(ctx) {
    return msg(ctx, A._soonText(item("facial.5"), ctx.lang));
  },

  paragel(ctx) {
    return msg(ctx, L({
      ja: "パラジェルは導入の準備中のため、現在はご利用いただけません。",
      vi: "Paragel tiệm đang chuẩn bị, hiện chưa làm được ạ.",
      en: "Paragel is not available yet; we're preparing to introduce it.",
      tl: "Hindi pa po available ang Paragel; inihahanda pa namin ito.",
    }, ctx.lang));
  },

  lastStart(ctx) {
    const lang = ctx.lang;
    const its = ctx.items.map(item).filter((i) => i.min);
    if (!its.length) return A.hours(ctx);
    const lines = its.map((it) => {
      const n = `${catName(it.cat, lang)}${lang === "ja" ? " " : " – "}${nameOf(it, lang)}`;
      return L({
        ja: `${n}（${durText(it.min, lang)}）の最終受付の目安は${lastStart(it.min)}です。`,
        vi: `${n} (${durText(it.min, lang)}): giờ nhận khách cuối khoảng ${lastStart(it.min)}.`,
        en: `${n} (${durText(it.min, lang)}): the latest start is around ${lastStart(it.min)}.`,
        tl: `${n} (${durText(it.min, lang)}): ang pinakahuling simula ay mga ${lastStart(it.min)}.`,
      }, lang);
    });
    const rule = {
      ja: `最終受付は最大${FACTS.lastOrder}で、施術時間が長いメニューほど早くなります。実際の空き時間は、下の「WEB予約」でご確認いただけます。`,
      vi: `Tiệm nhận khách cuối muộn nhất ${FACTS.lastOrder}, dịch vụ càng lâu thì giờ nhận cuối càng sớm. Giờ còn trống chính xác bạn xem bằng nút "Đặt lịch online" bên dưới nhé.`,
      en: `Our last booking is ${FACTS.lastOrder} at the latest, and longer services start earlier. For exact free times, tap "Book online" below.`,
      tl: `Pinakahuli ang ${FACTS.lastOrder}, at mas maaga para sa mahahabang serbisyo. Para sa eksaktong bakanteng oras, pindutin ang "Mag-book online" sa ibaba.`,
    };
    return msg(ctx, join(lines, L(rule, lang)));
  },

  hours(ctx) {
    const lang = ctx.lang;
    const ti = timeInfo(ctx);
    const p = item("fixed.3");
    const t = item("tips.6");
    const ex = (it) => `${catName(it.cat, lang)} ${nameOf(it, lang)}`;
    const text = {
      ja: join(
        ti.closed?.today ? `${ti.closed.from ? "" : "本日"}${ti.closed.day.ja}はお休みです。${ti.closed.next.ja}から営業いたします（${FACTS.open}〜${FACTS.close}）。` : ti.closed ? `営業時間は${FACTS.open}〜${FACTS.close}です。${ti.closed.day.ja}はお休みをいただき、ほかの日は営業いたします。` : `営業時間は${FACTS.open}〜${FACTS.close}です。当面は毎日営業いたします。`,
        `最終受付は${FACTS.lastOrder}です。施術時間の長いメニューは最終受付が早まります（目安：${ex(p)}〈${durText(p.min, "ja")}〉は${lastStart(p.min)}、${ex(t)}〈${durText(t.min, "ja")}〉は${lastStart(t.min)}）。`,
        ti.beforeFirstDay ? `${FACTS.firstDay.ja}よりご来店いただけます（グランドオープンは${FACTS.grandOpen.ja}です）。` : ti.beforeGrandOpen ? `グランドオープンは${FACTS.grandOpen.ja}です。` : "",
        "実際の空き時間は、下の「WEB予約」でご確認いただけます。"
      ),
      vi: join(
        ti.closed?.today ? `${ti.closed.from ? "Tiệm nghỉ ngày " + ti.closed.day.vi : `Hôm nay ${ti.closed.day.vi} tiệm nghỉ`}. Từ ${ti.closed.next.vi} tiệm mở lại, ${FACTS.open}–${FACTS.close}.` : ti.closed ? `Tiệm mở cửa ${FACTS.open}–${FACTS.close}. Riêng ngày ${ti.closed.day.vi} tiệm nghỉ, các ngày khác vẫn mở.` : `Tiệm mở cửa ${FACTS.open}–${FACTS.close}, tạm thời mở cả 7 ngày.`,
        `Nhận khách cuối lúc ${FACTS.lastOrder}; dịch vụ làm lâu thì giờ nhận cuối sớm hơn (ví dụ: ${ex(p)} ${durText(p.min, "vi")} nhận đến ${lastStart(p.min)}, ${ex(t)} ${durText(t.min, "vi")} nhận đến ${lastStart(t.min)}).`,
        ti.beforeFirstDay ? `Tiệm đón khách từ ${FACTS.firstDay.vi} (khai trương ${FACTS.grandOpen.vi}).` : ti.beforeGrandOpen ? `Tiệm khai trương ngày ${FACTS.grandOpen.vi}.` : "",
        "Giờ còn trống chính xác, bạn xem bằng nút \"Đặt lịch online\" bên dưới nhé."
      ),
      en: join(
        ti.closed?.today ? `We're closed ${ti.closed.from ? "on" : "today,"} ${ti.closed.day.en}. We open again on ${ti.closed.next.en}, ${FACTS.open}–${FACTS.close}.` : ti.closed ? `We're open ${FACTS.open}–${FACTS.close}. We're closed on ${ti.closed.day.en} and open on all other days.` : `We're open ${FACTS.open}–${FACTS.close}, every day for now.`,
        `Last booking is ${FACTS.lastOrder}; longer services start earlier (for example ${ex(p)}, ${durText(p.min, "en")}, until ${lastStart(p.min)}; ${ex(t)}, ${durText(t.min, "en")}, until ${lastStart(t.min)}).`,
        ti.beforeFirstDay ? `We welcome guests from ${FACTS.firstDay.en} (grand opening ${FACTS.grandOpen.en}).` : ti.beforeGrandOpen ? `Our grand opening is on ${FACTS.grandOpen.en}.` : "",
        "For exact free times, tap \"Book online\" below."
      ),
      tl: join(
        ti.closed?.today ? `Sarado po kami ${ti.closed.from ? "sa" : "ngayong"} ${ti.closed.day.tl}. Bukas po ulit kami sa ${ti.closed.next.tl}, ${FACTS.open}–${FACTS.close}.` : ti.closed ? `Bukas po kami ${FACTS.open}–${FACTS.close}. Sarado po kami sa ${ti.closed.day.tl}, at bukas sa lahat ng ibang araw.` : `Bukas po kami ${FACTS.open}–${FACTS.close}, araw-araw sa ngayon.`,
        `Ang huling booking ay ${FACTS.lastOrder}; mas maaga para sa mahahabang serbisyo (halimbawa, ${ex(p)}, ${durText(p.min, "tl")}, hanggang ${lastStart(p.min)}; ${ex(t)}, ${durText(t.min, "tl")}, hanggang ${lastStart(t.min)}).`,
        ti.beforeFirstDay ? `Tumatanggap kami ng bisita simula ${FACTS.firstDay.tl} (grand opening sa ${FACTS.grandOpen.tl}).` : ti.beforeGrandOpen ? `Ang grand opening ay sa ${FACTS.grandOpen.tl}.` : "",
        "Para sa eksaktong bakanteng oras, pindutin po ang \"Mag-book online\" sa ibaba."
      ),
    };
    return msg(ctx, L(text, lang));
  },

  // YUME-LINE-UX-01: địa chỉ = chữ + tin "location" của LINE (bản đồ hiện ngay trong chat), không dán link Google Maps
  access(ctx) {
    const lang = ctx.lang;
    const label = { ja: "", vi: "Địa chỉ: ", en: "Address: ", tl: "Address: " }[lang];
    const end = lang === "ja" ? "です。" : ".";
    return withLocation(ctx, join(`${label}${L(FACTS.address, lang)}`, `${L(FACTS.station, lang)}${end}`, L(FACTS.trainNote, lang)), ["hours", "book", "menu", "staff"]);
  },

  parking(ctx) {
    return withLocation(ctx, L(FACTS.parking, ctx.lang), ["access", "hours", "book", "staff"]);
  },

  payment(ctx) {
    return msg(ctx, L({
      ja: "お支払いは現金・クレジットカード（VISA・Mastercard・JCB・AMEX・銀聯）・電子マネー（交通系IC・iD・QUICPay+・Apple Pay）・QRコード決済（PayPay・楽天ペイ・d払い・au PAY・WeChat Pay・J-Coin Pay）がご利用いただけます。",
      vi: "Tiệm nhận tiền mặt, thẻ (VISA, Mastercard, JCB, AMEX, UnionPay), thẻ IC giao thông (Suica, PASMO…), iD, QUICPay+, Apple Pay và ví QR (PayPay, Rakuten Pay, d払い, au PAY, WeChat Pay, J-Coin Pay).",
      en: "We accept cash, cards (VISA, Mastercard, JCB, AMEX, UnionPay), transport IC cards (Suica, PASMO, etc.), iD, QUICPay+, Apple Pay and QR payments (PayPay, Rakuten Pay, d払い, au PAY, WeChat Pay, J-Coin Pay).",
      tl: "Tumatanggap po kami ng cash, card (VISA, Mastercard, JCB, AMEX, UnionPay), transport IC card (Suica, PASMO, atbp.), iD, QUICPay+, Apple Pay at QR payment (PayPay, Rakuten Pay, d払い, au PAY, WeChat Pay, J-Coin Pay).",
    }, ctx.lang));
  },

  language(ctx) {
    return msg(ctx, L({
      // Quy tắc chung các kênh (3/12): nhân viên nói tiếng Nhật, tiếng Việt; tiếng Anh và tiếng khác trả lời qua công cụ dịch
      ja: "スタッフは日本語・ベトナム語で対応いたします（そのほかの言語は翻訳ツールを使ってお答えいたします）。このLINEの自動応答は、日本語・ベトナム語・英語・タガログ語でお答えできます。",
      vi: "Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ. Nhân viên tiệm nói tiếng Nhật và tiếng Việt (tiếng Anh và các tiếng khác trả lời bằng công cụ dịch); tùy ca làm việc, có lúc bạn cần chờ nhân viên phù hợp. Trợ lý tự động trên LINE trả lời được tiếng Nhật, tiếng Việt, tiếng Anh và tiếng Tagalog.",
      en: "Our staff speak Japanese and Vietnamese, and we reply in English with a translation tool. This automated LINE assistant can reply in Japanese, Vietnamese, English and Tagalog.",
      tl: "Hapon at Vietnamese po ang wika ng aming staff, kaya gumagamit po kami ng translation tool para sumagot sa Tagalog. Ang automated assistant sa LINE ay sumasagot sa Japanese, Vietnamese, English at Tagalog.",
    }, ctx.lang));
  },

  booking(ctx) {
    const lang = ctx.lang;
    const ti = timeInfo(ctx);
    const text = {
      ja: join("ご予約はWEB予約から24時間承っております。メニューとご希望の日時をお選びください。", bookingUrl(ctx), ti.beforeFirstDay ? `${FACTS.firstDay.ja}以降のご予約を承っております。` : "", closedNote(ctx), "空き状況のお調べや、ご予約の変更・キャンセルは自動応答ではいたしかねます。ご不明な点は「スタッフに相談」からお尋ねください。"),
      vi: join("Bạn đặt lịch online 24/24 tại đây, chọn dịch vụ và giờ muốn đến:", bookingUrl(ctx), ti.beforeFirstDay ? `Tiệm nhận lịch từ ngày ${FACTS.firstDay.vi}.` : "", closedNote(ctx), "Trợ lý tự động không kiểm tra được lịch trống và không đổi hay hủy lịch giúp được. Có gì chưa rõ, bạn bấm \"Gặp nhân viên\" nhé."),
      en: join("You can book online any time. Choose your service and preferred time here:", bookingUrl(ctx), ti.beforeFirstDay ? `We take bookings from ${FACTS.firstDay.en}.` : "", closedNote(ctx), "The automated assistant can't check availability or change or cancel bookings. If anything is unclear, tap \"Talk to staff\"."),
      tl: join("Puwede pong mag-book online anumang oras. Piliin ang serbisyo at oras dito:", bookingUrl(ctx), ti.beforeFirstDay ? `Tumatanggap kami ng booking simula ${FACTS.firstDay.tl}.` : "", closedNote(ctx), "Hindi po kayang tingnan ng automated assistant ang bakanteng oras, at hindi rin nito mababago o makakansela ang booking. Kung may tanong, pindutin ang \"Kausapin ang staff\"."),
    };
    const extra = [];
    const cats = new Set((ctx.items || []).map((id) => item(id).cat));
    if (ctx.flags?.foot || cats.has("foot") || ctx.cat === "foot") extra.push(fill(L(T.footOnline, lang), { phone: FACTS.phone }));
    if (ctx.flags?.custom || cats.has("custom") || ctx.cat === "custom") extra.push(L(T.customOnline, lang));
    return msg(ctx, join(L(text, lang), extra), ["menu", "access", "hours", "staff"]);
  },

  // YUME-LINE-UX-01 (chốt với ChatGPT 3/12): 2 lựa chọn – tự xem trên WEB予約, hoặc nhờ nhân viên xem. Tách rõ "yêu cầu kiểm"
  // với "đã đặt": bot không bao giờ nói đã giữ chỗ / 仮予約.
  availability(ctx) {
    return msg(ctx, join(closedNote(ctx), L({
      ja: "申し訳ございません。自動応答では空き状況を確認できません。\n・ご自身で空き時間を見る場合：下の「WEB予約で空きを見る」\n・スタッフに確認を頼む場合：下の「スタッフに確認」\n※スタッフへのご依頼は空き状況の確認です。この時点ではご予約は確定していません。",
      vi: "Xin lỗi bạn, trợ lý tự động không xem được lịch trống.\n- Tự xem giờ trống: bấm \"Xem giờ trống online\" bên dưới\n- Nhờ nhân viên xem giúp: bấm \"Nhờ nhân viên xem\" bên dưới\n* Nhờ nhân viên xem lịch chưa phải là đặt lịch; lúc này lịch hẹn chưa được xác nhận.",
      en: "Sorry, the automated assistant can't check free times.\n- To see free times yourself: tap \"Free times online\" below\n- To ask our staff to check: tap \"Ask staff to check\" below\n* Asking staff to check is not a booking; nothing is confirmed at this stage.",
      tl: "Pasensya na po, hindi kayang tingnan ng automated assistant ang bakanteng oras.\n- Para kayo mismo ang tumingin: pindutin ang \"Bakanteng oras\" sa ibaba\n- Para ipa-check sa staff: pindutin ang \"Ipa-check sa staff\" sa ibaba\n* Ang pagpapa-check sa staff ay hindi pa booking; wala pang kumpirmado sa ngayon.",
    }, ctx.lang)), ["availWeb", "availStaff", "hours", "menu"]);
  },

  /** Khách bấm "スタッフに確認" (giờ trống): chuyển nhân viên; nhắc gửi dịch vụ + ngày giờ; nói rõ chưa phải đặt lịch. */
  availCheck(ctx) {
    const w = whenText(ctx);
    const text = {
      ja: `スタッフが空き状況を確認いたします。ご希望のメニュー・日付・時間をこのトークにお送りください（すでにお送りいただいた内容は、もう一度お送りいただく必要はありません）。${w.ja}\n※空き状況の確認であり、この時点ではご予約は確定していません。\nスタッフ対応中は自動応答を停止いたします。\n受付番号：${ctx.code}`,
      vi: `Nhân viên sẽ xem lịch trống giúp bạn. Bạn gửi dịch vụ, ngày và giờ mong muốn tại đây nhé (nội dung đã gửi rồi thì không cần gửi lại). ${w.vi}\n* Đây là yêu cầu xem lịch, lịch hẹn chưa được xác nhận.\nTrong lúc nhân viên hỗ trợ, trợ lý tự động sẽ tạm dừng.\nMã hỗ trợ: ${ctx.code}`,
      en: `Our staff will check free times for you. Please send the service, date and time you'd like here (no need to resend anything you've already sent). ${w.en}\n* This is a request to check, not a booking; nothing is confirmed yet.\nWhile staff are helping you, the automated replies are paused.\nReference number: ${ctx.code}`,
      tl: `Titingnan po ng staff ang bakanteng oras para sa inyo. I-send po rito ang serbisyo, petsa at oras na gusto ninyo (hindi na kailangang ulitin ang naipadala na). ${w.tl}\n* Ito ay request para mag-check, hindi pa booking; wala pang kumpirmado.\nHabang tinutulungan kayo ng staff, hihinto muna ang automated na sagot.\nReference number: ${ctx.code}`,
    };
    return msg(ctx, L(text, ctx.lang), [ctx.customerResume !== "direct" ? "resumeReq" : "resume"]);
  },

  cancel(ctx) {
    return msg(ctx, fill(L({
      ja: "ご予約の変更・キャンセルは、自動応答ではお受けできません。お電話（{phone}）または下の「スタッフに相談」からご連絡ください。",
      vi: "Trợ lý tự động không đổi hay hủy lịch được. Bạn gọi {phone} hoặc bấm \"Gặp nhân viên\" bên dưới nhé.",
      en: "The automated assistant can't change or cancel bookings. Please call {phone} or tap \"Talk to staff\" below.",
      tl: "Hindi po kayang baguhin o kanselahin ng automated assistant ang booking. Tumawag po sa {phone} o pindutin ang \"Kausapin ang staff\" sa ibaba.",
    }, ctx.lang), { phone: FACTS.phone }), ["staff"]);
  },

  opening(ctx) {
    const lang = ctx.lang;
    const L3 = lang === "tl" ? "en" : lang;
    const head = `${L(KB.opening.t, L3)}${lang === "ja" ? "（税込）" : TAX[lang] + ":"}`;
    const lines = KB.opening.items.map((o) => (lang === "ja" ? `・${o.n.ja} ${yen(o.price)}` : `- ${o.n[L3]}: ${yen(o.price)}`));
    // Bản dịch tl của KB.opening.cond.en (18/12: hạn 25/1/2027, giảm ¥500 không áp dụng cho minimo / Nailie).
    // Câu tiếng Anh đổi → src lệch → gửi câu chung TL_STALE thay vì điều kiện cũ (test L9 báo cần dịch lại).
    const condTl = tlFresh(OPENING_COND_TL, KB.opening.cond.en) ? OPENING_COND_TL.tl : TL_STALE;
    const cond = {
      ja: KB.opening.cond.ja.replace("このページ", "ホームページのメニューページ"),
      vi: KB.opening.cond.vi.replace("trang này", "trang bảng giá trên website"),
      en: KB.opening.cond.en.replace("this page", "our website's menu page"),
      tl: condTl,
    };
    return msg(ctx, join(head, lines, L(cond, lang)), ["menu", "book", "staff", "web"]);
  },

  off(ctx) {
    const lang = ctx.lang;
    const minOnly = Math.min(...itemsOf("offonly").map((i) => i.price));
    return msg(ctx, join(L(OFF_INTRO, lang), offLines(lang), fill(L(OFF_ONLY, lang), { price: yen(minOnly) }), fill(L(T.notOnline, lang), { phone: FACTS.phone }), L(T.confirm, lang)), ["menu", "offer", "book", "staff"]);
  },

  // Giám đốc 1/12 ("Ok giao box line"): tư vấn dùng NGUYÊN VĂN câu giai đoạn A (docs/line/tra-loi-tu-dong.json).
  // Menu tư vấn: chữ của mục, ảnh {rich} thay bằng nút trả lời nhanh móng / da mặt.
  consult(ctx) {
    return bubbleMsgs(ctx, bubbles("menu", ctx.lang), ["nail", "facial", "staff"]);
  },

  /** Tư vấn móng: đúng 2 bong bóng của mục, bằng ngôn ngữ khách. Bot chuyển khách sang nhân viên phụ trách móng (bot.js). */
  consultNail(ctx) {
    return bubbleMsgs(ctx, bubbles("nail", ctx.lang), ["menu", "book", "access", "hours"]);
  },

  /** Tư vấn da mặt: đúng 2 bong bóng của mục. Bot chuyển khách sang nhân viên phụ trách da mặt. */
  consultFacial(ctx) {
    return bubbleMsgs(ctx, bubbles("skin", ctx.lang), ["menu", "book", "access", "hours"]);
  },

  /**
   * 期間限定 ネイルモデル募集 (A10): đúng 2 bong bóng của câu JSON theo ngôn ngữ khách. bot.js chỉ gọi khi còn hạn
   * (campaign.js) rồi chuyển khách sang nhân viên móng. Không có nút WEB予約: làm mẫu đặt qua chat LINE.
   */
  model(ctx) {
    return bubbleMsgs(ctx, modelBubbles(ctx.lang), ["menu", "access", "hours"]);
  },

  /** Khách bấm chọn ngôn ngữ (nút giai đoạn A): câu chào của ngôn ngữ đó. */
  langPick(ctx) {
    return bubbleMsgs(ctx, bubbles("lang", ctx.lang));
  },

  /** Khách hỏi "nói được tiếng … không?" (giám đốc 2/12): xác nhận bằng chính tiếng được hỏi; bot nhớ tiếng này cho các tin sau. */
  langSwitch(ctx) {
    return msg(ctx, L({
      ja: "はい、日本語でご案内いたします。スタッフは日本語・ベトナム語で対応いたします。ご質問をお送りください。",
      vi: "Dạ được ạ. Từ giờ trợ lý tự động sẽ trả lời bạn bằng tiếng Việt. Tại tiệm có nhân viên người Việt hỗ trợ (tùy ca làm việc, có lúc bạn cần chờ nhân viên phù hợp). Bạn cứ gửi câu hỏi nhé.",
      en: "Yes, we'll reply in English from now on. Our staff speak Japanese and Vietnamese, and we reply in English with a translation tool. Please send us your question.",
      tl: "Opo, sa Tagalog na po sasagot ang automated assistant mula ngayon. Hapon at Vietnamese po ang wika ng aming staff, kaya gumagamit po kami ng translation tool para sumagot sa Tagalog. I-send lang po ang inyong tanong.",
    }, ctx.lang));
  },

  /** Khách hỏi một tiếng ngoài 4 tiếng (vd. tiếng Hàn): báo lịch sự tiệm hỗ trợ 4 tiếng; trả lời bằng tiếng khách viết, không rõ thì tiếng Anh. */
  langUnsupported(ctx) {
    const name = OTHER_LANG_NAME[ctx.askOther] ? L(OTHER_LANG_NAME[ctx.askOther], ctx.lang) : null;
    return msg(ctx, L({
      // Trợ lý tự động chỉ 4 tiếng; nhân viên nói tiếng Nhật, tiếng Việt, tiếng khác trả lời qua công cụ dịch (quy tắc chung 3/12)
      ja: `申し訳ございません。このLINEの自動応答は${name || "そちらの言語"}には対応しておらず、日本語・ベトナム語・英語・タガログ語でお答えしています。スタッフは日本語・ベトナム語で対応し、そのほかの言語は翻訳ツールを使ってお答えいたします。`,
      vi: `Xin lỗi bạn, trợ lý tự động trên LINE chưa trả lời được ${name || "ngôn ngữ này"}; trợ lý trả lời bằng tiếng Nhật, tiếng Việt, tiếng Anh và tiếng Tagalog. Nhân viên tiệm nói tiếng Nhật và tiếng Việt, các tiếng khác nhân viên trả lời bằng công cụ dịch.`,
      en: `Sorry, this automated LINE assistant can't reply in ${name || "that language"}. It replies in Japanese, Vietnamese, English and Tagalog. Our staff speak Japanese and Vietnamese, and reply in other languages with a translation tool.`,
      tl: `Pasensya na po, hindi po makakasagot ang automated assistant sa LINE sa ${name || "wikang iyan"}. Sumasagot po ito sa Japanese, Vietnamese, English at Tagalog. Hapon at Vietnamese po ang wika ng aming staff, at gumagamit po sila ng translation tool para sa ibang wika.`,
    }, ctx.lang));
  },

  // ChatGPT rà soát 1/12: không hứa giờ trả lời cụ thể; ngoài giờ nói rõ "đã nhận tin, ngày làm việc tiếp theo".
  handoff(ctx) {
    const lang = ctx.lang;
    const req = ctx.customerResume !== "direct";
    const when = whenText(ctx);
    const resumeLine = req
      ? { ja: "自動応答の再開をご希望の場合は、下の「自動応答の再開を依頼」を押してください。スタッフが確認のうえ再開いたします。", vi: "Muốn quay lại trả lời tự động, bạn bấm \"Xin bật lại tự động\" bên dưới; nhân viên sẽ xác nhận rồi bật lại.", en: "If you'd like the automated replies back, tap \"Ask to resume bot\" below; our staff will switch them back on.", tl: "Kung gusto ninyong ibalik ang automated na sagot, pindutin ang \"Auto-reply ulit\" sa ibaba; ibabalik ito ng staff." }
      : { ja: "自動応答に戻す場合は、下の「自動応答に戻す」を押してください。", vi: "Muốn quay lại trả lời tự động, bạn bấm \"Bật lại tự động\" bên dưới.", en: "To switch the automated replies back on, tap \"Back to auto-reply\" below.", tl: "Para ibalik ang automated na sagot, pindutin ang \"Balik sa auto-reply\" sa ibaba." };
    const text = {
      ja: `スタッフにおつなぎいたします。${when.ja}\nスタッフ対応中は自動応答を停止いたします。\n受付番号：${ctx.code}\n${resumeLine.ja}`,
      vi: `Dạ, Yume sẽ chuyển bạn sang nhân viên. ${when.vi}\nTrong lúc nhân viên hỗ trợ, trợ lý tự động sẽ tạm dừng.\nMã hỗ trợ: ${ctx.code}\n${resumeLine.vi}`,
      en: `We'll pass you to a member of staff. ${when.en}\nWhile staff are helping you, the automated replies are paused.\nReference number: ${ctx.code}\n${resumeLine.en}`,
      tl: `Ipapasa po namin kayo sa staff. ${when.tl}\nHabang tinutulungan kayo ng staff, hihinto muna ang automated na sagot.\nReference number: ${ctx.code}\n${resumeLine.tl}`,
    };
    return msg(ctx, L(text, lang), [req ? "resumeReq" : "resume"]);
  },

  handoffActive(ctx) {
    return msg(ctx, L({
      ja: `ただいまスタッフ対応中です（受付番号：${ctx.code}）。スタッフからの返信をお待ちください。`,
      vi: `Nhân viên đang hỗ trợ bạn (mã hỗ trợ: ${ctx.code}). Bạn vui lòng chờ nhân viên trả lời nhé.`,
      en: `A member of staff is looking after your chat (reference number: ${ctx.code}). Please wait for their reply.`,
      tl: `Hawak na po ng staff ang inyong chat (reference number: ${ctx.code}). Pakihintay po ang kanilang sagot.`,
    }, ctx.lang), [ctx.customerResume !== "direct" ? "resumeReq" : "resume"]);
  },

  /** Khách xin gặp nhân viên lần nữa khi chưa có ai nhận: báo đã chuyển rồi, mời nhắn luôn điều cần hỏi. */
  handoffWaiting(ctx) {
    const w = whenText(ctx);
    return msg(ctx, L({
      ja: `スタッフへのお取り次ぎを承っております（受付番号：${ctx.code}）。${w.ja}\nご用件は、このままこのトークにお送りください。`,
      vi: `Yume đã chuyển bạn sang nhân viên rồi (mã hỗ trợ: ${ctx.code}). ${w.vi}\nBạn cứ nhắn điều cần hỏi ngay tại đây nhé.`,
      en: `We've already passed you to our staff (reference number: ${ctx.code}). ${w.en}\nPlease go ahead and send your question here.`,
      tl: `Naipasa na po namin kayo sa staff (reference number: ${ctx.code}). ${w.tl}\nI-send lang po dito ang inyong tanong.`,
    }, ctx.lang), [ctx.customerResume !== "direct" ? "resumeReq" : "resume"]);
  },

  /** Khách hỏi số điện thoại / muốn gọi cho tiệm. */
  phone(ctx) {
    return msg(ctx, L({
      ja: `お電話番号は ${FACTS.phone} です（営業時間 ${FACTS.open}〜${FACTS.close}）。\nこのLINEでスタッフにご相談いただくこともできます。「スタッフ」とお送りいただくか、下の「スタッフに相談」を押してください。`,
      vi: `Số điện thoại của tiệm: ${FACTS.phone} (giờ mở cửa ${FACTS.open}–${FACTS.close}).\nBạn cũng có thể nhắn cho nhân viên ngay trên LINE này: gửi "nhân viên" hoặc bấm "Gặp nhân viên" bên dưới.`,
      en: `Our phone number is ${FACTS.phone} (opening hours ${FACTS.open}–${FACTS.close}).\nYou can also message our staff right here on LINE: send "staff" or tap "Talk to staff" below.`,
      tl: `Ang numero po ng salon: ${FACTS.phone} (bukas ${FACTS.open}–${FACTS.close}).\nPuwede rin po kayong mag-message sa staff dito sa LINE: i-send ang "tao po" o pindutin ang "Kausapin ang staff" sa ibaba.`,
    }, ctx.lang), ["staff", "book", "access", "hours"]);
  },

  /** Khách bấm "xin bật lại" khi nhân viên đang xử lý: chỉ ghi yêu cầu, nhân viên bật lại ở /admin. */
  resumeRequested(ctx) {
    return msg(ctx, L({
      ja: `自動応答の再開をスタッフに依頼しました（受付番号：${ctx.code}）。スタッフが確認のうえ再開いたします。それまでの間も、下のメニュー（料金・アクセス・営業時間など）はご利用いただけます。`,
      vi: `Đã gửi yêu cầu bật lại trả lời tự động cho nhân viên (mã hỗ trợ: ${ctx.code}). Nhân viên sẽ xác nhận rồi bật lại. Trong lúc chờ, bạn vẫn dùng được các nút menu bên dưới (bảng giá, địa chỉ, giờ mở cửa...).`,
      en: `We've asked our staff to switch the automated replies back on (reference number: ${ctx.code}). They'll do it once they've checked. Meanwhile, the menu buttons below (prices, access, hours and more) still work.`,
      tl: `Hiniling na po namin sa staff na ibalik ang automated na sagot (reference number: ${ctx.code}). Ibabalik nila ito pagkatapos tingnan. Habang naghihintay, gumagana pa rin ang mga button ng menu sa ibaba (presyo, lokasyon, oras at iba pa).`,
    }, ctx.lang), ["menu", "access", "hours"]);
  },

  /** Hỏi đồng ý trước khi gửi câu hỏi tới AI (ChatGPT rà soát 1/12, 個人情報保護法 Điều 28). */
  aiConsentAsk(ctx) {
    const url = ctx.privacyUrl;
    return msg(ctx, fill(L({
      ja: "このご質問には、AIを使ってお答えできます。AIを使う場合、回答作成のため、お客様のメッセージがAnthropic社（米国）のサービスに送信されます。お名前・お電話番号・健康に関する内容などはお送りにならないでください。詳しくはプライバシーポリシーをご確認ください：{url}\nAIを使わない場合は、スタッフがお答えいたします。",
      vi: "Câu này trợ lý có thể dùng AI để trả lời. Khi dùng AI, tin nhắn của bạn sẽ được gửi tới dịch vụ của công ty Anthropic (Mỹ) để soạn câu trả lời. Bạn vui lòng không gửi tên, số điện thoại hay thông tin sức khỏe. Chi tiết xem chính sách quyền riêng tư: {url}\nNếu không muốn dùng AI, nhân viên sẽ trả lời bạn.",
      en: "We can answer this with AI. If you choose AI, your message is sent to a service run by Anthropic (USA) to write the reply. Please don't send your name, phone number or health information. See our privacy policy: {url}\nIf you'd rather not use AI, our staff will answer.",
      tl: "Masasagot po namin ito gamit ang AI. Kapag pinili ang AI, ipapadala ang inyong mensahe sa serbisyo ng Anthropic (USA) para gumawa ng sagot. Huwag pong magpadala ng pangalan, numero ng telepono o impormasyon tungkol sa kalusugan. Tingnan ang aming privacy policy: {url}\nKung ayaw ninyong gumamit ng AI, ang staff ang sasagot.",
    }, ctx.lang), { url }), ["aiYes", "aiNo", "staff"]);
  },

  aiConsentThanks(ctx) {
    return msg(ctx, L({
      ja: "ありがとうございます。AIでの回答を開始します。ご質問をもう一度お送りください。",
      vi: "Cảm ơn bạn. Bạn gửi lại câu hỏi để trợ lý trả lời bằng AI nhé.",
      en: "Thank you. Please send your question again and we'll answer with AI.",
      tl: "Salamat po. Paki-send ulit ang inyong tanong at sasagutin namin gamit ang AI.",
    }, ctx.lang));
  },

  aiDeclined(ctx) {
    return msg(ctx, L({
      ja: "承知いたしました。AIは使用いたしません。ご質問にはスタッフがお答えしますので、「スタッフに相談」を押してください。料金・アクセス・営業時間などは下のボタンからご覧いただけます。",
      vi: "Dạ, trợ lý sẽ không dùng AI. Câu hỏi của bạn nhân viên sẽ trả lời, bạn bấm \"Gặp nhân viên\" nhé. Bảng giá, địa chỉ, giờ mở cửa bạn vẫn xem được bằng các nút bên dưới.",
      en: "Understood, we won't use AI. Tap \"Talk to staff\" and our staff will answer. Prices, access and hours are still available with the buttons below.",
      tl: "Sige po, hindi kami gagamit ng AI. Pindutin ang \"Kausapin ang staff\" at sasagot ang staff. Makikita pa rin ang presyo, lokasyon at oras gamit ang mga button sa ibaba.",
    }, ctx.lang));
  },

  // --- FAQ thêm theo góp ý ChatGPT (câu hay gặp ở tiệm nail Nhật) ---
  repair(ctx) {
    const lang = ctx.lang;
    const it = item("addon.9");
    return msg(ctx, join(
      lang === "ja" ? `爪の亀裂・割れの補修（1本）は${priceText(it, lang)}（税込）です。` : L({ vi: `Sửa móng nứt/gãy (1 móng): ${priceText(it, lang)} (đã gồm thuế).`, en: `Crack repair (per nail): ${priceText(it, lang)} (tax included).`, tl: `Pag-ayos ng basag na kuko (bawat kuko): ${priceText(it, lang)} (kasama ang buwis).` }, lang),
      L({
        ja: "爪の状態によって施術方法が変わるため、施術前にスタッフが確認いたします。ご予約のメニューと一緒に、当日スタッフへお伝えください。",
        vi: "Tùy tình trạng móng mà cách làm sẽ khác, nhân viên sẽ xem trước khi làm. Bạn đặt dịch vụ chính rồi báo nhân viên khi đến nhé.",
        en: "How we repair it depends on the nail, so our staff will check before starting. Book your main service and let us know when you arrive.",
        tl: "Depende sa kondisyon ng kuko ang paraan, kaya titingnan muna ng staff bago magsimula. Mag-book ng pangunahing serbisyo at sabihin sa staff pagdating.",
      }, lang),
      L(T.confirm, lang)
    ), ["book", "menu", "staff"]);
  },

  late(ctx) {
    return msg(ctx, fill(L({
      ja: "ご予約の時間に遅れそうな場合は、お早めにお電話（{phone}）でご連絡ください。ご予約時間を30分過ぎてもご来店がない場合は、キャンセルとさせていただきます。自動応答ではご予約の変更はいたしかねます。",
      vi: "Nếu có thể đến trễ giờ hẹn, bạn gọi sớm cho tiệm qua số {phone} nhé. Quá giờ hẹn 30 phút mà bạn chưa đến thì lịch hẹn sẽ được hủy. Trợ lý tự động không đổi lịch giúp được.",
      en: "If you're running late for your appointment, please call us as early as you can on {phone}. If you haven't arrived 30 minutes after your appointment time, the booking will be cancelled. The automated assistant can't change bookings.",
      tl: "Kung male-late po kayo sa appointment, tumawag po agad sa {phone}. Kung wala pa po kayo 30 minuto pagkalipas ng oras ng appointment, makakansela ang booking. Hindi kayang baguhin ng automated assistant ang booking.",
    }, ctx.lang), { phone: FACTS.phone }), ["staff", "access"]);
  },

  nailCondition(ctx) {
    return msg(ctx, L({
      ja: "爪の長さや状態（短い爪・噛み爪・薄い爪など）によって、できるデザインや方法が変わります。自動応答では判断いたしかねますので、施術前にスタッフが確認いたします。事前にご相談になりたい場合は「スタッフに相談」を押してください（画像もお送りいただけます）。",
      vi: "Tùy độ dài và tình trạng móng (móng ngắn, móng hay cắn, móng mỏng...) mà mẫu và cách làm sẽ khác. Trợ lý tự động không đánh giá được, nhân viên sẽ xem trước khi làm. Muốn hỏi trước, bạn bấm \"Gặp nhân viên\" (gửi kèm ảnh cũng được).",
      en: "What we can do depends on your nail length and condition (short, bitten or thin nails, for example). The automated assistant can't judge this, so our staff will check before your service. To ask in advance, tap \"Talk to staff\" (you can send a photo).",
      tl: "Depende sa haba at kondisyon ng kuko (maikli, kinakagat o manipis, halimbawa) ang puwedeng design at paraan. Hindi ito masusuri ng automated assistant, kaya titingnan muna ng staff bago ang serbisyo. Para magtanong nang maaga, pindutin ang \"Kausapin ang staff\" (puwedeng magpadala ng larawan).",
    }, ctx.lang), ["staff", "menu"]);
  },

  longevity(ctx) {
    const lang = ctx.lang;
    const own = item("off.2");
    return msg(ctx, L({
      ja: `ジェルネイルの持ちには個人差があるため、日数のお約束はいたしかねます。目安として、当店で施術したハンドジェルは、4週間以内の付け替えオフが${priceText(own, lang)}です。長持ちさせるコツは、施術後にスタッフがお伝えいたします。`,
      vi: `Độ bền của gel tùy từng người nên tiệm không hứa số ngày cụ thể. Tham khảo: gel tay làm tại Yume được tháo miễn phí khi làm bộ mới trong vòng 4 tuần. Cách giữ móng đẹp lâu, nhân viên sẽ hướng dẫn sau khi làm.`,
      en: `How long gel lasts varies from person to person, so we can't promise a number of days. As a guide, removal of hand gel done at Yume is free with a new set within 4 weeks. Our staff will share care tips after your service.`,
      tl: `Iba-iba ang tagal ng gel sa bawat tao, kaya hindi kami makapangako ng bilang ng araw. Bilang gabay, libre ang pagtanggal ng hand gel na ginawa sa Yume kapag magpapagawa ng bagong set sa loob ng 4 na linggo. Ibabahagi ng staff ang mga tip sa pag-aalaga pagkatapos ng serbisyo.`,
    }, lang), ["menu", "off", "staff"]);
  },

  resume(ctx) {
    return msg(ctx, L({
      ja: "自動応答に戻りました。メニュー・料金、ご予約の方法、アクセス、営業時間などをお気軽にお尋ねください。",
      vi: "Trợ lý tự động đã bật lại. Bạn cứ hỏi về bảng giá, cách đặt lịch, địa chỉ hay giờ mở cửa nhé.",
      en: "Automated replies are back on. Feel free to ask about our menu and prices, booking, directions or opening hours.",
      tl: "Bumalik na po ang automated na sagot. Magtanong lang po tungkol sa menu at presyo, pag-book, lokasyon o oras.",
    }, ctx.lang));
  },

  // YUME-LINE-UX-01 (chốt với ChatGPT 3/12): chưa hiểu lần 1 → hỏi lại kèm ví dụ; lần 2 liên tiếp trong 10 phút → tự chuyển
  // nhân viên (unknownHandoff, bot.js). Khách hỏi câu khác trả lời được thì đếm lại từ đầu.
  // Câu này cũng là lưới đỡ cho khách xin gặp nhân viên bằng cách nói bot chưa biết (23/12): báo nhân viên sẽ đọc, chỉ chữ cần gửi
  // (LINE trên máy tính không hiện nút trả lời nhanh).
  unknown(ctx) {
    const w = whenText(ctx);
    return msg(ctx, L({
      ja: `申し訳ございません。ご質問の内容を自動応答では読み取れませんでした。${w.ja}\nスタッフとお話しになりたい場合は「スタッフ」とお送りください。\n料金や時間は自動応答ですぐにご案内できます。\n例：「ワンカラーはいくら？」「長さ出しは何分？」「何時まで？」`,
      vi: `Xin lỗi bạn, trợ lý tự động chưa hiểu rõ câu này. ${w.vi}\nMuốn nói chuyện với nhân viên, bạn nhắn "nhân viên" nhé.\nGiá và giờ giấc thì trợ lý trả lời được ngay.\nVí dụ: "Sơn gel một màu bao nhiêu?", "Nối móng mất bao lâu?", "Mở cửa đến mấy giờ?"`,
      en: `Sorry, the automated assistant didn't quite understand. ${w.en}\nTo talk to our staff, just send "staff".\nFor prices and times, the assistant can answer right away.\nFor example: "How much is one colour gel?", "How long do extensions take?", "What time do you close?"`,
      tl: `Pasensya na po, hindi masyadong naintindihan ng automated assistant. ${w.tl}\nKung gusto ninyong makausap ang staff, i-send lang ang "tao po".\nPresyo at oras, masasagot agad ng assistant.\nHalimbawa: "Magkano ang one colour gel?", "Gaano katagal ang extensions?", "Hanggang anong oras kayo bukas?"`,
    }, ctx.lang));
  },

  /** Chưa hiểu lần 2 liên tiếp: tự chuyển nhân viên; khách không phải gửi lại câu đã hỏi. */
  unknownHandoff(ctx) {
    const w = whenText(ctx);
    const req = ctx.customerResume !== "direct";
    const text = {
      ja: `続けてお答えできず、申し訳ございません。スタッフにおつなぎいたします。${w.ja}\nスタッフがこれまでのメッセージを確認いたしますので、同じ内容をもう一度お送りいただく必要はありません。\nスタッフ対応中は自動応答を停止いたします。\n受付番号：${ctx.code}`,
      vi: `Xin lỗi bạn, trợ lý vẫn chưa trả lời được. Yume sẽ chuyển bạn sang nhân viên. ${w.vi}\nNhân viên sẽ đọc các tin bạn đã gửi, bạn không cần gửi lại.\nTrong lúc nhân viên hỗ trợ, trợ lý tự động sẽ tạm dừng.\nMã hỗ trợ: ${ctx.code}`,
      en: `Sorry we still couldn't answer. We'll pass you to a member of staff. ${w.en}\nOur staff will read the messages you've already sent, so there's no need to send them again.\nWhile staff are helping you, the automated replies are paused.\nReference number: ${ctx.code}`,
      tl: `Pasensya na po, hindi pa rin namin masagot. Ipapasa po namin kayo sa staff. ${w.tl}\nBabasahin ng staff ang mga mensaheng naipadala na ninyo, kaya hindi na kailangang ulitin.\nHabang tinutulungan kayo ng staff, hihinto muna ang automated na sagot.\nReference number: ${ctx.code}`,
    };
    return msg(ctx, L(text, ctx.lang), [req ? "resumeReq" : "resume"]);
  },

  pii(ctx) {
    return msg(ctx, L({
      ja: "お名前・お電話番号・メールアドレスなどの個人情報は、自動応答では扱っておりません（AIにも送っておりません）。ご予約はWEB予約から、個別のご連絡が必要な場合は「スタッフに相談」を押してください。",
      vi: "Trợ lý tự động không xử lý thông tin cá nhân như tên, số điện thoại, email (và không gửi các thông tin này cho AI). Bạn đặt lịch qua trang đặt lịch online, còn nếu cần nhân viên liên hệ riêng thì bấm \"Gặp nhân viên\" nhé.",
      en: "The automated assistant doesn't handle personal details such as names, phone numbers or email addresses, and doesn't pass them to AI. Please book online, or tap \"Talk to staff\" if you need us to contact you.",
      tl: "Hindi po humahawak ang automated assistant ng personal na impormasyon gaya ng pangalan, numero ng telepono o email, at hindi ito ipinapasa sa AI. Mag-book po online, o pindutin ang \"Kausapin ang staff\" kung kailangan ninyo kaming makausap.",
    }, ctx.lang), ["book", "staff"]);
  },

  health(ctx) {
    return msg(ctx, L({
      ja: "肌の状態・アレルギー・体調に関することは、自動応答では判断いたしかねます。ご来店時、施術前にスタッフへご相談ください。事前にご相談になりたい場合は「スタッフに相談」を押してください。\n当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。",
      vi: "Trợ lý tự động không thể đánh giá tình trạng da, dị ứng hay sức khỏe. Khi đến tiệm, bạn vui lòng trao đổi với nhân viên trước khi làm. Nếu muốn hỏi trước, bạn bấm \"Gặp nhân viên\" nhé.\nYume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.",
      en: "The automated assistant can't advise on skin conditions, allergies or health. Please talk to our staff before your service when you visit, or tap \"Talk to staff\" to ask in advance.\nYume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment.",
      tl: "Hindi po makapagbibigay ng payo ang automated assistant tungkol sa kondisyon ng balat, allergy o kalusugan. Pakisabi po sa staff bago magsimula ang serbisyo pagdating ninyo, o pindutin ang \"Kausapin ang staff\" para magtanong nang maaga.\nAng Yume Beauty Spa & Nail ay salon para sa relaxation at kagandahan. Hindi kami nagbibigay ng medikal na serbisyo.",
    }, ctx.lang), ["staff", "menu"]);
  },

  image(ctx) {
    return msg(ctx, L({
      ja: "画像やファイルは自動応答では確認できません。デザインのご相談などは、スタッフが画像を確認してご返信いたしますので、下の「スタッフに相談」を押してください。",
      vi: "Trợ lý tự động không xem được hình ảnh hay tệp. Nếu muốn tư vấn mẫu, bạn bấm \"Gặp nhân viên\" bên dưới để nhân viên xem ảnh và trả lời nhé.",
      en: "The automated assistant can't view images or files. For design advice, tap \"Talk to staff\" below and a member of staff will look at your picture and reply.",
      tl: "Hindi po nakikita ng automated assistant ang mga larawan o file. Para sa payo sa design, pindutin ang \"Kausapin ang staff\" sa ibaba at titingnan ng staff ang larawan.",
    }, ctx.lang), ["staff"]);
  },

  rateLimited(ctx) {
    return msg(ctx, fill(L({
      ja: "短時間に多くのメッセージをいただいたため、自動応答を少しのあいだお休みします。しばらくしてからもう一度お送りください。お急ぎの場合はお電話（{phone}）でご連絡ください。",
      vi: "Bạn đã gửi nhiều tin trong thời gian ngắn nên trợ lý tự động tạm nghỉ một chút. Bạn gửi lại sau ít phút nhé. Nếu gấp, bạn gọi {phone}.",
      en: "We've received a lot of messages in a short time, so the automated assistant will pause briefly. Please try again in a little while, or call {phone} if it's urgent.",
      tl: "Marami pong mensahe ang natanggap sa maikling oras, kaya magpapahinga muna sandali ang automated assistant. Pakisubukan ulit mamaya, o tumawag sa {phone} kung urgent.",
    }, ctx.lang), { phone: FACTS.phone }), []);
  },

  deleted(ctx) {
    return msg(ctx, L({
      ja: "自動応答に保存していた情報（言語の設定・やりとりの状態）を削除しました。LINEのトーク履歴そのものは削除されませんのでご了承ください。",
      vi: "Đã xóa thông tin trợ lý tự động lưu về bạn (ngôn ngữ, trạng thái trò chuyện). Lịch sử trò chuyện trên LINE thì không bị xóa.",
      en: "We've deleted what the automated assistant stored about you (language setting and chat status). Your LINE chat history itself is not deleted.",
      tl: "Binura na po ang impormasyong naka-save sa automated assistant (setting ng wika at status ng chat). Hindi po nabubura ang mismong chat history sa LINE.",
    }, ctx.lang), []);
  },
};

/** Thêm câu "đây là trợ lý tự động" vào đầu tin đầu tiên (nếu tin đó chưa tự nói). */
export function withDisclosure(messages, lang) {
  if (!messages.length || messages[0].type !== "text") return messages;
  const d = L(T.disclosure, lang);
  if (/自動応答|tự động|automated/.test(messages[0].text.slice(0, 80))) return messages;
  const first = { ...messages[0], text: `${d}\n${messages[0].text}`.slice(0, 4900) };
  return [first, ...messages.slice(1)];
}

/** Trả lời kèm nút cho câu AI viết (đã qua kiểm tra). */
export function aiMessage(ctx, text) {
  return msg(ctx, text);
}

// ---------- Câu mẫu cho nhân viên (/admin › 返信テンプレ) ----------
// Giám đốc 2/12: "Người sử dụng tài khoản quản trị có thể chọn ngôn ngữ mà nội dung AI đã soạn sẵn trước để gửi."
// = các câu bot đã soạn sẵn đủ 4 thứ tiếng; nhân viên chọn câu + ngôn ngữ (mặc định ngôn ngữ của khách) rồi chép / gửi.
// Không có câu nói về "trợ lý tự động" (người gửi là nhân viên). service / lastStart dùng dịch vụ khách hỏi gần nhất.
export const STAFF_TEMPLATES = [
  ["menu", "メニュー・料金 / Bảng giá"],
  ["service", "直近に聞かれたメニュー / Dịch vụ khách vừa hỏi"],
  ["lastStart", "最終受付（直近のメニュー）/ Giờ nhận cuối (dịch vụ vừa hỏi)"],
  ["opening", "初回限定 / Ưu đãi lần đầu"],
  ["off", "オフ料金 / Giá tháo gel"],
  ["hours", "営業時間 / Giờ mở cửa"],
  ["access", "アクセス / Địa chỉ"],
  ["parking", "駐車場 / Bãi đỗ xe"],
  ["payment", "お支払い / Thanh toán"],
  ["repair", "亀裂補修 / Sửa móng nứt"],
  ["onceFace", "フェイシャルは1回で変わる？ / Làm mặt 1 lần"],
  ["onceHair", "ムダ毛ケアは1回で終わる？ / Triệt lông 1 lần"],
  ["tipsFace", "フェイシャルの前とあと / Lưu ý trước, sau khi làm mặt"],
  ["tipsHair", "ムダ毛ケアの前とあと / Lưu ý trước, sau khi làm lông"],
  ["consultNail", "ネイルの相談 / Tư vấn móng"],
  ["consultFacial", "肌の相談 / Tư vấn da mặt"],
];
const TEMPLATE_KEYS = new Set(STAFF_TEMPLATES.map(([k]) => k));
/** Câu mẫu có trong danh sách không (bot.js ghi lastIntent để /admin chọn sẵn câu khách vừa hỏi). */
export const isStaffTemplate = (k) => TEMPLATE_KEYS.has(k);

/**
 * Dựng câu mẫu bằng đúng MỘT ngôn ngữ cho nhân viên xem / chép / gửi. Không kèm nút trả lời nhanh, không câu "trợ lý tự động".
 * @returns {null | string[]} các bong bóng chữ (tối đa 5)
 */
export function renderTemplate(key, { lang, code, items = [], now, bookingUrl: bu, customerResume = "request" }) {
  if (!TEMPLATE_KEYS.has(key)) return null;
  if ((key === "service" || key === "lastStart") && !items.length) return null;
  const ctx = { lang, now: now ?? Date.now(), code, bookingUrl: bu, flags: {}, items, cat: null, customerResume };
  // Tin "location" không chép được bằng chữ → nhân viên gửi tay thì thêm dòng Google Maps vào cuối ô chữ trước đó
  const out = [];
  for (const m of A[key](ctx).slice(0, 5)) {
    if (m.type !== "location") out.push(m.text);
    else {
      const line = `${lang === "ja" ? "Googleマップ：" : "Google Maps: "}${FACTS.mapsUrl}`;
      if (out.length) out[out.length - 1] += `
${line}`;
      else out.push(line);
    }
  }
  // Nhân viên chép chữ nên không có nút → thêm dòng liên kết trang giải thích
  const g = /^(?:once|tips)(Face|Hair)$/.exec(key);
  if (g) out[0] += `\n${L(GUIDE_URL[g[1].toLowerCase()], lang)}`;
  return out;
}
