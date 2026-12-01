// Cloudflare Worker: LINE Official Account (Messaging API) → Worker → (AI) → LINE Reply API.
//   POST /webhook   nhận sự kiện LINE (kiểm chữ ký x-line-signature, trả 200 ngay, xử lý nền)
//   GET  /admin     trang quản lý HUMAN_HANDOFF (đăng nhập bằng ADMIN_TOKEN)
//   GET  /health    kiểm tra sống
// Khóa (LINE_CHANNEL_SECRET, LINE_CHANNEL_ACCESS_TOKEN, ADMIN_TOKEN, LOG_SALT, ANTHROPIC_API_KEY) chỉ để trong Cloudflare Secrets.
import { handleEvent } from "./bot.js";
import { readConfig } from "./config.js";
import { LineClient, verifySignature } from "./line-api.js";
import { durableStore, YumeStore } from "./store.js";
import { createAI } from "./ai.js";
import { handleAdmin } from "./admin.js";

export { YumeStore };

const MAX_BODY = 1_000_000;

export async function handleRequest(request, env, ctx, deps = {}) {
  const cfg = readConfig(env);
  const url = new URL(request.url);
  const now = deps.now || Date.now;
  const log = deps.log || ((o) => cfg.logLevel !== "off" && console.log(JSON.stringify(o)));

  if (url.pathname === "/" || url.pathname === "/health") return new Response("ok", { headers: { "Cache-Control": "no-store" } });

  const store = deps.store || durableStore(env.STORE);
  const line = new LineClient(cfg.accessToken, deps.fetch);

  if (url.pathname === "/webhook") {
    if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
    if (!cfg.channelSecret) return new Response("not configured", { status: 503 });
    const raw = await request.text();
    if (raw.length > MAX_BODY) return new Response("too large", { status: 413 });
    const ok = await verifySignature(cfg.channelSecret, raw, request.headers.get("x-line-signature"));
    if (!ok) {
      log({ ev: "webhook", error: "bad_signature" });
      return new Response("unauthorized", { status: 401 });
    }
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return new Response("bad request", { status: 400 });
    }
    const events = Array.isArray(body.events) ? body.events : [];
    const ai = createAI(cfg, deps);
    // Trả 200 ngay để LINE không gửi lại; xử lý trong nền (tối đa ~30 giây sau phản hồi).
    ctx.waitUntil(processEvents(events, { cfg, store, line, ai, now, log }));
    return new Response("ok");
  }

  if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) return handleAdmin(request, { cfg, store, line, now });

  return new Response("not found", { status: 404 });
}

/** Cùng một khách: xử lý tuần tự theo thứ tự LINE gửi. Khách khác nhau: song song. */
export async function processEvents(events, deps) {
  const groups = new Map();
  for (const ev of events) {
    const k = ev.source?.userId || ev.source?.groupId || ev.source?.roomId || "_";
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(ev);
  }
  await Promise.all(
    [...groups.values()].map(async (list) => {
      for (const ev of list) {
        try {
          await handleEvent(ev, deps);
        } catch (e) {
          deps.log({ ev: ev.type, error: String(e?.message || e).slice(0, 200) });
        }
      }
    })
  );
}

export default {
  fetch(request, env, ctx) {
    return handleRequest(request, env, ctx);
  },
};
