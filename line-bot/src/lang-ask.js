// Khách hỏi "nói được tiếng … không?" (giám đốc 2/12): "Nếu khách có hỏi là nói được tiếng ... hay tương tự vậy
// thì tự động chuyển ngôn ngữ để đáp." → nhận ra ngôn ngữ được hỏi; nếu thuộc 4 tiếng (ja/vi/en/tl) thì bot đổi
// ngôn ngữ cuộc trò chuyện sang tiếng đó và nhớ cho các tin sau; tiếng khác → trả lời lịch sự là tiệm hỗ trợ 4 tiếng.
// Không gọi AI. Chịu được viết không dấu, sai chính tả nhẹ ("spek englis", "noi tieng viet dc ko", "marunong ba kau mag tagalog").
import { analyze, editDistance } from "./text.js";

// Tên ngôn ngữ. latin = dạng đã bỏ dấu, chữ thường (một hoặc nhiều từ); fuzzy = chấp nhận sai 1–2 ký tự; ja = dạng katakana/kanji.
const SUPPORTED = {
  ja: { latin: ["japanese", "japan", "nihongo", "hapon", "tieng nhat", "tieng nhat ban"], fuzzy: ["japanese", "nihongo"], ja: ["日本語", "ニホンゴ"] },
  vi: { latin: ["vietnamese", "vietnam", "viet nam", "tieng viet", "betonamugo"], fuzzy: ["vietnamese"], ja: ["ベトナム語", "ベトナムゴ", "ベトナム"] },
  en: { latin: ["english", "eigo", "ingles", "inglis", "tieng anh"], fuzzy: ["english"], ja: ["英語", "エイゴ"] },
  tl: { latin: ["tagalog", "filipino", "pilipino", "tieng tagalog", "tieng philippines", "tieng philippin", "tieng phi", "tagarogugo"], fuzzy: ["tagalog", "filipino"], ja: ["タガログ語", "タガログ", "フィリピン語", "フィリピノ語"] },
};
// Tiếng tiệm không hỗ trợ (để trả lời lịch sự, không đổi ngôn ngữ). native = tên viết bằng chữ của chính tiếng đó.
const OTHER = {
  ko: { latin: ["korean", "tieng han", "tieng han quoc", "kankokugo"], ja: ["韓国語", "カンコクゴ", "ハングル"], native: ["한국어", "한국말"] },
  zh: { latin: ["chinese", "mandarin", "cantonese", "tieng trung", "tieng trung quoc", "tieng hoa", "chugokugo"], ja: ["中国語", "チュウゴクゴ", "広東語"], native: ["中文", "汉语", "漢語", "普通话", "普通話", "广东话", "廣東話"] },
  th: { latin: ["thai", "tieng thai"], ja: ["タイ語"], native: ["ภาษาไทย"] },
  es: { latin: ["spanish", "espanol", "tieng tay ban nha"], ja: ["スペイン語"], native: [] },
  fr: { latin: ["french", "francais", "tieng phap"], ja: ["フランス語"], native: [] },
  pt: { latin: ["portuguese", "portugues", "tieng bo dao nha"], ja: ["ポルトガル語"], native: [] },
  id: { latin: ["indonesian", "bahasa indonesia", "tieng indonesia", "tieng indo"], ja: ["インドネシア語"], native: [] },
  ne: { latin: ["nepali", "nepalese", "tieng nepal"], ja: ["ネパール語"], native: [] },
  hi: { latin: ["hindi", "tieng hindi"], ja: ["ヒンディー語", "ヒンディ語"], native: [] },
  ru: { latin: ["russian", "tieng nga"], ja: ["ロシア語"], native: ["русский"] },
  my: { latin: ["burmese", "myanmar", "tieng myanmar", "tieng mien dien"], ja: ["ミャンマー語", "ビルマ語"], native: [] },
  de: { latin: ["german", "deutsch", "tieng duc"], ja: ["ドイツ語"], native: [] },
  bisaya: { latin: ["bisaya", "binisaya", "cebuano", "visaya", "ilocano", "ilokano"], ja: ["セブアノ語"], native: [] },
};
export const OTHER_LANGS = Object.keys(OTHER);

// Động từ "nói / biết / hiểu / dùng / trả lời" (đứng gần tên ngôn ngữ, ≤ 4 từ) = câu hỏi rõ ràng, câu dài cũng nhận.
const VERBS = new Set(
  ("speak speaks speaking spoken spek speek spik speack speeking talk talking understand understands undestand understnd understant know knows reply respond answer write chat communicate use switch change " +
    "noi biet hieu ranh dung xai nhan rep tra loi viet chat giao tiep chuyen doi " +
    "marunong nagsasalita magsalita nakakapagsalita salita nakakaintindi naiintindihan intindi maintindihan sumagot sagutin sagot mag gamit gamitin gumamit " +
    "hanase hanasemasu hanaseru hanashi hanasu daijoubu daijobu dekimasu dekiru taiou wakaru wakarimasu " +
    "habla hablan hablas hablar fala falam falar parle parlez parler sprechen sprichst spricht").split(" ")
);
// Phủ định đứng trước động từ ("I can't speak Japanese", "không biết tiếng Nhật", "hindi ako marunong")
const NEG = new Set("cant cannot dont doesnt not no never khong ko k chua hindi".split(" "));
// Câu ngắn chỉ gồm tên ngôn ngữ + các từ này ("English please", "Tiếng Anh được không?", "Tagalog po") cũng là hỏi / xin đổi.
const WEAK = new Set(
  ("please pls plz ok okay oke fine possible available alright only in sa bang duoc dc khong ko k kh khg hok hong nha nhe di thoi co " +
    "pwede puwede pede lang ba onegai de " +
    "you u can could i we is are there a an the to me us with any by ka desu po opo kayo ninyo nyo ako ban minh em chi oi hi hello xin chao sorry " +
    "speaker speakers").split(" ")
);
// Tên ngôn ngữ đứng trước các từ này là tính từ ("Japanese nail", "Korean style", "English menu") → không phải hỏi ngôn ngữ.
const ADJ_NOUN = new Set("nail nails style styles design designs art arts gel manicure pedicure menu menus price prices tip tips french".split(" "));
// Tên trùng thuật ngữ nail / từ khác: chỉ nhận khi có động từ ("Do you speak French?" ≠ "French?" = kiểu フレンチ;
// "mang thai" = có bầu ≠ tiếng Thái; "hindi" = "không" trong tiếng Tagalog ≠ tiếng Hindi).
const STRONG_ONLY = new Set(["french", "thai", "japan", "vietnam", "hapon", "hindi"]);
const NOT_AFTER = { thai: new Set(["mang", "co", "dang"]) };
// Tiếng Nhật: tên ngôn ngữ + (trợ từ) + động từ. Không nhận "日本語のメニュー…" (có の).
const JA_PARTICLE = "(?:ハ|ガ|モ|デ|ヲ|デモ|ッテ)?";
const JA_VERB = "(?:話|ハナ|喋|シャベ|通ジ|ツウジ|対応|タイオウ|使|ツカ|大丈夫|ダイジョウブ|出来|デキ|可能|カノウ|分カ|ワカ|判|イケ|オ願|オネガ|願イ|返信|ヘンシン|案内|アンナイ|ok|オーケー|イイ|ヨイ|ヨロシ)";
const JA_REST_OK = /^(?:デ|デモ|ハ|ガ|モ|ok|オーケー|オネガイ|オ願イ|シマス|デス|カ|ネ|ヨ|イイ|ダイジョウブ|大丈夫)*$/;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const ENTRIES = [
  ...Object.entries(SUPPORTED).map(([k, v]) => ({ key: k, supported: true, ...v })),
  ...Object.entries(OTHER).map(([k, v]) => ({ key: k, supported: false, fuzzy: [], ...v })),
];
const fuzzyMax = (w) => (w.length >= 9 ? 2 : 1);

/** Vị trí các tên ngôn ngữ trong dãy từ Latin: [{key, supported, i, j}] (từ i tới j-1). */
function latinNames(tokens) {
  const found = [];
  const used = new Array(tokens.length).fill(false);
  // Tên nhiều chữ trước (tieng viet, bahasa indonesia), rồi tên một chữ, cuối cùng sai chính tả
  const all = ENTRIES.flatMap((e) => e.latin.map((n) => ({ e, words: n.split(" ") }))).sort((a, b) => b.words.length - a.words.length);
  for (const { e, words } of all) {
    for (let i = 0; i + words.length <= tokens.length; i++) {
      if (words.every((w, k) => tokens[i + k] === w && !used[i + k])) {
        for (let k = 0; k < words.length; k++) used[i + k] = true;
        found.push({ key: e.key, supported: e.supported, i, j: i + words.length });
      }
    }
  }
  for (let i = 0; i < tokens.length; i++) {
    const w = tokens[i];
    if (used[i] || w.length < 5) continue;
    for (const e of ENTRIES) {
      if (e.fuzzy.some((n) => editDistance(w, n, 2) <= fuzzyMax(n))) {
        used[i] = true;
        found.push({ key: e.key, supported: e.supported, i, j: i + 1 });
        break;
      }
    }
  }
  return { found: found.sort((a, b) => a.i - b.i), used };
}

/**
 * Khách có hỏi / xin dùng một ngôn ngữ không.
 * @returns {null | {lang: string|null, other: string|null}}
 *   lang = ja/vi/en/tl (đổi sang tiếng này); other = mã tiếng không hỗ trợ (vd. "ko") khi khách chỉ hỏi tiếng đó.
 */
export function askedLanguage(text) {
  const a = analyze(text);
  const hits = []; // {key, supported, pos}

  // --- Chữ Latin (Anh, Việt không dấu, Tagalog, romaji) ---
  const tokens = a.flat.trim().split(" ").filter(Boolean);
  const { found, used } = latinNames(tokens);
  if (found.length) {
    const others = tokens.filter((_, i) => !used[i]);
    const short = tokens.length <= 7 && others.every((w) => WEAK.has(w) || VERBS.has(w) || NEG.has(w));
    for (const f of found) {
      const name = tokens.slice(f.i, f.j).join(" ");
      if (ADJ_NOUN.has(tokens[f.j])) continue;
      if (NOT_AFTER[name]?.has(tokens[f.i - 1])) continue;
      let strong = false;
      let neg = false;
      for (let k = Math.max(0, f.i - 4); k < Math.min(tokens.length, f.j + 2); k++) {
        if (used[k] || !VERBS.has(tokens[k])) continue;
        // "I don't speak Japanese" / "không biết tiếng Nhật" / "hindi ako marunong mag-English": động từ bị phủ định
        // → khách kể, không phải xin dùng tiếng đó (kể cả câu ngắn)
        const negated = k < f.i && tokens.slice(Math.max(0, k - 3), k).some((w) => NEG.has(w));
        if (negated) neg = true;
        else strong = true;
      }
      if (neg) strong = false;
      if (strong || (short && !neg && !STRONG_ONLY.has(name))) hits.push({ key: f.key, supported: f.supported, pos: f.i });
    }
  }

  // --- Chữ Nhật (so trên dạng katakana) ---
  const kana = a.kana.replace(/[?？!！。、,.~〜「」『』()（）\s]/g, "");
  if (/[぀-ヿ一-龯]/.test(kana)) {
    for (const e of ENTRIES) {
      for (const n of e.ja) {
        const idx = kana.indexOf(n);
        if (idx < 0) continue;
        const after = kana.slice(idx + n.length);
        const strong = new RegExp(`^${JA_PARTICLE}${JA_VERB}`).test(after);
        // "日本語わかりません" (khẳng định không hiểu) ≠ hỏi; "話せませんか" vẫn là hỏi
        const negative = strong && /(?:マセン|ナイ)/.test(after) && !/カ$/.test(after);
        const rest = kana.replace(n, "");
        if ((strong && !negative) || JA_REST_OK.test(rest)) {
          hits.push({ key: e.key, supported: e.supported, pos: 100 + idx });
          break;
        }
      }
    }
  }

  // --- Tên viết bằng chữ của chính tiếng đó (한국어, 中文, ภาษาไทย…) ---
  for (const e of ENTRIES) for (const n of e.native || []) if (a.raw.includes(n.toLowerCase())) hits.push({ key: e.key, supported: false, pos: 200, native: true });

  if (!hits.length) return null;
  const sup = hits.filter((h) => h.supported).sort((x, y) => x.pos - y.pos);
  if (sup.length) return { lang: sup[0].key, other: null, all: [...new Set(sup.map((h) => h.key))] };
  // native = khách viết bằng chữ của tiếng đó (한국어…) → trả lời bằng tiếng Anh
  return { lang: null, other: hits[0].key, all: [hits[0].key], native: !!hits[0].native };
}
