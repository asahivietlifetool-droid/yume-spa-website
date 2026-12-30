// Thông tin công khai của quán dùng cho chatbot.
// Nguồn (đối chiếu ngày 1/12/2026):
//  - Địa chỉ, ga, giờ, ngày nghỉ, chỗ đỗ xe, ngôn ngữ phục vụ: website yumebeautyspa.com (assets/js/i18n.js) = hồ sơ Google đã xác minh.
//  - Ngày nhận khách 12/12, khai trương 19/12: BAN-GIAO-CODEX.md (thống nhất 30/11).
//  - Thanh toán (19/12/2026, giám đốc: "AirPay và PayPay đều đã được đăng ký… có thể xử lý all dịch vụ thanh toán"; theo bảng Airペイ ở quầy,
//    thay chỉ thị cũ YUME-LINE-AI-01 "chỉ 現金・PayPay"): cùng nội dung với website (i18n.js faq.a5). JCB/AMEX: giám đốc xác nhận Airペイ đã nhận (19/12) → có ghi.
//  - Chỗ để xe (19/12/2026, giám đốc): chỗ để xe đạp rộng, bãi đỗ ô tô tính phí ngay đối diện (không ghi giá).
//  - Giờ nhận khách cuối theo dịch vụ: theo cách Square đang cắt lịch (kiểm 27/11): dịch vụ + 10 phút dọn phải xong trước 21:40,
//    khung 30 phút, không muộn hơn 20:30. Website ghi "xong trước 22:00" → lệch, đã ghi trong báo cáo.
// Đổi giá trị ở đây (hoặc biến môi trường BOOKING_URL) rồi chạy lại test.

export const FACTS = {
  name: "Yume Beauty Spa & Nail",
  lineId: "@534zwthb",
  phone: "070-2813-6693",
  firstDay: { ja: "12月12日", vi: "12/12", en: "12 December", tl: "Disyembre 12" },
  grandOpen: { ja: "12月19日", vi: "19/12", en: "19 December", tl: "Disyembre 19" },
  firstDayISO: "2026-12-12",
  // Ngày nghỉ riêng: nghỉ Tết 31/12/2026–2/1/2027, mở lại 3/1 (giám đốc 30/12/2026, thay lệnh "không nghỉ" ngày 28/12).
  // Mỗi đợt nghỉ: { from, iso, day: { ja, vi, en, tl }, next: { ja, vi, en, tl } }; from = ngày đầu, iso = ngày cuối (nghỉ một ngày thì bỏ from).
  // Bot báo nghỉ tới hết ngày iso rồi tự về câu "mở mỗi ngày".
  closedDays: [
    {
      from: "2026-12-31", iso: "2027-01-02",
      day: { ja: "12月31日〜1月2日", vi: "31/12, 1/1 và 2/1", en: "31 December, 1 January and 2 January", tl: "Disyembre 31, Enero 1 at Enero 2" },
      next: { ja: "1月3日", vi: "3/1", en: "3 January", tl: "Enero 3" },
    },
  ],
  open: "10:00",
  close: "22:00",
  lastOrder: "20:30",
  // Mốc cắt lịch của Square (ca cuối kết thúc nhận lịch 21:40, mỗi dịch vụ +10 phút dọn, khung 30 phút)
  scheduleEnd: "21:40",
  cleanupMin: 10,
  slotMin: 30,
  address: {
    ja: "〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ 1階",
    vi: "1-29-11 Takenotsuka, Adachi-ku, Tokyo 121-0813 (tòa Urban Stage, tầng 1)",
    en: "Urban Stage 1F, 1-29-11 Takenotsuka, Adachi-ku, Tokyo 121-0813",
    tl: "Urban Stage 1F, 1-29-11 Takenotsuka, Adachi-ku, Tokyo 121-0813",
  },
  station: {
    ja: "東武スカイツリーライン 竹ノ塚駅 東口から徒歩1分",
    vi: "Ga Takenotsuka (tuyến Tobu Skytree), đi bộ 1 phút từ cửa Đông (東口)",
    en: "1 minute on foot from the East Exit of Takenotsuka Station (Tobu Skytree Line)",
    tl: "1 minutong lakad mula sa East Exit ng Takenotsuka Station (Tobu Skytree Line)",
  },
  trainNote: {
    ja: "急行・準急は竹ノ塚駅に停車いたしません。日比谷線直通の竹ノ塚行きなら上野から乗り換えなしでお越しいただけます。",
    vi: "Tàu nhanh (急行・準急) không dừng ở Takenotsuka. Từ Ueno có tàu tuyến Hibiya chạy thẳng tới Takenotsuka, không cần đổi tàu.",
    en: "Express and semi-express trains do not stop at Takenotsuka. From Ueno, Hibiya Line trains bound for Takenotsuka run straight through.",
    tl: "Hindi humihinto sa Takenotsuka ang express at semi-express na tren. Mula Ueno, may Hibiya Line na diretso sa Takenotsuka.",
  },
  parking: {
    ja: "広めの駐輪場がございます。専用駐車場はございませんが、お店の向かいにコインパーキング（有料）がございます。",
    vi: "Quán có chỗ để xe đạp rộng. Không có bãi đỗ ô tô riêng, nhưng ngay đối diện quán có bãi đỗ xe tính phí (coin parking).",
    en: "We have roomy bicycle parking. There is no private car park, but a paid coin car park is right across the street.",
    tl: "May maluwag po kaming paradahan ng bisikleta. Walang sariling paradahan ng kotse, pero may bayad na coin parking sa tapat mismo ng salon.",
  },
  mapsUrl: "https://www.google.com/maps?cid=10276560440520517902",
  // Tọa độ công khai (JSON-LD trang chủ website) – tin "location" của LINE hiện bản đồ ngay trong chat (YUME-LINE-UX-01)
  geo: { lat: 35.7929113, lng: 139.7912284 },
  site: {
    ja: "https://yumebeautyspa.com/",
    vi: "https://yumebeautyspa.com/vi/",
    en: "https://yumebeautyspa.com/en/",
    tl: "https://yumebeautyspa.com/en/",
  },
  // Giám đốc 1/12: menu cho khách = bảng menu trượt trên trang chủ (#menu-list), không phải /menu/ (trang bản in A4 / tải PDF).
  menuUrl: {
    ja: "https://yumebeautyspa.com/#menu-list",
    vi: "https://yumebeautyspa.com/vi/#menu-list",
    en: "https://yumebeautyspa.com/en/#menu-list",
    tl: "https://yumebeautyspa.com/en/#menu-list",
  },
  // Square: chưa có URL đặt lịch công khai đã kiểm thử → dẫn về khung đặt lịch trên website (đúng như website đang làm).
  bookingUrl: {
    ja: "https://yumebeautyspa.com/#booking",
    vi: "https://yumebeautyspa.com/vi/#booking",
    en: "https://yumebeautyspa.com/en/#booking",
    tl: "https://yumebeautyspa.com/en/#booking",
  },
};

export const LANGS = ["ja", "vi", "en", "tl"];
