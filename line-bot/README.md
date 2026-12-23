# Yume LINE bot – trợ lý LINE đa ngôn ngữ (YUME-LINE-AI-01)

LINE Official Account @534zwthb → Messaging API → **Cloudflare Worker** (thư mục này) → (AI, chỉ khi giám đốc duyệt) → LINE Reply API.
Trả lời 日本語 · Tiếng Việt · English · Tagalog; giá chỉ lấy từ `assets/js/menu-data.js` (= YumeSpa Menu.docx); có HUMAN_HANDOFF (chuyển nhân viên, bot ngừng chen vào).

- Báo cáo: [`YUME-LINE-AI-01-REVIEW.md`](YUME-LINE-AI-01-REVIEW.md)
- Việc giám đốc tự bấm: [`docs/HUONG-DAN-GIAM-DOC.md`](docs/HUONG-DAN-GIAM-DOC.md)
- Câu trả lời giai đoạn A (dán vào OA Manager): [`docs/GIAI-DOAN-A-tra-loi-tu-dong.md`](docs/GIAI-DOAN-A-tra-loi-tu-dong.md)
- Hội thoại mẫu 4 ngôn ngữ: [`docs/ket-qua-thu-4-ngon-ngu.md`](docs/ket-qua-thu-4-ngon-ngu.md)
- Quyền riêng tư (nháp): [`docs/QUYEN-RIENG-TU.md`](docs/QUYEN-RIENG-TU.md)
- Rà soát ChatGPT 1/12 và việc đã sửa: [`docs/chatgpt-ket-qua-YUME-LINE-AI-01.md`](docs/chatgpt-ket-qua-YUME-LINE-AI-01.md)
- Trả lời ngay trong LINE, không đẩy khách sang web (giám đốc 3/12, chốt với ChatGPT): [`docs/chatgpt-ket-qua-YUME-LINE-UX-01.md`](docs/chatgpt-ket-qua-YUME-LINE-UX-01.md)

## Cấu trúc
| Tệp | Việc |
|---|---|
| `src/worker.js` | Điểm vào: `/webhook` (kiểm chữ ký, trả 200 ngay, xử lý nền), `/admin`, `/health` |
| `src/bot.js` | Chống trùng → chống spam → HUMAN_HANDOFF → định tuyến → AI → trả lời |
| `src/intents.js`, `src/text.js`, `src/lang.js` | Hiểu câu hỏi 4 thứ tiếng (sai chính tả, không dấu, trộn tiếng), không cần AI |
| `src/answers.js` | Câu trả lời cố định 4 thứ tiếng, giá/thời gian lấy từ dữ liệu |
| `src/consult.js`, `src/consult-data.js` | Nút chọn ngôn ngữ + tư vấn móng / da mặt: **nguyên văn** `docs/line/tra-loi-tu-dong.json` (giai đoạn A). `consult-data.js` **tự sinh** (`node tools/build-consult.mjs`), bản sao nguồn ở `data/` |
| `src/handoff.js` | Nhận câu "muốn nói chuyện với nhân viên / người thật" bằng 4 tiếng (23/12/2026): ghép "ai" + "muốn làm gì", không liệt kê từng câu. Khách nhắn kiểu mới mà bot trượt → thêm vào nhóm ý ở đây + thêm câu vào `test/handoff.test.js` |
| `src/campaign.js` | 期間限定 ネイルモデル募集 (A10, giám đốc 18/12/2026): khách hỏi làm mẫu → **nguyên văn** 2 bong bóng JSON đúng ngôn ngữ rồi chuyển nhân viên móng. Chỉ khi ngày giờ Nhật ≤ ngày cuối `period` của cat `model` trong `menu-data.js` (một chỗ duy nhất); sau hạn bot như trước. Từ khóa ngắn (`モデル`, `Model`, `Mag-model`, `Làm mẫu`, `Mẫu nail`) chỉ khớp khi khách gửi đúng nguyên chữ |
| `src/kb-data.js` | **Tự sinh** từ `assets/js/menu-data.js` (`node tools/build-kb.mjs`) – không sửa tay. Mục `campaign: true` (A10) **không** vào kho giá thường, chỉ giữ hạn (`campaigns`) |
| `src/facts.js` | Địa chỉ, giờ, thanh toán, link (có ghi nguồn) |
| `src/safety.js` | Chặn thông tin nhạy cảm khỏi AI, từ cấm, kiểm câu AI (giá/giờ/link/ngôn ngữ) |
| `src/ai.js` | Gọi Claude API `claude-sonnet-5-5` (mặc định tắt), không suy nghĩ mở rộng, cache, hết giờ chờ → câu dự phòng |
| `src/store.js` | Durable Object (SQLite, gói Free): trạng thái tối thiểu, chống trùng, trần chi tiêu AI theo yên (tháng/ngày) |
| `src/admin.js` | Trang `/admin` cho PC/điện thoại: hộp "Khách của tôi" / "Tất cả" theo chủ đề + ngôn ngữ, giao khách, nhận/trả khách, dừng khẩn cấp |
| `richmenu/` | Thiết kế + ảnh PNG 4 ngôn ngữ + JSON Messaging API |
| `test/` | 138 test (78 kịch bản + 16 kiểm dữ liệu/quy tắc/tham số AI + 13 chia khách theo chủ đề/ngôn ngữ + 16 ngôn ngữ trả lời / câu mẫu /admin + 10 trả lời trong LINE `ux.test.js` + 5 làm mẫu nail `model.test.js`), chạy bằng Node 20+, không cần cài gì |
| `tools/e2e-miniflare.mjs` | 22 kiểm tra trong runtime thật của Cloudflare (workerd), không ra mạng |

## Lệnh
```powershell
node tools/build-kb.mjs          # sinh lại dữ liệu giá sau khi sửa menu-data.js
node tools/build-consult.mjs     # sinh lại câu tư vấn / chọn ngôn ngữ sau khi sửa docs/line/tra-loi-tu-dong.json
npm run check                    # kiểm giá khớp menu-data.js + câu tư vấn khớp JSON + 138 test (không cần npm install)
npm install                      # một lần: wrangler + Anthropic SDK
node tools/e2e-miniflare.mjs     # thử trong workerd (LINE/AI giả lập)
node tools/render-richmenu.mjs   # xuất lại ảnh rich menu (Chrome chạy ẩn)
node tools/richmenu.mjs          # sinh JSON rich menu; --apply để tạo trên LINE (cần token)
node tools/transcript.mjs        # ghi docs/ket-qua-thu-4-ngon-ngu.md
node tools/export-faq.mjs        # ghi docs/GIAI-DOAN-A-tra-loi-tu-dong.md
powershell -ExecutionPolicy Bypass -File tools\trien-khai.ps1   # deploy (giám đốc đăng nhập + dán khóa)
powershell -ExecutionPolicy Bypass -File tools\dan-khoa-line.ps1        # dán Channel secret + access token, tạo mật khẩu /admin
powershell -ExecutionPolicy Bypass -File tools\tao-mat-khau-admin.ps1   # chỉ tạo lại mật khẩu /admin (ADMIN_TOKEN)
powershell -ExecutionPolicy Bypass -File tools\richmenu-ap-dung.ps1     # dán token (ẩn) → tạo 4 rich menu, in RICHMENU_IDS
```

Đợt làm mẫu nail hết hạn (sau 18/2/2027 giờ Nhật): bot tự thôi trả lời, không cần deploy. Muốn đổi hạn: sửa `period` trong `assets/js/menu-data.js` → `node tools/build-kb.mjs` → `npm run check` → deploy. Gỡ 4 câu khỏi JSON sau hạn cũng được (chạy lại `node tools/build-consult.mjs`).

Khóa chỉ để trong Cloudflare Secrets (`wrangler secret put`); `.dev.vars` và `node_modules/` không lên git.
Lưu ý: GitHub Pages phát hành mọi thứ trên `main`. Nếu merge nhánh này vào `main`, thư mục `line-bot/` sẽ xem được công khai tại yumebeautyspa.com/line-bot/ (không có khóa, nhưng có báo cáo nội bộ) → cân nhắc chuyển sang repo riêng tư trước khi merge.
