// ===================================
// Main App - Core Functionality
// ===================================

// ==================== Initialize App ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Firebase Service
    firebaseService.init();

    // Initialize theme
    initTheme();

    // Initialize navigation
    initNavigation();

    // Initialize UI interactions
    initUIInteractions();
});

// ==================== Theme Management ====================
function initTheme() {
    // Load saved theme or default
    const savedTheme = localStorage.getItem('theme') || CONFIG.app.theme;
    setTheme(savedTheme);

    // Theme toggle button
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// ==================== Navigation ====================
function initNavigation() {
    // Sidebar navigation items
    document.querySelectorAll('.nav-item[data-view]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToView(item.dataset.view);
        });
    });

    // Card links (dashboard)
    document.querySelectorAll('.card-link[data-view]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToView(link.dataset.view);
        });
    });
}

function navigateToView(viewName) {
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.view === viewName);
    });

    // Update views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.toggle('active', view.id === `${viewName}View`);
    });

    // Close mobile sidebar
    closeMobileSidebar();

    // Load data for specific views
    switch (viewName) {
        case 'tasks':
            taskManager?.loadTasks();
            break;
        case 'history':
            chatbotManager?.loadHistory();
            break;
    }
}

// ==================== UI Interactions ====================
function initUIInteractions() {
    // Mobile menu toggle
    document.getElementById('menuToggle')?.addEventListener('click', () => {
        toggleMobileSidebar();
    });

    // User menu dropdown
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userMenu = document.querySelector('.user-menu');

    userMenuBtn?.addEventListener('click', () => {
        userMenu.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!userMenu?.contains(e.target)) {
            userMenu?.classList.remove('active');
        }
    });

    // Create sidebar overlay for mobile
    createSidebarOverlay();
}

function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar?.classList.toggle('active');
    overlay?.classList.toggle('active');
}

function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar?.classList.remove('active');
    overlay?.classList.remove('active');
}

function createSidebarOverlay() {
    if (document.querySelector('.sidebar-overlay')) return;

    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    overlay.addEventListener('click', () => {
        closeMobileSidebar();
    });
}

// ==================== Toast Notifications ====================
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        removeToast(toast);
    });

    // Auto remove
    setTimeout(() => {
        removeToast(toast);
    }, duration);
}

function removeToast(toast) {
    toast.classList.add('removing');
    setTimeout(() => {
        toast.remove();
    }, 300);
}

// Make showToast globally available
window.showToast = showToast;

// ==================== Utility Functions ====================

// Debounce function for search inputs
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format relative time
function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;

    return date.toLocaleDateString('vi-VN');
}

// Make utilities globally available
window.debounce = debounce;
window.formatRelativeTime = formatRelativeTime;

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // Escape to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        closeMobileSidebar();
    }

    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('taskSearch')?.focus();
    }
});

// ==================== Console Welcome Message ====================
console.log(`
%c TaskBot AI %c v${CONFIG.app.version} 
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
%c🤖 Chào mừng bạn đến với TaskBot AI!
%c📚 Đây là sản phẩm demo từ khóa học:
%c   Firebase + API + Chatbot
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`,
'background: linear-gradient(135deg, #3B82F6, #8B5CF6); color: white; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 8px 8px 0 0;',
'background: #1E293B; color: #94A3B8; font-size: 12px; padding: 10px 20px;',
'color: #3B82F6;',
'color: #F1F5F9; font-size: 14px;',
'color: #94A3B8;',
'color: #10B981; font-weight: bold;',
'color: #3B82F6;'
);
