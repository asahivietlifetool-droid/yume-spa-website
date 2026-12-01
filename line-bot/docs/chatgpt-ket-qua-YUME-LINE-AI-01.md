# Kết quả rà soát ChatGPT – YUME-LINE-AI-01 (1/12/2026)

Hỏi bằng `docs/hoi-chatgpt-YUME-LINE-AI-01.md` (ChatGPT không đăng nhập trong trình duyệt tích hợp – tài khoản ChatGPT của giám đốc chưa đăng nhập ở đó; nội dung gửi không có khóa, mật khẩu, số điện thoại hay dữ liệu khách). Dưới đây là tóm tắt (không chép nguyên văn) và việc Claude đã làm theo từng ý.

## Kết luận của ChatGPT
| Hạng mục | Kết luận |
|---|---|
| Giai đoạn A (rich menu + trả lời từ khóa + chat tay) | **GO** |
| Giai đoạn B chế độ FAQ (không AI) | **GO** sau khi giám đốc xác nhận bảng giá, điều kiện ưu đãi, giờ nhận cuối, thanh toán |
| Bật AI | **CONDITIONAL GO** – chưa bật cho khách thật tới khi xong quyền riêng tư (chuyển dữ liệu ra nước ngoài, đồng ý), hợp đồng/lưu trữ dữ liệu của Anthropic, diễn tập sự cố |
| Kiến trúc, FAQ 4 ngôn ngữ, kiểm soát giá, ngân sách | Tốt / hợp lý |
| Lộ trình đề xuất | 12/12 bật FAQ + rich menu + chat tay, chưa AI → 12–18/12 theo dõi → 19/12 vẫn FAQ; AI chỉ chạy thử giới hạn khi đủ điều kiện → đánh giá sau 2–4 tuần |

## 5 việc ChatGPT yêu cầu sửa/xác minh trước khi chạy thật → đã làm
| # | Yêu cầu | Đã sửa |
|---|---|---|
| 1 | replyToken LINE: trả lời trong giới hạn thời gian, không thử lại token đã dùng | AI tối đa 15 giây (kẹp ≤ 25 giây); sự kiện LINE gửi lại hoặc đã cũ hơn 45 giây thì không gọi AI (tránh tốn tiền cho token đã hết hạn); không bao giờ thử lại reply. Có test |
| 2 | HUMAN_HANDOFF: khách không tự bật lại AI khi nhân viên chưa kết thúc | Mặc định nút của khách chỉ **gửi yêu cầu** "自動応答の再開を依頼"; nhân viên bấm ở `/admin` mới bật lại (`CUSTOMER_RESUME = "request"`; muốn cách cũ đặt `"direct"`). Trong lúc chờ, các nút rich menu (giá, giờ, địa chỉ…) vẫn trả lời |
| 3 | Quyền riêng tư: đồng ý trước khi gửi câu hỏi tới AI ở nước ngoài | AI chỉ chạy với khách đã bấm **「AIで回答する」** sau khi đọc thông báo (gửi tới Anthropic, Mỹ; không gửi thông tin cá nhân; link chính sách). Lưu thời điểm + phiên bản thông báo; khách từ chối → không bao giờ gọi AI, vẫn có FAQ và nhân viên. **Chưa có `PRIVACY_URL` thì AI không chạy** |
| 4 | Giá lần đầu: tránh hiểu nhầm giảm giá | Câu mới: "初回限定メニューもございます（…¥4,500・税込）。対象メニューとご利用条件はメニューページをご確認ください" + link; không dùng 通常価格/今だけ/残りわずか |
| 5 | Admin: cảnh báo khách chờ, trạng thái, phân quyền, nhật ký | `/admin`: trạng thái 未対応 (đỏ nếu chờ > 15 phút trong giờ mở cửa) / 対応中 / 再開依頼, nút **対応開始**; tài khoản nhân viên riêng (`ADMIN_USERS`) chỉ được nhận/trả khách, chủ (ADMIN_TOKEN) mới đổi chế độ toàn bộ và xóa dữ liệu; nhật ký thao tác 90 ngày |

## Góp ý khác → đã làm
- Câu chuyển nhân viên không hứa giờ trả lời; ngoài giờ: "現在、営業時間外です。メッセージは受け付けました。翌営業日以降、スタッフが確認のうえ…".
- Tiếng Việt: giữ câu giám đốc "Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ", thêm "tùy ca làm việc, có lúc cần chờ nhân viên phù hợp".
- Bộ lọc nhạy cảm thêm: số thẻ, tài khoản ngân hàng, mã bưu chính/địa chỉ nhà, chảy máu.
- Kiểm câu AI chặn thêm câu hứa hiệu quả (美肌, 医学的, 効果があります, アレルギーでも…).
- FAQ thêm: sửa móng gãy/nứt (亀裂補修 ¥550), đá/phụ kiện/3D, chỉ tháo gel (chưa đặt online được → gọi/nhân viên), đến muộn, móng ngắn/cắn móng (nhân viên xem), gel giữ được bao lâu (không hứa số ngày).

## Còn chờ giám đốc / chưa làm được trong mã
- Pháp lý: xác minh nơi xử lý và thời gian lưu dữ liệu của Anthropic API (ChatGPT lưu ý: mặc định có thể lưu tới 30 ngày; Zero Data Retention phải xin riêng), xác nhận Spend limit của Anthropic Console là giới hạn cứng hay chỉ cảnh báo.
- Trang chính sách quyền riêng tư 4 ngôn ngữ trên website (`/privacy/`) – việc của website, ngoài nhánh này; nháp ở `docs/QUYEN-RIENG-TU.md`.
- Chốt trước 12/12: điều kiện ¥4,500, ngày kết thúc ưu đãi, thanh toán thực tế, quy tắc giờ nhận cuối, chính sách đến muộn/hủy/đổi, thời gian nhân viên phản hồi, ai phụ trách tiếng Việt/Anh/Tagalog, có cho trẻ em đi cùng không.
- Ước lượng lượng tin: ChatGPT cho rằng 2.700 tin/tháng là kịch bản cao cho tiệm mới (khởi đầu 500–1.000 tin) → chi phí AI thật có thể thấp hơn nhiều.
