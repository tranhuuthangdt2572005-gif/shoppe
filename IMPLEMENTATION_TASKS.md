# Kế hoạch Thực thi (Checklist)

## Giai đoạn 1: Setup & UI Cơ bản

- [ ] Khởi tạo project với `npx create-expo-app`.
- [ ] Cài đặt thư viện: `@react-navigation/native`, `@react-navigation/bottom-tabs`, `axios`, `@reduxjs/toolkit`, `react-redux`.
- [ ] Thiết lập cấu trúc thư mục (src/components, src/screens,...).
- [ ] Cấu hình Navigation (Bottom Tabs cho màn hình chính, Stack cho Detail/Checkout).

## Giai đoạn 2: Trang Chủ (Yêu cầu 1)

- [ ] Dựng component `ProductCard`.
- [ ] Viết service gọi API `GET /products`.
- [ ] Render danh sách sản phẩm bằng `FlatList` (chia 2 cột với thuộc tính `numColumns={2}`).
- [ ] Hiển thị trạng thái Loading khi gọi API.

## Giai đoạn 3: Trang Khám Phá & Chi Tiết (Yêu cầu 1 & 5)

- [ ] Dựng UI trang Tìm kiếm / Khám phá.
- [ ] Gọi API lấy danh sách Categories và hiển thị dạng thanh cuộn ngang.
- [ ] Chức năng lọc sản phẩm theo Category hoặc Text input.
- [ ] Dựng UI trang Chi tiết sản phẩm (Detail Product).
- [ ] Xử lý chọn Size, Color bằng State nội bộ của màn hình.

## Giai đoạn 4: Giỏ Hàng (Yêu cầu 2)

- [ ] Setup Redux Store với `cartSlice` (các actions: `addToCart`, `removeFromCart`, `increaseQuantity`, `decreaseQuantity`).
- [ ] Gắn action `addToCart` vào nút ở trang Detail.
- [ ] Dựng màn hình Giỏ hàng (Cart Screen) hiển thị danh sách từ Redux store.
- [ ] Hiển thị linh động Tổng tiền (Total Price) phía dưới cùng.

## Giai đoạn 5: Thanh Toán & Xác Thực (Yêu cầu 3 & 5)

- [ ] Dựng form Thanh toán (Tên, Email, Địa chỉ) sử dụng `TextInput`.
- [ ] Validate form: Email phải đúng định dạng, các trường không được rỗng.
- [ ] Xử lý khi nhấn "Thanh toán": Xóa giỏ hàng (Redux action `clearCart`), hiển thị Modal/Alert thành công.
- [ ] Dựng màn hình Login cơ bản.
- [ ] Tích hợp API Login, lưu token bằng `AsyncStorage`.
