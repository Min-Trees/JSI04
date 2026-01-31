// ===================================
// Tasks Module - CRUD Operations
// ===================================

class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.unsubscribe = null;
        
        // Advanced filters
        this.priorityFilter = 'all';
        this.categoryFilter = 'all';
        this.sortBy = 'newest';
        
        // Multi-select
        this.selectedTasks = new Set();
        this.isSelectionMode = false;

        this.init();
    }

    init() {
        this.bindEvents();
    }

    // ==================== Event Bindings ====================
    bindEvents() {
        // Add task button
        document.getElementById('addTaskBtn')?.addEventListener('click', () => {
            this.openModal();
        });

        // Task form submit
        document.getElementById('taskForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTask();
        });

        // Modal close buttons
        document.getElementById('closeTaskModal')?.addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelTaskBtn')?.addEventListener('click', () => {
            this.closeModal();
        });

        // Modal backdrop click
        document.querySelector('#taskModal .modal-backdrop')?.addEventListener('click', () => {
            this.closeModal();
        });

        // Filter tabs
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.setFilter(tab.dataset.filter);
            });
        });

        // Search input
        document.getElementById('taskSearch')?.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderTasks();
        });

        // Advanced filters
        document.getElementById('filterPriority')?.addEventListener('change', (e) => {
            this.priorityFilter = e.target.value;
            this.renderTasks();
        });

        document.getElementById('filterCategory')?.addEventListener('change', (e) => {
            this.categoryFilter = e.target.value;
            this.renderTasks();
        });

        document.getElementById('filterSort')?.addEventListener('change', (e) => {
            this.sortBy = e.target.value;
            this.renderTasks();
        });

        // Bulk actions
        document.getElementById('selectAllTasks')?.addEventListener('change', (e) => {
            this.toggleSelectAll(e.target.checked);
        });

        document.getElementById('bulkCompleteBtn')?.addEventListener('click', () => {
            this.bulkComplete();
        });

        document.getElementById('bulkUncompleteBtn')?.addEventListener('click', () => {
            this.bulkUncomplete();
        });

        document.getElementById('bulkDeleteBtn')?.addEventListener('click', () => {
            this.bulkDelete();
        });

        document.getElementById('bulkCancelBtn')?.addEventListener('click', () => {
            this.exitSelectionMode();
        });
    }

    // ==================== CRUD Operations ====================

    // CREATE - Thêm task mới
    async createTask(taskData) {
        const user = firebaseService.getCurrentUser();
        if (!user) {
            showToast('Vui lòng đăng nhập', 'error');
            return;
        }

        const result = await firebaseService.addDocument('tasks', taskData, user.uid);
        
        if (result.success) {
            showToast('Đã thêm công việc mới!', 'success');
            this.loadTasks(); // Reload tasks
            return true;
        } else {
            showToast('Lỗi: ' + result.error, 'error');
            return false;
        }
    }

    // READ - Load tất cả tasks
    async loadTasks() {
        const user = firebaseService.getCurrentUser();
        if (!user) return;

        // Unsubscribe from previous listener
        if (this.unsubscribe) {
            this.unsubscribe();
        }

        // Subscribe to realtime updates (or one-time fetch in demo mode)
        this.unsubscribe = firebaseService.subscribeToCollection('tasks', user.uid, (tasks) => {
            this.tasks = tasks;
            this.renderTasks();
            this.updateStats();
        });

        // For demo mode, also do initial fetch
        if (firebaseService.demoMode) {
            const result = await firebaseService.getDocuments('tasks', user.uid);
            if (result.success) {
                this.tasks = result.data;
                this.renderTasks();
                this.updateStats();
            }
        }
    }

    // UPDATE - Cập nhật task
    async updateTask(taskId, updates) {
        const result = await firebaseService.updateDocument('tasks', taskId, updates);
        
        if (result.success) {
            showToast('Đã cập nhật công việc!', 'success');
            this.loadTasks();
            return true;
        } else {
            showToast('Lỗi: ' + result.error, 'error');
            return false;
        }
    }

    // DELETE - Xóa task
    async deleteTask(taskId) {
        if (!confirm('Bạn có chắc muốn xóa công việc này?')) {
            return false;
        }

        const result = await firebaseService.deleteDocument('tasks', taskId);
        
        if (result.success) {
            showToast('Đã xóa công việc!', 'success');
            this.loadTasks();
            return true;
        } else {
            showToast('Lỗi: ' + result.error, 'error');
            return false;
        }
    }

    // Toggle completed status
    async toggleComplete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            await this.updateTask(taskId, { completed: !task.completed });
        }
    }

    // ==================== Modal Handling ====================
    openModal(task = null) {
        const modal = document.getElementById('taskModal');
        const title = document.getElementById('taskModalTitle');
        const form = document.getElementById('taskForm');

        // Reset form
        form.reset();
        document.getElementById('taskId').value = '';

        if (task) {
            // Edit mode
            title.textContent = 'Chỉnh sửa công việc';
            document.getElementById('taskId').value = task.id;
            document.getElementById('taskTitle').value = task.title || '';
            document.getElementById('taskDescription').value = task.description || '';
            document.getElementById('taskPriority').value = task.priority || 'medium';
            document.getElementById('taskDueDate').value = task.dueDate || '';
            document.getElementById('taskCategory').value = task.category || 'general';
        } else {
            // Create mode
            title.textContent = 'Thêm công việc mới';
        }

        modal.classList.add('active');
    }

    closeModal() {
        document.getElementById('taskModal').classList.remove('active');
    }

    async saveTask() {
        const taskId = document.getElementById('taskId').value;
        const taskData = {
            title: document.getElementById('taskTitle').value.trim(),
            description: document.getElementById('taskDescription').value.trim(),
            priority: document.getElementById('taskPriority').value,
            dueDate: document.getElementById('taskDueDate').value,
            category: document.getElementById('taskCategory').value,
            completed: false
        };

        // Validate
        if (!taskData.title) {
            showToast('Vui lòng nhập tiêu đề', 'warning');
            return;
        }

        const saveBtn = document.getElementById('saveTaskBtn');
        saveBtn.classList.add('loading');

        let success;
        if (taskId) {
            // Update existing task
            const existingTask = this.tasks.find(t => t.id === taskId);
            taskData.completed = existingTask?.completed || false;
            success = await this.updateTask(taskId, taskData);
        } else {
            // Create new task
            success = await this.createTask(taskData);
        }

        saveBtn.classList.remove('loading');

        if (success) {
            this.closeModal();
        }
    }

    // ==================== Filtering ====================
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update UI
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.filter === filter);
        });

        this.renderTasks();
    }

    getFilteredTasks() {
        let filtered = [...this.tasks];

        // Apply status filter
        switch (this.currentFilter) {
            case 'pending':
                filtered = filtered.filter(t => !t.completed);
                break;
            case 'completed':
                filtered = filtered.filter(t => t.completed);
                break;
        }

        // Apply priority filter
        if (this.priorityFilter !== 'all') {
            filtered = filtered.filter(t => t.priority === this.priorityFilter);
        }

        // Apply category filter
        if (this.categoryFilter !== 'all') {
            filtered = filtered.filter(t => t.category === this.categoryFilter);
        }

        // Apply search filter
        if (this.searchQuery) {
            filtered = filtered.filter(t => 
                t.title?.toLowerCase().includes(this.searchQuery) ||
                t.description?.toLowerCase().includes(this.searchQuery)
            );
        }

        // Apply sorting
        filtered = this.sortTasks(filtered);

        return filtered;
    }

    sortTasks(tasks) {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        
        switch (this.sortBy) {
            case 'newest':
                return tasks.sort((a, b) => {
                    const timeA = a.createdAt?.toMillis?.() || new Date(a.createdAt).getTime() || 0;
                    const timeB = b.createdAt?.toMillis?.() || new Date(b.createdAt).getTime() || 0;
                    return timeB - timeA;
                });
            case 'oldest':
                return tasks.sort((a, b) => {
                    const timeA = a.createdAt?.toMillis?.() || new Date(a.createdAt).getTime() || 0;
                    const timeB = b.createdAt?.toMillis?.() || new Date(b.createdAt).getTime() || 0;
                    return timeA - timeB;
                });
            case 'priority':
                return tasks.sort((a, b) => 
                    (priorityOrder[a.priority] || 1) - (priorityOrder[b.priority] || 1)
                );
            case 'dueDate':
                return tasks.sort((a, b) => {
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                });
            case 'title':
                return tasks.sort((a, b) => 
                    (a.title || '').localeCompare(b.title || '')
                );
            default:
                return tasks;
        }
    }

    // ==================== Multi-Select & Bulk Actions ====================
    enterSelectionMode() {
        this.isSelectionMode = true;
        this.selectedTasks.clear();
        this.updateBulkActionsBar();
        this.renderTasks();
    }

    exitSelectionMode() {
        this.isSelectionMode = false;
        this.selectedTasks.clear();
        document.getElementById('bulkActionsBar').style.display = 'none';
        document.getElementById('selectAllTasks').checked = false;
        this.renderTasks();
    }

    toggleTaskSelection(taskId) {
        if (this.selectedTasks.has(taskId)) {
            this.selectedTasks.delete(taskId);
        } else {
            this.selectedTasks.add(taskId);
        }

        // Enter selection mode if first selection
        if (this.selectedTasks.size > 0 && !this.isSelectionMode) {
            this.isSelectionMode = true;
        }

        // Exit selection mode if no tasks selected
        if (this.selectedTasks.size === 0) {
            this.exitSelectionMode();
            return;
        }

        this.updateBulkActionsBar();
        this.updateTaskSelectionUI(taskId);
    }

    toggleSelectAll(checked) {
        const filtered = this.getFilteredTasks();
        
        if (checked) {
            filtered.forEach(task => this.selectedTasks.add(task.id));
        } else {
            this.selectedTasks.clear();
        }

        if (this.selectedTasks.size > 0) {
            this.isSelectionMode = true;
        } else {
            this.exitSelectionMode();
            return;
        }

        this.updateBulkActionsBar();
        this.renderTasks();
    }

    updateBulkActionsBar() {
        const bar = document.getElementById('bulkActionsBar');
        const countEl = document.getElementById('selectedCount');
        const selectAllCheckbox = document.getElementById('selectAllTasks');
        const filtered = this.getFilteredTasks();

        if (this.selectedTasks.size > 0) {
            bar.style.display = 'flex';
            countEl.textContent = this.selectedTasks.size;
            selectAllCheckbox.checked = this.selectedTasks.size === filtered.length;
            selectAllCheckbox.indeterminate = this.selectedTasks.size > 0 && this.selectedTasks.size < filtered.length;
        } else {
            bar.style.display = 'none';
        }
    }

    updateTaskSelectionUI(taskId) {
        const taskEl = document.querySelector(`.task-item[data-id="${taskId}"]`);
        if (taskEl) {
            const checkbox = taskEl.querySelector('.task-select-checkbox');
            if (checkbox) {
                checkbox.checked = this.selectedTasks.has(taskId);
            }
            taskEl.classList.toggle('selected', this.selectedTasks.has(taskId));
        }
    }

    async bulkComplete() {
        if (this.selectedTasks.size === 0) return;
        
        const count = this.selectedTasks.size;
        showToast(`Đang hoàn thành ${count} công việc...`, 'info');

        for (const taskId of this.selectedTasks) {
            await this.updateTask(taskId, { completed: true });
        }

        showToast(`✅ Đã hoàn thành ${count} công việc!`, 'success');
        this.exitSelectionMode();
    }

    async bulkUncomplete() {
        if (this.selectedTasks.size === 0) return;

        const count = this.selectedTasks.size;
        showToast(`Đang cập nhật ${count} công việc...`, 'info');

        for (const taskId of this.selectedTasks) {
            await this.updateTask(taskId, { completed: false });
        }

        showToast(`⬜ Đã đánh dấu ${count} công việc chưa xong!`, 'success');
        this.exitSelectionMode();
    }

    async bulkDelete() {
        if (this.selectedTasks.size === 0) return;

        const count = this.selectedTasks.size;
        if (!confirm(`Xóa ${count} công việc đã chọn?`)) return;

        showToast(`Đang xóa ${count} công việc...`, 'info');

        for (const taskId of this.selectedTasks) {
            await firebaseService.deleteDocument('tasks', taskId);
        }

        showToast(`🗑️ Đã xóa ${count} công việc!`, 'success');
        this.exitSelectionMode();
        this.loadTasks();
    }

    // Quick delete without confirmation
    async quickDelete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        const result = await firebaseService.deleteDocument('tasks', taskId);
        
        if (result.success) {
            showToast(`Đã xóa "${task?.title || 'công việc'}"`, 'success');
            this.loadTasks();
        }
    }

    // ==================== Rendering ====================
    renderTasks() {
        const container = document.getElementById('taskList');
        const filtered = this.getFilteredTasks();

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="task-empty">
                    <div class="empty-icon">📝</div>
                    <h3>${this.searchQuery ? 'Không tìm thấy kết quả' : 'Chưa có công việc'}</h3>
                    <p>${this.searchQuery ? 'Thử tìm kiếm với từ khóa khác' : 'Nhấn "Thêm công việc" để bắt đầu'}</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(task => this.renderTaskItem(task)).join('');

        // Bind task item events
        this.bindTaskItemEvents();
    }

    renderTaskItem(task) {
        const categoryIcons = {
            general: '📁',
            work: '💼',
            study: '📚',
            personal: '🏠',
            health: '🏃'
        };

        const priorityLabels = {
            high: 'Cao',
            medium: 'TB',
            low: 'Thấp'
        };

        const formattedDate = task.dueDate ? this.formatDate(task.dueDate) : '';
        const isSelected = this.selectedTasks.has(task.id);

        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${isSelected ? 'selected' : ''}" data-id="${task.id}">
                <label class="task-select-wrapper" data-action="select">
                    <input type="checkbox" class="task-select-checkbox" ${isSelected ? 'checked' : ''}>
                </label>
                <div class="task-checkbox" data-action="toggle">
                    ${task.completed ? '✓' : ''}
                </div>
                <div class="task-content">
                    <div class="task-header">
                        <span class="task-title">${this.escapeHtml(task.title)}</span>
                        <span class="task-priority ${task.priority}">${priorityLabels[task.priority] || 'TB'}</span>
                    </div>
                    <div class="task-meta">
                        <span>${categoryIcons[task.category] || '📁'} ${task.category || 'Chung'}</span>
                        ${formattedDate ? `<span>📅 ${formattedDate}</span>` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-action-btn" data-action="edit" title="Chỉnh sửa">✏️</button>
                    <button class="task-action-btn delete" data-action="quick-delete" title="Xóa nhanh">🗑️</button>
                </div>
            </div>
        `;
    }

    bindTaskItemEvents() {
        document.querySelectorAll('.task-item').forEach(item => {
            const taskId = item.dataset.id;

            // Selection checkbox
            item.querySelector('[data-action="select"]')?.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleTaskSelection(taskId);
            });

            // Toggle complete
            item.querySelector('[data-action="toggle"]')?.addEventListener('click', () => {
                this.toggleComplete(taskId);
            });

            // Edit
            item.querySelector('[data-action="edit"]')?.addEventListener('click', () => {
                const task = this.tasks.find(t => t.id === taskId);
                if (task) this.openModal(task);
            });

            // Quick delete (no confirm)
            item.querySelector('[data-action="quick-delete"]')?.addEventListener('click', () => {
                this.quickDelete(taskId);
            });
        });
    }

    // ==================== Stats ====================
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('pendingTasks').textContent = pending;
        document.getElementById('taskCount').textContent = pending;

        // Update recent tasks on dashboard
        this.renderRecentTasks();
    }

    renderRecentTasks() {
        const container = document.getElementById('recentTasks');
        const recent = this.tasks.slice(0, 5);

        if (recent.length === 0) {
            container.innerHTML = '<p class="empty-state">Chưa có công việc nào</p>';
            return;
        }

        container.innerHTML = recent.map(task => `
            <div class="recent-task-item">
                <span class="recent-task-status ${task.completed ? 'done' : ''}">${task.completed ? '✓' : '○'}</span>
                <span class="recent-task-title">${this.escapeHtml(task.title)}</span>
            </div>
        `).join('');
    }

    // ==================== Helper Methods ====================
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Add CSS for recent tasks
const recentTaskStyles = `
    .recent-task-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 0;
        border-bottom: 1px solid var(--border-color);
    }
    .recent-task-item:last-child {
        border-bottom: none;
    }
    .recent-task-status {
        width: 20px;
        height: 20px;
        border: 2px solid var(--border-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: transparent;
    }
    .recent-task-status.done {
        background: var(--success);
        border-color: var(--success);
        color: white;
    }
    .recent-task-title {
        flex: 1;
        font-size: 14px;
        color: var(--text-secondary);
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = recentTaskStyles;
document.head.appendChild(styleSheet);

// Initialize task manager
let taskManager;
document.addEventListener('DOMContentLoaded', () => {
    taskManager = new TaskManager();
    window.taskManager = taskManager;
});
