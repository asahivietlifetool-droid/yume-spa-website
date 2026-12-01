// Trang quản lý nhỏ cho giám đốc / quản lý (mở được trên PC và điện thoại): /admin
// - Xem cuộc trò chuyện đang "スタッフ対応中" theo mã hỗ trợ (bot báo mã này cho khách, nhân viên thấy trong màn hình chat LINE).
// - Bật lại tự động (自動応答に戻す) / chuyển sang nhân viên / xóa dữ liệu một khách.
// - Công tắc toàn cục: dừng hẳn bot (off) / chỉ câu trả lời cố định (faq) / cố định + AI (ai).
// Đăng nhập bằng ADMIN_TOKEN (Cloudflare secret). Không lưu tên khách: nút "名前を表示" hỏi LINE tại chỗ rồi bỏ.
import { safeEqual, hmacBase64 } from "./line-api.js";

const COOKIE = "yadm";
const SESSION_HOURS = 12;
const LANG_LABEL = { ja: "日本語", vi: "Tiếng Việt", en: "English", tl: "Tagalog" };
const MODE_LABEL = { off: "停止 / Dừng", faq: "FAQのみ / Chỉ FAQ", ai: "FAQ＋AI" };

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const jst = (ms) => (ms ? new Date(ms + 9 * 3600e3).toISOString().slice(5, 16).replace("T", " ") : "-");

const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

async function sign(token, exp) {
  return (await hmacBase64(token, `admin:${exp}`)).replace(/[+/=]/g, (c) => ({ "+": "-", "/": "_", "=": "" })[c]);
}

async function hasSession(request, cfg, now) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)yadm=(\d+)\.([\w-]+)/);
  if (!m) return false;
  const exp = Number(m[1]);
  if (exp < now()) return false;
  return safeEqual(await sign(cfg.adminToken, exp), m[2]);
}

function bearerOk(request, cfg) {
  const h = request.headers.get("authorization") || "";
  return h.startsWith("Bearer ") && safeEqual(h.slice(7), cfg.adminToken);
}

function page(body, status = 200, extra = {}) {
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Yume LINE 管理</title>
<style>body{font-family:system-ui,"Yu Gothic UI","Segoe UI",sans-serif;margin:0;background:#fbf6ef;color:#3a2e2a}main{max-width:860px;margin:0 auto;padding:16px}h1{font-size:20px}h2{font-size:16px;margin-top:24px}
table{width:100%;border-collapse:collapse;background:#fff}th,td{padding:8px;border-bottom:1px solid #eadfce;text-align:left;font-size:14px;vertical-align:top}
button,input{font:inherit;padding:8px 12px;border-radius:6px;border:1px solid #b08d57;background:#fff;color:#3a2e2a}button.on{background:#b08d57;color:#fff}.human{color:#a0522d;font-weight:600}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}form{display:inline}small{color:#7a6a60}.err{color:#a00}</style></head><body><main>${body}</main></body></html>`;
  return new Response(html, { status, headers: { ...HEADERS, ...extra } });
}

function loginPage(msg = "") {
  return page(`<h1>Yume LINE 管理 / Quản lý LINE</h1>${msg ? `<p class="err">${esc(msg)}</p>` : ""}
<form method="post" action="/admin/login"><div class="row"><input type="password" name="token" autocomplete="current-password" placeholder="ADMIN_TOKEN" required><button>ログイン / Đăng nhập</button></div></form>`);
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
  return `<p><small>AI (${esc(cfg.aiModel)}): hôm nay ${usage.day.n || 0} lần, ~¥${yenOf(usage.day)} / trần ¥${cfg.aiDailyJpy} · tháng này ${usage.month.n || 0} lần, ~¥${yenOf(usage.month)} / trần ¥${cfg.aiMonthlyJpy}${cache(usage.month)} · tỷ giá ¥${cfg.usdJpy}/USD</small></p>${warn.map((w) => `<p class="err">${esc(w)}</p>`).join("")}`;
}

async function dashboard({ cfg, store, now, notice = "", reveal = null }) {
  const g = await store.getGlobal({});
  const mode = g.botMode || cfg.botMode;
  const usage = await store.usage({ now: now() });
  const rows = await store.listUsers({ now: now(), sinceDays: 14 });
  const human = rows.filter((r) => r.mode === "human").length;
  const st = await store.stats({ now: now(), days: 7 });
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "-");
  const statRows = st
    .map((s) => {
      const answered = (s.events || 0) - Object.entries(s).filter(([k]) => k.startsWith("skip_")).reduce((a, [, v]) => a + v, 0);
      const unknown = (s.i_unknown || 0) + (s.i_unknown_intent || 0);
      return `<tr><td>${esc(s.date.slice(5))}</td><td>${s.events || 0}</td><td>${pct(unknown, answered)}</td><td>${s.i_handoff || 0}</td><td>${s.ai_ok || 0} / ${(s.ai_rejected || 0) + (s.ai_timeout || 0) + (s.ai_error || 0) + (s.ai_truncated || 0)} / ${(s.ai_limit_budget_month || 0) + (s.ai_limit_budget_day || 0)}</td><td>${(s.i_pii || 0) + (s.i_health || 0)}</td><td>${s.reply_error || 0}</td></tr>`;
    })
    .join("");
  const modeBtns = ["off", "faq", "ai"]
    .map((m) => `<form method="post" action="/admin/action"><input type="hidden" name="global" value="${m}"><button class="${m === mode ? "on" : ""}">${esc(MODE_LABEL[m])}</button></form>`)
    .join("");
  const tr = rows
    .map((r) => {
      const isHuman = r.mode === "human";
      const name = reveal && reveal.code === r.code ? `<br><small>LINE名: ${esc(reveal.name || "(取得できません)")}</small>` : "";
      return `<tr><td><b>${esc(r.code)}</b>${name}</td><td class="${isHuman ? "human" : ""}">${isHuman ? "スタッフ対応中<br><small>Nhân viên đang xử lý</small>" : "自動応答<br><small>Tự động</small>"}</td><td>${esc(LANG_LABEL[r.lang] || "-")}</td><td>${esc(jst(r.lastActive))}${isHuman ? `<br><small>切替 ${esc(jst(r.handoffAt))} (${esc(r.handoffBy || "-")})</small>` : ""}</td>
<td><div class="row">
<form method="post" action="/admin/action"><input type="hidden" name="code" value="${esc(r.code)}"><input type="hidden" name="act" value="${isHuman ? "bot" : "human"}"><button>${isHuman ? "自動応答に戻す / Bật lại tự động" : "スタッフ対応にする / Chuyển nhân viên"}</button></form>
<form method="post" action="/admin/action"><input type="hidden" name="code" value="${esc(r.code)}"><input type="hidden" name="act" value="name"><button>名前を表示 / Xem tên</button></form>
<form method="post" action="/admin/action"><input type="hidden" name="code" value="${esc(r.code)}"><input type="hidden" name="act" value="delete"><label><input type="checkbox" name="confirm" value="1" required> 確認</label> <button>データ削除 / Xóa</button></form>
</div></td></tr>`;
    })
    .join("");
  return page(`<h1>Yume LINE 管理 / Quản lý LINE</h1>${notice ? `<p>${esc(notice)}</p>` : ""}
<h2>自動応答 全体 / Chế độ toàn bộ</h2><div class="row">${modeBtns}</div>
<p><small>停止 = bot không trả lời gì, nhân viên chat tay toàn bộ. FAQのみ = chỉ câu trả lời cố định. FAQ＋AI = thêm AI cho câu lạ (chỉ bật khi giám đốc đã duyệt và có ANTHROPIC_API_KEY).</small></p>
${aiBox(cfg, usage)}
<h2>品質 7日間 / Chất lượng 7 ngày</h2>
<p><small>Chỉ đếm, không lưu nội dung tin nhắn. "Không hiểu" cao → thêm từ khóa (src/intents.js) hoặc bật AI. "AI bị chặn" = câu AI sai giá/giờ/link/từ cấm nên bot gửi câu dự phòng.</small></p>
<table><thead><tr><th>日付</th><th>Tin</th><th>Không hiểu</th><th>Chuyển NV</th><th>AI đạt / chặn / về FAQ do trần</th><th>Nhạy cảm</th><th>Lỗi gửi</th></tr></thead><tbody>${statRows}</tbody></table>
<h2>会話（14日以内）/ Cuộc trò chuyện · スタッフ対応中 ${human}</h2>
<p><small>受付番号 = mã hỗ trợ bot gửi cho khách khi chuyển nhân viên (nhân viên thấy trong màn hình chat LINE). Nhân viên muốn tự nhận một khách chưa có mã: bấm "名前を表示" để khớp tên LINE, rồi "スタッフ対応にする".</small></p>
<table><thead><tr><th>受付番号</th><th>状態</th><th>言語</th><th>最終 (JST)</th><th>操作</th></tr></thead><tbody>${tr || `<tr><td colspan="5">なし</td></tr>`}</tbody></table>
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

  // API cho script / kiểm thử (Bearer ADMIN_TOKEN)
  if (path === "/admin/api") {
    if (!bearerOk(request, cfg)) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
    const b = await request.json().catch(() => ({}));
    if (b.act === "mode") return Response.json(await store.setModeByCode({ code: b.code, mode: b.mode, now: now(), by: b.by || "staff" }));
    if (b.act === "global") return Response.json({ ok: true, global: await store.setGlobal({ botMode: b.botMode }) });
    if (b.act === "list") return Response.json({ ok: true, rows: (await store.listUsers({ now: now() })).map(({ userId, ...r }) => r) });
    if (b.act === "delete") {
      const userId = await store.byCode({ code: b.code });
      if (userId) await store.deleteUser({ userId });
      return Response.json({ ok: !!userId });
    }
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  if (path === "/admin/login" && request.method === "POST") {
    if (!sameOrigin(request, url)) return new Response("forbidden", { status: 403 });
    const f = await form(request);
    const ok = safeEqual(f.token || "", cfg.adminToken);
    const gate = await store.loginAttempt({ now: now(), ok });
    if (!gate.allowed) return loginPage("Quá nhiều lần sai. Thử lại sau 15 phút. / しばらくしてからお試しください。");
    if (!ok) return loginPage("ADMIN_TOKEN không đúng. / トークンが違います。");
    const exp = now() + SESSION_HOURS * 3600e3;
    const cookie = `${COOKIE}=${exp}.${await sign(cfg.adminToken, exp)}; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`;
    return new Response(null, { status: 303, headers: { Location: "/admin", "Set-Cookie": cookie, "Cache-Control": "no-store" } });
  }

  const authed = await hasSession(request, cfg, now);
  if (!authed) return request.method === "GET" ? loginPage() : new Response("unauthorized", { status: 401 });

  if (path === "/admin/logout" && request.method === "POST") {
    return new Response(null, { status: 303, headers: { Location: "/admin", "Set-Cookie": `${COOKIE}=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict` } });
  }

  if (path === "/admin/action" && request.method === "POST") {
    if (!sameOrigin(request, url)) return new Response("forbidden", { status: 403 });
    const f = await form(request);
    if (f.global) {
      await store.setGlobal({ botMode: f.global });
      return dashboard({ cfg, store, now, notice: `Chế độ toàn bộ: ${MODE_LABEL[f.global] || "-"}` });
    }
    const code = String(f.code || "").replace(/\D/g, "");
    if (f.act === "human" || f.act === "bot") {
      const r = await store.setModeByCode({ code, mode: f.act, now: now(), by: "staff" });
      return dashboard({ cfg, store, now, notice: r.ok ? `${code}: ${f.act === "human" ? "スタッフ対応中 / Nhân viên xử lý" : "自動応答 / Tự động"}` : `${code}: không tìm thấy` });
    }
    if (f.act === "name") {
      const userId = await store.byCode({ code });
      const name = userId && line ? await line.profileName(userId).catch(() => null) : null;
      return dashboard({ cfg, store, now, reveal: { code, name } });
    }
    if (f.act === "delete" && f.confirm === "1") {
      const userId = await store.byCode({ code });
      if (userId) await store.deleteUser({ userId });
      return dashboard({ cfg, store, now, notice: userId ? `${code}: đã xóa dữ liệu` : `${code}: không tìm thấy` });
    }
    return dashboard({ cfg, store, now, notice: "Thao tác không hợp lệ" });
  }

  return dashboard({ cfg, store, now });
}
