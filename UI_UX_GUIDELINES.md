# Hướng dẫn Thiết kế Giao diện (UI/UX)

Ứng dụng tuân theo phong cách thiết kế Minimalist (Tối giản), tập trung vào sản phẩm với tone màu sáng.

## 🎨 Bảng màu (Color Palette)

- **Background:** `#FFFFFF` (Trắng) hoặc `#F8F9FA` (Xám rất nhạt) cho các vùng nền phụ.
- **Primary Text:** `#1A1A1A` (Đen) - Dùng cho tiêu đề, tên sản phẩm.
- **Secondary Text:** `#888888` (Xám) - Dùng cho mô tả, danh mục, số lượng đánh giá.
- **Accent Color:** `#0056D2` (Xanh dương) - Dùng cho trạng thái active, chọn size/màu.
- **Price (Discount):** `#FF4B4B` (Đỏ) - Dùng cho giá đang sale.
- **Button/CTA:** `#1A1A1A` nền đen, chữ trắng - Dùng cho các nút hành động chính (Buy Now, Add to Cart).

## 🖋 Typography

- **Font chữ:** Khuyến nghị dùng `Inter` hoặc `Poppins` (có thể load qua `expo-font`).
- **Header:** Bold, 20-24px.
- **Product Name:** Medium, 14-16px.
- **Price:** Bold, 16px.

## 🧩 Các Components cốt lõi

1. **Bottom Tab Navigation:** Gồm 4 tab (Home, Explore, Notification, Profile). Có badge màu đỏ báo số lượng ở icon Notification/Cart.
2. **Product Card (Thẻ sản phẩm):**
   - Nền thẻ màu xám nhạt, bo góc 12px.
   - Icon "Heart" (Yêu thích) nằm absolute ở góc phải trên.
   - Cấu trúc text: Tên thương hiệu + Rating -> Tên sản phẩm -> Giá sale + Giá gốc (có gạch ngang).
3. **Filter Chips (Trang Khám phá):** Các nút bo tròn hiển thị danh mục (Bags, Wallets, Footwear), có thể scroll ngang (`ScrollView horizontal`).
4. **Detail Screen:**
   - Slider ảnh sản phẩm (có pagination dots).
   - Vùng chọn Color (các hình tròn màu) và Size (các ô bo góc).
   - Bottom bar dính đáy chứa 2 nút: `Add to Cart` (Outlined) và `Buy Now` (Solid).
