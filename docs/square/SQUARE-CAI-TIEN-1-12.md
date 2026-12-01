# Square 予約 – rà soát và bản sửa (1/12/2026 tối)

Giám đốc 1/12: "check lại Square xem đã dễ thu hút khách từ thiết lập lẫn hình ảnh chưa; nhiều ảnh trùng nhau; thêm các mục triệt lông ghi đang chuẩn bị".

## Hiện trạng (trang khách xem: book.squareup.com/appointments/69awg5w0exe62m/location/LK15VJNH9TBDG/services)
| Vấn đề | Chi tiết |
|---|---|
| Ảnh trùng | 4 dịch vụ チップ長さ出し dùng chung 1 ảnh (tips); 4 dịch vụ フェイシャル dùng chung 1 ảnh (lọ mỹ phẩm). |
| Mô tả giống hệt nhau | 8 dịch vụ ハンドネイル cùng một đoạn 「※写真はイメージです。基本の甘皮ケア…」 → khách lướt không thấy khác nhau, không có câu nào gợi thích. |
| Giá lệch với quảng cáo | Bài đăng / web ghi ご新規様 初回¥4,500, ¥4,980, ¥5,500, ¥6,600, ¥9,900 và 先着50名様 500円引き; Square chỉ hiện giá thường (¥5,500…) và không nhắc ưu đãi → khách bấm WEB予約 thấy giá khác, dễ bỏ. |
| Không có triệt lông | Bài đăng 6/12 đã báo 脱毛メニュー準備中 nhưng Square không có mục nào. |
| Trang mở thẳng danh sách | Không có ảnh bìa / lời giới thiệu / ưu đãi ở đầu trang (kiểm khi đăng nhập xem "Booking site" có ô mô tả, ảnh bìa không). |
| Đăng nhập | Dashboard Square đang bị đăng xuất → giám đốc đăng nhập rồi agent sửa. |

## Ảnh mới (không trùng) – `_square-img/v3/` (1000×1000, không đưa lên git)
| Dịch vụ | Tệp | Nguồn (giấy phép) |
|---|---|---|
| 長さ出し ワンカラー・ラメグラ | giữ ảnh hiện tại (tips) | Unsplash GV9_jUGReBo |
| 長さ出し マグネット・フラッシュ | `len-magnet.jpg` (khung hình video) | Pexels video 3997803 |
| 長さ出し 定額 Simple | `len-simple.jpg` (khung hình video) | Pexels video 35050097 |
| 長さ出し 定額 Trend | `len-trend.jpg` (khung hình video) | Pexels video 35049539 |
| ベーシック保湿フェイシャル | `facial-moist.jpg` (khung hình video kem dưỡng) | Pexels video 31643919 |
| うるおいマスクコース | `facial-mask.jpg` (lọ mỹ phẩm – ảnh đang dùng) | Unsplash W71jxsXrwyQ |
| 毛穴クレンジングコース | `facial-pore.jpg` (cây lăn mặt) | Pexels 6663564 |
| プレミアムフェイシャル | `facial-premium.jpg` (tay chăm sóc da mặt) | Pexels 9335967 |
| 脱毛（準備中） | `hair-removal.jpg` (sáp chân) | Pexels 6763618 |

Giấy phép Pexels/Unsplash: dùng thương mại miễn phí, được cắt/chỉnh; không ngụ ý người trong ảnh giới thiệu tiệm. Video Pexels là clip Reels đã tải 1/12 (`docs/sns/reels/reels.json` ghi trang gốc).

## Mô tả mới (JA) – câu đầu riêng từng dịch vụ, ưu đãi lên trước, nhãn イメージ vẫn nằm trong 2 dòng đầu
Quy ước chung:
- `OFF` = ご新規様はソフトジェルの付替オフ無料。
- `G50` = 先着50名様（12/12以降のご来店順）は500円引き。 (dịch vụ có giá lần đầu: 「さらに500円引き」)
- `TAIL` = 甘皮ケア・形整え込み。今ジェルが付いている場合は、種類（ソフトジェル／チップ／ハードジェル等）をご予約時にお知らせください。
- Không gạch giá, không ghi "通常価格", không nói "お得/¥1,000引き" so với giá thường (chưa có lịch sử bán).

(Chữ đầy đủ từng dịch vụ: `docs/square/square-mo-ta.json`.)

## Triệt lông – cách hiện "準備中" mà khách không đặt nhầm
- Tạo category `07 美容脱毛（準備中）`, 1 dịch vụ `美容脱毛メニュー（準備中）`, giá "Variable", ảnh `hair-removal.jpg`, mô tả trong `square-mo-ta.json` (ghi rõ 現在はご予約を受け付けておりません + LINE).
- ChatGPT YUME-SQUARE-01: phải chặn đặt lịch thật, không chỉ ghi chữ; dùng 美容脱毛, không 永久脱毛・医療脱毛.
- Thử: bật hiện online nhưng **không gán nhân viên nào** → trang đặt lịch hiện mục nhưng không có giờ trống. Nếu Square vẫn cho chọn giờ thì tắt online, chỉ để chữ ở mô tả trang + bài đăng.
- Không giá, không tự đặt tên từng vùng (mặt, nách, tay, chân…) khi giám đốc chưa gửi danh sách.

## Đọc chéo ChatGPT (YUME-SQUARE-01, trò chuyện tạm thời) – đã áp dụng
- Ghi rõ trang đặt lịch hiện giá thường, giá lần đầu / giảm giá áp dụng khi thanh toán (tránh 有利誤認).
- "先着50名" ghi rõ: 12/12以降にご来店の先着50名様・お一人様1回・定員に達し次第終了.
- Miễn phí tháo chỉ cho gel mềm (チップ・ハードジェル等は別料金).
- 長さ出し: bỏ câu "重複請求はありません", thay bằng "表示料金にMサイズ10本分を含む", ghi giá L trở lên ＋¥1,100〜 (menu-data addon).
- Câu đầu từng dịch vụ viết lại cho tự nhiên (ラメ "爪先に向かって", カラグラ không dùng "にじむ").
