// Bộ định tuyến câu hỏi (không cần AI): nhận ra ý định + dịch vụ khách hỏi, bằng 4 thứ tiếng, chịu viết sai/không dấu/trộn tiếng.
// Câu nào không nhận ra → intent "unknown" → (giai đoạn B) mới hỏi AI.
import { analyze, hasAny, matchOne } from "./text.js";
import { idByCode } from "./kb.js";
import { modelAsked, modelActive } from "./campaign.js";
import { asksOnce, asksTips, asksMoney, faceWord, hairWord } from "./guide.js";
import { staffRequest, asksPhone } from "./handoff.js";

const W = {
  // --- Chuyển nhân viên ---
  handoffStrong: [
    /スタッフ(さん)?(と|に|へ)(話|はな|相談|そうだん|代|かわ|つな|連絡|れんらく)/,
    /スタッフ(さん)?(を|お)?(呼|よ|お願い|おねがい)/,
    /(人|ひと|人間|にんげん)(と|に)(話|はな|相談|そうだん)/,
    "有人", "オペレーター", "人間", "店員さんと", "担当者と",
    "nhan vien", "nguoi that", "gap nguoi", "tu van vien", "noi chuyen voi nguoi",
    "talk to staff", "speak to staff", "talk to a human", "talk to human", "speak to a human", "real person", "live agent", "human please", "a human",
    "tao po", "totoong tao", "kausapin ang staff", "makausap ang staff", "pakausap", "staff po",
  ],
  handoffWeak: ["スタッフ", "店員", "担当者", "店長", "human", "staff", "operator", "agent", "representative", "manager", "kausap", "makausap", "kausapin", "chu tiem"],
  handoffVerb: [
    "話したい", "相談したい", "つないで", "繋いで", "代わって", "かわって", "呼んで", "お願い", "対応して",
    "gap", "noi chuyen", "lien he", "ket noi", "cho gap", "muon gap", "chuyen",
    "talk", "speak", "connect", "chat with", "contact", "transfer", "get me", "need", "want",
    "gusto", "pwede", "puwede",
  ],
  resume: [
    "自動応答に戻", "自動応答を再開", "自動に戻", "AIに戻", "AIを再開", "ＡＩに戻",
    "bat lai tra loi tu dong", "tro lai tra loi tu dong", "bat lai ai", "tro lai ai", "quay lai ai", "tro ve ai", "bat lai bot",
    "back to ai", "back to auto", "resume ai", "resume bot", "back to the bot", "back to auto replies", "auto reply on",
    "bumalik sa ai", "balik sa ai", "bumalik sa auto reply", "balik sa auto reply",
  ],
  deleteData: [
    "データ削除", "データを削除", "データを消", "履歴を削除", "情報を削除", "情報を消",
    "xoa du lieu", "xoa thong tin", "xoa lich su",
    "delete my data", "erase my data", "delete data", "remove my data",
    "burahin ang data", "burahin ang aking data", "burahin ang impormasyon",
  ],
  // --- Đặt lịch ---
  cancel: [
    "キャンセル", "取り消", "取消", "予約の変更", "予約を変更", "日程の変更", "日時の変更", "時間の変更", "変更したい",
    "huy lich", "huy hen", "doi hen", "huy dat", "doi lich", "doi gio", "doi ngay",
    "cancel", "cancellation", "reschedule", "change my booking", "change my appointment", "change the time", "change the date", "move my appointment", "move my booking", / (?:can|could) (?:i|you|u|we) move my \d/, "ずらせ", "ずらし",
    "kanselahin", "i cancel", "ipa cancel", "palitan ang oras", "palitan ang schedule", "ilipat ang schedule", / paki ?move (?:[a-z]+ ){0,3}sched/,
  ],
  // --- Câu hay gặp ở tiệm nail (góp ý ChatGPT 1/12) ---
  late: ["遅れ", "遅刻", "間に合わ", "den tre", "toi tre", "den muon", "bi tre", "running late", "be late", "i'll be late", "im late", "male po", "mahuhuli", "late po", "late ako", / (?:tre|muon) (?:tam |khoang |co |chut |mot chut |xiu |\d)/, / \d+ ?(?:min|mins|minutes) late /, / late (?:po )?(?:ako )?(?:mga )?\d/],
  repair: ["亀裂", "ヒビ", "ひび", "割れ", "折れ", "欠け", "補修", "リペア", "sua mong", "mong bi gay", "mong gay", "mong nut", "nut mong", "gay mong", "bi gay", "bi nut", "bi me", "broken nail", "cracked", "crack", "repair", "basag", "sira ang kuko"],
  nailCondition: ["噛み爪", "深爪", "短い爪", "爪が短", "爪が薄", "薄い爪", "二枚爪", "mong ngan", "can mong", "mong mong", "short nails", "bitten nails", "bite my nails", "thin nails", "maikli ang kuko", "kinakagat"],
  longevity: ["持ちますか", "もちますか", "持ちは", "何日持", "何週間持", "長持ち", "giu duoc bao lau", "ben bao lau", "duoc bao lau", "giu bao lau", "how long does it last", "how long will it last", "how long do gel nails last", "how long does gel last", "gaano katagal tatagal", "tatagal"],
  availStrong: [
    "空いて", "空き", "あいてます", "あいてる", "空いてる",
    "con cho", "con trong", "con slot", "con lich", "trong lich", "con nhan khach",
    // "openings" bỏ: khớp gần đúng với "opening hours" (hỏi giờ mở cửa) – dùng cụm "any openings"
    "available", "availability", "free slot", "any slot", "any openings", "any space",
    "bakante", "may slot", "may bakante", "puno na",
  ],
  day: ["今日", "明日", "今から", "当日", "本日", "あした", "きょう", "hom nay", "ngay mai", "bay gio", "today", "tomorrow", "right now", "tonight", "ngayon", "mamaya"],
  booking: [
    "予約", "よやく", "ご予約",
    "dat lich", "dat hen", "dat cho", "dat truoc", "book lich",
    "book", "booking", "reserve", "reservation", "appointment",
    "magpa book", "magpabook", "mag book", "pa book", "pa reserve", "magpareserve", "schedule",
  ],
  // --- Thông tin quán ---
  access: [
    "住所", "場所", /(どっち|どちら|どこ|何番|近い)の?出口|出口(は|から|が)?(どっち|どちら|どこ|近)/, "何口", "何階", "tang may", "lau may", "what floor", "which floor", "anong floor", "which exit", "what exit", "saang exit", "cua nao", "どこ", "アクセス", "地図", "行き方", "最寄", "駅から", "何駅", "マップ", "道順",
    "dia chi", "o dau", "duong di", "ban do", "cho nao", "ga nao", "ga gan", "nha ga", "di the nao", "di nhu the nao",
    "address", "where", "location", "located", "map", "directions", "how to get", "station", "google map", "google maps",
    "saan", "nasaan", "lokasyon", "paano pumunta", "direksyon", "mapa",
  ],
  parking: [
    "駐車", "駐輪", "自転車", "車で", "パーキング",
    "do xe", "gui xe", "bai xe", "xe dap", "o to", "xe may",
    "parking", "park", "car park", "bicycle", "bike",
    "paradahan", "sasakyan", "kotse", "magpark",
  ],
  hours: [
    "営業時間", "何時", "なんじ", "開店", "閉店", "定休", "休み", "やすみ", "営業日", "何曜", "営業して", "いつから", "オープン日", "開業",
    "gio mo cua", "may gio", "mo cua", "dong cua", "ngay nghi", "nghi le", "co nghi", "gio lam viec", "khai truong ngay", "ngay khai truong", "khi nao mo", "bao gio mo",
    "hours", "open", "opening hours", "close", "closing", "what time", "closed", "day off", "holiday", "when do you open",
    "anong oras", "bukas", "sarado", "kailan bukas", "kailan magbubukas",
  ],
  // Tết dương lịch, kỳ nghỉ cuối năm (28/12/2026): không hỏi móng, da, giá, đặt lịch → giờ mở cửa (có ghi ngày nghỉ)
  newYear: [
    "年末", "年始", "正月", "元日", "元旦", "三が日", /新年(は|も|の営業|から|、|\?|？|$)/, "年内",
    /(12月31日|大晦日|1月[123]日)(は|も|って)?(やって|開いて|営業|お?休み)/,
    / (31 12|ngay 31( thang 12)?|mung (2|3|hai|ba)|[123] 1|1 2|ngay [23] thang 1) .*(co mo|mo khong|mo cua|nghi|lam viec) /,
    "tet", "nghi tet", "mung 1", "mung mot", "mong 1", "ngay 1 thang 1",
    "new year", "new years", "holiday schedule", "holiday hours", "bagong taon", "enero 1",
  ],
  payment: [
    "支払", "払い", "はらい", "カード", "クレジット", "クレカ", "ペイペイ", "現金", "電子マネー", "決済", "QR",
    "paypay", "thanh toan", "tien mat", "quet the", "the tin dung", "chuyen khoan", "tra tien", "nhan the", "dung the", "tra bang the", "the ngan hang",
    "payment", "pay", "card", "cash", "credit", "credit card",
    "bayad", "magbayad", "gcash",
  ],
  language: [
    "言語", "英語", "ベトナム語", "日本語", "タガログ", "外国語", "フィリピン",
    "ベトナム人", "日本人スタッフ", "フィリピン人", "中国人", "nguoi viet", "nguoi nhat",
    "tieng viet", "tieng anh", "tieng nhat", "ngon ngu", "noi tieng",
    "english", "vietnamese", "japanese", "tagalog", "filipino", "language", "languages",
    "nagsasalita", "marunong", "wika", "ingles",
  ],
  menu: ["メニュー", "料金表", "価格表", "一覧", "menu", "bang gia", "price list", "prices", "dich vu", "listahan", "services", "service list"],
  consult: ["相談", "そうだん", "tu van", "consult", "consultation", "advice", "konsulta"],
  // --- Chủ đề để chia khách cho nhân viên (móng / da mặt) – chỉ dùng để gắn nhãn, không đổi câu trả lời ---
  // Không dùng "da" / "mong" đứng một mình: "dạ" (vâng), "mong muốn", "mỏng" trùng sau khi bỏ dấu ("dạ em…" ≠ "da em").
  nailTopic: [
    "ネイル", "ジェル", "爪", "つめ", "マニキュア", "ペディキュア", "スカルプ", "チップ", "長さ出し",
    "mong tay", "mong chan", "lam mong", "lam nail", "son mong", "son gel", "noi mong", "up mong", "dap mong", "mong cua", "mong bi",
    "nail", "nails", "gel", "manicure", "pedicure", "extension", "extensions",
    "kuko", "manikyur", "pedikyur",
  ],
  skinTopic: [
    "肌", "フェイシャル", "スキンケア", "毛穴", "乾燥肌", "敏感肌", "ニキビ", "顔",
    "da mat", "lan da", "lam da", "cham soc da", "da kho", "da dau", "da nhay cam", "loai da", "tinh trang da", "mun", "lo chan long",
    "skin", "facial", "face", "pores", "skincare", "skin care",
    "balat", "mukha", "tagihawat",
  ],
  greeting: [
    "こんにちは", "こんばんは", "おはよう", "はじめまして", "もしもし",
    "xin chao", "chao", "chao shop", "chao tiem",
    "hello", "hi", "hey", "good morning", "good afternoon", "good evening",
    "kumusta", "magandang umaga", "magandang hapon", "magandang gabi", "hello po", "hi po",
  ],
  thanks: ["ありがとう", "助かりました", "cam on", "thank", "thanks", "thank you", "thx", "salamat"],
  ack: [/^\s*(はい|了解(です|しました)?|わかりました|分かりました|承知しました)[。．.!！\s]*$/, "ok", "okay", "okie", "vang", "da", "u", "uh", "duoc", "sige", "opo", "oo", "noted", "got it", "alright"],
  // --- Dịch vụ ---
  headspa: ["ヘッドスパ", "head spa", "headspa", "goi dau", "goi dau duong sinh"],
  paragel: ["パラジェル", "paragel"],
  opening: [
    "初回", "クーポン", "オープン記念", "キャンペーン", "割引", "新規", "先着", "お得",
    "khai truong", "uu dai", "giam gia", "lan dau", "khach moi", "khuyen mai",
    "first visit", "first time", "coupon", "discount", "promo", "promotion", "opening offer", "deal", "deals",
    "diskwento", "unang beses", "unang pagbisita",
  ],
  off: [
    "オフ", "付け替え", "付替", "つけかえ", "外す", "外し", "はずし", "落とす", "除去",
    "thao gel", "thao mong", "thao", "pha gel", "go gel", "go mong", "lam sach gel cu",
    "off", "remove", "removal", "take off", "soak off",
    "tanggal", "tanggalin", "alisin", "pagtanggal",
  ],
  tips: [
    "長さ出し", "長さだし", "チップ", "スカルプ", "延長", "長くしたい",
    /noi\s*(\d+\s*)?(mong|ngon)/, "up mong", "dap mong", "noi them",
    "extension", "extensions", "extend", "nail tips", "tips", "gel tip", "gel tips", "longer nails",
    "pahaba", "pahabain", "extension po",
  ],
  foot: ["フット", "足", "ペディ", "foot", "feet", "toe", "toes", "pedicure", "mong chan", "nail chan", "son chan", "gel chan", "lam chan", "paa", "kuko sa paa"],
  facial: ["フェイシャル", "顔", "エステ", "アクアヴェール", "ルミエール", "アロマリラックス", "プレステージ", /làm (da )?mặt/, "facial", "face", "aqua veil", "lumiere", "da mat", "cham soc da", "mukha", "skin care", "skincare"],
  care: ["ネイルケア", "甘皮", "ハンドケア", "nail care", "cuticle", "cham soc mong", "manicure", "da quanh mong"],
  addon: ["オプション", "追加", "パーツ", "ストーン", "3D", "add on", "addon", "add-on", "option", "options", "parts", "stone", "stones", "rhinestone", "da dinh", "dinh da", "phu kien", "tuy chon", "extra"],
  sets: ["セットメニュー", "ハンド&フット", "ハンド＆フット", "ハンドとフット", "combo", "set menu", "hand & foot", "hand and foot", "hand foot set", "beauty set", "luxury set", "special set", "petit set", "プチセット", "hand care set", "ハンドケアセット", "ネイルとフェイシャル", "ネイル＋フェイシャル", "ネイル+フェイシャル", "nail and facial", "nails and facial", "nail + facial", "tay va chan", "tay chan"],
  fixed: ["定額", "set design", "fixed design", "mau co dinh", "mau san", "シンプル", "トレンド", "simple", "trend"],
  custom: ["持ち込み", "持込", "own design", "my own design", "bring my", "bring a design", "mau rieng", "mau mang den", "mang mau", "anh mau", "sariling design", "custom"],
  nail: ["ネイル", "ジェル", "nail", "nails", "gel", "mong tay", "lam mong", "lam nail", "kuko"],
  // --- Kiểu làm ---
  one: ["ワンカラー", "単色", "一色", "1色", "one colour", "one color", "single colour", "single color", "solid colour", "solid color", "plain colour", "plain color", "1 colour", "1 color", "mot mau", "1 mau", "don sac", "isang kulay", "one tone"],
  clear: ["クリア", "clear", "son trong", "gel trong", "trong suot"],
  glitter: ["ラメグラ", "ラメ", "glitter", "ombre nhu", "son nhu", "gel nhu", "kim tuyen"],
  magnet: ["マグネット", "フラッシュ", "magnet", "magnetic", "cat eye", "mat meo", "flash"],
  mirror: ["ミラー", "オーロラ", "mirror", "aurora", "chrome", "trang guong"],
  gradient: ["カラーグラ", "グラデ", "colour gradient", "color gradient", "gradient", "ombre mau", "ombre"],
  french: ["フレンチ", "french"],
  mens: ["メンズ", "男性", "men", "mens", "for men", "nail nam", "cho nam", "nam gioi", "dan ong", "lalaki", "panlalaki"],
  premium: ["プレミアム", "premium", "cao cap"],
  fullart: ["フルアート", "full art", "ve toan bo", "full design"],
  bigtoe: ["親指", "big toe", "mong cai"],
  footcare: ["フットケア", "foot care", "cham soc mong chan"],
  callus: ["角質", "callus", "da chai"],
  basicFacial: ["ベーシック", "basic", "pure moist", "co ban"],
  maskFacial: ["保湿", "マスク", "アクアヴェール", "mask", "hydrating", "moisturising", "moisturizing", "aqua veil", "mat na", "duong am", "cap am"],
  poreFacial: ["毛穴", "クレンジング", "pore", "pores", "cleansing", "lo chan long"],
  luxFacial: ["ルミエール", "ハリツヤ", "lumiere"],
  aromaFacial: ["アロマ", "aroma", "tinh dau", "huong thom"],
  totalFacial: ["プレステージ", "トータル", "prestige"],
  cuticle: ["甘皮", "cuticle", "da quanh mong"],
  shape: ["長さ・形", "形整え", "shape", "shaping", "tao dang", "cat mong"],
  careset: ["ケアセット", "care set", "goi cham soc"],
  // --- Nhóm B2 / C của menu bản 2 (giám đốc 2/12): soi da miễn phí, liệu trình chuyên sâu, chăm sóc lông bằng ánh sáng, trẻ em, gói 1 năm ---
  scope: ["スコープ", "肌チェック", "肌診断", "肌分析", "soi da", "kiem tra da", "skin check", "skin scope", "skin analysis", "skin test"],
  special: ["スペシャルケア", "シグネチャー", "リチュアル", "ritual", "special care", "lieu trinh cao cap", "signature facial", "lieu trinh cham soc", "cham soc chuyen sau", "cham soc da chuyen sau"],
  light: [
    "ムダ毛", "むだ毛", "脱毛", "ワキ", "わき", "脇", "VIO", "Vライン", "Iライン", "Oライン", "ひざ下", "ひじ下", "うなじ", "背中の毛",
    "triet long", "tay long", "cham soc long", "lam long", "long nach", "long chan", "long tay",
    "hair removal", "remove hair", "removing hair", "body hair", "laser", "ipl", "underarm", "underarms", "armpit", "armpits", "bikini line", "brazilian",
    "kili kili", "kilikili", "pagtanggal ng buhok", "buhok sa katawan", "buhok sa kili kili",
  ],
  kids: ["子ども", "子供", "こども", "お子さ", "小学生", "中学生", "娘", "tre em", "tre con", "cho be", "be gai", "con gai", "con toi", "kid", "kids", "child", "children", "daughter", "bata", "anak"],
  course: ["1年プラン", "年間プラン", "集中プログラム", "プリヴェ", "3か月", "4か月", "6か月", "1 year plan", "one year plan", "year plan", "prive", "intensive program", "goi 1 nam", "goi mot nam", "goi 3 thang", "goi 4 thang", "goi 6 thang", "lieu trinh 3 thang", "lieu trinh 6 thang"],
  // Gói nhiều lần: 5回 (da mặt) / 6回 (chăm sóc lông) – giá lấy từ menu-data.js (five / six)
  multi: ["回コース", "コース料金", "回数券", "goi 5 lan", "goi 6 lan", "goi nhieu lan", "mua goi", "visit course", "visit courses", "5 visits", "6 visits", "multi visit", "package", "packages"],
  // --- Kiểu câu hỏi ---
  price: ["いくら", "料金", "値段", "価格", "費用", "金額", "円", "how much", "price", "cost", "costs", "fee", "gia", "bao nhieu tien", "bao nhieu", "bnhieu", "magkano", "presyo", "halaga"],
  duration: ["何分", "何時間", "どのくらい", "どれくらい", "どれぐらい", "どのぐらい", "所要", "時間かか", "時間がかか", "かかります", "how long", "how many minutes", "minutes", "duration", "bao lau", "may tieng", "bao nhieu phut", "mat bao lau", "lau khong", "gaano katagal", "ilang oras", "ilang minuto", "tagal"],
  last: ["何時まで", "最終", "受付", "ラスト", "遅く", "遅い時間", "last", "latest", "until what time", "how late", "muon nhat", "cuoi cung", "khach cuoi", "may gio cuoi", "toi may gio", "hanggang anong oras", "pinakahuli", "huling"],
};

const has = (a, key) => !!hasAny(a, W[key]);

// Vùng chăm sóc lông (C1 người lớn / C2 trẻ em) – YUME-LINE-UX-01: khách hỏi "ワキ" thì trả đúng vùng nách, không cả bảng 20 vùng.
// Chỉ dùng khi câu đã có từ về lông (light) hoặc キッズ, nên các từ ngắn (tay, chan, mat, back…) không lẫn với nail / da mặt.
const PART = {
  armsLegs: ["手足", "両手足", "tay chan", "tay va chan", "arms and legs", "braso at binti"],
  underarm: ["ワキ", "わき", "脇", "nach", "underarm", "underarms", "armpit", "armpits", "kili kili", "kilikili"],
  vio: ["VIO", "vung kin", "brazilian", "full bikini"],
  v: ["Vライン", "bikini line", "vien bikini", "v line"],
  i: ["Iライン", "i line"],
  o: ["Oライン", "o line"],
  face: ["顔", "鼻下", "口周り", "口まわり", "あご", "おでこ", "face", "mat", "mep", "mukha"],
  forearm: ["ひじ下", "肘下", "forearm", "forearms", "cang tay", "tay duoi"],
  arms: ["腕", "うで", "arm", "arms", "tay", "braso"],
  lowerLeg: ["ひざ下", "膝下", "すね", "lower leg", "lower legs", "cang chan", "chan duoi"],
  legs: ["脚", "足", "あし", "leg", "legs", "chan", "binti"],
  nape: ["うなじ", "nape", "gay", "batok"],
  chest: ["胸", "お腹", "おなか", "腹", "chest", "stomach", "belly", "nguc", "bung", "dibdib", "tiyan"],
  back: ["背中", "back", "lung", "likod"],
  hip: ["お尻", "おしり", "buttocks", "puwit"],
  body: ["全身", "full body", "whole body", "toan than", "buong katawan"],
};
const part = (a, k) => !!hasAny(a, PART[k]);

/** Trẻ em dưới 15 (C2): chữ キッズ, tuổi < 15, hoặc từ chỉ trẻ em khi không ghi tuổi. */
function isKids(a) {
  const age = `${a.kana} ${a.flat}`.match(/(\d{1,2})\s*(?:歳|才|サイ|tuoi|years? old|yrs? old|yo|taong gulang|taon)(?![a-z])/);
  const young = age ? Number(age[1]) < 15 : null; // 15–17 tuổi dùng menu người lớn (C1, cần giấy đồng ý của phụ huynh)
  return !!hasAny(a, ["キッズ"]) || !!young || (young === null && has(a, "kids"));
}

/** Vùng lông khách hỏi → id dịch vụ (vùng lẻ trước, gói có vùng đó sau). Không rõ vùng → [] (trả bảng nhóm). */
function lightItems(a) {
  const out = [];
  const add = (...ids) => ids.forEach((id) => !out.includes(id) && out.push(id));
  const arms = part(a, "armsLegs") || (part(a, "arms") && part(a, "legs") && !part(a, "forearm") && !part(a, "lowerLeg"));
  if (isKids(a)) {
    // Trẻ em chỉ có tay, chân, ngực + bụng (không mặt, nách, vùng kín)
    if (arms) add("kids.1", "kids.2");
    else {
      if (part(a, "arms") || part(a, "forearm")) add("kids.1");
      if (part(a, "legs") || part(a, "lowerLeg")) add("kids.2");
    }
    if (part(a, "chest")) add("kids.3");
    return out;
  }
  if (part(a, "body")) add("light.19", "light.20");
  if (part(a, "underarm")) add("light.6", "light.1", "light.2");
  if (part(a, "vio")) add("light.10", "light.2");
  else {
    if (part(a, "v")) add("light.7", "light.1");
    if (part(a, "i")) add("light.8");
    if (part(a, "o")) add("light.9");
  }
  if (part(a, "face")) add("light.4", "light.5");
  if (arms) add("light.3");
  else {
    if (part(a, "forearm")) add("light.11");
    else if (part(a, "arms")) add("light.12");
    if (part(a, "lowerLeg")) add("light.13");
    else if (part(a, "legs")) add("light.14");
  }
  if (part(a, "nape")) add("light.15");
  if (part(a, "chest")) add("light.16");
  if (part(a, "back")) add("light.17");
  if (part(a, "hip")) add("light.18");
  return out.slice(0, 4);
}

/** Dịch vụ cụ thể khách nhắc tới (có thể nhiều). Trả về mảng id trong kb-data.js. */
export function findItems(a) {
  const out = [];
  const add = (id) => !out.includes(id) && out.push(id);
  // Mã dịch vụ trên web/LINE (A1-1, C1-6, D-2…): khớp mã là trả đúng món, không đoán theo chữ
  const codes = [...String(a.raw || "").normalize("NFKC").matchAll(/(?:^|[^A-Za-z0-9])([A-Da-d][1-9]?)\s*[-‐ー－]\s*(\d{1,2})(?!\d)/g)];
  for (const m of codes) { const id = idByCode(`${m[1]}-${m[2]}`); if (id) add(id); }
  if (out.length) return out;
  const isFacial = has(a, "facial");
  const isTips = has(a, "tips");
  const isFoot = has(a, "foot") && !has(a, "sets");
  const isCustom = has(a, "custom") || /アート\s*\d+\s*本|art on \d+|ve \d+ mong/.test(a.raw + a.flat);
  const glitter = has(a, "glitter") && !/ラメ追加/.test(a.kana);
  const gradient = has(a, "gradient") && !(glitter && !hasAny(a, ["カラーグラ", "colour gradient", "color gradient", "ombre mau"]));

  // Chăm sóc lông: hỏi vùng cụ thể → đúng vùng đó (trước nhánh facial / foot: "顔脱毛", "足の脱毛")
  if (has(a, "light") || hasAny(a, ["キッズ"])) return has(a, "course") ? [] : lightItems(a);
  // Soi da (B2-1, miễn phí): "肌診断は無料ですか" / "soi da" / "skin check"
  if (has(a, "scope")) {
    add("special.1");
    return out;
  }
  if (has(a, "sets")) {
    if (hasAny(a, ["petit set", "プチセット"])) add("set.5");
    else if (hasAny(a, ["hand care set", "ハンドケアセット"])) add("set.6");
    else if (hasAny(a, ["beauty set"])) add("set.2");
    else if (hasAny(a, ["luxury set"])) add("set.3");
    else if (hasAny(a, ["special set"])) add("set.4");
    else if (hasAny(a, ["ハンド&フット", "ハンド＆フット", "ハンドとフット", "hand & foot", "hand and foot", "hand foot set", "tay va chan", "tay chan"])) add("set.1");
    return out;
  }
  if (isFacial) {
    if (has(a, "mens")) return out; // da mặt cho nam → cả bảng B4
    if (has(a, "premium") || has(a, "luxFacial")) add("facial.4");
    if (has(a, "aromaFacial")) add("facial.6");
    if (has(a, "totalFacial")) add("facial.7");
    if (has(a, "poreFacial")) add("facial.3");
    if (has(a, "maskFacial")) add("facial.2");
    if (has(a, "basicFacial")) add("facial.1");
    return out;
  }
  if (isTips) {
    if (/(^|\D)1\s*本|一本|1 (mong|ngon|nail)\b|one nail|isang kuko/.test(a.kana + " " + a.flat)) {
      add("addon.10");
      return out;
    }
    if (has(a, "fullart")) add("tips.8");
    if (/アート\s*6|art on 6|6 art|ve 6/.test(a.raw + a.flat)) add("tips.7");
    if (hasAny(a, ["simple", "シンプル"])) add("tips.5");
    if (hasAny(a, ["trend", "トレンド"])) add("tips.6");
    if (has(a, "french")) add("tips.4");
    if (gradient) add("tips.3");
    if (has(a, "magnet")) add("tips.2");
    if (has(a, "one") || glitter) add("tips.1");
    return out;
  }
  if (isFoot) {
    if (has(a, "one") && has(a, "callus")) add("foot.9");
    else if (has(a, "callus")) add("foot.8");
    if (has(a, "footcare") && !has(a, "one")) add("foot.7");
    if (has(a, "fullart")) add("foot.6");
    if (has(a, "fixed")) add("foot.5");
    if (has(a, "bigtoe")) add("foot.4");
    if (has(a, "magnet")) add("foot.3");
    if (glitter) add("foot.2");
    if (has(a, "one") && !out.includes("foot.9")) add("foot.1");
    return out;
  }
  if (isCustom) {
    const m = (a.raw + " " + a.flat).match(/(?:アート|art on|ve|art)\s*(\d+)|(\d+)\s*(?:本|nails|mong)/);
    const n = m ? Number(m[1] || m[2]) : 0;
    if (has(a, "premium")) add("custom.5");
    else if (n === 2) add("custom.1");
    else if (n === 4) add("custom.2");
    else if (n === 6) add("custom.3");
    else if (n === 10) add("custom.4");
    return out;
  }
  // Mẫu cố định (定額) – "simple/trend/premium" là từ thường gặp nên cần thêm ngữ cảnh nail/giá/thời gian hoặc câu ngắn
  const fixedCtx = has(a, "fixed") || has(a, "nail") || has(a, "price") || has(a, "duration") || has(a, "last") || isShort(a, 20);
  if (fixedCtx && hasAny(a, ["simple", "シンプル"])) add("fixed.1");
  if (fixedCtx && hasAny(a, ["trend", "トレンド"])) add("fixed.2");
  if (fixedCtx && has(a, "premium") && !hasAny(a, ["アート", "art"])) add("fixed.3");
  // Đá, phụ kiện, 3D (tùy chọn)
  if (hasAny(a, ["ストーン", "stone", "stones", "rhinestone", "da dinh", "dinh da"])) add("addon.6");
  if (hasAny(a, ["大型パーツ", "large part", "large parts", "phu kien lon"])) add("addon.7");
  if (hasAny(a, ["3Dアート", "3d art", "ve 3d", "3d"])) add("addon.8");
  // Chăm sóc
  if (has(a, "cuticle")) add("care.2");
  if (has(a, "careset")) add("care.3");
  if (hasAny(a, ["ハンドパック", "hand pack", "u am tay"])) add("care.6");
  if (hasAny(a, ["フットパック", "foot pack", "u am chan"])) add("care.7");
  // Nail tay
  if (has(a, "clear")) add("hand.1");
  if (has(a, "one")) add("hand.2");
  if (glitter) add("hand.3");
  if (has(a, "magnet")) add("hand.4");
  if (has(a, "mirror")) add("hand.5");
  if (gradient) add("hand.6");
  if (has(a, "french")) add("hand.7");
  if (has(a, "mens") && !has(a, "care")) add("hand.8");
  if (has(a, "mens") && has(a, "care")) add("care.4");
  return out.slice(0, 4);
}

/** Nhóm dịch vụ khách nhắc tới (khi không có dịch vụ cụ thể). */
export function findCategory(a) {
  if (has(a, "sets")) return "set";
  // Lông (C1–C3) trước facial: "顔脱毛" có chữ 顔. Trẻ em: chữ キッズ, hoặc từ chỉ trẻ em / tuổi dưới 15 đi cùng từ về lông
  // (không đoán "tôi dẫn con theo được không" là hỏi menu trẻ em).
  const light = has(a, "light");
  if (hasAny(a, ["キッズ"]) || (light && isKids(a))) return "kids";
  if (has(a, "course")) return "program"; // Yume プリヴェ 3–6 tháng (menu bản 3, 21/12/2026; gói 1 năm C3 đã bỏ)
  if (light) return "light";
  if (has(a, "special")) return "special";
  if (has(a, "facial")) return has(a, "mens") ? "mens" : "facial";
  if (has(a, "tips")) return "tips";
  if (has(a, "foot")) return "foot";
  if (has(a, "custom")) return "custom";
  if (has(a, "fixed") || has(a, "premium")) return "fixed";
  if (has(a, "care")) return "care";
  if (has(a, "addon")) return "addon";
  return null;
}

function isShort(a, n = 20) {
  return a.flat.trim().length <= n;
}

// Nhóm dịch vụ → chủ đề. Set 2–4 có cả móng lẫn facial → không gắn.
const CAT_TOPIC = { hand: "nail", fixed: "nail", custom: "nail", tips: "nail", foot: "nail", care: "nail", addon: "nail", off: "nail", offonly: "nail", facial: "skin", special: "skin", mens: "skin", program: "skin" };
const ITEM_TOPIC = { "set.1": "nail" };

/**
 * Chủ đề khách đang hỏi: "nail" | "skin" | null (không rõ hoặc cả hai).
 * Dùng để /admin chia khách cho đúng nhân viên phụ trách; không ảnh hưởng câu bot trả lời.
 */
export function topicOf(a, items = [], cat = null) {
  const found = new Set();
  for (const id of items) {
    const t = ITEM_TOPIC[id] || (id.startsWith("set.") ? null : CAT_TOPIC[id.split(".")[0]]);
    if (t) found.add(t);
  }
  if (cat && CAT_TOPIC[cat]) found.add(CAT_TOPIC[cat]);
  if (has(a, "nailTopic")) found.add("nail");
  if (has(a, "skinTopic") || has(a, "facial")) found.add("skin");
  return found.size === 1 ? [...found][0] : null;
}

/**
 * @param {string} text câu khách gửi
 * @param {{now?: number}} [opts] now = thời điểm (ms) để xét hạn của đợt có thời hạn (làm mẫu nail); mặc định Date.now()
 * @returns {{intent: string, items: string[], cat: string|null, q: {price:boolean,duration:boolean,last:boolean}, a: object, flags: object}}
 */
export function route(text, opts = {}) {
  const res = routeIntent(text, opts);
  const fixedTopic = { consultNail: "nail", consultFacial: "skin", model: "nail" }[res.intent];
  res.topic = fixedTopic || topicOf(res.a, res.items, res.cat);
  return res;
}

function routeIntent(text, opts = {}) {
  const a = analyze(text);
  const q = { price: has(a, "price"), duration: has(a, "duration"), last: has(a, "last") };
  const flags = { off: has(a, "off"), foot: has(a, "foot"), custom: has(a, "custom"), tips: has(a, "tips") };
  const r = (intent, extra = {}) => ({ intent, items: [], cat: null, q, a, flags, ...extra });

  if (!a.flat.trim()) return r("empty");
  if (has(a, "resume")) return r("resume");
  const strong = hasAny(a, W.handoffStrong);
  const lang = has(a, "language");
  // Xin gặp người thật, nhiều cách nói (handoff.js, 23/12/2026). "電話したい" / "gọi điện" → số điện thoại, trừ khi xin gặp nhân viên
  const ask = staffRequest(a, { lang: !!lang });
  const phone = asksPhone(a) && !has(a, "cancel") && !has(a, "late") && !has(a, "booking");
  if (ask === "who" && !has(a, "price") && !has(a, "duration")) return r("greeting");
  if (phone) return r("phone");
  if (ask === "staff") return r("handoff");
  // "nhân viên ơi, sơn gel bao nhiêu?" là gọi rồi hỏi giá → trả lời giá, không chuyển
  const calling = strong === "nhan vien" && / nhan vien oi /.test(a.flat) && (q.price || q.duration);
  // "có nhân viên nói tiếng Việt không?" là hỏi ngôn ngữ, không phải xin gặp nhân viên
  if (strong && !calling && !(lang && ["nhan vien", "tu van vien", "staff po"].includes(strong))) return r("handoff");
  if (a.flat.trim() === "tao" || a.flat.trim() === "tao po") return r("handoff");
  if (has(a, "deleteData")) return r("deleteData");
  if (lang) return r("language");
  if (has(a, "handoffWeak") && !calling && !has(a, "thanks") && (isShort(a, 14) || has(a, "handoffVerb"))) return r("handoff");
  if (has(a, "late")) return r("late");
  if (/ holiday (?:schedule|hours) /.test(a.flat)) return r("hours");
  if (has(a, "cancel")) return r("cancel");
  // 期間限定 ネイルモデル募集 (A10): chỉ trong hạn (campaign.js, hạn đọc từ menu-data.js). Đứng sau xin gặp nhân viên / hủy /
  // đến trễ / hỏi ngôn ngữ, trước giá – thời gian – còn chỗ (câu "のせ放題はいくら？" là hỏi đợt làm mẫu, không phải giá thường).
  // Sau hạn bỏ qua dòng này → định tuyến như trước.
  if (modelAsked(a) && modelActive(opts.now)) return r("model");
  // "1 lần là xong?" / mấy lần / chuẩn bị gì, kiêng gì (guide.js, 23/12/2026). Đứng trước bảng gói và bảng lông nam: câu hỏi là số lần,
  // không phải giá. Hỏi tiền, hỏi móng, đặt lịch, còn chỗ → định tuyến như trước.
  if (!asksMoney(a) && !has(a, "availStrong") && !has(a, "scope")) {
    const kind = asksOnce(a) || (has(a, "longevity") && (has(a, "light") || has(a, "facial"))) ? "once" : asksTips(a) ? "tips" : null;
    if (kind && !(kind === "tips" && has(a, "booking"))) {
      const hair = has(a, "light") || hairWord(a);
      const face = !hair && (has(a, "facial") || has(a, "skinTopic") || faceWord(a));
      const nail = !hair && !face && (has(a, "nailTopic") || has(a, "nail") || flags.off || flags.tips || flags.foot);
      if (!nail) return r(kind, { cat: hair ? "light" : face ? "facial" : null });
    }
  }
  // "年末年始は？" / "Tết có mở không": hỏi ngày mở cửa. Có nhắc móng, da, lông, giá, chỗ trống, đặt lịch → định tuyến như trước.
  if (has(a, "newYear") && !/ (?:happy|chuc|mung nam|maligayang|manigong) /.test(a.flat) && !/おめでとう|良いお年|よいお年/.test(a.raw) && !["nail", "nailTopic", "facial", "skinTopic", "light", "booking", "availStrong", "opening", "consult", "headspa"].some((k) => has(a, k)) && !asksMoney(a) && !q.duration && !flags.off && !flags.tips && !flags.foot && !flags.custom) return r("hours");
  if (has(a, "longevity")) return r("longevity");
  if (has(a, "repair")) return r("repair");
  if (has(a, "nailCondition")) return r("nailCondition");

  // Nam hỏi chăm sóc lông: bảng C4 riêng cho nam (giám đốc duyệt 21/12/2026), không lẫn sang nail nam
  if (has(a, "light") && has(a, "mens")) return r("lightMen");

  // Gói nhiều lần (6回 / 5回): trả điều kiện + giá gói; hỏi rõ プリヴェ thì vào bảng B3 bên dưới
  if (has(a, "multi") && !has(a, "course") && !has(a, "cancel")) return r("courseInfo");

  const items = findItems(a);
  const catId = items.length ? null : findCategory(a);

  if (has(a, "availStrong") || (has(a, "day") && has(a, "booking"))) return r("availability", { items });
  if (has(a, "headspa")) return r("headspa");
  if (has(a, "paragel")) return r("paragel");
  if (items.length && q.last) return r("lastStart", { items });
  if (has(a, "booking") && !q.price && !q.duration) return r("booking", { items, cat: catId });
  if (has(a, "opening") && !items.length) return r("opening");
  if (items.length) return r("service", { items });
  // "相談…いくら？" là hỏi giá → trả bảng giá (chủ đề vẫn được ghi), không chuyển sang tư vấn với nhân viên
  if (has(a, "consult") && !q.price && !q.duration) {
    const fa = has(a, "facial") || has(a, "skinTopic");
    const na = has(a, "nail") || has(a, "nailTopic") || flags.tips || flags.foot || flags.custom;
    if (fa && na) return r("consult");
    if (fa) return r("consultFacial");
    if (na) return r("consultNail");
    return r("consult");
  }
  if (flags.off && !catId) return r("off");
  if (catId) return r("category", { cat: catId });
  if (has(a, "access")) return r("access");
  if (has(a, "parking")) return r("parking");
  if (has(a, "payment")) return r("payment");
  if (has(a, "hours") || q.last) return r("hours");
  if (has(a, "menu") || (has(a, "nail") && (q.price || q.duration)) || q.price) return r("menu");
  if (has(a, "thanks") && isShort(a, 30)) return r("thanks");
  // Không hỏi gì bot trả lời được, nhưng gọi người / bực vì bot không hiểu / hỏi về nhân viên → người thật trả lời
  if (ask === "maybe") return r("handoff");
  if (/問い?合わ?せ/.test(a.raw)) return r("consult");
  if (has(a, "ack") && isShort(a, 12)) return r("thanks");
  if (has(a, "greeting") && isShort(a, 30)) return r("greeting");
  return r("unknown");
}

// Dùng cho test: kiểm mọi từ khóa có dạng hợp lệ.
export const _keywords = W;
export { matchOne };
