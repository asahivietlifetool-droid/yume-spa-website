// Trang quản lý nhỏ cho giám đốc / quản lý / nhân viên (mở được trên PC và điện thoại): /admin
// - Danh sách khách chờ nhân viên: 未対応 (đỏ nếu chờ quá HANDOFF_ALERT_MIN phút trong giờ mở cửa) / 対応中 / 再開依頼.
// - Nhân viên: 対応開始 (nhận khách) · 自動応答に戻す (kết thúc, bật lại bot) · スタッフ対応にする · 名前を表示.
// - Chủ (ADMIN_TOKEN): thêm công tắc toàn cục off/faq/ai và xóa dữ liệu khách.
// - Nhật ký thao tác 90 ngày (ai, lúc nào, làm gì, mã khách nào).
// Đăng nhập: ADMIN_TOKEN (chủ) hoặc mật khẩu riêng của từng nhân viên trong secret ADMIN_USERS.
// Không lưu tên khách: nút "名前を表示" hỏi LINE tại chỗ rồi bỏ.
import { safeEqual, hmacBase64 } from "./line-api.js";
import { FACTS } from "./facts.js";

const COOKIE = "yadm";
const SESSION_HOURS = 12;
const LANG_LABEL = { ja: "日本語", vi: "Tiếng Việt", en: "English", tl: "Tagalog" };
const MODE_LABEL = { off: "停止 / Dừng", faq: "FAQのみ / Chỉ FAQ", ai: "FAQ＋AI" };
const STAFF_ACTS = new Set(["accept", "human", "bot", "name"]);

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const jst = (ms) => (ms ? new Date(ms + 9 * 3600e3).toISOString().slice(5, 16).replace("T", " ") : "-");
const jstHHMM = (ms) => new Date(ms + 9 * 3600e3).toISOString().slice(11, 16);

const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

const b64url = (s) => s.replace(/[+/=]/g, (c) => ({ "+": "-", "/": "_", "=": "" })[c]);
async function sign(key, exp, actor) {
  return b64url(await hmacBase64(key, `admin:${exp}:${actor}`));
}

/** Trả về tên người đăng nhập ("owner" hoặc tên nhân viên) nếu cookie hợp lệ. */
async function sessionActor(request, cfg, now) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)yadm=(\d+)\.([a-z0-9_-]{1,20})\.([\w-]+)/);
  if (!m) return null;
  const exp = Number(m[1]);
  if (exp < now()) return null;
  const actor = m[2];
  if (actor !== "owner" && !cfg.adminUsers.some((u) => u.name === actor)) return null;
  return safeEqual(await sign(cfg.adminToken, exp, actor), m[3]) ? actor : null;
}

/** Mật khẩu → tên người dùng. */
function actorForToken(cfg, token) {
  if (safeEqual(token, cfg.adminToken)) return "owner";
  for (const u of cfg.adminUsers) if (safeEqual(token, u.token)) return u.name;
  return null;
}

function bearerOk(request, cfg) {
  const h = request.headers.get("authorization") || "";
  return h.startsWith("Bearer ") && safeEqual(h.slice(7), cfg.adminToken);
}

function page(body, status = 200, extra = {}) {
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Yume LINE 管理</title>
<style>body{font-family:system-ui,"Yu Gothic UI","Segoe UI",sans-serif;margin:0;background:#fbf6ef;color:#3a2e2a}main{max-width:900px;margin:0 auto;padding:16px}h1{font-size:20px}h2{font-size:16px;margin-top:24px}
table{width:100%;border-collapse:collapse;background:#fff}th,td{padding:8px;border-bottom:1px solid #eadfce;text-align:left;font-size:14px;vertical-align:top}
button,input{font:inherit;padding:8px 12px;border-radius:6px;border:1px solid #b08d57;background:#fff;color:#3a2e2a}button.on,button.main{background:#b08d57;color:#fff}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}form{display:inline}small{color:#7a6a60}.err{color:#a00}
.st{display:inline-block;padding:2px 8px;border-radius:10px;font-size:13px;font-weight:600}.st-red{background:#fde2e1;color:#a00}.st-yellow{background:#fff3d6;color:#8a5a00}.st-green{background:#e3f4e1;color:#1d6b2a}.st-blue{background:#e1ecfb;color:#1d4f91}.st-grey{background:#eee;color:#555}
tr.alert td{background:#fff6f5}</style></head><body><main>${body}</main></body></html>`;
  return new Response(html, { status, headers: { ...HEADERS, ...extra } });
}

function loginPage(msg = "") {
  return page(`<h1>Yume LINE 管理 / Quản lý LINE</h1>${msg ? `<p class="err">${esc(msg)}</p>` : ""}
<form method="post" action="/admin/login"><div class="row"><input type="password" name="token" autocomplete="current-password" placeholder="ADMIN_TOKEN / mật khẩu nhân viên" required><button>ログイン / Đăng nhập</button></div></form>`);
}

/** Chi phí AI theo yên + cảnh báo chạm trần (khi đó bot tự chạy FAQ + mời gặp nhân viên). */
function aiBox(cfg, usage) {
  const yenOf = (x) => Math.round((x.usd || 0) * cfg.usdJpy);
  const cache = (x) => {
    const r = x.cacheRead || 0;
    const tot = r + (x.cacheWrite || 0);
    return tot ? ` · cache trúng ${Math.round((r / tot) * 100)}%` : "";
  };
  const warn = [];
  if (usage.month.capHitAt) warn.push(`Tháng này đã chạm trần ¥${cfg.aiMonthlyJpy} lúc ${jst(usage.month.capHitAt)} → bot đang trả lời FAQ + mời gặp nhân viên tới hết tháng.`);
  if (usage.day.capHitAt) warn.push(`Hôm nay đã chạm trần ngày ¥${cfg.aiDailyJpy} lúc ${jst(usage.day.capHitAt)} → AI nghỉ tới 0:00 JST.`);
  if (cfg.aiConsent === "required" && !cfg.privacyUrl) warn.push("Chưa đặt PRIVACY_URL (trang chính sách quyền riêng tư) → AI không chạy dù đã bật.");
  return `<p><small>AI (${esc(cfg.aiModel)}): hôm nay ${usage.day.n || 0} lần, ~¥${yenOf(usage.day)} / trần ¥${cfg.aiDailyJpy} · tháng này ${usage.month.n || 0} lần, ~¥${yenOf(usage.month)} / trần ¥${cfg.aiMonthlyJpy}${cache(usage.month)} · tỷ giá ¥${cfg.usdJpy}/USD</small></p>${warn.map((w) => `<p class="err">${esc(w)}</p>`).join("")}`;
}

/** Trạng thái một khách + màu (đỏ = chờ quá hạn trong giờ mở cửa). */
function statusOf(r, cfg, nowMs) {
  if (r.mode !== "human") return { cls: "st-grey", label: "自動応答 / Tự động", alert: false };
  if (r.handoffStatus === "active") {
    if (r.resumeRequestedAt) return { cls: "st-blue", label: `再開依頼 / Khách xin bật lại (${jst(r.resumeRequestedAt)})`, alert: false };
    return { cls: "st-green", label: `対応中 / Đang xử lý${r.acceptedBy ? ` (${r.acceptedBy})` : ""}`, alert: false };
  }
  const waitedMin = Math.floor((nowMs - (r.handoffAt || nowMs)) / 60000);
  const hhmm = jstHHMM(nowMs);
  const open = hhmm >= FACTS.open && hhmm < FACTS.close;
  const overdue = open && waitedMin >= cfg.waitAlertMin;
  const extra = r.resumeRequestedAt ? " · khách xin bật lại" : "";
  return { cls: overdue ? "st-red" : "st-yellow", label: `未対応 / Chưa nhận · chờ ${waitedMin} phút${open ? "" : " (ngoài giờ)"}${extra}`, alert: overdue };
}

async function dashboard({ cfg, store, now, actor, notice = "", reveal = null }) {
  const nowMs = now();
  const owner = actor === "owner";
  const g = await store.getGlobal({});
  const mode = g.botMode || cfg.botMode;
  const usage = await store.usage({ now: nowMs });
  const rows = await store.listUsers({ now: nowMs, sinceDays: 14 });
  const st = await store.stats({ now: nowMs, days: 7 });
  const audit = await store.auditList({ limit: 30 });
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "-");
  const statRows = st
    .map((s) => {
      const answered = (s.events || 0) - Object.entries(s).filter(([k]) => k.startsWith("skip_")).reduce((a, [, v]) => a + v, 0);
      const unknown = (s.i_unknown || 0) + (s.i_unknown_intent || 0);
      return `<tr><td>${esc(s.date.slice(5))}</td><td>${s.events || 0}</td><td>${pct(unknown, answered)}</td><td>${s.i_handoff || 0}</td><td>${s.ai_ok || 0} / ${(s.ai_rejected || 0) + (s.ai_timeout || 0) + (s.ai_error || 0) + (s.ai_truncated || 0)} / ${(s.ai_limit_budget_month || 0) + (s.ai_limit_budget_day || 0)}</td><td>${(s.i_pii || 0) + (s.i_health || 0)}</td><td>${s.reply_error || 0}</td></tr>`;
    })
    .join("");
  const modeBtns = owner
    ? `<h2>自動応答 全体 / Chế độ toàn bộ</h2><div class="row">${["off", "faq", "ai"]
        .map((m) => `<form method="post" action="/admin/action"><input type="hidden" name="global" value="${m}"><button class="${m === mode ? "on" : ""}">${esc(MODE_LABEL[m])}</button></form>`)
        .join("")}</div>
<p><small>停止 = bot không trả lời gì, nhân viên chat tay toàn bộ. FAQのみ = chỉ câu trả lời cố định. FAQ＋AI = thêm AI cho câu lạ (chỉ khi giám đốc đã duyệt, có ANTHROPIC_API_KEY và PRIVACY_URL; khách phải bấm đồng ý trước).</small></p>`
    : `<p><small>Chế độ toàn bộ: ${esc(MODE_LABEL[mode])} (chỉ chủ đổi được)</small></p>`;
  const human = rows.filter((r) => r.mode === "human");
  const waiting = human.filter((r) => r.handoffStatus !== "active");
  const overdue = waiting.filter((r) => statusOf(r, cfg, nowMs).alert);
  const resumeReq = human.filter((r) => r.resumeRequestedAt);
  const btn = (code, act, label, main = false) => `<form method="post" action="/admin/action"><input type="hidden" name="code" value="${esc(code)}"><input type="hidden" name="act" value="${act}"><button${main ? ' class="main"' : ""}>${label}</button></form>`;
  const tr = rows
    .map((r) => {
      const s = statusOf(r, cfg, nowMs);
      const name = reveal && reveal.code === r.code ? `<br><small>LINE名: ${esc(reveal.name || "(取得できません)")}</small>` : "";
      const acts = [];
      if (r.mode === "human" && r.handoffStatus !== "active") acts.push(btn(r.code, "accept", "対応開始 / Nhận khách", true));
      if (r.mode === "human") acts.push(btn(r.code, "bot", "自動応答に戻す / Kết thúc, bật lại tự động", r.handoffStatus === "active" && !!r.resumeRequestedAt));
      else acts.push(btn(r.code, "human", "スタッフ対応にする / Chuyển nhân viên"));
      acts.push(btn(r.code, "name", "名前を表示 / Xem tên"));
      if (owner) acts.push(`<form method="post" action="/admin/action"><input type="hidden" name="code" value="${esc(r.code)}"><input type="hidden" name="act" value="delete"><label><input type="checkbox" name="confirm" value="1" required> 確認</label> <button>データ削除 / Xóa</button></form>`);
      return `<tr class="${s.alert ? "alert" : ""}"><td><b>${esc(r.code)}</b>${name}</td><td><span class="st ${s.cls}">${esc(s.label)}</span></td><td>${esc(LANG_LABEL[r.lang] || "-")}</td><td>${esc(jst(r.lastActive))}${r.mode === "human" ? `<br><small>切替 ${esc(jst(r.handoffAt))} (${esc(r.handoffBy || "-")})</small>` : ""}</td><td><div class="row">${acts.join("")}</div></td></tr>`;
    })
    .join("");
  const auditRows = audit.map((a) => `<tr><td>${esc(jst(a.at))}</td><td>${esc(a.actor)}</td><td>${esc(a.action)}</td><td>${esc(a.code || "")}</td></tr>`).join("");
  return page(`<h1>Yume LINE 管理 / Quản lý LINE</h1><p><small>Đăng nhập: ${esc(actor)}</small></p>${notice ? `<p>${esc(notice)}</p>` : ""}
${overdue.length ? `<p class="err">Có ${overdue.length} khách chờ nhân viên quá ${cfg.waitAlertMin} phút – bấm 対応開始 rồi trả lời trong chat LINE.</p>` : ""}
<p><span class="st st-yellow">未対応 ${waiting.length}</span> <span class="st st-red">quá hạn ${overdue.length}</span> <span class="st st-green">対応中 ${human.length - waiting.length}</span> <span class="st st-blue">再開依頼 ${resumeReq.length}</span></p>
<h2>会話（14日以内）/ Cuộc trò chuyện</h2>
<p><small>Quy trình: khách xin gặp nhân viên → hiện <b>未対応</b> → người trả lời bấm <b>対応開始</b> (tránh 2 người cùng trả lời từ PC và điện thoại) → trả lời trong chat LINE → xong bấm <b>自動応答に戻す</b>. Khách bấm "自動応答の再開を依頼" chỉ hiện <b>再開依頼</b>, bot chưa tự bật lại. 受付番号 = mã bot gửi cho khách (thấy trong chat LINE).</small></p>
<table><thead><tr><th>受付番号</th><th>状態</th><th>言語</th><th>最終 (JST)</th><th>操作</th></tr></thead><tbody>${tr || `<tr><td colspan="5">なし</td></tr>`}</tbody></table>
${modeBtns}
${aiBox(cfg, usage)}
<h2>品質 7日間 / Chất lượng 7 ngày</h2>
<p><small>Chỉ đếm, không lưu nội dung tin nhắn. "Không hiểu" cao → thêm từ khóa (src/intents.js) hoặc bật AI. "AI bị chặn" = câu AI sai giá/giờ/link/từ cấm nên bot gửi câu dự phòng.</small></p>
<table><thead><tr><th>日付</th><th>Tin</th><th>Không hiểu</th><th>Chuyển NV</th><th>AI đạt / chặn / về FAQ do trần</th><th>Nhạy cảm</th><th>Lỗi gửi</th></tr></thead><tbody>${statRows}</tbody></table>
<h2>操作ログ / Nhật ký thao tác (30 dòng gần nhất)</h2>
<table><thead><tr><th>JST</th><th>Người</th><th>Thao tác</th><th>Mã</th></tr></thead><tbody>${auditRows || `<tr><td colspan="4">なし</td></tr>`}</tbody></table>
<form method="post" action="/admin/logout" style="display:block;margin-top:24px"><button>ログアウト / Đăng xuất</button></form>`);
}

async function form(request) {
  const t = await request.text();
  return Object.fromEntries(new URLSearchParams(t));
}

function sameOrigin(request, url) {
  const o = request.headers.get("origin");
  return !o || o === url.origin;
}

export async function handleAdmin(request, { cfg, store, line, now }) {
  if (!cfg.adminToken) return new Response("not found", { status: 404 });
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/admin";
  const audit = (actor, action, code = null) => store.audit({ now: now(), actor, action, code }).catch(() => {});

  // API cho script / kiểm thử (Bearer ADMIN_TOKEN = quyền chủ)
  if (path === "/admin/api") {
    if (!bearerOk(request, cfg)) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
    const b = await request.json().catch(() => ({}));
    if (b.act === "mode") {
      const r = await store.setModeByCode({ code: b.code, mode: b.mode, now: now(), by: b.by || "api" });
      await audit("api", `mode:${b.mode}`, b.code);
      return Response.json(r);
    }
    if (b.act === "global") {
      await audit("api", `global:${b.botMode}`);
      return Response.json({ ok: true, global: await store.setGlobal({ botMode: b.botMode }) });
    }
    if (b.act === "list") return Response.json({ ok: true, rows: (await store.listUsers({ now: now() })).map(({ userId, ...r }) => r) });
    if (b.act === "audit") return Response.json({ ok: true, rows: await store.auditList({ limit: 100 }) });
    if (b.act === "delete") {
      const userId = await store.byCode({ code: b.code });
      if (userId) await store.deleteUser({ userId });
      await audit("api", "delete", b.code);
      return Response.json({ ok: !!userId });
    }
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  if (path === "/admin/login" && request.method === "POST") {
    if (!sameOrigin(request, url)) return new Response("forbidden", { status: 403 });
    const f = await form(request);
    const actor = actorForToken(cfg, f.token || "");
    const gate = await store.loginAttempt({ now: now(), ok: !!actor });
    if (!gate.allowed) return loginPage("Quá nhiều lần sai. Thử lại sau 15 phút. / しばらくしてからお試しください。");
    if (!actor) {
      await audit("?", "login_failed");
      return loginPage("Mật khẩu không đúng. / パスワードが違います。");
    }
    await audit(actor, "login");
    const exp = now() + SESSION_HOURS * 3600e3;
    const cookie = `${COOKIE}=${exp}.${actor}.${await sign(cfg.adminToken, exp, actor)}; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`;
    return new Response(null, { status: 303, headers: { Location: "/admin", "Set-Cookie": cookie, "Cache-Control": "no-store" } });
  }

  const actor = await sessionActor(request, cfg, now);
  if (!actor) return request.method === "GET" ? loginPage() : new Response("unauthorized", { status: 401 });

  if (path === "/admin/logout" && request.method === "POST") {
    await audit(actor, "logout");
    return new Response(null, { status: 303, headers: { Location: "/admin", "Set-Cookie": `${COOKIE}=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict` } });
  }

  if (path === "/admin/action" && request.method === "POST") {
    if (!sameOrigin(request, url)) return new Response("forbidden", { status: 403 });
    const f = await form(request);
    const owner = actor === "owner";
    if (f.global) {
      if (!owner) return dashboard({ cfg, store, now, actor, notice: "Chỉ chủ (ADMIN_TOKEN) đổi được chế độ toàn bộ." });
      await store.setGlobal({ botMode: f.global });
      await audit(actor, `global:${f.global}`);
      return dashboard({ cfg, store, now, actor, notice: `Chế độ toàn bộ: ${MODE_LABEL[f.global] || "-"}` });
    }
    const code = String(f.code || "").replace(/\D/g, "");
    if (!owner && !STAFF_ACTS.has(f.act)) return dashboard({ cfg, store, now, actor, notice: "Thao tác này chỉ chủ làm được." });
    if (f.act === "human" || f.act === "bot" || f.act === "accept") {
      const r = await store.setModeByCode({ code, mode: f.act, now: now(), by: actor });
      if (r.ok) await audit(actor, f.act, code);
      const label = { human: "スタッフ対応中 / Nhân viên xử lý", accept: "対応中 / Đã nhận khách", bot: "自動応答 / Tự động" }[f.act];
      return dashboard({ cfg, store, now, actor, notice: r.ok ? `${code}: ${label}` : `${code}: không thực hiện được (${r.error})` });
    }
    if (f.act === "name") {
      const userId = await store.byCode({ code });
      const name = userId && line ? await line.profileName(userId).catch(() => null) : null;
      await audit(actor, "show_name", code);
      return dashboard({ cfg, store, now, actor, reveal: { code, name } });
    }
    if (f.act === "delete" && f.confirm === "1") {
      const userId = await store.byCode({ code });
      if (userId) await store.deleteUser({ userId });
      await audit(actor, "delete", code);
      return dashboard({ cfg, store, now, actor, notice: userId ? `${code}: đã xóa dữ liệu` : `${code}: không tìm thấy` });
    }
    return dashboard({ cfg, store, now, actor, notice: "Thao tác không hợp lệ" });
  }

  return dashboard({ cfg, store, now, actor });
}
