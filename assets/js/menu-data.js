/* Yume Spa – menu đầy đủ (bản nhân viên làm "Yume Spa 新料金メニュー案", giám đốc duyệt đưa lên web 26/11/2026).
   Một nguồn cho: trang menu/ (3 ngôn ngữ), bảng giá trang chủ, PDF in.
   Giá đã gồm thuế, vẫn là giá dự kiến cho đến khi khai trương.
   KHÔNG đưa lên web hai phần nội bộ của tệp gốc: "経営方針・導入前の確認" và "料金比較・変更点（社内検討用）".
   Ưu đãi khai trương: chỉ ghi giá ưu đãi và điều kiện, KHÔNG gạch giá thường (二重価格表示).
   Sửa xong chạy: node tools/build.mjs  rồi  NODE_PATH=$(npm root -g) node tools/menu-pdf.mjs
   Ảnh: assets/img/menu/*.webp là ảnh minh họa do AI tạo (Canva), luôn ghi "イメージ".
*/
window.YUME_MENU = {
  cats: [
    {
      id: "hand", no: "01", en: "HAND NAIL", time: true,
      t: { ja: "ハンドネイル", vi: "Nail tay", en: "Hand nails" },
      note: { ja: "基本の甘皮ケア・爪の形整えを含みます。", vi: "Đã gồm chăm sóc da quanh móng và tạo dáng móng cơ bản.", en: "Basic cuticle care and nail shaping included." },
      photos: [
        ["clear", { ja: "クリアジェル", vi: "Gel trong", en: "Clear gel" }],
        ["one", { ja: "ワンカラー", vi: "Gel một màu", en: "One colour" }],
        ["glitter", { ja: "ラメグラデーション", vi: "Ombre nhũ", en: "Glitter gradient" }],
        ["magnet", { ja: "マグネット", vi: "Mắt mèo", en: "Magnet" }],
        ["mirror", { ja: "オーロラ", vi: "Aurora", en: "Aurora" }],
        ["gradient", { ja: "カラーグラデーション", vi: "Ombre màu", en: "Colour gradient" }],
        ["french", { ja: "フレンチ", vi: "French", en: "French" }],
        ["mens", { ja: "メンズ", vi: "Nail nam", en: "Men's" }]
      ],
      items: [
        { n: { ja: "クリアジェル", vi: "Gel trong", en: "Clear gel" }, min: 45, price: 4400 },
        { n: { ja: "ワンカラー", vi: "Gel một màu", en: "One colour" }, min: 60, price: 5500 },
        { n: { ja: "ラメグラデーション", vi: "Ombre nhũ", en: "Glitter gradient" }, min: 60, price: 5500 },
        { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, min: 70, price: 6050 },
        { n: { ja: "ミラー・オーロラ", vi: "Tráng gương · aurora", en: "Mirror · aurora" }, min: 70, price: 6600 },
        { n: { ja: "カラーグラデーション", vi: "Ombre màu", en: "Colour gradient" }, min: 75, price: 6600 },
        { n: { ja: "フレンチ", vi: "French", en: "French" }, min: 75, price: 7150 },
        { n: { ja: "メンズジェルネイル", vi: "Gel cho nam", en: "Men's gel nails" }, min: 60, price: 5500 }
      ]
    },
    {
      id: "fixed", no: "02", en: "FIXED DESIGN", time: true,
      t: { ja: "定額デザイン", vi: "Gel mẫu cố định", en: "Set designs" },
      note: { ja: "店内のサンプルからお選びいただけます。カラー変更は無料、規定外のパーツは別料金となります。", vi: "Chọn từ bảng mẫu tại tiệm. Đổi màu miễn phí; đá, phụ kiện ngoài mẫu tính thêm.", en: "Choose from our in-salon samples. Colour changes are free; parts outside the sample are extra." },
      photos: [
        ["simple", { ja: "Simple", vi: "Simple", en: "Simple" }],
        ["trend", { ja: "Trend", vi: "Trend", en: "Trend" }],
        ["premium", { ja: "Premium", vi: "Premium", en: "Premium" }]
      ],
      items: [
        { n: { ja: "Simple", vi: "Simple", en: "Simple" }, d: { ja: "アート2本程度／オフィス・上品なデザイン", vi: "Khoảng 2 móng vẽ; nhẹ nhàng, hợp đi làm", en: "About 2 art nails; understated, office-friendly" }, min: 75, price: 6600 },
        { n: { ja: "Trend", vi: "Trend", en: "Trend" }, d: { ja: "アート4〜6本程度／韓国ネイル・季節限定", vi: "Khoảng 4–6 móng vẽ; kiểu Hàn, mẫu theo mùa", en: "About 4–6 art nails; Korean style, seasonal" }, min: 90, price: 7700, star: true },
        { n: { ja: "Premium", vi: "Premium", en: "Premium" }, d: { ja: "アート6〜10本程度／ブライダル・ワンホン", vi: "Khoảng 6–10 móng vẽ; cô dâu, kiểu wanghong", en: "About 6–10 art nails; bridal, wanghong style" }, min: 120, price: 9900 }
      ]
    },
    {
      id: "custom", no: "03", en: "CUSTOM ART", time: true,
      t: { ja: "持ち込みデザイン", vi: "Mẫu theo ảnh bạn mang đến", en: "Bring your own design" },
      note: { ja: "特殊アート・大型パーツ・3Dアートは、事前にお見積もりいたします。", vi: "Vẽ đặc biệt, phụ kiện lớn, vẽ 3D: báo giá trước khi làm.", en: "Special art, large parts and 3D art are quoted before we start." },
      photos: [["custom", { ja: "持ち込みデザイン", vi: "Mẫu riêng", en: "Custom art" }]],
      items: [
        { n: { ja: "アート2本", vi: "Vẽ 2 móng", en: "Art on 2 nails" }, min: 75, price: 6600, from: true },
        { n: { ja: "アート4本", vi: "Vẽ 4 móng", en: "Art on 4 nails" }, min: 90, price: 7700, from: true },
        { n: { ja: "アート6本", vi: "Vẽ 6 móng", en: "Art on 6 nails" }, min: 105, price: 8800, from: true },
        { n: { ja: "アート10本", vi: "Vẽ 10 móng", en: "Art on 10 nails" }, min: 120, price: 11000, from: true },
        { n: { ja: "プレミアムアート", vi: "Vẽ cao cấp", en: "Premium art" }, min: 150, price: 13200, from: true }
      ]
    },
    {
      id: "tips", no: "04", en: "GEL TIP EXTENSIONS", time: true,
      t: { ja: "チップ長さ出し", vi: "Nối móng (gel tip)", en: "Gel tip extensions" },
      note: { ja: "標準Mサイズのチップ10本分を含みます。長さ出し料金を重複してご請求することはございません。", vi: "Đã gồm 10 móng tip cỡ M tiêu chuẩn; không tính phí nối hai lần.", en: "Includes 10 standard M-size tips; the extension fee is never charged twice." },
      photos: [["tips", { ja: "長さ出し", vi: "Nối móng", en: "Extensions" }]],
      items: [
        { n: { ja: "ワンカラー・ラメグラ", vi: "Một màu · ombre nhũ", en: "One colour · glitter gradient" }, min: 120, price: 11000 },
        { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, min: 130, price: 11550 },
        { n: { ja: "カラーグラデーション", vi: "Ombre màu", en: "Colour gradient" }, min: 135, price: 12100 },
        { n: { ja: "フレンチ", vi: "French", en: "French" }, min: 135, price: 12650 },
        { n: { ja: "定額 Simple", vi: "Mẫu cố định Simple", en: "Set design Simple" }, min: 135, price: 12100 },
        { n: { ja: "定額 Trend", vi: "Mẫu cố định Trend", en: "Set design Trend" }, min: 150, price: 13200 },
        { n: { ja: "アート6本", vi: "Vẽ 6 móng", en: "Art on 6 nails" }, min: 165, price: 14300, from: true },
        { n: { ja: "フルアート", vi: "Vẽ toàn bộ", en: "Full art" }, min: 180, price: 16500, from: true }
      ]
    },
    {
      id: "foot", no: "05", en: "FOOT NAIL", time: true,
      t: { ja: "フットネイル", vi: "Nail chân", en: "Foot nails" },
      photos: [
        ["foot", { ja: "フットワンカラー", vi: "Gel chân một màu", en: "Foot one colour" }],
        ["foot-art", { ja: "親指アート", vi: "Vẽ móng cái", en: "Big-toe art" }]
      ],
      items: [
        { n: { ja: "フットワンカラー", vi: "Gel chân một màu", en: "Foot, one colour" }, min: 60, price: 6600 },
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
      id: "care", no: "06", en: "NAIL CARE", time: false,
      t: { ja: "ネイルケア", vi: "Chăm sóc móng", en: "Nail care" },
      photos: [["care", { ja: "ネイルケア", vi: "Chăm sóc móng", en: "Nail care" }]],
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
      id: "addon", no: "07", en: "ADD-ONS", time: false, compact: true,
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
      id: "off", no: "08", en: "GEL REMOVAL", time: false,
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
      id: "offonly", no: "09", en: "REMOVAL ONLY", time: false,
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
      id: "facial", no: "10", en: "FACIAL CARE", time: true,
      t: { ja: "フェイシャル", vi: "Chăm sóc da mặt", en: "Facial care" },
      // Giám đốc 2026-11-28 (lần 2): hiện mốc giá cơ bản "¥…〜" theo YumeSpa Menu.docx, chi tiết báo tại quán trước khi làm.
      // Giám đốc 2026-12-02: các nhóm lớn chỉ ghi giá khởi điểm, giá liệu trình (回数券・コース) tư vấn tại quán, không in trên web.
      // Giữ tên うるおいマスクコース / 毛穴クレンジングコース vì đã dùng trong >100 bài SNS hẹn giờ và Square.
      note: { ja: "表示価格は基本コースの税込料金で、オプションなしでも表示価格でご利用いただけます。オプション追加をご希望の場合は、施術前に内容と追加料金をご案内し、ご同意をいただいてから施術いたします。回数券・コースはご希望の方にのみ、カウンセリングでお肌の状態とご希望をうかがったうえで、内容・総額・有効期限・解約条件を店頭で書面にてご案内します（ご購入は任意で、1回ずつのお支払いも可能です）。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。", vi: "Giá hiển thị là giá gói cơ bản đã gồm thuế, không thêm gì vẫn đúng giá này. Nếu bạn muốn thêm tùy chọn, chúng tôi báo rõ nội dung và phụ phí trước, bạn đồng ý rồi mới làm. Gói nhiều buổi (liệu trình) chỉ giới thiệu khi bạn muốn: sau khi tư vấn về da và mong muốn của bạn, chúng tôi đưa giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hủy ngay tại quán (mua hay không tùy bạn, trả từng buổi cũng được). Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.", en: "Prices shown are for the basic course, tax included, and you can have the basic course at that price. If you would like add-ons, we explain them and the extra cost first and start only once you agree. Multi-visit courses are offered only if you ask: after a counselling session about your skin and what you would like, we explain the content, total price, validity and cancellation terms in writing at the salon (buying one is optional, and you can always pay per visit). Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment." },
      photos: [["facial", { ja: "フェイシャル", vi: "Da mặt", en: "Facial" }]],
      items: [
        { n: { ja: "ベーシック保湿フェイシャル", vi: "Facial dưỡng ẩm cơ bản", en: "Basic moisturising facial" }, d: { ja: "クレンジングと保湿パックの基本のケア", vi: "Làm sạch và đắp mặt nạ dưỡng ẩm cơ bản", en: "Cleansing and a moisturising pack" }, min: 40, price: 5500, from: true },
        { n: { ja: "うるおいマスクコース", vi: "Facial mặt nạ dưỡng ẩm", en: "Hydrating mask course" }, d: { ja: "保湿マスクで、肌にうるおいを与えます", vi: "Mặt nạ dưỡng ẩm, cấp ẩm cho da", en: "A hydrating mask that gives skin moisture" }, min: 60, price: 7700, from: true },
        { n: { ja: "毛穴クレンジングコース", vi: "Facial làm sạch lỗ chân lông", en: "Pore cleansing course" }, d: { ja: "毛穴まわりの汚れをやさしく落とし、肌を整えます", vi: "Làm sạch nhẹ nhàng bụi bẩn quanh lỗ chân lông", en: "Gently lifts dirt around the pores" }, min: 60, price: 8800, from: true },
        { n: { ja: "プレミアムフェイシャル", vi: "Facial cao cấp", en: "Premium facial" }, d: { ja: "時間をかけた保湿ケアで、肌にハリとツヤを与えます", vi: "Dưỡng ẩm kỹ, cho da căng và có độ bóng", en: "Unhurried moisturising care that gives skin firmness and a healthy glow" }, min: 90, price: 11000, from: true },
        { n: { ja: "ヘッドスパ", vi: "Head spa", en: "Head spa" }, soon: true }
      ]
    },
    // ---- Chăm sóc lông (giám đốc 2026-12-02: máy ánh sáng là chính + WAX, nhận khách từ 12/12).
    // Giá: tra cứu 15+ tiệm quanh 竹ノ塚/西新井/北千住/草加 (trung vị Hot Pepper) + ChatGPT YUME-PRICE-01, xem docs/gia/2026-12-02-muda-ke-facial.md.
    // Chữ cho khách: chỉ "ムダ毛ケア", không 脱毛/永久/効果/tên máy; luôn kèm câu không phải y tế + 個人差.
    {
      id: "hair", no: "11", en: "LIGHT HAIR CARE", time: true,
      t: { ja: "光ムダ毛ケア", vi: "Chăm sóc lông bằng ánh sáng", en: "Light-based hair care" },
      // Câu ngắn cho thẻ ở trang chủ; đủ điều kiện ở trang menu/ và bảng menu trượt.
      homeNote: { ja: "医療行為ではなく、ムダ毛を目立ちにくくする（除毛・減毛）ための美容ケアです。仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。WAXと回数券もご用意しています。", vi: "Chăm sóc làm đẹp giúp lông thưa và mờ đi, không phải hoạt động y tế. Kết quả mỗi người một khác, không cam kết lông không mọc lại. Tiệm có cả wax và vé nhiều lần.", en: "A beauty treatment that makes unwanted hair less noticeable; not medical treatment. Results vary, and we cannot promise hair will stop growing. Waxing and multi-visit tickets are also available." },
      note: { ja: "医療行為ではなく、ムダ毛を目立ちにくくする（除毛・減毛）ための美容ケアです。仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。部位はすべて左右セット、時間は施術の目安です（初回はカウンセリングと肌チェックで約15分多くいただきます）。前日までにご自宅でシェービングをお願いします（手の届きにくい背中・うなじは無料でお手伝いします）。眉・目のまわりは施術できません。妊娠中・授乳中の方はお受けできません。日焼け直後の方、肌に炎症のある方、光に反応しやすいお薬を服用中の方は事前にご相談ください。生理中のVIOはお休みです。18歳未満の方は保護者の同意書が必要です。表示料金は女性のお客様の料金です（男性のお客様はLINEでご相談ください）。施術後に赤みやかゆみが続く場合はご連絡ください。", vi: "Đây là chăm sóc làm đẹp giúp lông thưa và mờ đi, không phải hoạt động y tế. Kết quả mỗi người một khác, không cam kết lông sẽ không mọc lại. Mọi vùng đều tính cả hai bên; thời gian là ước tính (lần đầu thêm khoảng 15 phút tư vấn và kiểm tra da). Vui lòng cạo lông ở nhà trước ngày hẹn (lưng, gáy khó tự cạo thì nhân viên hỗ trợ miễn phí). Không làm lông mày và vùng quanh mắt. Không nhận khách đang mang thai hoặc cho con bú. Nếu da vừa cháy nắng, đang viêm, hoặc đang uống thuốc nhạy cảm với ánh sáng, hãy hỏi trước. Không làm VIO trong kỳ kinh. Dưới 18 tuổi cần giấy đồng ý của phụ huynh. Giá trên là giá cho khách nữ (khách nam vui lòng nhắn LINE). Nếu sau khi làm da đỏ hoặc ngứa kéo dài, hãy liên hệ tiệm.", en: "A beauty treatment that makes unwanted hair less noticeable (hair reduction). It is not medical treatment. Results vary from person to person, and we cannot promise that hair will stop growing. Every area covers both sides; times are approximate (allow about 15 extra minutes on your first visit for counselling and a skin check). Please shave at home the day before (we help with your back and the nape of your neck, free of charge). We do not treat eyebrows or the area around the eyes. We cannot treat you while pregnant or breastfeeding. Please ask first if you have fresh sunburn, inflamed skin, or take medicine that makes skin sensitive to light. No VIO during your period. Guests under 18 need a parent's or guardian's written consent. Prices shown are for women (men, please ask us on LINE). Contact us if redness or itching continues after your visit." },
      items: [
        { n: { ja: "両ワキ", vi: "Hai nách", en: "Both underarms" }, min: 15, price: 1650 },
        { n: { ja: "Sパーツ（1か所）", vi: "Vùng S (1 vùng)", en: "S area (one)" }, d: { ja: "Vライン・鼻下・手の甲と指・足の甲と指・ひじ・ひざ", vi: "Viền bikini (V), trên môi, mu bàn tay và ngón, mu bàn chân và ngón, khuỷu tay, đầu gối", en: "Bikini line (V), upper lip, backs of hands and fingers, tops of feet and toes, elbows, knees" }, min: 20, price: 2200 },
        { n: { ja: "Mパーツ（1か所）", vi: "Vùng M (1 vùng)", en: "M area (one)" }, d: { ja: "ひじ下・ひじ上・うなじ・お腹・胸", vi: "Cẳng tay, bắp tay, gáy, bụng, ngực", en: "Forearms, upper arms, nape, stomach, chest" }, min: 30, price: 3300 },
        { n: { ja: "Lパーツ（1か所）", vi: "Vùng L (1 vùng)", en: "L area (one)" }, d: { ja: "ひざ下・ひざ上・背中上・背中下・お尻", vi: "Cẳng chân, đùi, lưng trên, lưng dưới, mông", en: "Lower legs, thighs, upper back, lower back, buttocks" }, min: 40, price: 4400 },
        { n: { ja: "顔", vi: "Mặt", en: "Face" }, d: { ja: "眉・目のまわりを除く", vi: "Trừ lông mày và quanh mắt", en: "Excluding eyebrows and around the eyes" }, min: 30, price: 5500 },
        { n: { ja: "VIO", vi: "VIO (vùng kín)", en: "VIO (bikini area)" }, min: 40, price: 6600 },
        { n: { ja: "全身（顔・VIOなし）", vi: "Toàn thân (không mặt, không VIO)", en: "Full body (without face and VIO)" }, min: 90, price: 13200 },
        { n: { ja: "全身（顔・VIOあり）", vi: "Toàn thân (có mặt và VIO)", en: "Full body (with face and VIO)" }, min: 120, price: 16500 }
      ]
    },
    {
      id: "wax", no: "12", en: "WAXING", time: true,
      t: { ja: "WAXムダ毛ケア", vi: "Wax lông", en: "Waxing" },
      note: { ja: "毛の長さ5mm以上が目安です。ご来店前の2〜3週間はシェービングをお控えください。施術後は一時的に赤みが出ることがあります。妊娠中の方、肌に炎症のある方は事前にご相談ください。生理中のVIOはお休みです。18歳未満の方は保護者の同意書が必要です。表示料金は女性のお客様の料金です。医療行為は行っておりません。", vi: "Lông cần dài khoảng 5mm trở lên. Vui lòng không cạo trong 2–3 tuần trước khi đến. Sau khi wax da có thể đỏ nhẹ một lúc. Đang mang thai hoặc da đang viêm thì hãy hỏi trước. Không làm VIO trong kỳ kinh. Dưới 18 tuổi cần giấy đồng ý của phụ huynh. Giá trên là giá cho khách nữ. Tiệm không thực hiện hoạt động y tế.", en: "Hair should be about 5 mm or longer, so please don't shave for 2–3 weeks before your visit. Skin may look a little red for a while afterwards. Please ask first if you are pregnant or have inflamed skin. No VIO during your period. Guests under 18 need a parent's or guardian's written consent. Prices shown are for women. We do not provide medical treatment." },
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
    },
    {
      // Mọi vé ≤ ¥50,000 (ngoài 特定継続的役務 khi bán từng vé). Nội bộ: không bán cùng lúc nhiều vé tổng > ¥50,000,
      // theo dõi riêng tiền trả trước còn chưa dùng (資金決済法: chỉ phải báo khi > ¥10 triệu vào 31/3 hoặc 30/9).
      id: "hairpass", no: "13", en: "HAIR CARE TICKETS", time: false,
      t: { ja: "ムダ毛ケア 回数券", vi: "Vé nhiều lần (chăm sóc lông)", en: "Hair care multi-visit tickets" },
      note: { ja: "回数券は購入日から12か月有効で、ご本人様のみご利用いただけます。妊娠や体調などでご来店が難しくなった場合は、期限の延長をご相談ください。未使用分は「1回あたりの料金×残り回数」でご返金します。ご購入はカウンセリングのあと、内容・総額・有効期限・返金条件を書面でご確認いただいてからとなります（ご購入は任意で、1回ずつのお支払いも可能です）。", vi: "Vé có hạn 12 tháng kể từ ngày mua, chỉ người mua được dùng. Nếu mang thai hay sức khỏe không cho phép đến tiệm, hãy hỏi để gia hạn. Phần chưa dùng được hoàn tiền theo \"giá mỗi lần trong vé × số lần còn lại\". Chỉ mua sau buổi tư vấn và khi bạn đã xem giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hoàn tiền (mua hay không tùy bạn, trả từng lần cũng được).", en: "Tickets are valid for 12 months from purchase and can only be used by the buyer. If pregnancy or your health makes visits difficult, ask us about extending the period. Unused visits are refunded at the per-visit ticket price times the visits left. You buy a ticket only after counselling and after reading the content, total price, validity and refund terms in writing (buying one is optional, and you can always pay per visit)." },
      items: [
        { n: { ja: "光 両ワキ 6回", vi: "Ánh sáng · hai nách · 6 lần", en: "Light · both underarms · 6 visits" }, d: { ja: "1回あたり¥1,375", vi: "¥1,375 mỗi lần", en: "¥1,375 per visit" }, price: 8250 },
        { n: { ja: "光 Lパーツ 6回", vi: "Ánh sáng · vùng L · 6 lần", en: "Light · L area · 6 visits" }, d: { ja: "同じ1か所・1回あたり約¥3,667", vi: "Cùng 1 vùng, khoảng ¥3,667 mỗi lần", en: "Same area each time, about ¥3,667 per visit" }, price: 22000 },
        { n: { ja: "光 顔 6回", vi: "Ánh sáng · mặt · 6 lần", en: "Light · face · 6 visits" }, d: { ja: "1回あたり約¥4,583", vi: "Khoảng ¥4,583 mỗi lần", en: "About ¥4,583 per visit" }, price: 27500 },
        { n: { ja: "光 VIO 6回", vi: "Ánh sáng · VIO · 6 lần", en: "Light · VIO · 6 visits" }, d: { ja: "1回あたり¥5,500", vi: "¥5,500 mỗi lần", en: "¥5,500 per visit" }, price: 33000 },
        { n: { ja: "光 全身（顔・VIOなし）4回", vi: "Ánh sáng · toàn thân (không mặt, VIO) · 4 lần", en: "Light · full body (without face and VIO) · 4 visits" }, d: { ja: "1回あたり¥11,000", vi: "¥11,000 mỗi lần", en: "¥11,000 per visit" }, price: 44000 },
        { n: { ja: "光 全身（顔・VIOあり）3回", vi: "Ánh sáng · toàn thân (có mặt, VIO) · 3 lần", en: "Light · full body (with face and VIO) · 3 visits" }, d: { ja: "1回あたり約¥14,667", vi: "Khoảng ¥14,667 mỗi lần", en: "About ¥14,667 per visit" }, price: 44000 },
        { n: { ja: "WAX VIO 5回", vi: "Wax · VIO · 5 lần", en: "Wax · VIO · 5 visits" }, d: { ja: "1回あたり¥4,950", vi: "¥4,950 mỗi lần", en: "¥4,950 per visit" }, price: 24750 }
      ]
    }
  ],

  sets: {
    no: "14", en: "SET MENU",
    t: { ja: "Yume Beauty Spa & Nail 限定セットメニュー", vi: "Combo riêng của Yume Beauty Spa & Nail", en: "Yume Beauty Spa & Nail set menus" },
    note: { ja: "ネイルと美容ケアを組み合わせたセットです。", vi: "Combo kết hợp nail và chăm sóc làm đẹp.", en: "Sets that combine nails and beauty care." },
    items: [
      { n: { ja: "Hand & Foot Set", vi: "Hand & Foot Set", en: "Hand & Foot Set" }, d: { ja: "ハンド＋フット ワンカラー", vi: "Gel một màu tay + chân", en: "Hand and foot, one colour" }, sum: 12100, price: 11000 },
      { n: { ja: "Beauty Set", vi: "Beauty Set", en: "Beauty Set" }, d: { ja: "ハンドワンカラー＋ベーシックフェイシャル", vi: "Gel tay một màu + facial dưỡng ẩm cơ bản", en: "Hand one colour + basic moisturising facial" }, ask: true },
      { n: { ja: "Luxury Set", vi: "Luxury Set", en: "Luxury Set" }, d: { ja: "定額Trend＋うるおいフェイシャル", vi: "Mẫu cố định Trend + facial mặt nạ dưỡng ẩm", en: "Set design Trend + hydrating mask facial" }, ask: true },
      { n: { ja: "Yume Special Set", vi: "Yume Special Set", en: "Yume Special Set" }, d: { ja: "ハンド＋フット ワンカラー＋ベーシックフェイシャル", vi: "Gel một màu tay + chân + facial dưỡng ẩm cơ bản", en: "Hand and foot one colour + basic moisturising facial" }, ask: true }
    ]
  },

  // Ưu đãi khai trương (tệp gốc: "オープン記念限定価格"). Chỉ ghi giá ưu đãi + điều kiện.
  opening: {
    en: "GRAND OPENING",
    t: { ja: "オープン記念 初回限定クーポン", vi: "Ưu đãi khai trương cho lần đầu", en: "Grand opening offers for first visits" },
    cond: {
      ja: "ご新規様のみ・お一人様1回限り・税込。ご新規様のソフトジェル付替オフは無料です。さらに先着50名様（12月12日以降のご来店順）は、初回限定価格を含むすべてのメニューから500円引きいたします。この2つ以外の割引との併用はいたしかねます。期間はオープン記念期間中となります（終了日・先着枠の残数はこのページにてお知らせいたします）。",
      vi: "Chỉ cho khách lần đầu, mỗi người 1 lần, giá đã gồm thuế. Khách mới được tháo gel mềm miễn phí khi làm bộ mới. Thêm nữa, 50 khách đầu tiên (tính theo thứ tự đến tiệm từ 12/12) được giảm thêm ¥500 cho mọi dịch vụ, kể cả giá lần đầu. Không áp dụng cùng ưu đãi nào khác ngoài hai ưu đãi này. Áp dụng trong thời gian khai trương (ngày kết thúc và số suất còn lại sẽ báo trên trang này).",
      en: "First visits only, once per person, tax included. Soft gel removal is free for first-time guests getting a new set. On top of that, our first 50 guests (in order of visit from 12 December) get a further ¥500 off any service, including first-visit prices. No other offers can be combined with these two. Valid during our opening period (the end date and remaining places will be posted on this page)."
    },
    items: [
      { n: { ja: "ワンカラー・ラメグラ", vi: "Gel một màu · ombre nhũ", en: "One colour · glitter gradient" }, price: 4500 },
      { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, price: 4980 },
      { n: { ja: "定額 Simple", vi: "Mẫu cố định Simple", en: "Set design Simple" }, price: 5500 },
      { n: { ja: "定額 Trend", vi: "Mẫu cố định Trend", en: "Set design Trend" }, price: 6600 },
      { n: { ja: "長さ出し10本＋ワンカラー", vi: "Nối 10 móng + gel một màu", en: "10 extensions + one colour" }, price: 9900 },
      { n: { ja: "フットワンカラー", vi: "Gel chân một màu", en: "Foot, one colour" }, price: 5500 },
      // 2026-12-02: thêm cuối danh sách để giữ chỉ số {op0}…{op4} trong src/news.json.
      { n: { ja: "光ムダ毛ケア VIO", vi: "Chăm sóc lông bằng ánh sáng · VIO", en: "Light-based hair care · VIO" }, price: 4950 },
      { n: { ja: "WAX VIO", vi: "Wax · VIO", en: "Waxing · VIO" }, price: 4400 }
    ]
  },

  ui: {
    ja: { title: "メニュー・料金", lead: "表示価格はすべて税込・オープン時の予定価格です。施術時間は目安です。", time: "時間目安", price: "料金", min: "分", from: "〜", free: "無料", soon: "準備中", ask: "店頭でご案内", sum: "単品合計", setp: "セット料金", coupon: "初回限定", star: "看板メニュー", photo: "写真はすべてイメージです（実際の施術写真ではありません）。デザインはサンプルからお選びいただけます。", toc: "目次" },
    vi: { title: "Bảng giá", lead: "Giá đã gồm thuế, là giá dự kiến khi khai trương. Thời gian chỉ là ước tính.", time: "Thời gian", price: "Giá", min: " phút", from: "từ ", free: "Miễn phí", soon: "Đang chuẩn bị", ask: "Tư vấn tại quán", sum: "Tổng giá lẻ", setp: "Giá combo", coupon: "Lần đầu", star: "Mẫu nổi bật", photo: "Tất cả là ảnh minh họa, không phải ảnh làm tại tiệm. Mẫu thật bạn chọn trong bảng mẫu tại tiệm.", toc: "Mục lục" },
    en: { title: "Menu & prices", lead: "All prices include tax and are planned opening prices. Times are approximate.", time: "Time", price: "Price", min: " min", from: "from ", free: "Free", soon: "Coming soon", ask: "Ask at the salon", sum: "Separately", setp: "Set price", coupon: "First visit", star: "Signature", photo: "All photos are illustrations, not photos of our work. Choose your design from our in-salon samples.", toc: "Contents" }
  }
};
