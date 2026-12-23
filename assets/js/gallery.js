/* Ảnh gallery. Bỏ file vào assets/img/gallery/ rồi thêm 1 dòng {src, alt}.
   Nhóm rỗng thì không hiện (18/12/2026: bỏ ô trống "準備中"); cả 3 nhóm rỗng thì ẩn cả mục Gallery.
   Khuyến nghị: ảnh dọc 4:5 (720×900), WebP ≤ 150KB, đã xóa EXIF/GPS. Ảnh khách: chỉ khi khách đồng ý, không lộ mặt.
   18/12/2026: ảnh chụp tại quán (assets/img/photos/CREDITS.md). 23/12/2026: giám đốc gửi ảnh phòng làm mới → space-beds thay space-salon (ảnh cũ có cây thông Noel). */
window.YUME_GALLERY = {
  slots: 0,
  space:  [
    { src: "assets/img/gallery/space-beds.webp", alt: "施術ルーム · Treatment room" },
    { src: "assets/img/gallery/space-lounge.webp", alt: "待合 · Waiting area" }
  ],
  nails:  [ /* {src: "assets/img/gallery/nail-01.jpg", alt: "ワンカラー ベージュ"} */ ],
  guests: [ /* {src: "assets/img/gallery/guest-01.jpg", alt: "施術中の様子"} */ ]
};
