// Trang quản lý nhỏ cho giám đốc / quản lý / nhân viên (mở được trên PC và điện thoại): /admin
// - Hộp thư chia theo chủ đề (móng / da mặt) và ngôn ngữ (ja / vi / en / tl):
//   "Khách của tôi" (mặc định của nhân viên) = khách giao cho mình + khách chưa giao khớp kỹ năng của mình
//   + khách không ai có kỹ năng phù hợp (để không sót). Tab "Tất cả" thấy hết. Chủ (ADMIN_TOKEN) mặc định thấy tất cả.
// - Danh sách khách chờ nhân viên: 未対応 (đỏ nếu chờ quá HANDOFF_ALERT_MIN phút trong giờ mở cửa) / 対応中 / 再開依頼.
// - Nhân viên: 対応開始 (nhận khách, thành người phụ trách) · 自動応答に戻す · スタッフ対応にする · 担当変更 (giao cho người khác) · 名前を表示.
// - Chủ (ADMIN_TOKEN): thêm công tắc toàn cục off/faq/ai và xóa dữ liệu khách.
// - 返信テンプレ / Câu mẫu (giám đốc 2/12): chọn câu bot đã soạn sẵn + ngôn ngữ (mặc định = ngôn ngữ của khách) → xem, chép
//   vào chat LINE; ADMIN_SEND=push thì có thêm nút gửi thẳng (Push API, tính vào hạn mức tin).
// - Nhật ký thao tác 90 ngày (ai, lúc nào, làm gì, mã khách nào).
// Đăng nhập: ADMIN_TOKEN (chủ) hoặc mật khẩu riêng của từng nhân viên trong secret ADMIN_USERS (kèm kỹ năng, xem config.js).
// Không lưu tên khách: nút "名前を表示" hỏi LINE tại chỗ rồi bỏ.
import { safeEqual, hmacBase64, sha256Hex } from "./line-api.js";
import { FACTS } from "./facts.js";
import { ALL_TOPICS, ALL_LANGS } from "./config.js";
import { STAFF_TEMPLATES, renderTemplate } from "./answers.js";

const COOKIE = "yadm";
const SESSION_HOURS = 12;
const LANG_LABEL = { ja: "日本語", vi: "Tiếng Việt", en: "English", tl: "Tagalog" };
const LANG_SHORT = { ja: "ja", vi: "vi", en: "en", tl: "tl" };
const TOPIC_LABEL = { nail: "ネイル / Móng", skin: "肌 / Da mặt" };
const MODE_LABEL = { off: "停止 / Dừng", faq: "FAQのみ / Chỉ FAQ", ai: "FAQ＋AI" };
const STAFF_ACTS = new Set(["accept", "human", "bot", "name", "assign"]);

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

// ---------- Chia khách theo kỹ năng ----------
const staffOf = (cfg, name) => cfg.adminUsers.find((u) => u.name === name) || null;
const validAssignee = (cfg, name) => name === "owner" || !!staffOf(cfg, name);
/** Khách có chủ đề + ngôn ngữ nằm trong kỹ năng của nhân viên (chưa rõ chủ đề → ai biết ngôn ngữ cũng thấy). */
const covers = (u, r) => (!r.topic || u.topics.includes(r.topic)) && u.langs.includes(r.lang || "ja");
/** Người phụ trách hiện hành (bỏ qua tên không còn trong ADMIN_USERS). */
const assigneeOf = (cfg, r) => (r.assignee && validAssignee(cfg, r.assignee) ? r.assignee : null);
/** Không ai có kỹ năng phù hợp → hiện cho mọi người để không sót khách. */
const orphan = (cfg, r) => !assigneeOf(cfg, r) && !cfg.adminUsers.some((u) => covers(u, r));

export function isMine(cfg, actor, r) {
  const a = assigneeOf(cfg, r);
  if (a) return a === actor;
  if (orphan(cfg, r)) return true;
  if (actor === "owner") return false;
  const me = staffOf(cfg, actor);
  return !!me && covers(me, r);
}

function skillText(u) {
  const t = u.topics.length === ALL_TOPICS.length ? "Móng + Da mặt" : u.topics.map((x) => TOPIC_LABEL[x].split(" / ")[1]).join(" + ");
  const l = u.langs.length === ALL_LANGS.length ? "mọi ngôn ngữ" : u.langs.map((x) => LANG_SHORT[x]).join(", ");
  return `${t} · ${l}`;
}

/** Bộ lọc đang xem (từ URL khi mở trang, từ ô ẩn khi bấm nút) – giữ nguyên sau mỗi thao tác. */
function viewOf(src, owner) {
  const view = src.view === "all" || src.view === "mine" ? src.view : owner ? "all" : "mine";
  const topic = ["nail", "skin", "none"].includes(src.topic) ? src.topic : "";
  const lang = ALL_LANGS.includes(src.lang) ? src.lang : "";
  return { view, topic, lang };
}
const qs = (v, over = {}) => {
  const o = { ...v, ...over };
  return new URLSearchParams(Object.entries(o).filter(([, x]) => x)).toString();
};
const keepFields = (v) => Object.entries(v).filter(([, x]) => x).map(([k, x]) => `<input type="hidden" name="${k}" value="${esc(x)}">`).join("");

// Nút "chép" trên trang câu mẫu: script nội tuyến duy nhất, cho phép đúng mã băm của nó trong CSP (không mở script khác).
const COPY_JS = `document.querySelectorAll("button[data-copy]").forEach(function(b){b.addEventListener("click",function(){var t=document.getElementById(b.getAttribute("data-copy"));t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand("copy")}b.textContent="コピー済 / Đã chép"})});`;
let COPY_HASH = null;
async function copyCsp() {
  if (!COPY_HASH) {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(COPY_JS));
    let s = "";
    for (const b of new Uint8Array(d)) s += String.fromCharCode(b);
    COPY_HASH = btoa(s);
  }
  return `${HEADERS["Content-Security-Policy"]}; script-src 'sha256-${COPY_HASH}'`;
}

function page(body, status = 200, extra = {}) {
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Yume LINE 管理</title>
<style>body{font-family:system-ui,"Yu Gothic UI","Segoe UI",sans-serif;margin:0;background:#fbf6ef;color:#3a2e2a}main{max-width:960px;margin:0 auto;padding:16px}h1{font-size:20px}h2{font-size:16px;margin-top:24px}
table{width:100%;border-collapse:collapse;background:#fff}th,td{padding:8px;border-bottom:1px solid #eadfce;text-align:left;font-size:14px;vertical-align:top}
button,input,select{font:inherit;padding:8px 12px;border-radius:6px;border:1px solid #b08d57;background:#fff;color:#3a2e2a}button.on,button.main{background:#b08d57;color:#fff}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}form{display:inline}small{color:#7a6a60}.err{color:#a00}
.tabs{display:flex;gap:8px;margin:12px 0}.tabs a{padding:8px 14px;border:1px solid #b08d57;border-radius:6px;text-decoration:none;color:#3a2e2a;background:#fff}.tabs a.on{background:#b08d57;color:#fff}a.btn{display:inline-block;padding:8px 12px;border:1px solid #b08d57;border-radius:6px;text-decoration:none;color:#3a2e2a;background:#fff}
.st{display:inline-block;padding:2px 8px;border-radius:10px;font-size:13px;font-weight:600}.st-red{background:#fde2e1;color:#a00}.st-yellow{background:#fff3d6;color:#8a5a00}.st-green{background:#e3f4e1;color:#1d6b2a}.st-blue{background:#e1ecfb;color:#1d4f91}.st-grey{background:#eee;color:#555}
.tag{display:inline-block;padding:1px 6px;border-radius:4px;background:#f3ebe0;font-size:13px;margin:0 4px 4px 0}tr.alert td{background:#fff6f5}</style></head><body><main>${body}</main></body></html>`;
  return new Response(html, { status, headers: { ...HEADERS, ...extra } });
}

function loginPage(msg = "") {
  return page(`<h1>Yume LINE 管理 / Quản lý LINE</h1>${msg ? `<p class="err">${esc(msg)}</p>` : ""}
<form method="post" action="/admin/login"><div class="row"><input type="password" name="token" autocomplete="current-password" placeholder="ADMIN_TOKEN / mật khẩu nhân viên" aria-label="Mật khẩu" required><button>ログイン / Đăng nhập</button></div></form>`);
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

function assignForm(cfg, r, v) {
  const cur = assigneeOf(cfg, r) || "";
  const opts = [`<option value=""${cur ? "" : " selected"}>未割当 / Chưa giao</option>`, `<option value="owner"${cur === "owner" ? " selected" : ""}>owner (Chủ)</option>`]
    .concat(
      cfg.adminUsers
        .slice()
        .sort((a, b) => Number(covers(b, r)) - Number(covers(a, r)))
        .map((u) => `<option value="${esc(u.name)}"${cur === u.name ? " selected" : ""}>${esc(u.name)} (${esc(skillText(u))})${covers(u, r) ? "" : " – ngoài kỹ năng"}</option>`)
    )
    .join("");
  return `<form method="post" action="/admin/action">${keepFields(v)}<input type="hidden" name="code" value="${esc(r.code)}"><input type="hidden" name="act" value="assign"><select name="to" aria-label="Người phụ trách mã ${esc(r.code)}">${opts}</select> <button>担当変更 / Giao</button></form>`;
}

async function dashboard({ cfg, store, now, actor, notice = "", reveal = null, v }) {
  const nowMs = now();
  const owner = actor === "owner";
  const me = staffOf(cfg, actor);
  const g = await store.getGlobal({});
  const mode = g.botMode || cfg.botMode;
  const usage = await store.usage({ now: nowMs });
  const all = await store.listUsers({ now: nowMs, sinceDays: 14 });
  const st = await store.stats({ now: nowMs, days: 7 });
  const audit = await store.auditList({ limit: 30 });
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "-");

  // Lọc: tab (của tôi / tất cả) → chủ đề → ngôn ngữ
  const byFilter = (r) => (!v.topic || (v.topic === "none" ? !r.topic : r.topic === v.topic)) && (!v.lang || (r.lang || "ja") === v.lang);
  const mineRows = all.filter((r) => isMine(cfg, actor, r));
  const rows = (v.view === "mine" ? mineRows : all).filter(byFilter);

  const statRows = st
    .map((s) => {
      const answered = (s.events || 0) - Object.entries(s).filter(([k]) => k.startsWith("skip_")).reduce((a, [, x]) => a + x, 0);
      const unknown = (s.i_unknown || 0) + (s.i_unknown_intent || 0);
      return `<tr><td>${esc(s.date.slice(5))}</td><td>${s.events || 0}</td><td>${pct(unknown, answered)}</td><td>${s.i_handoff || 0}</td><td>${(s.i_consultNail || 0) + (s.i_consultFacial || 0)}</td><td>${s.ai_ok || 0} / ${(s.ai_rejected || 0) + (s.ai_timeout || 0) + (s.ai_error || 0) + (s.ai_truncated || 0)} / ${(s.ai_limit_budget_month || 0) + (s.ai_limit_budget_day || 0)}</td><td>${(s.i_pii || 0) + (s.i_health || 0)}</td><td>${s.reply_error || 0}</td></tr>`;
    })
    .join("");
  const modeBtns = owner
    ? `<h2>自動応答 全体 / Chế độ toàn bộ</h2><div class="row">${["off", "faq", "ai"]
        .map((m) => `<form method="post" action="/admin/action">${keepFields(v)}<input type="hidden" name="global" value="${m}"><button class="${m === mode ? "on" : ""}">${esc(MODE_LABEL[m])}</button></form>`)
        .join("")}</div>
<p><small>停止 = bot không trả lời gì, nhân viên chat tay toàn bộ. FAQのみ = chỉ câu trả lời cố định. FAQ＋AI = thêm AI cho câu lạ (chỉ khi giám đốc đã duyệt, có ANTHROPIC_API_KEY và PRIVACY_URL; khách phải bấm đồng ý trước).</small></p>`
    : `<p><small>Chế độ toàn bộ: ${esc(MODE_LABEL[mode])} (chỉ chủ đổi được)</small></p>`;
  const human = rows.filter((r) => r.mode === "human");
  const waiting = human.filter((r) => r.handoffStatus !== "active");
  const overdue = waiting.filter((r) => statusOf(r, cfg, nowMs).alert);
  const resumeReq = human.filter((r) => r.resumeRequestedAt);
  const btn = (code, act, label, main = false) => `<form method="post" action="/admin/action">${keepFields(v)}<input type="hidden" name="code" value="${esc(code)}"><input type="hidden" name="act" value="${act}"><button${main ? ' class="main"' : ""}>${label}</button></form>`;
  const tr = rows
    .map((r) => {
      const s = statusOf(r, cfg, nowMs);
      const name = reveal && reveal.code === r.code ? `<br><small>LINE名: ${esc(reveal.name || "(取得できません)")}</small>` : "";
      const a = assigneeOf(cfg, r);
      const who = a ? `担当: ${a}` : r.assignee ? `担当: ${r.assignee} (không còn tài khoản) → chưa giao` : orphan(cfg, r) ? "Chưa giao · không ai có kỹ năng phù hợp" : "Chưa giao";
      const topic = r.topic ? `<span class="tag">${esc(TOPIC_LABEL[r.topic])}</span>` : `<span class="tag">主題 未定 / Chưa rõ</span>`;
      const lang = `<span class="tag">${esc(LANG_LABEL[r.lang] || LANG_LABEL.ja)}</span>`;
      const src = r.langSource === "pick" ? "<br><small>khách tự chọn ngôn ngữ</small>" : "";
      const acts = [];
      if (r.mode === "human" && r.handoffStatus !== "active") acts.push(btn(r.code, "accept", "対応開始 / Nhận khách", true));
      if (r.mode === "human") acts.push(btn(r.code, "bot", "自動応答に戻す / Kết thúc, bật lại tự động", r.handoffStatus === "active" && !!r.resumeRequestedAt));
      else acts.push(btn(r.code, "human", "スタッフ対応にする / Chuyển nhân viên"));
      acts.push(assignForm(cfg, r, v));
      acts.push(`<a class="btn" href="/admin/reply?${qs(v, { code: r.code })}">返信テンプレ / Câu mẫu</a>`);
      acts.push(btn(r.code, "name", "名前を表示 / Xem tên"));
      if (owner) acts.push(`<form method="post" action="/admin/action">${keepFields(v)}<input type="hidden" name="code" value="${esc(r.code)}"><input type="hidden" name="act" value="delete"><label><input type="checkbox" name="confirm" value="1" required> 確認</label> <button>データ削除 / Xóa</button></form>`);
      return `<tr class="${s.alert ? "alert" : ""}"><td><b>${esc(r.code)}</b>${name}</td><td><span class="st ${s.cls}">${esc(s.label)}</span><br><small>${esc(who)}</small></td><td>${topic}${lang}${src}</td><td>${esc(jst(r.lastActive))}${r.mode === "human" ? `<br><small>切替 ${esc(jst(r.handoffAt))} (${esc(r.handoffBy || "-")})</small>` : ""}</td><td><div class="row">${acts.join("")}</div></td></tr>`;
    })
    .join("");
  const empty = v.view === "mine" ? `Không có khách của bạn${v.topic || v.lang ? " theo bộ lọc này" : ""}. Xem tab "Tất cả".` : "なし";
  const sel = (name, cur, opts, label) => `<label>${label} <select name="${name}">${opts.map(([val, txt]) => `<option value="${val}"${cur === val ? " selected" : ""}>${esc(txt)}</option>`).join("")}</select></label>`;
  const filterForm = `<form method="get" action="/admin" class="row"><input type="hidden" name="view" value="${v.view}">${sel("topic", v.topic, [["", "Tất cả chủ đề"], ["nail", TOPIC_LABEL.nail], ["skin", TOPIC_LABEL.skin], ["none", "Chưa rõ chủ đề"]], "主題 / Chủ đề")} ${sel("lang", v.lang, [["", "Mọi ngôn ngữ"], ...ALL_LANGS.map((l) => [l, LANG_LABEL[l]])], "言語 / Ngôn ngữ")} <button>絞り込む / Lọc</button>${v.topic || v.lang ? ` <a href="/admin?${qs({ view: v.view })}">Bỏ lọc</a>` : ""}</form>`;
  const tabs = `<nav class="tabs" aria-label="Hộp thư"><a class="${v.view === "mine" ? "on" : ""}" href="/admin?${qs(v, { view: "mine" })}">自分の担当 / Khách của tôi (${mineRows.filter(byFilter).length})</a><a class="${v.view === "all" ? "on" : ""}" href="/admin?${qs(v, { view: "all" })}">すべて / Tất cả (${all.filter(byFilter).length})</a></nav>`;
  const whoAmI = owner ? "owner (Chủ) – thấy tất cả" : me ? `${actor} – phụ trách: ${skillText(me)}` : actor;
  const staffRows = cfg.adminUsers.map((u) => `<tr><td>${esc(u.name)}</td><td>${esc(skillText(u))}</td><td>${all.filter((r) => assigneeOf(cfg, r) === u.name).length}</td></tr>`).join("");
  const warnings = owner && cfg.adminUserWarnings?.length ? cfg.adminUserWarnings.map((w) => `<p class="err">ADMIN_USERS: ${esc(w)}</p>`).join("") : "";
  const auditRows = audit.map((a) => `<tr><td>${esc(jst(a.at))}</td><td>${esc(a.actor)}</td><td>${esc(a.action)}</td><td>${esc(a.code || "")}</td></tr>`).join("");
  return page(`<h1>Yume LINE 管理 / Quản lý LINE</h1><p><small>Đăng nhập: ${esc(whoAmI)}</small></p>${notice ? `<p>${esc(notice)}</p>` : ""}${warnings}
${overdue.length ? `<p class="err">Có ${overdue.length} khách chờ nhân viên quá ${cfg.waitAlertMin} phút – bấm 対応開始 rồi trả lời trong chat LINE.</p>` : ""}
${tabs}${filterForm}
<p><span class="st st-yellow">未対応 ${waiting.length}</span> <span class="st st-red">quá hạn ${overdue.length}</span> <span class="st st-green">対応中 ${human.length - waiting.length}</span> <span class="st st-blue">再開依頼 ${resumeReq.length}</span></p>
<h2>会話（14日以内）/ Cuộc trò chuyện</h2>
<p><small>Quy trình: khách xin gặp nhân viên hoặc bấm tư vấn móng / da mặt → hiện <b>未対応</b> trong hộp của người phụ trách → người trả lời bấm <b>対応開始</b> (thành người phụ trách, tránh 2 người cùng trả lời) → trả lời trong chat LINE → xong bấm <b>自動応答に戻す</b>. Không đúng người: chọn tên ở <b>担当変更</b> để giao. Khách bấm "自動応答の再開を依頼" chỉ hiện <b>再開依頼</b>, bot chưa tự bật lại. 受付番号 = mã bot gửi cho khách khi chuyển nhân viên; khách vào từ nút tư vấn thì bấm <b>名前を表示</b> để tìm đúng cuộc chat.</small></p>
<table><thead><tr><th>受付番号</th><th>状態 / 担当</th><th>主題・言語</th><th>最終 (JST)</th><th>操作</th></tr></thead><tbody>${tr || `<tr><td colspan="5">${esc(empty)}</td></tr>`}</tbody></table>
${modeBtns}
${aiBox(cfg, usage)}
<h2>担当者 / Nhân viên và kỹ năng</h2>
<p><small>Khai trong secret ADMIN_USERS (xem hướng dẫn). Chủ (owner) luôn thấy tất cả.</small></p>
<table><thead><tr><th>Tên</th><th>Phụ trách</th><th>Khách đang giao</th></tr></thead><tbody>${staffRows || `<tr><td colspan="3">Chưa khai nhân viên – mọi khách hiện cho chủ.</td></tr>`}</tbody></table>
<h2>品質 7日間 / Chất lượng 7 ngày</h2>
<p><small>Chỉ đếm, không lưu nội dung tin nhắn. "Không hiểu" cao → thêm từ khóa (src/intents.js) hoặc bật AI. "AI bị chặn" = câu AI sai giá/giờ/link/từ cấm nên bot gửi câu dự phòng.</small></p>
<table><thead><tr><th>日付</th><th>Tin</th><th>Không hiểu</th><th>Chuyển NV</th><th>Tư vấn móng/da</th><th>AI đạt / chặn / về FAQ do trần</th><th>Nhạy cảm</th><th>Lỗi gửi</th></tr></thead><tbody>${statRows}</tbody></table>
<h2>操作ログ / Nhật ký thao tác (30 dòng gần nhất)</h2>
<table><thead><tr><th>JST</th><th>Người</th><th>Thao tác</th><th>Mã</th></tr></thead><tbody>${auditRows || `<tr><td colspan="4">なし</td></tr>`}</tbody></table>
<form method="post" action="/admin/logout" style="display:block;margin-top:24px"><button>ログアウト / Đăng xuất</button></form>`);
}

const LANG_SRC_LABEL = { pick: "khách tự chọn", ask: "khách hỏi đổi tiếng", msg: "theo tin khách viết", profile: "theo hồ sơ LINE", default: "mặc định" };

/**
 * 返信テンプレ / Câu mẫu cho một khách: chọn câu + ngôn ngữ (mặc định ngôn ngữ của khách), xem đúng một ngôn ngữ,
 * chép vào chat LINE; ADMIN_SEND=push thì có nút gửi thẳng.
 */
async function replyPage({ cfg, store, line, now, actor, src, v, notice = "" }) {
  const code = String(src.code || "").replace(/\D/g, "");
  const back = `<p><a href="/admin?${qs(v)}">← 一覧に戻る / Về danh sách</a></p>`;
  const userId = code ? await store.byCode({ code }) : null;
  const u = userId ? await store.getUser({ userId }) : null;
  if (!u) return page(`<h1>返信テンプレ / Câu mẫu</h1><p class="err">Không tìm thấy khách mã ${esc(code)}.</p>${back}`, 404);
  const custLang = ALL_LANGS.includes(u.lang) ? u.lang : "ja";
  const lang = ALL_LANGS.includes(src.rlang) ? src.rlang : custLang; // rlang: "lang" đã là bộ lọc của danh sách
  const items = Array.isArray(u.lastItems) ? u.lastItems : [];
  const avail = STAFF_TEMPLATES.filter(([k]) => !((k === "service" || k === "lastStart") && !items.length));
  const keys = avail.map(([k]) => k);
  const tpl = keys.includes(src.tpl) ? src.tpl : keys.includes(u.lastIntent) ? u.lastIntent : "menu";
  const texts = renderTemplate(tpl, { lang, code: u.code, items, now: now(), bookingUrl: cfg.bookingUrl, customerResume: cfg.customerResume }) || [];
  const opt = (val, txt, cur) => `<option value="${esc(val)}"${val === cur ? " selected" : ""}>${esc(txt)}</option>`;
  const pickForm = `<form method="get" action="/admin/reply" class="row">${keepFields(v)}<input type="hidden" name="code" value="${esc(u.code)}">
<label>テンプレ / Câu mẫu <select name="tpl">${avail.map(([k, label]) => opt(k, `${label}${k === u.lastIntent ? " ← khách vừa hỏi" : ""}`, tpl)).join("")}</select></label>
<label>言語 / Ngôn ngữ gửi <select name="rlang">${ALL_LANGS.map((l) => opt(l, `${LANG_LABEL[l]}${l === custLang ? " (ngôn ngữ của khách)" : ""}`, lang)).join("")}</select></label>
<button>表示 / Xem</button></form>`;
  const warn = lang !== custLang ? `<p class="err">Khách đang dùng ${esc(LANG_LABEL[custLang])}; bạn đang xem bản ${esc(LANG_LABEL[lang])}. Chỉ gửi bản này khi khách đã yêu cầu ngôn ngữ đó.</p>` : "";
  const boxes = texts
    .map((t, i) => `<p><textarea id="t${i}" readonly rows="${Math.min(14, t.split("\n").length + 2)}" style="width:100%;font:inherit;padding:8px;box-sizing:border-box" lang="${lang}" aria-label="Bong bóng ${i + 1}">${esc(t)}</textarea><br><button type="button" data-copy="t${i}">コピー / Chép</button></p>`)
    .join("");
  let sendBox;
  if (cfg.adminSend === "push") {
    const q = line && cfg.accessToken ? await line.quota().catch(() => null) : null;
    const quota = q ? ` Tháng này LINE đã tính ${q.used ?? "?"} tin${q.limit ? ` / hạn mức ${q.limit}` : ""}.` : "";
    sendBox = `<form method="post" action="/admin/reply">${keepFields(v)}<input type="hidden" name="code" value="${esc(u.code)}"><input type="hidden" name="tpl" value="${esc(tpl)}"><input type="hidden" name="rlang" value="${esc(lang)}">
<label><input type="checkbox" name="confirm" value="1" required> 確認 / Đã đọc lại</label> <button class="main">LINEで送信 / Gửi cho khách (${texts.length} tin)</button></form>
<p><small>Gửi thẳng = Push API: mỗi bong bóng tính 1 tin vào hạn mức của gói LINE.${esc(quota)} Chép rồi dán vào chat LINE thì không tốn hạn mức.</small></p>`;
  } else {
    sendBox = `<p><small>Chép từng bong bóng rồi dán vào chat LINE (LINE Official Account Manager › チャット) – không tốn hạn mức tin. Nút gửi thẳng đang tắt (giám đốc bật bằng ADMIN_SEND=push).</small></p>`;
  }
  const info = `<p>受付番号 <b>${esc(u.code)}</b> · ngôn ngữ của khách: <span class="tag">${esc(LANG_LABEL[custLang])}</span><small>${u.langSource ? ` (${esc(LANG_SRC_LABEL[u.langSource] || u.langSource)})` : ""}</small>${u.topic ? ` · <span class="tag">${esc(TOPIC_LABEL[u.topic])}</span>` : ""}</p>`;
  const body = `<h1>返信テンプレ / Câu mẫu</h1><p><small>Đăng nhập: ${esc(actor)}</small></p>${notice ? `<p>${esc(notice)}</p>` : ""}${info}
<p><small>Câu bot đã soạn sẵn đủ 4 thứ tiếng (giá lấy từ menu). Mỗi bản chỉ một ngôn ngữ; mặc định là ngôn ngữ của khách.</small></p>
${pickForm}${warn}${boxes || `<p class="err">Không dựng được câu mẫu này.</p>`}${texts.length ? sendBox : ""}${back}<script>${COPY_JS}</script>`;
  return page(body, 200, { "Content-Security-Policy": await copyCsp() });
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
    if (b.act === "assign") {
      const to = String(b.to || "");
      if (to && !validAssignee(cfg, to)) return Response.json({ ok: false, error: "unknown_staff" }, { status: 400 });
      const r = await store.assign({ code: b.code, to, now: now(), by: "api" });
      if (r.ok) await audit("api", `assign:${to || "-"}`, b.code);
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
  const owner = actor === "owner";

  if (path === "/admin/logout" && request.method === "POST") {
    await audit(actor, "logout");
    return new Response(null, { status: 303, headers: { Location: "/admin", "Set-Cookie": `${COOKIE}=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict` } });
  }

  // 返信テンプレ / Câu mẫu (giám đốc 2/12): GET = xem / chép; POST = gửi thẳng (chỉ khi ADMIN_SEND=push)
  if (path === "/admin/reply") {
    if (request.method === "GET") {
      const src = Object.fromEntries(url.searchParams);
      return replyPage({ cfg, store, line, now, actor, src, v: viewOf(src, owner) });
    }
    if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
    if (!sameOrigin(request, url)) return new Response("forbidden", { status: 403 });
    const f = await form(request);
    const show = (notice) => replyPage({ cfg, store, line, now, actor, src: f, v: viewOf(f, owner), notice });
    if (cfg.adminSend !== "push") return show("Gửi thẳng đang tắt (ADMIN_SEND). Hãy chép câu mẫu rồi dán vào chat LINE.");
    if (f.confirm !== "1") return show("Chưa đánh dấu 確認 / Đã đọc lại – chưa gửi.");
    const code = String(f.code || "").replace(/\D/g, "");
    const userId = code ? await store.byCode({ code }) : null;
    const u = userId ? await store.getUser({ userId }) : null;
    if (!u) return show(`Không tìm thấy khách mã ${code}.`);
    const lang = ALL_LANGS.includes(f.rlang) ? f.rlang : ALL_LANGS.includes(u.lang) ? u.lang : "ja";
    const texts = renderTemplate(f.tpl, { lang, code: u.code, items: u.lastItems || [], now: now(), bookingUrl: cfg.bookingUrl, customerResume: cfg.customerResume });
    if (!texts?.length) return show("Câu mẫu không hợp lệ – chưa gửi.");
    if (!line || !cfg.accessToken) return show("Chưa có LINE_CHANNEL_ACCESS_TOKEN – chưa gửi được.");
    // Khóa chống gửi trùng (bấm 2 lần trong cùng một phút): LINE trả 409 cho khóa đã dùng
    const h = await sha256Hex(`${code}:${f.tpl}:${lang}:${Math.floor(now() / 60000)}`);
    const retryKey = `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
    const r = await line.push(userId, texts.map((text) => ({ type: "text", text })), retryKey).catch(() => ({ ok: false, status: 0 }));
    const dup = r.status === 409;
    await audit(actor, `send:${f.tpl}:${lang}${r.ok ? "" : dup ? ":duplicate" : `:error_${r.status}`}`, code);
    if (r.ok) return show(`${code}: đã gửi ${texts.length} tin bằng ${LANG_LABEL[lang]}.`);
    return show(dup ? `${code}: câu này vừa được gửi trong phút này – không gửi lại.` : `${code}: LINE báo lỗi ${r.status} – chưa gửi. Hãy chép câu mẫu rồi dán vào chat LINE.`);
  }

  if (path === "/admin/action" && request.method === "POST") {
    if (!sameOrigin(request, url)) return new Response("forbidden", { status: 403 });
    const f = await form(request);
    const v = viewOf(f, owner);
    const show = (o = {}) => dashboard({ cfg, store, now, actor, v, ...o });
    if (f.global) {
      if (!owner) return show({ notice: "Chỉ chủ (ADMIN_TOKEN) đổi được chế độ toàn bộ." });
      await store.setGlobal({ botMode: f.global });
      await audit(actor, `global:${f.global}`);
      return show({ notice: `Chế độ toàn bộ: ${MODE_LABEL[f.global] || "-"}` });
    }
    const code = String(f.code || "").replace(/\D/g, "");
    if (!owner && !STAFF_ACTS.has(f.act)) return show({ notice: "Thao tác này chỉ chủ làm được." });
    if (f.act === "human" || f.act === "bot" || f.act === "accept") {
      const r = await store.setModeByCode({ code, mode: f.act, now: now(), by: actor });
      if (r.ok) await audit(actor, f.act, code);
      const label = { human: "スタッフ対応中 / Nhân viên xử lý", accept: "対応中 / Đã nhận khách", bot: "自動応答 / Tự động" }[f.act];
      return show({ notice: r.ok ? `${code}: ${label}` : `${code}: không thực hiện được (${r.error})` });
    }
    if (f.act === "assign") {
      const to = String(f.to || "");
      if (to && !validAssignee(cfg, to)) return show({ notice: `${code}: không có nhân viên "${to}"` });
      const r = await store.assign({ code, to, now: now(), by: actor });
      if (r.ok) await audit(actor, `assign:${to || "-"}`, code);
      return show({ notice: r.ok ? `${code}: ${to ? `đã giao cho ${to}${r.status === "waiting" ? " (chờ người mới bấm 対応開始)" : ""}` : "đã bỏ giao"}` : `${code}: không thực hiện được (${r.error})` });
    }
    if (f.act === "name") {
      const userId = await store.byCode({ code });
      const name = userId && line ? await line.profileName(userId).catch(() => null) : null;
      await audit(actor, "show_name", code);
      return show({ reveal: { code, name } });
    }
    if (f.act === "delete" && f.confirm === "1") {
      const userId = await store.byCode({ code });
      if (userId) await store.deleteUser({ userId });
      await audit(actor, "delete", code);
      return show({ notice: userId ? `${code}: đã xóa dữ liệu` : `${code}: không tìm thấy` });
    }
    return show({ notice: "Thao tác không hợp lệ" });
  }

  return dashboard({ cfg, store, now, actor, v: viewOf(Object.fromEntries(url.searchParams), owner) });
}
