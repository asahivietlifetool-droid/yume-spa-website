// TỆP SINH TỰ ĐỘNG – không sửa tay. Nguồn: assets/js/menu-data.js (= YumeSpa Menu.docx).
// Dựng lại: node line-bot/tools/build-kb.mjs
export const KB = {
 "source": "assets/js/menu-data.js",
 "cats": [
  {
   "id": "hand",
   "no": "01",
   "t": {
    "ja": "ハンドネイル",
    "vi": "Nail tay",
    "en": "Hand nails"
   },
   "note": {
    "ja": "基本の甘皮ケア・爪の形整えを含みます。",
    "vi": "Đã gồm chăm sóc da quanh móng và tạo dáng móng cơ bản.",
    "en": "Basic cuticle care and nail shaping included."
   },
   "hasTime": true
  },
  {
   "id": "fixed",
   "no": "02",
   "t": {
    "ja": "定額デザイン",
    "vi": "Gel mẫu cố định",
    "en": "Set designs"
   },
   "note": {
    "ja": "店内のサンプルからお選びいただけます。カラー変更は無料、規定外のパーツは別料金となります。",
    "vi": "Chọn từ bảng mẫu tại tiệm. Đổi màu miễn phí; đá, phụ kiện ngoài mẫu tính thêm.",
    "en": "Choose from our in-salon samples. Colour changes are free; parts outside the sample are extra."
   },
   "hasTime": true
  },
  {
   "id": "custom",
   "no": "03",
   "t": {
    "ja": "持ち込みデザイン",
    "vi": "Mẫu theo ảnh bạn mang đến",
    "en": "Bring your own design"
   },
   "note": {
    "ja": "特殊アート・大型パーツ・3Dアートは、事前にお見積もりいたします。",
    "vi": "Vẽ đặc biệt, phụ kiện lớn, vẽ 3D: báo giá trước khi làm.",
    "en": "Special art, large parts and 3D art are quoted before we start."
   },
   "hasTime": true
  },
  {
   "id": "tips",
   "no": "04",
   "t": {
    "ja": "チップ長さ出し",
    "vi": "Nối móng (gel tip)",
    "en": "Gel tip extensions"
   },
   "note": {
    "ja": "標準Mサイズのチップ10本分を含みます。長さ出し料金を重複してご請求することはございません。",
    "vi": "Đã gồm 10 móng tip cỡ M tiêu chuẩn; không tính phí nối hai lần.",
    "en": "Includes 10 standard M-size tips; the extension fee is never charged twice."
   },
   "hasTime": true
  },
  {
   "id": "foot",
   "no": "05",
   "t": {
    "ja": "フットネイル",
    "vi": "Nail chân",
    "en": "Foot nails"
   },
   "hasTime": true
  },
  {
   "id": "care",
   "no": "06",
   "t": {
    "ja": "ネイルケア",
    "vi": "Chăm sóc móng",
    "en": "Nail care"
   },
   "hasTime": false
  },
  {
   "id": "addon",
   "no": "07",
   "t": {
    "ja": "オプション",
    "vi": "Tùy chọn thêm",
    "en": "Add-ons"
   },
   "hasTime": false
  },
  {
   "id": "off",
   "no": "08",
   "t": {
    "ja": "付け替えオフ",
    "vi": "Tháo gel khi làm bộ mới",
    "en": "Removal with a new set"
   },
   "hasTime": false
  },
  {
   "id": "offonly",
   "no": "09",
   "t": {
    "ja": "オフのみ",
    "vi": "Chỉ tháo gel",
    "en": "Removal only"
   },
   "hasTime": false
  },
  {
   "id": "facial",
   "no": "10",
   "t": {
    "ja": "フェイシャル",
    "vi": "Chăm sóc da mặt",
    "en": "Facial care"
   },
   "note": {
    "ja": "表示価格は基本コースの税込料金で、オプションなしでも表示価格でご利用いただけます。オプション追加をご希望の場合は、施術前に内容と追加料金をご案内し、ご同意をいただいてから施術いたします。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。",
    "vi": "Giá hiển thị là giá gói cơ bản đã gồm thuế, không thêm gì vẫn đúng giá này. Nếu bạn muốn thêm tùy chọn, chúng tôi báo rõ nội dung và phụ phí trước, bạn đồng ý rồi mới làm. Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.",
    "en": "Prices shown are for the basic course, tax included, and you can have the basic course at that price. If you would like add-ons, we explain them and the extra cost first and start only once you agree. Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment."
   },
   "hasTime": true
  }
 ],
 "items": [
  {
   "id": "hand.1",
   "cat": "hand",
   "n": {
    "ja": "クリアジェル",
    "vi": "Gel trong",
    "en": "Clear gel"
   },
   "min": 45,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.2",
   "cat": "hand",
   "n": {
    "ja": "ワンカラー",
    "vi": "Gel một màu",
    "en": "One colour"
   },
   "min": 60,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.3",
   "cat": "hand",
   "n": {
    "ja": "ラメグラデーション",
    "vi": "Ombre nhũ",
    "en": "Glitter gradient"
   },
   "min": 60,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.4",
   "cat": "hand",
   "n": {
    "ja": "マグネット・フラッシュ",
    "vi": "Mắt mèo · flash",
    "en": "Magnet · flash"
   },
   "min": 70,
   "price": 6050,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.5",
   "cat": "hand",
   "n": {
    "ja": "ミラー・オーロラ",
    "vi": "Tráng gương · aurora",
    "en": "Mirror · aurora"
   },
   "min": 70,
   "price": 6600,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.6",
   "cat": "hand",
   "n": {
    "ja": "カラーグラデーション",
    "vi": "Ombre màu",
    "en": "Colour gradient"
   },
   "min": 75,
   "price": 6600,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.7",
   "cat": "hand",
   "n": {
    "ja": "フレンチ",
    "vi": "French",
    "en": "French"
   },
   "min": 75,
   "price": 7150,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "hand.8",
   "cat": "hand",
   "n": {
    "ja": "メンズジェルネイル",
    "vi": "Gel cho nam",
    "en": "Men's gel nails"
   },
   "min": 60,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "fixed.1",
   "cat": "fixed",
   "n": {
    "ja": "Simple",
    "vi": "Simple",
    "en": "Simple"
   },
   "d": {
    "ja": "アート2本程度／オフィス・上品なデザイン",
    "vi": "Khoảng 2 móng vẽ; nhẹ nhàng, hợp đi làm",
    "en": "About 2 art nails; understated, office-friendly"
   },
   "min": 75,
   "price": 6600,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "fixed.2",
   "cat": "fixed",
   "n": {
    "ja": "Trend",
    "vi": "Trend",
    "en": "Trend"
   },
   "d": {
    "ja": "アート4〜6本程度／韓国ネイル・季節限定",
    "vi": "Khoảng 4–6 móng vẽ; kiểu Hàn, mẫu theo mùa",
    "en": "About 4–6 art nails; Korean style, seasonal"
   },
   "min": 90,
   "price": 7700,
   "from": false,
   "free": false,
   "soon": false,
   "star": true
  },
  {
   "id": "fixed.3",
   "cat": "fixed",
   "n": {
    "ja": "Premium",
    "vi": "Premium",
    "en": "Premium"
   },
   "d": {
    "ja": "アート6〜10本程度／ブライダル・ワンホン",
    "vi": "Khoảng 6–10 móng vẽ; cô dâu, kiểu wanghong",
    "en": "About 6–10 art nails; bridal, wanghong style"
   },
   "min": 120,
   "price": 9900,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "custom.1",
   "cat": "custom",
   "n": {
    "ja": "アート2本",
    "vi": "Vẽ 2 móng",
    "en": "Art on 2 nails"
   },
   "min": 75,
   "price": 6600,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "custom.2",
   "cat": "custom",
   "n": {
    "ja": "アート4本",
    "vi": "Vẽ 4 móng",
    "en": "Art on 4 nails"
   },
   "min": 90,
   "price": 7700,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "custom.3",
   "cat": "custom",
   "n": {
    "ja": "アート6本",
    "vi": "Vẽ 6 móng",
    "en": "Art on 6 nails"
   },
   "min": 105,
   "price": 8800,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "custom.4",
   "cat": "custom",
   "n": {
    "ja": "アート10本",
    "vi": "Vẽ 10 móng",
    "en": "Art on 10 nails"
   },
   "min": 120,
   "price": 11000,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "custom.5",
   "cat": "custom",
   "n": {
    "ja": "プレミアムアート",
    "vi": "Vẽ cao cấp",
    "en": "Premium art"
   },
   "min": 150,
   "price": 13200,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.1",
   "cat": "tips",
   "n": {
    "ja": "ワンカラー・ラメグラ",
    "vi": "Một màu · ombre nhũ",
    "en": "One colour · glitter gradient"
   },
   "min": 120,
   "price": 11000,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.2",
   "cat": "tips",
   "n": {
    "ja": "マグネット・フラッシュ",
    "vi": "Mắt mèo · flash",
    "en": "Magnet · flash"
   },
   "min": 130,
   "price": 11550,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.3",
   "cat": "tips",
   "n": {
    "ja": "カラーグラデーション",
    "vi": "Ombre màu",
    "en": "Colour gradient"
   },
   "min": 135,
   "price": 12100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.4",
   "cat": "tips",
   "n": {
    "ja": "フレンチ",
    "vi": "French",
    "en": "French"
   },
   "min": 135,
   "price": 12650,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.5",
   "cat": "tips",
   "n": {
    "ja": "定額 Simple",
    "vi": "Mẫu cố định Simple",
    "en": "Set design Simple"
   },
   "min": 135,
   "price": 12100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.6",
   "cat": "tips",
   "n": {
    "ja": "定額 Trend",
    "vi": "Mẫu cố định Trend",
    "en": "Set design Trend"
   },
   "min": 150,
   "price": 13200,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.7",
   "cat": "tips",
   "n": {
    "ja": "アート6本",
    "vi": "Vẽ 6 móng",
    "en": "Art on 6 nails"
   },
   "min": 165,
   "price": 14300,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "tips.8",
   "cat": "tips",
   "n": {
    "ja": "フルアート",
    "vi": "Vẽ toàn bộ",
    "en": "Full art"
   },
   "min": 180,
   "price": 16500,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.1",
   "cat": "foot",
   "n": {
    "ja": "フットワンカラー",
    "vi": "Gel chân một màu",
    "en": "Foot, one colour"
   },
   "min": 60,
   "price": 6600,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.2",
   "cat": "foot",
   "n": {
    "ja": "ラメグラデーション",
    "vi": "Ombre nhũ",
    "en": "Glitter gradient"
   },
   "min": 60,
   "price": 6600,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.3",
   "cat": "foot",
   "n": {
    "ja": "マグネット・フラッシュ",
    "vi": "Mắt mèo · flash",
    "en": "Magnet · flash"
   },
   "min": 75,
   "price": 7700,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.4",
   "cat": "foot",
   "n": {
    "ja": "親指2本アート",
    "vi": "Vẽ 2 móng cái",
    "en": "Art on both big toes"
   },
   "min": 75,
   "price": 7700,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.5",
   "cat": "foot",
   "n": {
    "ja": "定額デザイン",
    "vi": "Mẫu cố định",
    "en": "Set design"
   },
   "min": 90,
   "price": 8800,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.6",
   "cat": "foot",
   "n": {
    "ja": "フルアート",
    "vi": "Vẽ toàn bộ",
    "en": "Full art"
   },
   "min": 120,
   "price": 9900,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.7",
   "cat": "foot",
   "n": {
    "ja": "フットケア（ジェルなし）",
    "vi": "Chăm sóc móng chân (không sơn gel)",
    "en": "Foot care (no gel)"
   },
   "min": 45,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.8",
   "cat": "foot",
   "n": {
    "ja": "足裏角質ケア",
    "vi": "Chăm sóc da chai lòng bàn chân",
    "en": "Sole callus care"
   },
   "min": 30,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "foot.9",
   "cat": "foot",
   "n": {
    "ja": "ワンカラー＋角質ケア",
    "vi": "Gel một màu + chăm sóc da chai",
    "en": "One colour + callus care"
   },
   "min": 90,
   "price": 8800,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.1",
   "cat": "care",
   "n": {
    "ja": "爪の長さ・形整え",
    "vi": "Cắt và tạo dáng móng",
    "en": "Length and shape"
   },
   "min": null,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.2",
   "cat": "care",
   "n": {
    "ja": "甘皮ケア",
    "vi": "Chăm sóc da quanh móng",
    "en": "Cuticle care"
   },
   "min": null,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.3",
   "cat": "care",
   "n": {
    "ja": "ハンドネイルケアセット",
    "vi": "Gói chăm sóc móng tay",
    "en": "Hand nail care set"
   },
   "min": null,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.4",
   "cat": "care",
   "n": {
    "ja": "メンズネイルケア",
    "vi": "Chăm sóc móng cho nam",
    "en": "Men's nail care"
   },
   "min": null,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.5",
   "cat": "care",
   "n": {
    "ja": "オフ後のネイルケア追加",
    "vi": "Thêm chăm sóc móng sau khi tháo gel",
    "en": "Nail care after removal (add-on)"
   },
   "min": null,
   "price": 1650,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.6",
   "cat": "care",
   "n": {
    "ja": "保湿ハンドパック",
    "vi": "Ủ ẩm tay",
    "en": "Moisturising hand pack"
   },
   "min": null,
   "price": 550,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "care.7",
   "cat": "care",
   "n": {
    "ja": "保湿フットパック",
    "vi": "Ủ ẩm chân",
    "en": "Moisturising foot pack"
   },
   "min": null,
   "price": 880,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.1",
   "cat": "addon",
   "n": {
    "ja": "カラー1色追加",
    "vi": "Thêm 1 màu",
    "en": "Extra colour"
   },
   "min": null,
   "price": 330,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.2",
   "cat": "addon",
   "n": {
    "ja": "ラメ追加（1本）",
    "vi": "Thêm nhũ (1 móng)",
    "en": "Glitter (per nail)"
   },
   "min": null,
   "price": 220,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.3",
   "cat": "addon",
   "n": {
    "ja": "マグネット追加（1本）",
    "vi": "Thêm mắt mèo (1 móng)",
    "en": "Magnet (per nail)"
   },
   "min": null,
   "price": 220,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.4",
   "cat": "addon",
   "n": {
    "ja": "ミラー・オーロラ追加（1本）",
    "vi": "Thêm tráng gương · aurora (1 móng)",
    "en": "Mirror · aurora (per nail)"
   },
   "min": null,
   "price": 330,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.5",
   "cat": "addon",
   "n": {
    "ja": "ベースカラー追加",
    "vi": "Thêm màu nền",
    "en": "Base colour"
   },
   "min": null,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.6",
   "cat": "addon",
   "n": {
    "ja": "小ストーン・パーツ（1個）",
    "vi": "Đá, phụ kiện nhỏ (1 cái)",
    "en": "Small stone or part (each)"
   },
   "min": null,
   "price": 110,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.7",
   "cat": "addon",
   "n": {
    "ja": "大型パーツ（1個）",
    "vi": "Phụ kiện lớn (1 cái)",
    "en": "Large part (each)"
   },
   "min": null,
   "price": 550,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.8",
   "cat": "addon",
   "n": {
    "ja": "3Dアート（1本）",
    "vi": "Vẽ 3D (1 móng)",
    "en": "3D art (per nail)"
   },
   "min": null,
   "price": 880,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.9",
   "cat": "addon",
   "n": {
    "ja": "亀裂補修（1本）",
    "vi": "Sửa móng nứt (1 móng)",
    "en": "Crack repair (per nail)"
   },
   "min": null,
   "price": 550,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.10",
   "cat": "addon",
   "n": {
    "ja": "長さ出し（1本）",
    "vi": "Nối 1 móng",
    "en": "Extension (per nail)"
   },
   "min": null,
   "price": 770,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.11",
   "cat": "addon",
   "n": {
    "ja": "長さ出し（10本・施術に追加）",
    "vi": "Nối 10 móng (thêm vào dịch vụ)",
    "en": "Extensions, 10 nails (added to a service)"
   },
   "min": null,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.12",
   "cat": "addon",
   "n": {
    "ja": "Lサイズ追加（10本）",
    "vi": "Tip cỡ L (10 móng)",
    "en": "L-size tips (10 nails)"
   },
   "min": null,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.13",
   "cat": "addon",
   "n": {
    "ja": "XLサイズ追加（10本）",
    "vi": "Tip cỡ XL (10 móng)",
    "en": "XL-size tips (10 nails)"
   },
   "min": null,
   "price": 1650,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.14",
   "cat": "addon",
   "n": {
    "ja": "2XLサイズ追加（10本）",
    "vi": "Tip cỡ 2XL (10 móng)",
    "en": "2XL-size tips (10 nails)"
   },
   "min": null,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.15",
   "cat": "addon",
   "n": {
    "ja": "3XLサイズ追加（10本）",
    "vi": "Tip cỡ 3XL (10 móng)",
    "en": "3XL-size tips (10 nails)"
   },
   "min": null,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.16",
   "cat": "addon",
   "n": {
    "ja": "5XLサイズ追加（10本）",
    "vi": "Tip cỡ 5XL (10 móng)",
    "en": "5XL-size tips (10 nails)"
   },
   "min": null,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "addon.17",
   "cat": "addon",
   "n": {
    "ja": "パラジェル変更（導入後）",
    "vi": "Đổi sang Paragel (khi tiệm có)",
    "en": "Switch to Paragel (once available)"
   },
   "min": null,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.1",
   "cat": "off",
   "n": {
    "ja": "ご新規様ソフトジェル付替オフ",
    "vi": "Khách mới: tháo gel mềm khi làm bộ mới",
    "en": "First visit: soft gel removal with a new set"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": true,
   "soon": false,
   "star": false
  },
  {
   "id": "off.2",
   "cat": "off",
   "n": {
    "ja": "自店ハンドオフ（4週間以内）",
    "vi": "Tháo gel tay làm tại Yume (trong 4 tuần)",
    "en": "Yume hand gel (within 4 weeks)"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": true,
   "soon": false,
   "star": false
  },
  {
   "id": "off.3",
   "cat": "off",
   "n": {
    "ja": "自店ハンドオフ（4週間超）",
    "vi": "Tháo gel tay làm tại Yume (sau 4 tuần)",
    "en": "Yume hand gel (after 4 weeks)"
   },
   "min": null,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.4",
   "cat": "off",
   "n": {
    "ja": "他店ソフトジェル付替オフ",
    "vi": "Tháo gel mềm của tiệm khác",
    "en": "Soft gel from another salon"
   },
   "min": null,
   "price": 1650,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.5",
   "cat": "off",
   "n": {
    "ja": "チップ長さ出し付替オフ",
    "vi": "Tháo móng nối tip",
    "en": "Tip extensions"
   },
   "min": null,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.6",
   "cat": "off",
   "n": {
    "ja": "ハードジェル・スカルプ付替オフ",
    "vi": "Tháo gel cứng, móng đắp",
    "en": "Hard gel or sculpted nails"
   },
   "min": null,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.7",
   "cat": "off",
   "n": {
    "ja": "自店フット付替オフ（6週間以内）",
    "vi": "Tháo gel chân làm tại Yume (trong 6 tuần)",
    "en": "Yume foot gel (within 6 weeks)"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": true,
   "soon": false,
   "star": false
  },
  {
   "id": "off.8",
   "cat": "off",
   "n": {
    "ja": "自店フット付替オフ（6週間超）",
    "vi": "Tháo gel chân làm tại Yume (sau 6 tuần)",
    "en": "Yume foot gel (after 6 weeks)"
   },
   "min": null,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.9",
   "cat": "off",
   "n": {
    "ja": "他店フット付替オフ",
    "vi": "Tháo gel chân của tiệm khác",
    "en": "Foot gel from another salon"
   },
   "min": null,
   "price": 1650,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "off.10",
   "cat": "off",
   "n": {
    "ja": "大型パーツ・埋め尽くしオフ（1本）",
    "vi": "Tháo phụ kiện lớn, móng đính kín (1 móng)",
    "en": "Large parts or fully covered nail (per nail)"
   },
   "min": null,
   "price": 330,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.1",
   "cat": "offonly",
   "n": {
    "ja": "自店ソフトジェル",
    "vi": "Gel mềm làm tại Yume",
    "en": "Soft gel done at Yume"
   },
   "min": null,
   "price": 2750,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.2",
   "cat": "offonly",
   "n": {
    "ja": "他店ソフトジェル",
    "vi": "Gel mềm của tiệm khác",
    "en": "Soft gel from another salon"
   },
   "min": null,
   "price": 3850,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.3",
   "cat": "offonly",
   "n": {
    "ja": "自店チップ長さ出し",
    "vi": "Móng nối tip làm tại Yume",
    "en": "Tip extensions done at Yume"
   },
   "min": null,
   "price": 3850,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.4",
   "cat": "offonly",
   "n": {
    "ja": "他店チップ長さ出し",
    "vi": "Móng nối tip của tiệm khác",
    "en": "Tip extensions from another salon"
   },
   "min": null,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.5",
   "cat": "offonly",
   "n": {
    "ja": "ハードジェル・スカルプ",
    "vi": "Gel cứng, móng đắp",
    "en": "Hard gel or sculpted nails"
   },
   "min": null,
   "price": 4400,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.6",
   "cat": "offonly",
   "n": {
    "ja": "自店フットオフ",
    "vi": "Gel chân làm tại Yume",
    "en": "Foot gel done at Yume"
   },
   "min": null,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "offonly.7",
   "cat": "offonly",
   "n": {
    "ja": "他店フットオフ",
    "vi": "Gel chân của tiệm khác",
    "en": "Foot gel from another salon"
   },
   "min": null,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "facial.1",
   "cat": "facial",
   "n": {
    "ja": "ベーシック保湿フェイシャル",
    "vi": "Facial dưỡng ẩm cơ bản",
    "en": "Basic moisturising facial"
   },
   "min": 40,
   "price": 5500,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "facial.2",
   "cat": "facial",
   "n": {
    "ja": "うるおいマスクコース",
    "vi": "Facial mặt nạ dưỡng ẩm",
    "en": "Hydrating mask course"
   },
   "min": 60,
   "price": 7700,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "facial.3",
   "cat": "facial",
   "n": {
    "ja": "毛穴クレンジングコース",
    "vi": "Facial làm sạch lỗ chân lông",
    "en": "Pore cleansing course"
   },
   "min": 60,
   "price": 8800,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "facial.4",
   "cat": "facial",
   "n": {
    "ja": "プレミアムフェイシャル",
    "vi": "Facial cao cấp",
    "en": "Premium facial"
   },
   "min": 90,
   "price": 11000,
   "from": true,
   "free": false,
   "soon": false,
   "star": false
  },
  {
   "id": "facial.5",
   "cat": "facial",
   "n": {
    "ja": "ヘッドスパ",
    "vi": "Head spa",
    "en": "Head spa"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": false,
   "soon": true,
   "star": false
  }
 ],
 "sets": [
  {
   "id": "set.1",
   "cat": "set",
   "n": {
    "ja": "Hand & Foot Set",
    "vi": "Hand & Foot Set",
    "en": "Hand & Foot Set"
   },
   "d": {
    "ja": "ハンド＋フット ワンカラー",
    "vi": "Gel một màu tay + chân",
    "en": "Hand and foot, one colour"
   },
   "price": 11000,
   "ask": false
  },
  {
   "id": "set.2",
   "cat": "set",
   "n": {
    "ja": "Beauty Set",
    "vi": "Beauty Set",
    "en": "Beauty Set"
   },
   "d": {
    "ja": "ハンドワンカラー＋ベーシックフェイシャル",
    "vi": "Gel tay một màu + facial dưỡng ẩm cơ bản",
    "en": "Hand one colour + basic moisturising facial"
   },
   "price": null,
   "ask": true
  },
  {
   "id": "set.3",
   "cat": "set",
   "n": {
    "ja": "Luxury Set",
    "vi": "Luxury Set",
    "en": "Luxury Set"
   },
   "d": {
    "ja": "定額Trend＋うるおいフェイシャル",
    "vi": "Mẫu cố định Trend + facial mặt nạ dưỡng ẩm",
    "en": "Set design Trend + hydrating mask facial"
   },
   "price": null,
   "ask": true
  },
  {
   "id": "set.4",
   "cat": "set",
   "n": {
    "ja": "Yume Special Set",
    "vi": "Yume Special Set",
    "en": "Yume Special Set"
   },
   "d": {
    "ja": "ハンド＋フット ワンカラー＋ベーシックフェイシャル",
    "vi": "Gel một màu tay + chân + facial dưỡng ẩm cơ bản",
    "en": "Hand and foot one colour + basic moisturising facial"
   },
   "price": null,
   "ask": true
  }
 ],
 "setsTitle": {
  "ja": "Yume Beauty Spa & Nail 限定セットメニュー",
  "vi": "Combo riêng của Yume Beauty Spa & Nail",
  "en": "Yume Beauty Spa & Nail set menus"
 },
 "opening": {
  "t": {
   "ja": "オープン記念 初回限定クーポン",
   "vi": "Ưu đãi khai trương cho lần đầu",
   "en": "Grand opening offers for first visits"
  },
  "cond": {
   "ja": "ご新規様のみ・お一人様1回限り・税込。ご新規様のソフトジェル付替オフは無料です。さらに先着50名様（12月12日以降のご来店順）は、初回限定価格を含むすべてのメニューから500円引きいたします。この2つ以外の割引との併用はいたしかねます。期間はオープン記念期間中となります（終了日・先着枠の残数はこのページにてお知らせいたします）。",
   "vi": "Chỉ cho khách lần đầu, mỗi người 1 lần, giá đã gồm thuế. Khách mới được tháo gel mềm miễn phí khi làm bộ mới. Thêm nữa, 50 khách đầu tiên (tính theo thứ tự đến tiệm từ 12/12) được giảm thêm ¥500 cho mọi dịch vụ, kể cả giá lần đầu. Không áp dụng cùng ưu đãi nào khác ngoài hai ưu đãi này. Áp dụng trong thời gian khai trương (ngày kết thúc và số suất còn lại sẽ báo trên trang này).",
   "en": "First visits only, once per person, tax included. Soft gel removal is free for first-time guests getting a new set. On top of that, our first 50 guests (in order of visit from 12 December) get a further ¥500 off any service, including first-visit prices. No other offers can be combined with these two. Valid during our opening period (the end date and remaining places will be posted on this page)."
  },
  "items": [
   {
    "id": "open.1",
    "n": {
     "ja": "ワンカラー・ラメグラ",
     "vi": "Gel một màu · ombre nhũ",
     "en": "One colour · glitter gradient"
    },
    "price": 4500
   },
   {
    "id": "open.2",
    "n": {
     "ja": "マグネット・フラッシュ",
     "vi": "Mắt mèo · flash",
     "en": "Magnet · flash"
    },
    "price": 4980
   },
   {
    "id": "open.3",
    "n": {
     "ja": "定額 Simple",
     "vi": "Mẫu cố định Simple",
     "en": "Set design Simple"
    },
    "price": 5500
   },
   {
    "id": "open.4",
    "n": {
     "ja": "定額 Trend",
     "vi": "Mẫu cố định Trend",
     "en": "Set design Trend"
    },
    "price": 6600
   },
   {
    "id": "open.5",
    "n": {
     "ja": "長さ出し10本＋ワンカラー",
     "vi": "Nối 10 móng + gel một màu",
     "en": "10 extensions + one colour"
    },
    "price": 9900
   },
   {
    "id": "open.6",
    "n": {
     "ja": "フットワンカラー",
     "vi": "Gel chân một màu",
     "en": "Foot, one colour"
    },
    "price": 5500
   }
  ]
 }
};
