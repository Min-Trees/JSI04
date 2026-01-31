// Voice Recognition Manager - Web Speech API
// Sử dụng Web Speech API của trình duyệt

class VoiceManager {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.currentTarget = null;
        this.currentBtn = null;

        this.init();
    }

    init() {
        // Check browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.warn('Trình duyệt không hỗ trợ Speech Recognition');
            this.hideAllVoiceButtons();
            return;
        }

        this.recognition = new SpeechRecognition();
        this.configureRecognition();
        this.bindEvents();
    }

    configureRecognition() {
        this.recognition.lang = 'vi-VN';
        this.recognition.continuous = false;
        this.recognition.interimResults = false; // Chỉ lấy kết quả cuối cùng
        this.recognition.maxAlternatives = 1;

        this.recognition.onstart = () => this.onStart();
        this.recognition.onresult = (e) => this.onResult(e);
        this.recognition.onerror = (e) => this.onError(e);
        this.recognition.onend = () => this.onEnd();
    }

    bindEvents() {
        document.getElementById('voiceChatBtn')?.addEventListener('click', () => {
            this.toggleListening(document.getElementById('chatInput'), 'voiceChatBtn');
        });
        document.getElementById('voiceTaskTitleBtn')?.addEventListener('click', () => {
            this.toggleListening(document.getElementById('taskTitle'), 'voiceTaskTitleBtn');
        });
        document.getElementById('voiceTaskDescBtn')?.addEventListener('click', () => {
            this.toggleListening(document.getElementById('taskDescription'), 'voiceTaskDescBtn');
        });
    }

    toggleListening(target, btnId) {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening(target, btnId);
        }
    }

    startListening(target, btnId) {
        if (!this.recognition) {
            showToast('Trình duyệt không hỗ trợ giọng nói', 'error');
            return;
        }

        if (this.isListening) {
            this.stopListening();
            return;
        }

        this.currentTarget = target;
        this.currentBtn = document.getElementById(btnId);

        try {
            this.recognition.start();
        } catch (error) {
            console.error('Lỗi bắt đầu nhận dạng:', error);
            showToast('Không thể bắt đầu nhận dạng giọng nói', 'error');
        }
    }

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    onStart() {
        this.isListening = true;
        this.updateBtnUI(true);
        showToast('🎤 Đang nghe... Nói xong nhấn lại nút để dừng', 'info', 3000);
    }

    onResult(event) {
        const result = event.results[0][0].transcript;

        if (this.currentTarget && result) {
            // Thay thế toàn bộ nội dung thay vì append
            this.currentTarget.value = result;
            this.currentTarget.dispatchEvent(new Event('input', { bubbles: true }));
            showToast('✅ Đã nhận dạng giọng nói!', 'success', 2000);
        }
    }

    onError(event) {
        console.error('Speech recognition error:', event.error);

        let message = 'Lỗi nhận dạng giọng nói';

        switch (event.error) {
            case 'no-speech':
                message = 'Không nghe thấy giọng nói. Hãy thử lại!';
                break;
            case 'audio-capture':
                message = 'Không tìm thấy microphone. Hãy kiểm tra thiết bị!';
                break;
            case 'not-allowed':
                message = 'Quyền truy cập microphone bị từ chối. Hãy cấp quyền trong cài đặt trình duyệt!';
                break;
            case 'network':
                message = '⚠️ Cần kết nối internet. Speech API yêu cầu kết nối mạng.';
                break;
            case 'aborted':
                return; // User cancelled
            default:
                message = `Lỗi: ${event.error}`;
        }

        showToast(message, 'warning', 4000);
        this.resetUI();
    }

    onEnd() {
        this.isListening = false;
        this.resetUI();
    }

    updateBtnUI(listening) {
        if (this.currentBtn) {
            if (listening) {
                this.currentBtn.classList.add('listening');
                this.currentBtn.innerHTML = '🔴';
                this.currentBtn.title = 'Đang nghe... Nhấn để dừng';
            } else {
                this.currentBtn.classList.remove('listening');
                this.currentBtn.innerHTML = '🎤';
                this.currentBtn.title = 'Nhấn để nói';
            }
        }
    }

    resetUI() {
        this.isListening = false;
        this.updateBtnUI(false);
        this.currentBtn = null;
    }

    hideAllVoiceButtons() {
        document.querySelectorAll('.voice-btn, .voice-input-btn').forEach(btn => {
            btn.style.display = 'none';
        });
    }
}

// Initialize when DOM is ready
let voiceManager;
document.addEventListener('DOMContentLoaded', () => {
    voiceManager = new VoiceManager();
});

window.voiceManager = voiceManager;
