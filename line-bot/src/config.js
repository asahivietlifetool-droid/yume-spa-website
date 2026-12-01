// Đọc cấu hình từ biến môi trường của Worker (wrangler.toml [vars] + secrets). Mặc định an toàn: không AI.
const num = (v, d) => (v === undefined || v === "" || Number.isNaN(Number(v)) ? d : Number(v));
const bool = (v, d) => (v === undefined || v === "" ? d : ["1", "true", "yes", "on"].includes(String(v).toLowerCase()));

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
    aiTimeoutMs: num(env.AI_TIMEOUT_MS, 15000),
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
