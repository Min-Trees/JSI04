# Requirements: Firebase + API + Chatbot Curriculum Website

## 1. Tổng quan dự án

Xây dựng một website giáo trình hoàn chỉnh về "Firebase + API + Xây dựng Chatbot bằng JavaScript" với giao diện responsive, màu sắc chuyên nghiệp, phù hợp cho việc học tập và giảng dạy.

## 2. Đối tượng người dùng

### 2.1 Học viên
- Trình độ: người mới / sinh viên / học viên học lập trình web
- Đã biết: HTML, CSS, JavaScript cơ bản
- Chưa biết hoặc biết rất ít về backend, API, Firebase

### 2.2 Giảng viên
- Sử dụng website làm tài liệu giảng dạy
- Có thể chuyển nội dung sang slide hoặc Notion

## 3. Mục tiêu khóa học

Sau khi hoàn thành khóa học, học viên có thể:

### 3.1 Firebase
- Hiểu Firebase là gì và dùng được Firebase cho web/app
- Triển khai đăng nhập, database, upload file, deploy web

### 3.2 API
- Hiểu khái niệm API, REST API, request/response
- Call API từ JavaScript (fetch, async/await)

### 3.3 Chatbot AI
- Tích hợp API AI (ví dụ Gemini API) để xây dựng chatbot
- Hoàn thiện một sản phẩm web có Firebase + Chatbot AI

## 4. Yêu cầu chức năng

### 4.1 Cấu trúc nội dung giáo trình

#### 4.1.1 Buổi 1: Firebase - Nền tảng & Thực hành
- **Firebase là gì, dùng để làm gì**
  - Giới thiệu Firebase
  - Tạo Firebase Project & Web App
  
- **Firebase Authentication**
  - Email/Password authentication
  - Theo dõi trạng thái đăng nhập
  
- **Cloud Firestore**
  - Collection / Document
  - CRUD operations (Create, Read, Update, Delete)
  - Realtime data
  
- **Firebase Storage**
  - Upload ảnh/file
  - Lấy URL lưu vào Firestore
  
- **Firebase Security Rules**
  - Giải thích đơn giản về security rules
  
- **Firebase Hosting**
  - Deploy website

#### 4.1.2 Buổi 2: API & Call API bằng JavaScript
- **Kiến thức API cơ bản**
  - API là gì
  - REST API là gì
  - HTTP Method: GET, POST, PUT, DELETE
  - Request / Response
  - JSON là gì
  
- **Call API bằng JavaScript**
  - fetch()
  - async / await
  - Xử lý lỗi khi call API
  - Ví dụ call API công khai

#### 4.1.3 Buổi 3: Tích hợp Gemini API - Xây dựng Chatbot & Dự án hoàn chỉnh
- **Giới thiệu Gemini API**
  - Gemini API là gì
  - Nguyên lý chatbot AI
  - Luồng xử lý: User → Frontend → API → AI → Response → UI
  
- **Xây dựng Chatbot**
  - Cách gửi prompt từ JavaScript
  - Xây dựng chatbot đơn giản (ô nhập, gửi câu hỏi, hiển thị phản hồi)
  - Lưu lịch sử chat vào Firestore
  - Kết hợp Firebase Auth + Chatbot AI

- **Dự án hoàn chỉnh**
  - Đăng nhập / đăng ký (Firebase Auth)
  - Chatbot AI sử dụng Gemini API
  - Lưu lịch sử chat vào Firestore
  - Giao diện đơn giản, dễ dùng
  - Deploy bằng Firebase Hosting

### 4.2 Cấu trúc mỗi buổi học

Mỗi buổi học phải bao gồm:
- Mục tiêu buổi học
- Lý thuyết (giải thích dễ hiểu, có ví dụ)
- Code mẫu (JavaScript)
- Bài tập thực hành
- Gợi ý mở rộng / lỗi thường gặp

### 4.3 Tính năng website

#### 4.3.1 Navigation
- Menu điều hướng giữa các phần/buổi học
- Sidebar hiển thị cấu trúc giáo trình
- Breadcrumb để biết vị trí hiện tại

#### 4.3.2 Hiển thị nội dung
- Hiển thị lý thuyết với typography rõ ràng
- Code blocks với syntax highlighting
- Hình ảnh minh họa (nếu có)
- Danh sách mục tiêu, bài tập

#### 4.3.3 Tương tác
- Có thể mở/đóng các section
- Copy code dễ dàng
- Đánh dấu buổi học đã hoàn thành (optional)

## 5. Yêu cầu phi chức năng

### 5.1 Responsive Design
- Hiển thị tốt trên desktop (1920px, 1366px, 1024px)
- Hiển thị tốt trên tablet (768px)
- Hiển thị tốt trên mobile (375px, 414px)
- Menu responsive (hamburger menu trên mobile)

### 5.2 Thiết kế giao diện

#### 5.2.1 Màu sắc
- **KHÔNG sử dụng**: màu tím, màu loang, gradient quá rực rỡ (tránh vẻ AI)
- **NÊN sử dụng**: 
  - Màu chuyên nghiệp: xanh dương (#2563eb, #1e40af), xanh lá (#059669, #047857)
  - Màu trung tính: xám (#64748b, #475569), đen (#1e293b)
  - Màu nhấn: cam (#ea580c), đỏ (#dc2626) cho warning/error
  - Nền: trắng (#ffffff), xám nhạt (#f8fafc, #f1f5f9)

#### 5.2.2 Typography
- Font chữ: Inter, Roboto, hoặc system fonts
- Kích thước rõ ràng, dễ đọc
- Line height phù hợp (1.6-1.8)

#### 5.2.3 Layout
- Clean, tối giản
- Spacing hợp lý
- Không quá nhiều hiệu ứng

### 5.3 Performance
- Load nhanh
- Code tối ưu
- Không sử dụng thư viện nặng không cần thiết

### 5.4 Accessibility
- Semantic HTML
- Alt text cho hình ảnh
- Keyboard navigation
- Contrast ratio đạt chuẩn WCAG

## 6. Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic
- **CSS3**: Styling, Flexbox/Grid, Media queries
- **JavaScript (Vanilla)**: Tương tác, navigation
- **Không sử dụng framework**: Để học viên dễ hiểu code

## 7. Tiêu chí chấp nhận

### 7.1 Nội dung
- [ ] Đầy đủ 3 buổi học theo cấu trúc yêu cầu
- [ ] Mỗi buổi có đủ: mục tiêu, lý thuyết, code mẫu, bài tập
- [ ] Văn phong rõ ràng, dễ hiểu, phù hợp giảng dạy
- [ ] Code mẫu chạy được, có comment giải thích

### 7.2 Giao diện
- [ ] Responsive trên tất cả thiết bị
- [ ] Màu sắc chuyên nghiệp, không quá AI
- [ ] Typography dễ đọc
- [ ] Navigation hoạt động tốt

### 7.3 Kỹ thuật
- [ ] Code HTML/CSS/JS sạch, có cấu trúc
- [ ] Không có lỗi console
- [ ] Load nhanh
- [ ] Tương thích trình duyệt hiện đại

### 7.4 Sử dụng
- [ ] Có thể dùng làm tài liệu giảng dạy
- [ ] Dễ chuyển sang slide/Notion
- [ ] Học viên có thể tự học theo

## 8. Phạm vi ngoài dự án

- Không có backend thực tế (chỉ là nội dung tĩnh)
- Không có hệ thống đăng nhập cho website giáo trình
- Không có tracking tiến độ học viên
- Không có video/audio
