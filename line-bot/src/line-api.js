// Gọi LINE Messaging API: xác thực chữ ký webhook, trả lời (Reply API – miễn phí, không tính vào hạn mức tin),
// lấy ngôn ngữ trong hồ sơ, hiệu ứng "đang soạn", gắn rich menu theo ngôn ngữ.
// Bot KHÔNG dùng Push API (tốn hạn mức tin) – bot chỉ trả lời khi khách nhắn. Push chỉ dùng cho nút "gửi câu mẫu" của nhân viên
// ở /admin, và chỉ khi giám đốc bật ADMIN_SEND=push (mặc định tắt: nhân viên chép câu mẫu vào chat LINE, miễn phí).

const API = "https://api.line.me";
const enc = new TextEncoder();

function b64(buf) {
  let s = "";
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

/** So sánh hằng thời gian (chống đoán chữ ký theo thời gian phản hồi). */
export function safeEqual(a, b) {
  const x = enc.encode(String(a));
  const y = enc.encode(String(b));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export async function hmacBase64(secret, body) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, typeof body === "string" ? enc.encode(body) : body));
}

/** x-line-signature = base64(HMAC-SHA256(channel secret, raw body)). */
export async function verifySignature(secret, rawBody, signature) {
  if (!secret || !signature) return false;
  return safeEqual(await hmacBase64(secret, rawBody), signature);
}

export async function sha256Hex(s) {
  const d = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export class LineClient {
  constructor(token, fetchImpl) {
    this.token = token;
    // Không gán thẳng `fetch` làm phương thức: trong Workers gọi this.fetch() báo "Illegal invocation".
    this.http = (url, init) => (fetchImpl ? fetchImpl(url, init) : fetch(url, init));
  }
  async call(method, path, body) {
    const res = await this.http(API + path, {
      method,
      headers: { Authorization: `Bearer ${this.token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    let data = null;
    const text = await res.text();
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    return { ok: res.ok, status: res.status, data };
  }
  /** Tối đa 5 tin / lần trả lời. */
  reply(replyToken, messages) {
    return this.call("POST", "/v2/bot/message/reply", { replyToken, messages: messages.slice(0, 5) });
  }
  /**
   * Gửi chủ động (chỉ từ /admin, ADMIN_SEND=push). Tính vào hạn mức tin của gói LINE. X-Line-Retry-Key: LINE gửi lại
   * cùng khóa trong 24 giờ thì không gửi trùng.
   */
  async push(userId, messages, retryKey) {
    const res = await this.http(API + "/v2/bot/message/push", {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json", ...(retryKey ? { "X-Line-Retry-Key": retryKey } : {}) },
      body: JSON.stringify({ to: userId, messages: messages.slice(0, 5) }),
    });
    return { ok: res.ok, status: res.status };
  }
  /** Hạn mức tin tháng này: {limit (null = không giới hạn), used} hoặc null nếu LINE không trả lời. */
  async quota() {
    const [q, c] = await Promise.all([this.call("GET", "/v2/bot/message/quota"), this.call("GET", "/v2/bot/message/quota/consumption")]);
    if (!q.ok || !c.ok) return null;
    return { limit: q.data?.type === "limited" ? q.data.value : null, used: c.data?.totalUsage ?? null };
  }
  /** Chỉ dùng trường language; không lưu tên hay ảnh đại diện. */
  async profileLanguage(userId) {
    const r = await this.call("GET", `/v2/bot/profile/${encodeURIComponent(userId)}`);
    return r.ok ? r.data?.language ?? null : null;
  }
  /** Chỉ dùng trong trang quản lý để nhân viên khớp người (hiện tạm, không lưu). */
  async profileName(userId) {
    const r = await this.call("GET", `/v2/bot/profile/${encodeURIComponent(userId)}`);
    return r.ok ? r.data?.displayName ?? null : null;
  }
  loading(userId, seconds = 10) {
    return this.call("POST", "/v2/bot/chat/loading/start", { chatId: userId, loadingSeconds: seconds });
  }
  linkRichMenu(userId, richMenuId) {
    return this.call("POST", `/v2/bot/user/${encodeURIComponent(userId)}/richmenu/${encodeURIComponent(richMenuId)}`);
  }
}
