# Project\_[Mã sinh viên]\_EcommerceApp

## 📌 Giới thiệu

Ứng dụng thương mại điện tử trên nền tảng di động với giao diện tối giản, hiện đại. Ứng dụng tích hợp API để hiển thị danh sách sản phẩm, quản lý giỏ hàng, thanh toán và mô phỏng xác thực người dùng.

## 🚀 Công nghệ sử dụng

- **Framework:** React Native với Expo.
- **State Management:** Redux Toolkit (hoặc Zustand) để quản lý state giỏ hàng (Cart) và người dùng (Auth).
- **API:** FakeStoreAPI (https://fakestoreapi.com).
- **Navigation:** React Navigation.
- **UI/Styling:** StyleSheet thuần hoặc Tailwind CSS (NativeWind).

## 📂 Cấu trúc thư mục

\`\`\`text
src/
├── assets/ # Hình ảnh, fonts, icons local
├── components/ # Các UI component tái sử dụng (ProductCard, Button, Header...)
├── screens/ # Các màn hình chính (HomeScreen, DetailScreen, CartScreen, CheckoutScreen)
├── navigation/ # Cấu hình Stack/Tab Navigator
├── services/ # Chứa các hàm fetch/axios gọi API
├── store/ # Cấu hình Redux store, slices
├── utils/ # Các hàm helper (format tiền tệ, validate form)
└── App.js # Entry point
\`\`\`

## ⚙️ Hướng dẫn khởi chạy

1. Clone dự án về máy.
2. Mở terminal tại thư mục dự án và chạy lệnh cài đặt:
   \`npm install\`
3. Khởi chạy ứng dụng với Expo:
   \`npx expo start\`
4. Quét mã QR bằng ứng dụng Expo Go trên điện thoại hoặc chạy trên máy ảo (Simulator/Emulator).
# shoppe
