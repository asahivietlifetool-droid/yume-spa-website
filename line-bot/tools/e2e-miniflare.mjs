// Thử đầu-cuối trong runtime thật của Cloudflare (workerd qua Miniflare), chạy hoàn toàn trên máy:
// đóng gói bằng wrangler (--dry-run), Durable Object SQLite thật, LINE API giả (chặn mọi fetch ra ngoài).
// Không cần tài khoản Cloudflare/LINE, không gửi gì lên mạng.
//   npm install   (một lần)  →  node tools/e2e-miniflare.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import * as MF from "miniflare";
const { Miniflare } = MF;
import { hmacBase64 } from "../src/line-api.js";
import { CONSULT } from "../src/consult-data.js";
import { modelActive } from "../src/campaign.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOT = path.resolve(HERE, "..");
const out = fs.mkdtempSync(path.join(os.tmpdir(), "yume-e2e-"));
execFileSync(process.execPath, [path.join(BOT, "node_modules/wrangler/bin/wrangler.js"), "deploy", "--dry-run", "--outdir", out], { cwd: BOT, stdio: "ignore", env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "1" } });

const SECRET = "e2e-secret-not-real";
const ADMIN = "e2e-admin-token-not-real-123456";
const outbound = [];
function makeMf(extra = {}) {
  const worker = {
    name: "yume-line-bot",
    modules: true,
    scriptPath: path.join(out, "worker.js"),
    compatibilityDate: "2026-10-01",
    compatibilityFlags: ["nodejs_compat"],
    bindings: { LINE_CHANNEL_SECRET: SECRET, LINE_CHANNEL_ACCESS_TOKEN: "e2e-token-not-real", ADMIN_TOKEN: ADMIN, LOG_SALT: "s", BOT_MODE: "faq", AI_PROVIDER: "none", LOG_LEVEL: process.env.E2E_LOG ? "info" : "off", RATE_PER_MINUTE: "8", RATE_PER_HOUR: "40", ...extra },
    durableObjects: { STORE: { className: "YumeStore", useSQLite: true } },
    outboundService: async (req) => {
      const body = req.method === "POST" ? await req.text() : "";
      outbound.push({ url: req.url, method: req.method, headers: Object.fromEntries(req.headers), body: body ? JSON.parse(body) : null });
      if (req.url.includes("/v2/bot/profile/")) return new Response("{}", { status: 404 });
      if (req.url.startsWith("https://api.anthropic.com/")) {
        // Claude API giả: trả lời như một message thật
        return Response.json({ id: "msg_e2e", type: "message", role: "assistant", model: "claude-sonnet-5-5", content: [{ type: "text", text: "竹ノ塚駅の東口から徒歩1分です。" }], stop_reason: "end_turn", usage: { input_tokens: 300, output_tokens: 40, cache_read_input_tokens: 3000 } });
      }
      return new Response("{}", { status: 200 });
    },
  };
  // Miniflare 5 đổi cấu trúc tùy chọn; convertV4MiniflareOptions chuyển từ dạng quen thuộc (v3/v4).
  return new Miniflare(MF.convertV4MiniflareOptions ? MF.convertV4MiniflareOptions(worker) : worker);
}
let mf = makeMf();

let n = 0;
const ev = (userId, text) => {
  n++;
  return { type: "message", mode: "active", timestamp: Date.now(), source: { type: "user", userId }, webhookEventId: `E2E${n}${Date.now()}`, deliveryContext: { isRedelivery: false }, replyToken: `rt${n}`, message: { id: `m${n}`, type: "text", text } };
};
async function post(events, sig) {
  const body = JSON.stringify({ destination: "U", events });
  return mf.dispatchFetch("https://bot.example/webhook", { method: "POST", headers: { "x-line-signature": sig ?? (await hmacBase64(SECRET, body)), "content-type": "application/json" }, body });
}
async function replyFor(token, wait = 3000) {
  const t0 = Date.now();
  while (Date.now() - t0 < wait) {
    const r = outbound.find((o) => o.url.endsWith("/message/reply") && o.body.replyToken === token);
    if (r) return r.body.messages.map((m) => m.text).join("\n");
    await new Promise((r) => setTimeout(r, 50));
  }
  return null;
}
async function say(user, text) {
  const e = ev(user, text);
  const res = await post([e]);
  if (res.status !== 200) return `HTTP ${res.status}`;
  return replyFor(e.replyToken);
}
const admin = async (body) => (await mf.dispatchFetch("https://bot.example/admin/api", { method: "POST", headers: { authorization: `Bearer ${ADMIN}`, "content-type": "application/json" }, body: JSON.stringify(body) })).json();

const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok: !!ok, detail });

try {
  check("health", (await (await mf.dispatchFetch("https://bot.example/health")).text()) === "ok");
  const r1 = await say("UE1", "ワンカラーはいくらですか");
  check("JA một màu ¥5,500", /¥5,500/.test(r1 || ""), r1?.split("\n")[1]);
  const r2 = await say("UE2", "nối 10 móng + sơn 1 màu bao nhiêu?");
  check("VI nối 10 móng ¥11,000", /¥11,000/.test(r2 || "") && !/¥16,500/.test(r2 || ""));
  const e = ev("UE3", "予約したい");
  await post([e]);
  await post([e]);
  await replyFor(e.replyToken);
  await new Promise((r) => setTimeout(r, 300));
  check("webhook trùng chỉ trả lời 1 lần", outbound.filter((o) => o.body?.replyToken === e.replyToken).length === 1);
  check("chữ ký sai → 401", (await post([ev("UE4", "x")], "bad")).status === 401);
  const h = await say("UE5", "スタッフと話したい");
  const code = (h || "").match(/受付番号：(\d{4})/)?.[1];
  check("chuyển nhân viên có mã", !!code, code);
  check("đang nhân viên xử lý → bot im", (await say("UE5", "ワンカラーはいくら？")) === null);
  check("admin bật lại tự động", (await admin({ act: "mode", code, mode: "bot" })).mode === "bot");
  check("sau khi bật lại → bot trả lời", /¥5,500/.test((await say("UE5", "ワンカラーはいくら？")) || ""));
  const login = await mf.dispatchFetch("https://bot.example/admin");
  check("trang /admin có form đăng nhập", /ADMIN_TOKEN/.test(await login.text()) && /frame-ancestors 'none'/.test(login.headers.get("content-security-policy") || ""));
  // Chia khách theo chủ đề / ngôn ngữ (giám đốc 1/12): nút tư vấn → nguyên văn 2 bong bóng, lưu chủ đề + ngôn ngữ, chờ nhân viên
  const e6 = ev("UE6", "Tư vấn móng");
  await post([e6]);
  await replyFor(e6.replyToken);
  const m6 = outbound.find((o) => o.url.endsWith("/message/reply") && o.body.replyToken === e6.replyToken)?.body.messages || [];
  check("tư vấn móng (vi) → đúng 2 bong bóng giai đoạn A", m6.length === 2 && m6[0].text.endsWith(CONSULT.nail.vi.bubbles[0]) && m6[1].text === CONSULT.nail.vi.bubbles[1]);
  const row6 = (await admin({ act: "list" })).rows.find((r) => r.topic === "nail" && r.lang === "vi");
  check("lưu chủ đề + ngôn ngữ, khách chờ nhân viên", row6?.handoffStatus === "waiting" && row6?.mode === "human", row6 && `${row6.code} ${row6.topic}/${row6.lang}`);
  // 期間限定 ネイルモデル募集 (18/12): trong hạn → nguyên văn 2 bong bóng JSON + chuyển nhân viên móng; sau hạn (giờ Nhật > period[1]) → không nhắc
  const e8 = ev("UE8", "ネイルモデル希望です");
  await post([e8]);
  await replyFor(e8.replyToken);
  const m8 = outbound.find((o) => o.url.endsWith("/message/reply") && o.body.replyToken === e8.replyToken)?.body.messages || [];
  if (modelActive(Date.now())) {
    const row8 = (await admin({ act: "list" })).rows.find((r) => r.handoffBy === "model");
    check("làm mẫu nail (ja, trong hạn) → đúng 2 bong bóng JSON, chờ nhân viên móng", m8.length === 2 && m8[0].text.endsWith(CONSULT.model.ja.bubbles[0]) && m8[1].text === CONSULT.model.ja.bubbles[1] && row8?.topic === "nail" && row8?.handoffStatus === "waiting", row8 && `${row8.code} ${row8.topic}/${row8.lang}`);
  } else {
    check("làm mẫu nail sau hạn → bot không nhắc làm mẫu", m8.length > 0 && !m8.some((m) => /ネイルモデル募集/.test(m.text || "")));
  }
  // Ngôn ngữ (giám đốc 2/12): khách hỏi "英語話せますか" → xác nhận bằng tiếng Anh, nhớ; /admin › 返信テンプレ chọn sẵn tiếng của khách
  const r7 = await say("UE7", "英語話せますか");
  const row7 = (await admin({ act: "list" })).rows.find((r) => r.lang === "en");
  check("hỏi '英語話せますか' → trả lời chỉ tiếng Anh, nhớ tiếng Anh", /reply in English/.test(r7 || "") && !/[぀-ヿ]/.test(r7 || "") && !!row7, row7?.code);
  const lg = await mf.dispatchFetch("https://bot.example/admin/login", { method: "POST", redirect: "manual", headers: { origin: "https://bot.example", "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ token: ADMIN }).toString() });
  const ck = (lg.headers.get("set-cookie") || "").split(";")[0];
  const rp = await mf.dispatchFetch(`https://bot.example/admin/reply?code=${row7?.code}&tpl=hours`, { headers: { cookie: ck } });
  const rpHtml = await rp.text();
  check("/admin › 返信テンプレ: mặc định tiếng của khách, CSP chỉ cho script nút chép", rp.status === 200 && /<option value="en" selected>/.test(rpHtml) && /<textarea/.test(rpHtml) && /script-src 'sha256-/.test(rp.headers.get("content-security-policy") || ""), `HTTP ${rp.status}`);
  check("không có fetch nào ngoài api.line.me", outbound.every((o) => o.url.startsWith("https://api.line.me/")));

  // --- Giai đoạn B: bật AI (Claude API giả lập), kiểm SDK chạy được trong workerd và tham số gửi đi ---
  await mf.dispose();
  mf = makeMf({ BOT_MODE: "ai", AI_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "sk-ant-e2e-not-real", PRIVACY_URL: "https://yumebeautyspa.com/privacy/" });
  const askTxt = await say("UE9", "竹ノ塚駅はどちらの出口が近いですか？");
  check("hỏi khách đồng ý trước khi dùng AI (chưa gọi Claude)", /Anthropic社（米国）/.test(askTxt || "") && !outbound.some((o) => o.url.startsWith("https://api.anthropic.com/")));
  n++;
  const pb = { type: "postback", mode: "active", timestamp: Date.now(), source: { type: "user", userId: "UE9" }, webhookEventId: `E2E${n}${Date.now()}`, deliveryContext: { isRedelivery: false }, replyToken: `rt${n}`, postback: { data: "a=aic&v=1" } };
  await post([pb]);
  const ai = await replyFor(pb.replyToken);
  check("khách bấm đồng ý → AI trả lời câu vừa hỏi (qua kiểm duyệt)", /東口から徒歩1分/.test(ai || ""), ai?.split("\n").at(-1));
  const call = outbound.find((o) => o.url.startsWith("https://api.anthropic.com/v1/messages"));
  check(
    "gọi Claude: sonnet-5-5, thinking between_tools, effort low, 600 token, cache",
    call?.body?.model === "claude-sonnet-5-5" && call?.body?.thinking?.type === "between_tools" && call?.body?.output_config?.effort === "low" && call?.body?.max_tokens === 600 && call?.body?.system?.[0]?.cache_control?.type === "ephemeral",
    call ? `${call.body.model}/${call.body.thinking?.type}/${call.body.output_config?.effort}/${call.body.max_tokens}` : "không gọi"
  );
  check("bật fallback khi bị từ chối (server-side-fallback)", call?.body?.fallbacks === "default" && /server-side-fallback-2026-07-01/.test(call?.headers?.["anthropic-beta"] || ""));
  const adminDash = await mf.dispatchFetch("https://bot.example/admin/api", { method: "POST", headers: { authorization: `Bearer ${ADMIN}`, "content-type": "application/json" }, body: JSON.stringify({ act: "list" }) });
  check("admin API vẫn chạy khi bật AI", adminDash.status === 200);
  check("không gửi tin nhạy cảm cho AI", (await say("UE9", "電話番号は090-1234-5678です"), outbound.filter((o) => o.url.startsWith("https://api.anthropic.com/")).length === 1));
} finally {
  await mf.dispose();
  fs.rmSync(out, { recursive: true, force: true });
}

for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  (${r.detail})` : ""}`);
const fail = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - fail}/${results.length} đạt trong runtime workerd`);
process.exit(fail ? 1 : 0);
