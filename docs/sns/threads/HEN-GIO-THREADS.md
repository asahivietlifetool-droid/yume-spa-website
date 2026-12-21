# Hẹn giờ Threads @yumebeautyspa_takenotsuka

Tài khoản Threads đăng nhập bằng Instagram @yumebeautyspa_takenotsuka (giám đốc đăng nhập 2/12/2026). Hồ sơ: tiểu sử tiếng Nhật (giờ mở cửa, nhận khách cuối 20:30, LINE @534zwthb) và link https://yumebeautyspa.com/ (link LINE không lưu được trên web).

## Giới hạn
- **Threads từ 9/12/2026 (giám đốc duyệt):** tối đa **1 bài/ngày**, **không để link trong bài** (ghi "ご予約はプロフィールのリンクから。LINE @534zwthb"). 7–8/12 Threads gỡ 4 bài vì spam ("actions at high volume") khi lịch có 3–4 bài/ngày kèm 2 link; cả bài không link cũng bị gỡ → số lượng là nguyên nhân chính. Đã gửi Request review cả 4 bài ngày 9/12.
- Threads chỉ cho hẹn **tối đa 25 bài cùng lúc** ("You can schedule up to 25 threads").
- Vì vậy lịch nằm ở `lich-threads.json` (63 bài, 2–26/12) với `trang_thai`. Task `yume-threads-nap-lich` chạy mỗi tối 22:40 để nạp thêm bài vào chỗ trống, rồi commit tệp này.

## Cách nạp một lô (Claude in Chrome)
1. `node tools/threads-next.mjs missed` (bài quá giờ chưa hẹn → bo-qua), rồi `node tools/threads-next.mjs list N` để có đường dẫn tệp.
2. Trên threads.com: New thread → nút Drafts (aria-label "Drafts") liệt kê bài đã hẹn ("Posting …"). Chỗ trống = 25 − số bài đó. Bấm ← để quay lại khung soạn trống.
3. `node tools/threads-next.mjs bundle N | Set-Clipboard`. Trong trang, tạo textarea tạm, focus, ctrl+v, `JSON.parse`, lưu `sessionStorage.thPlan = JSON.stringify(plan)`, `thPrep = prep`, `thSubmit = submit`, xóa textarea.
4. Với từng id: chạy `await (new (Object.getPrototypeOf(async function(){}).constructor)('id', sessionStorage.getItem('thPrep')))('<id>')`. Kết quả JSON:
   - `banner` phải đúng ngày giờ (giờ Nhật, GMT+9).
   - `topicRes: "open@x,y"` → bấm chuột thật (computer left_click) vào x,y để chọn chủ đề (sự kiện JS không chọn được). `nomatch` → để trống chủ đề.
   - Bài có ảnh/video (`media: 1`): `find` "file-input" → `file_upload` tệp từ bước 1, chờ 2–4 giây.
5. Chạy `thSubmit` với cùng id: kiểm lại chữ, ngày giờ, có ảnh, chủ đề đã chọn, rồi bấm Schedule. `ok: true` là xong. `LIMIT 25` → bấm OK, Cancel → Don't save, dừng.
6. `node tools/threads-next.mjs mark id1,id2` → commit `lich-threads.json`.

Chữ bài dán bằng sự kiện paste (không gõ) để "@534zwthb" không bật gợi ý nhắc tên. Không sửa chữ bài; không bấm Post (đăng ngay).
