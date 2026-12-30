// Điều phối một sự kiện webhook: chống trùng → chống spam → HUMAN_HANDOFF → định tuyến → (AI) → trả lời.
import { A, QR_LABELS, aiMessage, withClosedNote, withDisclosure, isStaffTemplate, hasShortNote } from "./answers.js";
import { KB } from "./kb-data.js";
import { route } from "./intents.js";
import { detectLang, clearLang, fromProfileLanguage } from "./lang.js";
import { askedLanguage } from "./lang-ask.js";
import { sensitiveKind, validateAiReply } from "./safety.js";
import { estimateUsd, worstCaseUsd, withTimeout } from "./ai.js";
import { sha256Hex } from "./line-api.js";
import { analyze } from "./text.js";
import { matchButton, BUTTON_INTENT, TOPIC_OF_INTENT, BUTTON_FLATS } from "./consult.js";

const MIN = 60_000;
// Ngôn ngữ khách tự chọn (nút) hoặc tự hỏi ("nói được tiếng … không?") → nhớ, câu mơ hồ không làm đổi.
const STICKY = new Set(["pick", "ask"]);

// Chữ cố định của nút (rich menu giai đoạn A, nút trả lời nhanh) – không dùng để đoán ngôn ngữ khách.
const BUTTON_TEXTS = new Set([
  ...[
    ...Object.values(QR_LABELS).flatMap((q) => Object.values(q.label)),
    "メニュー・料金", "WEB予約", "アクセス", "営業時間", "ネイル・フェイシャル相談", "スタッフに相談",
  ].map((s) => analyze(s).flat.trim()),
  ...BUTTON_FLATS,
]);

const POSTBACK_INTENT = {
  menu: "menu", book: "booking", access: "access", hours: "hours", handoff: "handoff", resume: "resume",
  nail: "consultNail", facial: "consultFacial", consult: "consult", opening: "opening", off: "off", cat: "category",
  aic: "aiConsent", note: "note", availreq: "availCheck", courses: "courseInfo",
  once: "once", tips: "tips",
};
// Nhóm hợp lệ cho nút postback a=cat&c=… (bảng nhóm trong chat, YUME-LINE-UX-01)
const CAT_IDS = new Set(KB.cats.map((c) => c.id));
// Chưa hiểu 2 lần liên tiếp trong khoảng này → tự chuyển nhân viên (chốt với ChatGPT 3/12)
const MISS_WINDOW = 10 * MIN;

const FOLLOW_UP_WINDOW = 30 * MIN;
const PENDING_Q_TTL = 10 * MIN;
// Reply token LINE dùng được khoảng 1 phút → sự kiện cũ hơn mức này không gọi AI (tốn tiền mà có thể không gửi được)
const STALE_EVENT_MS = 45_000;

export async function handleEvent(ev, deps) {
  const { cfg, store, line, now = Date.now, log = () => {} } = deps;
  const t0 = now();
  const userId = ev.source?.type === "user" ? ev.source.userId : null;
  const uh = userId ? (await sha256Hex(cfg.logSalt + userId)).slice(0, 10) : null;
  const L = (o) => log({ u: uh, ev: ev.type, ...o, ms: now() - t0 });

  if (!userId) return L({ skip: "not_user" });

  const b = await store.begin({
    eventId: ev.webhookEventId,
    userId,
    now: t0,
    perMinute: cfg.ratePerMinute,
    perHour: cfg.ratePerHour,
    retentionDays: cfg.retentionDays,
  });
  if (b.duplicate) return L({ skip: "duplicate", redelivery: !!ev.deliveryContext?.isRedelivery });

  if (ev.type === "unfollow") {
    await store.deleteUser({ userId });
    return L({ action: "deleted_on_unfollow" });
  }

  const botMode = b.global?.botMode || cfg.botMode;
  if (botMode === "off") return L({ skip: "bot_off" });

  let user = b.user;
  const patch = {};

  // --- Ngôn ngữ ---
  let profileLang = null;
  if (!user.lang && line && cfg.accessToken) {
    try {
      profileLang = fromProfileLanguage(await line.profileLanguage(userId));
    } catch {
      profileLang = null;
    }
  }
  // Thứ tự ưu tiên (giám đốc 1/12 + 2/12):
  //   khách bấm chọn ngôn ngữ / hỏi "nói được tiếng … không?" (nhớ cho các tin sau)
  //   > câu khách viết (khách nhắn tiếng nào trả lời tiếng đó; đã chọn rồi thì chỉ câu viết RÕ RÀNG bằng tiếng khác mới đổi)
  //   > ngôn ngữ hồ sơ LINE > tiếng Nhật.
  const baseLang = user.lang || profileLang || "ja";
  let lang = baseLang;
  const text = ev.type === "message" && ev.message?.type === "text" ? String(ev.message.text || "").slice(0, 1000) : null;
  const btn = text !== null ? matchButton(text, t0) : null; // chữ của nút giai đoạn A (chọn ngôn ngữ / tư vấn / làm mẫu trong hạn)
  const ask = text !== null && !btn ? askedLanguage(text) : null; // "英語話せますか" / "Nói tiếng Việt được không?"…
  if (btn?.kind === "lang") {
    lang = btn.lang;
    patch.langSource = "pick";
  } else if (btn) {
    // Nút tư vấn có chữ của một ngôn ngữ → khách đang đọc ngôn ngữ đó (trừ khi khách đã tự chọn ngôn ngữ)
    if (!STICKY.has(user.langSource)) {
      lang = btn.lang;
      patch.langSource = "msg";
    }
  } else if (ask?.lang) {
    lang = ask.lang;
    patch.langSource = "ask";
  } else if (text && !BUTTON_TEXTS.has(analyze(text).flat.trim())) {
    if (STICKY.has(user.langSource) && user.lang) {
      // Đã chọn / đã hỏi → giữ cho câu mơ hồ ("ok", "Premium?", tên katakana); câu viết rõ ràng bằng tiếng khác = khách đổi
      const c = clearLang(text);
      if (c && c !== user.lang) {
        lang = c;
        patch.langSource = "msg";
      } else lang = user.lang;
    } else {
      const d = detectLang(text, user.lang || profileLang);
      lang = d.lang;
      if (d.confident) patch.langSource = "msg";
    }
  }
  if (lang !== user.lang || STICKY.has(patch.langSource)) Object.assign(patch, { lang, langAt: t0 });
  if (!user.lang && !patch.langSource) patch.langSource = profileLang ? "profile" : "default";
  // Hỏi một tiếng ngoài 4 tiếng: trả lời bằng tiếng khách đang viết (rõ ràng) / đang dùng, không thì tiếng Anh; không lưu.
  if (ask && !ask.lang) {
    const known = user.lang && user.langSource && user.langSource !== "default" ? user.lang : null;
    lang = ask.native ? "en" : clearLang(text) || known || "en";
  }

  const ctx = { lang, now: t0, code: user.code, bookingUrl: cfg.bookingUrl, flags: {}, items: [], cat: null, customerResume: cfg.customerResume, privacyUrl: cfg.privacyUrl };
  const send = async (messages, extra = {}) => {
    let out = text !== null ? withClosedNote(messages, ctx, text) : messages;
    const showDisclosure = !user.disclosedAt || t0 - user.disclosedAt > 30 * 24 * 60 * MIN;
    if (showDisclosure && out.length) {
      out = withDisclosure(out, lang);
      patch.disclosedAt = t0;
    }
    if (!out.length || !ev.replyToken) return L({ ...extra, sent: 0 });
    if (cfg.richMenuPerLanguage && cfg.richMenuIds?.[lang] && user.richLang !== lang) {
      const r = await line.linkRichMenu(userId, cfg.richMenuIds[lang]).catch(() => ({ ok: false }));
      if (r.ok) patch.richLang = lang;
    }
    const r = await line.reply(ev.replyToken, out).catch((e) => ({ ok: false, status: 0, error: String(e) }));
    return { reply: r.ok ? "ok" : `error_${r.status}`, ...(r.error ? { err: String(r.error).slice(0, 120) } : {}), ...extra };
  };
  const finish = async (result) => {
    // Câu khách hỏi gần nhất (menu, giờ mở cửa…) → /admin chọn sẵn câu mẫu này cho nhân viên
    if (result.intent && isStaffTemplate(result.intent) && result.intent !== user.lastIntent) patch.lastIntent = result.intent;
    // Khách hỏi câu khác bot trả lời được → đếm "chưa hiểu" lại từ đầu (ChatGPT 3/12: đổi chủ đề không tính là lỗi hiểu)
    if (user.unknownAt && !("unknownAt" in patch) && result.intent && !["unknown", "unknown_handoff"].includes(result.intent) && !result.skip) patch.unknownAt = null;
    if (Object.keys(patch).length) await store.updateUser({ userId, patch });
    // Đo chất lượng (chỉ đếm, không lưu nội dung): ý định, AI, lỗi gửi
    const keys = ["events", `lang_${lang}`, result.intent ? `i_${result.intent}` : null, result.skip ? `skip_${result.skip}` : null, result.ai ? `ai_${result.ai}` : null, result.reply && result.reply !== "ok" ? "reply_error" : null];
    await store.stat({ now: t0, keys }).catch(() => {});
    return L({ lang, mode: user.mode, ...result });
  };

  // --- Theo dõi (kết bạn) ---
  if (ev.type === "follow") {
    if (!cfg.followGreeting) return finish({ intent: "follow" });
    return finish(await send(A.greeting(ctx), { intent: "follow" }));
  }
  if (ev.type !== "message" && ev.type !== "postback") return finish({ skip: "event_type" });

  // --- Chống spam ---
  if (b.rate === "silent") return finish({ skip: "rate_silent" });
  if (b.rate === "notify") return finish(await send(A.rateLimited(ctx), { intent: "rate_limited" }));

  // --- Xác định ý định ---
  let r = null;
  let intent = null;
  let consentValue = null;
  if (ev.type === "postback") {
    const p = new URLSearchParams(ev.postback?.data || "");
    intent = POSTBACK_INTENT[p.get("a")] || null;
    if (intent === "category") {
      ctx.cat = p.get("c");
      if (ctx.cat !== "set" && !CAT_IDS.has(ctx.cat)) intent = null;
    }
    if (intent === "once" || intent === "tips") {
      ctx.cat = p.get("c");
      if (!CAT_IDS.has(ctx.cat)) intent = null;
    }
    if (intent === "note") {
      ctx.noteCat = p.get("c");
      if (!hasShortNote(ctx.noteCat)) intent = null;
    }
    if (intent === "aiConsent") consentValue = p.get("v") === "1";
    if (!intent) return finish({ skip: "postback_unknown" });
  } else if (text !== null) {
    r = route(text, { now: t0 });
    intent = r.intent;
    ctx.items = r.items;
    ctx.cat = r.cat;
    ctx.flags = r.flags;
    // Câu hỏi nối tiếp: "何分？" sau khi vừa hỏi "Premiumはいくら" → dùng dịch vụ vừa nói.
    if (!r.items.length && !r.cat && (r.q.price || r.q.duration || r.q.last) && ["menu", "hours", "unknown"].includes(intent) && user.lastItems?.length && t0 - (user.lastItemsAt || 0) < FOLLOW_UP_WINDOW) {
      ctx.items = user.lastItems;
      intent = r.q.last ? "lastStart" : "service";
    }
    if (btn) {
      intent = BUTTON_INTENT[btn.kind];
      ctx.items = [];
      ctx.cat = null;
    }
    // Hỏi "nói được tiếng … không?" → câu xác nhận bằng chính tiếng đó (trừ khi khách xin gặp nhân viên hoặc tin nhạy cảm:
    // khi đó vẫn trả lời câu đó, nhưng bằng tiếng khách vừa hỏi).
    if (ask && intent !== "handoff" && !sensitiveKind(text)) {
      intent = ask.lang ? "langSwitch" : "langUnsupported";
      ctx.askOther = ask.other;
      ctx.items = [];
      ctx.cat = null;
    }
  } else {
    intent = ["image", "video", "audio", "file"].includes(ev.message?.type) ? "image" : "ignore";
  }

  // --- Chủ đề (móng / da mặt) để /admin chia khách cho đúng nhân viên phụ trách ---
  // Khách bấm / xin tư vấn móng, da mặt → ghi luôn. Câu tự do (gel, ネイル, 肌, da mặt, skin…) chỉ ghi khi khách
  // chưa có chủ đề, hoặc chủ đề cũ cũng chỉ đoán từ câu và khách không đang được nhân viên xử lý.
  const pickedTopic = TOPIC_OF_INTENT[intent] || null;
  const textTopic = pickedTopic ? null : r?.topic || null;
  if (pickedTopic && (pickedTopic !== user.topic || user.topicSource !== "pick")) {
    Object.assign(patch, { topic: pickedTopic, topicSource: "pick", topicAt: t0 });
  } else if (textTopic && textTopic !== user.topic && (!user.topic || (user.topicSource !== "pick" && user.mode !== "human"))) {
    Object.assign(patch, { topic: textTopic, topicSource: "msg", topicAt: t0 });
  }

  // --- HUMAN_HANDOFF: nhân viên đang xử lý → AI không chen vào ---
  const BACK_TO_BOT = { mode: "bot", handoffAt: null, handoffBy: null, handoffNoticeAt: null, handoffStatus: null, acceptedAt: null, acceptedBy: null, resumeRequestedAt: null };
  if (user.mode === "human" && cfg.handoffAutoResumeHours > 0 && t0 - (user.handoffAt || 0) > cfg.handoffAutoResumeHours * 60 * MIN) {
    user.mode = "bot";
    Object.assign(patch, BACK_TO_BOT);
  }
  if (user.mode === "human") {
    if (intent === "resume") {
      if (cfg.customerResume === "direct") {
        Object.assign(patch, BACK_TO_BOT);
        return finish(await send(A.resume(ctx), { intent }));
      }
      // Mặc định (ChatGPT rà soát 1/12): khách chỉ gửi YÊU CẦU; nhân viên bật lại ở /admin → AI không chen vào lúc nhân viên đang trả lời.
      if (user.resumeRequestedAt && t0 - user.resumeRequestedAt < 10 * MIN) return finish({ intent: "resume_request", skip: "human_mode" });
      patch.resumeRequestedAt = t0;
      return finish(await send(A.resumeRequested(ctx), { intent: "resume_request" }));
    }
    if (intent === "handoff" || intent === "availCheck") {
      // Khách xin gặp lại khi chưa có ai nhận: im lặng làm khách tưởng bot không hiểu (chat thật 21/12) → 30 phút đầu nhắc lại
      // sau mỗi 1 phút. Nhân viên đã nhận (対応中) hoặc quá 30 phút (có thể đang chat tay): bấm nút 10 phút, gõ chữ 60 phút,
      // để bot không chen vào khi khách chỉ nhắc tới "nhân viên" trong câu chuyện.
      const waiting = user.handoffStatus !== "active";
      const quiet = waiting && t0 - (user.handoffAt || 0) < 30 * MIN ? MIN : ev.type === "postback" ? 10 * MIN : 60 * MIN;
      if (user.handoffNoticeAt && t0 - user.handoffNoticeAt < quiet) return finish({ intent, skip: "human_mode" });
      patch.handoffNoticeAt = t0;
      return finish(await send(waiting ? A.handoffWaiting(ctx) : A.handoffActive(ctx), { intent }));
    }
    // Chỉ trả lời khi khách bấm nút thông tin cố định (postback, hoặc chữ của nút giai đoạn A) – không AI, không chat tự do.
    if ((ev.type === "postback" || btn) && A[intent]) return finish(await send(A[intent](ctx), { intent, human: true }));
    return finish({ intent, skip: "human_mode" });
  }

  // --- Chế độ bot ---
  if (intent === "ignore") return finish({ skip: "message_type" });
  if (intent === "empty") return finish({ skip: "empty" });
  if (intent === "handoff") {
    Object.assign(patch, HANDOFF_PATCH(t0));
    return finish(await send(A.handoff(ctx), { intent }));
  }
  // Hỏi giờ trống → khách bấm "スタッフに確認": chuyển nhân viên (yêu cầu kiểm lịch, chưa phải đặt lịch)
  if (intent === "availCheck") {
    Object.assign(patch, HANDOFF_PATCH(t0), { handoffBy: "availability" });
    return finish(await send(A.availCheck(ctx), { intent }));
  }
  if (intent === "resume") return finish(await send(A.resume(ctx), { intent }));
  if (intent === "aiConsent") {
    if (!consentValue) {
      Object.assign(patch, { aiConsent: { v: cfg.aiConsentVersion, declined: true, at: t0 }, pendingQ: null });
      return finish(await send(A.aiDeclined(ctx), { intent: "ai_consent_no" }));
    }
    patch.aiConsent = { v: cfg.aiConsentVersion, at: t0 };
    user.aiConsent = patch.aiConsent;
    const pq = user.pendingQ;
    patch.pendingQ = null;
    if (pq && t0 - pq.at < PENDING_Q_TTL) {
      // Trả lời luôn câu hỏi khách đã gửi trước khi đồng ý
      const qctx = { ...ctx, lang: pq.lang || ctx.lang };
      return finish({ ...(await askAI({ deps, ctx: qctx, user, userId, text: pq.t, botMode, patch, send, t0, ev })), consent: "yes" });
    }
    return finish(await send(A.aiConsentThanks(ctx), { intent: "ai_consent_yes" }));
  }
  if (intent === "deleteData") {
    await store.deleteUser({ userId });
    const res = await send(A.deleted({ ...ctx }), { intent });
    return L({ lang, ...res });
  }
  if (intent === "image") return finish(await send(A.image(ctx), { intent }));
  if (intent === "langPick" || intent === "langSwitch" || intent === "langUnsupported") return finish(await send(A[intent](ctx), { intent }));

  // Khách bấm nút tư vấn móng / da mặt (hoặc postback): đúng 2 bong bóng giai đoạn A + chuyển sang nhân viên phụ trách.
  // Làm mẫu nail (trong hạn, campaign.js): cũng 2 bong bóng nguyên văn, rồi chuyển nhân viên móng – câu trả lời mời khách
  // gửi ngày giờ / kiểu muốn làm vào chat, bot không được chen vào (vd. "Simple" bị hiểu thành giá 定額 thường).
  const consultTopic = intent === "consultNail" || intent === "consultFacial" || intent === "model";
  if (consultTopic && (btn || ev.type === "postback")) return finish(await consultHandoff({ intent, ctx, patch, send, t0 }));

  if (text !== null) {
    const kind = sensitiveKind(text);
    if (kind) {
      patch.ctx = [];
      return finish(await send(A[kind](ctx), { intent: kind, sensitive: true }));
    }
  }

  if (ctx.items.length) Object.assign(patch, { lastItems: ctx.items, lastItemsAt: t0 });

  // Câu tự do xin tư vấn móng / da mặt ("ネイルの相談をしたい", "tư vấn móng tay"…) hoặc hỏi làm mẫu, không nhạy cảm → như bấm nút
  if (consultTopic) return finish(await consultHandoff({ intent, ctx, patch, send, t0 }));

  // Chưa hiểu: lần 1 hỏi lại; lần 2 liên tiếp trong 10 phút → tự chuyển nhân viên (YUME-LINE-UX-01)
  const secondMiss = !!user.unknownAt && t0 - user.unknownAt < MISS_WINDOW;
  const miss = (extra = {}) => {
    if (secondMiss) {
      Object.assign(patch, HANDOFF_PATCH(t0), { handoffBy: "unknown" });
      return send(A.unknownHandoff(ctx), { ...extra, intent: "unknown_handoff" });
    }
    patch.unknownAt = t0;
    return send(A.unknown(ctx), { intent: "unknown", ...extra });
  };
  if (intent === "unknown") return finish(await askAI({ deps, ctx, user, userId, text, botMode, patch, send, t0, ev, miss }));
  if (!A[intent]) return finish(await miss({ intent: "unknown_intent" }));
  return finish(await send(A[intent](ctx), { intent }));
}

/** Khách xin gặp nhân viên: trạng thái 未対応 (chờ nhân viên bấm 対応開始 ở /admin). */
const HANDOFF_PATCH = (t0) => ({ mode: "human", handoffAt: t0, handoffBy: "customer", handoffNoticeAt: t0, handoffStatus: "waiting", acceptedAt: null, acceptedBy: null, resumeRequestedAt: null, ctx: [], pendingQ: null, unknownAt: null });

/**
 * Tư vấn móng / da mặt: gửi nguyên văn 2 bong bóng giai đoạn A ("…担当スタッフより順番にご返信いたします"),
 * rồi chuyển khách sang nhân viên (未対応, có chủ đề) để bot không chen vào lúc khách gửi ảnh / chi tiết.
 */
async function consultHandoff({ intent, ctx, patch, send, t0 }) {
  Object.assign(patch, HANDOFF_PATCH(t0), { handoffBy: intent === "model" ? "model" : "consult" });
  return send(A[intent](ctx), { intent, handoff: "consult" });
}

async function askAI({ deps, ctx, user, userId, text, botMode, patch, send, t0, ev, miss }) {
  const { cfg, store, line, ai } = deps;
  if (botMode !== "ai" || !ai) return miss({ ai: "off" });
  // LINE gửi lại / sự kiện đã cũ: reply token có thể hết hạn → không tốn tiền gọi AI
  const age = ev?.timestamp ? t0 - ev.timestamp : 0;
  if (ev?.deliveryContext?.isRedelivery || age > STALE_EVENT_MS) return miss({ ai: "stale" });
  // Quyền riêng tư: chỉ gọi AI khi khách đã đồng ý với thông báo hiện hành; chưa có trang chính sách thì không gọi
  if (cfg.aiConsent === "required") {
    if (!cfg.privacyUrl) return miss({ ai: "no_privacy_url" });
    const c = user.aiConsent;
    if (!c || c.v !== cfg.aiConsentVersion) {
      patch.pendingQ = { t: text, at: t0, lang: ctx.lang };
      return send(A.aiConsentAsk(ctx), { intent: "unknown", ai: "consent_ask" });
    }
    if (c.declined) return miss({ ai: "declined" });
  }
  const worstUsd = worstCaseUsd({ ...cfg, aiModel: ai.model || cfg.aiModel });
  const gate = await store.reserveAI({
    userId, now: t0, perUserDaily: cfg.aiPerUserDaily, daily: cfg.aiDaily, monthly: cfg.aiMonthly,
    monthlyJpy: cfg.aiMonthlyJpy, dailyJpy: cfg.aiDailyJpy, rate: cfg.usdJpy, worstUsd,
  });
  if (!gate.allowed) {
    // Chạm trần → về chế độ FAQ: câu cố định + nút gặp nhân viên. Lần đầu chạm trần: ghi cảnh báo cho quản trị.
    if (gate.firstHit) deps.log({ alert: `ai_${gate.reason}_reached`, capJpy: gate.reason === "budget_month" ? cfg.aiMonthlyJpy : cfg.aiDailyJpy });
    return miss({ ai: `limit_${gate.reason}` });
  }

  const ttl = cfg.contextTtlMin * MIN;
  const history = cfg.contextTurns > 0 ? (user.ctx || []).filter((h) => t0 - h.at < ttl).slice(-cfg.contextTurns * 2) : [];
  if (line && cfg.accessToken) line.loading(userId, 20).catch(() => {});
  let res;
  try {
    res = await withTimeout(ai.ask({ lang: ctx.lang, text, history }), cfg.aiTimeoutMs);
  } catch (e) {
    const timeout = String(e.message || e).includes("timeout");
    // Hết giờ: yêu cầu có thể vẫn bị tính tiền → ghi chi phí xấu nhất cho chắc. Lỗi API: không tính.
    await store.recordAIUsage({ now: t0, usd: timeout ? worstUsd : 0, reservedUsd: worstUsd });
    return miss({ ai: timeout ? "timeout" : "error" });
  }
  const u = res.usage || {};
  const usd = estimateUsd(ai.model || cfg.aiModel, u, ai.cacheTtl || cfg.aiCache);
  await store.recordAIUsage({
    now: t0, usd, reservedUsd: worstUsd, inTok: u.input_tokens || 0, outTok: u.output_tokens || 0,
    cacheRead: u.cache_read_input_tokens || 0, cacheWrite: u.cache_creation_input_tokens || 0,
  });

  const raw = String(res.text || "").trim();
  if (raw.includes("[[HANDOFF]]")) {
    Object.assign(patch, HANDOFF_PATCH(t0));
    return send(A.handoff(ctx), { intent: "handoff", ai: "handoff" });
  }
  if (!raw || raw.includes("[[UNKNOWN]]")) return miss({ ai: res.refusal ? "refusal" : res.truncated ? "truncated" : "unknown" });
  const v = validateAiReply(raw, ctx.lang);
  if (!v.ok) return miss({ ai: "rejected", why: v.reasons.slice(0, 3).join("|") });
  if (cfg.contextTurns > 0) {
    patch.ctx = [...history, { r: "u", t: text, at: t0 }, { r: "a", t: v.text, at: t0 }].slice(-cfg.contextTurns * 2);
  }
  return send(aiMessage(ctx, v.text), { intent: "ai", ai: "ok", jpy: Math.round(usd * cfg.usdJpy * 100) / 100, cacheRead: u.cache_read_input_tokens || 0 });
}
