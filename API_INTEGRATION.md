# Tích hợp API

Sử dụng **FakeStoreAPI** (`https://fakestoreapi.com`) để lấy dữ liệu giả lập. Nên sử dụng `axios` hoặc `fetch` để gọi API.

## 1. Endpoints Sản phẩm

- **Lấy danh sách sản phẩm (Home/Explore):**
  - `GET /products`
- **Lấy chi tiết 1 sản phẩm:**
  - `GET /products/{id}`
- **Lấy danh sách các danh mục (Filter):**
  - `GET /products/categories`
- **Lấy sản phẩm theo danh mục cụ thể:**
  - `GET /products/category/{category_name}`

## 2. Quản lý State Giỏ hàng (Cart)

Do API của FakeStore không lưu trữ giỏ hàng vĩnh viễn theo user một cách hoàn hảo, Giỏ hàng sẽ được quản lý bằng **Redux Toolkit** ở client-side.

- **CartItem Schema:**
  \`\`\`javascript
  {
  id: 1,
  title: "Oversized Fit Printed Mesh T-Shirt",
  price: 295.00,
  image: "https://fakestoreapi.com/img/...jpg",
  quantity: 1,
  selectedSize: "M", // Dữ liệu thêm vào từ UI
  selectedColor: "Blue" // Dữ liệu thêm vào từ UI
  }
  \`\`\`

## 3. Xác thực (Authentication)

- **Login giả lập:**
  - `POST /auth/login`
  - Body: `{ username: 'mor_2314', password: '83r5^_' }`
  - Nhận lại `token`, lưu vào State và `AsyncStorage` để duy trì phiên đăng nhập.

## 4. Xử lý Trạng thái

- Tạo các state `isLoading` và `isError`.
- Hiển thị `ActivityIndicator` của React Native hoặc component Skeleton khi đang fetch dữ liệu.
- Hiển thị `Alert` hoặc Toast message khi bắt lỗi trong khối `try/catch`.
