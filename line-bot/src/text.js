// Chuẩn hóa chữ để so khớp từ khóa (chịu được viết sai chính tả, không dấu, nửa/toàn độ rộng, hiragana/katakana).

/** Bỏ dấu tiếng Việt (chỉ dấu Latin U+0300–U+036F; dấu ゛゜ của tiếng Nhật không bị ảnh hưởng) và đ→d. */
export function stripLatinMarks(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC").replace(/đ/g, "d").replace(/Đ/g, "D");
}

/** Hiragana → katakana để so khớp ワンカラー = わんからー. */
export function hiraToKata(s) {
  return s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

/**
 * Trả về các dạng chuẩn hóa của câu khách:
 *  - raw: NFKC + chữ thường
 *  - flat: bỏ dấu Latin, bỏ dấu câu, gộp khoảng trắng, có khoảng trắng hai đầu (để so khớp nguyên từ)
 *  - kana: dạng katakana (để so khớp tiếng Nhật)
 *  - tokens: các từ Latin
 */
export function analyze(input) {
  const raw = String(input ?? "").normalize("NFKC").toLowerCase();
  const noMarks = stripLatinMarks(raw);
  const flatCore = noMarks
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9぀-ヿ一-龯々ー¥]+/g, " ")
    .replace(/([a-z0-9]+)/g, " $1 ") // "定額premiumは" → "定額 premium は" (chữ Latin xen tiếng Nhật không có dấu cách)
    .replace(/\s+/g, " ")
    .trim();
  const flat = ` ${flatCore} `;
  const kana = hiraToKata(raw).replace(/\s+/g, "");
  const tokens = flatCore.split(" ").filter((t) => /^[a-z0-9]+$/.test(t));
  return { input: String(input ?? ""), raw, flat, kana, tokens };
}

/** Khoảng cách sửa (Damerau–Levenshtein, có hoán vị kề) – dừng sớm khi vượt max. */
export function editDistance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

const JA_RE = /[぀-ヿ一-龯]/;

// Từ thông dụng: chỉ so khớp chính xác, không "đoán sai chính tả" (tránh "there" bị hiểu thành "where").
const COMMON = new Set(
  "there where here these those their them they then than that what when which while with would could should about after again other where whose think thank thing things times hours house horse color colour nails staff menu price prices place please today later great small large make made come came some same time take taken takes given since still every never ever ready really maybe sure open opens close closed booking".split(" ")
);
const fuzzyOk = (t) => t.length >= 4 && !COMMON.has(t);

/**
 * Câu khách có chứa một trong các từ khóa không.
 * - Từ khóa tiếng Nhật: so trên dạng katakana (bỏ khoảng trắng).
 * - Từ khóa Latin nhiều chữ: so chuỗi con trên `flat` (đã bỏ dấu).
 * - Từ khóa Latin một chữ: so nguyên từ; từ ≥5 ký tự chấp nhận sai 1 ký tự, ≥9 ký tự sai 2 ký tự.
 */
export function hasAny(a, list) {
  for (const k of list) {
    if (matchOne(a, k)) return k;
  }
  return null;
}

export function matchOne(a, k) {
  if (k instanceof RegExp) return k.test(a.raw) || k.test(a.flat);
  if (JA_RE.test(k)) return a.kana.includes(hiraToKata(k.normalize("NFKC").toLowerCase()).replace(/\s+/g, ""));
  const key = stripLatinMarks(k.normalize("NFKC").toLowerCase());
  if (key.includes(" ") || /[^a-z0-9]/.test(key)) {
    const words = key.replace(/[^a-z0-9¥]+/g, " ").trim();
    if (a.flat.includes(` ${words} `)) return true;
    // Cụm nhiều từ: cho phép mỗi từ ≥5 ký tự sai 1 ký tự ("one colur" = "one colour")
    const parts = words.split(" ");
    if (parts.length < 2 || !parts.every((p) => /^[a-z0-9]+$/.test(p))) return false;
    for (let i = 0; i + parts.length <= a.tokens.length; i++) {
      if (parts.every((p, j) => {
        const t = a.tokens[i + j];
        return t === p || (p.length >= 5 && fuzzyOk(t) && editDistance(t, p, 1) <= 1);
      })) return true;
    }
    return false;
  }
  if (a.flat.includes(` ${key} `)) return true;
  if (key.length >= 5) {
    const max = key.length >= 9 ? 2 : 1;
    return a.tokens.some((t) => fuzzyOk(t) && editDistance(t, key, max) <= max);
  }
  return false;
}

/** Bỏ emoji, biểu tượng trang trí (giám đốc: chữ cho khách không dùng icon). */
const PICTO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}☀-➿⬀-⯿★☆♪♫♡♥]/gu;
export function stripPictographs(s) {
  return s.replace(PICTO, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ").trim();
}
export function hasPictograph(s) {
  PICTO.lastIndex = 0;
  const r = PICTO.test(s);
  PICTO.lastIndex = 0;
  return r;
}
