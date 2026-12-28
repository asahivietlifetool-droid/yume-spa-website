/* Yume Spa – menu đầy đủ (bản nhân viên làm "Yume Spa 新料金メニュー案", giám đốc duyệt đưa lên web 26/11/2026).
   Một nguồn cho: trang menu/ (3 ngôn ngữ), bảng giá trang chủ, PDF in.
   Giá đã gồm thuế, vẫn là giá dự kiến cho đến khi khai trương.
   KHÔNG đưa lên web hai phần nội bộ của tệp gốc: "経営方針・導入前の確認" và "料金比較・変更点（社内検討用）".
   Ưu đãi khai trương: chỉ ghi giá ưu đãi và điều kiện, KHÔNG gạch giá thường (二重価格表示).
   Sửa xong chạy: node tools/build.mjs  rồi  NODE_PATH=$(npm root -g) node tools/menu-pdf.mjs
   Ảnh (18/12/2026, giám đốc: "thay ảnh của quán, bỏ ảnh không phải của quán"): photos = [tệp, chú thích, loại];
   loại "nail" = móng quán làm (hiện nhãn 当店施術例), "artist" = thợ Yume làm, có thể trước khi quán mở (hiện nhãn ネイリスト作品), "salon" = ảnh chụp tại quán, "illust" = hình vẽ; không ghi loại = ảnh minh họa
   (Unsplash/Pexels, hiện イメージ). Ảnh thật: assets/img/menu/yume-*.webp (nguồn + quy tắc ở assets/img/photos/CREDITS.md).
*/
window.YUME_MENU = {
  cats: [
    {
      id: "hand", no: "A1", en: "HAND NAIL", time: true,
      t: { ja: "ハンドネイル", vi: "Nail tay", en: "Hand nails" },
      note: { ja: "基本の甘皮ケア・爪の形整えを含みます。", vi: "Đã gồm chăm sóc da quanh móng và tạo dáng móng cơ bản.", en: "Basic cuticle care and nail shaping included." },
      photos: [
        ["yume-n-magnet-brown", { ja: "ブラウン×マグネット", vi: "Mắt mèo nâu × be", en: "Brown × magnet" }, "nail"],
        ["yume-n-nude-glitter", { ja: "ラメグラデーション×スター", vi: "Nhũ bạc × sao nhỏ", en: "Glitter × stars" }, "artist"],
        ["yume-n-short-pastel", { ja: "ショートパステルフレンチ", vi: "French pastel móng ngắn", en: "Short pastel French" }, "artist"],
        ["yume-n-short-lame", { ja: "ショート×ラメ", vi: "Móng ngắn × nhũ", en: "Short & glitter" }, "artist"]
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
      note: { ja: "店内のサンプルからお選びいただけます。カラー変更は無料、規定外のパーツは別料金となります。", vi: "Chọn từ bảng mẫu tại tiệm. Đổi màu miễn phí; đá, phụ kiện ngoài mẫu tính thêm.", en: "Choose from our in-salon samples. Colour changes are free; parts outside our samples are extra." },
      // Ảnh thật chỉ là ví dụ phong cách, KHÔNG gắn với Simple/Trend/Premium (mẫu thật chọn trong bảng mẫu tại quán).
      photos: [
        ["yume-n-white-star", { ja: "ホワイトスター", vi: "Hồng trắng × sao", en: "White stars" }, "artist"],
        ["yume-n-short-dot", { ja: "ショート×ドット", vi: "Móng ngắn × chấm bi", en: "Short & dots" }, "artist"],
        ["yume-n-beige", { ja: "ベージュ×オーロラ", vi: "Be × aurora", en: "Beige × aurora" }, "nail"],
        ["yume-n-pink", { ja: "ピンク×シルバー", vi: "Hồng × bạc", en: "Pink × silver" }, "nail"]
      ],
      items: [
        { n: { ja: "Simple", vi: "Simple (mẫu đơn giản)", en: "Simple" }, d: { ja: "アート2本程度／オフィス・上品なデザイン", vi: "Khoảng 2 móng vẽ; nhẹ nhàng, hợp đi làm", en: "About 2 art nails; understated, office-friendly" }, min: 75, price: 6600 },
        { n: { ja: "Trend", vi: "Trend (mẫu theo mùa)", en: "Trend" }, d: { ja: "アート4〜6本程度／韓国ネイル・季節限定", vi: "Khoảng 4–6 móng vẽ; kiểu Hàn, mẫu theo mùa", en: "About 4–6 art nails; Korean style, seasonal" }, up: "A2-1", diff: { ja: "Simpleに{up}で、アートが4〜6本に。", vi: "Thêm {up} so với Simple: từ 2 lên 4–6 móng vẽ.", en: "{up} more than Simple: art on 4–6 nails instead of 2." }, min: 90, price: 7700, star: true },
        { n: { ja: "Premium", vi: "Premium (mẫu cầu kỳ)", en: "Premium" }, d: { ja: "アート6〜10本程度／ブライダル・ワンホン", vi: "Khoảng 6–10 móng vẽ; cô dâu, kiểu wanghong", en: "About 6–10 art nails; bridal, wanghong style" }, up: "A2-2", diff: { ja: "Trendに{up}で、アートが最大10本に。", vi: "Thêm {up} so với Trend: vẽ tới 10 móng.", en: "{up} more than Trend: art on up to 10 nails." }, min: 120, price: 9900 }
      ]
    },
    {
      id: "custom", no: "A3", en: "CUSTOM ART", time: true,
      t: { ja: "持ち込みデザイン", vi: "Mẫu theo ảnh bạn mang đến", en: "Bring your own design" },
      note: { ja: "特殊アート・大型パーツ・3Dアートは、事前にお見積もりいたします。", vi: "Vẽ đặc biệt, phụ kiện lớn, vẽ 3D: báo giá trước khi làm.", en: "Special art, large parts and 3D art are quoted before we start." },
      photos: [
        ["yume-n-navy-star", { ja: "ネイビー×スター", vi: "Xanh navy × sao", en: "Navy × stars" }, "artist"],
        ["yume-n-pearl-stone", { ja: "パール×ストーン", vi: "Trắng ngọc trai × đá", en: "Pearl × stones" }, "artist"],
        ["yume-n-wine-pearl", { ja: "ワインレッド×パール", vi: "Đỏ rượu × ngọc trai", en: "Wine red & pearls" }, "artist"],
        ["yume-n-opal", { ja: "シェル×オーロラ", vi: "Xà cừ × aurora", en: "Shell × aurora" }, "artist"],
        ["yume-n-green-ribbon", { ja: "グリーンマグネット", vi: "Mắt mèo xanh lá", en: "Green magnet" }, "artist"],
        ["yume-n-lace-ribbon", { ja: "レースフレンチ×リボン", vi: "French ren × nơ", en: "Lace French × bows" }, "artist"],
        ["yume-n-silver-lace", { ja: "シルバーレース", vi: "Ren bạc", en: "Silver lace" }, "artist"],
        ["yume-n-ocean", { ja: "海色グラデーション", vi: "Ombre xanh biển", en: "Ocean gradient" }, "artist"],
        ["yume-n-silver-french", { ja: "フレンチ×シルバーラメ", vi: "French × nhũ bạc", en: "French × silver glitter" }, "nail"],
        ["yume-n-red-flower", { ja: "赤フレンチ×フラワー", vi: "French đỏ × hoa", en: "Red French & flowers" }, "artist"]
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
      note: { ja: "標準Mサイズのチップ10本分を含みます。", vi: "Đã gồm 10 móng tip cỡ M tiêu chuẩn.", en: "Includes 10 standard M-size tips." },
      // Giám đốc 23/12/2026: 3 bộ móng dài đặt ở A4 (trước đó ở A3).
      photos: [
        ["yume-n-pastel-french", { ja: "パステルフレンチ×スター", vi: "French pastel × sao", en: "Pastel French × stars" }, "artist"],
        ["yume-n-pink-flower-3d", { ja: "ピンク×立体フラワー", vi: "Hồng × hoa nổi", en: "Pink & 3D flowers" }, "artist"],
        ["yume-n-flower-3d", { ja: "立体フラワー", vi: "Hoa nổi 3D", en: "3D flower" }, "artist"],
        ["yume-n-dot-ribbon", { ja: "ドット×リボン", vi: "Chấm bi × nơ", en: "Dots × ribbons" }, "artist"],
        ["yume-n-french-bijou", { ja: "フレンチ×ビジュー", vi: "French đính đá", en: "French × jewels" }, "nail"],
        ["yume-n-pink-cross", { ja: "ピンク×クロス3D", vi: "Hồng × thánh giá 3D", en: "Pink × 3D cross" }, "nail"],
        ["yume-n-marine", { ja: "マリン3Dアート", vi: "Biển xanh 3D", en: "3D ocean art" }, "nail"]
      ],
      items: [
        { n: { ja: "ワンカラー・ラメグラデーション", vi: "Một màu · ombre nhũ", en: "One colour · glitter gradient" }, min: 120, price: 11000 },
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
        // Giám đốc 21/12/2026: về lại ¥6,600 như menu gốc 26/11 (2/12 từng hạ ¥6,050); giá lần đầu ¥5,500 giữ.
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
        { n: { ja: "パラジェルへの変更（導入準備中）", vi: "Đổi sang Paragel (khi tiệm có)", en: "Switch to Paragel (once available)" }, price: 1100 }
      ]
    },
    {
      id: "off", no: "A8", en: "GEL REMOVAL", time: false,
      t: { ja: "付け替えオフ", vi: "Tháo gel khi làm bộ mới", en: "Removal with a new set" },
      items: [
        { n: { ja: "ご新規様ソフトジェル付け替えオフ", vi: "Khách mới: tháo gel mềm khi làm bộ mới", en: "First visit: soft gel removal with a new set" }, free: true },
        { n: { ja: "当店ハンドジェルのオフ（4週間以内）", vi: "Tháo gel tay làm tại Yume (trong 4 tuần)", en: "Yume hand gel (within 4 weeks)" }, free: true },
        { n: { ja: "当店ハンドジェルのオフ（4週間以降）", vi: "Tháo gel tay làm tại Yume (sau 4 tuần)", en: "Yume hand gel (after 4 weeks)" }, price: 1100 },
        { n: { ja: "他店ソフトジェル付替オフ", vi: "Tháo gel mềm của tiệm khác", en: "Soft gel from another salon" }, price: 1650 },
        { n: { ja: "チップ長さ出し付替オフ", vi: "Tháo móng nối tip", en: "Tip extensions" }, price: 2200 },
        { n: { ja: "ハードジェル・スカルプ付替オフ", vi: "Tháo gel cứng, móng đắp", en: "Hard gel or sculpted nails" }, price: 3300 },
        { n: { ja: "当店フットジェルの付け替えオフ（6週間以内）", vi: "Tháo gel chân làm tại Yume (trong 6 tuần)", en: "Yume foot gel (within 6 weeks)" }, free: true },
        { n: { ja: "当店フットジェルの付け替えオフ（6週間以降）", vi: "Tháo gel chân làm tại Yume (sau 6 tuần)", en: "Yume foot gel (after 6 weeks)" }, price: 1100 },
        { n: { ja: "他店フット付替オフ", vi: "Tháo gel chân của tiệm khác", en: "Foot gel from another salon" }, price: 1650 },
        { n: { ja: "大型パーツ・埋め尽くしオフ（1本）", vi: "Tháo phụ kiện lớn, móng đính kín (1 móng)", en: "Large parts or fully covered nail (per nail)" }, price: 330, from: true }
      ]
    },
    {
      id: "offonly", no: "A9", en: "REMOVAL ONLY", time: false,
      t: { ja: "オフのみ", vi: "Chỉ tháo gel", en: "Removal only" },
      items: [
        { n: { ja: "当店のソフトジェル", vi: "Gel mềm làm tại Yume", en: "Soft gel done at Yume" }, price: 2750 },
        { n: { ja: "他店ソフトジェル", vi: "Gel mềm của tiệm khác", en: "Soft gel from another salon" }, price: 3850 },
        { n: { ja: "当店のチップ長さ出し", vi: "Móng nối tip làm tại Yume", en: "Tip extensions done at Yume" }, price: 3850 },
        { n: { ja: "他店チップ長さ出し", vi: "Móng nối tip của tiệm khác", en: "Tip extensions from another salon" }, price: 4400 },
        { n: { ja: "ハードジェル・スカルプ", vi: "Gel cứng, móng đắp", en: "Hard gel or sculpted nails" }, price: 4400, from: true },
        { n: { ja: "当店のフットジェル", vi: "Gel chân làm tại Yume", en: "Foot gel done at Yume" }, price: 3300 },
        { n: { ja: "他店フットオフ", vi: "Gel chân của tiệm khác", en: "Foot gel from another salon" }, price: 4400 }
      ]
    },
    {
      // ---- Menu da mặt bản mới (giám đốc 21/12/2026; chữ soát với ChatGPT YUME-FACE-01/02/03).
      // Chiến thuật YUME-FACE-03: 4 bậc thời gian cố định 40 / 60 / 90 / 120 phút; trong một bậc giá gần nhau, khách chọn theo MỤC ĐÍCH, không theo phút.
      // B1-6 đổi 40 → 60 phút (giữ ¥8,000), B1-7 đổi 100 → 120 phút (giữ ¥16,000): giá mỗi phút của mọi món nằm trong 122–147 yên, không còn món ngắn mà đắt hơn món dài.
      // Tên: tiếng Nhật dễ hiểu làm tên chính + tên tiếng Anh nhỏ (en2) + 3 từ khóa "khách nhận được gì" (d) + inc (các bước) + who (こんな方に).
      // Món mới thêm vào CUỐI để mã cũ (B1-1…B1-5) không đổi; thứ tự hiển thị theo bậc bằng "view" (chỉ số món, tính từ 0).
      // Chữ: không 治療/改善/美白/マッサージ/リフトアップ, không hứa kết quả; chỉ tả đúng các bước có trong gói.
      // ⚠ Các bước trong inc và thời gian 60/120 phút phải đúng với cách nhân viên làm thật – giám đốc xác nhận trước khi bật.
      // Tên cũ (đến 20/12): ベーシック保湿フェイシャル / うるおいマスクコース / 毛穴クレンジングコース / プレミアムフェイシャル – còn trong bài SNS hẹn giờ
      // (chạy đến 26/12) và Square, nên note có dòng đối chiếu tên cũ → mới; Square + app nhân viên cần đổi tên theo (giá giữ nguyên).
      id: "facial", no: "B1", en: "FACIAL COLLECTION", time: true, course: true, courses: [["five", 4.4, 5]],
      view: [0, 1, 5, 2, 3, 6, 4],
      t: { ja: "フェイシャルコレクション", vi: "Bộ sưu tập chăm sóc da mặt", en: "Facial collection" },
      lead: { ja: "最初に無料のスコープ肌チェックで肌の状態を一緒に確認し、その日の肌に合うコースをご提案します。\n続けたいコースが決まったら5回コースに。12％OFF・6か月有効なので、月1回のペースで通えます。", vi: "Soi da miễn phí trước, cùng xem tình trạng da rồi tiệm gợi ý liệu trình hợp với da hôm đó.\nƯng liệu trình nào thì chuyển sang gói 5 lần: giảm 12%, dùng trong 6 tháng, vừa đủ mỗi tháng một lần.", en: "We start with a free scope skin check, look at your skin together and suggest the course that suits it that day.\nFound one you like? The 5-visit course is 12% off and valid for 6 months, so once a month is enough." },
      note: { ja: "※時間は目安です。初回はカウンセリングの時間が加わります。\n※5回コースは単品料金の12％OFF・6か月有効です。120分コースは「B3 プリヴェ」でご利用いただけます。\n※5回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※赤く腫れて痛むニキビは、先に皮膚科へご相談ください。\n※医療行為ではありません。感じ方には個人差があります。", vi: "※ Thời gian là ước tính; lần đầu thêm thời gian tư vấn.\n※ Gói 5 lần giảm 12% so với giá lẻ, dùng trong 6 tháng. Liệu trình 120 phút làm nhiều lần: xem B3 Privé.\n※ Gói 5 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Mụn đang sưng đỏ, đau: nên khám da liễu (皮膚科) trước.\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.", en: "* Times are approximate; first visits include extra counselling time.\n* 5-visit courses are 12% off the single price and valid for 6 months. For repeat 120-min visits, see B3 Privé.\n* 5-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* If acne is red, swollen and sore, please see a dermatologist first.\n* Not a medical treatment; results feel different for everyone." },
      photos: [["yume-s-scope", { ja: "スコープ肌チェック", vi: "Máy soi da", en: "Scope skin check" }, "salon"], ["yume-s-mask", { ja: "パック中", vi: "Đắp mặt nạ", en: "Mask time" }, "salon"], ["yume-f-packs", { ja: "コースで違うパック", vi: "Mặt nạ tùy gói", en: "Masks vary by course" }], ["yume-s-glow", { ja: "フェイシャルの様子", vi: "Lúc chăm sóc da", en: "During a facial" }, "salon"], ["yume-s-team", { ja: "施術中のスタッフ", vi: "Nhân viên đang làm", en: "Our staff at work" }, "salon"]],
      items: [
        { sub: { ja: "ESSENTIAL 40分", vi: "ESSENTIAL 40 phút", en: "ESSENTIAL 40 min" }, n: { ja: "うるおいベーシックフェイシャル", vi: "Chăm sóc da cấp ẩm cơ bản", en: "Pure Moist Facial" }, en2: "Pure Moist Facial", d: { ja: "肌チェック・基本のクレンジング・保湿パック", vi: "Soi da · làm sạch cơ bản · mặt nạ cấp ẩm", en: "Skin check · basic cleanse · moisture pack" }, inc: { ja: "スコープ肌チェック・クレンジング・スチーム・化粧水と美容液による保湿ケア・うるおいパック・お仕上げ", vi: "Soi da · làm sạch · xông hơi · dưỡng ẩm bằng nước cân bằng và tinh chất · mặt nạ cấp ẩm · hoàn thiện", en: "Scope skin check · cleansing · steam · toner and serum hydration · moisture pack · finishing care" }, pain: { ja: "フェイシャルは初めて。何を受ければいいか分からない。", vi: "Lần đầu làm da mặt, chưa biết nên chọn gì.", en: "First facial, and not sure what to choose." }, key: { ja: ["化粧水＋美容液", "うるおいパック"], vi: ["Nước cân bằng + tinh chất", "Mặt nạ cấp ẩm"], en: ["Toner + serum", "Moisture pack"] }, diff: { ja: "いちばん短く、価格もいちばん手ごろ。それでもスチームとパックまで入ります。", vi: "Ngắn nhất và giá nhẹ nhất, mà vẫn có xông hơi và đắp mặt nạ.", en: "Our shortest and lowest-priced facial, and it still includes steam and a pack." }, why: { ja: "まずは40分から。スコープで今の肌を見てから始めます。", vi: "Bắt đầu nhẹ với 40 phút. Soi da xem tình trạng trước rồi mới làm.", en: "Start with 40 minutes. We look at your skin on the scope first." }, min: 40, price: 5500, five: 24200 },
        { sub: { ja: "SIGNATURE 60分｜保湿・毛穴・アロマ", vi: "SIGNATURE 60 phút｜Cấp ẩm · lỗ chân lông · hương thơm", en: "SIGNATURE 60 min｜Moisture · pores · aroma" }, n: { ja: "アクアヴェール 集中保湿フェイシャル", vi: "Cấp ẩm chuyên sâu Aqua Veil", en: "Aqua Veil Moisture Facial" }, en2: "Aqua Veil Moisture Facial", d: { ja: "Wクレンジング・美容液・集中保湿マスク", vi: "Làm sạch 2 bước · tinh chất · mặt nạ cấp ẩm chuyên sâu", en: "Double cleanse · serum · intensive hydrating mask" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・美容液による保湿ケア・うるおいマスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · dưỡng ẩm bằng tinh chất · mặt nạ cấp ẩm · hoàn thiện", en: "Scope skin check · double cleanse · steam · serum hydration · hydrating mask · finishing care" }, pain: { ja: "洗顔のあと、すぐにつっぱる。夕方は頬がカサつく。", vi: "Rửa mặt xong là căng rít, đến chiều thì má khô ráp.", en: "Tight right after washing, flaky cheeks by evening." }, key: { ja: ["Wクレンジング", "美容液", "うるおいマスク"], vi: ["Làm sạch 2 bước", "Tinh chất", "Mặt nạ cấp ẩm"], en: ["Double cleanse", "Serum", "Hydrating mask"] }, up: "B1-1", diff: { ja: "ベーシックに{up}で、クレンジングが2段階に。保湿の時間も長くなります。", vi: "Thêm {up} so với gói cơ bản: làm sạch 2 bước, cấp ẩm lâu hơn.", en: "{up} more than Pure Moist: a two-step cleanse and longer on moisture." }, why: { ja: "60分の中心は保湿。美容液のあとに、うるおいマスクを重ねます。", vi: "60 phút tập trung cấp ẩm: thoa tinh chất rồi đắp thêm mặt nạ.", en: "An hour focused on moisture: serum first, then a mask on top." }, min: 60, price: 7700, five: 33850 },
        { n: { ja: "クリスタル 毛穴クレンジングフェイシャル", vi: "Làm sạch lỗ chân lông Crystal", en: "Crystal Pore Cleanse Facial" }, en2: "Crystal Pore Cleanse", d: { ja: "スチーム・毛穴クレンジング・引き締めパック", vi: "Xông hơi · làm sạch lỗ chân lông · mặt nạ làm săn da", en: "Steam · pore cleansing · firming pack" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・毛穴の汚れや余分な皮脂の丁寧なクレンジング・肌を引き締めるパック・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · làm sạch kỹ bụi bẩn và dầu thừa trong lỗ chân lông · mặt nạ làm săn da · hoàn thiện", en: "Scope skin check · double cleanse · steam · careful cleansing of pore dirt and excess oil · firming pack · finishing care" }, pain: { ja: "ニキビができやすい。小鼻の黒ずみとテカリも、昼には気になる。", vi: "Da dễ nổi mụn, mũi có đầu đen, đến trưa lại bóng dầu.", en: "Skin that breaks out easily, blackheads on the nose, and shine by noon." }, key: { ja: ["毛穴クレンジング", "引き締めパック"], vi: ["Làm sạch lỗ chân lông", "Mặt nạ làm săn da"], en: ["Pore cleansing", "Firming pack"] }, diff: { ja: "保湿よりも毛穴を優先。蒸してから、毛穴の汚れと余分な皮脂を落とします。", vi: "Ưu tiên lỗ chân lông hơn cấp ẩm: xông hơi rồi làm sạch bụi bẩn, dầu thừa.", en: "Pores before moisture: we steam first, then cleanse away dirt and excess oil." }, why: { ja: "スチームで蒸してから、毛穴のクレンジング。仕上げは引き締めパックです。", vi: "Xông hơi trước, rồi làm sạch lỗ chân lông, cuối cùng đắp mặt nạ săn da.", en: "Steam first, then pore cleansing, then a firming pack to finish." }, min: 60, price: 8800, five: 38700 },
        { sub: { ja: "PREMIUM 90分", vi: "PREMIUM 90 phút", en: "PREMIUM 90 min" }, n: { ja: "ルミエール ハリツヤ贅沢フェイシャル", vi: "Chăm sóc da căng bóng cao cấp Lumière", en: "Lumière Premium Facial" }, en2: "Lumière Premium Facial", d: { ja: "美容液ケア・デコルテのハンドトリートメント・プレミアム保湿マスク", vi: "Tinh chất · thư giãn vùng ngực trên bằng tay · mặt nạ cao cấp", en: "Serum care · décolleté hand treatment · premium mask" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・美容液ケア・顔とデコルテのハンドトリートメント・プレミアム保湿マスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · tinh chất dưỡng · thư giãn mặt và ngực trên bằng tay · mặt nạ dưỡng ẩm cao cấp · hoàn thiện", en: "Scope skin check · double cleanse · steam · serum care · face and décolleté hand treatment · premium hydrating mask · finishing care" }, pain: { ja: "メイクをしても顔色がさえない。肌にツヤがほしい。", vi: "Trang điểm rồi mà mặt vẫn thiếu sức sống, thiếu độ bóng.", en: "Make-up on, but your face still looks flat. You want some glow." }, key: { ja: ["美容液", "手でケア：顔〜デコルテ", "プレミアム保湿マスク"], vi: ["Tinh chất", "Làm tay: mặt đến ngực trên", "Mặt nạ dưỡng ẩm cao cấp"], en: ["Serum", "Hands-on: face to décolleté", "Premium hydrating mask"] }, up: "B1-2", diff: { ja: "アクアヴェールに{up}で、顔からデコルテまで手でケア。マスクはプレミアム保湿です。", vi: "Thêm {up} so với Aqua Veil: có tay làm từ mặt xuống ngực trên, mặt nạ loại cao cấp.", en: "{up} more than Aqua Veil: hands-on care down to the décolleté, and a premium mask." }, why: { ja: "美容液と保湿マスクに、デコルテまでのハンドトリートメント。90分かけるコースです。", vi: "Tinh chất, mặt nạ dưỡng ẩm và thư giãn bằng tay đến cổ ngực, trọn 90 phút.", en: "Serum, a moisture mask and a hand treatment down to the décolleté, over 90 minutes." }, min: 90, price: 11000, five: 48400 },
        { hidden: true, sub: { ja: "準備中のメニュー", vi: "Sắp ra mắt", en: "Coming soon" }, n: { ja: "ヘッドスパ", vi: "Head spa (gội đầu thư giãn)", en: "Head spa" }, soon: true },
        { isnew: true, n: { ja: "アロマリラックス フェイス＆首肩ケア", vi: "Thư giãn hương thơm cho mặt, cổ và vai", en: "Aroma Serenity Face & Shoulder" }, en2: "Aroma Serenity Face & Shoulder", d: { ja: "アロマスチーム・顔と首肩のハンドトリートメント・シートマスク", vi: "Xông hơi tinh dầu · thư giãn mặt, cổ, vai bằng tay · mặt nạ giấy", en: "Aroma steam · face, neck and shoulder hand treatment · sheet mask" }, inc: { ja: "スコープ肌チェック・Wクレンジング・アロマスチーム・顔と首・肩のアロマハンドトリートメント・シートマスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi tinh dầu thơm · thư giãn mặt, cổ và vai bằng tay với tinh dầu · mặt nạ giấy · hoàn thiện", en: "Scope skin check · double cleanse · aroma steam · aroma hand treatment for the face, neck and shoulders · sheet mask · finishing care" }, pain: { ja: "一日中パソコンとスマホ。首と肩がこわばって、顔まで疲れて見える。", vi: "Cả ngày máy tính, điện thoại. Cổ vai cứng, mặt cũng trông mệt.", en: "All day on a computer and phone. Stiff neck and shoulders, and a tired-looking face." }, key: { ja: ["アロマスチーム", "手でケア：顔・首・肩", "シートマスク"], vi: ["Xông tinh dầu", "Làm tay: mặt, cổ, vai", "Mặt nạ giấy"], en: ["Aroma steam", "Hands-on: face, neck, shoulders", "Sheet mask"] }, diff: { ja: "顔だけで終わりません。首と肩まで、続けて手でケアします。", vi: "Không chỉ làm mặt: tay làm liền xuống cổ và vai.", en: "It doesn’t stop at your face. We carry on by hand to your neck and shoulders." }, why: { ja: "アロマの香りの中で、顔・首・肩を続けてお手入れ。仕事帰りの60分に。", vi: "Trong hương tinh dầu, làm liền mặt, cổ và vai. Hợp để ghé sau giờ làm.", en: "Face, neck and shoulders in one go, with aroma. An easy hour after work." }, min: 60, price: 8000, five: 35200 },
        { sub: { ja: "PRESTIGE 120分", vi: "PRESTIGE 120 phút", en: "PRESTIGE 120 min" }, isnew: true, n: { ja: "プレステージ 毛穴＆アロマ トータルフェイシャル", vi: "Chăm sóc toàn diện: lỗ chân lông và hương thơm", en: "Prestige Pore & Aroma Ritual" }, en2: "Prestige Pore & Aroma Ritual", d: { ja: "毛穴クレンジング・アロマ・顔から肩までのトータルケア", vi: "Làm sạch lỗ chân lông · hương thơm · chăm sóc từ mặt đến vai", en: "Pore cleansing · aroma · face-to-shoulder care" }, inc: { ja: "スコープ肌チェック・Wクレンジング・アロマスチーム・毛穴の汚れや余分な皮脂の丁寧なクレンジング・美容液ケア・顔・デコルテ・肩のハンドトリートメント・クールダウン保湿パック・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi tinh dầu · làm sạch kỹ bụi bẩn và dầu thừa trong lỗ chân lông · tinh chất dưỡng · thư giãn mặt, ngực trên và vai bằng tay · mặt nạ làm mát, dưỡng ẩm · hoàn thiện", en: "Scope skin check · double cleanse · aroma steam · careful cleansing of pore dirt and excess oil · serum care · face, décolleté and shoulder hand treatment · cooling hydrating pack · finishing care" }, pain: { ja: "毛穴も気になるし、ゆっくり休みたい。", vi: "Vừa ngại lỗ chân lông, vừa muốn nghỉ ngơi cho đã.", en: "Your pores bother you, but you also just want to rest." }, key: { ja: ["アロマスチーム", "毛穴クレンジング", "手でケア：顔〜肩", "クールダウンパック"], vi: ["Xông tinh dầu", "Làm sạch lỗ chân lông", "Làm tay: mặt đến vai", "Mặt nạ làm mát"], en: ["Aroma steam", "Pore cleansing", "Hands-on: face to shoulders", "Cooling pack"] }, diff: { ja: "毛穴の「クリスタル」と、香りの「アロマリラックス」。どちらも受けたい方の120分です。", vi: "Vừa muốn làm lỗ chân lông như Crystal, vừa muốn thư giãn như Aroma: gộp lại trong 120 phút.", en: "Want the pore care of Crystal and the aroma of Serenity? This is both, in 120 minutes." }, why: { ja: "毛穴クレンジングと、肩までのハンドトリートメント。2つを1回で受けられます。", vi: "Làm sạch lỗ chân lông và thư giãn đến vai, gộp trong một lần đến.", en: "Pore cleansing and a hand treatment down to the shoulders, in a single visit." }, min: 120, price: 16000 }
      ]
    },
    {
      // Liệu trình cao cấp (giám đốc 2/12: tên sang, giá chỉ báo tại quán sau buổi soi da miễn phí). 21/12: đổi tên sang "リチュアル", thêm B2-9, B2-10 ở CUỐI.
      // 21/12 khuya (giám đốc: "giá tại quán nghe mập mờ… thay đổi và add giá"): MỌI B2 có giá cố định (giám đốc duyệt 21/12/2026):
      //   Bản 2 (giám đốc: "giá đồng bộ 13200 không tạo khác biệt, cần thêm vài giá rẻ hơn"): 90 phút theo số bước/mỹ phẩm
//   保湿 ¥11,550 · 毛穴 ¥12,650 · くすみ・角質 ¥13,750 · キメ ¥14,850; nam ¥13,200 (= B2-4 + ¥550); 120 phút: Royal (mặt–cổ ngực) ¥18,700,
//   Bridal (mặt, cổ ngực, lưng) ¥20,900; Signature 150 phút ¥24,200; B2-6 cổ–ngực–lưng 60 phút ¥7,700 (ChatGPT-02: = 2 món 30 phút cộng lại).
      //   Bản 3 (giám đốc 21/12: "gói mà giá mỗi lần không rẻ hơn thì khách thấy bị lừa… bỏ thừa thãi… cấm ghi chú kiểu AI"): bỏ B2-11/12 (30 phút), B5 tùy chọn;
      //   B2 KHÔNG có 5回 (gói > ¥50,000) – làm nhiều lần thì dùng Privé. B2-5 đổi tên グレース (tránh trùng ロイヤル・プリヴェ). Ghi chú web = dòng ※ ngắn.
      //   ChatGPT YUME-B2PRICE-01: giữ nguyên các mức giá; 150 phút nhận khách cuối 19:00 (kết thúc 21:30, còn thời gian thanh toán, dọn phòng).
//   B2-7 từ "chương trình" mơ hồ → liệu trình cô dâu 120 phút cụ thể. view xếp theo nhóm (vấn đề da → cơ thể/nam → 120–150 phút); mã giữ nguyên.
      // Không viết マッサージ/massage (あはき法), không 治療/改善/美白/リフトアップ/アンチエイジング, không hứa kết quả. Gói > ¥50,000 dùng giấy tờ 特商法 (docs/hop-dong/).
      id: "special", no: "B2", en: "PREMIUM RITUAL COLLECTION", time: true, view: [0, 2, 3, 8, 9, 5, 7, 4, 6, 1],
      t: { ja: "プレミアムリチュアル・コレクション", vi: "Liệu trình chuyên sâu cao cấp", en: "Premium ritual collection" },
      note: { ja: "※初回は無料のスコープ肌チェックから。150分コースの最終受付は19:00です。\n※続けて通う方は「B3 プリヴェ」（12％OFF）をどうぞ。\n※医療機器を使う施術は行いません。赤く腫れて痛むニキビは、先に皮膚科へご相談ください。\n※医療行為ではありません。感じ方には個人差があります。", vi: "※ Lần đầu bắt đầu bằng soi da miễn phí. Liệu trình 150 phút nhận khách cuối lúc 19:00.\n※ Muốn làm đều đặn: chọn B3 Privé (giảm 12%).\n※ Không dùng thiết bị y tế. Mụn đang sưng đỏ, đau: nên khám da liễu (皮膚科) trước.\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.", en: "* First visits start with a free scope skin check. Last booking for the 150-min course is 19:00.\n* Coming regularly? B3 Privé is 12% off.\n* No medical devices are used. If acne is red, swollen and sore, please see a dermatologist first.\n* Not a medical treatment; results feel different for everyone." },
      items: [
        { sub: { ja: "FIRST STEP｜無料スコープ肌チェック", vi: "BƯỚC ĐẦU｜Soi da miễn phí", en: "FIRST STEP｜Free scope skin check" }, n: { ja: "スコープ肌チェック＆カウンセリング", vi: "Soi da trực tiếp + tư vấn", en: "Scope skin check & counselling" }, d: { ja: "肌の状態を画面で一緒に確認し、お手入れとコースをご提案します", vi: "Cùng xem da trên màn hình, tiệm gợi ý cách chăm sóc và liệu trình", en: "We look at your skin on screen together and suggest care and a course" }, min: 20, free: true },
        { n: { ja: "Yume シグネチャー・リチュアル", vi: "Liệu trình đặc trưng của Yume", en: "Yume Signature Ritual" }, en2: "Yume Signature Ritual", d: { ja: "当店の最上位・顔からデコルテ・背中まで・特別な日の前に", vi: "Cao cấp nhất của Yume · mặt, cổ ngực, lưng · trước ngày quan trọng", en: "Our top course · face, décolleté and back · before a big day" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・毛穴クレンジング・角質ケア・美容液ケア・顔〜デコルテ・背中のハンドトリートメント・プレミアム保湿マスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · làm sạch lỗ chân lông · chăm sóc lớp sừng · serum · thư giãn bằng tay vùng mặt, cổ ngực, lưng · mặt nạ dưỡng ẩm cao cấp · hoàn thiện", en: "Scope skin check · double cleanse · steam · pore cleansing · exfoliating care · serum care · hand treatment for face, décolleté and back · premium moisture mask · finish" }, pain: { ja: "大切な日が近い。顔だけでなく、首もとや背中も見られる。", vi: "Sắp đến ngày quan trọng. Không chỉ mặt, cổ và lưng cũng được nhìn thấy.", en: "A big day is close, and your neck and back will show too." }, key: { ja: ["毛穴クレンジング", "角質ケア", "手でケア：顔・デコルテ・背中", "プレミアム保湿マスク"], vi: ["Làm sạch lỗ chân lông", "Chăm lớp sừng", "Làm tay: mặt, ngực trên, lưng", "Mặt nạ dưỡng ẩm cao cấp"], en: ["Pore cleansing", "Exfoliating care", "Hands-on: face, décolleté, back", "Premium moisture mask"] }, diff: { ja: "当店でいちばん長い150分。毛穴のケアと背中のケアが両方入るのは、このコースだけです。", vi: "Dài nhất tiệm, 150 phút. Chỉ gói này có cả phần lỗ chân lông lẫn phần lưng.", en: "Our longest course at 150 minutes, and the only one with both pore care and back care." }, why: { ja: "毛穴、角質、保湿、背中まで1回で。当店でいちばん長い150分のコースです。", vi: "Lỗ chân lông, lớp sừng, cấp ẩm đến cả lưng trong một lần. Dài nhất của tiệm: 150 phút.", en: "Pores, exfoliating care, moisture and your back in one visit. Our longest course at 150 minutes." }, min: 150, price: 24200 },
        { sub: { ja: "CONCERN 90分｜お悩みで選ぶ4つのリチュアル", vi: "THEO VẤN ĐỀ DA 90 phút｜4 liệu trình", en: "BY CONCERN 90 min｜Four rituals" }, n: { ja: "プラチナ・ハイドレーション", vi: "Cấp ẩm chuyên sâu Platinum", en: "Platinum Hydration" }, en2: "Platinum Hydration", d: { ja: "乾燥・つっぱり・うるおい", vi: "Da khô · căng rít · cấp ẩm", en: "Dryness · tightness · moisture" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・美容液ケア・保湿パックを重ねる集中保湿・顔と首のハンドトリートメント・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · serum · đắp nhiều lớp mặt nạ dưỡng ẩm · thư giãn bằng tay vùng mặt và cổ · hoàn thiện", en: "Scope skin check · double cleanse · steam · serum care · layered moisture masks · hand treatment for face and neck · finish" }, pain: { ja: "化粧水をつけてもすぐ乾く。エアコンの部屋で頬がつっぱる。", vi: "Thoa nước hoa hồng xong lại khô. Ngồi phòng máy lạnh là má căng rít.", en: "Toner dries up in minutes. Your cheeks feel tight in air-conditioned rooms." }, key: { ja: ["美容液", "保湿パックを重ねる", "手でケア：顔・首"], vi: ["Tinh chất", "Đắp nhiều lớp mặt nạ", "Làm tay: mặt và cổ"], en: ["Serum", "Layered moisture masks", "Hands-on: face and neck"] }, up: "B1-2", diff: { ja: "アクアヴェールに{up}で、保湿パックを重ねて使い、顔と首も手でケアします。", vi: "Thêm {up} so với Aqua Veil: mặt nạ đắp nhiều lớp, có tay làm mặt và cổ.", en: "{up} more than Aqua Veil: layered masks, plus hands-on care for face and neck." }, why: { ja: "保湿パックを1枚で終わらせず、重ねて使う90分です。", vi: "Không đắp một lớp rồi thôi: mặt nạ dưỡng ẩm được đắp nhiều lớp trong 90 phút.", en: "Not just one mask: we layer them through a 90-minute session." }, min: 90, price: 11550 },
        { n: { ja: "ダイヤモンド・ポアクリア", vi: "Làm sạch lỗ chân lông Diamond", en: "Diamond Pore Clear" }, en2: "Diamond Pore Clear", d: { ja: "毛穴の黒ずみ・皮脂・ざらつき", vi: "Lỗ chân lông sẫm màu · dầu nhờn · da sần", en: "Dark pores · excess oil · rough feel" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・時間をかけた毛穴クレンジング・引き締めパック・保湿・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · làm sạch lỗ chân lông kỹ · mặt nạ se khít · dưỡng ẩm · hoàn thiện", en: "Scope skin check · double cleanse · steam · thorough pore cleansing · tightening pack · moisture · finish" }, pain: { ja: "ニキビも、小鼻の黒ずみも気になる。洗ってもザラつきが残る。", vi: "Hay nổi mụn, mũi nhiều đầu đen, rửa mặt xong sờ vẫn sần.", en: "Breakouts and blackheads, and skin that still feels rough after washing." }, key: { ja: ["長めの毛穴クレンジング", "引き締めパック", "保湿"], vi: ["Làm sạch lỗ chân lông lâu hơn", "Mặt nạ se khít", "Dưỡng ẩm"], en: ["Longer pore cleansing", "Tightening pack", "Moisture"] }, up: "B1-3", diff: { ja: "クリスタルに{up}で、毛穴クレンジングの時間が長くなり、仕上げに保湿も入ります。", vi: "Thêm {up} so với Crystal: làm sạch lỗ chân lông kỹ hơn, cuối buổi có dưỡng ẩm.", en: "{up} more than Crystal: more time on your pores, with moisture to finish." }, why: { ja: "スチームのあと、毛穴クレンジングに長めの時間をとります。最後は保湿まで。", vi: "Xông hơi xong, dành nhiều thời gian hơn cho lỗ chân lông. Cuối buổi có dưỡng ẩm.", en: "After the steam we take longer over your pores, and finish with moisture." }, min: 90, price: 12650 },
        { sub: { ja: "SPECIAL 120〜150分｜特別な日の前に", vi: "ĐẶC BIỆT 120–150 phút｜Trước ngày quan trọng", en: "SPECIAL 120–150 min｜Before a big day" }, n: { ja: "グレース・ハリツヤリチュアル", vi: "Liệu trình căng bóng Grace", en: "Grace Firm & Glow Ritual" }, en2: "Grace Firm & Glow", d: { ja: "ハリ・ツヤ・デコルテまで", vi: "Căng mịn · bóng khỏe · đến cổ ngực", en: "Firmness · glow · down to the décolleté" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・美容液ケア・顔〜デコルテのハンドトリートメント・デコルテパック・プレミアム保湿マスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · serum · thư giãn bằng tay từ mặt đến cổ ngực · mặt nạ vùng cổ ngực · mặt nạ dưỡng ẩm cao cấp · hoàn thiện", en: "Scope skin check · double cleanse · steam · serum care · hand treatment from face to décolleté · décolleté pack · premium moisture mask · finish" }, pain: { ja: "鏡を見ると疲れた顔。頬のハリやツヤが前と違う。", vi: "Soi gương thấy mặt mệt, má không còn căng bóng như trước.", en: "You look tired in the mirror, and your cheeks have lost some bounce and glow." }, key: { ja: ["美容液", "手でケア：顔〜デコルテ", "デコルテパック", "プレミアム保湿マスク"], vi: ["Tinh chất", "Làm tay: mặt đến ngực trên", "Mặt nạ cho ngực trên", "Mặt nạ dưỡng ẩm cao cấp"], en: ["Serum", "Hands-on: face to décolleté", "Décolleté pack", "Premium moisture mask"] }, up: "B1-4", diff: { ja: "ルミエールに{up}で、デコルテにもパック。120分かけてお手入れします。", vi: "Thêm {up} so với Lumière: mặt nạ riêng cho vùng ngực trên, trọn 120 phút.", en: "{up} more than Lumière: a pack for the décolleté too, over a full 120 minutes." }, why: { ja: "美容液、デコルテパック、保湿マスク。顔からデコルテまで120分です。", vi: "Tinh chất, mặt nạ cổ ngực, mặt nạ dưỡng ẩm: từ mặt đến cổ ngực trong 120 phút.", en: "Serum, décolleté pack and moisture mask, from face to décolleté over 120 minutes." }, min: 120, price: 18700 },
        { sub: { ja: "BODY・FOR MEN", vi: "CƠ THỂ · NAM GIỚI", en: "BODY · FOR MEN" }, n: { ja: "シルク・デコルテ＆バック", vi: "Chăm sóc cổ, ngực trên và lưng", en: "Silk Décolleté & Back" }, en2: "Silk Décolleté & Back", d: { ja: "首・デコルテ・背中", vi: "Cổ · ngực trên · lưng", en: "Neck · décolleté · back" }, inc: { ja: "首・デコルテ・背中のクレンジング・角質ケア・保湿パック・ハンドトリートメント・お仕上げ", vi: "Làm sạch, chăm sóc lớp sừng, mặt nạ dưỡng ẩm và thư giãn bằng tay vùng cổ, ngực trên, lưng · hoàn thiện", en: "Cleansing, exfoliating care, moisture pack and hand treatment for neck, décolleté and back · finish" }, pain: { ja: "背中とデコルテは、自分では手が届かない。", vi: "Lưng và ngực trên, tự mình với không tới.", en: "You can't reach your own back and décolleté." }, key: { ja: ["首・デコルテ・背中", "角質ケア", "保湿パック", "手でケア"], vi: ["Cổ, ngực trên, lưng", "Chăm lớp sừng", "Mặt nạ dưỡng ẩm", "Làm tay"], en: ["Neck, décolleté, back", "Exfoliating care", "Moisture pack", "Hands-on care"] }, diff: { ja: "顔のケアは入りません。首・デコルテ・背中だけに60分使います。", vi: "Gói này không làm mặt. Cả 60 phút dành cho cổ, ngực trên và lưng.", en: "No face care in this one. All 60 minutes go to your neck, décolleté and back." }, why: { ja: "首・デコルテ・背中だけに60分。背中の開いた服やドレスの前に。", vi: "60 phút chỉ dành cho cổ, ngực trên và lưng. Hợp trước khi mặc váy, áo hở lưng.", en: "60 minutes just for the neck, décolleté and back. Good before an open-back outfit." }, min: 60, price: 7700 },
        { n: { ja: "ブライダル・グロウリチュアル", vi: "Liệu trình cô dâu Bridal Glow", en: "Bridal Glow Ritual" }, en2: "Bridal Glow Ritual", d: { ja: "挙式・前撮りの前に・顔・デコルテ・背中", vi: "Trước lễ cưới, chụp ảnh cưới · mặt, cổ ngực, lưng", en: "Before the wedding or photo shoot · face, décolleté, back" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・角質ケア・顔とデコルテ・背中のクレンジングと保湿パック・ハンドトリートメント・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · chăm sóc lớp sừng · làm sạch và đắp mặt nạ dưỡng ẩm vùng mặt, cổ ngực, lưng · thư giãn bằng tay · hoàn thiện", en: "Scope skin check · double cleanse · steam · exfoliating care · cleansing and moisture packs for face, décolleté and back · hand treatment · finish" }, pain: { ja: "挙式や前撮りでは、顔も背中も写真に残る。", vi: "Ngày cưới, ngày chụp ảnh: mặt và lưng đều lên hình.", en: "Your face and your back will both be in the wedding photos." }, key: { ja: ["角質ケア", "保湿パック：顔・デコルテ・背中", "手でケア"], vi: ["Chăm lớp sừng", "Mặt nạ: mặt, ngực trên, lưng", "Làm tay"], en: ["Exfoliating care", "Packs: face, décolleté, back", "Hands-on care"] }, diff: { ja: "ドレスから見えるところを、顔から背中まで一度に。1〜2か月前からがおすすめです。", vi: "Làm một lượt những chỗ váy cưới để lộ, từ mặt đến lưng. Nên bắt đầu trước 1–2 tháng.", en: "Everything the dress shows, from your face to your back. Best started 1–2 months ahead." }, why: { ja: "ドレスから見える顔・デコルテ・背中をまとめて。1〜2か月前からがおすすめです。", vi: "Chăm mặt, cổ ngực, lưng, những chỗ váy cưới để lộ. Nên bắt đầu trước 1–2 tháng.", en: "Face, décolleté and back: everything the dress shows. Best started 1–2 months ahead." }, min: 120, price: 20900 },
        { n: { ja: "ジェントルマン・プレミアムフェイシャル", vi: "Chăm sóc da cao cấp cho nam", en: "Gentleman Premium Facial" }, en2: "Gentleman Premium Facial", d: { ja: "皮脂・毛穴・ヒゲ剃り後の乾燥", vi: "Dầu nhờn · lỗ chân lông · khô da sau cạo râu", en: "Oil · pores · dryness after shaving" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・毛穴クレンジング・引き締めパック・保湿・首肩のハンドトリートメント・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · làm sạch lỗ chân lông · mặt nạ se khít · dưỡng ẩm · thư giãn bằng tay vùng cổ vai · hoàn thiện", en: "Scope skin check · double cleanse · steam · pore cleansing · tightening pack · moisture · neck and shoulder hand treatment · finish" }, pain: { ja: "昼には顔がテカる。ヒゲ剃りのあとはカサつく。", vi: "Đến trưa mặt đã bóng dầu, cạo râu xong lại khô.", en: "Shiny by noon, dry after shaving." }, key: { ja: ["毛穴クレンジング", "引き締めパック", "保湿", "手でケア：首・肩"], vi: ["Làm sạch lỗ chân lông", "Mặt nạ se khít", "Dưỡng ẩm", "Làm tay: cổ, vai"], en: ["Pore cleansing", "Tightening pack", "Moisture", "Hands-on: neck, shoulders"] }, up: "B4-2", diff: { ja: "メンズの毛穴60分（B4-2）に{up}で、保湿と、首・肩の手のケアも入ります。", vi: "Thêm {up} so với gói lỗ chân lông cho nam (B4-2): có dưỡng ẩm và làm tay cổ vai.", en: "{up} more than the men’s pore course (B4-2): moisture, and hands-on neck and shoulder care." }, why: { ja: "毛穴と保湿に、首肩のハンドトリートメントつき。メンズでいちばん長い90分です。", vi: "Làm sạch lỗ chân lông, cấp ẩm, thêm thư giãn cổ vai. 90 phút, dài nhất trong menu nam.", en: "Pore cleansing and moisture, plus a neck and shoulder hand treatment. Our longest men's course, 90 minutes." }, min: 90, price: 13200 },
        { isnew: true, n: { ja: "ルミナス・ブライトリチュアル", vi: "Liệu trình cho làn da rạng rỡ", en: "Luminous Bright Ritual" }, en2: "Luminous Bright Ritual", d: { ja: "古い角質・乾燥によるくすみ・うるおい", vi: "Tế bào sừng cũ · da xỉn do khô · cấp ẩm", en: "Dead skin cells · dullness from dryness · moisture" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・角質ケア・美容液ケア・集中保湿マスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · chăm sóc lớp sừng · serum · mặt nạ dưỡng ẩm chuyên sâu · hoàn thiện", en: "Scope check · double cleanse · steam · exfoliating care · serum care · intensive moisture mask · finish" }, pain: { ja: "顔色がくすんで見える。肌がごわついて、化粧のりがよくない。", vi: "Da trông xỉn, sờ thấy sần cứng, trang điểm không ăn phấn.", en: "Skin looks dull and feels rough, and make-up won't sit well." }, key: { ja: ["角質ケア", "美容液", "集中保湿マスク"], vi: ["Chăm lớp sừng", "Tinh chất", "Mặt nạ dưỡng ẩm chuyên sâu"], en: ["Exfoliating care", "Serum", "Intensive moisture mask"] }, diff: { ja: "保湿だけのコースとの違いは、先に角質のお手入れをすること。美容液とマスクはそのあとです。", vi: "Khác các gói cấp ẩm ở chỗ chăm lớp sừng cũ trước, rồi mới tới tinh chất và mặt nạ.", en: "Unlike the moisture courses, exfoliating care comes first. Serum and mask follow." }, why: { ja: "古い角質のお手入れをしてから、美容液と集中保湿マスクを重ねます。", vi: "Chăm lớp sừng cũ trước, rồi mới thoa tinh chất và đắp mặt nạ cấp ẩm.", en: "Exfoliating care comes first, then serum and an intensive moisture mask." }, min: 90, price: 13750 },
        { isnew: true, n: { ja: "クリアテクスチャー・リチュアル", vi: "Liệu trình chăm sóc bề mặt da", en: "Clear Texture Ritual" }, en2: "Clear Texture Ritual", d: { ja: "キメ・ザラつき・ニキビ跡が気になる肌", vi: "Bề mặt da · da sần · vết sau mụn", en: "Texture · roughness · post-blemish marks" }, inc: { ja: "スコープ肌チェック・Wクレンジング・角質ケア・美容液ケア・集中保湿マスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · chăm sóc lớp sừng · serum · mặt nạ dưỡng ẩm chuyên sâu · hoàn thiện", en: "Scope check · double cleanse · exfoliating care · serum care · intensive moisture mask · finish" }, pain: { ja: "ニキビ跡やザラつき。頬を触るたびに気になる。", vi: "Vết sau mụn, da sần: chạm vào má là thấy.", en: "Post-blemish marks and roughness you notice whenever you touch your cheeks." }, key: { ja: ["スチームなし", "角質ケア", "美容液", "集中保湿マスク"], vi: ["Không xông hơi", "Chăm lớp sừng", "Tinh chất", "Mặt nạ dưỡng ẩm chuyên sâu"], en: ["No steam", "Exfoliating care", "Serum", "Intensive moisture mask"] }, diff: { ja: "スチームは使いません。角質ケアと保湿でキメを整えるコースで、ニキビ跡を消すものではありません。", vi: "Không xông hơi. Gói này chăm lớp sừng và cấp ẩm cho bề mặt da, không xóa được vết sau mụn.", en: "No steam. It cares for skin texture with exfoliating care and moisture. It does not remove blemish marks." }, why: { ja: "角質ケアと保湿でキメを整えるコースです。できないことは、先にそうお伝えします。", vi: "Chăm lớp sừng và cấp ẩm cho bề mặt da. Điều gì không làm được, tiệm nói trước.", en: "Exfoliating care and moisture for skin texture. If something is beyond what we can do, we tell you first." }, min: 90, price: 14850 }
      ]
    },
    {
      // ---- B3 Yume プリヴェ (giám đốc 21/12/2026 chốt 3 mức giá: ¥99,000 / ¥176,000 / ¥258,000, chăm sóc da 3–6 tháng).
      // 3 mức giá giữ nguyên; thành phần cố định, giảm khoảng 12% so với tổng giá lẻ. Không hứa ưu tiên giờ; đặt trước nhiều buổi theo lịch trống.
      //   Crystal 9 lần: B2-3 ×5 + B2-4 ×2 + B2-10 ×2 = ¥112,750. Platinum 11 lần: B2-5 ×9 + B1-7 ×2 = ¥200,300. Royal 13 lần: B2-2 ×8 + B2-7 ×3 + B2-5 ×2 = ¥293,700.
      // Chỉ nhận tiền mặt / chuyển khoản; chỉ bán khi 概要書面・契約書面 đã cập nhật.
      id: "program", no: "B3", en: "YUME PRIVÉ PROGRAM", time: false,
      t: { ja: "Yume プリヴェ（3〜6か月の集中プログラム）", vi: "Yume Privé (chương trình tập trung 3–6 tháng)", en: "Yume Privé (3–6 month intensive programs)" },
      lead: { ja: "乾燥、毛穴、ハリ不足。気になることがいくつもあって、どのコースを何回受ければいいか決めきれない方へ。\nメニューと回数を組み合わせた3〜6か月のプログラムです。毎回スコープで肌を見て、順番はその日の状態に合わせてご相談します。", vi: "Da khô, lỗ chân lông, thiếu độ căng: lo nhiều thứ cùng lúc nên chưa biết chọn liệu trình nào, làm mấy lần.\nPrivé xếp sẵn liệu trình và số lần trong 3–6 tháng. Lần nào cũng soi da, thứ tự các buổi tùy tình trạng da hôm đó.", en: "Dry skin, pores, lost firmness: when several things bother you at once, it's hard to know which course to book and how often.\nPrivé sets the courses and the number of visits for 3–6 months. We check your skin on the scope every time and plan the order around it." },
      note: { ja: "※有効期間内に全回をご利用ください（ご本人様のみ・1日1回）。順番は肌の状態に合わせてご相談します。\n※ご予約の空き状況に応じて、複数回分の事前予約も可能です。\n※安心ステップ払い：ご契約時に35％、3回目のご利用後、4回目の前までに残りの65％。4回目の前までにおやめになる場合は、解約手数料なしでご利用分のみご精算します。\n※お支払いは現金・銀行振込のみです。特定商取引法にもとづく書面をお渡しします（クーリング・オフ・中途解約ができます）。\n※医療行為ではありません。感じ方には個人差があります。", vi: "※ Dùng hết các lần trong thời hạn (chỉ người ký, mỗi ngày 1 lần). Thứ tự các buổi tùy tình trạng da, tiệm trao đổi cùng bạn.\n※ Có thể đặt trước nhiều buổi một lúc, tùy lịch còn trống.\n※ Trả 2 bước: 35% khi ký, 65% sau lần thứ 3 (trước lần thứ 4). Dừng trước lần thứ 4 thì không mất phí hủy, chỉ tính các lần đã dùng.\n※ Chỉ nhận tiền mặt hoặc chuyển khoản. Có hợp đồng giấy đúng luật Nhật (được cooling-off và hủy giữa chừng).\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.", en: "* Use all visits within the term (holder only, once a day). We plan the order with you based on your skin.\n* You can book several visits ahead, subject to availability.\n* Two-step payment: 35% when you sign, 65% after your 3rd visit (before the 4th). Stop before the 4th visit and there is no cancellation fee; you pay only for visits used.\n* Cash or bank transfer only. Written terms under the Specified Commercial Transactions Act (cooling-off and mid-term cancellation apply).\n* Not a medical treatment; results feel different for everyone." },
      items: [
        { isnew: true, n: { ja: "クリスタル・プリヴェ（3か月）", vi: "Chương trình chăm sóc Crystal (3 tháng)", en: "Crystal Privé (3 months)" }, en2: "Crystal Privé", d: { ja: "3か月・全9回｜単品合計 ¥112,750｜12％OFF", vi: "3 tháng · 9 lần｜Tổng giá lẻ ¥112,750｜giảm 12%", en: "3 months · 9 visits｜¥112,750 if booked singly｜12% off" }, tag: { ja: "乾燥・毛穴・ザラつきが気になる方に", vi: "Da khô · lỗ chân lông · da sần", en: "Dryness · pores · roughness" }, pain: { ja: "夕方になると頬がつっぱる。小鼻の黒ずみも、触ったときのザラつきも気になる。", vi: "Chiều là má căng rít. Mũi có đầu đen, sờ da lại thấy sần.", en: "Your cheeks feel tight by evening. There are blackheads on your nose, and your skin feels rough to the touch." },
          steps: [{ x: 5, ref: "B2-3", t: { ja: "保湿パックを重ねて、乾いた肌にうるおいを。", vi: "Đắp nhiều lớp mặt nạ, cấp ẩm cho da khô.", en: "Layered moisture masks for dry skin." } },
            { x: 2, ref: "B2-4", t: { ja: "毛穴の汚れと余分な皮脂を、時間をかけてクレンジング。", vi: "Làm sạch kỹ bụi bẩn, dầu thừa trong lỗ chân lông.", en: "Pore dirt and excess oil, cleansed away with time to spare." } },
            { x: 2, ref: "B2-10", t: { ja: "角質ケアと保湿で、ザラつきのお手入れを。", vi: "Chăm lớp sừng và cấp ẩm cho vùng da sần.", en: "Exfoliating care and moisture for rough areas." } }],
          why: { ja: "どれから始めるか迷わなくていい。半分以上を保湿にあてて、毛穴と角質のケアを間に入れています。", vi: "Khỏi phải nghĩ nên bắt đầu từ đâu. Hơn nửa số buổi là cấp ẩm, xen giữa là chăm lỗ chân lông và lớp sừng.", en: "No need to decide where to start. More than half the visits are for moisture, with pore and exfoliating care in between." }, trial: "B2-3", price: 99000 },
        { isnew: true, n: { ja: "プラチナ・プリヴェ（4か月）", vi: "Chương trình chăm sóc Platinum (4 tháng)", en: "Platinum Privé (4 months)" }, en2: "Platinum Privé", d: { ja: "4か月・全11回｜単品合計 ¥200,300｜12％OFF", vi: "4 tháng · 11 lần｜Tổng giá lẻ ¥200,300｜giảm 12%", en: "4 months · 11 visits｜¥200,300 if booked singly｜12% off" }, tag: { ja: "ハリ・ツヤ不足が気になる方に", vi: "Da thiếu căng, thiếu bóng", en: "Firmness · glow" }, pain: { ja: "鏡を見ると、頬のハリやツヤが前と違う。家ではつい、お手入れを後回しにしてしまう。", vi: "Soi gương thấy má không còn căng bóng như trước. Ở nhà thì cứ hay bỏ qua việc chăm da.", en: "Your cheeks have lost some bounce and glow, and skincare at home keeps getting put off." },
          steps: [{ x: 9, ref: "B2-5", t: { ja: "美容液、デコルテパック、保湿マスク。顔からデコルテまで。", vi: "Tinh chất, mặt nạ cổ ngực, mặt nạ dưỡng ẩm, từ mặt đến cổ ngực.", en: "Serum, décolleté pack and moisture mask, from face to décolleté." } },
            { x: 2, ref: "B1-7", t: { ja: "毛穴クレンジングと、アロマの香りの中で肩までのお手入れ。", vi: "Làm sạch lỗ chân lông, thư giãn đến vai trong hương tinh dầu.", en: "Pore cleansing, then an aroma hand treatment down to the shoulders." } }],
          why: { ja: "毎回120分、月2〜3回。先の予約も入れておけるので、お手入れの時間を後回しにしません。", vi: "Mỗi lần 120 phút, tháng 2–3 lần. Đặt sẵn lịch các buổi sau nên việc chăm da không bị dời lại.", en: "120 minutes, 2–3 times a month. Book the next visits ahead so your skin time doesn't get pushed back." }, trial: "B2-5", price: 176000 },
        { isnew: true, n: { ja: "ロイヤル・プリヴェ（6か月）", vi: "Chương trình chăm sóc đặc quyền Royal (6 tháng)", en: "Royal Privé (6 months)" }, en2: "Royal Privé", d: { ja: "6か月・全13回｜単品合計 ¥293,700｜12％OFF", vi: "6 tháng · 13 lần｜Tổng giá lẻ ¥293,700｜giảm 12%", en: "6 months · 13 visits｜¥293,700 if booked singly｜12% off" }, tag: { ja: "挙式・大切な日を控えた方に", vi: "Sắp cưới, sắp có ngày quan trọng", en: "Weddings · big days" }, pain: { ja: "挙式の日が決まった。ドレスから見えるデコルテや背中まで、自分では手が回らない。", vi: "Đã chốt ngày cưới. Cổ ngực và lưng lộ ra khi mặc váy mà tự mình không chăm hết được.", en: "The wedding date is set. Your décolleté and back will show in the dress, and you can't look after them alone." },
          steps: [{ x: 8, ref: "B2-2", t: { ja: "顔・デコルテ・背中を1回で。毛穴、角質、保湿まで。", vi: "Mặt, cổ ngực, lưng trong một lần: lỗ chân lông, lớp sừng, cấp ẩm.", en: "Face, décolleté and back in one visit: pores, exfoliating care, moisture." } },
            { x: 3, ref: "B2-7", t: { ja: "ドレスから見えるところを中心に、角質ケアと保湿パック。", vi: "Tập trung những chỗ váy để lộ: chăm lớp sừng và mặt nạ dưỡng ẩm.", en: "Exfoliating care and moisture packs for what the dress shows." } },
            { x: 2, ref: "B2-5", t: { ja: "顔からデコルテまで、ハリ・ツヤのお手入れ。", vi: "Chăm độ căng bóng từ mặt đến cổ ngực.", en: "Firm & glow care from face to décolleté." } }],
          why: { ja: "大切な日から逆算して、13回の日程を一緒に決めます。顔も背中も、通うのは1か所で済みます。", vi: "Tính ngược từ ngày quan trọng để cùng xếp lịch 13 buổi. Mặt và lưng làm chung một nơi.", en: "We count back from your big day and plan all 13 visits together. Face and back, all in one place." }, trial: "B2-2", price: 258000 }
      ]
    },
    {
      // ---- B4 メンズフェイシャル (giám đốc 21/12/2026: "phát triển thêm các menu cơ bản cho nam giới"; chữ soát với ChatGPT YUME-MEN-01).
      // Giá và bước làm: giám đốc 21/12/2026. Gói 5 lần = (giá × 0.88, làm tròn xuống ¥10) × 5 như B1.
      // Hướng chữ: 清潔感・身だしなみ・リラクゼーション. Không 肩こり解消, không hứa kết quả.
      id: "mens", no: "B4", en: "MEN'S FACIAL", time: true, course: true, courses: [["five", 4.4, 5]],
      t: { ja: "メンズフェイシャル", vi: "Chăm sóc da mặt cho nam", en: "Men's facials" },
      lead: { ja: "男性のための身だしなみフェイシャル。じっくり受けたい方はB2-8 ジェントルマンをどうぞ。", vi: "Chăm sóc da mặt gọn gàng cho nam. Muốn làm kỹ hơn, chọn B2-8 Gentleman.", en: "Grooming facials for men. For a longer session, try B2-8 Gentleman." },
      note: { ja: "※時間は目安です。初回はカウンセリングの時間が加わります。\n※5回コースは単品料金の12％OFF・6か月有効です。\n※5回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※赤く腫れて痛むニキビは、先に皮膚科へご相談ください。\n※医療行為ではありません。感じ方には個人差があります。", vi: "※ Thời gian là ước tính; lần đầu thêm thời gian tư vấn.\n※ Gói 5 lần giảm 12% so với giá lẻ, dùng trong 6 tháng.\n※ Gói 5 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Mụn đang sưng đỏ, đau: nên khám da liễu (皮膚科) trước.\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.", en: "* Times are approximate; first visits include extra counselling time.\n* 5-visit courses are 12% off the single price and valid for 6 months.\n* 5-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* If acne is red, swollen and sore, please see a dermatologist first.\n* Not a medical treatment; results feel different for everyone." },
      items: [
        { isnew: true, n: { ja: "メンズ ベーシックフェイシャル", vi: "Chăm sóc da mặt cơ bản cho nam", en: "Men's Basic Facial" }, en2: "Men's Basic Facial", d: { ja: "すっきりクレンジング・うるおい・清潔感のある印象", vi: "Làm sạch thoáng · dưỡng ẩm · vẻ ngoài sạch sẽ", en: "Fresh cleanse · hydration · a clean, groomed look" }, inc: { ja: "スコープ肌チェック・クレンジング・スチーム・化粧水と美容液による保湿ケア・うるおいパック・お仕上げ", vi: "Soi da · làm sạch · xông hơi · dưỡng ẩm bằng nước cân bằng và tinh chất · mặt nạ cấp ẩm · hoàn thiện", en: "Scope skin check · cleansing · steam · toner and serum hydration · moisture pack · finishing care" }, pain: { ja: "ヒゲ剃りのあとカサつく。手入れは何をすればいいか分からない。", vi: "Cạo râu xong da khô, chưa biết chăm thế nào.", en: "Dry after shaving, and no idea how to look after your skin." }, key: { ja: ["化粧水＋美容液", "うるおいパック"], vi: ["Nước cân bằng + tinh chất", "Mặt nạ cấp ẩm"], en: ["Toner + serum", "Moisture pack"] }, diff: { ja: "洗って、蒸して、パックまで40分。家での手入れも、その場で聞いてください。", vi: "Rửa, xông hơi, đắp mặt nạ gọn trong 40 phút. Cách chăm ở nhà cứ hỏi ngay tại chỗ.", en: "Cleanse, steam and pack in 40 minutes. Ask us about home care while you’re here." }, why: { ja: "洗顔から保湿まで40分。家でのお手入れも、その場で聞いてください。", vi: "40 phút từ rửa mặt đến cấp ẩm. Cách chăm ở nhà cứ hỏi ngay tại chỗ.", en: "Cleansing to moisture in 40 minutes. Ask us about home care while you're here." }, min: 40, price: 6050, five: 26600 },
        { isnew: true, n: { ja: "メンズ 毛穴ディープクレンジング", vi: "Làm sạch sâu lỗ chân lông cho nam", en: "Men's Deep Pore Cleansing" }, en2: "Men's Deep Pore Cleansing", d: { ja: "毛穴汚れ・余分な皮脂・すっきり感", vi: "Bụi bẩn lỗ chân lông · dầu thừa · cảm giác sạch thoáng", en: "Pore dirt · excess oil · a fresh feel" }, inc: { ja: "スコープ肌チェック・Wクレンジング・スチーム・毛穴の汚れや余分な皮脂の丁寧なクレンジング・肌を引き締めるパック・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi · làm sạch kỹ bụi bẩn và dầu thừa trong lỗ chân lông · mặt nạ làm săn da · hoàn thiện", en: "Scope skin check · double cleanse · steam · careful cleansing of pore dirt and excess oil · firming pack · finishing care" }, pain: { ja: "鼻まわりの黒ずみと、昼すぎのテカリ。", vi: "Quanh mũi sẫm màu, quá trưa là bóng dầu.", en: "Dark pores around the nose, and shine by early afternoon." }, key: { ja: ["毛穴クレンジング", "引き締めパック"], vi: ["Làm sạch lỗ chân lông", "Mặt nạ làm săn da"], en: ["Pore cleansing", "Firming pack"] }, up: "B4-1", diff: { ja: "メンズ ベーシックに{up}で、毛穴クレンジングと引き締めパック。テカリと黒ずみが気になる方に。", vi: "Thêm {up} so với gói cơ bản cho nam: làm sạch lỗ chân lông và mặt nạ săn da, hợp da bóng dầu, đầu đen.", en: "{up} more than Men’s Basic: pore cleansing and a firming pack, for shine and dark pores." }, why: { ja: "スチームのあとに、汚れと皮脂をクレンジング。仕上げは引き締めパックです。", vi: "Xông hơi rồi làm sạch bụi bẩn, dầu thừa, cuối cùng đắp mặt nạ săn da.", en: "Steam, then cleansing of dirt and oil, then a firming pack." }, min: 60, price: 9350, five: 41100 },
        { isnew: true, n: { ja: "メンズ リラックス フェイス＆首肩ケア", vi: "Thư giãn mặt, cổ và vai cho nam", en: "Men's Relaxing Face & Shoulder" }, en2: "Men's Relaxing Face & Shoulder", d: { ja: "アロマの香り・顔と首肩のハンドトリートメント・リフレッシュ", vi: "Hương thơm · thư giãn mặt, cổ, vai bằng tay · thư thái", en: "Aroma · face, neck and shoulder hand treatment · a refreshing break" }, inc: { ja: "スコープ肌チェック・Wクレンジング・アロマスチーム・顔と首・肩のアロマハンドトリートメント・シートマスク・お仕上げ", vi: "Soi da · làm sạch 2 bước · xông hơi tinh dầu thơm · thư giãn mặt, cổ và vai bằng tay với tinh dầu · mặt nạ giấy · hoàn thiện", en: "Scope skin check · double cleanse · aroma steam · aroma hand treatment for the face, neck and shoulders · sheet mask · finishing care" }, pain: { ja: "デスクワークや運転で、首と肩がこわばる。", vi: "Ngồi văn phòng, lái xe nhiều nên cổ vai cứng.", en: "Stiff neck and shoulders from desk work or driving." }, key: { ja: ["アロマスチーム", "手でケア：顔・首・肩", "シートマスク"], vi: ["Xông tinh dầu", "Làm tay: mặt, cổ, vai", "Mặt nạ giấy"], en: ["Aroma steam", "Hands-on: face, neck, shoulders", "Sheet mask"] }, diff: { ja: "毛穴よりも、首と肩。アロマスチームのあと、顔から肩まで手でケアします。", vi: "Ưu tiên cổ vai hơn lỗ chân lông: xông tinh dầu, rồi làm tay từ mặt đến vai.", en: "Neck and shoulders before pores: aroma steam, then hands-on care from face to shoulders." }, why: { ja: "顔と首肩を続けて60分。アロマスチームとシートマスクつきです。", vi: "Làm liền mặt, cổ, vai trong 60 phút, có xông tinh dầu và mặt nạ giấy.", en: "Face, neck and shoulders in one 60-minute session, with aroma steam and a sheet mask." }, min: 60, price: 8550, five: 37600 }
      ]
    },
    // ---- Chăm sóc lông, list bản 2 (giám đốc 2/12/2026 lần 2–3, docs/gia/2026-12-02-de-xuat-menu-muda-ke-v2.md).
    // Máy ánh sáng là chính (WAX tạm dừng 2/12 khuya, xem paused), nhận khách từ 12/12. Xếp theo vùng cơ thể (bỏ S/M/L), set phổ biến đặt đầu, cột 6回コース (= (giá × 0.88, làm tròn xuống ¥10) × số lần; giám đốc 21/12: bỏ gói 12 lần vì giá mỗi lần bằng gói 6 lần).
    // Mã nhóm mới light / kids / course (thay hair / hairpass) để mã dịch vụ cũ trong app nhân viên tự ẩn, không đổi nghĩa.
    // sub: tiêu đề nhóm nhỏ, hiện trước món đó. top: món hiện ở thẻ trang chủ.
    // Chữ cho khách: tên menu "ムダ毛ケア"; giám đốc 3/12: chữ 脱毛 vẫn dùng được (không 永久/効果/tên máy); luôn kèm câu không phải y tế + 個人差.
    {
      id: "light", no: "C1", en: "LIGHT HAIR CARE", time: true, course: true, courses: [["six", 5.28, 6]],
      view: [0, 1, 20, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
      // 21/12/2026: giá VIO, toàn thân và set đổi theo giám đốc duyệt; C1-21 thêm cuối danh sách để mã cũ không đổi, hiện sau C1-2 nhờ view.
      // 18/12/2026: bỏ ảnh minh họa Pexels ở từng tiêu đề nhỏ (simg) vì không phải ảnh của quán; ảnh phòng làm thật ở đầu mục.
      photos: [["yume-s-beds", { ja: "施術ルーム", vi: "Phòng làm dịch vụ", en: "Treatment room" }, "salon"]],
      t: { ja: "光ムダ毛ケア", vi: "Chăm sóc lông bằng ánh sáng", en: "Light-based hair care" },
      homeNote: { ja: "医療行為ではなく、ムダ毛を目立ちにくくする（減毛・抑毛）ための美容ケアです。仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。キッズ（7歳以上15歳未満の女の子）、6回コースもご用意しています。男性のお客様は「C4 メンズ光ムダ毛ケア」をご覧ください。", vi: "Chăm sóc làm đẹp giúp lông thưa và mờ đi, không phải hoạt động y tế. Kết quả mỗi người một khác, không cam kết lông không mọc lại. Tiệm có cả dịch vụ cho bé gái từ 7 đến dưới 15 tuổi, gói 6 lần. Khách nam xem mục \"C4 Chăm sóc lông bằng ánh sáng cho nam\".", en: "A beauty treatment that makes unwanted hair less noticeable; not medical treatment. Results vary, and we cannot promise hair will stop growing. We also offer kids' care (girls aged 7 to 14) and 6-visit courses. Men, please see \"C4 Men's light-based hair care\"." },
      note: { ja: "※医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。\n※部位は左右セットです。初回はカウンセリングのため15分ほど長くなります。\n※前日までにシェービングをお願いします（背中・うなじはお手伝いします）。眉・目のまわりは行いません。\n※妊娠中・授乳中の方はご利用いただけません。日焼け直後・肌に炎症がある・お薬を服用中の方はご相談ください。\n※VIOは16歳以上（生理中はお控えください）。18歳未満の方は保護者の同意書が必要です。\n※6回コースは単品料金の12％OFF・12か月有効です。有効期間内のお申し出で、未使用分をご返金します。人気セットは毎回12％OFFです。\n※6回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※総額5万円を超えるコースは、書面をお渡しし、現金・銀行振込でのお支払いとなります。", vi: "※ Không phải dịch vụ y tế; giúp lông bớt rõ. Kết quả mỗi người khác nhau.\n※ Các vùng tính cả hai bên. Lần đầu lâu hơn khoảng 15 phút để tư vấn.\n※ Vui lòng cạo trước 1 ngày (lưng, gáy tiệm hỗ trợ). Không làm vùng lông mày, quanh mắt.\n※ Không nhận khách đang mang thai, cho con bú. Da vừa cháy nắng, đang viêm, đang dùng thuốc: vui lòng hỏi trước.\n※ VIO từ 16 tuổi (không làm khi đang kỳ kinh). Dưới 18 tuổi cần giấy đồng ý của phụ huynh.\n※ Gói 6 lần giảm 12% so với giá lẻ, dùng trong 12 tháng. Báo dừng trong thời hạn thì được hoàn tiền các lần chưa dùng. Set phổ biến giảm 12% mỗi lần.\n※ Gói 6 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Gói trên ¥50,000 có hợp đồng giấy, thanh toán tiền mặt hoặc chuyển khoản.", en: "* Not a medical treatment; it makes hair less noticeable. Results vary.\n* Areas include both sides. First visits take about 15 minutes longer for counselling.\n* Please shave the day before (we help with the back and nape). We do not treat brows or around the eyes.\n* Not available during pregnancy or breastfeeding. Ask us first if you are sunburnt, have inflamed skin or take medication.\n* VIO is for ages 16 and up (not during your period). Under-18s need a parent's consent form.\n* 6-visit courses are 12% off the single price (valid 12 months). Tell us within the term and unused visits are refunded. Popular sets are 12% off every visit.\n* 6-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* Courses over ¥50,000 come with a written contract and are paid in cash or by bank transfer." },
      items: [
        { sub: { ja: "人気セット", vi: "Set phổ biến", en: "Popular sets" }, n: { ja: "両ワキ＋Vライン", vi: "Nách + viền bikini", en: "Underarms + bikini line" }, d: { ja: "単品合計 ¥3,850", vi: "Mua lẻ ¥3,850", en: "¥3,850 if booked separately" }, min: 25, price: 3380, top: true },
        { n: { ja: "両ワキ＋VIO", vi: "Nách + vùng kín (VIO)", en: "Underarms + VIO" }, d: { ja: "単品合計 ¥6,600", vi: "Mua lẻ ¥6,600", en: "¥6,600 if booked separately" }, min: 50, price: 5800 },
        { n: { ja: "両手足（全腕＋全脚）", vi: "Cả tay + cả chân", en: "Full arms + full legs" }, d: { ja: "単品合計 ¥9,900", vi: "Mua lẻ ¥9,900", en: "¥9,900 if booked separately" }, min: 60, price: 8710 },
        { sub: { ja: "顔（眉・目のまわりを除く）", vi: "Mặt (không làm lông mày, quanh mắt)", en: "Face (not eyebrows or around the eyes)" }, n: { ja: "顔1か所", vi: "Mặt 1 vùng", en: "Face, one area" }, d: { ja: "鼻下・あご・ほほ・おでこから1か所", vi: "Ria mép (trên môi), cằm, má hoặc trán (1 vùng)", en: "Upper lip, chin, cheeks or forehead (one)" }, min: 15, price: 2200, six: 11580 },
        { n: { ja: "顔全体", vi: "Toàn mặt", en: "Full face" }, min: 30, price: 4400, six: 23220, top: true },
        { sub: { ja: "ワキ・VIO", vi: "Nách, vùng kín", en: "Underarms & bikini area" }, n: { ja: "両ワキ", vi: "Hai nách", en: "Both underarms" }, min: 15, price: 1650, six: 8700, top: true },
        { n: { ja: "Vライン", vi: "Viền bikini (V)", en: "Bikini line (V)" }, min: 15, price: 2200, six: 11580 },
        { n: { ja: "Iライン", vi: "Vùng kín hai bên (I)", en: "I line" }, min: 15, price: 2200, six: 11580 },
        { n: { ja: "Oライン", vi: "Quanh hậu môn (O)", en: "O line" }, min: 15, price: 2200, six: 11580 },
        { n: { ja: "VIO", vi: "Bikini toàn vùng (VIO)", en: "VIO (full bikini area)" }, min: 40, price: 4950, six: 26100, top: true },
        { sub: { ja: "腕・脚", vi: "Tay, chân", en: "Arms & legs" }, n: { ja: "ひじ下", vi: "Cẳng tay (dưới khuỷu)", en: "Forearms" }, d: { ja: "手の甲・指を含む", vi: "Gồm mu bàn tay và ngón", en: "Includes backs of hands and fingers" }, min: 20, price: 2750, six: 14520 },
        { n: { ja: "全腕", vi: "Cả tay", en: "Full arms" }, d: { ja: "ひじ上〜指先", vi: "Từ bắp tay đến đầu ngón", en: "Upper arms to fingertips" }, min: 25, price: 4400, six: 23220, top: true },
        { n: { ja: "ひざ下", vi: "Cẳng chân (dưới gối)", en: "Lower legs" }, d: { ja: "足の甲・指を含む", vi: "Gồm mu bàn chân và ngón", en: "Includes tops of feet and toes" }, min: 20, price: 3300, six: 17400 },
        { n: { ja: "全脚", vi: "Cả chân", en: "Full legs" }, d: { ja: "太もも〜指先", vi: "Từ đùi đến đầu ngón", en: "Thighs to toes" }, min: 35, price: 5500, six: 29040, top: true },
        { sub: { ja: "体", vi: "Thân", en: "Body" }, n: { ja: "うなじ", vi: "Gáy", en: "Nape" }, min: 15, price: 2200, six: 11580 },
        { n: { ja: "胸・お腹", vi: "Ngực + bụng", en: "Chest + stomach" }, min: 20, price: 3300, six: 17400 },
        { n: { ja: "背中（上・下）", vi: "Cả lưng", en: "Full back" }, min: 25, price: 4400, six: 23220 },
        { n: { ja: "お尻", vi: "Mông", en: "Buttocks" }, min: 15, price: 3300, six: 17400 },
        { sub: { ja: "全身", vi: "Toàn thân", en: "Full body" }, n: { ja: "全身（顔・VIO除く）", vi: "Toàn thân (không mặt, không VIO)", en: "Full body (without face and VIO)" }, min: 90, price: 12100, six: 63840, top: true },
        { n: { ja: "全身（顔・VIO込み）", vi: "Toàn thân (có mặt và VIO)", en: "Full body (with face and VIO)" }, up: "C1-19", diff: { ja: "顔・VIOを除くコースに{up}で、顔とVIOも。", vi: "Thêm {up} so với gói không mặt, không VIO: làm luôn cả mặt và VIO.", en: "{up} more than the course without face and VIO: both included." }, min: 120, price: 15400, six: 81300, top: true },
        { n: { ja: "両ワキ＋ひじ下＋ひざ下", vi: "Nách + cẳng tay + cẳng chân", en: "Underarms + forearms + lower legs" }, d: { ja: "単品合計 ¥7,700", vi: "Mua lẻ ¥7,700", en: "¥7,700 if booked separately" }, min: 55, price: 6770 }
      ]
    },
    {
      // Trẻ em (giám đốc 2/12 khuya): bé gái dưới 15 tuổi (từ 7 tuổi), chọn 3 vùng tay – chân – ngực, giá = giá người lớn cùng vùng − ¥1,500.
      // Theo chuẩn JEPA (người chưa thành niên cần đồng ý của phụ huynh). Không làm VIO, mặt, nách cho trẻ em.
      id: "kids", no: "C2", en: "KIDS HAIR CARE", time: true, course: true, courses: [["six", 5.28, 6]], short: { ja: "キッズ", vi: "Bé", en: "Kids" },
      photos: [["kids-map", { ja: "選べる3部位（イラスト）", vi: "3 vùng cho bé (hình vẽ)", en: "3 areas for kids (drawing)" }, "illust"]],
      t: { ja: "キッズ光ムダ毛ケア（15歳未満）", vi: "Chăm sóc lông cho bé (dưới 15 tuổi)", en: "Kids' light-based hair care (under 15)" },
      note: { ja: "※7歳以上15歳未満の女の子が対象です。腕・脚・胸（お腹）からお選びいただけます。\n※毎回保護者の方の同伴と、初回に同意書が必要です（コースのご契約は保護者の方）。\n※お子さまご本人が希望する場合のみ、弱めの設定で痛みを確認しながら行います。顔・ワキ・VIOは行いません。\n※成長とともに毛が増えることがあり、回数が多く必要になる場合があります。\n※15〜17歳の方は大人のメニュー（C1）をご利用いただけます。\n※6回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。", vi: "※ Dành cho bé gái từ 7 đến dưới 15 tuổi: tay, chân, ngực (bụng).\n※ Mỗi lần cần phụ huynh đi cùng; lần đầu ký giấy đồng ý (phụ huynh ký gói).\n※ Chỉ làm khi bé muốn, mức nhẹ và hỏi cảm giác từng chút. Không làm mặt, nách, VIO.\n※ Lông có thể mọc thêm khi lớn, nên có thể cần nhiều lần hơn.\n※ Từ 15 đến 17 tuổi dùng menu người lớn (C1).\n※ Gói 6 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Không phải dịch vụ y tế; giúp lông bớt rõ. Kết quả mỗi người khác nhau.", en: "* For girls aged 7 to 14: arms, legs, chest (stomach).\n* A parent must come every time and sign a consent form on the first visit (parents sign for courses).\n* Only if your child wants it, on a gentle setting, checking comfort as we go. No face, underarms or VIO.\n* Hair can increase as children grow, so more visits may be needed.\n* Ages 15–17 use the adult menu (C1).\n* 6-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* Not a medical treatment; it makes hair less noticeable. Results vary." },
      items: [
        { n: { ja: "全腕", vi: "Cả tay", en: "Full arms" }, d: { ja: "ひじ上〜指先（大人 ¥4,400）", vi: "Từ bắp tay đến đầu ngón (người lớn ¥4,400)", en: "Upper arms to fingertips (adult ¥4,400)" }, min: 20, price: 2900, six: 15300 },
        { n: { ja: "全脚", vi: "Cả chân", en: "Full legs" }, d: { ja: "太もも〜指先（大人 ¥5,500）", vi: "Từ đùi đến đầu ngón (người lớn ¥5,500)", en: "Thighs to toes (adult ¥5,500)" }, min: 30, price: 4000, six: 21120 },
        { n: { ja: "胸・お腹", vi: "Ngực + bụng", en: "Chest + stomach" }, d: { ja: "大人 ¥3,300", vi: "Người lớn ¥3,300", en: "Adult ¥3,300" }, min: 15, price: 1800, six: 9480 }
      ]
    },
    {
      // ---- C4 メンズ光ムダ毛ケア (giám đốc 21/12/2026). Mặt (râu): nhân viên NỮ làm. Các vùng khác: nhân viên NAM, phải đặt lịch trước để quán xếp người.
      // Chưa làm VIO và toàn thân cho nam. Giá nam = giá vùng tương ứng ở C1 + ¥550 (giám đốc 21/12: giá nam cao hơn chút); thời gian như C1;
      // gói 6 lần = (giá × 0.88, làm tròn xuống ¥10) × 6 (từ 21/12/2026; gói 12 lần đã bỏ cùng ngày).
      // Chữ (ChatGPT YUME-MEN-01): ghi "ヒゲの光ムダ毛ケア", không ヒゲ脱毛 kiểu hứa hẹn; cấm 永久脱毛・医療脱毛・毛根破壊・ヒゲが二度と生えない・痛みゼロ.
      id: "menlight", no: "C4", en: "MEN'S LIGHT HAIR CARE", time: true, course: true, courses: [["six", 5.28, 6]],
      t: { ja: "メンズ光ムダ毛ケア", vi: "Chăm sóc lông bằng ánh sáng cho nam", en: "Men's light-based hair care" },
      lead: { ja: "ヒゲ・顔は女性スタッフ、顔以外は男性スタッフが担当します（顔以外は事前予約制）。男性のVIO・全身は承っておりません。", vi: "Râu và mặt do nhân viên nữ làm; các vùng khác do nhân viên nam làm (cần đặt trước). Chưa nhận VIO và toàn thân cho nam.", en: "Beard and face are done by female staff; other areas by male staff (booking required). We do not offer men's VIO or full body." },
      note: { ja: "※医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。\n※部位は左右セットです。初回はカウンセリングのため15分ほど長くなります。\n※前日までにシェービングをお願いします（背中・うなじはお手伝いします）。眉・目のまわりは行いません。\n※日焼け直後・肌に炎症がある・お薬を服用中の方はご相談ください。18歳未満の方は保護者の同意書が必要です。\n※6回コースは単品料金の12％OFF・12か月有効です。有効期間内のお申し出で、未使用分をご返金します。\n※6回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※総額5万円を超えるコースは、書面をお渡しし、現金・銀行振込でのお支払いとなります。", vi: "※ Không phải dịch vụ y tế; giúp lông bớt rõ. Kết quả mỗi người khác nhau.\n※ Các vùng tính cả hai bên. Lần đầu lâu hơn khoảng 15 phút để tư vấn.\n※ Vui lòng cạo trước 1 ngày (lưng, gáy tiệm hỗ trợ). Không làm vùng lông mày, quanh mắt.\n※ Da vừa cháy nắng, đang viêm, đang dùng thuốc: vui lòng hỏi trước. Dưới 18 tuổi cần giấy đồng ý của phụ huynh.\n※ Gói 6 lần giảm 12% so với giá lẻ, dùng trong 12 tháng. Báo dừng trong thời hạn thì được hoàn tiền các lần chưa dùng.\n※ Gói 6 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Gói trên ¥50,000 có hợp đồng giấy, thanh toán tiền mặt hoặc chuyển khoản.", en: "* Not a medical treatment; it makes hair less noticeable. Results vary.\n* Areas include both sides. First visits take about 15 minutes longer for counselling.\n* Please shave the day before (we help with the back and nape). We do not treat brows or around the eyes.\n* Ask us first if you are sunburnt, have inflamed skin or take medication. Under-18s need a parent's consent form.\n* 6-visit courses are 12% off the single price (valid 12 months). Tell us within the term and unused visits are refunded.\n* 6-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* Courses over ¥50,000 come with a written contract and are paid in cash or by bank transfer." },
      items: [
        { sub: { ja: "ヒゲ・顔（女性スタッフが担当）", vi: "Râu, mặt (nhân viên nữ phụ trách)", en: "Beard & face (female staff)" }, isnew: true, n: { ja: "ヒゲ・顔 1か所", vi: "Râu / mặt 1 vùng", en: "Beard / face, one area" }, d: { ja: "鼻下・あご・ほほ・おでこから1か所", vi: "Ria mép (trên môi), cằm, má hoặc trán (1 vùng)", en: "Upper lip, chin, cheeks or forehead (one)" }, min: 15, price: 2750, six: 14520 },
        { isnew: true, n: { ja: "顔全体（ヒゲを含む）", vi: "Toàn mặt (gồm râu)", en: "Full face (including beard)" }, min: 30, price: 4950, six: 26100 },
        { sub: { ja: "体（男性スタッフが担当・事前予約制）", vi: "Cơ thể (nhân viên nam, đặt lịch trước)", en: "Body (male staff, advance booking)" }, isnew: true, n: { ja: "両ワキ", vi: "Hai nách", en: "Both underarms" }, min: 15, price: 2200, six: 11580 },
        { isnew: true, n: { ja: "ひじ下", vi: "Cẳng tay (dưới khuỷu)", en: "Forearms" }, d: { ja: "手の甲・指を含む", vi: "Gồm mu bàn tay và ngón", en: "Includes backs of hands and fingers" }, min: 20, price: 3300, six: 17400 },
        { isnew: true, n: { ja: "全腕", vi: "Cả tay", en: "Full arms" }, d: { ja: "ひじ上〜指先", vi: "Từ bắp tay đến đầu ngón", en: "Upper arms to fingertips" }, min: 25, price: 4950, six: 26100 },
        { isnew: true, n: { ja: "ひざ下", vi: "Cẳng chân (dưới gối)", en: "Lower legs" }, d: { ja: "足の甲・指を含む", vi: "Gồm mu bàn chân và ngón", en: "Includes tops of feet and toes" }, min: 20, price: 3850, six: 20280 },
        { isnew: true, n: { ja: "全脚", vi: "Cả chân", en: "Full legs" }, d: { ja: "太もも〜指先", vi: "Từ đùi đến đầu ngón", en: "Thighs to toes" }, min: 35, price: 6050, six: 31920 },
        { isnew: true, n: { ja: "うなじ", vi: "Gáy", en: "Nape" }, min: 15, price: 2750, six: 14520 },
        { isnew: true, n: { ja: "胸・お腹", vi: "Ngực + bụng", en: "Chest + stomach" }, min: 20, price: 3850, six: 20280 },
        { isnew: true, n: { ja: "背中（上・下）", vi: "Cả lưng", en: "Full back" }, min: 25, price: 4950, six: 26100 }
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
      // pause = [ngày đầu, ngày cuối] tạm ngưng nhận (giờ Nhật; giám đốc 28/12/2026: ngưng tới hết 5/1/2027). Trong khoảng này web ẩn mục
      //   và bot LINE báo tạm ngưng; hôm sau tự hiện lại. Hết đợt ngưng thì xóa dòng này cũng được.
      pause: ["2026-12-28", "2027-01-05"],
      t: { ja: "ネイルモデル", vi: "Làm mẫu nail", en: "Nail model" },
      title: { ja: "期間限定 ネイルモデル募集", vi: "Tuyển mẫu nail – có thời hạn", en: "Nail models wanted – limited time" },
      periodText: { ja: "対象施術期間：2026年12月19日（土）〜2027年2月18日（木）", vi: "Áp dụng cho lịch làm từ 19/12/2026 (thứ Bảy) đến 18/2/2027 (thứ Năm)", en: "For appointments from Saturday 19 December 2026 to Thursday 18 February 2027" },
      badge: { ja: "期間限定", vi: "Có thời hạn", en: "Limited time" },
      hb: { ja: "チップ代別・税込", vi: "chưa gồm tip · gồm thuế", en: "nail tips extra · tax incl." },
      lead: { ja: "お時間をいただくモデル施術のため、モデル価格でご案内しています。", vi: "Làm mẫu cần nhiều thời gian hơn, nên tiệm áp dụng giá dành cho người làm mẫu.", en: "Model appointments take longer, so they come at model prices." },
      who: { ja: "お時間に余裕のある方、さまざまなネイルデザインを楽しみたい方におすすめです。学生の方はもちろん、どなたでもお申し込みいただけます。", vi: "Phù hợp với bạn có thời gian rảnh và thích thử nhiều mẫu nail khác nhau. Học sinh, sinh viên hay bất kỳ ai cũng có thể đăng ký.", en: "Ideal if you have time to spare and enjoy trying different nail designs. Students and everyone else are welcome to apply." },
      // CẦN GIÁM ĐỐC XÁC NHẬN phạm vi のせ放題 (màu, kiểu vẽ nào nằm trong giá). Đang dùng câu an toàn do ChatGPT đề xuất.
      scopeConfirm: true,
      scope: { ja: "対象ジェルカラー・対象アートの範囲内でお楽しみいただけるメニューです。パーツ・ストーン・3Dアート・長さ出し（チップ）・オフは別料金となります。", vi: "Thoải mái chọn trong các màu gel và kiểu vẽ thuộc danh mục áp dụng. Đá, phụ kiện, vẽ 3D, nối móng (tip) và tháo gel tính riêng.", en: "Enjoy as much as you like within the eligible gel colours and art styles. Parts, stones, 3D art, tip extensions and removal are charged separately." },
      tipNote: { ja: "チップ（長さ出し）をつける場合は、1本 ¥500〜承ります。所要時間が長くなる場合があります。", vi: "Nối móng (tip): từ ¥500 mỗi móng; thời gian có thể lâu hơn.", en: "Tip extensions are from ¥500 per nail and may add time." },
      // Điều kiện. photo: câu xin đăng ảnh tay (TÙY CHỌN, không phải điều kiện) – bỏ dòng có photo: true là gỡ khỏi trang.
      cond: [
        { ja: "所要時間は目安です。開始時間はご予約時にご相談ください（22:00の閉店までに終了するお時間で承ります）。", vi: "Thời gian là ước tính. Giờ bắt đầu vui lòng trao đổi khi đặt lịch (tiệm nhận giờ để xong trước 22:00).", en: "Times are approximate. Please agree a start time when you book (we take bookings that finish by 22:00, when we close)." },
        { off: true, ja: "ジェルオフが必要な場合は、メニュー表のオフ料金（A8・A9）を別途いただきます。", vi: "Nếu cần tháo gel cũ, tính theo giá tháo gel trong bảng giá (A8, A9).", en: "If you need existing gel removed, our menu removal prices (A8, A9) apply." },
        { ja: "追加料金が発生する場合は、施術前に料金をご案内し、お客様のご了承をいただいてから施術を行います。", vi: "Nếu có phát sinh phí, tiệm báo giá trước và chỉ làm khi bạn đồng ý.", en: "If anything costs extra, we tell you the price before we start and go ahead only with your agreement." },
        { photo: true, ja: "施術後の手元の写真を当店のSNS・ウェブサイトへの掲載にご協力いただける方を歓迎いたします（任意・お顔は写しません）。掲載をご希望されない場合も、モデル料金は変わりません。", vi: "Tiệm rất vui nếu bạn cho phép đăng ảnh bàn tay sau khi làm lên SNS và website của tiệm (tùy bạn, không chụp mặt). Không đồng ý đăng ảnh thì giá làm mẫu vẫn như vậy.", en: "We would love to share a photo of your hands on our social media and website (optional, never your face). The model price is the same whether or not you agree." },
        { ja: "18歳未満の方は保護者の方の同意が必要です。", vi: "Dưới 18 tuổi cần có sự đồng ý của phụ huynh.", en: "Guests under 18 need a parent's or guardian's consent." },
        { ja: "表示価格はすべて税込です。", vi: "Giá đã gồm thuế.", en: "All prices include tax." }
      ],
      book: { ja: "ご予約はLINEで「ネイルモデル希望」と、ご希望の日時・メニューをお送りください。", vi: "Đặt lịch qua LINE: nhắn \"Làm mẫu nail\" kèm ngày giờ và kiểu muốn làm.", en: "Book on LINE: send \"Nail model\" with your preferred date, time and menu." },
      cta: { ja: "LINEでモデル予約", vi: "Đặt làm mẫu qua LINE", en: "Book on LINE" },
      items: [
        { s: { ja: "シンプルデザイン", vi: "Mẫu đơn giản", en: "Simple design" }, n: { ja: "モデル シンプルデザイン", vi: "Làm mẫu · mẫu đơn giản", en: "Model · simple design" }, dur: { ja: "約3時間30分", vi: "khoảng 3 giờ 30 phút", en: "about 3 h 30 min" }, min: 210, price: 2500, from: true },
        { s: { ja: "フレンチ・グラデーション", vi: "French · ombre", en: "French · gradient" }, n: { ja: "モデル フレンチ・グラデーション", vi: "Làm mẫu · French, ombre", en: "Model · French or gradient" }, dur: { ja: "約3時間30分", vi: "khoảng 3 giờ 30 phút", en: "about 3 h 30 min" }, min: 210, price: 3500, from: true },
        { s: { ja: "持ち込みデザイン", vi: "Mẫu bạn mang đến", en: "Your own design" }, n: { ja: "モデル 持ち込みデザイン", vi: "Làm mẫu · mẫu bạn mang đến", en: "Model · your own design" }, dur: { ja: "3時間30分以上", vi: "từ 3 giờ 30 phút", en: "3 h 30 min or more" }, min: 210, price: 6500, from: true },
        { star: true, s: { ja: "ジェルのせ放題", vi: "Gel thoải mái", en: "Unlimited gel art" }, sd: { ja: "チップ代は含みません", vi: "Chưa gồm tiền nối tip", en: "Nail tips cost extra" }, n: { ja: "モデル ジェルのせ放題（チップ代別）", vi: "Làm mẫu · gel thoải mái (chưa gồm tip)", en: "Model · unlimited gel art (nail tips extra)" }, dur: { ja: "約2時間30分", vi: "khoảng 2 giờ 30 phút", en: "about 2 h 30 min" }, min: 150, price: 5500, from: true },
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
    { id: "g-facial", key: "B", guide: { slug: "face", ja: "1回で変わる？ はじめてのフェイシャルガイド", vi: "Làm mặt 1 lần là đẹp rồi mà? Xem giải thích", en: "Is one facial enough? Read the guide" }, en: "FACIAL", t: { ja: "フェイシャル", vi: "Chăm sóc da mặt", en: "Facial care" }, d: { ja: "無料スコープ肌チェック・40〜150分のフェイシャル・お悩み別リチュアル・3〜6か月プリヴェ・メンズ", vi: "Soi da miễn phí, facial 40–150 phút, liệu trình theo vấn đề da, Privé 3–6 tháng, cho nam", en: "Free scope skin check, 40–150 min facials, concern rituals, 3–6 month Privé, men's" }, cats: ["facial", "special", "program", "mens"], from: ["facial"], home: ["special:1", "facial:1", "facial:6", "facial:3", "facial:4", "facial:7"], promo: { ja: "5回コースと「Yume プリヴェ」は、単品料金の合計から12％OFF。スコープ肌チェックは無料です。", vi: "Gói 5 lần và Yume Privé giảm 12% so với tổng giá lẻ. Soi da miễn phí.", en: "5-visit courses and Yume Privé are 12% off the single prices combined. The scope skin check is free." } },
    { id: "g-hair", key: "C", guide: { slug: "hair", ja: "1回で終わる？ はじめての脱毛ガイド", vi: "Triệt lông 1 lần là xong? Xem giải thích", en: "Is one visit enough? Read the hair guide" }, en: "HAIR CARE", t: { ja: "ムダ毛ケア", vi: "Chăm sóc lông", en: "Body hair care" }, d: { ja: "光（部位別・全身）・キッズ・メンズ・6回コース", vi: "Ánh sáng (theo vùng, toàn thân), trẻ em, cho nam, gói 6 lần", en: "Light-based (by area, full body), kids, men's, 6-visit courses" }, cats: ["light", "kids", "menlight"], from: ["light", "kids"], home: ["light:6", "light:10", "light:12", "light:19", "kids:1"], promo: { ja: "6回コースと人気セットは、単品料金の合計から12％OFF。", vi: "Gói 6 lần và set phổ biến giảm 12% so với tổng giá lẻ.", en: "6-visit courses and popular sets are 12% off the single prices combined." } }
  ],

  // TẠM DỪNG (giám đốc 2/12 khuya: "phần Wax ẩn hoặc ngưng lại, bên tôi chưa chắc làm"). Không hiện ở web, bảng trượt, PDF, app nhân viên, bot.
  // Bật lại: chuyển cat wax về cats (sau light/kids), thêm "wax" vào groups g-hair, gói WAX VIO 5回 về course, giá lần đầu về opening; dựng lại.
  paused: {
    cats: [
      // TẠM ẨN 21/12/2026 (giám đốc duyệt): 1年プラン chưa có giá ('giá tại quán' mập mờ) và trùng gói 12回. Điều kiện gói đã ghi gọn ở note C1/C4.
      {
        // Gói (thay mục 回数券 cũ). Giám đốc 2/12 lần 2: 6回コース = 6 lần trả giá 5 lần (giá ở cột 6回コース từng vùng);
        // 1年プラン: web chỉ ghi 店頭でご案内 – nội bộ tối đa 8 lần/12 tháng (cách ≥6 tuần), giá 6 lần, sau gói giá duy trì 80%.
        // Gói > ¥50,000 (toàn thân 6 lần, 1 năm toàn thân…) là 特定継続的役務: CHỈ bán khi đã có 概要書面・契約書面 (cooling-off 8 ngày,
        // trần phí hủy, ghi 前受金保全: なし). Theo dõi riêng tiền trả trước chưa dùng (資金決済法: báo khi > ¥10 triệu vào 31/3 hoặc 30/9).
        id: "course", no: "C3", en: "COURSES & 1-YEAR PLAN", time: false,
        t: { ja: "ムダ毛ケア コース・1年プラン", vi: "Gói chăm sóc lông", en: "Hair care courses & 1-year plan" },
        note: { ja: "光ムダ毛ケア（キッズを含む）には、6回コース（単品料金の12％OFF・12か月有効）をご用意しています。料金は各部位の表をご覧ください。フェイシャルの5回コース（単品料金の12％OFF・6か月有効）はフェイシャルの表をご覧ください。コース・プランは購入日から有効期限内、ご本人様のみご利用いただけます。妊娠や体調などでご来店が難しくなった場合は、期限の延長をご相談ください。未使用分は「1回あたりの料金×残り回数」でご返金します。総額5万円を超えるコース・プランは、特定商取引法にもとづく書面をお渡しし、8日間のクーリング・オフと中途解約に対応します。ご購入はカウンセリングのあと、内容・総額・有効期限・返金条件を書面でご確認いただいてからとなります（ご購入は任意で、1回ずつのお支払いも可能です）。コース・プランのお支払い：有効期間1年以内・総額5万円以下のコースは、現金またはクレジットカードでお支払いいただけます。総額5万円を超えるもの、または有効期間が1年を超えるものは、現金または銀行振込のみとなります。電子マネー・QRコード決済は、コース・プランにはご利用いただけません。", vi: "Chăm sóc lông (cả của bé): gói 6 lần (giảm 12%, dùng 12 tháng), giá ở từng bảng. Da mặt: gói 5 lần (giảm 12%, dùng 6 tháng) ở bảng da mặt. Gói chỉ người mua dùng, trong thời hạn tính từ ngày mua. Nếu mang thai hay sức khỏe không cho phép đến tiệm, hãy hỏi để gia hạn. Phần chưa dùng được hoàn tiền theo \"giá mỗi lần × số lần còn lại\". Gói trên ¥50,000 có giấy tờ đúng luật Nhật, được hủy không lý do trong 8 ngày và được dừng giữa chừng. Chỉ mua sau buổi tư vấn và khi bạn đã xem giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hoàn tiền (mua hay không tùy bạn, trả từng lần cũng được). Thanh toán gói: gói có hạn dùng tối đa 1 năm và tổng tiền từ ¥50,000 trở xuống trả được bằng tiền mặt hoặc thẻ. Gói trên ¥50,000 hoặc hạn dùng quá 1 năm chỉ nhận tiền mặt hoặc chuyển khoản. Tiền điện tử và ví QR không dùng được cho gói.", en: "Light-based hair care (including kids) has 6-visit courses (12% off, valid 12 months), priced in each table. Facials have a 5-visit course (12% off, valid 6 months) in the facial table. Courses and plans can only be used by the buyer, within the validity period from the date of purchase. If pregnancy or your health makes visits difficult, ask us about extending the period. Unused visits are refunded at the per-visit price times the visits left. For courses and plans over ¥50,000 we give you the documents required by the Specified Commercial Transactions Act, with an 8-day cooling-off period and mid-term cancellation. You buy only after counselling and after reading the content, total price, validity and refund terms in writing (buying is optional, and you can always pay per visit). Paying for courses and plans: courses valid up to 1 year and totalling ¥50,000 or less can be paid in cash or by card. Courses over ¥50,000 or valid for more than 1 year are cash or bank transfer only. E-money and QR payments cannot be used for courses or plans." },
        items: [
          { n: { ja: "1年プラン", vi: "Gói đặc biệt 1 năm", en: "1-year plan" }, d: { ja: "同じ部位のお手入れに1年間通っていただく特別プラン。回数・料金・お支払い方法は店頭で書面にてご案内します", vi: "Làm cùng một vùng đều đặn trong 1 năm. Số buổi, giá và cách trả: tư vấn tại quán, có giấy ghi rõ", en: "A special plan for regular visits to the same area over a year. Visits, price and payment are explained in writing at the salon" }, ask: true },
          // Gói lông cao cấp (giám đốc 2/12): giá báo tại quán, dùng giấy tờ 特商法 khi > ¥50,000.
          { n: { ja: "ハイジニーナ・プレミアム（VIO・1年）", vi: "Hygienic Premium (gói vùng kín 1 năm)", en: "Hygienic Premium (VIO, 1 year)" }, d: { ja: "VIOのお手入れに1年間通っていただく特別プラン（16歳以上）", vi: "Gói đặc biệt làm vùng kín đều đặn trong 1 năm (từ 16 tuổi)", en: "A special plan for regular VIO care over a year (aged 16 and over)" }, ask: true },
          { n: { ja: "全身ラグジュアリープラン（顔・VIO込み・1年）", vi: "Luxury toàn thân (gồm mặt và VIO, 1 năm)", en: "Full-body Luxury Plan (with face and VIO, 1 year)" }, d: { ja: "全身・顔・VIOのお手入れに1年間通っていただく最上位プラン", vi: "Gói cao nhất: toàn thân, mặt và vùng kín đều đặn trong 1 năm", en: "Our top plan: full body, face and VIO over a year" }, ask: true },
          { n: { ja: "ブライダル・ムダ毛ケア", vi: "Chăm sóc lông cho cô dâu", en: "Bridal hair care" }, d: { ja: "挙式・前撮りの日程に合わせて、背中・うなじ・腕などを計画的にお手入れ", vi: "Lên lịch chăm sóc lưng, gáy, tay… theo ngày cưới, ngày chụp ảnh", en: "Back, nape, arms and more, planned around your wedding or photo day" }, ask: true }
        ]
      },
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

  // 21/12/2026 (giám đốc: "phần làm mặt… không có tý hấp dẫn hay cảm thấy sự khác biệt nào… đọc chả hiểu nổi vì nó cứ chung chung"):
  // tag = điều khách lo (giám đốc 21/12: mụn, nám, nếp nhăn, chân chim, sáng da, căng bóng là quan tâm nhất), q = câu khách tự nói, a = tiệm làm được gì, không làm được gì.
  // Tag chỉ nêu nỗi lo; câu a luôn nói rõ giới hạn (nám, nếp nhăn, vết sau mụn không xóa được; mụn sưng đỏ, đau thì khám da liễu trước). Không viết "消える・薄くなる・改善・美白・若返り".
  // khách chọn theo câu tả da của chính mình. Dùng ở trang chủ (#facial, tools/build.mjs) và đầu nhóm B của menu/ (tools/menu-page.mjs).
  // opts: ref = mã món (tên, phút, giá lấy từ món gốc), xếp từ gói nhẹ tiền lên; up = gói để so, trang tự ghi "＋¥…・＋…分で" trước k = được thêm gì. Món còn có key (các bước riêng) + diff (khác gì) – chỉ web dùng;
  // PDF, Square, app vẫn dùng d / inc / why. Mọi ý trong k / key / diff phải có trong inc của món đó. Không hứa kết quả; vết sau mụn nói thẳng là không xóa được.
  // 21/12/2026 (giám đốc: "các mốc tiền và mốc time", "bạn sẵn sàng cho một ngày làm đẹp ra sao… không làm thay đổi giao diện hay kéo dài"):
  // hai nút nhỏ ở đầu bảng giá trượt, bấm mới mở bảng 2 cột (assets/js/menu-sheet.js). v = mốc (yên / phút), k = ví dụ ở mốc đó,
  // refs = món trong ví dụ (tools/build.mjs tự kiểm: món nào vượt mốc thì báo lỗi).
  mocs: {
    ask: { ja: "今日は、どんなキレイの日に？", vi: "Sẵn sàng cho ngày làm đẹp?", en: "Ready for your beauty day?" },
    yen: { t: { ja: "ご予算", vi: "Số tiền", en: "Budget" }, items: [3000, 5000, 6000, 8000, 10000, 13000, 16000, 20000, 25000] },
    min: { t: { ja: "お時間", vi: "Thời gian", en: "Time" }, items: [20, 30, 40, 60, 75, 90, 120, 150, 180] }
  },
  faceFinder: {
    t: { ja: "いま、いちばん気になるのは？", vi: "Bạn đang lo nhất điều gì?", en: "What bothers you most?" },
    lead: { ja: "顔のコースは、どれも肌チェックとクレンジングから始まります。違うのは、その先です。", vi: "Gói mặt nào cũng bắt đầu bằng soi da và làm sạch. Khác nhau là ở phần sau đó.", en: "Every face course starts with a skin check and a cleanse. What comes next is where they differ." },
    items: [
      { img: "yume-f-steam", tag: { ja: "ニキビ肌・毛穴", vi: "Da mụn, lỗ chân lông", en: "Acne-prone skin, pores" }, q: { ja: "ニキビができやすい。昼には鼻がテカる", vi: "Hay nổi mụn, mũi có đầu đen, trưa là bóng dầu", en: "Break out easily, shiny by noon" },
        a: { ja: "ニキビができやすい肌のためのお手入れです。スチームで温めてから、毛穴につまりやすい汚れと余分な皮脂をていねいに落とし、最後はパックで整えます。赤く腫れて痛むニキビは、先に皮膚科へ。", vi: "Dành cho da dễ nổi mụn: xông hơi cho ấm, làm sạch kỹ bụi bẩn và dầu thừa hay làm bít lỗ chân lông, cuối cùng đắp mặt nạ. Mụn đang sưng đỏ, đau thì bạn khám da liễu trước nhé.", en: "For skin that breaks out easily: warm steam first, then we carefully cleanse away the dirt and excess oil that tend to clog pores, and finish with a pack. If a spot is red, swollen and sore, please see a dermatologist first." },
        opts: [
          { ref: "B1-3", k: { ja: "毛穴クレンジングと、引き締めパック", vi: "Làm sạch lỗ chân lông và mặt nạ săn da", en: "Pore cleansing and a firming pack" } },
          { ref: "B2-4", up: "B1-3", k: { ja: "毛穴ケアにかける時間が増え、仕上げの保湿まで", vi: "làm sạch lỗ chân lông kỹ hơn, cuối buổi có dưỡng ẩm", en: "more time on pore care, with moisture to finish" } },
          { ref: "B1-7", up: "B2-4", k: { ja: "アロマと美容液、顔〜肩の手のケアも", vi: "có tinh dầu, tinh chất và tay làm từ mặt tới vai", en: "aroma, serum and hands-on care from face to shoulders" } }
        ] },
      { img: "yume-s-scope", tag: { ja: "シミ・そばかす", vi: "Nám, tàn nhang", en: "Dark spots, freckles" }, q: { ja: "頬のシミが、ファンデで隠しきれない", vi: "Nám ở má, đánh phấn vẫn lộ", en: "Spots on your cheeks that make-up won’t cover" },
        a: { ja: "乾いてごわついた肌に、美容液とマスクでうるおいを足すコースです。シミ・そばかす・肝斑を薄くする施術ではありません。気になる方は皮膚科へ。", vi: "Tiệm chăm phần da khô, da sần: thoa tinh chất rồi đắp mặt nạ cấp ẩm. Gói này không làm mờ nám hay tàn nhang, phần đó bạn nên hỏi da liễu.", en: "These courses put moisture back into dry, rough skin with serum and a mask. They do not fade dark spots, freckles or melasma, so please ask a dermatologist about those." },
        opts: [
          { ref: "B2-3", k: { ja: "保湿パックを重ねて、顔と首を手でケア", vi: "Mặt nạ cấp ẩm nhiều lớp, tay làm mặt và cổ", en: "Layered masks, hands-on care for face and neck" } },
          { ref: "B2-9", up: "B2-3", k: { ja: "保湿の前に古い角質のお手入れ（手のケアはなし）", vi: "chăm lớp sừng cũ trước khi cấp ẩm (không có phần làm tay)", en: "exfoliating care before the moisture (no hands-on care)" } }
        ] },
      { img: "yume-f-mask", tag: { ja: "小じわ・乾燥", vi: "Nếp nhăn, chân chim, da khô", en: "Fine lines, dryness" }, q: { ja: "笑うと目尻の線が気になる。洗うとつっぱる", vi: "Cười lên là thấy vết chân chim, rửa mặt xong căng rít", en: "Lines by your eyes when you smile, tight after washing" },
        a: { ja: "乾きやすい肌に美容液をなじませ、上にマスクを重ねる保湿のコースです。3つの違いは、マスクの使い方と、手でケアする範囲。しわを取る施術ではありません。", vi: "Ba gói này lo phần da khô: thoa tinh chất rồi đắp mặt nạ lên trên. Khác nhau ở cách đắp mặt nạ và phần làm bằng tay. Còn nếp nhăn thì làm mặt không xóa được.", en: "These three look after dry skin: serum first, then a mask on top. They differ in how we use the mask and how far the hands-on care goes. A facial does not remove wrinkles." },
        opts: [
          { ref: "B1-2", k: { ja: "美容液のあとに、うるおいマスク", vi: "Tinh chất rồi mặt nạ cấp ẩm", en: "Serum, then a hydrating mask" } },
          { ref: "B1-4", up: "B1-2", k: { ja: "顔からデコルテまで手でケア。マスクはプレミアム", vi: "tay làm từ mặt xuống ngực trên, mặt nạ loại cao cấp", en: "hands-on care down to the décolleté, and a premium mask" } },
          { ref: "B2-3", up: "B1-2", k: { ja: "保湿パックを重ねて使い、顔と首も手でケア", vi: "mặt nạ đắp nhiều lớp, tay làm mặt và cổ", en: "layered masks, plus hands-on care for face and neck" } }
        ] },
      { img: "yume-f-hand", tag: { ja: "くすみ・明るさ", vi: "Da xỉn, muốn sáng hơn", en: "Dullness, a brighter look" }, q: { ja: "顔色が暗く見える。ファンデものらない", vi: "Mặt trông tối màu, đánh phấn không ăn", en: "Your face looks dull and make-up won’t sit" },
        a: { ja: "古い角質や乾燥で、顔色は暗く見えることがあります。そこで、角質ケアと保湿を続けて行うコースです。肌の色を変える施術ではありません。", vi: "Lớp sừng cũ và da khô dễ làm mặt trông xỉn. Gói này chăm lớp sừng rồi cấp ẩm luôn. Đây không phải dịch vụ đổi màu da.", en: "Old surface cells and dryness can make your face look dull. This course does exfoliating care, then moisture. It is not a treatment to change your skin colour." },
        opts: [
          { ref: "B2-9", k: { ja: "角質ケアから始めて、集中保湿マスクまで", vi: "Bắt đầu từ lớp sừng, kết thúc bằng mặt nạ dưỡng ẩm chuyên sâu", en: "Starts with exfoliating care, ends with an intensive mask" } }
        ] },
      { img: "yume-s-glow", tag: { ja: "ハリ・ツヤ", vi: "Da căng bóng, tươi tắn", en: "Glow and firmness" }, q: { ja: "疲れて見える。頬のハリもツヤも前と違う", vi: "Mặt trông mệt, má không còn căng bóng như trước", en: "You look tired, and your cheeks have lost their glow" },
        a: { ja: "美容液をなじませ、顔からデコルテまで手でゆっくりお手入れ。最後に保湿マスクを重ねます。たるみを引き上げる施術ではありません。", vi: "Thoa tinh chất, làm tay chậm rãi từ mặt xuống ngực trên, cuối cùng đắp mặt nạ dưỡng ẩm. Đây không phải dịch vụ nâng cơ mặt.", en: "Serum, slow hands-on care from your face to the décolleté, then a hydrating mask to finish. It is not a lifting treatment." },
        opts: [
          { ref: "B1-4", k: { ja: "顔とデコルテを手でケアして、プレミアム保湿マスク", vi: "Làm tay mặt và ngực trên, rồi mặt nạ cao cấp", en: "Hands-on face and décolleté care, then a premium mask" } },
          { ref: "B2-5", up: "B1-4", k: { ja: "デコルテにもパックを", vi: "có mặt nạ riêng cho vùng ngực trên", en: "a pack for the décolleté too" } },
          { ref: "B2-2", up: "B2-5", k: { ja: "角質も毛穴も背中も（デコルテのパックはなし）。最終受付19:00", vi: "chăm cả lớp sừng, lỗ chân lông và lưng (không có mặt nạ ngực trên). Nhận khách cuối 19:00", en: "exfoliating care, pores and back too (no décolleté pack). Last entry 19:00" } }
        ] },
      { img: "yume-s-mask", tag: { ja: "ニキビ跡・ザラつき", vi: "Vết sau mụn, da sần", en: "Blemish marks, rough skin" }, q: { ja: "頬がザラつく。ニキビ跡も気になる", vi: "Sờ má thấy sần, còn vết sau mụn", en: "Rough cheeks, and marks left behind" },
        a: { ja: "角質ケアと保湿で、ザラつく肌のキメを整えるコースです。ニキビ跡を消す施術ではありません。気になる方は皮膚科へ。", vi: "Tiệm chăm lớp sừng rồi cấp ẩm cho bề mặt da. Gói này không xóa vết sau mụn, phần đó bạn nên hỏi da liễu.", en: "Exfoliating care and moisture for rough skin texture. It does not remove the marks themselves; a dermatologist can advise on those." },
        opts: [
          { ref: "B2-10", k: { ja: "スチームを使わず、角質ケアと保湿にしぼる", vi: "Không xông hơi, chỉ tập trung lớp sừng và cấp ẩm", en: "No steam, just exfoliating care and moisture" } }
        ] },
      { img: "yume-f-towel", tag: { ja: "疲れ・こわばり", vi: "Mặt mệt, cổ vai cứng", en: "Tired face, stiff neck" }, q: { ja: "一日中パソコン。首も顔もこわばる", vi: "Ngồi máy tính cả ngày, cổ vai cứng, mặt cũng mỏi", en: "At a screen all day, neck and face feel stiff" },
        a: { ja: "アロマのスチームのあと、顔・首・肩を続けて手でケアします。", vi: "Xông tinh dầu, rồi làm tay liền từ mặt xuống cổ và vai.", en: "Aroma steam, then hands-on care from your face to your neck and shoulders." },
        opts: [
          { ref: "B1-6", k: { ja: "顔・首・肩。仕上げはシートマスク", vi: "Mặt, cổ, vai, cuối buổi đắp mặt nạ giấy", en: "Face, neck and shoulders, then a sheet mask" } },
          { ref: "B1-7", up: "B1-6", k: { ja: "毛穴クレンジングもデコルテも、ゆっくり120分", vi: "làm cả lỗ chân lông và vùng ngực trên, thong thả 120 phút", en: "pore cleansing and the décolleté, over an unhurried 120 minutes" } }
        ] },
      { img: "yume-s-beds", tag: { ja: "はじめての方", vi: "Lần đầu làm da mặt", en: "First facial" }, q: { ja: "何を選べばいいか分からない", vi: "Chưa biết nên chọn gói nào", en: "Not sure what to choose" },
        a: { ja: "洗って、蒸して、パックまで40分。迷ったら、ここからどうぞ。", vi: "Làm sạch, xông hơi, đắp mặt nạ trong 40 phút. Chưa biết chọn gì thì bắt đầu ở đây.", en: "Cleanse, steam and pack in 40 minutes. A good place to start." },
        opts: [
          { ref: "B1-1", k: { ja: "いちばん短く、価格も手ごろ", vi: "Ngắn nhất, giá nhẹ nhất", en: "Our shortest and lowest-priced facial" } }
        ] },
      { img: "yume-s-facial", tag: { ja: "結婚式・撮影の前", vi: "Sắp cưới, sắp chụp ảnh", en: "Before a wedding or photo shoot" }, q: { ja: "顔も、首もとも、背中も写る", vi: "Lên ảnh thì mặt, cổ, lưng đều thấy", en: "Face, neck and back all show in photos" },
        a: { ja: "顔と一緒に、どこまでお手入れするかで選んでください。", vi: "Chọn theo chỗ bạn muốn chăm cùng với mặt.", en: "Choose by how far you want the care to go beyond your face." },
        opts: [
          { ref: "B2-6", k: { ja: "顔はなし。首・デコルテ・背中だけ", vi: "Không làm mặt, chỉ cổ, ngực trên và lưng", en: "No face care: neck, décolleté and back only" } },
          { ref: "B2-5", k: { ja: "顔とデコルテ。デコルテにもパック", vi: "Mặt và ngực trên, ngực trên cũng có mặt nạ riêng", en: "Face and décolleté, with a pack for both" } },
          { ref: "B2-7", up: "B2-5", k: { ja: "背中まで。1〜2か月前からがおすすめ", vi: "làm tới lưng. Nên bắt đầu trước 1–2 tháng", en: "your back too. Best started 1–2 months ahead" } },
          { ref: "B2-2", up: "B2-7", k: { ja: "毛穴クレンジングとプレミアム保湿マスクも（背中は手のケア）。最終受付19:00", vi: "có làm sạch lỗ chân lông và mặt nạ cao cấp (lưng chỉ làm tay). Nhận khách cuối 19:00", en: "pore cleansing and a premium mask (hands-on care for the back). Last entry 19:00" } }
        ] },
      { img: "yume-s-team", tag: { ja: "メンズ", vi: "Cho nam giới", en: "For men" }, q: { ja: "昼にはテカる。ヒゲ剃りのあとは乾く", vi: "Trưa mặt bóng dầu, cạo râu xong lại khô", en: "Shiny by noon, dry after shaving" },
        a: { ja: "気になるところが、保湿か、毛穴か、首と肩か。そこで選ぶと早いです。", vi: "Cần cấp ẩm, lỗ chân lông hay cổ vai? Chọn theo chỗ đó là nhanh nhất.", en: "Moisture, pores, or neck and shoulders? Pick the one you care about most." },
        opts: [
          { ref: "B4-1", k: { ja: "洗顔から保湿パックまで", vi: "Từ rửa mặt đến mặt nạ cấp ẩm", en: "From cleanse to moisture pack" } },
          { ref: "B4-3", up: "B4-1", k: { ja: "アロマで、顔・首・肩を手でケア", vi: "xông tinh dầu, tay làm mặt, cổ và vai", en: "aroma steam, hands-on face, neck and shoulders" } },
          { ref: "B4-2", up: "B4-1", k: { ja: "毛穴クレンジングと、引き締めパック", vi: "làm sạch lỗ chân lông và mặt nạ săn da", en: "pore cleansing and a firming pack" } },
          { ref: "B2-8", up: "B4-2", k: { ja: "保湿も、首と肩の手のケアも", vi: "có cả dưỡng ẩm và tay làm cổ vai", en: "moisture, and hands-on neck and shoulders" } }
        ] }
    ]
  },

  sets: {
    // 21/12 lần 3 (giám đốc: "12% chỉ là mốc tham khảo, còn phải dựa vào thực tế"): giá set đặt theo từng set, không theo một tỷ lệ cố định.
    // sum = tổng giá lẻ thật của các món (phải khớp giá trong A/B). view = thứ tự hiển thị từ rẻ đến cao, mã D-1…D-4 giữ nguyên.
    no: "D", en: "SET MENU", view: [4, 5, 1, 0, 2, 3],
    t: { ja: "Yume Beauty Spa & Nail 限定セットメニュー", vi: "Combo riêng của Yume Beauty Spa & Nail", en: "Yume Beauty Spa & Nail set menus" },
    nav: { ja: "セットメニュー", vi: "Combo", en: "Sets" }, navd: { ja: "フェイシャル＋ネイル", vi: "Da mặt + móng", en: "Facial + nails" }, // chữ trên nút D đầu trang; giá thấp nhất tự lấy từ items
    note: { ja: "まとめて受けると、単品よりお得なセットです。", vi: "Làm cùng một lần đến, giá rẻ hơn mua lẻ.", en: "Book together in one visit and pay less than singles." },
    items: [
      { n: { ja: "Hand & Foot Set", vi: "Hand & Foot Set (combo tay + chân)", en: "Hand & Foot Set" }, d: { ja: "ハンド＋フット ワンカラー（約120分）", vi: "Gel một màu tay + chân (khoảng 120 phút)", en: "Hand and foot, one colour (about 120 min)" }, sum: 12100, price: 11000 },
      { n: { ja: "Beauty Set", vi: "Beauty Set (gel tay + da mặt)", en: "Beauty Set" }, d: { ja: "ハンドワンカラー＋うるおいベーシックフェイシャル（約100分）", vi: "Gel tay một màu + chăm sóc da cấp ẩm cơ bản (khoảng 100 phút)", en: "Hand one colour + Pure Moist Facial (about 100 min)" }, sum: 11000, price: 9900 },
      { n: { ja: "Luxury Set", vi: "Luxury Set (mẫu Trend + cấp ẩm chuyên sâu)", en: "Luxury Set" }, d: { ja: "定額Trend＋アクアヴェール 集中保湿フェイシャル（約150分）", vi: "Mẫu cố định Trend + cấp ẩm chuyên sâu Aqua Veil (khoảng 150 phút)", en: "Set design Trend + Aqua Veil Moisture Facial (about 150 min)" }, sum: 15400, price: 13750 },
      { n: { ja: "Yume Special Set", vi: "Yume Special Set (tay + chân + da mặt)", en: "Yume Special Set" }, d: { ja: "ハンド＋フット ワンカラー＋うるおいベーシックフェイシャル（約160分）", vi: "Gel một màu tay + chân + chăm sóc da cấp ẩm cơ bản (khoảng 160 phút)", en: "Hand and foot one colour + Pure Moist Facial (about 160 min)" }, sum: 17600, price: 15400 },
      { isnew: true, n: { ja: "Petit Set", vi: "Petit Set (da mặt + dũa móng)", en: "Petit Set" }, d: { ja: "うるおいベーシックフェイシャル＋爪の長さ・形整え（約50分・ジェルなし）", vi: "Chăm sóc da cấp ẩm cơ bản + cắt dũa móng tay (khoảng 50 phút, không sơn gel)", en: "Pure Moist Facial + nail length and shape (about 50 min, no gel)" }, sum: 6600, price: 5980 },
      { isnew: true, n: { ja: "Hand Care Set", vi: "Hand Care Set (da mặt + chăm sóc móng tay)", en: "Hand Care Set" }, d: { ja: "うるおいベーシックフェイシャル＋ハンドネイルケア（約70分・ジェルなし）", vi: "Chăm sóc da cấp ẩm cơ bản + gói chăm sóc móng tay (khoảng 70 phút, không sơn gel)", en: "Pure Moist Facial + hand nail care (about 70 min, no gel)" }, sum: 8800, price: 7700 }
    ]
  },

  // Ưu đãi khai trương (tệp gốc: "オープン記念限定価格"). Chỉ ghi giá ưu đãi + điều kiện.
  opening: {
    en: "GRAND OPENING",
    t: { ja: "オープン記念 初回限定クーポン", vi: "Ưu đãi khai trương cho lần đầu", en: "Grand opening offers for first visits" },
    cond: { ja: "※ご新規様のみ・お一人様1回限り・税込。ソフトジェルの付け替えオフは無料です。\n※先着50名様（12月12日以降のご来店順）は、初回限定価格を含むすべてのメニューから500円引き（minimo・Nailieからのご予約は対象外）。\n※ほかの割引との併用はできません。2027年1月25日（月）まで。", vi: "※ Chỉ khách mới, mỗi người 1 lần, đã gồm thuế. Tháo gel mềm khi làm mới miễn phí.\n※ 50 khách đầu tiên (tính từ 12/12) được giảm thêm ¥500 cho mọi dịch vụ, kể cả giá lần đầu (không áp dụng khi đặt qua minimo, Nailie).\n※ Không cộng với ưu đãi khác. Đến hết 25/1/2027 (thứ Hai).", en: "* New customers only, once per person, tax included. Soft-gel removal is free with a new set.\n* The first 50 customers (counted from 12 Dec) get ¥500 off any menu, including first-visit prices (not for bookings via minimo or Nailie).\n* Not combined with other discounts. Until Mon 25 Jan 2027." },
    items: [
      { n: { ja: "ワンカラー・ラメグラデーション", vi: "Gel một màu · ombre nhũ", en: "One colour · glitter gradient" }, price: 4500 },
      { n: { ja: "マグネット・フラッシュ", vi: "Mắt mèo · flash", en: "Magnet · flash" }, price: 4980 },
      { n: { ja: "定額 Simple", vi: "Mẫu cố định Simple", en: "Set design Simple" }, price: 5500 },
      { n: { ja: "定額 Trend", vi: "Mẫu cố định Trend", en: "Set design Trend" }, price: 6600 },
      { n: { ja: "長さ出し10本＋ワンカラー", vi: "Nối 10 móng + gel một màu", en: "10 extensions + one colour" }, price: 9900 },
      { n: { ja: "フットワンカラー", vi: "Gel chân một màu", en: "Foot, one colour" }, price: 5500 },
      { n: { ja: "ワンカラー＋フェイシャル40分", vi: "Gel tay một màu + da mặt 40 phút", en: "One colour + 40-minute facial" }, price: 8800 },
      { n: { ja: "毛穴クレンジングフェイシャル60分", vi: "Da mặt làm sạch lỗ chân lông 60 phút", en: "Pore cleanse facial, 60 min" }, price: 7700 }
      // 21/12/2026: bỏ dòng "光ムダ毛ケア VIO ¥4,950" vì giá thường mới của VIO = ¥4,950 (50 khách đầu vẫn −¥500 → ¥4,450).
    ]
  },

  // Học sinh giảm 15% (giám đốc 21/12/2026: "chính sách giảm giá 15% cho học sinh đến hết cấp 3").
  // Chỉ món lẻ, giảm trên giá niêm yết hiện hành (không phải "giá gốc" → không vướng 二重価格). Không cộng dồn với ưu đãi khác.
  // Square / app nội bộ: cần thêm mục giảm "学割15%" (làm khi cập nhật app).
  student: {
    en: "STUDENT DISCOUNT",
    t: { ja: "学割 15％オフ（小学生・中学生・高校生）", vi: "Học sinh giảm 15% (tiểu học, THCS, THPT)", en: "Students 15% off (elementary to high school)" },
    short: { ja: "学割：小・中・高校生は単品メニュー15％オフ（学生証をご提示ください。ほかの割引との併用不可）", vi: "Học sinh tiểu học, THCS, THPT: giảm 15% dịch vụ lẻ (xuất trình thẻ học sinh; không cộng ưu đãi khác)", en: "Students (elementary to high school): 15% off single services (show your student ID; not combined with other offers)" },
    cond: { ja: "※単品メニューが15％OFFになります（学生証などをご提示ください）。\n※クーポン・セット・コース・プリヴェ・キッズメニュー・モデル料金との併用はできません。\n※小学生の方は保護者同伴、18歳未満の方の光ムダ毛ケアは保護者の同意書が必要です。", vi: "※ Giảm 15% dịch vụ lẻ (vui lòng xuất trình thẻ học sinh).\n※ Không áp dụng cùng ưu đãi, combo, gói, Privé, menu trẻ em và giá làm mẫu.\n※ Học sinh tiểu học đi cùng phụ huynh; dưới 18 tuổi chăm sóc lông cần giấy đồng ý của phụ huynh.", en: "* 15% off single services (please show your student ID).\n* Not combined with coupons, sets, courses, Privé, kids' menus or model prices.\n* Elementary students come with a parent; under-18s need parental consent for light-based hair care." }
  },

  ui: {
    ja: { title: "メニュー・料金", lead: "表示価格はすべて税込です。施術時間は目安です。", time: "時間目安", price: "料金", min: "分", from: "〜", free: "無料", soon: "準備中", ask: "店頭でご案内", sum: "単品合計", setp: "セット料金", coupon: "初回限定", star: "看板メニュー", inc: "内容", who: "こんな方に", pain: "お悩み", care: "ケア", flow: "進め方", why: "選ぶ理由", pay1: "ご契約時", pay2: "3回目のあと", try1: "まず1回だけ試すなら", times: "回", photo: "「当店施術例」の写真は、当店で施術したネイルのデザイン例です。料金は使用するパーツやデザインにより異なります。店内の写真は当店で撮影したものです（キッズの図はイラストです）。", extra: "追加料金が発生する場合は、施術前に料金をご案内し、お客様のご了承をいただいてから施術を行います。", artist: "ネイリスト作品", real: "当店施術例", salon: "店内", illust: "イラスト", stock: "イメージ", dur: "所要時間", rec: "おすすめ", more: "くわしい条件", offlink: "オフ料金を見る", toc: "目次", six: "6回コース", twelve: "12回コース", five: "5回コース", per: "1回あたり", all: "全メニュー・料金を見る", pick: "メニューを選ぶ" },
    vi: { title: "Bảng giá", artist: "Mẫu thợ Yume", lead: "Giá đã gồm thuế. Thời gian chỉ là ước tính.", time: "Thời gian", price: "Giá", min: " phút", from: "từ ", free: "Miễn phí", soon: "Đang chuẩn bị", ask: "Tư vấn tại quán", sum: "Tổng giá lẻ", setp: "Giá combo", coupon: "Lần đầu", star: "Mẫu nổi bật", inc: "Gồm", who: "Phù hợp", pain: "Vấn đề", care: "Cách chăm", flow: "Chăm thế nào", why: "Vì sao chọn", pay1: "Khi ký", pay2: "Sau lần 3", try1: "Muốn thử 1 lần trước", times: " lần", photo: "Ảnh có nhãn \"Mẫu tiệm làm\" là móng do Yume làm. Đây là mẫu tham khảo; giá thay đổi theo phụ kiện và kiểu vẽ. Ảnh không gian chụp tại tiệm (hình cho bé là hình vẽ).", extra: "Nếu có phát sinh phí, tiệm báo giá trước và chỉ làm khi bạn đồng ý.", real: "Mẫu tiệm làm", salon: "Tại tiệm", illust: "Hình vẽ", stock: "Ảnh minh họa", dur: "Thời gian", rec: "Nổi bật", more: "Điều kiện chi tiết", offlink: "Xem giá tháo gel", toc: "Mục lục", six: "Gói 6 lần", twelve: "Gói 12 lần", five: "Gói 5 lần", per: "mỗi lần", all: "Xem toàn bộ bảng giá", pick: "Chọn nhóm dịch vụ" },
    en: { title: "Menu & prices", artist: "By our artists", lead: "All prices include tax. Times are approximate.", time: "Time", price: "Price", min: " min", from: "from ", free: "Free", soon: "Coming soon", ask: "Ask at the salon", sum: "Separately", setp: "Set price", coupon: "First visit", star: "Signature", inc: "Includes", who: "Ideal for", pain: "Concern", care: "Care", flow: "How it works", why: "Why choose it", pay1: "At signing", pay2: "After 3rd visit", try1: "Try one visit first", times: " visits", photo: "Photos marked \"Done at Yume\" show nails we did. They are design examples; prices vary with the parts and design you choose. Salon photos were taken at Yume (the kids' chart is a drawing).", extra: "If anything costs extra, we tell you the price before we start and go ahead only with your agreement.", real: "Done at Yume", salon: "At the salon", illust: "Drawing", stock: "Sample image", dur: "Time", rec: "Featured", more: "Full conditions", offlink: "See removal prices", toc: "Contents", six: "6 visits", twelve: "12 visits", five: "5 visits", per: "per visit", all: "See all prices", pick: "Choose a category" }
  }
};
