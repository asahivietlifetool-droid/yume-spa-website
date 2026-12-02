// Đọc cấu hình từ biến môi trường của Worker (wrangler.toml [vars] + secrets). Mặc định an toàn: không AI.
const num = (v, d) => (v === undefined || v === "" || Number.isNaN(Number(v)) ? d : Number(v));
const bool = (v, d) => (v === undefined || v === "" ? d : ["1", "true", "yes", "on"].includes(String(v).toLowerCase()));

export const ALL_TOPICS = ["nail", "skin"];
export const ALL_LANGS = ["ja", "vi", "en", "tl"];
const TOPIC_WORDS = { nail: "nail", nails: "nail", mong: "nail", "móng": "nail", "ネイル": "nail", skin: "skin", facial: "skin", da: "skin", "肌": "skin", "フェイシャル": "skin" };
const LANG_WORDS = { ja: "ja", jp: "ja", vi: "vi", vn: "vi", en: "en", tl: "tl", fil: "tl" };

/**
 * Tài khoản nhân viên cho /admin (secret ADMIN_USERS), mỗi người một mục, cách nhau bằng dấu phẩy:
 *   ten:matkhau[:kynang]   vd. "lan:Xk29fPq7Lm3a:nail+vi+ja,minh:Rt8wQz4nB6yc:skin+ja+en,quanly:Pa5sV9eT2kLm"
 * Kỹ năng (không bắt buộc): chủ đề nail / skin và ngôn ngữ ja / vi / en / tl, nối bằng "+".
 * Không ghi chủ đề → mọi chủ đề; không ghi ngôn ngữ → mọi ngôn ngữ; "all" → tất cả.
 * Mật khẩu ≥ 12 ký tự, không chứa ":" hay ",". Nhân viên chỉ nhận/trả/giao khách; ADMIN_TOKEN (chủ) mới đổi chế độ toàn bộ và xóa dữ liệu.
 * @returns {{users: {name, token, topics: string[], langs: string[]}[], warnings: string[]}}
 */
export function parseUsers(s) {
  const users = [];
  const warnings = [];
  for (const part of String(s || "").split(/[,;\n]+/)) {
    if (!part.trim()) continue;
    const f = part.split(":").map((x) => x.trim());
    const name = (f[0] || "").toLowerCase();
    const token = f[1] || "";
    if (!/^[a-z0-9_-]{1,20}$/.test(name) || name === "owner") {
      warnings.push(`Tên không hợp lệ: "${name.slice(0, 20)}" (chỉ a-z, 0-9, _ -, tối đa 20 ký tự, không dùng "owner")`);
      continue;
    }
    if (token.length < 12) {
      warnings.push(`${name}: mật khẩu ngắn hơn 12 ký tự → bỏ qua`);
      continue;
    }
    if (users.some((u) => u.name === name)) {
      warnings.push(`${name}: trùng tên → chỉ dùng mục đầu`);
      continue;
    }
    const topics = new Set();
    const langs = new Set();
    let all = false;
    for (const w of f.slice(2).join("+").toLowerCase().split(/[+\s/|]+/).filter(Boolean)) {
      if (w === "all" || w === "*") all = true;
      else if (TOPIC_WORDS[w]) topics.add(TOPIC_WORDS[w]);
      else if (LANG_WORDS[w]) langs.add(LANG_WORDS[w]);
      else warnings.push(`${name}: không hiểu kỹ năng "${w}" (dùng nail, skin, ja, vi, en, tl, all)`);
    }
    users.push({
      name,
      token,
      topics: all || !topics.size ? [...ALL_TOPICS] : ALL_TOPICS.filter((t) => topics.has(t)),
      langs: all || !langs.size ? [...ALL_LANGS] : ALL_LANGS.filter((l) => langs.has(l)),
    });
  }
  return { users, warnings };
}

export function readConfig(env = {}) {
  let richMenuIds = {};
  try {
    richMenuIds = env.RICHMENU_IDS ? JSON.parse(env.RICHMENU_IDS) : {};
  } catch {
    richMenuIds = {};
  }
  let bookingUrl = null;
  if (env.BOOKING_URL) {
    const u = String(env.BOOKING_URL);
    bookingUrl = { ja: u, vi: u, en: u, tl: u };
  }
  return {
    channelSecret: env.LINE_CHANNEL_SECRET || "",
    accessToken: env.LINE_CHANNEL_ACCESS_TOKEN || "",
    adminToken: env.ADMIN_TOKEN || "",
    logSalt: env.LOG_SALT || "yume",
    anthropicKey: env.ANTHROPIC_API_KEY || "",
    // off: không trả lời gì (nhân viên chat tay hết) · faq: chỉ câu trả lời cố định · ai: cố định + AI cho câu lạ
    botMode: ["off", "faq", "ai"].includes(env.BOT_MODE) ? env.BOT_MODE : "faq",
    aiProvider: env.AI_PROVIDER || "none",
    // Giám đốc 1/12: "nhỉnh hơn Haiku chút, tháng tầm ¥1,000" → Sonnet 5.5, không suy nghĩ mở rộng, câu ngắn
    aiModel: env.AI_MODEL || "claude-sonnet-5-5",
    aiEffort: ["low", "medium", "high"].includes(env.AI_EFFORT) ? env.AI_EFFORT : "low",
    aiThinking: env.AI_THINKING === "adaptive" ? "adaptive" : "off",
    aiMaxTokens: num(env.AI_MAX_TOKENS, 600),
    aiCache: ["5m", "1h", "off"].includes(env.AI_CACHE) ? env.AI_CACHE : "5m",
    // Kẹp ≤ 25 giây: reply token LINE chỉ dùng được trong khoảng 1 phút (ChatGPT rà soát 1/12)
    aiTimeoutMs: Math.min(num(env.AI_TIMEOUT_MS, 15000), 25000),
    // Quyền riêng tư (ChatGPT rà soát 1/12): AI chỉ chạy với khách đã đồng ý; chưa có trang chính sách thì AI không chạy
    aiConsent: env.AI_CONSENT === "off" ? "off" : "required",
    aiConsentVersion: env.AI_CONSENT_VERSION || "2026-12-v1",
    privacyUrl: env.PRIVACY_URL || "",
    // Trần chi tiêu tính bằng yên (cộng dồn theo usage thật của từng lần gọi, quy đổi theo AI_USD_JPY)
    usdJpy: num(env.AI_USD_JPY, 160),
    aiMonthlyJpy: num(env.AI_MONTHLY_BUDGET_JPY, 1000),
    aiDailyJpy: num(env.AI_DAILY_BUDGET_JPY, 80),
    // Trần số lần (lớp chặn phụ)
    aiDaily: num(env.AI_DAILY_LIMIT, 100),
    aiMonthly: num(env.AI_MONTHLY_LIMIT, 2000),
    aiPerUserDaily: num(env.AI_PER_USER_DAILY, 15),
    ratePerMinute: num(env.RATE_PER_MINUTE, 8),
    ratePerHour: num(env.RATE_PER_HOUR, 40),
    handoffAutoResumeHours: num(env.HANDOFF_AUTO_RESUME_HOURS, 0),
    // request = nút của khách chỉ gửi yêu cầu, nhân viên bật lại ở /admin (mặc định) · direct = khách tự bật lại
    customerResume: env.CUSTOMER_RESUME === "direct" ? "direct" : "request",
    // Cảnh báo đỏ ở /admin khi khách chờ nhân viên quá N phút trong giờ mở cửa
    waitAlertMin: num(env.HANDOFF_ALERT_MIN, 15),
    // /admin › 返信テンプレ (giám đốc 2/12): copy = nhân viên chép câu mẫu rồi dán vào chat LINE (miễn phí, mặc định)
    // · push = thêm nút gửi thẳng cho khách qua Push API (mỗi bong bóng tính vào hạn mức tin của gói LINE, gói miễn phí 200 tin/tháng)
    adminSend: env.ADMIN_SEND === "push" ? "push" : "copy",
    ...(() => {
      const p = parseUsers(env.ADMIN_USERS);
      return { adminUsers: p.users, adminUserWarnings: p.warnings };
    })(),
    contextTurns: num(env.CONTEXT_TURNS, 2),
    contextTtlMin: num(env.CONTEXT_TTL_MIN, 30),
    retentionDays: num(env.DATA_RETENTION_DAYS, 30),
    followGreeting: bool(env.FOLLOW_GREETING, false),
    richMenuPerLanguage: bool(env.RICHMENU_PER_LANGUAGE, false),
    richMenuIds,
    bookingUrl,
    logLevel: env.LOG_LEVEL || "info",
  };
}
