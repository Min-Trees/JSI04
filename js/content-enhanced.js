// Nội dung giáo trình - Enhanced Version với sơ đồ và giải thích chi tiết

const lessons = {
    lesson1: {
        number: 'Buổi 1',
        title: 'Firebase - Nền tảng & Thực hành',
        sections: [
            {
                id: 'firebase-intro',
                title: 'Mục tiêu buổi học',
                type: 'objectives',
                content: [
                    'Hiểu Firebase là gì và các dịch vụ chính',
                    'Tạo được Firebase Project và Web App',
                    'Triển khai Authentication với Email/Password',
                    'Sử dụng Cloud Firestore để lưu trữ dữ liệu',
                    'Upload file lên Firebase Storage',
                    'Hiểu cơ bản về Security Rules',
                    'Deploy website lên Firebase Hosting'
                ]
            },
            {
                id: 'firebase-intro-theory',
                title: 'Giới thiệu Firebase',
                type: 'theory',
                subtitle: 'Firebase là gì?',
                content: `Firebase là một nền tảng phát triển ứng dụng (Backend-as-a-Service - BaaS) do Google cung cấp. Firebase giúp bạn xây dựng ứng dụng web và mobile mà không cần phải tự xây dựng backend phức tạp.

<strong>🎯 Tại sao Firebase quan trọng?</strong>
Thông thường, để xây dựng một ứng dụng web hoàn chỉnh, bạn cần:
• Backend server (Node.js, Python, PHP...)
• Database (MySQL, MongoDB...)
• Authentication system
• File storage
• Hosting

Firebase cung cấp TẤT CẢ những thứ trên, sẵn sàng sử dụng ngay!

<strong>📦 Các dịch vụ chính của Firebase:</strong>
• <strong>Authentication:</strong> Quản lý đăng nhập/đăng ký (Email, Google, Facebook...)
• <strong>Cloud Firestore:</strong> Database NoSQL realtime (dữ liệu tự động đồng bộ)
• <strong>Storage:</strong> Lưu trữ file, ảnh, video
• <strong>Hosting:</strong> Deploy website với HTTPS miễn phí
• <strong>Cloud Functions:</strong> Chạy code backend serverless

<strong>✨ Ưu điểm:</strong>
• Dễ sử dụng, setup nhanh (5-10 phút)
• Miễn phí cho dự án nhỏ (đủ cho học tập)
• Tích hợp tốt với JavaScript
• Realtime data (dữ liệu cập nhật tức thì không cần reload)
• Bảo mật tốt với Security Rules
• Scale tự động khi có nhiều users`
            },
            {
                id: 'firebase-architecture',
                title: '',
                type: 'diagram',
                subtitle: 'Kiến trúc Firebase',
                content: `
┌─────────────────────────────────────────────────────┐
│                  YOUR WEB APP                       │
│              (HTML + CSS + JavaScript)              │
└────────────────┬────────────────────────────────────┘
                 │
                 │ Firebase SDK
                 │
┌────────────────▼────────────────────────────────────┐
│                 FIREBASE SERVICES                   │
├─────────────────────────────────────────────────────┤
│  🔐 Authentication  │  📊 Firestore  │  📁 Storage  │
│  👤 User Management │  💾 Database   │  🖼️ Files    │
├─────────────────────────────────────────────────────┤
│  🌐 Hosting         │  ⚡ Functions  │  📈 Analytics│
│  🚀 Deploy          │  🔧 Backend    │  📊 Stats    │
└─────────────────────────────────────────────────────┘
                 │
                 │ Google Cloud
                 │
┌────────────────▼────────────────────────────────────┐
│              GOOGLE INFRASTRUCTURE                  │
│         (Servers, CDN, Security, Scale)             │
└─────────────────────────────────────────────────────┘
`
            }
