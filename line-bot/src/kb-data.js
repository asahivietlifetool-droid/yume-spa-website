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
    "en": "Choose from our in-salon samples. Colour changes are free; parts outside our samples are extra."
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
    "ja": "標準Mサイズのチップ10本分を含みます。",
    "vi": "Đã gồm 10 móng tip cỡ M tiêu chuẩn.",
    "en": "Includes 10 standard M-size tips."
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
    "ja": "フェイシャルコレクション",
    "vi": "Bộ sưu tập chăm sóc da mặt",
    "en": "Facial collection"
   },
   "note": {
    "ja": "※時間は目安です。初回はカウンセリングの時間が加わります。\n※5回コースは単品料金の12％OFF・6か月有効です。120分コースは「B3 プリヴェ」でご利用いただけます。\n※5回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※赤く腫れて痛むニキビは、先に皮膚科へご相談ください。\n※医療行為ではありません。感じ方には個人差があります。",
    "vi": "※ Thời gian là ước tính; lần đầu thêm thời gian tư vấn.\n※ Gói 5 lần giảm 12% so với giá lẻ, dùng trong 6 tháng. Liệu trình 120 phút làm nhiều lần: xem B3 Privé.\n※ Gói 5 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Mụn đang sưng đỏ, đau: nên khám da liễu (皮膚科) trước.\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.",
    "en": "* Times are approximate; first visits include extra counselling time.\n* 5-visit courses are 12% off the single price and valid for 6 months. For repeat 120-min visits, see B3 Privé.\n* 5-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* If acne is red, swollen and sore, please see a dermatologist first.\n* Not a medical treatment; results feel different for everyone."
   },
   "hasTime": true
  },
  {
   "id": "special",
   "no": "B2",
   "t": {
    "ja": "プレミアムリチュアル・コレクション",
    "vi": "Liệu trình chuyên sâu cao cấp",
    "en": "Premium ritual collection"
   },
   "note": {
    "ja": "※初回は無料のスコープ肌チェックから。150分コースの最終受付は19:00です。\n※続けて通う方は「B3 プリヴェ」（12％OFF）をどうぞ。\n※医療機器を使う施術は行いません。赤く腫れて痛むニキビは、先に皮膚科へご相談ください。\n※医療行為ではありません。感じ方には個人差があります。",
    "vi": "※ Lần đầu bắt đầu bằng soi da miễn phí. Liệu trình 150 phút nhận khách cuối lúc 19:00.\n※ Muốn làm đều đặn: chọn B3 Privé (giảm 12%).\n※ Không dùng thiết bị y tế. Mụn đang sưng đỏ, đau: nên khám da liễu (皮膚科) trước.\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.",
    "en": "* First visits start with a free scope skin check. Last booking for the 150-min course is 19:00.\n* Coming regularly? B3 Privé is 12% off.\n* No medical devices are used. If acne is red, swollen and sore, please see a dermatologist first.\n* Not a medical treatment; results feel different for everyone."
   },
   "hasTime": true
  },
  {
   "id": "program",
   "no": "B3",
   "t": {
    "ja": "Yume プリヴェ（3〜6か月の集中プログラム）",
    "vi": "Yume Privé (chương trình tập trung 3–6 tháng)",
    "en": "Yume Privé (3–6 month intensive programs)"
   },
   "note": {
    "ja": "※有効期間内に全回をご利用ください（ご本人様のみ・1日1回）。順番は肌の状態に合わせてご相談します。\n※ご予約の空き状況に応じて、複数回分の事前予約も可能です。\n※安心ステップ払い：ご契約時に35％、3回目のご利用後、4回目の前までに残りの65％。4回目の前までにおやめになる場合は、解約手数料なしでご利用分のみご精算します。\n※お支払いは現金・銀行振込のみです。特定商取引法にもとづく書面をお渡しします（クーリング・オフ・中途解約ができます）。\n※医療行為ではありません。感じ方には個人差があります。",
    "vi": "※ Dùng hết các lần trong thời hạn (chỉ người ký, mỗi ngày 1 lần). Thứ tự các buổi tùy tình trạng da, tiệm trao đổi cùng bạn.\n※ Có thể đặt trước nhiều buổi một lúc, tùy lịch còn trống.\n※ Trả 2 bước: 35% khi ký, 65% sau lần thứ 3 (trước lần thứ 4). Dừng trước lần thứ 4 thì không mất phí hủy, chỉ tính các lần đã dùng.\n※ Chỉ nhận tiền mặt hoặc chuyển khoản. Có hợp đồng giấy đúng luật Nhật (được cooling-off và hủy giữa chừng).\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.",
    "en": "* Use all visits within the term (holder only, once a day). We plan the order with you based on your skin.\n* You can book several visits ahead, subject to availability.\n* Two-step payment: 35% when you sign, 65% after your 3rd visit (before the 4th). Stop before the 4th visit and there is no cancellation fee; you pay only for visits used.\n* Cash or bank transfer only. Written terms under the Specified Commercial Transactions Act (cooling-off and mid-term cancellation apply).\n* Not a medical treatment; results feel different for everyone."
   },
   "hasTime": false
  },
  {
   "id": "mens",
   "no": "B4",
   "t": {
    "ja": "メンズフェイシャル",
    "vi": "Chăm sóc da mặt cho nam",
    "en": "Men's facials"
   },
   "note": {
    "ja": "※時間は目安です。初回はカウンセリングの時間が加わります。\n※5回コースは単品料金の12％OFF・6か月有効です。\n※5回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※赤く腫れて痛むニキビは、先に皮膚科へご相談ください。\n※医療行為ではありません。感じ方には個人差があります。",
    "vi": "※ Thời gian là ước tính; lần đầu thêm thời gian tư vấn.\n※ Gói 5 lần giảm 12% so với giá lẻ, dùng trong 6 tháng.\n※ Gói 5 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Mụn đang sưng đỏ, đau: nên khám da liễu (皮膚科) trước.\n※ Không phải dịch vụ y tế; cảm nhận mỗi người khác nhau.",
    "en": "* Times are approximate; first visits include extra counselling time.\n* 5-visit courses are 12% off the single price and valid for 6 months.\n* 5-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* If acne is red, swollen and sore, please see a dermatologist first.\n* Not a medical treatment; results feel different for everyone."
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
    "ja": "※医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。\n※部位は左右セットです。初回はカウンセリングのため15分ほど長くなります。\n※前日までにシェービングをお願いします（背中・うなじはお手伝いします）。眉・目のまわりは行いません。\n※妊娠中・授乳中の方はご利用いただけません。日焼け直後・肌に炎症がある・お薬を服用中の方はご相談ください。\n※VIOは16歳以上（生理中はお控えください）。18歳未満の方は保護者の同意書が必要です。\n※6回コースは単品料金の12％OFF・12か月有効です。有効期間内のお申し出で、未使用分をご返金します。人気セットは毎回12％OFFです。\n※6回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※総額5万円を超えるコースは、書面をお渡しし、現金・銀行振込でのお支払いとなります。",
    "vi": "※ Không phải dịch vụ y tế; giúp lông bớt rõ. Kết quả mỗi người khác nhau.\n※ Các vùng tính cả hai bên. Lần đầu lâu hơn khoảng 15 phút để tư vấn.\n※ Vui lòng cạo trước 1 ngày (lưng, gáy tiệm hỗ trợ). Không làm vùng lông mày, quanh mắt.\n※ Không nhận khách đang mang thai, cho con bú. Da vừa cháy nắng, đang viêm, đang dùng thuốc: vui lòng hỏi trước.\n※ VIO từ 16 tuổi (không làm khi đang kỳ kinh). Dưới 18 tuổi cần giấy đồng ý của phụ huynh.\n※ Gói 6 lần giảm 12% so với giá lẻ, dùng trong 12 tháng. Báo dừng trong thời hạn thì được hoàn tiền các lần chưa dùng. Set phổ biến giảm 12% mỗi lần.\n※ Gói 6 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Gói trên ¥50,000 có hợp đồng giấy, thanh toán tiền mặt hoặc chuyển khoản.",
    "en": "* Not a medical treatment; it makes hair less noticeable. Results vary.\n* Areas include both sides. First visits take about 15 minutes longer for counselling.\n* Please shave the day before (we help with the back and nape). We do not treat brows or around the eyes.\n* Not available during pregnancy or breastfeeding. Ask us first if you are sunburnt, have inflamed skin or take medication.\n* VIO is for ages 16 and up (not during your period). Under-18s need a parent's consent form.\n* 6-visit courses are 12% off the single price (valid 12 months). Tell us within the term and unused visits are refunded. Popular sets are 12% off every visit.\n* 6-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* Courses over ¥50,000 come with a written contract and are paid in cash or by bank transfer."
   },
   "hasTime": true
  },
  {
   "id": "kids",
   "no": "C2",
   "t": {
    "ja": "キッズ光ムダ毛ケア（15歳未満）",
    "vi": "Chăm sóc lông cho bé (dưới 15 tuổi)",
    "en": "Kids' light-based hair care (under 15)"
   },
   "note": {
    "ja": "※7歳以上15歳未満の女の子が対象です。腕・脚・胸（お腹）からお選びいただけます。\n※毎回保護者の方の同伴と、初回に同意書が必要です（コースのご契約は保護者の方）。\n※お子さまご本人が希望する場合のみ、弱めの設定で痛みを確認しながら行います。顔・ワキ・VIOは行いません。\n※成長とともに毛が増えることがあり、回数が多く必要になる場合があります。\n※15〜17歳の方は大人のメニュー（C1）をご利用いただけます。\n※6回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。",
    "vi": "※ Dành cho bé gái từ 7 đến dưới 15 tuổi: tay, chân, ngực (bụng).\n※ Mỗi lần cần phụ huynh đi cùng; lần đầu ký giấy đồng ý (phụ huynh ký gói).\n※ Chỉ làm khi bé muốn, mức nhẹ và hỏi cảm giác từng chút. Không làm mặt, nách, VIO.\n※ Lông có thể mọc thêm khi lớn, nên có thể cần nhiều lần hơn.\n※ Từ 15 đến 17 tuổi dùng menu người lớn (C1).\n※ Gói 6 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Không phải dịch vụ y tế; giúp lông bớt rõ. Kết quả mỗi người khác nhau.",
    "en": "* For girls aged 7 to 14: arms, legs, chest (stomach).\n* A parent must come every time and sign a consent form on the first visit (parents sign for courses).\n* Only if your child wants it, on a gentle setting, checking comfort as we go. No face, underarms or VIO.\n* Hair can increase as children grow, so more visits may be needed.\n* Ages 15–17 use the adult menu (C1).\n* 6-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* Not a medical treatment; it makes hair less noticeable. Results vary."
   },
   "hasTime": true
  },
  {
   "id": "menlight",
   "no": "C4",
   "t": {
    "ja": "メンズ光ムダ毛ケア",
    "vi": "Chăm sóc lông bằng ánh sáng cho nam",
    "en": "Men's light-based hair care"
   },
   "note": {
    "ja": "※医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。\n※部位は左右セットです。初回はカウンセリングのため15分ほど長くなります。\n※前日までにシェービングをお願いします（背中・うなじはお手伝いします）。眉・目のまわりは行いません。\n※日焼け直後・肌に炎症がある・お薬を服用中の方はご相談ください。18歳未満の方は保護者の同意書が必要です。\n※6回コースは単品料金の12％OFF・12か月有効です。有効期間内のお申し出で、未使用分をご返金します。\n※6回コースは、PayPayなどのQRコード決済・電子マネーではお支払いいただけません。\n※総額5万円を超えるコースは、書面をお渡しし、現金・銀行振込でのお支払いとなります。",
    "vi": "※ Không phải dịch vụ y tế; giúp lông bớt rõ. Kết quả mỗi người khác nhau.\n※ Các vùng tính cả hai bên. Lần đầu lâu hơn khoảng 15 phút để tư vấn.\n※ Vui lòng cạo trước 1 ngày (lưng, gáy tiệm hỗ trợ). Không làm vùng lông mày, quanh mắt.\n※ Da vừa cháy nắng, đang viêm, đang dùng thuốc: vui lòng hỏi trước. Dưới 18 tuổi cần giấy đồng ý của phụ huynh.\n※ Gói 6 lần giảm 12% so với giá lẻ, dùng trong 12 tháng. Báo dừng trong thời hạn thì được hoàn tiền các lần chưa dùng.\n※ Gói 6 lần không nhận PayPay, ví QR khác và tiền điện tử (Suica, iD…).\n※ Gói trên ¥50,000 có hợp đồng giấy, thanh toán tiền mặt hoặc chuyển khoản.",
    "en": "* Not a medical treatment; it makes hair less noticeable. Results vary.\n* Areas include both sides. First visits take about 15 minutes longer for counselling.\n* Please shave the day before (we help with the back and nape). We do not treat brows or around the eyes.\n* Ask us first if you are sunburnt, have inflamed skin or take medication. Under-18s need a parent's consent form.\n* 6-visit courses are 12% off the single price (valid 12 months). Tell us within the term and unused visits are refunded.\n* 6-visit courses cannot be paid by PayPay, other QR payments or e-money.\n* Courses over ¥50,000 come with a written contract and are paid in cash or by bank transfer."
   },
   "hasTime": true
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
    "vi": "French (đầu móng trắng)",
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
    "vi": "Simple (mẫu đơn giản)",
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
    "vi": "Trend (mẫu theo mùa)",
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
    "vi": "Premium (mẫu cầu kỳ)",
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
    "ja": "ワンカラー・ラメグラデーション",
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
    "vi": "French (đầu móng trắng)",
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
   "price": 6600,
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
    "ja": "パラジェルへの変更（導入準備中）",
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
    "ja": "ご新規様ソフトジェル付け替えオフ",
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
    "ja": "当店ハンドジェルのオフ（4週間以内）",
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
    "ja": "当店ハンドジェルのオフ（4週間以降）",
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
    "ja": "当店フットジェルの付け替えオフ（6週間以内）",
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
    "ja": "当店フットジェルの付け替えオフ（6週間以降）",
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
    "ja": "当店のソフトジェル",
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
    "ja": "当店のチップ長さ出し",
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
    "ja": "当店のフットジェル",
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
    "ja": "うるおいベーシックフェイシャル",
    "vi": "Chăm sóc da cấp ẩm cơ bản",
    "en": "Pure Moist Facial"
   },
   "d": {
    "ja": "肌チェック・基本のクレンジング・保湿パック",
    "vi": "Soi da · làm sạch cơ bản · mặt nạ cấp ẩm",
    "en": "Skin check · basic cleanse · moisture pack"
   },
   "min": 40,
   "price": 5500,
   "five": 24200,
   "from": false,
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
    "ja": "アクアヴェール 集中保湿フェイシャル",
    "vi": "Cấp ẩm chuyên sâu Aqua Veil",
    "en": "Aqua Veil Moisture Facial"
   },
   "d": {
    "ja": "Wクレンジング・美容液・集中保湿マスク",
    "vi": "Làm sạch 2 bước · tinh chất · mặt nạ cấp ẩm chuyên sâu",
    "en": "Double cleanse · serum · intensive hydrating mask"
   },
   "min": 60,
   "price": 7700,
   "five": 33850,
   "from": false,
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
    "ja": "クリスタル 毛穴クレンジングフェイシャル",
    "vi": "Làm sạch lỗ chân lông Crystal",
    "en": "Crystal Pore Cleanse Facial"
   },
   "d": {
    "ja": "スチーム・毛穴クレンジング・引き締めパック",
    "vi": "Xông hơi · làm sạch lỗ chân lông · mặt nạ làm săn da",
    "en": "Steam · pore cleansing · firming pack"
   },
   "min": 60,
   "price": 8800,
   "five": 38700,
   "from": false,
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
    "ja": "ルミエール ハリツヤ贅沢フェイシャル",
    "vi": "Chăm sóc da căng bóng cao cấp Lumière",
    "en": "Lumière Premium Facial"
   },
   "d": {
    "ja": "美容液ケア・デコルテのハンドトリートメント・プレミアム保湿マスク",
    "vi": "Tinh chất · thư giãn vùng ngực trên bằng tay · mặt nạ cao cấp",
    "en": "Serum care · décolleté hand treatment · premium mask"
   },
   "min": 90,
   "price": 11000,
   "five": 48400,
   "from": false,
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
    "vi": "Head spa (gội đầu thư giãn)",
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
   "id": "facial.6",
   "code": "B1-6",
   "cat": "facial",
   "n": {
    "ja": "アロマリラックス フェイス＆首肩ケア",
    "vi": "Thư giãn hương thơm cho mặt, cổ và vai",
    "en": "Aroma Serenity Face & Shoulder"
   },
   "d": {
    "ja": "アロマスチーム・顔と首肩のハンドトリートメント・シートマスク",
    "vi": "Xông hơi tinh dầu · thư giãn mặt, cổ, vai bằng tay · mặt nạ giấy",
    "en": "Aroma steam · face, neck and shoulder hand treatment · sheet mask"
   },
   "min": 60,
   "price": 8000,
   "five": 35200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "facial.7",
   "code": "B1-7",
   "cat": "facial",
   "n": {
    "ja": "プレステージ 毛穴＆アロマ トータルフェイシャル",
    "vi": "Chăm sóc toàn diện: lỗ chân lông và hương thơm",
    "en": "Prestige Pore & Aroma Ritual"
   },
   "d": {
    "ja": "毛穴クレンジング・アロマ・顔から肩までのトータルケア",
    "vi": "Làm sạch lỗ chân lông · hương thơm · chăm sóc từ mặt đến vai",
    "en": "Pore cleansing · aroma · face-to-shoulder care"
   },
   "min": 120,
   "price": 16000,
   "from": false,
   "free": false,
   "soon": false,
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
    "ja": "肌の状態を画面で一緒に確認し、お手入れとコースをご提案します",
    "vi": "Cùng xem da trên màn hình, tiệm gợi ý cách chăm sóc và liệu trình",
    "en": "We look at your skin on screen together and suggest care and a course"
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
    "ja": "Yume シグネチャー・リチュアル",
    "vi": "Liệu trình đặc trưng của Yume",
    "en": "Yume Signature Ritual"
   },
   "d": {
    "ja": "当店の最上位・顔からデコルテ・背中まで・特別な日の前に",
    "vi": "Cao cấp nhất của Yume · mặt, cổ ngực, lưng · trước ngày quan trọng",
    "en": "Our top course · face, décolleté and back · before a big day"
   },
   "min": 150,
   "price": 24200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.3",
   "code": "B2-3",
   "cat": "special",
   "n": {
    "ja": "プラチナ・ハイドレーション",
    "vi": "Cấp ẩm chuyên sâu Platinum",
    "en": "Platinum Hydration"
   },
   "d": {
    "ja": "乾燥・つっぱり・うるおい",
    "vi": "Da khô · căng rít · cấp ẩm",
    "en": "Dryness · tightness · moisture"
   },
   "min": 90,
   "price": 11550,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.4",
   "code": "B2-4",
   "cat": "special",
   "n": {
    "ja": "ダイヤモンド・ポアクリア",
    "vi": "Làm sạch lỗ chân lông Diamond",
    "en": "Diamond Pore Clear"
   },
   "d": {
    "ja": "毛穴の黒ずみ・皮脂・ざらつき",
    "vi": "Lỗ chân lông sẫm màu · dầu nhờn · da sần",
    "en": "Dark pores · excess oil · rough feel"
   },
   "min": 90,
   "price": 12650,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.5",
   "code": "B2-5",
   "cat": "special",
   "n": {
    "ja": "グレース・ハリツヤリチュアル",
    "vi": "Liệu trình căng bóng Grace",
    "en": "Grace Firm & Glow Ritual"
   },
   "d": {
    "ja": "ハリ・ツヤ・デコルテまで",
    "vi": "Căng mịn · bóng khỏe · đến cổ ngực",
    "en": "Firmness · glow · down to the décolleté"
   },
   "min": 120,
   "price": 18700,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.6",
   "code": "B2-6",
   "cat": "special",
   "n": {
    "ja": "シルク・デコルテ＆バック",
    "vi": "Chăm sóc cổ, ngực trên và lưng",
    "en": "Silk Décolleté & Back"
   },
   "d": {
    "ja": "首・デコルテ・背中",
    "vi": "Cổ · ngực trên · lưng",
    "en": "Neck · décolleté · back"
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
   "id": "special.7",
   "code": "B2-7",
   "cat": "special",
   "n": {
    "ja": "ブライダル・グロウリチュアル",
    "vi": "Liệu trình cô dâu Bridal Glow",
    "en": "Bridal Glow Ritual"
   },
   "d": {
    "ja": "挙式・前撮りの前に・顔・デコルテ・背中",
    "vi": "Trước lễ cưới, chụp ảnh cưới · mặt, cổ ngực, lưng",
    "en": "Before the wedding or photo shoot · face, décolleté, back"
   },
   "min": 120,
   "price": 20900,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.8",
   "code": "B2-8",
   "cat": "special",
   "n": {
    "ja": "ジェントルマン・プレミアムフェイシャル",
    "vi": "Chăm sóc da cao cấp cho nam",
    "en": "Gentleman Premium Facial"
   },
   "d": {
    "ja": "皮脂・毛穴・ヒゲ剃り後の乾燥",
    "vi": "Dầu nhờn · lỗ chân lông · khô da sau cạo râu",
    "en": "Oil · pores · dryness after shaving"
   },
   "min": 90,
   "price": 13200,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.9",
   "code": "B2-9",
   "cat": "special",
   "n": {
    "ja": "ルミナス・ブライトリチュアル",
    "vi": "Liệu trình cho làn da rạng rỡ",
    "en": "Luminous Bright Ritual"
   },
   "d": {
    "ja": "古い角質・乾燥によるくすみ・うるおい",
    "vi": "Tế bào sừng cũ · da xỉn do khô · cấp ẩm",
    "en": "Dead skin cells · dullness from dryness · moisture"
   },
   "min": 90,
   "price": 13750,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "special.10",
   "code": "B2-10",
   "cat": "special",
   "n": {
    "ja": "クリアテクスチャー・リチュアル",
    "vi": "Liệu trình chăm sóc bề mặt da",
    "en": "Clear Texture Ritual"
   },
   "d": {
    "ja": "キメ・ザラつき・ニキビ跡が気になる肌",
    "vi": "Bề mặt da · da sần · vết sau mụn",
    "en": "Texture · roughness · post-blemish marks"
   },
   "min": 90,
   "price": 14850,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "program.1",
   "code": "B3-1",
   "cat": "program",
   "n": {
    "ja": "クリスタル・プリヴェ（3か月）",
    "vi": "Chương trình chăm sóc Crystal (3 tháng)",
    "en": "Crystal Privé (3 months)"
   },
   "d": {
    "ja": "3か月・全9回｜単品合計 ¥112,750｜12％OFF",
    "vi": "3 tháng · 9 lần｜Tổng giá lẻ ¥112,750｜giảm 12%",
    "en": "3 months · 9 visits｜¥112,750 if booked singly｜12% off"
   },
   "min": null,
   "price": 99000,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "program.2",
   "code": "B3-2",
   "cat": "program",
   "n": {
    "ja": "プラチナ・プリヴェ（4か月）",
    "vi": "Chương trình chăm sóc Platinum (4 tháng)",
    "en": "Platinum Privé (4 months)"
   },
   "d": {
    "ja": "4か月・全11回｜単品合計 ¥200,300｜12％OFF",
    "vi": "4 tháng · 11 lần｜Tổng giá lẻ ¥200,300｜giảm 12%",
    "en": "4 months · 11 visits｜¥200,300 if booked singly｜12% off"
   },
   "min": null,
   "price": 176000,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "program.3",
   "code": "B3-3",
   "cat": "program",
   "n": {
    "ja": "ロイヤル・プリヴェ（6か月）",
    "vi": "Chương trình chăm sóc đặc quyền Royal (6 tháng)",
    "en": "Royal Privé (6 months)"
   },
   "d": {
    "ja": "6か月・全13回｜単品合計 ¥293,700｜12％OFF",
    "vi": "6 tháng · 13 lần｜Tổng giá lẻ ¥293,700｜giảm 12%",
    "en": "6 months · 13 visits｜¥293,700 if booked singly｜12% off"
   },
   "min": null,
   "price": 258000,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "mens.1",
   "code": "B4-1",
   "cat": "mens",
   "n": {
    "ja": "メンズ ベーシックフェイシャル",
    "vi": "Chăm sóc da mặt cơ bản cho nam",
    "en": "Men's Basic Facial"
   },
   "d": {
    "ja": "すっきりクレンジング・うるおい・清潔感のある印象",
    "vi": "Làm sạch thoáng · dưỡng ẩm · vẻ ngoài sạch sẽ",
    "en": "Fresh cleanse · hydration · a clean, groomed look"
   },
   "min": 40,
   "price": 6050,
   "five": 26600,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "mens.2",
   "code": "B4-2",
   "cat": "mens",
   "n": {
    "ja": "メンズ 毛穴ディープクレンジング",
    "vi": "Làm sạch sâu lỗ chân lông cho nam",
    "en": "Men's Deep Pore Cleansing"
   },
   "d": {
    "ja": "毛穴汚れ・余分な皮脂・すっきり感",
    "vi": "Bụi bẩn lỗ chân lông · dầu thừa · cảm giác sạch thoáng",
    "en": "Pore dirt · excess oil · a fresh feel"
   },
   "min": 60,
   "price": 9350,
   "five": 41100,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "mens.3",
   "code": "B4-3",
   "cat": "mens",
   "n": {
    "ja": "メンズ リラックス フェイス＆首肩ケア",
    "vi": "Thư giãn mặt, cổ và vai cho nam",
    "en": "Men's Relaxing Face & Shoulder"
   },
   "d": {
    "ja": "アロマの香り・顔と首肩のハンドトリートメント・リフレッシュ",
    "vi": "Hương thơm · thư giãn mặt, cổ, vai bằng tay · thư thái",
    "en": "Aroma · face, neck and shoulder hand treatment · a refreshing break"
   },
   "min": 60,
   "price": 8550,
   "five": 37600,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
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
   "price": 3380,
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
    "ja": "単品合計 ¥6,600",
    "vi": "Mua lẻ ¥6,600",
    "en": "¥6,600 if booked separately"
   },
   "min": 50,
   "price": 5800,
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
   "price": 8710,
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
    "vi": "Ria mép (trên môi), cằm, má hoặc trán (1 vùng)",
    "en": "Upper lip, chin, cheeks or forehead (one)"
   },
   "min": 15,
   "price": 2200,
   "six": 11580,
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
   "six": 23220,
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
   "six": 8700,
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
   "six": 11580,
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
   "six": 11580,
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
   "six": 11580,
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
   "price": 4950,
   "six": 26100,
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
    "vi": "Cẳng tay (dưới khuỷu)",
    "en": "Forearms"
   },
   "d": {
    "ja": "手の甲・指を含む",
    "vi": "Gồm mu bàn tay và ngón",
    "en": "Includes backs of hands and fingers"
   },
   "min": 20,
   "price": 2750,
   "six": 14520,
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
   "six": 23220,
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
    "vi": "Cẳng chân (dưới gối)",
    "en": "Lower legs"
   },
   "d": {
    "ja": "足の甲・指を含む",
    "vi": "Gồm mu bàn chân và ngón",
    "en": "Includes tops of feet and toes"
   },
   "min": 20,
   "price": 3300,
   "six": 17400,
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
   "six": 29040,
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
   "six": 11580,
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
   "six": 17400,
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
   "six": 23220,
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
   "six": 17400,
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
    "ja": "全身（顔・VIO除く）",
    "vi": "Toàn thân (không mặt, không VIO)",
    "en": "Full body (without face and VIO)"
   },
   "min": 90,
   "price": 12100,
   "six": 63840,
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
    "ja": "全身（顔・VIO込み）",
    "vi": "Toàn thân (có mặt và VIO)",
    "en": "Full body (with face and VIO)"
   },
   "min": 120,
   "price": 15400,
   "six": 81300,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "light.21",
   "code": "C1-21",
   "cat": "light",
   "n": {
    "ja": "両ワキ＋ひじ下＋ひざ下",
    "vi": "Nách + cẳng tay + cẳng chân",
    "en": "Underarms + forearms + lower legs"
   },
   "d": {
    "ja": "単品合計 ¥7,700",
    "vi": "Mua lẻ ¥7,700",
    "en": "¥7,700 if booked separately"
   },
   "min": 55,
   "price": 6770,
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
    "ja": "全腕",
    "vi": "Cả tay",
    "en": "Full arms"
   },
   "d": {
    "ja": "ひじ上〜指先（大人 ¥4,400）",
    "vi": "Từ bắp tay đến đầu ngón (người lớn ¥4,400)",
    "en": "Upper arms to fingertips (adult ¥4,400)"
   },
   "min": 20,
   "price": 2900,
   "six": 15300,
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
    "ja": "全脚",
    "vi": "Cả chân",
    "en": "Full legs"
   },
   "d": {
    "ja": "太もも〜指先（大人 ¥5,500）",
    "vi": "Từ đùi đến đầu ngón (người lớn ¥5,500)",
    "en": "Thighs to toes (adult ¥5,500)"
   },
   "min": 30,
   "price": 4000,
   "six": 21120,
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
    "ja": "胸・お腹",
    "vi": "Ngực + bụng",
    "en": "Chest + stomach"
   },
   "d": {
    "ja": "大人 ¥3,300",
    "vi": "Người lớn ¥3,300",
    "en": "Adult ¥3,300"
   },
   "min": 15,
   "price": 1800,
   "six": 9480,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.1",
   "code": "C4-1",
   "cat": "menlight",
   "n": {
    "ja": "ヒゲ・顔 1か所",
    "vi": "Râu / mặt 1 vùng",
    "en": "Beard / face, one area"
   },
   "d": {
    "ja": "鼻下・あご・ほほ・おでこから1か所",
    "vi": "Ria mép (trên môi), cằm, má hoặc trán (1 vùng)",
    "en": "Upper lip, chin, cheeks or forehead (one)"
   },
   "min": 15,
   "price": 2750,
   "six": 14520,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.2",
   "code": "C4-2",
   "cat": "menlight",
   "n": {
    "ja": "顔全体（ヒゲを含む）",
    "vi": "Toàn mặt (gồm râu)",
    "en": "Full face (including beard)"
   },
   "min": 30,
   "price": 4950,
   "six": 26100,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.3",
   "code": "C4-3",
   "cat": "menlight",
   "n": {
    "ja": "両ワキ",
    "vi": "Hai nách",
    "en": "Both underarms"
   },
   "min": 15,
   "price": 2200,
   "six": 11580,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.4",
   "code": "C4-4",
   "cat": "menlight",
   "n": {
    "ja": "ひじ下",
    "vi": "Cẳng tay (dưới khuỷu)",
    "en": "Forearms"
   },
   "d": {
    "ja": "手の甲・指を含む",
    "vi": "Gồm mu bàn tay và ngón",
    "en": "Includes backs of hands and fingers"
   },
   "min": 20,
   "price": 3300,
   "six": 17400,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.5",
   "code": "C4-5",
   "cat": "menlight",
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
   "price": 4950,
   "six": 26100,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.6",
   "code": "C4-6",
   "cat": "menlight",
   "n": {
    "ja": "ひざ下",
    "vi": "Cẳng chân (dưới gối)",
    "en": "Lower legs"
   },
   "d": {
    "ja": "足の甲・指を含む",
    "vi": "Gồm mu bàn chân và ngón",
    "en": "Includes tops of feet and toes"
   },
   "min": 20,
   "price": 3850,
   "six": 20280,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.7",
   "code": "C4-7",
   "cat": "menlight",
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
   "price": 6050,
   "six": 31920,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.8",
   "code": "C4-8",
   "cat": "menlight",
   "n": {
    "ja": "うなじ",
    "vi": "Gáy",
    "en": "Nape"
   },
   "min": 15,
   "price": 2750,
   "six": 14520,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.9",
   "code": "C4-9",
   "cat": "menlight",
   "n": {
    "ja": "胸・お腹",
    "vi": "Ngực + bụng",
    "en": "Chest + stomach"
   },
   "min": 20,
   "price": 3850,
   "six": 20280,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  },
  {
   "id": "menlight.10",
   "code": "C4-10",
   "cat": "menlight",
   "n": {
    "ja": "背中（上・下）",
    "vi": "Cả lưng",
    "en": "Full back"
   },
   "min": 25,
   "price": 4950,
   "six": 26100,
   "from": false,
   "free": false,
   "soon": false,
   "ask": false,
   "star": false
  }
 ],
 "sets": [
  {
   "id": "set.1",
   "cat": "set",
   "n": {
    "ja": "Hand & Foot Set",
    "vi": "Hand & Foot Set (combo tay + chân)",
    "en": "Hand & Foot Set"
   },
   "d": {
    "ja": "ハンド＋フット ワンカラー（約120分）",
    "vi": "Gel một màu tay + chân (khoảng 120 phút)",
    "en": "Hand and foot, one colour (about 120 min)"
   },
   "price": 11000,
   "ask": false
  },
  {
   "id": "set.2",
   "cat": "set",
   "n": {
    "ja": "Beauty Set",
    "vi": "Beauty Set (gel tay + da mặt)",
    "en": "Beauty Set"
   },
   "d": {
    "ja": "ハンドワンカラー＋うるおいベーシックフェイシャル（約100分）",
    "vi": "Gel tay một màu + chăm sóc da cấp ẩm cơ bản (khoảng 100 phút)",
    "en": "Hand one colour + Pure Moist Facial (about 100 min)"
   },
   "price": 9900,
   "ask": false
  },
  {
   "id": "set.3",
   "cat": "set",
   "n": {
    "ja": "Luxury Set",
    "vi": "Luxury Set (mẫu Trend + cấp ẩm chuyên sâu)",
    "en": "Luxury Set"
   },
   "d": {
    "ja": "定額Trend＋アクアヴェール 集中保湿フェイシャル（約150分）",
    "vi": "Mẫu cố định Trend + cấp ẩm chuyên sâu Aqua Veil (khoảng 150 phút)",
    "en": "Set design Trend + Aqua Veil Moisture Facial (about 150 min)"
   },
   "price": 13750,
   "ask": false
  },
  {
   "id": "set.4",
   "cat": "set",
   "n": {
    "ja": "Yume Special Set",
    "vi": "Yume Special Set (tay + chân + da mặt)",
    "en": "Yume Special Set"
   },
   "d": {
    "ja": "ハンド＋フット ワンカラー＋うるおいベーシックフェイシャル（約160分）",
    "vi": "Gel một màu tay + chân + chăm sóc da cấp ẩm cơ bản (khoảng 160 phút)",
    "en": "Hand and foot one colour + Pure Moist Facial (about 160 min)"
   },
   "price": 15400,
   "ask": false
  },
  {
   "id": "set.5",
   "cat": "set",
   "n": {
    "ja": "Petit Set",
    "vi": "Petit Set (da mặt + dũa móng)",
    "en": "Petit Set"
   },
   "d": {
    "ja": "うるおいベーシックフェイシャル＋爪の長さ・形整え（約50分・ジェルなし）",
    "vi": "Chăm sóc da cấp ẩm cơ bản + cắt dũa móng tay (khoảng 50 phút, không sơn gel)",
    "en": "Pure Moist Facial + nail length and shape (about 50 min, no gel)"
   },
   "price": 5980,
   "ask": false
  },
  {
   "id": "set.6",
   "cat": "set",
   "n": {
    "ja": "Hand Care Set",
    "vi": "Hand Care Set (da mặt + chăm sóc móng tay)",
    "en": "Hand Care Set"
   },
   "d": {
    "ja": "うるおいベーシックフェイシャル＋ハンドネイルケア（約70分・ジェルなし）",
    "vi": "Chăm sóc da cấp ẩm cơ bản + gói chăm sóc móng tay (khoảng 70 phút, không sơn gel)",
    "en": "Pure Moist Facial + hand nail care (about 70 min, no gel)"
   },
   "price": 7700,
   "ask": false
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
   "ja": "※ご新規様のみ・お一人様1回限り・税込。ソフトジェルの付け替えオフは無料です。\n※先着50名様（12月12日以降のご来店順）は、初回限定価格を含むすべてのメニューから500円引き（minimo・Nailieからのご予約は対象外）。\n※ほかの割引との併用はできません。2027年1月25日（月）まで。",
   "vi": "※ Chỉ khách mới, mỗi người 1 lần, đã gồm thuế. Tháo gel mềm khi làm mới miễn phí.\n※ 50 khách đầu tiên (tính từ 12/12) được giảm thêm ¥500 cho mọi dịch vụ, kể cả giá lần đầu (không áp dụng khi đặt qua minimo, Nailie).\n※ Không cộng với ưu đãi khác. Đến hết 25/1/2027 (thứ Hai).",
   "en": "* New customers only, once per person, tax included. Soft-gel removal is free with a new set.\n* The first 50 customers (counted from 12 Dec) get ¥500 off any menu, including first-visit prices (not for bookings via minimo or Nailie).\n* Not combined with other discounts. Until Mon 25 Jan 2027."
  },
  "items": [
   {
    "id": "open.1",
    "n": {
     "ja": "ワンカラー・ラメグラデーション",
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
     "ja": "ワンカラー＋フェイシャル40分",
     "vi": "Gel tay một màu + da mặt 40 phút",
     "en": "One colour + 40-minute facial"
    },
    "price": 8800
   },
   {
    "id": "open.8",
    "n": {
     "ja": "毛穴クレンジングフェイシャル60分",
     "vi": "Da mặt làm sạch lỗ chân lông 60 phút",
     "en": "Pore cleanse facial, 60 min"
    },
    "price": 7700
   }
  ]
 },
 "campaigns": [
  {
   "id": "model",
   "no": "A10",
   "t": {
    "ja": "ネイルモデル",
    "vi": "Làm mẫu nail",
    "en": "Nail model"
   },
   "period": [
    "2026-12-19",
    "2027-02-18"
   ],
   "pause": [
    "2026-12-28",
    "2027-01-05"
   ]
  }
 ]
};
