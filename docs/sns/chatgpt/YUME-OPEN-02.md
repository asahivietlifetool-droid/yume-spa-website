# YUME-OPEN-02 – Hỏi ChatGPT ngày khai trương (19/12/2026)

Giám đốc yêu cầu 19/12 (mỗi việc đều hỏi ChatGPT trước, rồi tự quyết cho chuyên nghiệp):
- Mục コンセプト chiếm quá nhiều chỗ trên trang chủ.
- Thêm nút MENU vào 3 nút lớn ở đầu trang, thành 4 nút.
- Ảnh đầu trang phải là mẫu đẹp, ghi giá rẻ nhất "từ…".
- Square ghi đủ thông tin Nail Model.
- Đưa ảnh và video làm mặt lên web và Google Maps.
- Thanh toán: Airペイ + PayPay đã đăng ký.
- Hỏi có nên đổi tên Google thành "(Yume Spa)" không.
- Ghi chỗ để xe đạp rộng và bãi đỗ ô tô đối diện.
- Ảnh trên Square và web "xấu, ít ai dám đặt".

ChatGPT được hỏi trong cuộc trò chuyện tạm thời. Không gửi ảnh khách hay dữ liệu khách.

## Kết luận của ChatGPT và việc đã làm

| Mục | ChatGPT | Đã làm |
|---|---|---|
| 1. コンセプト | SỬA: dời xuống sau mẫu nail; giữ câu dẫn + 2 dòng thơ, phần còn lại để sau 「続きを読む」; 3 giá trị trên một hàng; ảnh nhỏ | Làm đúng như vậy (commit 0adb875) |
| 2. 4 nút | SỬA: WEB予約 phải là nút chính; ChatGPT muốn Google Maps thành chữ nhỏ | Giám đốc muốn 4 nút. Giữ lưới 2×2: WEB予約 nền đen (nút chính), メニュー・料金, LINE xanh, Googleマップ |
| 3. Ảnh đầu trang + giá | SỬA: không đặt ảnh mẫu có đá cạnh giá ¥2,500 (dễ thành 有利誤認) | Giá để trong ô riêng ở cột chữ (シンプルデザイン ¥2,500〜 · ジェル載せ放題 ¥5,500〜（チップ代別・税込）). Ảnh có nhãn 「当店施術例・料金はデザインにより異なります」. Tối 19/12 giám đốc chọn ảnh hồng thạch loang, nhũ bạc, cầm bảng logo, không đính đá (78c92dc) |
| 4. Ảnh/video làm mặt | SỬA: nên có phiếu đồng ý của khách; bỏ tiếng video; chú thích 「当店のフェイシャルケアの様子」 | Giám đốc cho phép rõ ràng, nên đã đăng web: 1 video bỏ tiếng, chỉ chạy khi cuộn tới, có nút dừng, kèm 2 ảnh. **Thư mục 08_Phieu_dong_y_khach chưa có phiếu nào → nên xin khách ký** (câu mẫu ở dưới) |
| 5. Thanh toán | SỬA: chia nhóm; bỏ JCB/AMEX nếu chưa chắc Airペイ đã bật | Web, bot LINE, bản in (chưa xuất lại PDF) ghi: 現金 / クレジットカード（VISA・Mastercard・銀聯）/ 電子マネー（交通系IC・iD・QUICPay+・Apple Pay）/ QRコード決済（PayPay・楽天ペイ・d払い・au PAY・WeChat Pay・J-Coin Pay） |
| 6. Square A10 | SỬA: không dùng giá cố định; dùng giá thay đổi, ghi rõ 「表示料金は税込の基本料金です…」 | 5 dịch vụ A10, giá thay đổi (trang công khai hiện "Price varies"), A10-5 không đặt online. **Ngày 19/2/2027 phải tắt đặt online cả 5 dịch vụ A10** |
| 7. Đổi tên Google | KHÔNG (trái quy tắc tên của Google) | Giữ "Yume Beauty Spa & Nail". Tên "Yume Spa" đã có ở: tiêu đề trang web 「…（Yume Spa）」, JSON-LD alternateName "Yume Spa"/"ユメスパ". Mô tả Google sẽ thêm 「（愛称：Yume Spa）」 |
| Bãi xe | – | Web (ô nhanh ở đầu trang, mục アクセス, câu hỏi FAQ) và bot LINE ghi: 広めの駐輪場あり・お店の向かいにコインパーキング（有料）. Không ghi "giá rẻ" khi chưa có giá theo giờ |
| Ảnh Square + web | A, B: GO. C (ảnh mạng cho đầu trang): SỬA, chỉ dùng ảnh thật. Được làm: tăng sáng, cân bằng trắng, cắt, giảm nhiễu nhẹ. Không được làm: làm mịn da, đổi màu sơn hay dáng móng, thêm đá bằng AI, dùng ảnh AI giả làm mẫu thật | Web: 16 ảnh mẫu móng chỉnh sáng nhẹ, ảnh sáng có bảng logo xếp lên đầu (1d94338). Nền dải đặt lịch là ảnh mạng (có chữ tên tiệm khác) → thay bằng ảnh thật phòng chăm sóc da, xóa salon-1400/700 (e2aa18b). Square: 22 ảnh vuông từ ảnh thật (xem mục dưới) |

## Câu chữ ChatGPT đề xuất (đã dùng)
- Chú thích ảnh thật trên Square: 「※写真は当店の施術例です。デザインや追加メニューにより料金が異なります。」
- Ảnh mạng còn giữ (chỉ A1-8 メンズ, vì chưa có ảnh thật): 「※写真はイメージです。当店の施術例ではありません。」
- Mô tả A10: 「表示料金は税込の基本料金です。デザインや追加メニューにより料金が異なります。施術前に合計料金をご案内し、ご確認いただいてから施術を行います。」 Riêng A10-4 thêm 「チップ代別。チップ1本500円〜。」
- Phiếu đồng ý đăng ảnh: 「撮影した写真・動画を当店の公式ウェブサイト、Googleビジネスプロフィールおよび公式SNSに掲載することに同意します。」
- Quy tắc ảnh nội bộ: 「当店の施術写真を優先し、明るさ・色温度・構図の調整に限定する。実際の施術内容や仕上がりと異なる加工は行わない。」（写真は美しく、施術例はありのままに。）

## Ảnh Square (19/12)
Mỗi dịch vụ dùng một ảnh vuông 1200×1200, cắt từ ảnh thật trong `01_YUME_SPA` (không đưa lên repo):
- A1-1 trong suốt tự nhiên (ec0435db)
- A1-2 vàng một màu + bảng logo (3144165e)
- A1-3 hồng thạch loang nhũ (957157086)
- A1-4 bordeaux + bảng logo (957157129)
- A1-5 beige aurora (9d00f400)
- A1-6 gradient (128937fb)
- A1-7 French + bảng logo (957157085)
- A2-1 hồng + bạc (2561a148)
- A2-2 bordeaux cat eye + bảng logo (968951561)
- A2-3 nude viền vàng đính đá + bảng logo (22d5178c)
- A4-1 milky dài (7ca64528)
- A4-2 xanh băng dài (fa4afe2d)
- A4-5 ngọc trai (02b7d14a)
- A4-6 xanh dương vẽ (379a772a)
- B1-1, B1-3, B1-4: phòng chăm sóc da (97b85d95, 42a46890, 0043ed82)
- B1-2: ảnh mặt nạ (957157579)
- A10-1 = 2561a148, A10-2 = 128937fb, A10-3 = ac31e700, A10-4 = 957157086

A1-8 メンズ giữ ảnh mạng, chú thích ghi rõ không phải ảnh của quán. C1/C2/B2 chưa có ảnh.

Kết quả (19/12, đã kiểm trên trang đặt lịch công khai): 22 ảnh đã thay, ảnh mẫu cũ chỉ gỡ khỏi dịch vụ (vẫn còn trong thư viện ảnh Square). Câu đầu mô tả: nail A1/A2/A4 「※写真は当店の施術例です。デザインや追加メニューにより料金が異なります。」; B1-1/B1-3/B1-4 「※写真は当店の施術ルームです。」; B1-2 「※写真は当店のフェイシャルケアの様子です。」; A10-1…4 thêm 「※写真は当店の施術例です。パーツ・ストーンは別料金です。」, giá vẫn 変動価格; A10-5 vẫn ẩn.
- Lưu ý khi sửa mô tả trên Square Dashboard: ô mô tả gộp mất các chỗ xuống dòng cũ; bấm Save là mô tả thành một đoạn liền. Sửa mô tả nhiều đoạn thì phải gõ lại các chỗ xuống dòng. C2-2 và C2-3 trên trang công khai hiện đã bị dính thành một đoạn (chưa sửa).
- B1-2 thấy mặt khách (đắp mặt nạ, nhắm mắt): cần giám đốc xác nhận khách đã đồng ý, tốt nhất bằng văn bản; chưa có thì thay ảnh khác hoặc làm mờ mặt. Ảnh/video làm mặt trên web và Google cũng vậy.

## Google Maps (19/12)
- Tên doanh nghiệp giữ nguyên "Yume Beauty Spa & Nail" (không thêm "(Yume Spa)" vào tên – trái nguyên tắc tên của Google).
- Mô tả: câu đầu thêm 「（ユメ ビューティースパ＆ネイル／愛称：Yume Spa）」; cuối đoạn truy cập thêm 「広めの駐輪場がございます。専用駐車場はございませんが、お店の向かいにコインパーキング（有料）がございます。」; thêm dòng 「お支払いは現金・クレジットカード・交通系IC・電子マネー・QRコード決済（PayPayなど）がご利用いただけます。」 (650/750 ký tự).
- Thuộc tính thanh toán theo bảng Airペイ ở quầy: Có – thẻ tín dụng, thẻ ghi nợ, VISA, Mastercard, China UnionPay, NFC (Apple Pay/iD/QUICPay), thẻ giao thông IC, PayPay, au PAY, d払い, Rakuten Pay. JCB và AMEX: lúc đầu đặt "Không" vì bảng ở quầy không có; giám đốc xác nhận Airペイ đã nhận cả hai (19/12) → đổi sang "Có", thêm vào web (6cc9a09), câu trả lời LINE, bot (triển khai 0061ef94) và giấy tờ 特商法.
- Thuộc tính bãi xe đã đúng sẵn: không có chỗ đỗ riêng, có bãi trả phí, không có bãi miễn phí.
- Ảnh/video: 2 ảnh làm mặt + 3 video (không tiếng) tải qua `promote/photos/add` (khung trên trang tìm kiếm nằm trong iframe, không tải được). Mọi thay đổi đang chờ Google xét (thường dưới 10 phút).
- Giấy tờ 特商法 (`docs/hop-dong/tokusho-*.html/.pdf`): dòng phương thức thanh toán sửa theo Airペイ (VISA・Mastercard・JCB・AMEX・銀聯, 電子マネー, QRコード決済), xuất lại PDF, vẫn 6 trang.
