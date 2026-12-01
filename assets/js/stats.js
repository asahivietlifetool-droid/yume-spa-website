/* Bộ đếm ẩn danh cho báo cáo kênh trong app nội bộ (giám đốc 2/12/2026).
   KHÔNG cookie, KHÔNG lưu IP, KHÔNG thông tin cá nhân: chỉ gửi nguồn (google, instagram…), loại sự kiện, trang, ngôn ngữ, điện thoại/máy tính.
   Máy chủ (Apps Script, lệnh stat_hit) chỉ cộng số theo ngày. Trình duyệt bật "Do Not Track" thì không gửi gì.
   Sự kiện: s = phiên mới (lần đầu mở trang trong phiên), v = xem thêm trang, b = bấm đặt lịch, l = bấm LINE, t = bấm gọi, m = bấm chỉ đường. */
(function () {
  try {
    if (!/(^|\.)yumebeautyspa\.com$/.test(location.hostname)) return; // chỉ đếm trên tên miền thật
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
    var EXEC = "https://script.google.com/macros/s/AKfycbzCZN4zLhUl0K0emn6Rqy8HpyyqSWN4c1NJvTIBpm4sspG4p6c4Kl5jYYhxffua1I4z/exec";
    var q = new URLSearchParams(location.search), u = (q.get("utm_source") || "").toLowerCase(), ref = "";
    try { ref = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ""; } catch (e) { ref = ""; }
    if (/(^|\.)yumebeautyspa\.com$/.test(ref)) ref = "";
    function nguon() {
      if (u) {
        if (/google_(post|maps|business|gbp|map)|^gbp$|^gmb$|^maps$/.test(u)) return "gmaps";
        if (/^google/.test(u)) return "google";
        if (/insta|^ig$/.test(u)) return "instagram";
        if (/facebook|^fb$|^meta$/.test(u)) return "facebook";
        if (/line/.test(u)) return "line";
        if (/^x$|twitter/.test(u)) return "x";
        if (/thread/.test(u)) return "threads";
        if (/tiktok/.test(u)) return "tiktok";
        if (/card|qr|flyer|poster|chirashi|stamp/.test(u)) return "offline";
        return "other";
      }
      if (/(^|\.)maps\.app\.goo\.gl$|^goo\.gl$|(^|\.)maps\.google\./.test(ref)) return "gmaps";
      if (/(^|\.)google\.[a-z.]+$/.test(ref)) return "google";
      if (/instagram\.com$/.test(ref)) return "instagram";
      if (/(^|\.)(facebook\.com|fb\.me|messenger\.com)$/.test(ref)) return "facebook";
      if (/line\.me$/.test(ref) || /\bLine\//.test(navigator.userAgent)) return "line";
      if (/^(t\.co|x\.com|twitter\.com|mobile\.twitter\.com)$/.test(ref)) return "x";
      if (/threads\.(net|com)$/.test(ref)) return "threads";
      if (/tiktok\.com$/.test(ref)) return "tiktok";
      if (/yahoo|bing\.com|duckduckgo|naver|baidu|coccoc/.test(ref)) return "search";
      return ref ? "other" : "direct";
    }
    var ss = null; try { ss = window.sessionStorage; } catch (e) { ss = null; }
    var src = ss && ss.getItem("yume_src"), moi = !src;
    if (!src) { src = nguon(); try { ss && ss.setItem("yume_src", src); } catch (e) { /* bỏ qua */ } }
    var lang = (document.documentElement.lang || "ja").slice(0, 2), may = /Mobi|Android|iPhone|iPad/.test(navigator.userAgent) ? "m" : "d";
    var trang = location.pathname.replace(/index\.html$/, "");
    function gui(ev) {
      var body = JSON.stringify({ fn: "nbApi", args: [{ op: "stat_hit", d: { s: src, e: ev, p: trang, l: lang, m: may } }] });
      try {
        if (navigator.sendBeacon) navigator.sendBeacon(EXEC, new Blob([body], { type: "text/plain" }));
        else fetch(EXEC, { method: "POST", body: body, mode: "no-cors", keepalive: true, credentials: "omit" });
      } catch (e) { /* bỏ qua */ }
    }
    gui(moi ? "s" : "v");
    var daGui = {}; // mỗi loại bấm chỉ đếm 1 lần mỗi trang (bấm nhiều lần không thổi số)
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null; if (!a) return;
      var h = a.getAttribute("href") || "", ev = /squareup\.com|square\.site|#booking|book\.squareup/.test(h) ? "b" : /line\.me/.test(h) ? "l" : /^tel:/.test(h) ? "t"
        : /google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.|maps\.apple\.com/.test(h) ? "m" : "";
      if (ev && !daGui[ev]) { daGui[ev] = 1; gui(ev); }
    }, true);
  } catch (e) { /* không bao giờ làm hỏng trang */ }
})();
