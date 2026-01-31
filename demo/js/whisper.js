08// Whisper.js đã bị disable - Groq không hỗ trợ Whisper API
// Chỉ sử dụng Web Speech API trong voice.js

class WhisperManager {
    constructor(apiKey) {
        // Groq không hỗ trợ Whisper API, chỉ dùng Web Speech API
        console.log('Whisper disabled - using Web Speech API instead');
    }
}

// Khởi tạo khi DOM ready
window.whisperManager = null;
document.addEventListener('DOMContentLoaded', () => {
    window.whisperManager = new WhisperManager();
});
