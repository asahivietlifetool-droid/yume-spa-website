// Lưu trạng thái tối thiểu: ngôn ngữ, chủ đề (móng / da mặt), người phụ trách, chế độ (bot / nhân viên),
// bộ đếm chống spam, mã sự kiện đã xử lý, hạn mức AI.
// Một Durable Object duy nhất ("main") → nhất quán tuyệt đối khi khách nhắn từ PC và điện thoại cùng lúc,
// và khi nhân viên bật/tắt AI từ hai máy. Không lưu tên, số điện thoại, ảnh hay nội dung tin nhắn
// (trừ ngữ cảnh ngắn cho AI nếu CONTEXT_TURNS > 0, tự xóa sau CONTEXT_TTL_MIN phút).

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

const jstDate = (ms) => new Date(ms + 9 * HOUR).toISOString().slice(0, 10);
const jstMonth = (ms) => jstDate(ms).slice(0, 7);

class Mutex {
  constructor() {
    this.p = Promise.resolve();
  }
  run(fn) {
    const next = this.p.then(fn, fn);
    this.p = next.then(
      () => {},
      () => {}
    );
    return next;
  }
}

export class StoreCore {
  /** @param storage {get, put, delete, list({prefix})} – Durable Object storage hoặc MemoryStorage */
  constructor(storage, random = Math.random) {
    this.s = storage;
    this.random = random;
  }

  async _newCode() {
    for (let i = 0; i < 50; i++) {
      const code = String(1000 + Math.floor(this.random() * 9000));
      if (!(await this.s.get(`c:${code}`))) return code;
    }
    return String(Date.now()).slice(-6);
  }

  async _user(userId, now) {
    let u = await this.s.get(`u:${userId}`);
    if (!u) {
      const code = await this._newCode();
      u = { code, lang: null, langSource: null, mode: "bot", created: now, lastActive: now, rl: { m: 0, mc: 0, h: 0, hc: 0, n: 0 } };
      await this.s.put(`c:${code}`, userId);
    }
    return u;
  }

  /**
   * Bắt đầu xử lý một sự kiện: chống trùng (webhookEventId), đếm tốc độ, trả trạng thái khách.
   * @returns {{duplicate: boolean, user?: object, rate?: "ok"|"notify"|"silent", global?: object}}
   */
  async begin({ eventId, userId, now, perMinute = 8, perHour = 40, eventTtlHours = 48, retentionDays = 30 }) {
    if (eventId) {
      if (await this.s.get(`e:${eventId}`)) return { duplicate: true };
      await this.s.put(`e:${eventId}`, now);
    }
    const global = (await this.s.get("g:config")) || {};
    if (!global.lastPurge || now - global.lastPurge > HOUR) {
      global.lastPurge = now;
      await this.s.put("g:config", global);
      await this.purge({ now, eventTtlHours, retentionDays });
    }
    if (!userId) return { duplicate: false, global };
    const u = await this._user(userId, now);
    const rl = u.rl || { m: 0, mc: 0, h: 0, hc: 0, n: 0 };
    const m = Math.floor(now / MIN);
    const h = Math.floor(now / HOUR);
    if (rl.m !== m) Object.assign(rl, { m, mc: 0 });
    if (rl.h !== h) Object.assign(rl, { h, hc: 0 });
    rl.mc++;
    rl.hc++;
    let rate = "ok";
    if (rl.mc > perMinute || rl.hc > perHour) {
      rate = rl.n && now - rl.n < 10 * MIN ? "silent" : "notify";
      if (rate === "notify") rl.n = now;
    }
    u.rl = rl;
    u.lastActive = now;
    await this.s.put(`u:${userId}`, u);
    return { duplicate: false, user: u, rate, global };
  }

  async getUser({ userId }) {
    return (await this.s.get(`u:${userId}`)) || null;
  }

  async updateUser({ userId, patch }) {
    const u = await this.s.get(`u:${userId}`);
    if (!u) return null;
    const allowed = [
      "lang", "langSource", "langAt", "topic", "topicSource", "topicAt",
      "mode", "handoffAt", "handoffBy", "handoffNoticeAt", "handoffStatus", "acceptedAt", "acceptedBy", "resumeRequestedAt",
      "ctx", "disclosedAt", "richLang", "lastItems", "lastItemsAt", "lastIntent", "aiConsent", "pendingQ",
      "unknownAt", // YUME-LINE-UX-01: lần "chưa hiểu" gần nhất (lần 2 liên tiếp trong 10 phút → chuyển nhân viên)
    ];
    for (const k of allowed) if (k in patch) u[k] = patch[k];
    await this.s.put(`u:${userId}`, u);
    return u;
  }

  async deleteUser({ userId }) {
    const u = await this.s.get(`u:${userId}`);
    if (u?.code) await this.s.delete(`c:${u.code}`);
    await this.s.delete(`u:${userId}`);
    return true;
  }

  async byCode({ code }) {
    return (await this.s.get(`c:${String(code)}`)) || null;
  }

  /**
   * Nhân viên / quản lý đổi trạng thái một cuộc trò chuyện theo mã hỗ trợ:
   *  human  = nhân viên nhận khách (chuyển sang nhân viên, trạng thái 対応中)
   *  accept = nhân viên bấm 対応開始 cho khách đang chờ (未対応 → 対応中)
   *  bot    = kết thúc hỗ trợ, bật lại tự động
   */
  async setModeByCode({ code, mode, now, by = "staff" }) {
    const userId = await this.byCode({ code });
    if (!userId) return { ok: false, error: "not_found" };
    const u = await this.s.get(`u:${userId}`);
    if (!u) return { ok: false, error: "not_found" };
    // Người nhận khách (対応開始 / スタッフ対応にする) thành người phụ trách khách đó
    const named = by && by !== "api" && by !== "staff";
    const take = named ? { assignee: by, assignedAt: now, assignedBy: by } : {};
    if (mode === "accept") {
      if (u.mode !== "human") return { ok: false, error: "not_waiting" };
      Object.assign(u, { handoffStatus: "active", acceptedAt: now, acceptedBy: by }, take);
    } else if (mode === "human") {
      Object.assign(u, { mode: "human", handoffAt: now, handoffBy: by, handoffStatus: "active", acceptedAt: now, acceptedBy: by, handoffNoticeAt: null, resumeRequestedAt: null }, take);
    } else {
      // Kết thúc hỗ trợ: bật lại tự động. Giữ người phụ trách để lần sau khách quay lại vẫn về đúng người.
      Object.assign(u, { mode: "bot", handoffAt: null, handoffBy: null, handoffStatus: null, acceptedAt: null, acceptedBy: null, handoffNoticeAt: null, resumeRequestedAt: null });
    }
    await this.s.put(`u:${userId}`, u);
    return { ok: true, code: u.code, mode: u.mode, status: u.handoffStatus || null, assignee: u.assignee || null };
  }

  /** Giao khách cho nhân viên khác bằng tay (to = "" → bỏ giao, khách về hộp chung theo chủ đề/ngôn ngữ). */
  async assign({ code, to, now, by }) {
    const userId = await this.byCode({ code });
    const u = userId ? await this.s.get(`u:${userId}`) : null;
    if (!u) return { ok: false, error: "not_found" };
    const name = to ? String(to) : null;
    Object.assign(u, { assignee: name, assignedAt: name ? now : null, assignedBy: name ? by : null });
    // Đang xử lý mà đổi người → người mới phải bấm 対応開始 lại (tránh 2 người cùng trả lời)
    if (u.mode === "human" && u.handoffStatus === "active" && u.acceptedBy !== name) Object.assign(u, { handoffStatus: "waiting", acceptedAt: null, acceptedBy: null });
    await this.s.put(`u:${userId}`, u);
    return { ok: true, code: u.code, assignee: name, status: u.handoffStatus || null };
  }

  async listUsers({ now, sinceDays = 14 }) {
    const rows = [];
    const all = await this.s.list({ prefix: "u:" });
    for (const [key, u] of all) {
      if (now - (u.lastActive || 0) > sinceDays * DAY) continue;
      rows.push({
        userId: key.slice(2), code: u.code, lang: u.lang, langSource: u.langSource || null, mode: u.mode, lastActive: u.lastActive,
        topic: u.topic || null, topicSource: u.topicSource || null, topicAt: u.topicAt || null,
        assignee: u.assignee || null, assignedAt: u.assignedAt || null,
        handoffAt: u.handoffAt || null, handoffBy: u.handoffBy || null, handoffStatus: u.handoffStatus || null,
        acceptedBy: u.acceptedBy || null, resumeRequestedAt: u.resumeRequestedAt || null,
      });
    }
    // Khách đang chờ (chưa ai nhận) lên đầu, rồi khách có yêu cầu bật lại, rồi đang hỗ trợ, rồi theo thời gian
    const rank = (r) => (r.mode !== "human" ? 0 : r.handoffStatus !== "active" ? 3 : r.resumeRequestedAt ? 2 : 1);
    rows.sort((a, b) => rank(b) - rank(a) || (a.mode === "human" ? (a.handoffAt || 0) - (b.handoffAt || 0) : b.lastActive - a.lastActive));
    return rows;
  }

  /** Nhật ký thao tác trang quản lý (ai, lúc nào, làm gì, mã khách nào) – giữ 90 ngày, tối đa 300 dòng. */
  async audit({ now, actor, action, code = null }) {
    const list = (await this.s.get("g:audit")) || [];
    list.push({ at: now, actor, action, code });
    const cut = now - 90 * DAY;
    await this.s.put("g:audit", list.filter((x) => x.at >= cut).slice(-300));
    return true;
  }

  async auditList({ limit = 30 }) {
    return ((await this.s.get("g:audit")) || []).slice(-limit).reverse();
  }

  async getGlobal() {
    return (await this.s.get("g:config")) || {};
  }

  async setGlobal(patch) {
    const g = (await this.s.get("g:config")) || {};
    if ("botMode" in patch) g.botMode = ["off", "faq", "ai"].includes(patch.botMode) ? patch.botMode : null;
    await this.s.put("g:config", g);
    return g;
  }

  /**
   * Xin phép gọi AI: chặn khi vượt hạn mức mỗi khách / mỗi ngày / mỗi tháng / ngân sách USD tháng.
   * Đếm ngay khi cho phép (kể cả khi AI lỗi) để không bao giờ vượt trần.
   */
  /**
   * Trần chi tiêu bằng yên: chỉ cho gọi khi (đã tiêu + đang giữ chỗ + chi phí xấu nhất của lần này) ≤ trần ngày/tháng.
   * "Giữ chỗ" (pend) để hai lần gọi song song không cùng lọt qua. Lần đầu chạm trần → firstHit (ghi cảnh báo).
   */
  async reserveAI({ userId, now, perUserDaily = 15, daily = 100, monthly = 2000, monthlyJpy = 1000, dailyJpy = 80, rate = 160, worstUsd = 0.02 }) {
    const d = jstDate(now);
    const mo = jstMonth(now);
    const day = (await this.s.get(`g:ai:${d}`)) || { n: 0, usd: 0 };
    const mon = (await this.s.get(`g:aim:${mo}`)) || { n: 0, usd: 0 };
    const u = userId ? await this.s.get(`u:${userId}`) : null;
    const ud = u?.aiDay?.d === d ? u.aiDay : { d, n: 0 };
    const jpy = (x) => ((x.usd || 0) + (x.pend || 0) + worstUsd) * rate;
    let reason = null;
    let scope = null;
    if (jpy(mon) > monthlyJpy) [reason, scope] = ["budget_month", mon];
    else if (jpy(day) > dailyJpy) [reason, scope] = ["budget_day", day];
    else if (ud.n >= perUserDaily) reason = "user_daily";
    else if (day.n >= daily) reason = "daily";
    else if (mon.n >= monthly) reason = "monthly";
    if (reason) {
      let firstHit = false;
      if (scope && !scope.capHitAt) {
        scope.capHitAt = now;
        firstHit = true;
        await this.s.put(scope === mon ? `g:aim:${mo}` : `g:ai:${d}`, scope);
      }
      return { allowed: false, reason, firstHit };
    }
    for (const x of [day, mon]) {
      x.n = (x.n || 0) + 1;
      x.pend = Math.round(((x.pend || 0) + worstUsd) * 1e6) / 1e6;
    }
    ud.n++;
    await this.s.put(`g:ai:${d}`, day);
    await this.s.put(`g:aim:${mo}`, mon);
    if (u) {
      u.aiDay = ud;
      await this.s.put(`u:${userId}`, u);
    }
    return { allowed: true };
  }

  /** Ghi chi phí thật của một lần gọi (theo usage) và trả phần đã giữ chỗ. */
  async recordAIUsage({ now, usd = 0, reservedUsd = 0, inTok = 0, outTok = 0, cacheRead = 0, cacheWrite = 0 }) {
    const d = jstDate(now);
    const mo = jstMonth(now);
    const day = (await this.s.get(`g:ai:${d}`)) || { n: 0, usd: 0 };
    const mon = (await this.s.get(`g:aim:${mo}`)) || { n: 0, usd: 0 };
    // Làm tròn phần giữ chỗ giống lúc giữ (6 chữ số) để trả xong pend về đúng 0, không còn dư 0,000001.
    const reserved6 = Math.round(reservedUsd * 1e6) / 1e6;
    for (const x of [day, mon]) {
      x.usd = Math.round(((x.usd || 0) + usd) * 1e6) / 1e6;
      x.pend = Math.max(0, Math.round(((x.pend || 0) - reserved6) * 1e6) / 1e6);
      x.inTok = (x.inTok || 0) + inTok;
      x.outTok = (x.outTok || 0) + outTok;
      x.cacheRead = (x.cacheRead || 0) + cacheRead;
      x.cacheWrite = (x.cacheWrite || 0) + cacheWrite;
    }
    await this.s.put(`g:ai:${d}`, day);
    await this.s.put(`g:aim:${mo}`, mon);
    return { day, mon };
  }

  async usage({ now }) {
    return {
      day: (await this.s.get(`g:ai:${jstDate(now)}`)) || { n: 0, usd: 0 },
      month: (await this.s.get(`g:aim:${jstMonth(now)}`)) || { n: 0, usd: 0 },
    };
  }

  /** Đếm chất lượng theo ngày (không lưu nội dung): số tin theo ý định, AI đạt / bị chặn / hết giờ… */
  async stat({ now, keys = [] }) {
    const k = `g:stat:${jstDate(now)}`;
    const s = (await this.s.get(k)) || {};
    for (const key of keys) if (key) s[key] = (s[key] || 0) + 1;
    await this.s.put(k, s);
    return s;
  }

  async stats({ now, days = 7 }) {
    const out = [];
    for (let i = 0; i < days; i++) {
      const d = jstDate(now - i * DAY);
      out.push({ date: d, ...((await this.s.get(`g:stat:${d}`)) || {}) });
    }
    return out;
  }

  /** Chống dò mật khẩu trang quản lý: tối đa 5 lần sai / 15 phút. */
  async loginAttempt({ now, ok }) {
    const g = (await this.s.get("g:login")) || { w: 0, f: 0 };
    if (now - g.w > 15 * MIN) Object.assign(g, { w: now, f: 0 });
    if (g.f >= 5) return { allowed: false };
    if (!ok) g.f++;
    await this.s.put("g:login", g);
    return { allowed: true };
  }

  /** Xóa mã sự kiện cũ, khách không hoạt động quá retentionDays, số liệu AI quá 13 tháng. */
  async purge({ now, eventTtlHours = 48, retentionDays = 30 }) {
    let removed = 0;
    for (const [k, ts] of await this.s.list({ prefix: "e:" })) {
      if (now - ts > eventTtlHours * HOUR) {
        await this.s.delete(k);
        removed++;
      }
    }
    for (const [k, u] of await this.s.list({ prefix: "u:" })) {
      if (now - (u.lastActive || 0) > retentionDays * DAY) {
        await this.deleteUser({ userId: k.slice(2) });
        removed++;
      }
    }
    for (const [k] of await this.s.list({ prefix: "g:ai:" })) {
      if (k.slice(5) < jstDate(now - 400 * DAY)) await this.s.delete(k);
    }
    for (const [k] of await this.s.list({ prefix: "g:stat:" })) {
      if (k.slice(7) < jstDate(now - 90 * DAY)) await this.s.delete(k);
    }
    return removed;
  }
}

export const STORE_METHODS = ["begin", "getUser", "updateUser", "deleteUser", "byCode", "setModeByCode", "assign", "listUsers", "getGlobal", "setGlobal", "reserveAI", "recordAIUsage", "usage", "loginAttempt", "purge", "stat", "stats", "audit", "auditList"];

// ---------- Bộ nhớ trong RAM (test cục bộ) ----------
export class MemoryStorage {
  constructor() {
    this.m = new Map();
  }
  async get(k) {
    const v = this.m.get(k);
    return v === undefined ? undefined : structuredClone(v);
  }
  async put(k, v) {
    this.m.set(k, structuredClone(v));
  }
  async delete(k) {
    return this.m.delete(k);
  }
  async list({ prefix = "" } = {}) {
    return new Map([...this.m].filter(([k]) => k.startsWith(prefix)).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => [k, structuredClone(v)]));
  }
}

/** Client dùng trong test: cùng giao diện với DurableStoreClient, chạy tuần tự như Durable Object. */
export function memoryStore(random) {
  const core = new StoreCore(new MemoryStorage(), random);
  const mutex = new Mutex();
  const client = {};
  for (const m of STORE_METHODS) client[m] = (args = {}) => mutex.run(() => core[m](args));
  client._core = core;
  return client;
}

// ---------- Durable Object (chạy trên Cloudflare) ----------
export class YumeStore {
  constructor(state) {
    this.core = new StoreCore(state.storage);
    this.mutex = new Mutex();
  }
  async fetch(request) {
    if (request.method !== "POST") return new Response("method", { status: 405 });
    const { m, a } = await request.json();
    if (!STORE_METHODS.includes(m)) return new Response("unknown", { status: 400 });
    const result = await this.mutex.run(() => this.core[m](a || {}));
    return Response.json({ r: result ?? null });
  }
}

/** Client gọi Durable Object qua binding STORE. */
export function durableStore(namespace) {
  const stub = namespace.get(namespace.idFromName("main"));
  const client = {};
  for (const m of STORE_METHODS) {
    client[m] = async (a = {}) => {
      const res = await stub.fetch("https://store/rpc", { method: "POST", body: JSON.stringify({ m, a }) });
      if (!res.ok) throw new Error(`store ${m} ${res.status}`);
      return (await res.json()).r;
    };
  }
  return client;
}
