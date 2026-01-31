# Design: Firebase + API + Chatbot Curriculum Website

## 1. Kiến trúc tổng quan

### 1.1 Cấu trúc file
```
firebase-chatbot-curriculum/
├── index.html              # Trang chủ
├── css/
│   ├── style.css          # Styles chính
│   └── responsive.css     # Media queries
├── js/
│   ├── main.js            # Logic chính
│   ├── navigation.js      # Điều hướng
│   └── content.js         # Nội dung giáo trình
└── assets/
    └── images/            # Hình ảnh minh họa (nếu có)
```

### 1.2 Công nghệ
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Custom Properties (CSS Variables)
- **Vanilla JavaScript**: ES6+, không dùng framework

## 2. Thiết kế giao diện

### 2.1 Layout chính

Desktop: Header cố định, Sidebar bên trái (280px), Main content bên phải
Tablet: Header cố định, Sidebar overlay
Mobile: Header với hamburger menu, Sidebar overlay từ trái

### 2.2 Color Palette (Chuyên nghiệp, không AI)

Primary: #2563eb (xanh dương), #1e40af (xanh đậm)
Secondary: #059669 (xanh lá), #047857 (xanh lá đậm)
Neutral: #1e293b, #334155, #64748b, #cbd5e1, #f1f5f9, #f8fafc
Accent: #ea580c (cam), #dc2626 (đỏ)
Background: #ffffff, #f8fafc, #f1f5f9

### 2.3 Typography

Font: Inter, system fonts
Sizes: 12px - 36px
Line height: 1.5 - 1.75

## 3. Components

### 3.1 Header
- Background trắng, border bottom
- Height 64px, sticky
- Logo/Title + Hamburger menu (mobile)

### 3.2 Sidebar
- Background xám nhạt
- Width 280px (desktop)
- Navigation menu với 3 buổi học
- Transform slide animation (mobile)

### 3.3 Main Content
- Lesson header (số buổi + tiêu đề)
- Sections: Mục tiêu, Lý thuyết, Code mẫu, Bài tập, Tips
- Code blocks với syntax highlighting
- Copy button cho code

### 3.4 Code Block
- Background xám nhạt
- Border radius 8px
- Header với language tag + copy button
- Monospace font
- Horizontal scroll

## 4. Nội dung giáo trình

### 4.1 Buổi 1: Firebase

**Mục tiêu:**
- Hiểu Firebase và các dịch vụ
- Tạo Firebase Project
- Triển khai Auth, Firestore, Storage
- Deploy lên Hosting

**Nội dung:**
1. Giới thiệu Firebase
2. Authentication (Email/Password)
3. Cloud Firestore (CRUD, Realtime)
4. Storage (Upload file)
5. Security Rules
6. Hosting (Deploy)

**Bài tập:**
- Form đăng ký/đăng nhập
- Todo list với Firestore
- Upload avatar

### 4.2 Buổi 2: API

**Mục tiêu:**
- Hiểu API, REST API
- Sử dụng fetch(), async/await
- Xử lý lỗi

**Nội dung:**
1. API cơ bản (REST, HTTP methods, JSON)
2. fetch() API
3. async/await
4. Error handling
5. Ví dụ với API công khai

**Bài tập:**
- Call API lấy users
- Form POST request
- Loading & error states

### 4.3 Buổi 3: Chatbot

**Mục tiêu:**
- Tích hợp Gemini API
- Xây dựng chatbot
- Kết hợp Firebase
- Hoàn thiện dự án

**Nội dung:**
1. Gemini API
2. Xây dựng chatbot UI
3. Call API và hiển thị response
4. Lưu chat vào Firestore
5. Kết hợp Auth
6. Deploy

**Bài tập:**
- Chatbot hoàn chỉnh
- Xóa lịch sử chat
- Typing indicator

## 5. JavaScript Architecture

### content.js
- Object chứa nội dung 3 buổi học
- Function renderLesson()

### navigation.js
- toggleSidebar()
- scrollToSection()
- updateActiveLink()

### main.js
- copyCode()
- Initialize app
- Event listeners

## 6. Responsive Design

Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Mobile adjustments:
- Sidebar overlay
- Smaller fonts
- Reduced padding
- Touch-friendly buttons

## 7. Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus styles
- Color contrast ≥ 4.5:1

## 8. Performance

- Minify CSS/JS
- Optimize fonts
- Reduce repaints

## 9. Browser Support

Chrome, Firefox, Safari, Edge (latest 2 versions)
