# Mẫu hợp đồng chung cho mọi gói nhiều buổi (エステ, 特定商取引法)

**Bản chuẩn 23/12/2026.** Em (Claude) đọc lại luật gốc trên e-Gov, ChatGPT soi 2 vòng (YUME-KEIYAKU-03, vai luật sư của khách rồi luật sư của tiệm). Thay bản 21/12 và mọi bản trước (`cu-truoc-21-12/`, **không dùng nữa**).

Khác bản 21/12:
- Trễ quá 30 phút: hủy lịch hôm đó, xếp ngày khác; không trừ buổi, không thu phí, thời hạn không kéo dài.
- Tách rõ mức trần theo luật và phí của tiệm; thêm câu "luật quy định thấp hơn thì theo luật".
- Hoàn tiền sớm nhất có thể, chậm nhất 14 ngày kể từ ngày khách báo dừng; ghi rõ không đòi trả một lần phần còn lại của gói C.
- Khách khai sai hoặc không khai tình trạng sức khỏe: tiệm không chịu trách nhiệm, trừ khi tiệm cố ý hoặc có lỗi. (Ghi "tuyệt đối không chịu trách nhiệm" thì vô hiệu theo 消費者契約法 Điều 8.)
- Thêm quyền của tiệm dừng phục vụ khi khách bạo lực, đe dọa, tình dục, hoặc thuộc 反社会的勢力.
- Mỗi tờ một gói; bán chung nhiều gói thì ghi mã các tờ kia và tổng tiền.
- Hai dòng ký nhận riêng: đã nhận 概要書面 trước khi ký (có giờ), đã nhận 契約書面.
- Tuổi: triệt lông từ 7 tuổi, VIO từ 16 tuổi. Bỏ mục 抗弁の接続 vì tiệm không nhận trả góp.

**Chưa dùng ngay được:** trước lần đầu phải nhờ 行政書士 hoặc 消費生活センター (quận Adachi) đọc bản in, và giám đốc làm xong mục "Việc của giám đốc". Trước lúc đó không bán プリヴェ và không bán gói trên ¥50,000.

## Tệp

| Tệp | Là gì |
|---|---|
| `hop-dong-ja.pdf` | Bản tiếng Nhật, 4 trang: 1–2 概要書面 (đưa **trước** khi ký), 3–4 契約書面 (đưa **ngay khi** ký) |
| `hop-dong-ja-vi.pdf` | Nhật chính + Việt nhỏ, 5 trang: 1–2 概要書面, 3–5 契約書面 |
| `hop-dong-ja-en.pdf` | Nhật chính + Anh nhỏ, 5 trang, cùng cách chia |

Ba bản cùng một nội dung; chữ Nhật là bản chính. Khách ký bản nào cũng được.

Không sửa tay các tệp `.html`/`.pdf`. Sửa `tools/hop-dong.mjs` rồi chạy `node tools/hop-dong.mjs`. Giá, số buổi, thời hạn và đơn giá quyết toán lấy từ `assets/js/menu-data.js`; đổi menu thì chạy lại lệnh này.

## Dùng cho gói nào

| | Gói | Thời hạn | Trả tiền | Phí hủy giữa chừng |
|---|---|---|---|---|
| A | フェイシャル 5回 | 6 tháng | Trả hết khi ký: tiền mặt, chuyển khoản, thẻ (1 lần) | Không thu |
| B | 光ムダ毛ケア 6回 (người lớn, bé gái 7–14, nam) | 12 tháng | Trả hết khi ký: như A; trên ¥50,000 chỉ tiền mặt, chuyển khoản | Không thu |
| C | プリヴェ Crystal / Platinum / Royal | 3 / 4 / 6 tháng | 35% khi ký, 65% sau lần 3 trước lần 4; tiền mặt, chuyển khoản | Trước lần 4: không thu. Từ lần 4: số thấp hơn giữa ¥20,000 và 10% phần còn lại |

**Hủy trong 8 ngày** (giám đốc chốt 21/12/2026): chỉ cho hợp đồng **trên 1 tháng và trên ¥50,000**: gói C và gói B trên ¥50,000. Từ ¥50,000 trở xuống không có quyền này. **Dừng giữa chừng** thì gói nào cũng được.

Hai trường hợp gói nhỏ vẫn được hủy 8 ngày theo luật, nhân viên phải nhớ:

- **Bán chung nhiều gói** (chào như một liệu trình, hoặc phải mua cả hai mới có ưu đãi) và tổng trên ¥50,000: tính là một hợp đồng lớn. Không tách hóa đơn để né luật.
- **Chặn khách ngoài đường rồi dẫn về tiệm**, hoặc nhắn tin/gọi mời đến mà giấu là sẽ chào gói, hoặc nhắn khách mới "chỉ bạn mới có giá đặc biệt này": thành 訪問販売. Phát tờ rơi ở ga và mời ngay trước cửa tiệm thì **không** sao. Mời soi da miễn phí thì nói luôn là có giới thiệu gói.

**Không nhận QR và tiền điện tử cho gói nhiều buổi** (Airペイ加盟店規約 Điều 29 và 特約 QR). Thẻ chỉ dùng cho gói từ ¥50,000 trở xuống, trả 1 lần; nếu khách hủy khi chưa làm buổi nào thì hủy toàn bộ giao dịch thẻ.

## Cách in

In màu, **100% (Actual size)**, không chọn "Fit to page" (chữ nhỏ hơn 8pt là sai luật). In 2 mặt. 概要書面 1 bộ cho khách; 契約書面 **2 bộ** (khách 1, tiệm 1), hai bên ký cả hai.

## Nhân viên làm theo thứ tự

1. Đưa 概要書面, ghi ngày giao, tên khách, tên người giải thích. Đọc cùng khách phần khung đỏ, thời hạn, cách trả tiền.
2. Khách quyết định rồi mới điền 契約書面: đánh dấu **một** gói; món hoặc vùng; số phút; giá gói và đơn giá (A: giá gói ÷ 5, B: giá gói ÷ 6, bỏ lẻ dưới ¥1; C in sẵn); tổng tiền; ngày bắt đầu – ngày hết hạn; cách trả.
3. Ghi tên nhân viên ký và ngày giao 契約書面. Khách ký, ký thêm hai dòng: 概要書面の受領 (ghi cả giờ, phải trước lúc ký hợp đồng) và 契約書面の受領. Với hợp đồng trên ¥50,000, ngày khách nhận 契約書面 là **ngày 1** của 8 ngày.
4. Khách dưới 18 tuổi: cha mẹ hoặc người giám hộ đứng tên và ký; đánh dấu ô đồng ý. Dưới 15 tuổi: lần nào cũng phải đi cùng. Gói nhiều buổi không cần giấy đồng ý riêng nữa; làm lẻ từng lần thì vẫn cần.
5. Gia hạn: ghi ngày mới, lý do, tên người phụ trách vào ô 延長したとき trên cả hai bản.

Không nói chắc chắn khỏi, hết, mãi mãi; không ép, không dọa (luật Điều 44).

## Quyết toán khi khách dừng

Hoàn = tiền đã nhận − (đơn giá × số buổi đã làm) − phí hủy (nếu có). Thiếu thì khách trả thêm. Trả lại sớm nhất có thể, chậm nhất 14 ngày kể từ ngày khách báo dừng.
Buổi khách không đến mà không báo: **không** tính là đã làm, nhưng thời hạn không kéo dài, và từ đó mỗi lần chỉ giữ một lịch.
Quá ngày hết hạn: về nguyên tắc không dùng tiếp, không hoàn. Trừ khi khách đã báo dừng trước hạn, hoặc do tiệm không xếp được lịch.

## Lưu giấy

Bản của tiệm giữ nơi khóa được, **7 năm**. Không chụp vào nhóm chat, không đưa lên repo này.

## Việc của giám đốc

1. Viết tay tên 代表社員; nếu trụ sở đăng ký khác địa chỉ tiệm thì điền thêm.
2. Nhờ 行政書士 / 消費生活センター đọc bản in. Hỏi thêm: phí hủy của C theo trần Điều 49; câu hết hạn (特約 2).
3. **Luật Điều 45**: gói thu trên ¥50,000 trước buổi đầu (Platinum, Royal, gói lông trên ¥50,000) thì phải có sẵn 貸借対照表, 損益計算書, 事業報告書 cho khách xem khi yêu cầu. Công ty chưa hết năm tài chính đầu: hỏi 行政書士 / kế toán.
4. Hỏi Airペイ: 特約 QR có ghi 脱毛 trong danh sách không được thu bằng QR; triệt lông **từng lần** có nhận PayPay… được không? Chưa hỏi xong thì nhận tiền mặt hoặc thẻ cho triệt lông.
5. Muốn gửi giấy bằng email phải có thủ tục xin đồng ý riêng (Điều 42 khoản 4). Mẫu này là giấy in.

## Nguồn đã đọc

- 特定商取引法 Điều 41, 42, 44, 45, 48, 49: https://laws.e-gov.go.jp/law/351AC0000000057
- 施行令 Điều 27 (¥50,000), 別表第四 (エステ): https://laws.e-gov.go.jp/law/351CO0000000295
- 施行規則 Điều 92–94 (các mục bắt buộc, khung đỏ chữ đỏ, từ 8pt): https://laws.e-gov.go.jp/law/351M50000400089
- 施行規則 Điều 105 (giấy tờ công ty phải có sẵn, giữ 3 năm); 消費者契約法 Điều 8–11: https://laws.e-gov.go.jp/law/412AC0000000061
- 消費者庁 逐条解説 Điều 11: 特商法49条2項 thuộc danh sách quy định riêng liên quan tới Điều 9 khoản 1 mục 1: https://www.caa.go.jp/policies/policy/consumer_system/consumer_contract_act/annotations/
- 消費者庁 逐条解説 特商法 Điều 41 (hợp đồng "一体") và Điều 2 (キャッチセールス, phát tờ rơi không thuộc diện): https://www.no-trouble.caa.go.jp/pdf/20240319la03_08.pdf , https://www.no-trouble.caa.go.jp/pdf/20240319la03_02.pdf
- Airペイ加盟店規約 Điều 29, QR決済に関する特約: https://cdn.p.recruit.co.jp/terms/ary-t-1004/index.html
- 割賦販売法 Điều 2 (trả 2 lần không phải bán trả góp): https://laws.e-gov.go.jp/law/336AC0000000159
