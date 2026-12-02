// TỆP SINH TỰ ĐỘNG – không sửa tay. Nguồn: assets/js/menu-data.js (= YumeSpa Menu.docx).
// Dựng lại: node line-bot/tools/build-kb.mjs
export const KB = {
 "source": "assets/js/menu-data.js",
 "cats": [
  {
   "id": "hand",
   "no": "A1",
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
   "no": "A2",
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
   "no": "A3",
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
   "no": "A4",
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
   "no": "A5",
   "t": {
    "ja": "フットネイル",
    "vi": "Nail chân",
    "en": "Foot nails"
   },
   "hasTime": true
  },
  {
   "id": "care",
   "no": "A6",
   "t": {
    "ja": "ネイルケア",
    "vi": "Chăm sóc móng",
    "en": "Nail care"
   },
   "hasTime": false
  },
  {
   "id": "addon",
   "no": "A7",
   "t": {
    "ja": "オプション",
    "vi": "Tùy chọn thêm",
    "en": "Add-ons"
   },
   "hasTime": false
  },
  {
   "id": "off",
   "no": "A8",
   "t": {
    "ja": "付け替えオフ",
    "vi": "Tháo gel khi làm bộ mới",
    "en": "Removal with a new set"
   },
   "hasTime": false
  },
  {
   "id": "offonly",
   "no": "A9",
   "t": {
    "ja": "オフのみ",
    "vi": "Chỉ tháo gel",
    "en": "Removal only"
   },
   "hasTime": false
  },
  {
   "id": "facial",
   "no": "B1",
   "t": {
    "ja": "フェイシャル",
    "vi": "Chăm sóc da mặt",
    "en": "Facial care"
   },
   "note": {
    "ja": "ご来店時はまず無料のスコープ肌チェックで、肌の状態を一緒に確認します。表示価格は基本コースの税込料金で、オプションなしでも表示価格でご利用いただけます。オプション追加をご希望の場合は、施術前に内容と追加料金をご案内し、ご同意をいただいてから施術いたします。回数券・コースはご希望の方にのみ、カウンセリングでお肌の状態とご希望をうかがったうえで、内容・総額・有効期限・解約条件を店頭で書面にてご案内します（ご購入は任意で、1回ずつのお支払いも可能です）。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。",
    "vi": "Khi đến tiệm, bạn được soi da miễn phí trước để cùng xem tình trạng da. Giá hiển thị là giá gói cơ bản đã gồm thuế, không thêm gì vẫn đúng giá này. Nếu bạn muốn thêm tùy chọn, chúng tôi báo rõ nội dung và phụ phí trước, bạn đồng ý rồi mới làm. Gói nhiều buổi (liệu trình) chỉ giới thiệu khi bạn muốn: sau khi tư vấn về da và mong muốn của bạn, chúng tôi đưa giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hủy ngay tại quán (mua hay không tùy bạn, trả từng buổi cũng được). Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.",
    "en": "Every visit starts with a free scope skin check so we can look at your skin together. Prices shown are for the basic course, tax included, and you can have the basic course at that price. If you would like add-ons, we explain them and the extra cost first and start only once you agree. Multi-visit courses are offered only if you ask: after a counselling session about your skin and what you would like, we explain the content, total price, validity and cancellation terms in writing at the salon (buying one is optional, and you can always pay per visit). Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment."
   },
   "hasTime": true
  },
  {
   "id": "special",
   "no": "B2",
   "t": {
    "ja": "スペシャルケアコース",
    "vi": "Liệu trình chăm sóc chuyên sâu",
    "en": "Special care courses"
   },
   "note": {
    "ja": "スペシャルケアコースは、ご来店時の無料スコープ肌チェックとカウンセリングで肌の状態とご希望をうかがってから、内容・回数・料金・有効期限を店頭で書面にてご案内します（その日に決めなくても大丈夫です。1回ずつのご利用も可能です）。時間は目安です。当店はリラクゼーションと美容を目的としたサロンで、医療行為は行っておりません。仕上がりには個人差があります。",
    "vi": "Với các liệu trình chuyên sâu, khi đến tiệm bạn được soi da trực tiếp và tư vấn miễn phí; sau khi xem tình trạng da và mong muốn của bạn, tiệm đưa giấy ghi rõ nội dung, số buổi, giá và thời hạn ngay tại quán (không cần quyết trong ngày, làm từng buổi cũng được). Thời gian là ước tính. Yume là salon thư giãn và làm đẹp, không thực hiện hoạt động y tế. Kết quả mỗi người một khác.",
    "en": "For our special care courses, we start with a free scope skin check and counselling at the salon. After looking at your skin and hearing what you would like, we explain the content, number of visits, price and validity in writing (no need to decide on the day, and single visits are fine). Times are approximate. We are a relaxation and beauty salon and do not provide medical treatment. Results vary."
   },
   "hasTime": true
  },
  {
   "id": "light",
   "no": "C1",
   "t": {
    "ja": "光ムダ毛ケア",
    "vi": "Chăm sóc lông bằng ánh sáng",
    "en": "Light-based hair care"
   },
   "note": {
    "ja": "医療行為ではなく、ムダ毛を目立ちにくくする（除毛・減毛）ための美容ケアです。仕上がりには個人差があり、毛が生えなくなることをお約束するものではありません。部位はすべて左右セット、時間は施術の目安です（初回はカウンセリングと肌チェックで約15分多くいただきます）。6回コースは6回を5回分の料金で、購入日から12か月有効です（くわしくは「C4 ムダ毛ケア コース・1年プラン」をご覧ください）。前日までにご自宅でシェービングをお願いします（手の届きにくい背中・うなじは無料でお手伝いします）。眉・目のまわりは施術できません。妊娠中・授乳中の方はお受けできません。日焼け直後の方、肌に炎症のある方、光に反応しやすいお薬を服用中の方は事前にご相談ください。生理中のVIOはお休みです。V・I・Oライン、VIOは16歳以上です。18歳未満の方は保護者の同意書が必要です。ムダ毛ケアは現在、女性のお客様のみ承っております。施術後に赤みやかゆみが続く場合はご連絡ください。",
    "vi": "Đây là chăm sóc làm đẹp giúp lông thưa và mờ đi, không phải hoạt động y tế. Kết quả mỗi người một khác, không cam kết lông sẽ không mọc lại. Mọi vùng đều tính cả hai bên; thời gian là ước tính (lần đầu thêm khoảng 15 phút tư vấn và kiểm tra da). Gói 6 lần: 6 lần trả giá 5 lần, dùng trong 12 tháng kể từ ngày mua (xem mục C4 \"Gói chăm sóc lông\"). Vui lòng cạo lông ở nhà trước ngày hẹn (lưng, gáy khó tự cạo thì nhân viên hỗ trợ miễn phí). Không làm lông mày và vùng quanh mắt. Không nhận khách đang mang thai hoặc cho con bú. Nếu da vừa cháy nắng, đang viêm, hoặc đang uống thuốc nhạy cảm với ánh sáng, hãy hỏi trước. Không làm vùng kín trong kỳ kinh. Vùng kín (V, I, O, VIO) từ 16 tuổi. Dưới 18 tuổi cần giấy đồng ý của phụ huynh. Hiện tiệm chỉ nhận khách nữ cho dịch vụ chăm sóc lông. Nếu sau khi làm da đỏ hoặc ngứa kéo dài, hãy liên hệ tiệm.",
    "en": "A beauty treatment that makes unwanted hair less noticeable (hair reduction). It is not medical treatment. Results vary from person to person, and we cannot promise that hair will stop growing. Every area covers both sides; times are approximate (allow about 15 extra minutes on your first visit for counselling and a skin check). A 6-visit course gives you 6 visits for the price of 5, valid for 12 months from purchase (see C4 \"Hair care courses & 1-year plan\"). Please shave at home the day before (we help with your back and the nape of your neck, free of charge). We do not treat eyebrows or the area around the eyes. We cannot treat you while pregnant or breastfeeding. Please ask first if you have fresh sunburn, inflamed skin, or take medicine that makes skin sensitive to light. No bikini-area care during your period. Bikini areas (V, I, O and VIO) are for guests aged 16 and over. Guests under 18 need a parent's or guardian's written consent. We currently offer hair care for women only. Contact us if redness or itching continues after your visit."
   },
   "hasTime": true
  },
  {
   "id": "kids",
   "no": "C2",
   "t": {
    "ja": "キッズ光ムダ毛ケア",
    "vi": "Chăm sóc lông cho bé",
    "en": "Kids' light-based hair care"
   },
   "note": {
    "ja": "7〜12歳（小学生）の女の子が対象です。毎回保護者の方の同伴と、初回に保護者の同意書が必要です（コースのご契約は保護者の方となります）。お子さまご本人が希望している場合のみ、弱めの設定で痛みを確認しながら行い、初回は小さな範囲で肌の反応を確認します。VIOは行いません。日焼け・ニキビ・肌荒れの部分は避けます。成長とともに毛が濃くなったり増えたりすることがあり、回数が多く必要になる場合があります。医療行為ではなく、仕上がりには個人差があります。13〜17歳の方は大人のメニュー（C1）をご利用いただけます（保護者の同意書が必要です。中学生の方は保護者の方の同伴をお願いします）。",
    "vi": "Dành cho bé gái 7–12 tuổi (học tiểu học). Mỗi lần đều cần phụ huynh đi cùng; lần đầu phụ huynh ký giấy đồng ý (gói do phụ huynh đứng tên). Chỉ làm khi chính bé muốn: máy để mức nhẹ, vừa làm vừa hỏi bé có đau không, lần đầu thử một vùng nhỏ để xem da. Không làm vùng kín. Tránh chỗ da cháy nắng, có mụn hoặc đang kích ứng. Khi lớn lên, lông có thể dày và nhiều thêm, nên có thể cần thêm buổi. Không phải hoạt động y tế; kết quả mỗi người một khác. Từ 13 đến 17 tuổi dùng menu người lớn (C1) (cần giấy đồng ý của phụ huynh; học sinh cấp 2 cần phụ huynh đi cùng).",
    "en": "For girls aged 7–12 (primary school). A parent or guardian must come to every visit and sign a consent form on the first visit (courses are contracted by the parent or guardian). We go ahead only if your child wants it: we use a gentle setting, check for discomfort as we go, and test a small area first. No bikini-area care for children. We avoid sunburned skin, acne and irritated areas. Hair can become thicker or grow back as children get older, so more visits may be needed. This is not medical treatment, and results vary. Guests aged 13–17 can use the adult menu (C1) (a parent's or guardian's written consent is required, and junior-high students need a parent or guardian with them)."
   },
   "hasTime": true
  },
  {
   "id": "wax",
   "no": "C3",
   "t": {
    "ja": "WAXムダ毛ケア",
    "vi": "Wax lông",
    "en": "Waxing"
   },
   "note": {
    "ja": "毛の長さ5mm以上が目安です。ご来店前の2〜3週間はシェービングをお控えください。施術後は一時的に赤みが出ることがあります。妊娠中の方、肌に炎症のある方は事前にご相談ください。生理中のVIOはお休みです。VIOは16歳以上です。18歳未満の方は保護者の同意書が必要です。現在は女性のお客様のみ承っております。医療行為は行っておりません。",
    "vi": "Lông cần dài khoảng 5mm trở lên. Vui lòng không cạo trong 2–3 tuần trước khi đến. Sau khi wax da có thể đỏ nhẹ một lúc. Đang mang thai hoặc da đang viêm thì hãy hỏi trước. Không làm VIO trong kỳ kinh. VIO từ 16 tuổi. Dưới 18 tuổi cần giấy đồng ý của phụ huynh. Hiện tiệm chỉ nhận khách nữ. Tiệm không thực hiện hoạt động y tế.",
    "en": "Hair should be about 5 mm or longer, so please don't shave for 2–3 weeks before your visit. Skin may look a little red for a while afterwards. Please ask first if you are pregnant or have inflamed skin. No VIO during your period. VIO is for guests aged 16 and over. Guests under 18 need a parent's or guardian's written consent. We currently serve women only. We do not provide medical treatment."
   },
   "hasTime": true
  },
  {
   "id": "course",
   "no": "C4",
   "t": {
    "ja": "ムダ毛ケア コース・1年プラン",
    "vi": "Gói chăm sóc lông",
    "en": "Hair care courses & 1-year plan"
   },
   "note": {
    "ja": "光ムダ毛ケア・キッズの6回コースは、各部位の表の「6回コース」の料金で、6回を5回分の料金でご利用いただけます。コース・プランは購入日から有効期限内、ご本人様のみご利用いただけます。妊娠や体調などでご来店が難しくなった場合は、期限の延長をご相談ください。未使用分は「1回あたりの料金×残り回数」でご返金します。総額5万円を超えるコース・プランは、特定商取引法にもとづく書面をお渡しし、8日間のクーリング・オフと中途解約に対応します。ご購入はカウンセリングのあと、内容・総額・有効期限・返金条件を書面でご確認いただいてからとなります（ご購入は任意で、1回ずつのお支払いも可能です）。",
    "vi": "Gói 6 lần (ánh sáng, cả của bé): giá ở cột \"Gói 6 lần\" trong từng bảng, tức 6 lần trả giá 5 lần. Gói chỉ người mua dùng, trong thời hạn tính từ ngày mua. Nếu mang thai hay sức khỏe không cho phép đến tiệm, hãy hỏi để gia hạn. Phần chưa dùng được hoàn tiền theo \"giá mỗi lần × số lần còn lại\". Gói trên ¥50,000 có giấy tờ theo luật 特定商取引法, được hủy không lý do trong 8 ngày và được dừng giữa chừng. Chỉ mua sau buổi tư vấn và khi bạn đã xem giấy ghi rõ nội dung, tổng tiền, thời hạn và điều kiện hoàn tiền (mua hay không tùy bạn, trả từng lần cũng được).",
    "en": "6-visit courses (light-based care, including kids) use the price in the \"6 visits\" column of each table: 6 visits for the price of 5. Courses and plans can only be used by the buyer, within the validity period from the date of purchase. If pregnancy or your health makes visits difficult, ask us about extending the period. Unused visits are refunded at the per-visit price times the visits left. For courses and plans over ¥50,000 we give you the documents required by the Specified Commercial Transactions Act, with an 8-day cooling-off period and mid-term cancellation. You buy only after counselling and after reading the content, total price, validity and refund terms in writing (buying is optional, and you can always pay per visit)."
   },
   "hasTime": false
  }
 ],
 "items": [
  {
   "id": "hand.1",
   "code": "A1-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.2",
   "code": "A1-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.3",
   "code": "A1-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.4",
   "code": "A1-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.5",
   "code": "A1-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.6",
   "code": "A1-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.7",
   "code": "A1-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "hand.8",
   "code": "A1-8",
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
   "ask": false,
   "star": false
  },
  {
   "id": "fixed.1",
   "code": "A2-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "fixed.2",
   "code": "A2-2",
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
   "ask": false,
   "star": true
  },
  {
   "id": "fixed.3",
   "code": "A2-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "custom.1",
   "code": "A3-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "custom.2",
   "code": "A3-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "custom.3",
   "code": "A3-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "custom.4",
   "code": "A3-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "custom.5",
   "code": "A3-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.1",
   "code": "A4-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.2",
   "code": "A4-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.3",
   "code": "A4-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.4",
   "code": "A4-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.5",
   "code": "A4-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.6",
   "code": "A4-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.7",
   "code": "A4-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "tips.8",
   "code": "A4-8",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.1",
   "code": "A5-1",
   "cat": "foot",
   "n": {
    "ja": "フットワンカラー",
    "vi": "Gel chân một màu",
    "en": "Foot, one colour"
   },
   "min": 60,
   "price": 6050,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "foot.2",
   "code": "A5-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.3",
   "code": "A5-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.4",
   "code": "A5-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.5",
   "code": "A5-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.6",
   "code": "A5-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.7",
   "code": "A5-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.8",
   "code": "A5-8",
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
   "ask": false,
   "star": false
  },
  {
   "id": "foot.9",
   "code": "A5-9",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.1",
   "code": "A6-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.2",
   "code": "A6-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.3",
   "code": "A6-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.4",
   "code": "A6-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.5",
   "code": "A6-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.6",
   "code": "A6-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "care.7",
   "code": "A6-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.1",
   "code": "A7-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.2",
   "code": "A7-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.3",
   "code": "A7-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.4",
   "code": "A7-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.5",
   "code": "A7-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.6",
   "code": "A7-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.7",
   "code": "A7-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.8",
   "code": "A7-8",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.9",
   "code": "A7-9",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.10",
   "code": "A7-10",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.11",
   "code": "A7-11",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.12",
   "code": "A7-12",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.13",
   "code": "A7-13",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.14",
   "code": "A7-14",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.15",
   "code": "A7-15",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.16",
   "code": "A7-16",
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
   "ask": false,
   "star": false
  },
  {
   "id": "addon.17",
   "code": "A7-17",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.1",
   "code": "A8-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.2",
   "code": "A8-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.3",
   "code": "A8-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.4",
   "code": "A8-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.5",
   "code": "A8-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.6",
   "code": "A8-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.7",
   "code": "A8-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.8",
   "code": "A8-8",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.9",
   "code": "A8-9",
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
   "ask": false,
   "star": false
  },
  {
   "id": "off.10",
   "code": "A8-10",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.1",
   "code": "A9-1",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.2",
   "code": "A9-2",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.3",
   "code": "A9-3",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.4",
   "code": "A9-4",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.5",
   "code": "A9-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.6",
   "code": "A9-6",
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
   "ask": false,
   "star": false
  },
  {
   "id": "offonly.7",
   "code": "A9-7",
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
   "ask": false,
   "star": false
  },
  {
   "id": "facial.1",
   "code": "B1-1",
   "cat": "facial",
   "n": {
    "ja": "ベーシック保湿フェイシャル",
    "vi": "Facial dưỡng ẩm cơ bản",
    "en": "Basic moisturising facial"
   },
   "d": {
    "ja": "クレンジングと保湿パックの基本のケア",
    "vi": "Làm sạch và đắp mặt nạ dưỡng ẩm cơ bản",
    "en": "Cleansing and a moisturising pack"
   },
   "min": 40,
   "price": 5500,
   "from": true,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "facial.2",
   "code": "B1-2",
   "cat": "facial",
   "n": {
    "ja": "うるおいマスクコース",
    "vi": "Facial mặt nạ dưỡng ẩm",
    "en": "Hydrating mask course"
   },
   "d": {
    "ja": "保湿マスクで、肌にうるおいを与えます",
    "vi": "Mặt nạ dưỡng ẩm, cấp ẩm cho da",
    "en": "A hydrating mask that gives skin moisture"
   },
   "min": 60,
   "price": 7700,
   "from": true,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "facial.3",
   "code": "B1-3",
   "cat": "facial",
   "n": {
    "ja": "毛穴クレンジングコース",
    "vi": "Facial làm sạch lỗ chân lông",
    "en": "Pore cleansing course"
   },
   "d": {
    "ja": "毛穴まわりの汚れをやさしく落とし、肌を整えます",
    "vi": "Làm sạch nhẹ nhàng bụi bẩn quanh lỗ chân lông",
    "en": "Gently lifts dirt around the pores"
   },
   "min": 60,
   "price": 8800,
   "from": true,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "facial.4",
   "code": "B1-4",
   "cat": "facial",
   "n": {
    "ja": "プレミアムフェイシャル",
    "vi": "Facial cao cấp",
    "en": "Premium facial"
   },
   "d": {
    "ja": "時間をかけた保湿ケアで、肌にハリとツヤを与えます",
    "vi": "Dưỡng ẩm kỹ, cho da căng và có độ bóng",
    "en": "Unhurried moisturising care that gives skin firmness and a healthy glow"
   },
   "min": 90,
   "price": 11000,
   "from": true,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "facial.5",
   "code": "B1-5",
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
   "ask": false,
   "star": false
  },
  {
   "id": "special.1",
   "code": "B2-1",
   "cat": "special",
   "n": {
    "ja": "スコープ肌チェック＆カウンセリング",
    "vi": "Soi da trực tiếp + tư vấn",
    "en": "Scope skin check & counselling"
   },
   "d": {
    "ja": "拡大スコープで肌の状態を画面に映し、一緒に確認しながら、お手入れ方法とコースをご提案します",
    "vi": "Soi da bằng kính phóng đại, xem cùng bạn trên màn hình, rồi gợi ý cách chăm sóc và liệu trình",
    "en": "We show your skin on screen with a magnifying scope, look at it together and suggest care and courses"
   },
   "min": 20,
   "price": null,
   "from": false,
   "free": true,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.2",
   "code": "B2-2",
   "cat": "special",
   "n": {
    "ja": "Yume シグネチャーフェイシャル",
    "vi": "Yume Signature Facial",
    "en": "Yume Signature Facial"
   },
   "d": {
    "ja": "肌チェックの結果に合わせて、クレンジング・パック・ハンドトリートメントを組み合わせる当店のフルコース",
    "vi": "Liệu trình đầy đủ của Yume: làm sạch, đắp mặt nạ, thư giãn bằng tay theo kết quả soi da",
    "en": "Our full course: cleansing, packs and a hand treatment chosen from your skin check"
   },
   "min": 120,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "special.3",
   "code": "B2-3",
   "cat": "special",
   "n": {
    "ja": "プラチナ・ハイドレーション",
    "vi": "Platinum Hydration",
    "en": "Platinum Hydration"
   },
   "d": {
    "ja": "保湿パックを重ねて、肌にうるおいを与える集中保湿コース",
    "vi": "Đắp nhiều lớp mặt nạ, cấp ẩm chuyên sâu cho da khô",
    "en": "Layered moisturising packs that give skin plenty of moisture"
   },
   "min": 90,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "special.4",
   "code": "B2-4",
   "cat": "special",
   "n": {
    "ja": "ダイヤモンド・ポアクリア",
    "vi": "Diamond Pore Clear",
    "en": "Diamond Pore Clear"
   },
   "d": {
    "ja": "毛穴まわりの汚れを丁寧に落とし、肌を整えるクレンジングコース",
    "vi": "Làm sạch kỹ quanh lỗ chân lông, cho da gọn gàng",
    "en": "Careful cleansing around the pores that leaves skin smooth"
   },
   "min": 90,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "special.5",
   "code": "B2-5",
   "cat": "special",
   "n": {
    "ja": "ロイヤル・ハリツヤケア",
    "vi": "Royal Firm & Glow",
    "en": "Royal Firm & Glow"
   },
   "d": {
    "ja": "時間をかけた保湿ケアで、肌にハリとツヤを与えるコース",
    "vi": "Dưỡng ẩm kỹ, cho da căng và có độ bóng",
    "en": "Unhurried moisturising care that gives skin firmness and a healthy glow"
   },
   "min": 120,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "special.6",
   "code": "B2-6",
   "cat": "special",
   "n": {
    "ja": "デコルテ＆バックケア",
    "vi": "Décolleté & Back Care",
    "en": "Décolleté & Back Care"
   },
   "d": {
    "ja": "首・デコルテ・背中のクレンジングと保湿",
    "vi": "Làm sạch và dưỡng ẩm cổ, ngực trên và lưng",
    "en": "Cleansing and moisturising for the neck, décolleté and back"
   },
   "min": 60,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "special.7",
   "code": "B2-7",
   "cat": "special",
   "n": {
    "ja": "ブライダル・ビューティーコース",
    "vi": "Bridal Beauty Course",
    "en": "Bridal Beauty Course"
   },
   "d": {
    "ja": "挙式・前撮りの日に合わせて、フェイシャル・デコルテ・ネイル・ムダ毛ケアを組み合わせるプラン",
    "vi": "Kết hợp chăm sóc da mặt, cổ vai, nail và chăm sóc lông theo ngày cưới, ngày chụp ảnh",
    "en": "Facial, décolleté, nails and hair care planned around your wedding or photo day"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "special.8",
   "code": "B2-8",
   "cat": "special",
   "n": {
    "ja": "メンズ・プレミアムフェイシャル",
    "vi": "Men's Premium Facial",
    "en": "Men's Premium Facial"
   },
   "d": {
    "ja": "皮脂や毛穴の汚れが気になる方向けのクレンジングと保湿",
    "vi": "Làm sạch và dưỡng ẩm cho da nhiều dầu, lỗ chân lông dễ bám bẩn",
    "en": "Cleansing and moisturising for oily skin and clogged-looking pores"
   },
   "min": 90,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "light.1",
   "code": "C1-1",
   "cat": "light",
   "n": {
    "ja": "両ワキ＋Vライン",
    "vi": "Nách + viền bikini",
    "en": "Underarms + bikini line"
   },
   "d": {
    "ja": "単品合計 ¥3,850",
    "vi": "Mua lẻ ¥3,850",
    "en": "¥3,850 if booked separately"
   },
   "min": 25,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.2",
   "code": "C1-2",
   "cat": "light",
   "n": {
    "ja": "両ワキ＋VIO",
    "vi": "Nách + vùng kín (VIO)",
    "en": "Underarms + VIO"
   },
   "d": {
    "ja": "単品合計 ¥7,150",
    "vi": "Mua lẻ ¥7,150",
    "en": "¥7,150 if booked separately"
   },
   "min": 50,
   "price": 6600,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.3",
   "code": "C1-3",
   "cat": "light",
   "n": {
    "ja": "両手足（全腕＋全脚）",
    "vi": "Cả tay + cả chân",
    "en": "Full arms + full legs"
   },
   "d": {
    "ja": "単品合計 ¥9,900",
    "vi": "Mua lẻ ¥9,900",
    "en": "¥9,900 if booked separately"
   },
   "min": 60,
   "price": 8800,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.4",
   "code": "C1-4",
   "cat": "light",
   "n": {
    "ja": "顔1か所",
    "vi": "Mặt 1 vùng",
    "en": "Face, one area"
   },
   "d": {
    "ja": "鼻下・あご・ほほ・おでこから1か所",
    "vi": "Mép, cằm, má hoặc trán (1 vùng)",
    "en": "Upper lip, chin, cheeks or forehead (one)"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.5",
   "code": "C1-5",
   "cat": "light",
   "n": {
    "ja": "顔全体",
    "vi": "Toàn mặt",
    "en": "Full face"
   },
   "min": 30,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.6",
   "code": "C1-6",
   "cat": "light",
   "n": {
    "ja": "両ワキ",
    "vi": "Hai nách",
    "en": "Both underarms"
   },
   "min": 15,
   "price": 1650,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.7",
   "code": "C1-7",
   "cat": "light",
   "n": {
    "ja": "Vライン",
    "vi": "Viền bikini (V)",
    "en": "Bikini line (V)"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.8",
   "code": "C1-8",
   "cat": "light",
   "n": {
    "ja": "Iライン",
    "vi": "Vùng kín hai bên (I)",
    "en": "I line"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.9",
   "code": "C1-9",
   "cat": "light",
   "n": {
    "ja": "Oライン",
    "vi": "Quanh hậu môn (O)",
    "en": "O line"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.10",
   "code": "C1-10",
   "cat": "light",
   "n": {
    "ja": "VIO",
    "vi": "Bikini toàn vùng (VIO)",
    "en": "VIO (full bikini area)"
   },
   "min": 40,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.11",
   "code": "C1-11",
   "cat": "light",
   "n": {
    "ja": "ひじ下",
    "vi": "½ tay dưới",
    "en": "Forearms"
   },
   "d": {
    "ja": "手の甲・指を含む",
    "vi": "Gồm mu bàn tay và ngón",
    "en": "Includes backs of hands and fingers"
   },
   "min": 20,
   "price": 2750,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.12",
   "code": "C1-12",
   "cat": "light",
   "n": {
    "ja": "全腕",
    "vi": "Cả tay",
    "en": "Full arms"
   },
   "d": {
    "ja": "ひじ上〜指先",
    "vi": "Từ bắp tay đến đầu ngón",
    "en": "Upper arms to fingertips"
   },
   "min": 25,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.13",
   "code": "C1-13",
   "cat": "light",
   "n": {
    "ja": "ひざ下",
    "vi": "½ chân dưới",
    "en": "Lower legs"
   },
   "d": {
    "ja": "足の甲・指を含む",
    "vi": "Gồm mu bàn chân và ngón",
    "en": "Includes tops of feet and toes"
   },
   "min": 20,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.14",
   "code": "C1-14",
   "cat": "light",
   "n": {
    "ja": "全脚",
    "vi": "Cả chân",
    "en": "Full legs"
   },
   "d": {
    "ja": "太もも〜指先",
    "vi": "Từ đùi đến đầu ngón",
    "en": "Thighs to toes"
   },
   "min": 35,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.15",
   "code": "C1-15",
   "cat": "light",
   "n": {
    "ja": "うなじ",
    "vi": "Gáy",
    "en": "Nape"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.16",
   "code": "C1-16",
   "cat": "light",
   "n": {
    "ja": "胸・お腹",
    "vi": "Ngực + bụng",
    "en": "Chest + stomach"
   },
   "min": 20,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.17",
   "code": "C1-17",
   "cat": "light",
   "n": {
    "ja": "背中（上・下）",
    "vi": "Cả lưng",
    "en": "Full back"
   },
   "min": 25,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.18",
   "code": "C1-18",
   "cat": "light",
   "n": {
    "ja": "お尻",
    "vi": "Mông",
    "en": "Buttocks"
   },
   "min": 15,
   "price": 3300,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.19",
   "code": "C1-19",
   "cat": "light",
   "n": {
    "ja": "全身（顔・VIOなし）",
    "vi": "Toàn thân (không mặt, không VIO)",
    "en": "Full body (without face and VIO)"
   },
   "min": 90,
   "price": 14300,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.20",
   "code": "C1-20",
   "cat": "light",
   "n": {
    "ja": "全身（顔・VIOあり）",
    "vi": "Toàn thân (có mặt và VIO)",
    "en": "Full body (with face and VIO)"
   },
   "min": 120,
   "price": 17600,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "kids.1",
   "code": "C2-1",
   "cat": "kids",
   "n": {
    "ja": "両ワキ",
    "vi": "Hai nách",
    "en": "Both underarms"
   },
   "min": 10,
   "price": 1100,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "kids.2",
   "code": "C2-2",
   "cat": "kids",
   "n": {
    "ja": "1部位",
    "vi": "1 vùng",
    "en": "One area"
   },
   "d": {
    "ja": "ひじ下・ひざ下・うなじ・背中から1か所",
    "vi": "½ tay, ½ chân, gáy hoặc lưng",
    "en": "Forearms, lower legs, nape or back"
   },
   "min": 15,
   "price": 1650,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "kids.3",
   "code": "C2-3",
   "cat": "kids",
   "n": {
    "ja": "顔",
    "vi": "Mặt",
    "en": "Face"
   },
   "d": {
    "ja": "おでこ・ほほ・鼻下・あご（目のまわりを除く）",
    "vi": "Trán, má, mép, cằm (không làm quanh mắt)",
    "en": "Forehead, cheeks, upper lip, chin (not around the eyes)"
   },
   "min": 20,
   "price": 2750,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "kids.4",
   "code": "C2-4",
   "cat": "kids",
   "n": {
    "ja": "両手足",
    "vi": "Cả tay + cả chân",
    "en": "Full arms + full legs"
   },
   "min": 35,
   "price": 4400,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "kids.5",
   "code": "C2-5",
   "cat": "kids",
   "n": {
    "ja": "全身（顔・VIOなし）",
    "vi": "Toàn thân (không mặt, không VIO)",
    "en": "Full body (without face and VIO)"
   },
   "min": 45,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "kids.6",
   "code": "C2-6",
   "cat": "kids",
   "n": {
    "ja": "全身＋顔",
    "vi": "Toàn thân + mặt",
    "en": "Full body + face"
   },
   "min": 60,
   "price": 7700,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.1",
   "code": "C3-1",
   "cat": "wax",
   "n": {
    "ja": "顔1パーツ",
    "vi": "Mặt, 1 vùng",
    "en": "Face, one area"
   },
   "d": {
    "ja": "鼻下・あご・ほほなどから1か所",
    "vi": "Trên môi, cằm hoặc má… (1 vùng)",
    "en": "Upper lip, chin or cheeks (one area)"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.2",
   "code": "C3-2",
   "cat": "wax",
   "n": {
    "ja": "両ワキ",
    "vi": "Hai nách",
    "en": "Both underarms"
   },
   "min": 15,
   "price": 2200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.3",
   "code": "C3-3",
   "cat": "wax",
   "n": {
    "ja": "うなじ",
    "vi": "Gáy",
    "en": "Nape"
   },
   "min": 20,
   "price": 2750,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.4",
   "code": "C3-4",
   "cat": "wax",
   "n": {
    "ja": "ひじ下",
    "vi": "Cẳng tay",
    "en": "Forearms"
   },
   "min": 30,
   "price": 3850,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.5",
   "code": "C3-5",
   "cat": "wax",
   "n": {
    "ja": "ひざ下",
    "vi": "Cẳng chân",
    "en": "Lower legs"
   },
   "min": 40,
   "price": 4950,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.6",
   "code": "C3-6",
   "cat": "wax",
   "n": {
    "ja": "背中",
    "vi": "Lưng",
    "en": "Back"
   },
   "min": 40,
   "price": 4950,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.7",
   "code": "C3-7",
   "cat": "wax",
   "n": {
    "ja": "VIO",
    "vi": "VIO (vùng kín)",
    "en": "VIO (bikini area)"
   },
   "min": 45,
   "price": 5500,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "wax.8",
   "code": "C3-8",
   "cat": "wax",
   "n": {
    "ja": "顔全体",
    "vi": "Toàn mặt",
    "en": "Full face"
   },
   "d": {
    "ja": "眉・目のまわりを除く",
    "vi": "Trừ lông mày và quanh mắt",
    "en": "Excluding eyebrows and around the eyes"
   },
   "min": 40,
   "price": 7700,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "course.1",
   "code": "C4-1",
   "cat": "course",
   "n": {
    "ja": "1年プラン",
    "vi": "Gói đặc biệt 1 năm",
    "en": "1-year plan"
   },
   "d": {
    "ja": "1年間、同じ部位を続けて通っていただく特別プラン。回数・料金・お支払い方法は店頭で書面にてご案内します",
    "vi": "Làm cùng một vùng đều đặn trong 1 năm. Số buổi, giá và cách trả: tư vấn tại quán, có giấy ghi rõ",
    "en": "A special plan for regular visits to the same area over a year. Visits, price and payment are explained in writing at the salon"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "course.2",
   "code": "C4-2",
   "cat": "course",
   "n": {
    "ja": "WAX VIO 5回",
    "vi": "Wax · VIO · 5 lần",
    "en": "Wax · VIO · 5 visits"
   },
   "d": {
    "ja": "1回あたり¥4,950・12か月有効",
    "vi": "¥4,950 mỗi lần, dùng trong 12 tháng",
    "en": "¥4,950 per visit, valid for 12 months"
   },
   "min": null,
   "price": 24750,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "course.3",
   "code": "C4-3",
   "cat": "course",
   "n": {
    "ja": "ハイジニーナ・プレミアム（VIO・1年）",
    "vi": "Hygienic Premium (VIO, 1 năm)",
    "en": "Hygienic Premium (VIO, 1 year)"
   },
   "d": {
    "ja": "VIOを1年間続けて通っていただく特別プラン（16歳以上）",
    "vi": "Gói đặc biệt làm vùng kín đều đặn trong 1 năm (từ 16 tuổi)",
    "en": "A special plan for regular VIO care over a year (aged 16 and over)"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "course.4",
   "code": "C4-4",
   "cat": "course",
   "n": {
    "ja": "全身ラグジュアリープラン（顔・VIO込み・1年）",
    "vi": "Luxury toàn thân (gồm mặt và VIO, 1 năm)",
    "en": "Full-body Luxury Plan (with face and VIO, 1 year)"
   },
   "d": {
    "ja": "全身・顔・VIOを1年間続けて通っていただく最上位プラン",
    "vi": "Gói cao nhất: toàn thân, mặt và vùng kín đều đặn trong 1 năm",
    "en": "Our top plan: full body, face and VIO over a year"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
   "star": false
  },
  {
   "id": "course.5",
   "code": "C4-5",
   "cat": "course",
   "n": {
    "ja": "ブライダル・ムダ毛ケア",
    "vi": "Chăm sóc lông cho cô dâu",
    "en": "Bridal hair care"
   },
   "d": {
    "ja": "挙式・前撮りの日程に合わせて、背中・うなじ・腕などを計画的にお手入れ",
    "vi": "Lên lịch chăm sóc lưng, gáy, tay… theo ngày cưới, ngày chụp ảnh",
    "en": "Back, nape, arms and more, planned around your wedding or photo day"
   },
   "min": null,
   "price": null,
   "from": false,
   "free": false,
   "soon": false,
   "ask": true,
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
   },
   {
    "id": "open.7",
    "n": {
     "ja": "光ムダ毛ケア VIO",
     "vi": "Chăm sóc lông bằng ánh sáng · VIO",
     "en": "Light-based hair care · VIO"
    },
    "price": 4950
   },
   {
    "id": "open.8",
    "n": {
     "ja": "WAX VIO",
     "vi": "Wax · VIO",
     "en": "Waxing · VIO"
    },
    "price": 4400
   }
  ]
 }
};
