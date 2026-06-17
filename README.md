# Hướng Dẫn Triển Khai Liên Tục (Continuous Deployment - CD) Lên Render & MongoDB Atlas

Tài liệu này hướng dẫn chi tiết cách deploy dự án **exam_shop** (NodeJS, Express, EJS, MongoDB) lên internet hoàn toàn miễn phí bằng **Render** và **MongoDB Atlas**.

---

## 📋 Yêu Cầu Chuẩn Bị
1. Tài khoản [GitHub](https://github.com)
2. Tài khoản [Render](https://render.com) (Đăng ký nhanh bằng GitHub)
3. Tài khoản [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

## 🛠️ Bước 1: Đẩy Dự Án Lên GitHub

Dự án đã được tự động thêm file `.gitignore` để tránh đẩy thư mục `node_modules` nặng nề lên GitHub. Hãy thực hiện các lệnh sau trên Terminal máy tính của bạn:

1. Khởi tạo Git trong thư mục dự án `exam_shop`:
   ```bash
   git init
   ```
2. Thêm tất cả file và commit:
   ```bash
   git add .
   git commit -m "Configure project for Render deployment"
   ```
3. Tạo một Repository mới trên GitHub (đặt tên là `exam_shop`, chế độ **Public**).
4. Liên kết và đẩy code lên GitHub (thay thế URL bằng link repo của bạn):
   ```bash
   git branch -M main
   git remote add origin <LINK_GITHUB_REPO_CỦA_BẠN>
   git push -u origin main
   ```

---

## 🗄️ Bước 2: Tạo Cơ Sở Dữ Liệu Cloud trên MongoDB Atlas

Do database cục bộ (`localhost:27017`) không thể truy cập từ internet, chúng ta cần cơ sở dữ liệu cloud:

1. Đăng nhập vào **MongoDB Atlas** và tạo một **Database / Cluster** mới.
2. Chọn gói **M0 (Free)** (gói miễn phí). Chọn region gần Việt Nam nhất (ví dụ: Singapore hoặc Hong Kong).
3. Thiết lập bảo mật truy cập (Security):
   * **Database Access**: Tạo một user mới (ví dụ: username: `admin`, password: `your_secure_password`). *Nhớ lưu lại thông tin này*.
   * **Network Access**: Chọn **Add IP Address** -> bấm **Allow Access from Anywhere** (IP `0.0.0.0/0`) để Render có thể kết nối đến Database.
4. Lấy chuỗi kết nối (Connection String):
   * Tại màn hình chính của Database, nhấn **Connect** -> Chọn **Drivers** (Node.js).
   * Sao chép chuỗi kết nối có dạng:
     `mongodb+srv://admin:<password>@cluster0.xxxx.mongodb.net/?retryWrites=true&w=majority`
   * Thay thế `<password>` bằng mật khẩu thực tế bạn vừa tạo ở bước 3.
   * Để chỉ định tên database, bạn có thể thêm tên database vào trước dấu `?` (ví dụ: `/online_shop?retryWrites=true...`).

---

## 🚀 Bước 3: Deploy Lên Render (Kết nối GitHub để CD tự động)

Render sẽ theo dõi GitHub repo của bạn. Mỗi khi bạn đẩy code mới (`git push`), Render sẽ tự động build và deploy lại phiên bản mới nhất (Continuous Deployment).

1. Truy cập **Render.com** và chọn **New** -> **Web Service**.
2. Chọn **Build and deploy from a Git repository** -> Kết nối tài khoản GitHub của bạn và chọn repository `exam_shop`.
3. Điền các thông tin cấu hình:
   * **Name**: `exam-shop-mssv` (Tên dịch vụ của bạn)
   * **Region**: `Singapore` (để kết nối nhanh nhất về Việt Nam)
   * **Branch**: `main`
   * **Runtime**: `Node`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
4. Cấu hình Biến môi trường (Environment Variables) - **BẮT BUỘC**:
   * Nhấp chọn **Advanced** hoặc mục **Environment**.
   * Bấm **Add Environment Variable**:
     * **Key**: `MONGODB_URI`
     * **Value**: *Dán chuỗi kết nối MongoDB Atlas đã thay mật khẩu từ Bước 2 vào đây*.
5. Bấm **Deploy Web Service** ở cuối trang.
6. Đợi khoảng 3-5 phút để Render build và khởi động. Khi trạng thái chuyển thành **Live**, bạn sẽ nhận được một đường dẫn truy cập công khai ở góc trái phía trên giao diện Render (ví dụ: `https://exam-shop-mssv.onrender.com`).

---

## 📝 Mẫu Nộp Bài
Sau khi deploy thành công, bạn có thể nộp bài theo định dạng sau:
- **Tên**: [Họ và Tên của bạn]
- **Link đã deploy**: `https://<ten-app>.onrender.com`
- **Tài khoản truy cập**: Không có (hoặc cung cấp nếu có phần đăng nhập)
