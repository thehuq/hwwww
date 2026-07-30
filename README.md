# Mini Shop — Ứng dụng thương mại điện tử mini (React + MUI)

Ứng dụng demo gồm 4 trang: Đăng nhập, Trang chủ (danh sách sản phẩm), Chi tiết sản phẩm, Giỏ hàng.
Dữ liệu sản phẩm lấy từ [FakeStoreAPI](https://fakestoreapi.com/docs).

## Cài đặt & chạy thử

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ hiển thị trong terminal (mặc định `http://localhost:5173`).

## Tài khoản đăng nhập demo

- Email: `user@gmail.com`
- Mật khẩu: `password123`

## Cấu trúc thư mục

```
src/
  context/
    AuthContext.jsx   # quản lý đăng nhập, lưu user vào localStorage
    CartContext.jsx    # quản lý giỏ hàng (mảng id sản phẩm), lưu localStorage
  components/
    Header.jsx          # thanh điều hướng, icon giỏ hàng, đăng xuất
    ProductCard.jsx      # thẻ hiển thị 1 sản phẩm trong danh sách
    ProtectedRoute.jsx   # bảo vệ route, yêu cầu đăng nhập
  pages/
    Login.jsx            # trang đăng nhập
    Home.jsx              # trang chủ, danh sách sản phẩm + lọc theo danh mục
    ProductDetail.jsx     # trang chi tiết sản phẩm, nút thêm vào giỏ
    Cart.jsx               # trang giỏ hàng, cập nhật số lượng, tính tổng tiền
  App.jsx                  # cấu hình route + theme MUI
  main.jsx                 # điểm khởi chạy ứng dụng
```

## Tính năng chính

- **Đăng nhập giả lập**: kiểm tra email/password cố định, lưu trạng thái đăng nhập vào `localStorage`, tự động chuyển hướng nếu chưa đăng nhập.
- **Trang chủ**: gọi API `GET /products` (và `GET /products/category/:name` khi lọc theo danh mục), hiển thị tên, ảnh, giá và nút "Xem chi tiết".
- **Chi tiết sản phẩm**: gọi API `GET /products/:id`, hiển thị ảnh lớn, mô tả, giá, đánh giá và nút "Thêm vào giỏ hàng".
- **Giỏ hàng**: lưu dưới dạng mảng id (ví dụ `['1', '2', '3']`) trong `localStorage`, tự gộp nhóm để tính số lượng từng sản phẩm, hiển thị tổng tiền, cho phép tăng/giảm số lượng hoặc xóa sản phẩm.

## Build production

```bash
npm run build
npm run preview
```

## Công nghệ sử dụng

- React 19 + Vite
- React Router DOM 7
- Material UI (MUI) v9
- FakeStoreAPI (dữ liệu sản phẩm)
