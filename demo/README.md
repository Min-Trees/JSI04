# 🤖 TaskBot AI - Sản phẩm mẫu

> Ứng dụng quản lý công việc thông minh với tích hợp AI Chatbot

## 📋 Giới thiệu

**TaskBot AI** là sản phẩm demo hoàn chỉnh được xây dựng theo nội dung giáo trình **"Firebase + API + Xây dựng Chatbot bằng JavaScript"**. Ứng dụng minh họa đầy đủ các kiến thức đã học:

- ✅ Firebase Authentication (Đăng nhập/Đăng ký)
- ✅ Cloud Firestore (CRUD Operations)
- ✅ Gemini API Integration (AI Chatbot)
- ✅ Modern JavaScript (ES6+, async/await)
- ✅ Responsive Design (Mobile-first)

## 🚀 Tính năng

### 1. 🔐 Authentication
- Đăng ký tài khoản mới với email/password
- Đăng nhập với validation
- Theo dõi trạng thái đăng nhập realtime
- Demo Mode (chạy offline không cần Firebase)

### 2. 📝 Quản lý công việc (CRUD)
- **Create**: Thêm công việc mới với form modal
- **Read**: Hiển thị danh sách công việc
- **Update**: Chỉnh sửa, đánh dấu hoàn thành
- **Delete**: Xóa công việc với confirm
- **Filter**: Lọc theo trạng thái (Tất cả/Đang làm/Hoàn thành)
- **Search**: Tìm kiếm realtime

### 3. 💬 AI Chatbot
- Tích hợp Gemini API
- Gợi ý câu hỏi nhanh
- Hiển thị typing indicator
- Lưu lịch sử chat vào Firestore
- Fallback responses khi không có API

### 4. 📊 Dashboard
- Thống kê tổng quan
- Công việc gần đây
- Truy cập nhanh đến các tính năng

## 🛠️ Cài đặt

### Bước 1: Mở file demo
```
Mở file: demo/index.html trong trình duyệt
```

### Bước 2: Cấu hình Firebase (Tùy chọn)

1. Tạo project tại [Firebase Console](https://console.firebase.google.com)
2. Bật Authentication > Email/Password
3. Tạo Firestore Database
4. Lấy config và cập nhật vào `js/config.js`:

```javascript
firebase: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
}
```

### Bước 3: Cấu hình Gemini API (Tùy chọn)

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Tạo API Key
3. Cập nhật vào `js/config.js`:

```javascript
gemini: {
    apiKey: "YOUR_GEMINI_API_KEY"
}
```

## 📁 Cấu trúc thư mục

```
demo/
├── index.html          # Trang chính
├── css/
│   └── style.css       # Styles (Dark/Light theme)
├── js/
│   ├── config.js       # Cấu hình app
│   ├── firebase-service.js  # Firebase wrapper
│   ├── auth.js         # Authentication module
│   ├── tasks.js        # Tasks CRUD module
│   ├── chatbot.js      # Chatbot module
│   └── app.js          # Main app logic
└── README.md           # Documentation
```

## 💡 Demo Mode

Nếu không cấu hình Firebase, ứng dụng sẽ tự động chạy ở **Demo Mode**:
- Dữ liệu lưu trong localStorage
- Có thể test đầy đủ tính năng
- Không cần backend

## 🎨 Thiết kế

### Theme
- **Dark Mode**: Màu nền tối, dễ nhìn ban đêm
- **Light Mode**: Màu sáng, chuyên nghiệp

### Colors
- Primary: `#3B82F6` (Blue)
- Success: `#10B981` (Green)
- Warning: `#F59E0B` (Orange)
- Danger: `#EF4444` (Red)

### Responsive
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 📚 Kiến thức áp dụng

### JavaScript ES6+
```javascript
// async/await
async function loadTasks() {
    const result = await firebaseService.getDocuments('tasks');
    // ...
}

// Arrow functions
const filtered = tasks.filter(t => !t.completed);

// Destructuring
const { uid, email, displayName } = user;

// Template literals
const html = `<div class="task">${task.title}</div>`;
```

### Firebase
```javascript
// Authentication
await auth.createUserWithEmailAndPassword(email, password);
await auth.signInWithEmailAndPassword(email, password);

// Firestore CRUD
await db.collection('tasks').add(data);
await db.collection('tasks').doc(id).update(data);
await db.collection('tasks').doc(id).delete();
```

### Fetch API
```javascript
const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
const result = await response.json();
```

## 🔧 Customize

### Thêm category mới cho Tasks
Sửa trong `index.html`:
```html
<select id="taskCategory">
    <option value="custom">🎯 Custom Category</option>
</select>
```

### Thêm suggestions cho Chatbot
Sửa trong `index.html`:
```html
<div class="chat-suggestions">
    <button class="suggestion-chip">Your suggestion</button>
</div>
```

### Thêm local responses
Sửa trong `js/chatbot.js`:
```javascript
if (msg.match(/your-pattern/)) {
    return 'Your response';
}
```

## 🐛 Troubleshooting

### Firebase không kết nối
- Kiểm tra API key trong `config.js`
- Kiểm tra rules trong Firestore
- Bật Authentication method

### Chatbot không phản hồi
- Kiểm tra Gemini API key
- Kiểm tra console log cho errors
- Sử dụng fallback responses

## 📝 License

MIT License - Free to use for learning purposes.

---

**🎓 Giáo trình: Firebase + API + Xây dựng Chatbot bằng JavaScript**

Được tạo với ❤️ để hỗ trợ học viên thực hành.
