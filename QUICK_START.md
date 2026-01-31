# 🚀 Quick Start Guide

## Cách mở giáo trình

### Cách 1: Mở trực tiếp (Đơn giản nhất)
1. Double-click vào file `index.html`
2. Website sẽ mở trong trình duyệt mặc định

### Cách 2: Dùng Live Server (Khuyên dùng cho dev)
1. Cài đặt extension "Live Server" trong VS Code
2. Right-click vào `index.html` → "Open with Live Server"
3. Website sẽ tự động reload khi bạn chỉnh sửa code

### Cách 3: Dùng Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Mở browser: http://localhost:8000
```

### Cách 4: Dùng Node.js HTTP Server
```bash
# Cài đặt
npm install -g http-server

# Chạy
http-server

# Mở browser: http://localhost:8080
```

## 📱 Responsive Testing

### Desktop
- Mở browser ở chế độ full screen
- Sidebar hiển thị cố định bên trái

### Tablet
- Resize browser xuống ~800px
- Sidebar vẫn hiển thị nhưng có thể đóng/mở

### Mobile
- Resize browser xuống ~375px
- Click hamburger menu (☰) để mở sidebar
- Sidebar slide từ bên trái

## 🎨 Tùy chỉnh màu sắc

Mở file `css/style.css` và chỉnh sửa CSS Variables:

```css
:root {
    --primary-blue: #2563eb;      /* Màu chính */
    --secondary-green: #059669;   /* Màu phụ */
    --gray-900: #1e293b;          /* Text chính */
    /* ... */
}
```

## 📝 Thêm nội dung mới

### Thêm section mới vào buổi học
Mở file `js/content.js` và thêm object mới vào `sections` array:

```javascript
{
    id: 'new-section',
    title: 'Tiêu đề mới',
    type: 'theory',
    content: 'Nội dung...'
}
```

### Thêm buổi học mới
Thêm `lesson4` vào object `lessons` trong `js/content.js`

## 🐛 Troubleshooting

### Sidebar không mở trên mobile
- Kiểm tra console có lỗi JavaScript không
- Đảm bảo file `js/navigation.js` đã load

### Code block không hiển thị đúng
- Kiểm tra syntax trong `js/content.js`
- Đảm bảo dùng backticks (\`) cho template strings

### Copy button không hoạt động
- Kiểm tra browser có hỗ trợ Clipboard API không
- Thử trên HTTPS hoặc localhost

## 💡 Tips

1. **Dùng DevTools**: F12 để mở Developer Tools và debug
2. **Responsive Mode**: Ctrl+Shift+M (Chrome) để test responsive
3. **Console Logs**: Mở Console tab để xem logs và errors
4. **Network Tab**: Kiểm tra các file CSS/JS có load đúng không

## 📚 Học tiếp

Sau khi hoàn thành giáo trình này, bạn có thể:
1. Xây dựng dự án thực tế với Firebase
2. Tích hợp thêm các API khác (Weather, News, etc.)
3. Học thêm về React/Vue để build app phức tạp hơn
4. Deploy lên Firebase Hosting hoặc Vercel

---

**Chúc bạn học tốt! 🎉**
