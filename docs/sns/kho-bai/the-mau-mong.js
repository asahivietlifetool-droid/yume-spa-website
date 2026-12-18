/* ĐÃ KẾT THÚC 16/12/2026 – không đăng lại. Thay bằng 期間限定 ネイルモデル募集 (18/12/2026, 19/12/2026–18/2/2027), dữ liệu ở assets/js/menu-data.js cat "model" (mã A10-1…A10-5).
   Thẻ ảnh "Tuyển mẫu móng ¥2,990" (giám đốc 7/12/2026: đăng mọi nền tảng, hạn đến hết 16/12). Bài: docs/sns/kho-bai/mau-mong-1216.json
   Dựng: node docs/sns/kho-bai/render.mjs --f=the-mau-mong   (kiểm tràn: thêm --check)
   Giá ¥2,990 là giá mẫu do giám đốc đặt 7/12, KHÔNG có trong menu-data.js / Square → chỉ nhận đăng ký qua LINE.
   Nội dung mặc định agent chọn (giám đốc chưa nói rõ): gel tay một màu hoặc ombre nhũ; đến làm 12/12–16/12; đồng ý cho chụp ảnh tay đăng SNS/HP; hết suất thì dừng. */
const NOTE_JA = "税込。定員になり次第終了。ジェルオフが必要な方は事前にご相談ください。";
const NOTE_VI = "Đã gồm thuế. Hết suất thì dừng. Cần tháo gel cũ thì báo trước qua LINE.";
const NOTE_EN = "Tax included. Ends when places are filled. Need old gel removed? Tell us on LINE first.";
const V = { ph: "190px", h1: "48px", ib: "26px", is: "19px", ig: "10px" };

window.KHO_THE = {
  "mm-ja-1": { photos: ["one", "glitter"], vars: V, kicker: "NAIL MODEL",
    title: "ネイルモデル募集<br><em>ハンドジェル ¥2,990</em>", items: [
      ["ワンカラー または ラメグラデーション", "お色はご相談しながら決めます"],
      ["ご来店 12/12（土）〜12/16（水）", "10:00〜22:00（最終受付 20:30）"],
      ["仕上がりの手元写真をSNS・HPに掲載", "お顔は写りません"]],
    cta: "LINEで「モデル希望」 12/16まで", note: NOTE_JA },

  "mm-ja-2": { photos: ["glitter"], vars: V, kicker: "MODEL WANTED",
    title: "12/16まで、<br><em>モデル価格 ¥2,990</em>", items: [
      ["LINE @534zwthb を友だち追加", "竹ノ塚駅東口から徒歩1分のサロンです"],
      ["「モデル希望」とご希望日を送信", "12/12（土）〜12/16（水）の中から"],
      ["空き状況をお返事します", "手元写真の掲載にご協力ください"]],
    cta: "ハンドジェル ワンカラー／ラメグラ ¥2,990", note: NOTE_JA },

  "mm-vi-1": { lang: "vi", photos: ["one", "glitter"], vars: V, kicker: "TUYỂN MẪU MÓNG",
    title: "Tuyển mẫu móng<br><em>gel tay chỉ ¥2,990</em>", items: [
      ["Gel một màu hoặc ombre nhũ", "Chọn màu cùng nhân viên"],
      ["Đến làm 12/12 – 16/12", "10:00–22:00 (nhận khách cuối 20:30)"],
      ["Cho tiệm chụp ảnh tay đăng SNS", "Không chụp mặt"]],
    cta: "Nhắn LINE \"làm mẫu\" trước hết 16/12", note: NOTE_VI },

  "mm-vi-2": { lang: "vi", photos: ["glitter"], vars: V, kicker: "CÒN ĐẾN HẾT 16/12",
    title: "Làm mẫu nail<br><em>giá ¥2,990</em>", items: [
      ["Kết bạn LINE @534zwthb", "Tiệm cách cửa Đông ga Takenotsuka 1 phút"],
      ["Nhắn \"làm mẫu\" + ngày muốn đến", "Trong khoảng 12/12 – 16/12"],
      ["Tiệm báo lại giờ còn trống", "Bạn cho chụp ảnh tay đăng SNS nhé"]],
    cta: "Gel tay một màu / ombre nhũ ¥2,990", note: NOTE_VI },

  "mm-en-1": { lang: "en", photos: ["one", "glitter"], vars: V, kicker: "NAIL MODELS WANTED",
    title: "Be our nail model<br><em>gel hands ¥2,990</em>", items: [
      ["One colour or glitter gradient", "We choose the colour with you"],
      ["Visit 12–16 December", "10:00–22:00 (last booking 20:30)"],
      ["We photograph your hands for social media", "No face in the photos"]],
    cta: "Message \"model\" on LINE by 16 Dec", note: NOTE_EN },

  "mm-en-2": { lang: "en", photos: ["glitter"], vars: V, kicker: "UNTIL 16 DECEMBER",
    title: "Nail model price<br><em>¥2,990</em>", items: [
      ["Add LINE @534zwthb", "1 min from Takenotsuka Station, East Exit"],
      ["Send \"model\" and your preferred day", "Any day from 12 to 16 December"],
      ["We reply with free times", "Hand photos shared on our social media"]],
    cta: "Gel hands, one colour / glitter ¥2,990", note: NOTE_EN }
};
