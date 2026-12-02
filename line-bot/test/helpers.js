// Bộ giả lập: webhook LINE có chữ ký thật (HMAC), LINE API giả (ghi lại mọi lời gọi), AI giả, đồng hồ giả.
// Không gọi mạng, không cần khóa thật.
import { handleRequest } from "../src/worker.js";
import { memoryStore } from "../src/store.js";
import { hmacBase64 } from "../src/line-api.js";

export const SECRET = "test-channel-secret-not-real";
export const ADMIN = "test-admin-token-not-real-0123456789";
// 13/12/2026 14:00 JST (sau ngày nhận khách, trong giờ mở cửa)
export const T_OPEN = Date.parse("2026-12-13T05:00:00Z");
// 1/12/2026 12:00 JST (trước ngày nhận khách 12/12)
export const T_BEFORE = Date.parse("2026-12-01T03:00:00Z");
// 13/12/2026 23:00 JST (ngoài giờ)
export const T_NIGHT = Date.parse("2026-12-13T14:00:00Z");

let seq = 0;
const nextId = () => `01TESTEVENT${String(++seq).padStart(6, "0")}`;

export function textEvent(userId, text, extra = {}) {
  const id = nextId();
  return {
    type: "message",
    mode: "active",
    timestamp: 0,
    source: { type: "user", userId },
    webhookEventId: id,
    deliveryContext: { isRedelivery: false },
    replyToken: `rt-${id}`,
    message: { id: `m-${id}`, type: "text", quoteToken: "q", text },
    ...extra,
  };
}
export function postbackEvent(userId, data) {
  const id = nextId();
  return { type: "postback", mode: "active", timestamp: 0, source: { type: "user", userId }, webhookEventId: id, deliveryContext: { isRedelivery: false }, replyToken: `rt-${id}`, postback: { data } };
}
export function imageEvent(userId) {
  const id = nextId();
  return { type: "message", mode: "active", timestamp: 0, source: { type: "user", userId }, webhookEventId: id, deliveryContext: { isRedelivery: false }, replyToken: `rt-${id}`, message: { id: `m-${id}`, type: "image", contentProvider: { type: "line" } } };
}
export function followEvent(userId) {
  const id = nextId();
  return { type: "follow", mode: "active", timestamp: 0, source: { type: "user", userId }, webhookEventId: id, deliveryContext: { isRedelivery: false }, replyToken: `rt-${id}`, follow: { isUnblocked: false } };
}
export function unfollowEvent(userId) {
  const id = nextId();
  return { type: "unfollow", mode: "active", timestamp: 0, source: { type: "user", userId }, webhookEventId: id, deliveryContext: { isRedelivery: false } };
}

/** AI giả: trả lời theo hàm `fn(input)` và đếm số lần gọi. */
export function mockAI(fn, model = "claude-sonnet-5-5") {
  const ai = {
    model,
    calls: [],
    async ask(input) {
      ai.calls.push(input);
      return fn(input);
    },
  };
  return ai;
}

export function harness({ env = {}, now = T_OPEN, ai = null, replyStatus = 200, pushStatus = 200, profileLang = null, random } = {}) {
  let clock = now;
  let rnd = 0.4242;
  const store = memoryStore(random || (() => (rnd = (rnd * 9301 + 49297) % 233280 / 233280)));
  const calls = [];
  const logs = [];
  let status = replyStatus;
  const fetchMock = async (url, init = {}) => {
    const body = init.body ? JSON.parse(init.body) : null;
    calls.push({ url: String(url), method: init.method || "GET", body, headers: init.headers || {} });
    if (String(url).includes("/v2/bot/profile/")) {
      return profileLang ? Response.json({ displayName: "テスト 花子", language: profileLang }) : new Response("{}", { status: 404 });
    }
    if (String(url).includes("/message/reply")) return new Response(status === 200 ? "{}" : '{"message":"error"}', { status });
    if (String(url).includes("/message/push")) return new Response("{}", { status: pushStatus });
    if (String(url).endsWith("/message/quota")) return Response.json({ type: "limited", value: 200 });
    if (String(url).endsWith("/quota/consumption")) return Response.json({ totalUsage: 37 });
    return new Response("{}", { status: 200 });
  };
  const fullEnv = {
    LINE_CHANNEL_SECRET: SECRET,
    LINE_CHANNEL_ACCESS_TOKEN: "test-access-token-not-real",
    ADMIN_TOKEN: ADMIN,
    LOG_SALT: "salt",
    BOT_MODE: "faq",
    AI_PROVIDER: "none",
    LOG_LEVEL: "off",
    // Các test AI cũ gọi AI trực tiếp; luồng đồng ý (mặc định "required") có test riêng
    AI_CONSENT: "off",
    ...env,
  };
  const deps = { store, fetch: fetchMock, now: () => clock, log: (o) => logs.push(o), ai };

  async function request(req) {
    const waits = [];
    const res = await handleRequest(req, fullEnv, { waitUntil: (p) => waits.push(p) }, deps);
    await Promise.all(waits);
    return res;
  }

  async function post(events, { signature, raw } = {}) {
    // Sự kiện LINE mang thời điểm gửi (ms); test không ghi thì lấy đồng hồ giả hiện tại
    for (const e of events) if (!e.timestamp) e.timestamp = clock;
    const body = raw ?? JSON.stringify({ destination: "Ubot", events });
    const sig = signature ?? (await hmacBase64(SECRET, body));
    return request(new Request("https://yume-line-bot.example.workers.dev/webhook", { method: "POST", headers: { "x-line-signature": sig, "content-type": "application/json" }, body }));
  }

  const replyCalls = () => calls.filter((c) => c.url.endsWith("/v2/bot/message/reply"));
  const repliesFor = (replyToken) => replyCalls().filter((c) => c.body.replyToken === replyToken);

  /** Gửi 1 câu, trả về chữ bot trả lời (nối các tin) hoặc null nếu bot im lặng. */
  async function say(userId, text) {
    const ev = textEvent(userId, text);
    await post([ev]);
    const r = repliesFor(ev.replyToken);
    return r.length ? r[0].body.messages.map((m) => m.text).join("\n") : null;
  }
  async function tap(userId, data) {
    const ev = postbackEvent(userId, data);
    await post([ev]);
    const r = repliesFor(ev.replyToken);
    return r.length ? r[0].body.messages.map((m) => m.text).join("\n") : null;
  }
  async function adminApi(body, token = ADMIN) {
    const res = await request(new Request("https://yume-line-bot.example.workers.dev/admin/api", { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify(body) }));
    return { status: res.status, json: await res.json() };
  }
  async function adminWeb(path, { method = "GET", form, cookie } = {}) {
    const headers = { origin: "https://yume-line-bot.example.workers.dev" };
    if (cookie) headers.cookie = cookie;
    if (form) headers["content-type"] = "application/x-www-form-urlencoded";
    return request(new Request(`https://yume-line-bot.example.workers.dev${path}`, { method, headers, body: form ? new URLSearchParams(form).toString() : undefined }));
  }

  return {
    store,
    calls,
    logs,
    post,
    say,
    tap,
    adminApi,
    adminWeb,
    replyCalls,
    repliesFor,
    setReplyStatus: (s) => (status = s),
    advance: (ms) => (clock += ms),
    get now() {
      return clock;
    },
    user: (userId) => store.getUser({ userId }),
  };
}
