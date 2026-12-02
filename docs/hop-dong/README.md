# Giấy tờ 特定商取引法 cho gói nhiều buổi (エステ)

Bản nháp ngày 2/12/2026. **Chưa dùng được ngay:** trước lần dùng đầu tiên phải nhờ 行政書士 hoặc 消費生活センター (Trung tâm tư vấn người tiêu dùng của quận Adachi) đọc lại, và giám đốc điền / quyết các mục ở phần "Việc của giám đốc".

## Tệp trong thư mục

| Tệp | Là gì |
|---|---|
| `tokusho-ja.html` / `.pdf` | **Bản chính thức (tiếng Nhật)**. 6 trang A4: trang 1–2 概要書面, trang 3–6 契約書面 |
| `tokusho-vi.html` / `.pdf` | Bản dịch tham khảo tiếng Việt, cùng bố cục, 6 trang |
| `tokusho-en.html` / `.pdf` | Bản dịch tham khảo tiếng Anh, cùng bố cục, 6 trang |

Bản dịch ghi rõ 「本書は参考訳です。日本語版が正本となります。」. Khách ký **bản tiếng Nhật**; bản dịch chỉ để khách đọc hiểu (có thể đưa kèm).

- **概要書面** (văn bản tóm tắt): đưa cho khách **trước khi ký**, giải thích, ghi ngày giao, tên khách, người giải thích. Khách mang về đọc cũng được.
- **契約書面** (văn bản hợp đồng): đưa **ngay khi ký** (cùng ngày). In **2 bộ**: đánh dấu □お客様控え / □店舗控え, hai bên ký cả 2 bộ, khách giữ 1 bộ. Ngày khách nhận 契約書面 là ngày 1 của 8 ngày cooling-off, nên phải ghi ngày nhận và cho khách ký ô 受領の確認 trên bản của tiệm.

Dùng cho **mọi gói** (6回コース, 1年プラン, facial cao cấp, WAX VIO 5回). Luật chỉ bắt buộc khi gói **trên ¥50,000 và trên 1 tháng**, nhưng vì dùng chung giấy, gói dưới ¥50,000 (ví dụ WAX VIO 5回 ¥24,750) cũng được cooling-off 8 ngày theo hợp đồng.

## Cách in

In PDF ở **100% (Actual size)**, không chọn "Fit to page" (thu nhỏ có thể làm chữ dưới 8pt – luật cấm). In màu để khung đỏ, chữ đỏ ra đúng màu. 概要書面 in 1 tờ 2 mặt; 契約書面 in 2 tờ 2 mặt × 2 bộ.

Sửa chữ thì sửa tệp HTML rồi xuất lại PDF (Chrome không đầu):

```
"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="<thư mục>/tokusho-ja.pdf" "file:///<thư mục>/tokusho-ja.html"
```

Sau khi xuất, mở PDF kiểm tra vẫn đủ 6 trang và 契約書面 bắt đầu ở trang 3.

## Nhân viên phải điền

- 概要書面: ngày giao, tên khách, người giải thích; ô "ご検討中のコース" (tên gói, vùng, số buổi, số tiền ước tính).
- 契約書面: số hợp đồng; ngày ký; **họ tên nhân viên ký hợp đồng**; ngày giao 概要書面 và 契約書面; thông tin khách (tên, フリガナ, ngày sinh, tuổi, địa chỉ, điện thoại); **phụ huynh nếu khách dưới 18 tuổi** (phụ huynh là người ký); loại dịch vụ, tên gói, vùng, tổng số buổi, thời gian mỗi buổi; tiền gói, giá 1 buổi, tổng tiền, thuế; thời điểm và cách trả; thời hạn từ – đến; ký tên, đóng dấu hai bên; ô 受領の確認 trên bản của tiệm.
- Gói 6 lần = giá 1 lần × 5. Gói 1 năm = giá 1 lần × 6, ghi tổng số buổi 8. Giá lấy từ `assets/js/menu-data.js` (nguồn giá duy nhất), không tự đặt giá.
- Bé 7–12 tuổi: phụ huynh ký hợp đồng + giấy đồng ý riêng (giấy đồng ý **chưa có trong thư mục này**).

## Lưu giấy tờ

Giữ bản của tiệm (契約書面 có chữ ký, kèm ngày giao 概要書面) ở nơi khóa được, **tối thiểu 5 năm** sau khi hợp đồng kết thúc. Luật thuế doanh nghiệp (法人税法) yêu cầu công ty giữ chứng từ giao dịch 7 năm, nên **giữ 7 năm** là an toàn. Giấy có thông tin cá nhân của khách: không chụp lên nhóm chat, không đưa lên repo này.

## Phí hủy: luật cho phép tối đa vs quy định của tiệm

| Lúc hủy | Luật cho phép thu tối đa (エステ) | Tiệm Yume |
|---|---|---|
| Trong 8 ngày (cooling-off) | 0 – hoàn toàn bộ, kể cả buổi đã làm | Như luật |
| Sau 8 ngày, **chưa làm buổi nào** | ¥20,000 | 0 – hoàn toàn bộ |
| Sau 8 ngày, **đã làm** | Giá trị buổi đã làm + số thấp hơn giữa ¥20,000 và 10% số tiền còn lại | Chỉ trừ buổi đã làm: hoàn = (tiền gói ÷ tổng số buổi) × số buổi còn lại |

Ví dụ trong hợp đồng: gói 1 năm toàn thân (có mặt, VIO) ¥105,600, 8 buổi, hủy sau 3 buổi → luật cho hoàn tối thiểu ¥59,400, tiệm hoàn ¥66,000.

## Việc của giám đốc (chưa điền / chưa quyết)

1. **Tên 代表社員**: viết tay vào ô trống (không ghi vào tệp – repo công khai).
2. **Địa chỉ**: nếu trụ sở đăng ký của công ty khác địa chỉ tiệm, điền ô 本店所在地; thêm số tầng / phòng của アーバンステージ nếu có.
3. **Email nhận cooling-off**: đang ghi email tiệm đã công khai trên web (booking.yumespa.takenotsuka@gmail.com). Đổi thì sửa cả 3 tệp. Khi nhận thông báo hủy qua email, nên trả lời xác nhận đã nhận (消費者庁 khuyên).
4. **Làm tròn**: giá 1 buổi có số lẻ (ví dụ ¥71,500 ÷ 6) → mẫu đang ghi "làm tròn **lên** tiền hoàn cho khách". Giám đốc xác nhận.
5. **Cách hoàn tiền**: mẫu ghi tiền mặt / chuyển khoản (tiệm chịu phí) / hủy giao dịch thẻ. Giám đốc xác nhận.
6. **Hết hạn mà còn buổi chưa dùng**: mẫu chưa ghi (chỉ có gia hạn khi mang thai, ốm, bị thương). Cần quyết rồi ghi vào ô 特約 – không nên ghi "mất luôn" khi chưa hỏi 行政書士.
7. **Luật Điều 45**: tiệm nhận trước trên ¥50,000 thì phải để sẵn ở tiệm 貸借対照表, 損益計算書, 事業報告書 cho khách xem khi yêu cầu (lập trong 3 tháng sau mỗi năm tài chính). Công ty mới chưa hết năm tài chính đầu thì làm thế nào – hỏi 行政書士 / kế toán.
8. **Giao giấy bằng điện tử** (email, PDF): mẫu này là **giấy in**. Muốn gửi điện tử phải xin khách đồng ý bằng văn bản theo thủ tục riêng (luật Điều 42 khoản 4, 施行令 Điều 26, 施行規則 Điều 97–102). Chưa làm thì chỉ giao giấy.
9. **Nhân viên bán gói**: không nói sai về hiệu quả, giá, điều kiện hủy; không ép, không dọa (luật Điều 44 – vi phạm thì khách được hủy, tiệm bị xử phạt); không hứa kết quả; không dùng từ cấm (danh sách trong `BAN-GIAO-CODEX.md`).

## Điểm chưa chắc

- Mục 抗弁の接続 (割賦販売法): Square ở Nhật thường chỉ nhận trả thẻ 1 lần; mẫu vẫn ghi điều khoản cho trường hợp khách trả góp / trả quay vòng. Khách tự đổi sang trả góp sau khi mua có được áp dụng hay không: chưa chắc.
- Địa chỉ ghi trên giấy nên là địa chỉ tiệm hay trụ sở đăng ký: chưa chắc → mẫu có cả hai ô.

## Nguồn đã đọc (2/12/2026)

- Luật 特定商取引に関する法律 (Điều 41, 42, 44, 45, 48, 49, 49の2), e-Gov: https://laws.e-gov.go.jp/law/351AC0000000057
- 施行令 (Điều 24–31, 別表第四: エステ = trên 1 tháng, trên ¥50,000; phí hủy ¥20,000 / ¥20,000 hoặc 10%; 別表第五 sản phẩm liên quan), e-Gov: https://laws.e-gov.go.jp/law/351CO0000000295
- 施行規則 (Điều 92 概要書面, 93–94 契約書面: khung đỏ chữ đỏ, chữ từ 8pt; 97–102 giao điện tử; 105 sổ sách; 109), e-Gov: https://laws.e-gov.go.jp/law/351M50000400089 (bản đang hiệu lực, lấy qua API https://laws.e-gov.go.jp/api/1/lawdata/351M50000400089)
- 消費者庁 – 特定継続的役務提供: https://www.no-trouble.caa.go.jp/what/continuousservices/
- 消費者庁 – Hỏi đáp cooling-off bằng bản ghi điện tử (email, form, FAX…; câu mẫu 「電子メールでクーリング・オフを行う場合には、以下のアドレスにお送りください。」): https://www.no-trouble.caa.go.jp/qa/coolingoff.html
- 消費者庁 – Các lần sửa luật (令和3年改正: cooling-off bằng điện tử từ 1/6/2022, giao giấy điện tử từ 1/6/2023): https://www.no-trouble.caa.go.jp/revision/
