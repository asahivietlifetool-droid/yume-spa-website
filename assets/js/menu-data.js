/* Yume Spa – menu đầy đủ (bản nhân viên làm "Yume Spa 新料金メニュー案", giám đốc duyệt đưa lên web 26/11/2026).
   Một nguồn cho: trang menu/ (3 ngôn ngữ), bảng giá trang chủ, PDF in.
   Giá đã gồm thuế, vẫn là giá dự kiến cho đến khi khai trương.
   KHÔNG đưa lên web hai phần nội bộ của tệp gốc: "経営方針・導入前の確認" và "料金比較・変更点（社内検討用）".
   Ưu đãi khai trương: chỉ ghi giá ưu đãi và điều kiện, KHÔNG gạch giá thường (二重価格表示).
   Sửa xong chạy: node tools/build.mjs  rồi  NODE_PATH=$(npm root -g) node tools/menu-pdf.mjs
   Ảnh (18/12/2026, giám đốc: "thay ảnh của quán, bỏ ảnh không phải của quán"): photos = [tệp, chú thích, loại];
   loại "nail" = móng quán làm (hiện nhãn 当店施術例), "salon" = ảnh chụp tại quán, "illust" = hình vẽ; không ghi loại = ảnh minh họa
   (Unsplash/Pexels, hiện イメージ). Ảnh thật: assets/img/menu/yume-*.webp (nguồn + quy tắc ở assets/img/photos/CREDITS.md).
*/
window.YUME_MENU = {
  cats: [
    {
      id: "hand", no: "A1", en: "HAND NAIL", time: true,
      t: { ja: "ハンドネイル", vi: "Nail tay", en: "Hand nails" },
      note: { ja: "基本の甘皮ケア・爪の形整えを含みます。", vi: "Đã gồm chăm sóc da quanh móng và tạo dáng móng cơ bản.", en: "Basic cuticle care and nail shaping included." },
      photos: [
        ["yume-n-french", { ja: "フレンチ", vi: "French (đầu móng trắng)", en: "French" }, "nail"],
        ["yume-n-gradient", { ja: "カラーグラデーション", vi: "Ombre màu", en: "Colour gradient" }, "nail"],
        ["yume-n-yellow", { ja: "ワンカラー＋マグネット", vi: "Một màu + mắt mèo", en: "One colour + magnet" }, "nail"]
      ],
      items: [
        { n: { ja: "クリアジェル", vi: "Gel trong", en: "Clear gel" }, min: 45, price: 4400 },
        { n: { ja: "ワンカラー", vi: "Gel một màu", en: "One colour" }, min: 60, price: 5500 },
        { n: { ja: "ラメグラデーション", vi: "Ombre nhũ", en: "Glitter gradient" }, min: 60, price: 5500 },
        { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, min: 70, price: 6050 },
        { n: { ja: "ミラー・オーロラ", vi: "Tráng gương · aurora", en: "Mirror · aurora" }, min: 70, price: 6600 },
        { n: { ja: "カラーグラデーション", vi: "Ombre màu", en: "Colour gradient" }, min: 75, price: 6600 },
        { n: { ja: "フレンチ", vi: "French (đầu móng trắng)", en: "French" }, min: 75, price: 7150 },
        { n: { ja: "メンズジェルネイル", vi: "Gel cho nam", en: "Men's gel nails" }, min: 60, price: 5500 }
      ]
    },
    {
      id: "fixed", no: "A2", en: "FIXED DESIGN", time: true,
      t: { ja: "定額デザイン", vi: "Gel mẫu cố định", en: "Set designs" },
      note: { ja: "店内のサンプルからお選びいただけます。カラー変更は無料、規定外のパーツは別料金となります。", vi: "Chọn từ bảng mẫu tại tiệm. Đổi màu miễn phí; đá, phụ kiện ngoài mẫu tính thêm.", en: "Choose from our in-salon samples. Colour changes are free; parts outside the sample are extra." },
      // Ảnh thật chỉ là ví dụ phong cách, KHÔNG gắn với Simple/Trend/Premium (mẫu thật chọn trong bảng mẫu tại quán).
      photos: [
        ["yume-n-autumn", { ja: "マルチカラー", vi: "Nhiều màu", en: "Mixed colours" }, "nail"],
        ["yume-n-pink", { ja: "ピンク×シルバー", vi: "Hồng × bạc", en: "Pink × silver" }, "nail"],
        ["yume-n-beige", { ja: "ベージュ×オーロラ", vi: "Be × aurora", en: "Beige × aurora" }, "nail"]
      ],
      items: [
        { n: { ja: "Simple", vi: "Simple (mẫu đơn giản)", en: "Simple" }, d: { ja: "アート2本程度／オフィス・上品なデザイン", vi: "Khoảng 2 móng vẽ; nhẹ nhàng, hợp đi làm", en: "About 2 art nails; understated, office-friendly" }, min: 75, price: 6600 },
        { n: { ja: "Trend", vi: "Trend (mẫu theo mùa)", en: "Trend" }, d: { ja: "アート4〜6本程度／韓国ネイル・季節限定", vi: "Khoảng 4–6 móng vẽ; kiểu Hàn, mẫu theo mùa", en: "About 4–6 art nails; Korean style, seasonal" }, min: 90, price: 7700, star: true },
        { n: { ja: "Premium", vi: "Premium (mẫu cầu kỳ)", en: "Premium" }, d: { ja: "アート6〜10本程度／ブライダル・ワンホン", vi: "Khoảng 6–10 móng vẽ; cô dâu, kiểu wanghong", en: "About 6–10 art nails; bridal, wanghong style" }, min: 120, price: 9900 }
      ]
    },
    {
      id: "custom", no: "A3", en: "CUSTOM ART", time: true,
      t: { ja: "持ち込みデザイン", vi: "Mẫu theo ảnh bạn mang đến", en: "Bring your own design" },
      note: { ja: "特殊アート・大型パーツ・3Dアートは、事前にお見積もりいたします。", vi: "Vẽ đặc biệt, phụ kiện lớn, vẽ 3D: báo giá trước khi làm.", en: "Special art, large parts and 3D art are quoted before we start." },
      photos: [
        ["yume-n-xmas", { ja: "クリスマスアート", vi: "Vẽ Giáng sinh", en: "Christmas art" }, "nail"],
        ["yume-n-stone", { ja: "フレンチ×ストーン", vi: "French × đá", en: "French × stones" }, "nail"],
        ["yume-n-bordeaux", { ja: "ボルドー×ミラー", vi: "Đỏ rượu × tráng gương", en: "Bordeaux × mirror" }, "nail"]
      ],
      items: [
        { n: { ja: "アート2本", vi: "Vẽ 2 móng", en: "Art on 2 nails" }, min: 75, price: 6600, from: true },
        { n: { ja: "アート4本", vi: "Vẽ 4 móng", en: "Art on 4 nails" }, min: 90, price: 7700, from: true },
        { n: { ja: "アート6本", vi: "Vẽ 6 móng", en: "Art on 6 nails" }, min: 105, price: 8800, from: true },
        { n: { ja: "アート10本", vi: "Vẽ 10 móng", en: "Art on 10 nails" }, min: 120, price: 11000, from: true },
        { n: { ja: "プレミアムアート", vi: "Vẽ cao cấp", en: "Premium art" }, min: 150, price: 13200, from: true }
      ]
    },
    {
      id: "tips", no: "A4", en: "GEL TIP EXTENSIONS", time: true,
      t: { ja: "チップ長さ出し", vi: "Nối móng (gel tip)", en: "Gel tip extensions" },
      note: { ja: "標準Mサイズのチップ10本分を含みます。長さ出し料金を重複してご請求することはございません。", vi: "Đã gồm 10 móng tip cỡ M tiêu chuẩn; không tính phí nối hai lần.", en: "Includes 10 standard M-size tips; the extension fee is never charged twice." },
      items: [
        { n: { ja: "ワンカラー・ラメグラ", vi: "Một màu · ombre nhũ", en: "One colour · glitter gradient" }, min: 120, price: 11000 },
        { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, min: 130, price: 11550 },
        { n: { ja: "カラーグラデーション", vi: "Ombre màu", en: "Colour gradient" }, min: 135, price: 12100 },
        { n: { ja: "フレンチ", vi: "French (đầu móng trắng)", en: "French" }, min: 135, price: 12650 },
        { n: { ja: "定額 Simple", vi: "Mẫu cố định Simple", en: "Set design Simple" }, min: 135, price: 12100 },
        { n: { ja: "定額 Trend", vi: "Mẫu cố định Trend", en: "Set design Trend" }, min: 150, price: 13200 },
        { n: { ja: "アート6本", vi: "Vẽ 6 móng", en: "Art on 6 nails" }, min: 165, price: 14300, from: true },
        { n: { ja: "フルアート", vi: "Vẽ toàn bộ", en: "Full art" }, min: 180, price: 16500, from: true }
      ]
    },
    {
      id: "foot", no: "A5", en: "FOOT NAIL", time: true,
      t: { ja: "フットネイル", vi: "Nail chân", en: "Foot nails" },
      photos: [["yume-n-foot", { ja: "フットネイル", vi: "Nail chân", en: "Foot nails" }, "nail"]],
      items: [
        // Giám đốc 2/12 (lần 3): ¥6,600 → ¥6,050 (trung vị khu vực ~¥5,500; giá lần đầu ¥5,500 giữ nguyên, phải thấp hơn giá thường).
        { n: { ja: "フットワンカラー", vi: "Gel chân một màu", en: "Foot, one colour" }, min: 60, price: 6050 },
        { n: { ja: "ラメグラデーション", vi: "Ombre nhũ", en: "Glitter gradient" }, min: 60, price: 6600 },
        { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, min: 75, price: 7700 },
        { n: { ja: "親指2本アート", vi: "Vẽ 2 móng cái", en: "Art on both big toes" }, min: 75, price: 7700 },
        { n: { ja: "定額デザイン", vi: "Mẫu cố định", en: "Set design" }, min: 90, price: 8800 },
        { n: { ja: "フルアート", vi: "Vẽ toàn bộ", en: "Full art" }, min: 120, price: 9900, from: true },
        { n: { ja: "フットケア（ジェルなし）", vi: "Chăm sóc móng chân (không sơn gel)", en: "Foot care (no gel)" }, min: 45, price: 4400 },
        { n: { ja: "足裏角質ケア", vi: "Chăm sóc da chai lòng bàn chân", en: "Sole callus care" }, min: 30, price: 3300 },
        { n: { ja: "ワンカラー＋角質ケア", vi: "Gel một màu + chăm sóc da chai", en: "One colour + callus care" }, min: 90, price: 8800 }
      ]
    },
    {
      id: "care", no: "A6", en: "NAIL CARE", time: false,
      t: { ja: "ネイルケア", vi: "Chăm sóc móng", en: "Nail care" },
      items: [
        { n: { ja: "爪の長さ・形整え", vi: "Cắt và tạo dáng móng", en: "Length and shape" }, price: 1100 },
        { n: { ja: "甘皮ケア", vi: "Chăm sóc da quanh móng", en: "Cuticle care" }, price: 2200 },
        { n: { ja: "ハンドネイルケアセット", vi: "Gói chăm sóc móng tay", en: "Hand nail care set" }, price: 3300 },
        { n: { ja: "メンズネイルケア", vi: "Chăm sóc móng cho nam", en: "Men's nail care" }, price: 3300 },
        { n: { ja: "オフ後のネイルケア追加", vi: "Thêm chăm sóc móng sau khi tháo gel", en: "Nail care after removal (add-on)" }, price: 1650 },
        { n: { ja: "保湿ハンドパック", vi: "Ủ ẩm tay", en: "Moisturising hand pack" }, price: 550 },
        { n: { ja: "保湿フットパック", vi: "Ủ ẩm chân", en: "Moisturising foot pack" }, price: 880 }
      ]
    },
    {
      id: "addon", no: "A7", en: "ADD-ONS", time: false, compact: true,
      t: { ja: "オプション", vi: "Tùy chọn thêm", en: "Add-ons" },
      items: [
        { n: { ja: "カラー1色追加", vi: "Thêm 1 màu", en: "Extra colour" }, price: 330 },
        { n: { ja: "ラメ追加（1本）", vi: "Thêm nhũ (1 móng)", en: "Glitter (per nail)" }, price: 220 },
        { n: { ja: "マグネット追加（1本）", vi: "Thêm mắt mèo (1 móng)", en: "Magnet (per nail)" }, price: 220 },
        { n: { ja: "ミラー・オーロラ追加（1本）", vi: "Thêm tráng gương · aurora (1 móng)", en: "Mirror · aurora (per nail)" }, price: 330 },
        { n: { ja: "ベースカラー追加", vi: "Thêm màu nền", en: "Base colour" }, price: 1100 },
        { n: { ja: "小ストーン・パーツ（1個）", vi: "Đá, phụ kiện nhỏ (1 cái)", en: "Small stone or part (each)" }, price: 110, from: true },
        { n: { ja: "大型パーツ（1個）", vi: "Phụ kiện lớn (1 cái)", en: "Large part (each)" }, price: 550, from: true },
        { n: { ja: "3Dアート（1本）", vi: "Vẽ 3D (1 móng)", en: "3D art (per nail)" }, price: 880, from: true },
        { n: { ja: "亀裂補修（1本）", vi: "Sửa móng nứt (1 móng)", en: "Crack repair (per nail)" }, price: 550 },
        { n: { ja: "長さ出し（1本）", vi: "Nối 1 móng", en: "Extension (per nail)" }, price: 770 },
        { n: { ja: "長さ出し（10本・施術に追加）", vi: "Nối 10 móng (thêm vào dịch vụ)", en: "Extensions, 10 nails (added to a service)" }, price: 5500 },
        { n: { ja: "Lサイズ追加（10本）", vi: "Tip cỡ L (10 móng)", en: "L-size tips (10 nails)" }, price: 1100 },
        { n: { ja: "XLサイズ追加（10本）", vi: "Tip cỡ XL (10 móng)", en: "XL-size tips (10 nails)" }, price: 1650 },
        { n: { ja: "2XLサイズ追加（10本）", vi: "Tip cỡ 2XL (10 móng)", en: "2XL-size tips (10 nails)" }, price: 2200 },
        { n: { ja: "3XLサイズ追加（10本）", vi: "Tip cỡ 3XL (10 móng)", en: "3XL-size tips (10 nails)" }, price: 3300 },
        { n: { ja: "5XLサイズ追加（10本）", vi: "Tip cỡ 5XL (10 móng)", en: "5XL-size tips (10 nails)" }, price: 4400 },
        { n: { ja: "パラジェル変更（導入後）", vi: "Đổi sang Paragel (khi tiệm có)", en: "Switch to Paragel (once available)" }, price: 1100 }
      ]
    },
    {
      id: "off", no: "A8", en: "GEL REMOVAL", time: false,
      t: { ja: "付け替えオフ", vi: "Tháo gel khi làm bộ mới", en: "Removal with a new set" },
      items: [
        { n: { ja: "ご新規様ソフトジェル付替オフ", vi: "Khách mới: tháo gel mềm khi làm bộ mới", en: "First visit: soft gel removal with a new set" }, free: true },
        { n: { ja: "自店ハンドオフ（4週間以内）", vi: "Tháo gel tay làm tại Yume (trong 4 tuần)", en: "Yume hand gel (within 4 weeks)" }, free: true },
        { n: { ja: "自店ハンドオフ（4週間超）", vi: "Tháo gel tay làm tại Yume (sau 4 tuần)", en: "Yume hand gel (after 4 weeks)" }, price: 1100 },
        { n: { ja: "他店ソフトジェル付替オフ", vi: "Tháo gel mềm của tiệm khác", en: "Soft gel from another salon" }, price: 1650 },
        { n: { ja: "チップ長さ出し付替オフ", vi: "Tháo móng nối tip", en: "Tip extensions" }, price: 2200 },
        { n: { ja: "ハードジェル・スカルプ付替オフ", vi: "Tháo gel cứng, móng đắp", en: "Hard gel or sculpted nails" }, price: 3300 },
        { n: { ja: "自店フット付替オフ（6週間以内）", vi: "Tháo gel chân làm tại Yume (trong 6 tuần)", en: "Yume foot gel (within 6 weeks)" }, free: true },
        { n: { ja: "自店フット付替オフ（6週間超）", vi: "Tháo gel chân làm tại Yume (sau 6 tuần)", en: "Yume foot gel (after 6 weeks)" }, price: 1100 },
        { n: { ja: "他店フット付替オフ", vi: "Tháo gel chân của tiệm khác", en: "Foot gel from another salon" }, price: 1650 },
        { n: { ja: "大型パーツ・埋め尽くしオフ（1本）", vi: "Tháo phụ kiện lớn, móng đính kín (1 móng)", en: "Large parts or fully covered nail (per nail)" }, price: 330, from: true }
      ]
    },
    {
      id: "offonly", no: "A9", en: "REMOVAL ONLY", time: false,
      t: { ja: "オフのみ", vi: "Chỉ tháo gel", en: "Removal only" },
      items: [
        { n: { ja: "自店ソフトジェル", vi: "Gel mềm làm tại Yume", en: "Soft gel done at Yume" }, price: 2750 },
        { n: { ja: "他店ソフトジェル", vi: "Gel mềm của tiệm khác", en: "Soft gel from another salon" }, price: 3850 },
        { n: { ja: "自店チップ長さ出し", vi: "Móng nối tip làm tại Yume", en: "Tip extensions done at Yume" }, price: 3850 },
        { n: { ja: "他店チップ長さ出し", vi: "Móng nối tip của tiệm khác", en: "Tip extensions from another salon" }, price: 4400 },
        { n: { ja: "ハードジェル・スカルプ", vi: "Gel cứng, móng đắp", en: "Hard gel or sculpted nails" }, price: 4400, from: true },
        { n: { ja: "自店フットオフ", vi: "Gel chân làm tại Yume", en: "Foot gel done at Yume" }, price: 3300 },
        { n: { ja: "他店フットオフ", vi: "Gel chân của tiệm khác", en: "Foot gel from another salon" }, price: 4400 }
      ]
    },
    {
      id: "facial", no: "B1", en: "FACIAL CARE", time: true, course: true, courses: [["five", 4, 5]],
      t: { ja: "フェイシャル", vi: "Chăm sóc da mặt", en: "Facial care" },
      // Giám đốc 2026-11-28 (lần 2): hiện mốc giá cơ bản "¥…〜" theo YumeSpa Menu.docx, chi tiết báo tại quán trước khi làm.
      // Giám đốc 2026-12-02: các nhóm lớn chỉ ghi giá khởi điểm, giá liệu trình (回数券・コース) tư vấn tại quán, không in trên web.
      // Giữ tên うるおいマスクコース / 毛穴クレンジングコース vì đã dùng trong >100 bài SNS hẹn giờ và Square.
      note: { ja: "ご来店時はまず無料のスコープ肌チェックで、肌の状態を一緒に確認します。表示価格は基本コースの税込料金で、オプションなしでも表示価格でご利用いただけます。オプション追加をご希望の場合は、施術前に内容と追加料金をご案内し、ご同意をいただいてから施術いたします。5回コース（5回を4回分の料金・購入日から6か月有効）は表の料金です。そのほかの回数券・コースはご希望の方にのみ、カウンセリングでお肌の状態とご希望をうかがったうえで、内容・総額・有効期限・解約条件を店頭で書面にてご案内します（ご購入は任意で、1回ずつのお支払いも可能です）。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。", vi: "Khi đến tiệm, bạn được soi da miễn phí trước để cùng xem tình trạng da. Giá hiển thị là giá gói cơ bản đã gồm thuế, không thêm gì vẫn đúng giá này. Nếu bạn muốn thêm tùy chọn, chúng tôi báo rõ nội dung và phụ phí trước, bạn đồng ý rồi mới làm. Gói 5 lần (5 lần trả giá 4 lần, dùng trong 6 tháng từ ngày mua) có giá ở bảng. Các gói khác chỉ giới thiệu khi bạn muốn: sau khi tư vấn về da và mong muốn của bạn, chúng tôi đưa giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hủy ngay tại quán (mua hay không tùy bạn, trả từng buổi cũng được). Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.", en: "Every visit starts with a free scope skin check so we can look at your skin together. Prices shown are for the basic course, tax included, and you can have the basic course at that price. If you would like add-ons, we explain them and the extra cost first and start only once you agree. The 5-visit course (5 visits for the price of 4, valid for 6 months from purchase) is priced in the table. Other multi-visit courses are offered only if you ask: after a counselling session about your skin and what you would like, we explain the content, total price, validity and cancellation terms in writing at the salon (buying one is optional, and you can always pay per visit). Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment." },
      photos: [["yume-s-facial", { ja: "フェイシャルルーム", vi: "Phòng chăm sóc da", en: "Facial room" }, "salon"]],
      items: [
        { n: { ja: "ベーシック保湿フェイシャル", vi: "Facial dưỡng ẩm cơ bản", en: "Basic moisturising facial" }, d: { ja: "クレンジングと保湿パックの基本のケア", vi: "Làm sạch và đắp mặt nạ dưỡng ẩm cơ bản", en: "Cleansing and a moisturising pack" }, min: 40, price: 5500, five: 22000, from: true },
        { n: { ja: "うるおいマスクコース", vi: "Facial mặt nạ dưỡng ẩm", en: "Hydrating mask course" }, d: { ja: "保湿マスクで、肌にうるおいを与えます", vi: "Mặt nạ dưỡng ẩm, cấp ẩm cho da", en: "A hydrating mask that gives skin moisture" }, min: 60, price: 7700, five: 30800, from: true },
        { n: { ja: "毛穴クレンジングコース", vi: "Facial làm sạch lỗ chân lông", en: "Pore cleansing course" }, d: { ja: "毛穴まわりの汚れをやさしく落とし、肌を整えます", vi: "Làm sạch nhẹ nhàng bụi bẩn quanh lỗ chân lông", en: "Gently lifts dirt around the pores" }, min: 60, price: 8800, five: 35200, from: true },
        { n: { ja: "プレミアムフェイシャル", vi: "Facial cao cấp", en: "Premium facial" }, d: { ja: "時間をかけた保湿ケアで、肌にハリとツヤを与えます", vi: "Dưỡng ẩm kỹ, cho da căng và có độ bóng", en: "Unhurried moisturising care that gives skin firmness and a healthy glow" }, min: 90, price: 11000, five: 44000, from: true },
        { n: { ja: "ヘッドスパ", vi: "Head spa (gội đầu thư giãn)", en: "Head spa" }, soon: true }
      ]
    },
    {
      // Liệu trình cao cấp (giám đốc 2/12: "nhiều tên liệu trình nghe sang, giá chỉ soạn tại quán; chăm sóc da có bước soi trực tiếp
      // và tư vấn miễn phí khi tới quán"). Tên sang nhưng mô tả CHỈ dùng chữ mỹ phẩm được phép; không viết マッサージ/massage (あはき法: chỉ người có chứng chỉ), dùng ハンドトリートメント (うるおいを与える, 肌を整える,
      // ハリとツヤを与える…): không 治療/改善/美白/リフトアップ/アンチエイジング, không hứa kết quả.
      // Giá không in (ask): chỉ báo bằng giấy tại quán sau buổi soi da miễn phí. Gói > ¥50,000 dùng giấy tờ 特商法 (docs/hop-dong/).
      id: "special", no: "B2", en: "SPECIAL CARE COURSES", time: true,
      photos: [["yume-s-scope", { ja: "スコープ肌チェック", vi: "Máy soi da", en: "Scope skin check" }, "salon"]],
      t: { ja: "スペシャルケアコース", vi: "Liệu trình chăm sóc chuyên sâu", en: "Special care courses" },
      note: { ja: "スペシャルケアコースは、ご来店時の無料スコープ肌チェックとカウンセリングで肌の状態とご希望をうかがってから、内容・回数・料金・有効期限を店頭で書面にてご案内します（その日に決めなくても大丈夫です。1回ずつのご利用も可能です）。時間は目安です。当店はリラクゼーションと美容を目的としたサロンで、医療行為は行っておりません。仕上がりには個人差があります。", vi: "Với các liệu trình chuyên sâu, khi đến tiệm bạn được soi da trực tiếp và tư vấn miễn phí; sau khi xem tình trạng da và mong muốn của bạn, tiệm đưa giấy ghi rõ nội dung, số buổi, giá và thời hạn ngay tại quán (không cần quyết trong ngày, làm từng buổi cũng được). Thời gian là ước tính. Yume là salon thư giãn và làm đẹp, không thực hiện hoạt động y tế. Kết quả mỗi người một khác.", en: "For our special care courses, we start with a free scope skin check and counselling at the salon. After looking at your skin and hearing what you would like, we explain the content, number of visits, price and validity in writing (no need to decide on the day, and single visits are fine). Times are approximate. We are a relaxation and beauty salon and do not provide medical treatment. Results vary." },
      items: [
        { n: { ja: "スコープ肌チェック＆カウンセリング", vi: "Soi da trực tiếp + tư vấn", en: "Scope skin check & counselling" }, d: { ja: "拡大スコープで肌の状態を画面に映し、一緒に確認しながら、お手入れ方法とコースをご提案します", vi: "Soi da bằng kính phóng đại, xem cùng bạn trên màn hình, rồi gợi ý cách chăm sóc và liệu trình", en: "We show your skin on screen with a magnifying scope, look at it together and suggest care and courses" }, min: 20, free: true },
        { n: { ja: "Yume シグネチャーフェイシャル", vi: "Yume Signature Facial (liệu trình da đầy đủ)", en: "Yume Signature Facial" }, d: { ja: "肌チェックの結果に合わせて、クレンジング・パック・ハンドトリートメントを組み合わせる当店のフルコース", vi: "Liệu trình đầy đủ của Yume: làm sạch, đắp mặt nạ, thư giãn bằng tay theo kết quả soi da", en: "Our full course: cleansing, packs and a hand treatment chosen from your skin check" }, min: 120, ask: true },
        { n: { ja: "プラチナ・ハイドレーション", vi: "Platinum Hydration (cấp ẩm chuyên sâu)", en: "Platinum Hydration" }, d: { ja: "保湿パックを重ねて、肌にうるおいを与える集中保湿コース", vi: "Đắp nhiều lớp mặt nạ, cấp ẩm chuyên sâu cho da khô", en: "Layered moisturising packs that give skin plenty of moisture" }, min: 90, ask: true },
        { n: { ja: "ダイヤモンド・ポアクリア", vi: "Diamond Pore Clear (làm sạch lỗ chân lông)", en: "Diamond Pore Clear" }, d: { ja: "毛穴まわりの汚れを丁寧に落とし、肌を整えるクレンジングコース", vi: "Làm sạch kỹ quanh lỗ chân lông, cho da gọn gàng", en: "Careful cleansing around the pores that leaves skin smooth" }, min: 90, ask: true },
        { n: { ja: "ロイヤル・ハリツヤケア", vi: "Royal Firm & Glow (dưỡng da căng, bóng)", en: "Royal Firm & Glow" }, d: { ja: "時間をかけた保湿ケアで、肌にハリとツヤを与えるコース", vi: "Dưỡng ẩm kỹ, cho da căng và có độ bóng", en: "Unhurried moisturising care that gives skin firmness and a healthy glow" }, min: 120, ask: true },
        { n: { ja: "デコルテ＆バックケア", vi: "Décolleté & Back Care (cổ, ngực trên và lưng)", en: "Décolleté & Back Care" }, d: { ja: "首・デコルテ・背中のクレンジングと保湿", vi: "Làm sạch và dưỡng ẩm cổ, ngực trên và lưng", en: "Cleansing and moisturising for the neck, décolleté and back" }, min: 60, ask: true },
        { n: { ja: "ブライダル・ビューティーコース", vi: "Bridal Beauty Course (gói cô dâu)", en: "Bridal Beauty Course" }, d: { ja: "挙式・前撮りの日に合わせて、フェイシャル・デコルテ・ネイル・ムダ毛ケアを組み合わせるプラン", vi: "Kết hợp chăm sóc da mặt, cổ vai, nail và chăm sóc lông theo ngày cưới, ngày chụp ảnh", en: "Facial, décolleté, nails and hair care planned around your wedding or photo day" }, ask: true },
        { n: { ja: "メンズ・プレミアムフェイシャル", vi: "Men's Premium Facial (da mặt cho nam)", en: "Men's Premium Facial" }, d: { ja: "皮脂や毛穴の汚れが気になる方向けのクレンジングと保湿", vi: "Làm sạch và dưỡng ẩm cho da nhiều dầu, lỗ chân lông dễ bám bẩn", en: "Cleansing and moisturising for oily skin and clogged-looking pores" }, min: 90, ask: true }
      ]
    },
    // ---- Chăm sóc lông, list bản 2 (giám đốc 2/12/2026 lần 2–3, docs/gia/2026-12-02-de-xuat-menu-muda-ke-v2.md).
    // Máy ánh sáng là chính (WAX tạm dừng 2/12 khuya, xem paused), nhận khách từ 12/12. Xếp theo vùng cơ thể (bỏ S/M/L), set phổ biến đặt đầu, cột 6回コース (six = 5 × giá 1 lần).
    // Mã nhóm mới light / kids / course (thay hair / hairpass) để mã dịch vụ cũ trong app nhân viên tự ẩn, không đổi nghĩa.
    // sub: tiêu đề nhóm nhỏ, hiện trước món đó. top: món hiện ở thẻ trang chủ.
    // Chữ cho khách: tên menu "ムダ毛ケア"; giám đốc 3/12: chữ 脱毛 vẫn dùng được (không 永久/効果/tên máy); luôn kèm câu không phải y tế + 個人差.
    {
      id: "light", no: "C1", en: "LIGHT HAIR CARE", time: true, course: true, courses: [["six", 5, 6], ["twelve", 9, 12]],
      // 18/12/2026: bỏ ảnh minh họa Pexels ở từng tiêu đề nhỏ (simg) vì không phải ảnh của quán; ảnh phòng làm thật ở đầu mục.
      photos: [["yume-s-room", { ja: "施術ルーム", vi: "Phòng làm dịch vụ", en: "Treatment room" }, "salon"]],
      t: { ja: "光ムダ毛ケア", vi: "Chăm sóc lông bằng ánh sáng", en: "Light-based hair care" },
      homeNote: { ja: "医療行為ではなく、ムダ毛を目立ちにくくする（除毛・減毛）ための美容ケアです。仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。キッズ（15歳未満の女の子）、6回コース・1年プランもご用意しています。ムダ毛ケアは現在、女性のお客様のみ承っております。", vi: "Chăm sóc làm đẹp giúp lông thưa và mờ đi, không phải hoạt động y tế. Kết quả mỗi người một khác, không cam kết lông không mọc lại. Tiệm có cả dịch vụ cho bé gái dưới 15 tuổi, gói 6 lần và gói 1 năm. Hiện tiệm chỉ nhận khách nữ cho dịch vụ chăm sóc lông.", en: "A beauty treatment that makes unwanted hair less noticeable; not medical treatment. Results vary, and we cannot promise hair will stop growing. We also offer kids' care (girls under 15), 6-visit courses and a 1-year plan. Hair care is currently for women only." },
      note: { ja: "医療行為ではなく、ムダ毛を目立ちにくくする（除毛・減毛）ための美容ケアです。仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。部位はすべて左右セット、時間は施術の目安です（初回はカウンセリングと肌チェックで約15分多くいただきます）。6回コースは6回を5回分の料金で購入日から12か月有効、12回コースは12回を9回分の料金で購入日から24か月有効です（くわしくは「C3 ムダ毛ケア コース・1年プラン」をご覧ください）。前日までにご自宅でシェービングをお願いします（手の届きにくい背中・うなじは無料でお手伝いします）。眉・目のまわりは施術できません。妊娠中・授乳中の方はお受けできません。日焼け直後の方、肌に炎症のある方、光に反応しやすいお薬を服用中の方は事前にご相談ください。生理中のVIOはお休みです。V・I・Oライン、VIOは16歳以上です。18歳未満の方は保護者の同意書が必要です。ムダ毛ケアは現在、女性のお客様のみ承っております。施術後に赤みやかゆみが続く場合はご連絡ください。", vi: "Đây là chăm sóc làm đẹp giúp lông thưa và mờ đi, không phải hoạt động y tế. Kết quả mỗi người một khác, không cam kết lông sẽ không mọc lại. Mọi vùng đều tính cả hai bên; thời gian là ước tính (lần đầu thêm khoảng 15 phút tư vấn và kiểm tra da). Gói 6 lần: 6 lần trả giá 5 lần, dùng trong 12 tháng; gói 12 lần: 12 lần trả giá 9 lần, dùng trong 24 tháng, tính từ ngày mua (xem mục C3 \"Gói chăm sóc lông\"). Vui lòng cạo lông ở nhà trước ngày hẹn (lưng, gáy khó tự cạo thì nhân viên hỗ trợ miễn phí). Không làm lông mày và vùng quanh mắt. Không nhận khách đang mang thai hoặc cho con bú. Nếu da vừa cháy nắng, đang viêm, hoặc đang uống thuốc nhạy cảm với ánh sáng, hãy hỏi trước. Không làm vùng kín trong kỳ kinh. Vùng kín (V, I, O, VIO) từ 16 tuổi. Dưới 18 tuổi cần giấy đồng ý của phụ huynh. Hiện tiệm chỉ nhận khách nữ cho dịch vụ chăm sóc lông. Nếu sau khi làm da đỏ hoặc ngứa kéo dài, hãy liên hệ tiệm.", en: "A beauty treatment that makes unwanted hair less noticeable (hair reduction). It is not medical treatment. Results vary from person to person, and we cannot promise that hair will stop growing. Every area covers both sides; times are approximate (allow about 15 extra minutes on your first visit for counselling and a skin check). A 6-visit course gives you 6 visits for the price of 5, valid for 12 months; a 12-visit course gives you 12 visits for the price of 9, valid for 24 months, both from purchase (see C3 \"Hair care courses & 1-year plan\"). Please shave at home the day before (we help with your back and the nape of your neck, free of charge). We do not treat eyebrows or the area around the eyes. We cannot treat you while pregnant or breastfeeding. Please ask first if you have fresh sunburn, inflamed skin, or take medicine that makes skin sensitive to light. No bikini-area care during your period. Bikini areas (V, I, O and VIO) are for guests aged 16 and over. Guests under 18 need a parent's or guardian's written consent. We currently offer hair care for women only. Contact us if redness or itching continues after your visit." },
      items: [
        { sub: { ja: "人気セット", vi: "Set phổ biến", en: "Popular sets" }, n: { ja: "両ワキ＋Vライン", vi: "Nách + viền bikini", en: "Underarms + bikini line" }, d: { ja: "単品合計 ¥3,850", vi: "Mua lẻ ¥3,850", en: "¥3,850 if booked separately" }, min: 25, price: 3300, six: 16500, twelve: 29700, top: true },
        { n: { ja: "両ワキ＋VIO", vi: "Nách + vùng kín (VIO)", en: "Underarms + VIO" }, d: { ja: "単品合計 ¥7,150", vi: "Mua lẻ ¥7,150", en: "¥7,150 if booked separately" }, min: 50, price: 6600, six: 33000, twelve: 59400 },
        { n: { ja: "両手足（全腕＋全脚）", vi: "Cả tay + cả chân", en: "Full arms + full legs" }, d: { ja: "単品合計 ¥9,900", vi: "Mua lẻ ¥9,900", en: "¥9,900 if booked separately" }, min: 60, price: 8800, six: 44000, twelve: 79200 },
        { sub: { ja: "顔（眉・目のまわりを除く）", vi: "Mặt (không làm lông mày, quanh mắt)", en: "Face (not eyebrows or around the eyes)" }, n: { ja: "顔1か所", vi: "Mặt 1 vùng", en: "Face, one area" }, d: { ja: "鼻下・あご・ほほ・おでこから1か所", vi: "Mép, cằm, má hoặc trán (1 vùng)", en: "Upper lip, chin, cheeks or forehead (one)" }, min: 15, price: 2200, six: 11000, twelve: 19800 },
        { n: { ja: "顔全体", vi: "Toàn mặt", en: "Full face" }, min: 30, price: 4400, six: 22000, twelve: 39600, top: true },
        { sub: { ja: "ワキ・VIO", vi: "Nách, vùng kín", en: "Underarms & bikini area" }, n: { ja: "両ワキ", vi: "Hai nách", en: "Both underarms" }, min: 15, price: 1650, six: 8250, twelve: 14850, top: true },
        { n: { ja: "Vライン", vi: "Viền bikini (V)", en: "Bikini line (V)" }, min: 15, price: 2200, six: 11000, twelve: 19800 },
        { n: { ja: "Iライン", vi: "Vùng kín hai bên (I)", en: "I line" }, min: 15, price: 2200, six: 11000, twelve: 19800 },
        { n: { ja: "Oライン", vi: "Quanh hậu môn (O)", en: "O line" }, min: 15, price: 2200, six: 11000, twelve: 19800 },
        { n: { ja: "VIO", vi: "Bikini toàn vùng (VIO)", en: "VIO (full bikini area)" }, min: 40, price: 5500, six: 27500, twelve: 49500, top: true },
        { sub: { ja: "腕・脚", vi: "Tay, chân", en: "Arms & legs" }, n: { ja: "ひじ下", vi: "½ tay dưới", en: "Forearms" }, d: { ja: "手の甲・指を含む", vi: "Gồm mu bàn tay và ngón", en: "Includes backs of hands and fingers" }, min: 20, price: 2750, six: 13750, twelve: 24750 },
        { n: { ja: "全腕", vi: "Cả tay", en: "Full arms" }, d: { ja: "ひじ上〜指先", vi: "Từ bắp tay đến đầu ngón", en: "Upper arms to fingertips" }, min: 25, price: 4400, six: 22000, twelve: 39600, top: true },
        { n: { ja: "ひざ下", vi: "½ chân dưới", en: "Lower legs" }, d: { ja: "足の甲・指を含む", vi: "Gồm mu bàn chân và ngón", en: "Includes tops of feet and toes" }, min: 20, price: 3300, six: 16500, twelve: 29700 },
        { n: { ja: "全脚", vi: "Cả chân", en: "Full legs" }, d: { ja: "太もも〜指先", vi: "Từ đùi đến đầu ngón", en: "Thighs to toes" }, min: 35, price: 5500, six: 27500, twelve: 49500, top: true },
        { sub: { ja: "体", vi: "Thân", en: "Body" }, n: { ja: "うなじ", vi: "Gáy", en: "Nape" }, min: 15, price: 2200, six: 11000, twelve: 19800 },
        { n: { ja: "胸・お腹", vi: "Ngực + bụng", en: "Chest + stomach" }, min: 20, price: 3300, six: 16500, twelve: 29700 },
        { n: { ja: "背中（上・下）", vi: "Cả lưng", en: "Full back" }, min: 25, price: 4400, six: 22000, twelve: 39600 },
        { n: { ja: "お尻", vi: "Mông", en: "Buttocks" }, min: 15, price: 3300, six: 16500, twelve: 29700 },
        { sub: { ja: "全身", vi: "Toàn thân", en: "Full body" }, n: { ja: "全身（顔・VIOなし）", vi: "Toàn thân (không mặt, không VIO)", en: "Full body (without face and VIO)" }, min: 90, price: 14300, six: 71500, twelve: 128700, top: true },
        { n: { ja: "全身（顔・VIOあり）", vi: "Toàn thân (có mặt và VIO)", en: "Full body (with face and VIO)" }, min: 120, price: 17600, six: 88000, twelve: 158400, top: true }
      ]
    },
    {
      // Trẻ em (giám đốc 2/12 khuya): bé gái dưới 15 tuổi (từ 7 tuổi), chọn 3 vùng tay – chân – ngực, giá = giá người lớn cùng vùng − ¥1,500.
      // Theo chuẩn JEPA (người chưa thành niên cần đồng ý của phụ huynh). Không làm VIO, mặt, nách cho trẻ em.
      id: "kids", no: "C2", en: "KIDS HAIR CARE", time: true, course: true, courses: [["six", 5, 6], ["twelve", 9, 12]], short: { ja: "キッズ", vi: "Bé", en: "Kids" },
      photos: [["kids-map", { ja: "選べる3部位（イラスト）", vi: "3 vùng cho bé (hình vẽ)", en: "3 areas for kids (drawing)" }, "illust"]],
      t: { ja: "キッズ光ムダ毛ケア（15歳未満）", vi: "Chăm sóc lông cho bé (dưới 15 tuổi)", en: "Kids' light-based hair care (under 15)" },
      note: { ja: "15歳未満（7歳以上）の女の子が対象です。腕・脚・胸（お腹）の3部位からお選びいただけます（組み合わせも可能です）。料金は大人の同じ部位より¥1,500低く設定しています。毎回保護者の方の同伴と、初回に保護者の同意書が必要です（コースのご契約は保護者の方となります）。お子さまご本人が希望している場合のみ、弱めの設定で痛みを確認しながら行い、初回は小さな範囲で肌の反応を確認します。顔・ワキ・VIOは行いません。日焼け・ニキビ・肌荒れの部分は避けます。成長とともに毛が濃くなったり増えたりすることがあり、回数が多く必要になる場合があります。医療行為ではなく、仕上がりには個人差があります。15〜17歳の方は大人のメニュー（C1）をご利用いただけます（保護者の同意書が必要です）。", vi: "Dành cho bé gái dưới 15 tuổi (từ 7 tuổi). Chọn trong 3 vùng: tay, chân, ngực + bụng (chọn nhiều vùng cũng được). Giá thấp hơn cùng vùng của người lớn ¥1,500. Mỗi lần đều cần phụ huynh đi cùng; lần đầu phụ huynh ký giấy đồng ý (gói do phụ huynh đứng tên). Chỉ làm khi chính bé muốn: máy để mức nhẹ, vừa làm vừa hỏi bé có đau không, lần đầu thử một vùng nhỏ để xem da. Không làm mặt, nách, vùng kín cho bé. Tránh chỗ da cháy nắng, có mụn hoặc đang kích ứng. Khi lớn lên, lông có thể dày và nhiều thêm, nên có thể cần thêm buổi. Không phải hoạt động y tế; kết quả mỗi người một khác. Từ 15 đến 17 tuổi dùng menu người lớn (C1), cần giấy đồng ý của phụ huynh.", en: "For girls under 15 (aged 7 and over). Choose from three areas: arms, legs and chest (with stomach), alone or combined. Prices are ¥1,500 lower than the same area for adults. A parent or guardian must come to every visit and sign a consent form on the first visit (courses are contracted by the parent or guardian). We go ahead only if your child wants it: we use a gentle setting, check for discomfort as we go, and test a small area first. No face, underarm or bikini-area care for children. We avoid sunburned skin, acne and irritated areas. Hair can become thicker or grow back as children get older, so more visits may be needed. This is not medical treatment, and results vary. Guests aged 15–17 can use the adult menu (C1) with a parent's or guardian's written consent." },
      items: [
        { n: { ja: "全腕", vi: "Cả tay", en: "Full arms" }, d: { ja: "ひじ上〜指先（大人 ¥4,400）", vi: "Từ bắp tay đến đầu ngón (người lớn ¥4,400)", en: "Upper arms to fingertips (adult ¥4,400)" }, min: 20, price: 2900, six: 14500, twelve: 26100 },
        { n: { ja: "全脚", vi: "Cả chân", en: "Full legs" }, d: { ja: "太もも〜指先（大人 ¥5,500）", vi: "Từ đùi đến đầu ngón (người lớn ¥5,500)", en: "Thighs to toes (adult ¥5,500)" }, min: 30, price: 4000, six: 20000, twelve: 36000 },
        { n: { ja: "胸・お腹", vi: "Ngực + bụng", en: "Chest + stomach" }, d: { ja: "大人 ¥3,300", vi: "Người lớn ¥3,300", en: "Adult ¥3,300" }, min: 15, price: 1800, six: 9000, twelve: 16200 }
      ]
    },
    {
      // Gói (thay mục 回数券 cũ). Giám đốc 2/12 lần 2: 6回コース = 6 lần trả giá 5 lần (giá ở cột 6回コース từng vùng);
      // 1年プラン: web chỉ ghi 店頭でご案内 – nội bộ tối đa 8 lần/12 tháng (cách ≥6 tuần), giá 6 lần, sau gói giá duy trì 80%.
      // Gói > ¥50,000 (toàn thân 6 lần, 1 năm toàn thân…) là 特定継続的役務: CHỈ bán khi đã có 概要書面・契約書面 (cooling-off 8 ngày,
      // trần phí hủy, ghi 前受金保全: なし). Theo dõi riêng tiền trả trước chưa dùng (資金決済法: báo khi > ¥10 triệu vào 31/3 hoặc 30/9).
      id: "course", no: "C3", en: "COURSES & 1-YEAR PLAN", time: false,
      t: { ja: "ムダ毛ケア コース・1年プラン", vi: "Gói chăm sóc lông", en: "Hair care courses & 1-year plan" },
      note: { ja: "光ムダ毛ケア・キッズは各部位の表の料金で、6回コース（6回を5回分の料金・12か月有効）と12回コース（12回を9回分の料金・24か月有効）をご用意しています。フェイシャルの5回コース（5回を4回分の料金・6か月有効）はフェイシャルの表をご覧ください。コース・プランは購入日から有効期限内、ご本人様のみご利用いただけます。妊娠や体調などでご来店が難しくなった場合は、期限の延長をご相談ください。未使用分は「1回あたりの料金×残り回数」でご返金します。総額5万円を超えるコース・プランは、特定商取引法にもとづく書面をお渡しし、8日間のクーリング・オフと中途解約に対応します。ご購入はカウンセリングのあと、内容・総額・有効期限・返金条件を書面でご確認いただいてからとなります（ご購入は任意で、1回ずつのお支払いも可能です）。", vi: "Chăm sóc lông (cả của bé): gói 6 lần (6 lần trả giá 5 lần, dùng 12 tháng) và gói 12 lần (12 lần trả giá 9 lần, dùng 24 tháng), giá ở từng bảng. Da mặt: gói 5 lần (5 lần trả giá 4 lần, dùng 6 tháng) ở bảng da mặt. Gói chỉ người mua dùng, trong thời hạn tính từ ngày mua. Nếu mang thai hay sức khỏe không cho phép đến tiệm, hãy hỏi để gia hạn. Phần chưa dùng được hoàn tiền theo \"giá mỗi lần × số lần còn lại\". Gói trên ¥50,000 có giấy tờ theo luật 特定商取引法, được hủy không lý do trong 8 ngày và được dừng giữa chừng. Chỉ mua sau buổi tư vấn và khi bạn đã xem giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hoàn tiền (mua hay không tùy bạn, trả từng lần cũng được).", en: "Light-based hair care (including kids) has 6-visit courses (6 for the price of 5, valid 12 months) and 12-visit courses (12 for the price of 9, valid 24 months), priced in each table. Facials have a 5-visit course (5 for the price of 4, valid 6 months) in the facial table. Courses and plans can only be used by the buyer, within the validity period from the date of purchase. If pregnancy or your health makes visits difficult, ask us about extending the period. Unused visits are refunded at the per-visit price times the visits left. For courses and plans over ¥50,000 we give you the documents required by the Specified Commercial Transactions Act, with an 8-day cooling-off period and mid-term cancellation. You buy only after counselling and after reading the content, total price, validity and refund terms in writing (buying is optional, and you can always pay per visit)." },
      items: [
        { n: { ja: "1年プラン", vi: "Gói đặc biệt 1 năm", en: "1-year plan" }, d: { ja: "1年間、同じ部位を続けて通っていただく特別プラン。回数・料金・お支払い方法は店頭で書面にてご案内します", vi: "Làm cùng một vùng đều đặn trong 1 năm. Số buổi, giá và cách trả: tư vấn tại quán, có giấy ghi rõ", en: "A special plan for regular visits to the same area over a year. Visits, price and payment are explained in writing at the salon" }, ask: true },
        // Gói lông cao cấp (giám đốc 2/12): giá báo tại quán, dùng giấy tờ 特商法 khi > ¥50,000.
        { n: { ja: "ハイジニーナ・プレミアム（VIO・1年）", vi: "Hygienic Premium (gói vùng kín 1 năm)", en: "Hygienic Premium (VIO, 1 year)" }, d: { ja: "VIOを1年間続けて通っていただく特別プラン（16歳以上）", vi: "Gói đặc biệt làm vùng kín đều đặn trong 1 năm (từ 16 tuổi)", en: "A special plan for regular VIO care over a year (aged 16 and over)" }, ask: true },
        { n: { ja: "全身ラグジュアリープラン（顔・VIO込み・1年）", vi: "Luxury toàn thân (gồm mặt và VIO, 1 năm)", en: "Full-body Luxury Plan (with face and VIO, 1 year)" }, d: { ja: "全身・顔・VIOを1年間続けて通っていただく最上位プラン", vi: "Gói cao nhất: toàn thân, mặt và vùng kín đều đặn trong 1 năm", en: "Our top plan: full body, face and VIO over a year" }, ask: true },
        { n: { ja: "ブライダル・ムダ毛ケア", vi: "Chăm sóc lông cho cô dâu", en: "Bridal hair care" }, d: { ja: "挙式・前撮りの日程に合わせて、背中・うなじ・腕などを計画的にお手入れ", vi: "Lên lịch chăm sóc lưng, gáy, tay… theo ngày cưới, ngày chụp ảnh", en: "Back, nape, arms and more, planned around your wedding or photo day" }, ask: true }
      ]
    },
    {
      // ---- 期間限定 ネイルモデル募集 (giám đốc 18/12/2026 ~23:00; chữ theo góp ý ChatGPT YUME-OPEN-01).
      // Đây là GIÁ MẪU có điều kiện, không phải giảm giá: không ghi 通常価格, không gạch giá, không %OFF, không 今だけ激安.
      // Không ghi 研修中 / 新人. Học sinh, sinh viên được gợi ý nhưng ai cũng đăng ký được.
      // period = [ngày đầu, ngày cuối] của NGÀY LÀM DỊCH VỤ (giờ Nhật), MỘT chỗ duy nhất để đổi hạn.
      //   Sau ngày cuối: trang tự ẩn (script đầu trang so ngày giờ Nhật) và lần dựng sau ngày đó không đưa mục này ra HTML (tools/build.mjs).
      //   Cùng ngày đó phải gỡ câu trả lời LINE "ネイルモデル" (docs/line/tra-loi-tu-dong.json) và bài SNS còn hẹn.
      // App nhân viên đọc mục này như mọi mục khác: cat "model", no "A10" → mã A10-1 … A10-5 (menu_id model-01 … model-05).
      //   Thêm món mới vào CUỐI để mã cũ không đổi. Mục này KHÔNG nằm trong groups: trang chủ và menu/ vẽ riêng ở đầu trang.
      // n = tên đầy đủ (app nhân viên, dữ liệu có cấu trúc), s = tên ngắn trên thẻ của trang, dur = thời gian hiển thị.
      id: "model", no: "A10", en: "NAIL MODEL", time: true, campaign: true,
      period: ["2026-12-19", "2027-02-18"],
      t: { ja: "ネイルモデル", vi: "Làm mẫu nail", en: "Nail model" },
      title: { ja: "期間限定 ネイルモデル募集", vi: "Tuyển mẫu nail – có thời hạn", en: "Nail models wanted – limited time" },
      periodText: { ja: "対象施術期間：2026年12月19日（土）〜2027年2月18日（木）", vi: "Áp dụng cho lịch làm từ 19/12/2026 (thứ Bảy) đến 18/2/2027 (thứ Năm)", en: "For appointments from Saturday 19 December 2026 to Thursday 18 February 2027" },
      badge: { ja: "期間限定", vi: "Có thời hạn", en: "Limited time" },
      hb: { ja: "チップ代別・税込", vi: "chưa gồm tip · gồm thuế", en: "tips extra · tax incl." },
      lead: { ja: "お時間をいただくモデル施術のため、モデル価格でご案内しています。", vi: "Làm mẫu cần nhiều thời gian hơn, nên tiệm áp dụng giá dành cho người làm mẫu.", en: "Model appointments take longer, so they come at model prices." },
      who: { ja: "お時間に余裕のある方、さまざまなネイルデザインを楽しみたい方におすすめです。学生の方はもちろん、どなたでもお申し込みいただけます。", vi: "Phù hợp với bạn có thời gian rảnh và thích thử nhiều mẫu nail khác nhau. Học sinh, sinh viên hay bất kỳ ai cũng có thể đăng ký.", en: "Ideal if you have time to spare and enjoy trying different nail designs. Students and everyone else are welcome to apply." },
      // CẦN GIÁM ĐỐC XÁC NHẬN phạm vi 載せ放題 (màu, kiểu vẽ nào nằm trong giá). Đang dùng câu an toàn do ChatGPT đề xuất.
      scopeConfirm: true,
      scope: { ja: "対象ジェルカラー・対象アートの範囲内でお楽しみいただけるメニューです。パーツ・ストーン・3Dアート・長さ出し（チップ）・オフは別料金となります。", vi: "Thoải mái chọn trong các màu gel và kiểu vẽ thuộc danh mục áp dụng. Đá, phụ kiện, vẽ 3D, nối móng (tip) và tháo gel tính riêng.", en: "Enjoy as much as you like within the eligible gel colours and art styles. Parts, stones, 3D art, tip extensions and removal are charged separately." },
      tipNote: { ja: "チップ（長さ出し）をつける場合は、1本 ¥500〜承ります。所要時間が長くなる場合があります。", vi: "Nối móng (tip): từ ¥500 mỗi móng; thời gian có thể lâu hơn.", en: "Tip extensions are from ¥500 per nail and may add time." },
      // Điều kiện. photo: câu xin đăng ảnh tay (TÙY CHỌN, không phải điều kiện) – bỏ dòng có photo: true là gỡ khỏi trang.
      cond: [
        { ja: "所要時間は目安です。開始時間はご予約時にご相談ください（閉店22:00までに終わる時間で承ります）。", vi: "Thời gian là ước tính. Giờ bắt đầu vui lòng trao đổi khi đặt lịch (tiệm nhận giờ để xong trước 22:00).", en: "Times are approximate. Please agree a start time when you book (we take bookings that finish by 22:00, when we close)." },
        { off: true, ja: "ジェルオフが必要な場合は、メニュー表のオフ料金（A8・A9）を別途いただきます。", vi: "Nếu cần tháo gel cũ, tính theo giá tháo gel trong bảng giá (A8, A9).", en: "If you need existing gel removed, our menu removal prices (A8, A9) apply." },
        { ja: "追加料金が発生する場合は、施術前に料金をご案内し、お客様のご了承をいただいてから施術を行います。", vi: "Nếu có phát sinh phí, tiệm báo giá trước và chỉ làm khi bạn đồng ý.", en: "If anything costs extra, we tell you the price before we start and go ahead only with your agreement." },
        { photo: true, ja: "施術後の手元の写真を当店のSNS・ウェブサイトに掲載させていただける方を歓迎します（任意・お顔は写しません）。掲載されない場合もモデル料金は変わりません。", vi: "Tiệm rất vui nếu bạn cho phép đăng ảnh bàn tay sau khi làm lên SNS và website của tiệm (tùy bạn, không chụp mặt). Không đồng ý đăng ảnh thì giá làm mẫu vẫn như vậy.", en: "We would love to share a photo of your hands on our social media and website (optional, never your face). The model price is the same whether or not you agree." },
        { ja: "18歳未満の方は保護者の方の同意が必要です。", vi: "Dưới 18 tuổi cần có sự đồng ý của phụ huynh.", en: "Guests under 18 need a parent's or guardian's consent." },
        { ja: "表示価格はすべて税込です。", vi: "Giá đã gồm thuế.", en: "All prices include tax." }
      ],
      book: { ja: "ご予約はLINEで「ネイルモデル希望」と、ご希望の日時・メニューをお送りください。", vi: "Đặt lịch qua LINE: nhắn \"Làm mẫu nail\" kèm ngày giờ và kiểu muốn làm.", en: "Book on LINE: send \"Nail model\" with your preferred date, time and menu." },
      cta: { ja: "LINEでモデル予約", vi: "Đặt làm mẫu qua LINE", en: "Book on LINE" },
      items: [
        { s: { ja: "シンプルデザイン", vi: "Mẫu đơn giản", en: "Simple design" }, n: { ja: "モデル シンプルデザイン", vi: "Làm mẫu · mẫu đơn giản", en: "Model · simple design" }, dur: { ja: "約3時間30分", vi: "khoảng 3 giờ 30 phút", en: "about 3 h 30 min" }, min: 210, price: 2500, from: true },
        { s: { ja: "フレンチ・グラデーション", vi: "French · ombre", en: "French · gradient" }, n: { ja: "モデル フレンチ・グラデーション", vi: "Làm mẫu · French, ombre", en: "Model · French or gradient" }, dur: { ja: "約3時間30分", vi: "khoảng 3 giờ 30 phút", en: "about 3 h 30 min" }, min: 210, price: 3500, from: true },
        { s: { ja: "持ち込みデザイン", vi: "Mẫu bạn mang đến", en: "Your own design" }, n: { ja: "モデル 持ち込みデザイン", vi: "Làm mẫu · mẫu bạn mang đến", en: "Model · your own design" }, dur: { ja: "3時間30分以上", vi: "từ 3 giờ 30 phút", en: "3 h 30 min or more" }, min: 210, price: 6500, from: true },
        { star: true, s: { ja: "ジェル載せ放題", vi: "Gel thoải mái", en: "Unlimited gel art" }, sd: { ja: "チップ代は含みません", vi: "Chưa gồm tiền nối tip", en: "Tips not included" }, n: { ja: "モデル ジェル載せ放題（チップ代別）", vi: "Làm mẫu · gel thoải mái (chưa gồm tip)", en: "Model · unlimited gel art (tips extra)" }, dur: { ja: "約2時間30分", vi: "khoảng 2 giờ 30 phút", en: "about 2 h 30 min" }, min: 150, price: 5500, from: true },
        { addon: true, n: { ja: "モデル チップ（長さ出し）1本", vi: "Làm mẫu · nối 1 móng (tip)", en: "Model · tip extension (per nail)" }, price: 500, from: true }
      ]
    }
  ],

  // Đánh số (giám đốc 2/12: "chia nhóm khoa học, dễ nhìn, đánh số dịch vụ"): nhóm A/B/C (+ D セット), mục A1…C4 = cat.no,
  // dịch vụ = <mục>-<thứ tự> (A1-1, C1-6…), tính lúc hiện nên thêm món phải thêm vào CUỐI mục để số cũ không đổi.
  // from: mục dùng để tính giá "¥…〜" của nhóm; home: món hiện ở khung nhóm trang chủ ("mục:thứ tự").
  // 3 nhóm lớn trên trang menu/ và bảng menu trượt (giám đốc 2/12: "chia rõ mặt – triệt lông – móng, dễ tìm").
  groups: [
    { id: "g-nail", key: "A", en: "NAIL", t: { ja: "ネイル", vi: "Nail", en: "Nails" }, d: { ja: "ハンド・定額デザイン・長さ出し・フット・ケア・オフ", vi: "Nail tay, mẫu cố định, nối móng, nail chân, chăm sóc, tháo gel", en: "Hand, set designs, extensions, foot, care, removal" }, cats: ["hand", "fixed", "custom", "tips", "foot", "care", "addon", "off", "offonly"], from: ["hand"], home: ["hand:2", "hand:4", "fixed:1", "tips:1", "foot:1"] },
    { id: "g-facial", key: "B", en: "FACIAL", t: { ja: "フェイシャル", vi: "Chăm sóc da mặt", en: "Facial care" }, d: { ja: "無料スコープ肌チェック・保湿・毛穴・スペシャルコース", vi: "Soi da miễn phí, dưỡng ẩm, lỗ chân lông, liệu trình chuyên sâu", en: "Free scope skin check, moisturising, pores, special courses" }, cats: ["facial", "special"], from: ["facial"], home: ["special:1", "facial:1", "facial:2", "facial:3", "facial:4"], promo: { ja: "通うほどおトク：5回コースは4回分の料金（1回あたり20%おトク）。ご来店時のスコープ肌チェックは無料です。", vi: "Càng đi càng lợi: gói 5 lần chỉ trả giá 4 lần (mỗi lần rẻ hơn 20%). Soi da miễn phí khi đến tiệm.", en: "Save as you return: the 5-visit course costs the same as 4 visits (20% less per visit). The scope skin check is free." } },
    { id: "g-hair", key: "C", en: "HAIR CARE", t: { ja: "ムダ毛ケア", vi: "Chăm sóc lông", en: "Body hair care" }, d: { ja: "光（部位別・全身）・キッズ・コース", vi: "Ánh sáng (theo vùng, toàn thân), trẻ em, gói", en: "Light-based (by area, full body), kids, courses" }, cats: ["light", "kids", "course"], from: ["light", "kids"], home: ["light:6", "light:10", "light:12", "light:19", "kids:1"], promo: { ja: "通うほどおトク：6回コースは5回分、12回コースは9回分の料金（1回あたり最大25%おトク）。例）両ワキ 12回コース ¥14,850（1回あたり約¥1,238）", vi: "Càng đi càng lợi: gói 6 lần trả giá 5 lần, gói 12 lần trả giá 9 lần (mỗi lần rẻ hơn tới 25%). Ví dụ: nách gói 12 lần ¥14,850 (khoảng ¥1,238 mỗi lần).", en: "Save as you return: 6 visits for the price of 5, 12 visits for the price of 9 (up to 25% less per visit). E.g. underarms, 12-visit course ¥14,850 (about ¥1,238 a visit)." } }
  ],

  // TẠM DỪNG (giám đốc 2/12 khuya: "phần Wax ẩn hoặc ngưng lại, bên tôi chưa chắc làm"). Không hiện ở web, bảng trượt, PDF, app nhân viên, bot.
  // Bật lại: chuyển cat wax về cats (sau light/kids), thêm "wax" vào groups g-hair, gói WAX VIO 5回 về course, giá lần đầu về opening; dựng lại.
  paused: {
    cats: [
      {
        id: "wax", no: "C3", en: "WAXING", time: true,
        t: { ja: "WAXムダ毛ケア", vi: "Wax lông", en: "Waxing" },
        note: { ja: "毛の長さ5mm以上が目安です。ご来店前の2〜3週間はシェービングをお控えください。施術後は一時的に赤みが出ることがあります。妊娠中の方、肌に炎症のある方は事前にご相談ください。生理中のVIOはお休みです。VIOは16歳以上です。18歳未満の方は保護者の同意書が必要です。現在は女性のお客様のみ承っております。医療行為は行っておりません。", vi: "Lông cần dài khoảng 5mm trở lên. Vui lòng không cạo trong 2–3 tuần trước khi đến. Sau khi wax da có thể đỏ nhẹ một lúc. Đang mang thai hoặc da đang viêm thì hãy hỏi trước. Không làm VIO trong kỳ kinh. VIO từ 16 tuổi. Dưới 18 tuổi cần giấy đồng ý của phụ huynh. Hiện tiệm chỉ nhận khách nữ. Tiệm không thực hiện hoạt động y tế.", en: "Hair should be about 5 mm or longer, so please don't shave for 2–3 weeks before your visit. Skin may look a little red for a while afterwards. Please ask first if you are pregnant or have inflamed skin. No VIO during your period. VIO is for guests aged 16 and over. Guests under 18 need a parent's or guardian's written consent. We currently serve women only. We do not provide medical treatment." },
        items: [
          { n: { ja: "顔1パーツ", vi: "Mặt, 1 vùng", en: "Face, one area" }, d: { ja: "鼻下・あご・ほほなどから1か所", vi: "Trên môi, cằm hoặc má… (1 vùng)", en: "Upper lip, chin or cheeks (one area)" }, min: 15, price: 2200 },
          { n: { ja: "両ワキ", vi: "Hai nách", en: "Both underarms" }, min: 15, price: 2200 },
          { n: { ja: "うなじ", vi: "Gáy", en: "Nape" }, min: 20, price: 2750 },
          { n: { ja: "ひじ下", vi: "Cẳng tay", en: "Forearms" }, min: 30, price: 3850 },
          { n: { ja: "ひざ下", vi: "Cẳng chân", en: "Lower legs" }, min: 40, price: 4950 },
          { n: { ja: "背中", vi: "Lưng", en: "Back" }, min: 40, price: 4950 },
          { n: { ja: "VIO", vi: "VIO (vùng kín)", en: "VIO (bikini area)" }, min: 45, price: 5500 },
          { n: { ja: "顔全体", vi: "Toàn mặt", en: "Full face" }, d: { ja: "眉・目のまわりを除く", vi: "Trừ lông mày và quanh mắt", en: "Excluding eyebrows and around the eyes" }, min: 40, price: 7700 }
        ]
      }
    ],
    course: [
      { n: { ja: "WAX VIO 5回", vi: "Wax · VIO · 5 lần", en: "Wax · VIO · 5 visits" }, d: { ja: "1回あたり¥4,950・12か月有効", vi: "¥4,950 mỗi lần, dùng trong 12 tháng", en: "¥4,950 per visit, valid for 12 months" }, price: 24750 }
    ],
    opening: [
      { n: { ja: "WAX VIO", vi: "Wax · VIO", en: "Waxing · VIO" }, price: 4400 }
    ]
  },

  sets: {
    no: "D", en: "SET MENU",
    t: { ja: "Yume Beauty Spa & Nail 限定セットメニュー", vi: "Combo riêng của Yume Beauty Spa & Nail", en: "Yume Beauty Spa & Nail set menus" },
    note: { ja: "ネイルと美容ケアを組み合わせたセットです。", vi: "Combo kết hợp nail và chăm sóc làm đẹp.", en: "Sets that combine nails and beauty care." },
    items: [
      { n: { ja: "Hand & Foot Set", vi: "Hand & Foot Set (combo tay + chân)", en: "Hand & Foot Set" }, d: { ja: "ハンド＋フット ワンカラー", vi: "Gel một màu tay + chân", en: "Hand and foot, one colour" }, sum: 12100, price: 11000 },
      { n: { ja: "Beauty Set", vi: "Beauty Set (gel tay + da mặt)", en: "Beauty Set" }, d: { ja: "ハンドワンカラー＋ベーシックフェイシャル", vi: "Gel tay một màu + facial dưỡng ẩm cơ bản", en: "Hand one colour + basic moisturising facial" }, ask: true },
      { n: { ja: "Luxury Set", vi: "Luxury Set (mẫu Trend + mặt nạ dưỡng ẩm)", en: "Luxury Set" }, d: { ja: "定額Trend＋うるおいフェイシャル", vi: "Mẫu cố định Trend + facial mặt nạ dưỡng ẩm", en: "Set design Trend + hydrating mask facial" }, ask: true },
      { n: { ja: "Yume Special Set", vi: "Yume Special Set (tay + chân + da mặt)", en: "Yume Special Set" }, d: { ja: "ハンド＋フット ワンカラー＋ベーシックフェイシャル", vi: "Gel một màu tay + chân + facial dưỡng ẩm cơ bản", en: "Hand and foot one colour + basic moisturising facial" }, ask: true }
    ]
  },

  // Ưu đãi khai trương (tệp gốc: "オープン記念限定価格"). Chỉ ghi giá ưu đãi + điều kiện.
  opening: {
    en: "GRAND OPENING",
    t: { ja: "オープン記念 初回限定クーポン", vi: "Ưu đãi khai trương cho lần đầu", en: "Grand opening offers for first visits" },
    cond: {
      ja: "ご新規様のみ・お一人様1回限り・税込。ご新規様のソフトジェル付替オフは無料です。さらに先着50名様（12月12日以降のご来店順）は、初回限定価格を含むすべてのメニューから500円引きいたします。この2つ以外の割引との併用はいたしかねます。先着50名様の500円引きは、minimo（ミニモ）・Nailie（ネイリー）からのご予約には適用されません。期間は2027年1月25日（月）までのオープン記念期間です（先着枠の残数はこのページにてお知らせいたします）。",
      vi: "Chỉ cho khách lần đầu, mỗi người 1 lần, giá đã gồm thuế. Khách mới được tháo gel mềm miễn phí khi làm bộ mới. Thêm nữa, 50 khách đầu tiên (tính theo thứ tự đến tiệm từ 12/12) được giảm thêm ¥500 cho mọi dịch vụ, kể cả giá lần đầu. Không áp dụng cùng ưu đãi nào khác ngoài hai ưu đãi này. Giảm ¥500 cho 50 khách đầu không áp dụng cho lịch đặt qua minimo hay Nailie. Áp dụng trong thời gian khai trương đến hết 25/1/2027 (số suất còn lại sẽ báo trên trang này).",
      en: "First visits only, once per person, tax included. Soft gel removal is free for first-time guests getting a new set. On top of that, our first 50 guests (in order of visit from 12 December) get a further ¥500 off any service, including first-visit prices. No other offers can be combined with these two. The ¥500 first-50 discount does not apply to bookings made through minimo or Nailie. Valid during our opening period until 25 January 2027 (remaining places will be posted on this page)."
    },
    items: [
      { n: { ja: "ワンカラー・ラメグラ", vi: "Gel một màu · ombre nhũ", en: "One colour · glitter gradient" }, price: 4500 },
      { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, price: 4980 },
      { n: { ja: "定額 Simple", vi: "Mẫu cố định Simple", en: "Set design Simple" }, price: 5500 },
      { n: { ja: "定額 Trend", vi: "Mẫu cố định Trend", en: "Set design Trend" }, price: 6600 },
      { n: { ja: "長さ出し10本＋ワンカラー", vi: "Nối 10 móng + gel một màu", en: "10 extensions + one colour" }, price: 9900 },
      { n: { ja: "フットワンカラー", vi: "Gel chân một màu", en: "Foot, one colour" }, price: 5500 },
      // 2026-12-02: thêm cuối danh sách để giữ chỉ số {op0}…{op4} trong src/news.json.
      { n: { ja: "光ムダ毛ケア VIO", vi: "Chăm sóc lông bằng ánh sáng · VIO", en: "Light-based hair care · VIO" }, price: 4950 }
    ]
  },

  ui: {
    ja: { title: "メニュー・料金", lead: "表示価格はすべて税込・オープン時の予定価格です。施術時間は目安です。", time: "時間目安", price: "料金", min: "分", from: "〜", free: "無料", soon: "準備中", ask: "店頭でご案内", sum: "単品合計", setp: "セット料金", coupon: "初回限定", star: "看板メニュー", photo: "「当店施術例」の写真は、当店で施術したネイルです。デザイン例です。使用するパーツやデザインにより料金が異なります。店内の写真は当店で撮影したものです（キッズの図はイラストです）。", extra: "追加料金が発生する場合は、施術前に料金をご案内し、お客様のご了承をいただいてから施術を行います。", real: "当店施術例", salon: "店内", illust: "イラスト", stock: "イメージ", dur: "所要時間", rec: "おすすめ", more: "くわしい条件", offlink: "オフ料金を見る", toc: "目次", six: "6回コース", twelve: "12回コース", five: "5回コース", per: "1回あたり", all: "全メニュー・料金を見る", pick: "メニューを選ぶ" },
    vi: { title: "Bảng giá", lead: "Giá đã gồm thuế, là giá dự kiến khi khai trương. Thời gian chỉ là ước tính.", time: "Thời gian", price: "Giá", min: " phút", from: "từ ", free: "Miễn phí", soon: "Đang chuẩn bị", ask: "Tư vấn tại quán", sum: "Tổng giá lẻ", setp: "Giá combo", coupon: "Lần đầu", star: "Mẫu nổi bật", photo: "Ảnh có nhãn \"Mẫu tiệm làm\" là móng do Yume làm. Đây là mẫu tham khảo; giá thay đổi theo phụ kiện và kiểu vẽ. Ảnh không gian chụp tại tiệm (hình cho bé là hình vẽ).", extra: "Nếu có phát sinh phí, tiệm báo giá trước và chỉ làm khi bạn đồng ý.", real: "Mẫu tiệm làm", salon: "Tại tiệm", illust: "Hình vẽ", stock: "Ảnh minh họa", dur: "Thời gian", rec: "Nổi bật", more: "Điều kiện chi tiết", offlink: "Xem giá tháo gel", toc: "Mục lục", six: "Gói 6 lần", twelve: "Gói 12 lần", five: "Gói 5 lần", per: "mỗi lần", all: "Xem toàn bộ bảng giá", pick: "Chọn nhóm dịch vụ" },
    en: { title: "Menu & prices", lead: "All prices include tax and are planned opening prices. Times are approximate.", time: "Time", price: "Price", min: " min", from: "from ", free: "Free", soon: "Coming soon", ask: "Ask at the salon", sum: "Separately", setp: "Set price", coupon: "First visit", star: "Signature", photo: "Photos marked \"Done at Yume\" show nails we did. They are design examples; prices vary with the parts and design you choose. Salon photos were taken at Yume (the kids' chart is a drawing).", extra: "If anything costs extra, we tell you the price before we start and go ahead only with your agreement.", real: "Done at Yume", salon: "At the salon", illust: "Drawing", stock: "Illustration", dur: "Time", rec: "Featured", more: "Full conditions", offlink: "See removal prices", toc: "Contents", six: "6 visits", twelve: "12 visits", five: "5 visits", per: "per visit", all: "See all prices", pick: "Choose a category" }
  }
};
