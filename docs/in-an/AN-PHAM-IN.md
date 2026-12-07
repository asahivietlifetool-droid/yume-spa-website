# Bộ ấn phẩm in – tờ rơi, giấy đặt quán, thẻ gửi cửa hàng (7/12/2026)

Giám đốc 7/12: "Tờ rơi phát ở ga – loại giấy thông tin để ở quán hoặc ngoài cửa quán – giấy để đi nhờ các cửa hàng đặt tại đó và giới thiệu hộ… tinh tế đẹp chuẩn form Nhật để đi chào mời, có cả bản tiếng Việt."

Nguồn thiết kế: `print/an-pham.html` (một tệp, đổi `?k=` và `&lang=ja|vi`). Xuất PDF + ảnh xem trước: `bash tools/an-pham-pdf.sh` → `print/an-pham/`.
Rà soát: ChatGPT mã **YUME-PRINT-01** và **YUME-PRINT-02** (trò chuyện tạm thời 7/12) – kết quả ghi ở cuối. Bản file hiện tại: **YUME-PRINT-04** (kèm rà soát ChatGPT YUME-PRINT-04).

**Gửi nhà in (giám đốc 7/12: chia thư mục, không gộp 1 file):** thư mục `print/an-pham/`, mỗi loại một thư mục con:
`00-Phieu-dat-in/` (phiếu đặt in tiếng Việt: loại, khổ, giấy, số lượng, yêu cầu kỹ thuật, ô báo giá, ảnh xem trước), `01-To-roi-A5/`, `02-The-gioi-thieu-100x210/`, `03-Danh-thiep-91x55/`, `04-POP-dat-canh-the-148x105/`, `05-Poster-A3/`, `06-Bang-thong-tin-A4/`, `07-Thu-nho-dat-the-A4/`. Trong mỗi thư mục: `<tên thư mục>-JA.pdf`, `<tên thư mục>-VI.pdf`, `xem-truoc-JA.png`, `xem-truoc-VI.png`. Script nén cả thư mục thành `print/YUME-AN-PHAM-IN.zip` (không đưa vào git) để gửi. Nguồn phiếu: `print/huong-dan-in.html`.

## Danh sách
| Mã | Ấn phẩm | Khổ | Dùng ở đâu | Thư mục (trong `print/an-pham/`) | QR web (đo khách) |
|---|---|---|---|---|---|
| flyer | チラシ hai mặt | A5 148×210 (+3mm tràn lề) | Phát ở ga, bỏ hòm thư, kẹp trong túi khách | `01-To-roi-A5/` | `utm_source=flyer` |
| info | 店頭案内 (bảng giá + ưu đãi, nhiều chữ) | A4 dọc, viền trắng (in máy văn phòng được) | Quầy lễ tân, để khách cầm đọc | `06-Bang-thong-tin-A4/` | `utm_source=store` |
| window | 店頭ポスター ít chữ, chữ to | A3 dọc (in A4: chọn "Vừa trang") | Dán cửa kính, kẹp bảng chữ A trước cửa | `05-Poster-A3/` | `utm_source=store` |
| rack | 設置用カード hai mặt | 100×210 (+3mm) | Gửi nhờ cửa hàng khác ngành đặt ở quầy; mặt trước có ô ghi tên cửa hàng đã giúp | `02-The-gioi-thieu-100x210/` | `utm_source=partner` |
| pop | 卓上POP "ご自由にお取りください" | A6 ngang 148×105 (+3mm) | Đặt cạnh xấp thẻ ở cửa hàng bạn (gấp đôi tờ A5 hoặc dán lên bìa cứng) | `04-POP-dat-canh-the-148x105/` | – |
| card | ショップカード hai mặt | 91×55 (+3mm) | Đưa khách sau khi làm, để ở quầy, đưa khi đi chào | `03-Danh-thiep-91x55/` | `utm_source=shopcard` |
| letter | 設置のお願い (thư nhờ đặt thẻ) + phiếu trả lời cắt rời | A4 | Mang theo khi đi chào cửa hàng; để lại 1 bản | `07-Thu-nho-dat-the-A4/` | `utm_source=partner` |

Bản VI dùng cho tiệm/quán của người Việt (Adachi, Soka, Kawaguchi…) và để phát cho khách Việt; bản JA cho cửa hàng/khách Nhật. Khách Philippines/Trung Quốc: tạm dùng bản JA (trên thẻ có QR web, web có tiếng Anh).

## Thiết kế
- Tông kem – vàng đồng như ảnh bìa đang dùng (`--gold #C59D49`, chữ `#302923`), logo bướm, chữ Cormorant Garamond + Shippori Mincho (JA) / Noto Serif (VI).
- "Form Nhật": khung ảnh vòm (アーチ), câu 「夢のような、ひとときを。」 viết dọc (縦書き) ở bản JA, nhiều khoảng trắng, đường kẻ mảnh vàng, giá căn phải có dấu chấm dẫn (リーダー).
- Ảnh: Unsplash/Pexels đã có giấy phép (`assets/img/photos/CREDITS.md`), luôn ghi 「※写真はイメージです / Ảnh minh họa」. Có ảnh thật tại quán thì thay.
- Giá: `assets/js/menu-data.js` ngày 7/12 (bảng `P` trong `an-pham.html`). Không gạch giá. Giá lần đầu luôn kèm điều kiện (khách mới, 1 lần, thời gian khai trương, ngày kết thúc báo trên web).
- Câu bắt buộc: 「当店はリラクゼーションと美容を目的としたサロンです。医療行為は行いません。」; 光脱毛 kèm "女性のお客様のみ・医療行為ではなく・個人差".

## Trước khi in (giám đốc)
Đã xác nhận 7/12: **tầng 1, mặt tiền đường** (đã thêm 「アーバンステージ 1階（路面店）」 vào ấn phẩm và website); **thanh toán: tiền mặt, thẻ, PayPay, Airペイ**; **ưu đãi khai trương đến hết 25/1/2027** (đã ghi trên ấn phẩm, website và menu); giám đốc sẽ tự xin phép trước khi phát ở ga. Ấn phẩm in **không ghi ngôn ngữ phục vụ** (giám đốc 7/12: không cần, để khách nào đọc cũng thấy tiệm bình thường).

Còn lại:
1. **Quét thử QR** bằng điện thoại trên bản in thử (mỗi loại 1 tờ).
2. **Phát tờ rơi ở ga:** trong khuôn viên ga (東武) phải được ga cho phép; trên vỉa hè trước ga thường cần 道路使用許可 của 竹の塚警察署. Bỏ hòm thư: không bỏ vào nhà có dán 「チラシお断り」.
3. Sau 25/1/2027 tờ rơi hết hạn: in số lượng vừa đủ phát trong 7 tuần. POP và danh thiếp không ghi ưu đãi nên dùng lâu dài.
4. Xác nhận PayPay, thẻ và Airペイ đã kích hoạt thật trước khi in dòng お支払い; cách đếm 50 khách đầu (theo thứ tự đến tiệm từ 12/12) và gỡ/ghi rõ khi hết suất.

Số lượng đề xuất (phiếu đặt in, JA/VI): tờ rơi A5 1,000/300 · thẻ 100×210 300/100 · danh thiếp 500/200 · POP 10/5 · poster A3 2/1 · bảng A4 5/3 · thư 30/10 → 1,847/619 tờ.

## Gợi ý in (tham khảo)
- In online (ラクスル, プリントパック…): nộp PDF có lề tràn (`flyer`, `rack`, `card`, `pop`). Giấy gợi ý: A5 コート90–110kg hai mặt màu; thẻ 100×210 マットコート180kg; ショップカード マット220kg trở lên.
- `info` và `letter`: in máy văn phòng A4, giấy thường hoặc giấy dày; chọn "Thực tế (100%)", bật "Đồ họa nền".
- Canva: bản chỉnh được trong Canva (xem mục dưới) để giám đốc sửa chữ nhỏ hoặc đặt in qua Canva Print.

## Đi chào cửa hàng (quy trình gợi ý)
1. Chọn cửa hàng khác ngành gần ga (quán cà phê, tiệm bánh, phòng gym, tiệm giặt, tiệm tạp hóa Việt…), không chọn tiệm nail/mi/esthe.
2. Mang: thư 設置のお願い (2 bản), 20–30 thẻ 100×210, 1 kệ nhỏ + POP, vài ショップカード, và đề nghị đặt thẻ của họ ở quầy Yume.
3. Ghi tên cửa hàng vào ô trên thẻ trước khi để lại (biết khách đến từ đâu); ghi vào `docs/sns/SALE-TU-DONG.md` bảng truyền thông/cửa hàng bạn (chỉ tên cửa hàng).
4. Không trả tiền, không hứa hoa hồng cho việc giới thiệu (nếu sau này muốn có thưởng giới thiệu: xem 消費者庁 FAQ Q31 về ステマ trước).

## Rà soát ChatGPT YUME-PRINT-01 (7/12, trò chuyện tạm thời)
Kết luận chung **CONDITIONAL GO** – thiết kế 9/10, chữ Nhật 8.5, pháp lý 8, chuyển đổi khách 7.5; "giữ khoảng 90% thiết kế". Theo từng loại: A5 JA/VI, A4 quầy, thẻ 100×210, danh thiếp, thư = CONDITIONAL GO; POP = GO; **A4 dán kính/bảng A = NO-GO vì nhiều chữ** → đã làm bản riêng `window` (A3, ít chữ, chữ to).

Đã sửa theo góp ý:
- Điều kiện ¥500 viết đủ ngay cạnh khung giá: 「先着50名様（12/12以降のご来店順）は、さらに¥500引き」 (đúng `menu-data.js`); tháo gel: 「ご新規様は付け替え時のソフトジェルオフ無料」.
- 「初回限定価格」→「オープン記念・ご新規様限定価格」; HAIR CARE → **HAIR REMOVAL**; thẻ 「女性限定」 cạnh giá 光脱毛 VIO; câu 「女性のお客様限定の美容ケアです。医療脱毛ではありません。仕上がりには個人差があります。」.
- Năm 2026 trên dải ngày (2026.12.12 PRE-OPEN); 「最終受付 20:30（メニューにより異なります）」; 定休日 「不定休（当面は毎日営業）」; 「お顔 1部位」; câu soi da 「施術前にスコープで、お肌の状態を一緒に確認します（無料）」 + câu オプション.
- Mặt trước A5 có dòng đặt lịch TEL/LINE/WEB; mặt sau thêm dòng 「ご予約 WEB（24時間）・LINE・お電話」; chữ điều kiện to hơn.
- Thẻ đối tác: 「こちらのカードは、＿＿様のご厚意により設置させていただいております。ご来店の際は「こちらのカードを見た」とお伝えください。」 – chỉ điền tên khi cửa hàng đồng ý. Mặt sau bớt chữ.
- POP bỏ ngày khai trương (dùng lâu dài); danh thiếp chữ liên hệ to hơn.
- Thư: theo bản ChatGPT đề xuất (敬具 trước 記, 「専用カードスタンド」「当店スタッフが行います」「速やかに回収いたします」); phiếu trả lời 「設置可能／相互設置を希望／今回は見送り／責任者確認後に回答」, thêm "後日のご回答でも結構です", ô viết rộng hơn.
- Bản Việt: "Ưu đãi khai trương dành cho khách mới", "Sơn gel…", "Triệt lông mặt – 1 vùng", "không phải dịch vụ y tế", "kết quả có thể khác nhau tùy mỗi người", "Triệt lông chỉ dành cho nữ", câu trên thẻ đối tác và tiêu đề thư theo góp ý.

## Bản Canva (7/12)
Hai bản tờ rơi A5 mặt trước làm bằng Canva AI theo cùng nội dung, để giám đốc tự sửa chữ hoặc đặt in qua Canva Print:
- JA: https://canva.link/3tut3gy5c2pyzr5 (đã sửa 「スバ」→「スパ＆」, 「PRE-OPEN | GRAND OPEN」, ngoặc toàn góc).
- VI: https://canva.link/mojljbk3i18w9ox (đã sửa ký hiệu "₳500"→"¥500", câu tháo gel, bỏ dòng ngôn ngữ). Cả hai bản đã thêm hạn 25/1/2027.
- Lưu ý: chỉ có mặt trước, chưa có câu 「医療行為は行いません」 và bảng giá đầy đủ – khi in hai mặt, dùng mặt sau từ `01-To-roi-A5/01-To-roi-A5-JA.pdf` / `-VI.pdf`. Tài khoản Canva của bản này khác tài khoản Canva đang đăng nhập trên Chrome; mở bằng link trên, nếu báo không có quyền thì dùng tài khoản đã kết nối Claude.

Chưa làm (cần giám đốc): bản đồ nhỏ + ảnh mặt tiền thật; chọn 予約優先制 hay 完全予約制. Giấy gợi ý của ChatGPT: A5 マットコート135kg, A4 135–180kg, thẻ 100×210 180–220kg, POP/danh thiếp 220kg, thư 上質紙90–110kg. PDF xuất từ Chrome là RGB – nhà in Nhật nhận và tự đổi CMYK (màu có thể hơi khác: in thử 1 tờ trước).

## Bản 7/12 tối – giám đốc + rà soát YUME-PRINT-02
Giám đốc 7/12: mặt trước ghi giá kiểu "chỉ từ"; mặt sau ghi rõ chỉ là một phần menu; **đánh mạnh soi da miễn phí**; khai trương chính 19/12 ghi to, 12/12 ghi nhỏ ở góc; làm phiếu cho nhà in Việt Nam đọc hiểu.

Đã làm:
- Dải ngày: **2026.12.19 SAT | GRAND OPEN**; góc trên phải chữ nhỏ 「12.12（土）よりプレオープン」 / "Nhận khách từ 12/12".
- Dấu tròn vàng 「FREE SKIN CHECK 肌スコープチェック 無料 – フェイシャルの施術前に」 / "Soi da MIỄN PHÍ – khi làm facial" trên tờ rơi, thẻ 100×210, poster A3; nhãn vàng ở mục フェイシャル mặt sau và bảng A4.
- Mặt sau: 「メニューと料金（一部抜粋・税込）」 + ô 「掲載は一部のメニューです…全メニューは店頭とWEBでご覧いただけます。」 (VI: "Đây chỉ là một phần menu…").
- Poster A3 làm lại khổ có lề tràn 303×426.

ChatGPT YUME-PRINT-02: **CONDITIONAL GO**, giữ nguyên concept (thiết kế 9/10, sẵn sàng in 8/10). Đã sửa theo góp ý:
- Chỉ **gel tay** có "〜 / chỉ từ" (có mẫu ¥5,500/¥6,600); **gel chân ¥5,500 và VIO ¥4,950 bỏ "〜"** vì giá cố định.
- Tên: 「ハンドジェル ワンカラー・対象デザイン」, 「フット ワンカラー」; VI "Sơn gel tay một màu · mẫu áp dụng ưu đãi", "VIO (vùng kín)".
- Soi da: 「フェイシャルの施術前に、専用スコープでお肌の状態を一緒に確認します（医療的な診断ではありません）」 / "không phải chẩn đoán y khoa". Không dùng 診断・治療・治す.
- Tờ rơi VI: "chỉ từ" cùng dòng với giá; "gồm thuế" chuyển xuống dòng điều kiện; dòng hạn 25/1/2027 không còn sát khung.
- Poster A3: điều kiện viết đủ và to hơn (khách mới, 1 lần, đã gồm thuế, đến 25/1/2027, 50 khách đầu −¥500).
- Phiếu đặt in: mã bản YUME-PRINT-03, người nhận hàng, ô báo giá (tiền in/thuế/vận chuyển/ngày giao), giấy A5 157gsm (≈マットコート135kg), 4/4 và 4/0 màu, CMYK theo ICC nhà in, vàng in CMYK không ép kim, QR vector giữ khoảng trắng, PDF không có dấu cắt, chỉ in hàng loạt khi tiệm ký duyệt bản thử; thẻ 100×210 giảm còn 300/100.
- QR: ChatGPT đọc được mọi mã trừ WEB trên A5 JA (ảnh xem trước nhỏ) → bắt buộc quét bằng điện thoại trên bản in thử.

Bản Canva: hai lần chỉnh sửa chưa lưu đã hết hạn nên mất; file in chuẩn là PDF trong `print/an-pham/`.

## Bản 7/12 tối (2) – tiếng Anh nhỏ trên bản Nhật + QR LINE mọi tờ (YUME-PRINT-04)
Giám đốc 7/12: "Bản tiếng Nhật nên có thêm chữ tiếng Anh nhỏ cùng với tiếng Nhật chính. Và nên có cả QR của Line đầy đủ các tờ."

Đã làm:
- Bản JA: chữ tiếng Anh nhỏ (helper `E()` trong `an-pham.html`) ở dịch vụ, hộp ưu đãi, tên món, nhãn thông tin (Address/Hours/Payment), nhãn QR, câu pháp lý. Bản VI giữ nguyên (không thêm tiếng Anh).
- QR LINE thêm vào thẻ 100×210 (mặt sau), danh thiếp, POP, poster A3, thư (cả JA và VI); tờ rơi mặt sau và bảng A4 đã có sẵn. Danh thiếp: 2 mã xếp dọc, mỗi mã ~17mm.
- 定休日 gộp vào giờ mở cửa ở bản JA (「10:00〜22:00（当面は毎日営業）」) cho đỡ chật.

ChatGPT YUME-PRINT-04: CONDITIONAL GO (8.5/10); POP = GO; danh thiếp NO-GO vì QR WEB 13mm không đọc được → đã phóng lên ~17mm. Đã sửa theo góp ý: Nails / Light Hair Removal / Gel manicure / One-colour gel pedicure / Set nail design / Magnetic · flash glitter / VIO light hair removal · women only / GRAND OPENING OFFER / Menu highlights / Free cosmetic skin check + "Before facials. Not a medical diagnosis." / "Women only. Non-medical hair removal; results vary." / "first 50 guests from 12 Dec: extra ¥500 off" / "Free soft gel removal with a new set" / 24/7 online booking / Chat & book. Không đổi: お顔1部位, 全身（顔・VIOあり） (giữ đúng menu-data.js); ưu đãi A5 (một phần) và A4 (đủ 4 món) không mâu thuẫn – cùng bảng giá khai trương.
