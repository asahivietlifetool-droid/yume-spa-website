// Nhận diện ngôn ngữ khách viết: ja / vi / en / tl.
// Không gọi AI: chấm điểm theo chữ viết (kana/kanji, dấu tiếng Việt) và từ chức năng thường gặp.
// Câu quá ngắn / mơ hồ ("ok", "?", số) → giữ ngôn ngữ đang dùng.
import { stripLatinMarks } from "./text.js";

const VI_DIACRITIC = /[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/;

const VI_WORDS = new Set(
  "bao nhieu khong ko lam mong son nhu nao minh chi oi dat lich gio dau toi nhan vien cua tiem duoc voi mau mot noi thao chan gi vay nha nhe a ah em anh biet muon can hoi giup xin chao cam on dia chi gia tien may ngay mai hom nay roi chua co the cho xem nhung ban".split(" ")
);
// Từ ngắn dễ trùng tiếng khác → điểm thấp
const VI_WEAK = new Set(["a", "co", "the", "cho", "may", "ban", "em", "anh", "ah", "roi", "gia", "nhung", "xem"]);

const TL_STRONG = new Set(
  "po opo ang mga magkano saan kailan paano pwede puwede salamat gusto kayo ninyo nyo ilang gaano katagal presyo kuko tao kausap kausapin makausap magpa magpabook meron wala kumusta magandang umaga hapon gabi naman yung ito iyan ano lang ba ako ko hindi oo sa ng na din rin natin namin bayad sarado oras bukas paa mukha pahaba tanggal alisin kulay isang".split(
    " "
  )
);
const TL_WEAK = new Set(["sa", "na", "ng", "ba", "ko", "din", "rin", "ano", "ito", "oras", "lang"]);

const EN_FUNC = new Set(
  "the is are how much what where when can could would i you do does to for with please much many long take want my your there have it its of and or in on at this that we they me need any about which who".split(
    " "
  )
);
const EN_DOMAIN = new Set(
  "price prices cost nail nails colour color gel book booking open hours time staff human available address removal extension extensions design french magnet facial menu thanks thank hello hi".split(
    " "
  )
);

export function scoreLanguages(text) {
  const t = String(text ?? "").normalize("NFKC");
  const hira = (t.match(/[぀-ゟ]/g) || []).length;
  const kata = (t.match(/[゠-ヿ]/g) || []).length;
  const kanji = (t.match(/[一-龯]/g) || []).length;
  const lower = t.toLowerCase();
  const rawWords = lower.match(/[a-zà-ỹđ']+/g) || [];
  let vi = 0,
    tl = 0,
    en = 0;
  for (const w of rawWords) {
    if (VI_DIACRITIC.test(w)) {
      vi += 3;
      continue;
    }
    const f = stripLatinMarks(w).replace(/'/g, "");
    if (VI_WORDS.has(f)) vi += VI_WEAK.has(f) ? 0.5 : 1.5;
    if (TL_STRONG.has(f)) tl += TL_WEAK.has(f) ? 0.75 : 2;
    if (EN_FUNC.has(f)) en += 1.5;
    else if (EN_DOMAIN.has(f)) en += 0.75;
  }
  const latinScore = vi + tl + en;
  // Hiragana = ngữ pháp tiếng Nhật. Katakana/kanji đứng một mình (tên dịch vụ) chỉ tính khi không có câu Latin.
  let ja = hira * 2 + kanji * 1.5;
  if (latinScore < 2) ja += kata;
  return { ja, vi, en, tl };
}

/**
 * @param {string} text
 * @param {string|null} current ngôn ngữ đang dùng (hoặc từ hồ sơ LINE)
 * @returns {{lang: string, confident: boolean, scores: object}}
 */
export function detectLang(text, current = null) {
  const scores = scoreLanguages(text);
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [bestLang, best] = ranked[0];
  const second = ranked[1][1];
  const confident = best >= 2 && best >= second * 1.25;
  if (confident) return { lang: bestLang, confident, scores };
  return { lang: current || (best > 0 ? bestLang : "ja"), confident: false, scores };
}

/** Mã ngôn ngữ trong hồ sơ LINE (vd. "ja", "vi", "en", "fil") → ngôn ngữ bot hỗ trợ. */
export function fromProfileLanguage(code) {
  const c = String(code || "").toLowerCase();
  if (c.startsWith("ja")) return "ja";
  if (c.startsWith("vi")) return "vi";
  if (c.startsWith("tl") || c.startsWith("fil")) return "tl";
  if (c) return "en";
  return null;
}
