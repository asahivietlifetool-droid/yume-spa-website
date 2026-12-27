/* Ảnh gallery. Bỏ file vào assets/img/gallery/ rồi thêm 1 dòng {src, alt}.
   Nhóm rỗng thì không hiện (18/12/2026: bỏ ô trống "準備中"); cả 3 nhóm rỗng thì ẩn cả mục Gallery.
   Khuyến nghị: ảnh dọc 4:5 (720×900), WebP ≤ 150KB, đã xóa EXIF/GPS. Ảnh khách: chỉ khi khách đồng ý, không lộ mặt.
   18/12/2026: ảnh chụp tại quán (assets/img/photos/CREDITS.md). 23/12/2026: giám đốc gửi ảnh phòng làm mới → space-beds thay space-salon (ảnh cũ có cây thông Noel).
   27/12/2026: thêm góc làm móng (bàn móng, bảng 160 màu, kệ sơn), đứng đầu; chú thích theo tiếng của trang; điện thoại chỉ hiện 2 ảnh đầu. */
window.YUME_GALLERY = {
  slots: 0,
  space:  [
    { src: "assets/img/gallery/space-nail.webp", alt: { ja: "ネイルスペース", vi: "Góc làm móng", en: "Nail space" } },
    { src: "assets/img/gallery/space-beds.webp", alt: { ja: "施術ルーム", vi: "Phòng chăm sóc da", en: "Treatment room" } },
    { src: "assets/img/gallery/space-lounge.webp", alt: { ja: "待合スペース", vi: "Góc chờ", en: "Waiting area" } }
  ],
  nails:  [ /* {src: "assets/img/gallery/nail-01.jpg", alt: "ワンカラー ベージュ"} */ ],
  guests: [ /* {src: "assets/img/gallery/guest-01.jpg", alt: "施術中の様子"} */ ]
};
