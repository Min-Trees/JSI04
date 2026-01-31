// ===================================
// Authentication Module
// ===================================

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.authPage = document.getElementById('authPage');
        this.mainApp = document.getElementById('mainApp');
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupAuthStateListener();
    }

    // ==================== Event Bindings ====================
    bindEvents() {
        // Toggle between login and register
        document.getElementById('showRegister')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterForm();
        });

        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });

        // Login form submit
        document.getElementById('loginFormElement')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Register form submit
        document.getElementById('registerFormElement')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Demo account button
        document.getElementById('fillDemoAccount')?.addEventListener('click', () => {
            this.fillDemoAccount();
        });

        // Logout button
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleLogout();
        });

        // Password toggle
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.dataset.target;
                const input = document.getElementById(targetId);
                if (input) {
                    input.type = input.type === 'password' ? 'text' : 'password';
                    btn.textContent = input.type === 'password' ? '👁️' : '👁️‍🗨️';
                }
            });
        });
    }

    // ==================== Auth State Listener ====================
    setupAuthStateListener() {
        firebaseService.onAuthStateChanged((user) => {
            this.currentUser = user;
            if (user) {
                this.showMainApp(user);
            } else {
                this.showAuthPage();
            }
            // Hide loading screen
            document.getElementById('loadingScreen')?.classList.add('hidden');
        });
    }

    // ==================== Form Handling ====================
    async handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const errorEl = document.getElementById('loginError');
        const submitBtn = document.querySelector('#loginFormElement button[type="submit"]');

        // Validate
        if (!email || !password) {
            errorEl.textContent = 'Vui lòng nhập đầy đủ thông tin';
            return;
        }

        // Show loading
        submitBtn.classList.add('loading');
        errorEl.textContent = '';

        // Login
        const result = await firebaseService.login(email, password);

        // Hide loading
        submitBtn.classList.remove('loading');

        if (result.success) {
            showToast('Đăng nhập thành công!', 'success');
        } else {
            errorEl.textContent = result.error;
            showToast(result.error, 'error');
        }
    }

    async handleRegister() {
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorEl = document.getElementById('registerError');
        const submitBtn = document.querySelector('#registerFormElement button[type="submit"]');

        // Validate
        if (!name || !email || !password || !confirmPassword) {
            errorEl.textContent = 'Vui lòng nhập đầy đủ thông tin';
            return;
        }

        if (password !== confirmPassword) {
            errorEl.textContent = 'Mật khẩu xác nhận không khớp';
            return;
        }

        if (password.length < 6) {
            errorEl.textContent = 'Mật khẩu tối thiểu 6 ký tự';
            return;
        }

        // Show loading
        submitBtn.classList.add('loading');
        errorEl.textContent = '';

        // Register
        const result = await firebaseService.register(email, password, name);

        // Hide loading
        submitBtn.classList.remove('loading');

        if (result.success) {
            showToast('Đăng ký thành công!', 'success');
        } else {
            errorEl.textContent = result.error;
            showToast(result.error, 'error');
        }
    }

    async handleLogout() {
        const result = await firebaseService.logout();
        if (result.success) {
            showToast('Đã đăng xuất', 'info');
            // Clear local data
            if (window.taskManager) {
                window.taskManager.tasks = [];
            }
            if (window.chatbotManager) {
                window.chatbotManager.messages = [];
            }
        } else {
            showToast('Lỗi khi đăng xuất', 'error');
        }
    }

    // ==================== UI Methods ====================
    showLoginForm() {
        this.loginForm.classList.remove('hidden');
        this.registerForm.classList.add('hidden');
        // Clear errors
        document.getElementById('loginError').textContent = '';
    }

    showRegisterForm() {
        this.loginForm.classList.add('hidden');
        this.registerForm.classList.remove('hidden');
        // Clear errors
        document.getElementById('registerError').textContent = '';
    }

    showAuthPage() {
        this.authPage.classList.remove('hidden');
        this.mainApp.classList.add('hidden');
    }

    showMainApp(user) {
        this.authPage.classList.add('hidden');
        this.mainApp.classList.remove('hidden');
        this.updateUserUI(user);
        
        // Initialize app modules
        if (window.taskManager) {
            window.taskManager.loadTasks();
        }
        if (window.chatbotManager) {
            window.chatbotManager.loadHistory();
        }
    }

    updateUserUI(user) {
        const displayName = user.displayName || user.email?.split('@')[0] || 'User';
        const initial = displayName.charAt(0).toUpperCase();

        // Update all user UI elements
        document.getElementById('userName').textContent = displayName;
        document.getElementById('userAvatar').textContent = initial;
        document.getElementById('userNameFull').textContent = displayName;
        document.getElementById('userEmail').textContent = user.email || '';
        document.getElementById('userAvatarLg').textContent = initial;
        document.getElementById('welcomeName').textContent = displayName;
    }

    fillDemoAccount() {
        document.getElementById('loginEmail').value = CONFIG.demo.email;
        document.getElementById('loginPassword').value = CONFIG.demo.password;
        showToast('Đã điền tài khoản demo', 'info');
    }

    // ==================== Getters ====================
    get user() {
        return this.currentUser;
    }

    get userId() {
        return this.currentUser?.uid;
    }

    get isLoggedIn() {
        return !!this.currentUser;
    }
}

// Initialize auth manager
let authManager;
document.addEventListener('DOMContentLoaded', () => {
    // Wait for firebase service to initialize
    setTimeout(() => {
        authManager = new AuthManager();
        window.authManager = authManager;
    }, 100);
});
