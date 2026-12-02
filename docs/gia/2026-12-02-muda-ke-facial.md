# Bảng giá ムダ毛ケア và cách ghi giá facial – 2/12/2026

Người làm: Claude (box SNS/LINE). Giám đốc 2/12: "tham khảo các bên về コース menu triệt lông, làm theo với mức giá hợp lý; các đầu mục lớn của làm mặt chỉ ghi giá khởi điểm, giá liệu trình tư vấn tại quán". Giám đốc chọn: máy ánh sáng là chính + WAX, nhận khách từ 12/12 cùng nail.

Cách làm: tra giá thường của 15+ tiệm quanh 竹ノ塚・西新井・梅島・北千住・草加 (Hot Pepper Beauty, 2/12) và 14 tiệm facial; đọc luật (医師法, 特定商取引法, 景品表示法, quy chuẩn ngành JEPA); hỏi ChatGPT phản biện (trò chuyện tạm thời, mã YUME-PRICE-01, câu hỏi ở `chatgpt-YUME-PRICE-01-hoi.txt`); chốt giá, đưa vào `assets/js/menu-data.js` (nguồn giá duy nhất).

## 1. Giá đã đưa lên web (đã gồm thuế; tạm chỉ nhận khách nữ, giám đốc 2/12)

**光ムダ毛ケア (1 lần, mọi vùng tính cả hai bên)**

| Món | Thời gian | Giá | Trung vị quanh tiệm |
|---|---|---|---|
| 両ワキ | 15 phút | ¥1,650 | ¥2,200 (ZEBRA cách 3 phút ¥980) |
| Sパーツ 1 chỗ (Vライン, 鼻下, 手の甲と指, 足の甲と指, ひじ, ひざ) | 20 phút | ¥2,200 | ¥2,200 |
| Mパーツ 1 chỗ (ひじ下, ひじ上, うなじ, お腹, 胸) | 30 phút | ¥3,300 | ひじ下 ¥3,300, うなじ ¥3,850 |
| Lパーツ 1 chỗ (ひざ下, ひざ上, 背中上, 背中下, お尻) | 40 phút | ¥4,400 | ひざ下 ¥4,950 |
| 顔 (trừ lông mày, quanh mắt) | 30 phút | ¥5,500 | ¥6,600 |
| VIO | 40 phút | ¥6,600 | ¥7,980 |
| 全身 (không mặt, không VIO) | 90 phút | ¥13,200 | ¥14,900 |
| 全身 (có mặt và VIO) | 120 phút | ¥16,500 | ¥16,500 |

**WAX (1 lần)**: 顔1パーツ ¥2,200 · 両ワキ ¥2,200 · うなじ ¥2,750 · ひじ下 ¥3,850 · ひざ下 ¥4,950 · 背中 ¥4,950 · VIO ¥5,500 · 顔全体 ¥7,700 (trung vị WAX: ワキ ¥2,200, VIO ¥5,480, 顔 ¥9,900).

**回数券 (hạn 12 tháng, chỉ người mua dùng, hoàn tiền phần chưa dùng = giá mỗi lần trong vé × số lần còn lại):**

| Vé | Giá | Mỗi lần |
|---|---|---|
| 光 両ワキ 6回 | ¥8,250 | ¥1,375 |
| 光 Lパーツ 6回 (cùng 1 chỗ) | ¥22,000 | ≈¥3,667 |
| 光 顔 6回 | ¥27,500 | ≈¥4,583 |
| 光 VIO 6回 | ¥33,000 | ¥5,500 |
| 光 全身 (không mặt, VIO) 4回 | ¥44,000 | ¥11,000 |
| 光 全身 (có mặt, VIO) 3回 | ¥44,000 | ≈¥14,667 |
| WAX VIO 5回 | ¥24,750 | ¥4,950 |

**Giá lần đầu (mục ưu đãi khai trương):** 光ムダ毛ケア VIO ¥4,950 · WAX VIO ¥4,400 (trung vị lần đầu VIO ¥5,940). 50 khách đầu từ 12/12 được trừ thêm ¥500 như mọi dịch vụ.

Vị trí: ngang hoặc thấp hơn trung vị 10–20%, không phá giá như ZEBRA (¥980). Lý do: tiệm mới, có nail kéo khách, cần giá dễ thử nhưng không làm khách nghi ngờ chất lượng.

## 2. Facial

- Giữ 4 mức giá khởi điểm hiện có (¥5,500〜 / ¥7,700〜 / ¥8,800〜 / ¥11,000〜). Quanh tiệm: cơ bản trung vị ≈¥8,500, lỗ chân lông ≈¥8,800, 90 phút ≈¥22,000 (đa số dùng máy) → Yume đang ngang hoặc rẻ hơn. Không đổi giá vì hơn 100 bài SNS đã hẹn giờ và Square đang dùng các giá này.
- Thêm một dòng mô tả ngắn cho mỗi nhóm. Chỉ dùng chữ mỹ phẩm được phép: うるおいを与える, 肌を整える, ハリとツヤを与える.
- Giá liệu trình không in trên web. Câu trên menu: 「回数券・コースはご希望の方にのみ、カウンセリングでお肌の状態とご希望をうかがったうえで、内容・総額・有効期限・解約条件を店頭で書面にてご案内します（ご購入は任意で、1回ずつのお支払いも可能です）。」
- Giữ tên うるおいマスクコース / 毛穴クレンジングコース (đã có trong bài hẹn giờ và Square). Khi soạn lô bài mới có thể đổi thành "…フェイシャル" cho khỏi lẫn với vé nhiều lần.

## 3. ChatGPT YUME-PRICE-01 góp ý → đã làm gì

| Góp ý | Quyết định |
|---|---|
| 両ワキ ¥2,200 → ¥1,650 (gần ZEBRA hơn); vé 6回 ¥8,800 → ¥8,250 | Nhận |
| 全身 có mặt+VIO ¥15,400 → ¥16,500; vé 3回 ¥39,600 → ¥44,000 (120 phút, giữ biên lãi) | Nhận |
| WAX 顔全体 ¥6,600 → ¥7,700 (khỏi rẻ quá so với ¥9,900) | Nhận |
| Không để 両ワキ còn ¥600 (lần đầu ¥1,100 trừ ¥500) | Nhận: bỏ giá lần đầu 両ワキ, chỉ giữ giá thường ¥1,650 |
| Ghi phạm vi vùng, hai bên, thời gian có gồm tư vấn không | Nhận: "左右セット", "初回は約15分多く" |
| Thêm "không phải y tế, mục đích 除毛・減毛"; từ chối khách mang thai | Nhận |
| Ghi 女性専用 hoặc giá cho nữ; chính sách khi da đỏ | Nhận: "赤みやかゆみが続く場合はご連絡". Câu giá nữ đổi thành "ムダ毛ケアは現在、女性のお客様のみ承っております" sau khi giám đốc chốt tạm chưa nhận khách nam (2/12) |
| Bỏ dấu 〜 ở facial, công khai giá liệu trình facial | Không làm: giám đốc dặn chỉ ghi giá khởi điểm, liệu trình tư vấn tại quán |
| Phí hủy (miễn phí trước 24 giờ, trong ngày 30%, không đến 50%) | Chưa làm: chờ giám đốc quyết, web hiện chưa có phí hủy |
| Vé 12 tháng có thể thuộc 資金決済法 | Ghi chú: chỉ phải báo cục tài chính khi tiền vé chưa dùng > ¥10 triệu vào 31/3 hoặc 30/9; quán theo dõi số dư hằng tháng |

## 4. Quy tắc vận hành bắt buộc (nội bộ, không in cho khách)

1. **Máy và người làm:** máy phải là máy cho salon (JEPA 適合 hoặc tương đương), làm đúng hướng dẫn hãng; nhân viên được đào tạo; khách và nhân viên đeo kính bảo vệ; không làm lông mày, quanh mắt; không dùng chữ 脱毛, 永久 hay tên máy trong quảng cáo.
2. **Trước khi làm:** phiếu sức khỏe (thuốc, da, mang thai, cháy nắng), giấy đồng ý của phụ huynh cho khách dưới 18 tuổi, test một vùng nhỏ ở lần đầu.
3. **Vé nhiều lần:** mỗi vé ≤ ¥50,000. Không bán cùng lúc nhiều vé (hoặc kèm mỹ phẩm) nếu tổng > ¥50,000. Vượt mức đó là 特定継続的役務: phải có giấy tờ, cho hủy trong 8 ngày, giới hạn phí hủy giữa chừng. Ghi rõ trên phiếu: ngày mua, hạn, số lần đã dùng; hoàn tiền theo công thức ở menu. Theo dõi số dư tiền vé chưa dùng mỗi tháng.
4. **Khi da có vấn đề:** dừng ngay, làm mát, ghi lại, khuyên đi khám da liễu nếu kéo dài hoặc phồng rộp. Nên mua bảo hiểm trách nhiệm cho salon.
5. **Hot Pepper / SNS:** không "通常¥…→", không %OFF, không No.1, không kéo dài hạn coupon (消費者庁 đã phạt ミス・パリ, スリムビューティハウス ngày 25/3/2026 vì đúng kiểu này).

## 5. Đã cập nhật

- Web (3 ngôn ngữ): trang menu có 3 mục mới 11 光ムダ毛ケア · 12 WAX · 13 回数券 (Set thành 14); trang chủ có thẻ ムダ毛ケア; bảng menu trượt có nút 光ムダ毛 / WAX / 回数券; mục ưu đãi khai trương thêm 2 giá VIO; dữ liệu Google (JSON-LD) có dịch vụ mới; mô tả trang (meta) nhắc ムダ毛ケア.
- PDF và PNG menu (`assets/menu/`): dựng lại bằng `tools/menu-pdf-chrome.mjs` (dùng Chrome có sẵn, máy không có Playwright).
- LINE: `docs/line/tra-loi-tu-dong.json` câu "Menu" 4 ngôn ngữ thêm dòng ムダ毛ケア ¥1,650〜. **Chưa sửa trong LINE OA Manager.**
- Luật viết bài SNS: `docs/sns/CHIEN-LUOC-NOI-DUNG.md`.

## 6. Còn lại

- **Square: XONG 2/12 chiều.** 2 nhóm `07 光ムダ毛ケア`, `08 WAXムダ毛ケア`, 16 dịch vụ đúng giá và thời gian, +10 phút dọn, đặt online bật, gán người làm facial (担当 フェイシャル, tài khoản chủ). Trang đặt lịch đã hiện. Vé nhiều lần bán tại quầy, không đặt online.
- **LINE OA Manager: XONG 2/12 chiều.** Câu "メニュー・料金" 4 ngôn ngữ đã thêm dòng chăm sóc lông ¥1,650〜 (EN/TL viết ngắn "Body hair care" vì giới hạn 500 ký tự).
- **Khách nam: giám đốc 2/12 "tạm chưa làm khách Nam".** Đã sửa: ghi chú mục 11 光 và 12 WAX trong `menu-data.js` (web 3 ngôn ngữ + PDF/PNG menu) và mô tả cả 16 dịch vụ Square ghi 「ムダ毛ケアは現在、女性のお客様のみ承っております。」. Câu trả lời tự động LINE chỉ có dòng giá, không sửa; khách nam hỏi qua LINE thì nhân viên trả lời. Nail và facial vẫn nhận khách nam. Khi mở lại cho khách nam: giám đốc duyệt bảng giá nam riêng (vùng rộng hơn, lông dày hơn), rồi sửa `menu-data.js`, 16 mô tả Square, ghi chú này.
- **Giám đốc xác nhận:** tên/đời máy ánh sáng và chuẩn JEPA; nhân viên nào làm, đã đào tạo chưa; bảo hiểm trách nhiệm; có đặt phí hủy không.
- **Bài 05b (6/12):** câu "料金は後日お知らせ" giờ đã có giá; vẫn nên đổi chữ 脱毛 → ムダ毛ケア.

## 7. Nguồn chính

- Tiệm quanh 竹ノ塚 (Hot Pepper Beauty, 2/12/2026): ZEBRA slnH000414495, MIYA美 slnH000724870, Belle lajours slnH000591699, macaron.ina slnH000316429, Release Wax slnH000540590, Oasis slnH000617528, Prime slnH000703711, NR slnH000576642, COCOON slnH000587568, アリビオ slnH000528264, kalon slnH000478769, G-cra slnH000475084, R Beauty slnH000558595, Virgin Wax slnH000391606, Reclat slnH000769487 (địa chỉ: https://beauty.hotpepper.jp/kr/<mã>/coupon/).
- Facial: セリーヌ slnH000654227, POLA 竹の塚 slnH000216947, MARISS slnH000440696, サロン ド シェリー slnH000533635, シーボン北千住 slnH000087935, THREE/S slnH000681239, Luana slnH000616173, さくら草加 slnH000222622, flove slnH000311385.
- 医師法, thông tư 2001 医政医発第105号: https://www.mhlw.go.jp/web/t_doc?dataId=00ta6731&dataType=1&pageNo=1 ; thông tư 2025 医政発0815第21号: https://www.mhlw.go.jp/web/t_doc?dataId=00tc9325&dataType=1&pageNo=1
- 特定継続的役務 (エステ): https://www.no-trouble.caa.go.jp/what/continuousservices/
- 二重価格 (景品表示法): https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/double_price ; lệnh 25/3/2026: https://www.caa.go.jp/notice/assets/representation_cms203_260326_01.pdf
- JEPA 美容ライト脱毛自主基準 và hướng dẫn quảng cáo: https://www.cao.go.jp/consumer/iinkai/2024/426/doc/20240318_shiryou2-4.pdf , https://www.cao.go.jp/consumer/iinkai/2024/426/doc/20240318_shiryou2-5.pdf
- Chữ mỹ phẩm được phép (56 hiệu quả): https://www.pref.osaka.lg.jp/o100100/yakumu/shinsa/hyou1-4.html
- Square, vé エステ ≤ ¥50,000 tối đa 1 năm: https://squareup.com/help/jp/ja/article/6029
