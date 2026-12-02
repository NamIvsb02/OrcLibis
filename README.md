<div align="center">

# OrcLibis - Library Book Borrowing Management System

**Hệ thống quản lý mượn sách thư viện trực tuyến**

Nền tảng giúp độc giả tra cứu sách, gửi yêu cầu mượn và theo dõi lịch sử mượn trả; nhân viên thư viện quản lý đầu sách, nhà xuất bản, độc giả và duyệt phiếu mượn trên một giao diện quản trị.

[Hướng dẫn cài đặt](#6-cài-đặt-và-chạy-dự-án) · [Danh sách API](#45-danh-sách-api)

### Built With

![Vue.js](https://img.shields.io/badge/Vue_3-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

</div>

## 1. Giới thiệu

OrcLibis là website quản lý thư viện theo mô hình mượn sách trực tuyến. Độc giả tìm sách theo tên, thể loại, nhà xuất bản rồi gửi phiếu mượn; nhân viên thư viện duyệt phiếu, xác nhận trả sách và theo dõi tình hình mượn trả qua bảng thống kê. Hệ thống **tự động phát hiện phiếu quá hạn**, khóa thẻ độc giả vi phạm và gửi email nhắc trả sách.

Dự án được xây dựng theo kiến trúc tách rời Frontend (Vue 3) và Backend (Express + MongoDB), giao tiếp qua REST API.

### Mục tiêu dự án

- **Tra cứu sách thuận tiện:** xem danh sách, lọc theo thể loại và nhà xuất bản, xem chi tiết và sách liên quan.
- **Số hóa quy trình mượn trả:** độc giả gửi phiếu mượn trực tuyến, nhân viên duyệt hoặc từ chối, xác nhận trả sách.
- **Kiểm soát số lượng sách:** tự trừ số quyển khi duyệt mượn, cộng lại khi trả; không cho duyệt khi sách đã hết.
- **Xử lý quá hạn tự động:** chuyển trạng thái phiếu sang "Quá hạn", khóa thẻ độc giả và gửi email thông báo.
- **Quản trị tập trung:** quản lý sách, nhà xuất bản, độc giả, phiếu mượn và thống kê bằng biểu đồ.

## 2. Chức năng chính

### 2.1. Khách vãng lai

- Xem trang chủ, danh sách sách, chi tiết sách và sách cùng thể loại.
- Xem danh sách nhà xuất bản.
- Đăng ký tài khoản độc giả (kiểm tra trùng tên đăng nhập và email ngay khi nhập).

### 2.2. Độc giả

- Đăng nhập bằng tên đăng nhập và mật khẩu, nhận JWT có hạn 24 giờ.
- Gửi phiếu mượn sách (chọn ngày mượn, ngày trả); phiếu ở trạng thái **Chờ duyệt**.
- Theo dõi phiếu mượn của mình theo từng trạng thái: Chờ duyệt, Đang mượn, Quá hạn, Đã trả, Đã từ chối.
- Xem và cập nhật hồ sơ cá nhân, tải ảnh đại diện (JPG/PNG, tối đa 5MB).
- Thẻ bị khóa (do quá hạn) thì không thể tạo phiếu mượn mới.

### 2.3. Nhân viên thư viện (Staff)

- Đăng nhập tại trang riêng `/staff/login`.
- **Bảng điều khiển:** biểu đồ cột số lượt mượn theo tháng, biểu đồ tròn tỉ lệ trạng thái phiếu mượn.
- **Quản lý sách:** thêm, sửa, xóa, xem chi tiết; tải ảnh bìa; gán nhà xuất bản và nhiều thể loại.
- **Quản lý nhà xuất bản:** thêm, sửa, xóa, xem chi tiết.
- **Quản lý độc giả:** xem danh sách, chi tiết, xóa tài khoản.
- **Quản lý phiếu mượn:** duyệt, từ chối, xác nhận đã nhận lại sách.
- Xem và cập nhật hồ sơ nhân viên.

### 2.4. Tác vụ tự động của hệ thống

- Mỗi phút quét các phiếu **Đang mượn** đã quá ngày trả.
- Chuyển phiếu sang **Quá hạn**, khóa thẻ độc giả (`TrangThaiThe = locked`).
- Gửi email HTML liệt kê các sách quá hạn và số ngày trễ tới độc giả qua Gmail SMTP.

### 2.5. Vòng đời phiếu mượn

```mermaid
stateDiagram-v2
  [*] --> ChoDuyet: Độc giả gửi phiếu
  ChoDuyet --> DangMuon: Nhân viên duyệt (SoQuyen - 1)
  ChoDuyet --> DaTuChoi: Nhân viên từ chối
  DangMuon --> QuaHan: Quá ngày trả (tự động, khóa thẻ, gửi mail)
  DangMuon --> DaTra: Xác nhận trả (SoQuyen + 1)
  QuaHan --> DaTra: Xác nhận trả (SoQuyen + 1)
  DaTra --> [*]
  DaTuChoi --> [*]

  ChoDuyet: Chờ duyệt
  DangMuon: Đang mượn
  DaTuChoi: Đã từ chối
  QuaHan: Quá hạn
  DaTra: Đã trả
```

## 3. Công nghệ sử dụng

### Frontend

| Công nghệ                  | Mục đích                                         |
| -------------------------- | ------------------------------------------------ |
| Vue 3 + Vite 7             | Ứng dụng một trang (SPA), Single File Component  |
| Vue Router 4               | Điều hướng, chặn trang theo vai trò (guard)      |
| Axios                      | Gọi API, tự gắn header `Authorization: Bearer`   |
| vee-validate + yup         | Biểu mẫu và kiểm tra dữ liệu nhập                |
| jwt-decode                 | Đọc hạn token phía client                        |
| Tailwind CSS 4 + CSS riêng | Giao diện                                        |
| Chart.js                   | Biểu đồ thống kê trên bảng điều khiển            |
| Font Awesome               | Bộ icon                                          |

### Backend

| Công nghệ              | Mục đích                                      |
| ---------------------- | --------------------------------------------- |
| Node.js + Express 5    | REST API, CommonJS                            |
| MongoDB Node Driver 7  | Truy vấn, aggregation `$lookup` giữa các bảng |
| jsonwebtoken           | Cấp và xác thực access token                  |
| multer                 | Nhận file upload ảnh bìa sách, ảnh đại diện   |
| nodemailer             | Gửi email thông báo quá hạn qua Gmail         |
| dotenv, cors           | Biến môi trường, cho phép gọi API từ FE       |
| nodemon                | Tự khởi động lại server khi phát triển        |
| ESLint, Prettier       | Kiểm tra và định dạng mã nguồn                |

### Cơ sở dữ liệu

| Công nghệ | Mục đích                                                    |
| --------- | ----------------------------------------------------------- |
| MongoDB   | 6 collection: sách, thể loại, NXB, độc giả, nhân viên, phiếu mượn |
| Local disk | Lưu ảnh upload tại `BE_OrcLibis/app/uploads`, phục vụ qua `/api/upload` |

## 4. Kiến trúc hệ thống

Hệ thống theo mô hình Client–Server ba tầng. Khi phát triển, Vite dev server (cổng 3001) chuyển tiếp mọi request `/api` sang backend (cổng 3000).

```mermaid
flowchart TB
  U[Người dùng<br/>Khách · Độc giả · Nhân viên] --> FE[Frontend Vue 3 SPA<br/>Vite · cổng 3001]
  FE -- HTTP · REST JSON · JWT<br/>proxy /api --> BE

  subgraph BE[Backend Node.js + Express · cổng 3000]
    direction TB
    MW[Middleware<br/>CORS · JSON · verifyToken · multer] --> RT[Route]
    RT --> CT[Controller<br/>kiểm tra dữ liệu · trả response]
    CT --> SV[Service<br/>nghiệp vụ · truy vấn MongoDB]
    CRON[AutoLock<br/>chạy mỗi phút] --> SV
  end

  SV --> DB[(MongoDB<br/>orclibis)]
  CRON --> MAIL[Gmail SMTP<br/>email quá hạn]
  MW --> UP[Thư mục uploads<br/>ảnh bìa · avatar]
```

### 4.1. Các tầng backend

| Tầng       | File                                | Trách nhiệm                                          |
| ---------- | ----------------------------------- | ---------------------------------------------------- |
| Route      | `app/routes/{module}.route.js`      | Gắn URL, gắn middleware xác thực, cấu hình upload    |
| Controller | `app/controllers/{module}.controller.js` | Kiểm tra dữ liệu đầu vào, gọi service, trả response |
| Service    | `app/services/{module}.service.js`  | Nghiệp vụ và lệnh MongoDB (CRUD, aggregation)       |
| Middleware | `app/middlewares/auth.middleware.js` | Xác thực JWT từ header `Authorization`              |
| Utils      | `app/utils/*.util.js`               | Kết nối MongoDB, gửi mail, tác vụ tự khóa quá hạn   |

Backend gồm 6 module, mount tại `/api/<module>`: `book`, `borrow`, `category`, `publisher`, `reader`, `staff`.

### 4.2. Các tầng frontend

| Tầng       | Thư mục            | Trách nhiệm                                               |
| ---------- | ------------------ | --------------------------------------------------------- |
| View       | `src/views/`       | Trang gắn với route (trang người dùng và trang `/staff`) |
| Component  | `src/components/`  | Khối giao diện dùng lại: danh sách, form, header, sidebar |
| Service    | `src/services/`    | Một class gọi API cho mỗi module backend                 |
| Router     | `src/router/`      | Khai báo route, guard kiểm tra đăng nhập và vai trò       |
| Utils      | `src/utils/`       | Đọc token, vai trò, kiểm tra trùng username               |

### 4.3. Mô hình dữ liệu

```mermaid
erDiagram
  NhaXuatBan ||--o{ Sach : "xuất bản"
  category }o--o{ Sach : "phân loại"
  DocGia ||--o{ TheoDoiMuonSach : "mượn"
  Sach ||--o{ TheoDoiMuonSach : "được mượn"

  Sach {
    ObjectId _id
    string TenSach
    int SoQuyen
    int NamXuatBan
    ObjectId MaNXB
    ObjectId[] MaTheLoai
    string TacGia
    string MoTa
    string image
    number rate
  }
  NhaXuatBan {
    ObjectId _id
    string TenNXB
    string DiaChi
    string SDT
  }
  category {
    ObjectId _id
    string TenTheLoai
  }
  DocGia {
    ObjectId _id
    string Username
    string Password
    string HoTen
    string Email
    string SoDienThoai
    string DiaChi
    string Avatar
    string TrangThaiThe
  }
  NhanVien {
    ObjectId _id
    string Username
    string Password
    string HoTenNV
    string Email
    string SoDienThoai
    string DiaChi
  }
  TheoDoiMuonSach {
    ObjectId _id
    ObjectId MaDocGia
    ObjectId MaSach
    date NgayMuon
    date NgayTra
    string TrangThai
  }
```

### 4.4. Phân quyền

| Vai trò  | Cách xác định                                         | Phạm vi                                      |
| -------- | ----------------------------------------------------- | -------------------------------------------- |
| Khách    | Không có token                                        | Trang công khai, đăng ký, đăng nhập          |
| Độc giả  | `role = reader` lưu trong `localStorage` sau đăng nhập | Mượn sách, xem phiếu mượn, hồ sơ cá nhân     |
| Nhân viên | `role = staff`                                       | Toàn bộ trang `/staff/*`                     |

Phía backend, các route đọc và sửa thông tin độc giả, nhân viên được bảo vệ bằng middleware `verifyToken`.

### 4.5. Danh sách API

Base URL: `http://localhost:3000/api`. Đánh dấu 🔒 là route yêu cầu header `Authorization: Bearer <token>`.

| Module     | Phương thức và đường dẫn                                     | Mô tả                                |
| ---------- | ------------------------------------------------------------ | ------------------------------------ |
| Reader     | `POST /reader` · `POST /reader/login` · `GET /reader/check`  | Đăng ký, đăng nhập, kiểm tra username |
|            | 🔒 `GET /reader` · `GET/PUT/DELETE /reader/:id`               | Danh sách, chi tiết, cập nhật, xóa   |
|            | 🔒 `POST /reader/upload` (field `avatar`)                     | Tải ảnh đại diện                     |
| Staff      | `POST /staff` · `POST /staff/login` · `GET /staff/check`     | Tạo, đăng nhập, kiểm tra username    |
|            | 🔒 `GET /staff` · `GET/PUT/DELETE /staff/:id`                 | Quản lý nhân viên                    |
| Book       | `GET/POST/DELETE /book` · `GET/PUT/DELETE /book/:id`         | CRUD sách                            |
|            | `GET /book/:id/related` · `POST /book/upload` (field `image`) | Sách liên quan, tải ảnh bìa          |
| Publisher  | `GET/POST/DELETE /publisher` · `GET/PUT/DELETE /publisher/:id` | CRUD nhà xuất bản                  |
| Category   | `GET /category` · `POST /category`                           | Danh sách, thêm thể loại             |
| Borrow     | `GET/POST/DELETE /borrow` · `GET/PUT/DELETE /borrow/:id`     | CRUD phiếu mượn, đổi trạng thái      |
|            | `GET /borrow/user/:id`                                       | Phiếu mượn của một độc giả           |
| Upload     | `GET /upload/<tên file>`                                     | Lấy ảnh đã tải lên                   |

## 5. Cấu trúc dự án

```text
OrcLibis/
├── BE_OrcLibis/                   # Backend (Express + MongoDB)
│   ├── app/
│   │   ├── config/index.js        # cổng, chuỗi kết nối DB, JWT secret
│   │   ├── controllers/           # book, borrow, category, publisher, reader, staff
│   │   ├── middlewares/           # auth.middleware.js (verifyToken)
│   │   ├── routes/                # index.route.js gom các route con
│   │   ├── services/              # nghiệp vụ + truy vấn MongoDB
│   │   ├── utils/                 # mongodb, mail, autolock
│   │   ├── uploads/               # ảnh bìa sách, ảnh đại diện
│   │   └── api-error.js           # lớp lỗi có mã HTTP
│   ├── app.js                     # khởi tạo Express, middleware, router, xử lý lỗi
│   ├── server.js                  # kết nối DB, bật AutoLock, lắng nghe cổng
│   └── package.json
├── FE_OrcLibis/                   # Frontend (Vue 3 + Vite)
│   ├── public/                    # favicon, manifest
│   ├── src/
│   │   ├── assets/                # css/, image/
│   │   ├── components/            # BookList, BorrowForm, HeaderAdmin, ProfileSidebar,...
│   │   ├── views/                 # Home, Book, UserBorrow, Admin*, StaffLogin,...
│   │   ├── services/              # api.service.js + một service cho mỗi module
│   │   ├── router/index.js        # route + guard theo vai trò
│   │   ├── utils/auth.utils.js
│   │   ├── App.vue
│   │   └── main.js
│   ├── vite.config.js             # cổng 3001, proxy /api -> 3000
│   └── package.json
├── package.json                   # chart.js, nodemailer dùng chung
└── README.md
```

| Thư mục                  | Mô tả                                          |
| ------------------------ | ---------------------------------------------- |
| `BE_OrcLibis/`           | REST API, nghiệp vụ mượn trả, tác vụ tự động   |
| `FE_OrcLibis/`           | Giao diện cho độc giả và nhân viên thư viện    |
| `BE_OrcLibis/app/uploads/` | Ảnh do người dùng tải lên                    |

## 6. Cài đặt và chạy dự án

### 6.1. Yêu cầu

- Node.js `20.19+` hoặc `22.12+` và npm
- MongoDB (cài local hoặc dùng MongoDB Atlas)
- Tài khoản Gmail có bật **Mật khẩu ứng dụng** (App Password) để gửi email quá hạn

### 6.2. Clone repository

```bash
git clone https://github.com/NamIvsb02/OrcLibis.git
cd OrcLibis
```

### 6.3. Cấu hình biến môi trường

Tạo file `BE_OrcLibis/.env`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/orclibis
JWT_SECRET=chuoi_bi_mat_cua_ban
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

| Biến          | Ý nghĩa                                   | Mặc định                              |
| ------------- | ----------------------------------------- | ------------------------------------- |
| `PORT`        | Cổng backend                              | `3000`                                |
| `MONGODB_URI` | Chuỗi kết nối MongoDB                     | `mongodb://127.0.0.1:27017/orclibis`  |
| `JWT_SECRET`  | Khóa ký token                             | `secret` (nên đổi)                    |
| `EMAIL_USER`  | Gmail dùng để gửi thông báo               | không có                              |
| `EMAIL_PASS`  | Mật khẩu ứng dụng của Gmail đó            | không có                              |

> Không commit file `.env`. File này đã nằm trong `.gitignore` của backend.

### 6.4. Cài đặt thư viện

```bash
# Thư viện dùng chung ở thư mục gốc (chart.js cho trang thống kê)
npm install

# Backend
cd BE_OrcLibis
npm install

# Frontend
cd ../FE_OrcLibis
npm install
```

### 6.5. Chạy khi phát triển

```bash
# Terminal 1: backend
cd BE_OrcLibis
npm start

# Terminal 2: frontend
cd FE_OrcLibis
npm run dev
```

### 6.6. Truy cập dịch vụ

| Dịch vụ         | Địa chỉ                           |
| --------------- | --------------------------------- |
| Frontend        | http://localhost:3001             |
| Đăng nhập nhân viên | http://localhost:3001/staff/login |
| Backend API     | http://localhost:3000/api         |

### 6.7. Tạo dữ liệu ban đầu

Dự án chưa có script seed. Độc giả tự đăng ký tại `/register`. Tài khoản nhân viên đầu tiên tạo qua API:

```bash
curl -X POST http://localhost:3000/api/staff \
  -H "Content-Type: application/json" \
  -d '{"Username":"admin01","Password":"12345678","HoTenNV":"Quản trị viên","Email":"admin@orclibis.vn","SoDienThoai":"0900000000"}'
```

Thêm thể loại sách trước khi tạo sách:

```bash
curl -X POST http://localhost:3000/api/category \
  -H "Content-Type: application/json" \
  -d '{"TenTheLoai":"Văn học"}'
```

### 6.8. Build frontend

```bash
cd FE_OrcLibis
npm run build      # kiểm tra kiểu với vue-tsc rồi build vào dist/
npm run preview    # xem thử bản build
```

## 7. Ràng buộc nghiệp vụ và bảo mật

| Nội dung          | Chi tiết                                                                          |
| ----------------- | --------------------------------------------------------------------------------- |
| Đăng ký độc giả   | Username 6–20 ký tự, mật khẩu tối thiểu 8 ký tự, email hợp lệ, SĐT 10–11 chữ số; không trùng username và email |
| Xác thực          | JWT hạn 24 giờ, gửi qua header `Authorization: Bearer`; FE tự đăng xuất khi token hết hạn |
| Phân quyền FE     | Router guard chặn trang `/staff/*` với người không phải nhân viên                |
| Mượn sách         | Thẻ bị khóa không thể tạo phiếu; chỉ duyệt khi `SoQuyen > 0`                       |
| Upload ảnh đại diện | Chỉ JPG/PNG, tối đa 5MB                                                         |
| Quá hạn           | Quét mỗi phút, khóa thẻ và gửi email tự động                                     |

## 8. Thành viên dự án

| Thành viên   | Vai trò                  |
| ------------ | ------------------------ |
| Võ Thành Nam | Phát triển Frontend và Backend |

## 9. Định hướng phát triển

- Băm mật khẩu bằng bcrypt và thêm middleware phân quyền theo vai trò ở backend cho các route quản trị.
- Tự mở khóa thẻ khi độc giả đã trả hết sách quá hạn.
- Thêm chức năng gia hạn phiếu mượn, đặt trước sách đang hết.
- Tìm kiếm toàn văn, phân trang phía server.
- Script seed dữ liệu mẫu và đóng gói bằng Docker.
- Lưu ảnh lên dịch vụ đám mây thay cho ổ đĩa local.

## 10. Giấy phép

Dự án được thực hiện cho mục đích học tập, hiện chưa gắn giấy phép mã nguồn mở.

<div align="center">

**OrcLibis** · Mượn sách dễ dàng, quản lý thư viện gọn gàng

</div>
