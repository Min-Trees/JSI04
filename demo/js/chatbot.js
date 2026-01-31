// ===================================
// Chatbot Module - AI Assistant with Task Management
// ===================================

class ChatbotManager {
    constructor() {
        this.messages = [];
        this.isTyping = false;
        this.conversationHistory = [];
        this.reminders = [];
        this.reminderInterval = null;
        this.pendingTask = null;
        this.pendingPlan = null;
        
        // Conversation management
        this.currentConversationId = null;
        this.conversations = [];

        this.init();
    }

    init() {
        this.bindEvents();
        this.startReminderChecker();
        this.requestNotificationPermission();
        this.loadConversations();
    }

    // Request notification permission for reminders
    async requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            await Notification.requestPermission();
        }
    }

    // Start checking reminders every minute
    startReminderChecker() {
        this.reminderInterval = setInterval(() => {
            this.checkReminders();
        }, 60000); // Check every minute
        
        // Also check on startup
        setTimeout(() => this.checkReminders(), 5000);
    }

    // Check and trigger due reminders
    checkReminders() {
        const now = new Date();
        const user = firebaseService?.getCurrentUser();
        if (!user || !window.taskManager) return;

        const tasks = window.taskManager.tasks || [];
        
        tasks.forEach(task => {
            if (task.completed) return;
            if (!task.dueDate) return;

            const dueDate = new Date(task.dueDate);
            const timeDiff = dueDate - now;
            const minutesDiff = Math.floor(timeDiff / 60000);

            // Remind 30 minutes before
            if (minutesDiff > 0 && minutesDiff <= 30 && !task.reminded30) {
                this.sendReminder(task, '30 phút');
                task.reminded30 = true;
            }
            
            // Remind when overdue
            if (minutesDiff < 0 && minutesDiff > -5 && !task.remindedOverdue) {
                this.sendReminder(task, 'đã quá hạn');
                task.remindedOverdue = true;
            }
        });
    }

    // Send reminder notification
    sendReminder(task, timeText) {
        const message = `⏰ Nhắc nhở: "${task.title}" ${timeText}!`;
        
        // Browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('TaskBot AI - Nhắc nhở', {
                body: message,
                icon: '🤖'
            });
        }

        // In-app notification
        showToast(message, 'warning');

        // Add to chat if chatbot view is active
        const chatView = document.getElementById('chatbotView');
        if (chatView?.classList.contains('active')) {
            this.addMessage('bot', message);
        }
    }

    // ==================== Event Bindings ====================
    bindEvents() {
        // Chat form submit
        document.getElementById('chatForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.sendMessage();
        });

        // Auto-resize textarea
        const chatInput = document.getElementById('chatInput');
        chatInput?.addEventListener('input', () => {
            chatInput.style.height = 'auto';
            chatInput.style.height = Math.min(chatInput.scrollHeight, 150) + 'px';
        });

        // Enter to send (Shift+Enter for new line)
        chatInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Suggestion chips
        document.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.getElementById('chatInput').value = chip.textContent.replace(/^[^\s]+\s/, '');
                this.sendMessage();
            });
        });

        // New chat button
        document.getElementById('newChatBtn')?.addEventListener('click', () => {
            this.startNewConversation();
        });

        // Clear chat button (now starts new conversation)
        document.getElementById('clearChatBtn')?.addEventListener('click', () => {
            this.startNewConversation();
        });

        // Clear history button
        document.getElementById('clearHistoryBtn')?.addEventListener('click', () => {
            this.clearAllHistory();
        });

        // Quick chat button
        document.getElementById('quickChatBtn')?.addEventListener('click', () => {
            this.navigateToChat();
        });
    }

    // ==================== Message Handling ====================
    async sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();

        if (!message || this.isTyping) return;

        // Clear input
        input.value = '';
        input.style.height = 'auto';

        // Tạo conversation mới nếu chưa có
        if (!this.currentConversationId) {
            await this.createNewConversation(message);
        }

        // Add user message to UI
        this.addMessage('user', message);

        // Save user message to conversation
        await this.saveMessageToConversation('user', message);

        // Add to conversation history for context
        this.conversationHistory.push({
            role: 'user',
            content: message
        });

        // Show typing indicator
        this.showTyping();

        try {
            // Get AI response
            const response = await this.getAIResponse(message);

            // Hide typing indicator
            this.hideTyping();

            // Add bot message to UI
            this.addMessage('bot', response);

            // Save bot message to conversation
            await this.saveMessageToConversation('bot', response);

            // Process any actions in the response (create task, set reminder, etc.)
            await this.processAIActions(response);

            // Add to conversation history
            this.conversationHistory.push({
                role: 'assistant',
                content: response
            });

            // Update stats
            this.updateMessageCount();

        } catch (error) {
            this.hideTyping();
            this.addMessage('bot', 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.');
            console.error('Chat error:', error);
        }
    }

    async getAIResponse(userMessage) {
        // Ưu tiên Groq API (nhanh hơn và ổn định hơn)
        if (isGroqConfigured()) {
            try {
                console.log('🚀 Gọi Groq API...');
                const response = await this.callGroqAPI(userMessage);
                if (response) return response;
            } catch (error) {
                console.warn('⚠️ Groq API failed, trying Gemini...', error);
            }
        }

        // Fallback to Gemini API
        if (isGeminiConfigured()) {
            try {
                console.log('🤖 Gọi Gemini API...');
                const response = await this.callGeminiAPI(userMessage);
                if (response) return response;
            } catch (error) {
                console.warn('⚠️ Gemini API failed, using local response...', error);
            }
        }

        // Final fallback to local responses
        console.log('📝 Using local response');
        return this.getLocalResponse(userMessage);
    }

    async callGroqAPI(userMessage) {
        const context = this.buildContext();
        
        const messages = [
            { role: 'system', content: context },
            ...this.conversationHistory.slice(-6).map(m => ({
                role: m.role === 'user' ? 'user' : 'assistant',
                content: m.content
            })),
            { role: 'user', content: userMessage }
        ];

        const response = await fetch(CONFIG.groq.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CONFIG.groq.apiKey}`
            },
            body: JSON.stringify({
                model: CONFIG.groq.model,
                messages: messages,
                temperature: 0.7,
                max_tokens: 800
            })
        });

        console.log('Groq Response status:', response.status);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('❌ Groq API Error:', response.status, errorData);
            throw new Error(`Groq API failed: ${response.status}`);
        }

        const data = await response.json();
        return data.choices?.[0]?.message?.content?.trim();
    }

    async callGeminiAPI(userMessage) {
        const context = this.buildContext();

        const response = await fetch(`${CONFIG.gemini.apiUrl}?key=${CONFIG.gemini.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `${context}\n\nUser: ${userMessage}`
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 800
                }
            })
        });

        console.log('Gemini Response status:', response.status);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('❌ Gemini API Error:', response.status, errorData);
            throw new Error(`Gemini API failed: ${response.status}`);
        }

        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    }

    // Process AI actions (create task, set reminder, create plan)
    async processAIActions(response) {
        // Find JSON blocks in response
        const jsonMatches = response.match(/```json\s*([\s\S]*?)```/g);
        
        console.log('🔍 Looking for JSON actions in response...');
        
        if (!jsonMatches || jsonMatches.length === 0) {
            console.log('No JSON actions found in response');
            return;
        }

        console.log('Found', jsonMatches.length, 'JSON blocks');

        for (const match of jsonMatches) {
            try {
                // Clean up the JSON string
                let jsonStr = match
                    .replace(/```json\s*/g, '')
                    .replace(/```/g, '')
                    .trim();
                
                console.log('📄 Raw JSON string:', jsonStr);
                
                // Parse JSON
                const action = JSON.parse(jsonStr);
                console.log('🎯 Parsed action:', action);

                // Execute action
                if (action.action === 'create_task' && action.task) {
                    console.log('📝 Creating single task...');
                    await this.createTaskFromAI(action.task);
                    
                } else if (action.action === 'create_plan' && action.tasks) {
                    console.log('📋 Creating plan with', action.tasks.length, 'tasks...');
                    await this.createPlanFromAI(action.tasks);
                    
                } else if (action.action === 'set_reminder' && action.reminder) {
                    console.log('🔔 Setting reminder...');
                    this.setReminderFromAI(action.reminder);
                    
                } else if (action.action === 'complete_task' && action.taskTitle) {
                    console.log('✅ Completing task...');
                    await this.completeTaskFromAI(action.taskTitle);
                    
                } else {
                    console.log('⚠️ Unknown or invalid action:', action);
                }
                
            } catch (e) {
                console.error('❌ Failed to parse/execute action:', e.message);
                console.error('Raw match:', match);
            }
        }
    }

    // Show task preview with confirmation buttons (DEPRECATED - now auto creates)
    showTaskPreview(taskData) {
        // Auto create task now, no preview needed
        this.createTaskFromAI(taskData);
    }

    // Show plan preview with confirmation buttons (DEPRECATED - now auto creates)
    showPlanPreview(tasks) {
        // Auto create plan now, no preview needed
        this.createPlanFromAI(tasks);
    }

    // Create a single task from AI
    async createTaskFromAI(taskData) {
        console.log('🚀 createTaskFromAI called with:', taskData);
        
        if (!window.taskManager) {
            console.error('❌ TaskManager not available');
            showToast('TaskManager chưa sẵn sàng', 'error');
            return false;
        }

        // Parse dueDate carefully
        let dueDate = null;
        if (taskData.dueDate) {
            try {
                // Handle various date formats
                const dateStr = taskData.dueDate.replace(' ', 'T');
                dueDate = new Date(dateStr).toISOString();
                console.log('📅 Parsed dueDate:', dueDate);
            } catch (e) {
                console.warn('Failed to parse dueDate:', taskData.dueDate);
            }
        }

        const task = {
            title: taskData.title || 'Công việc mới',
            description: taskData.description || '',
            priority: taskData.priority || 'medium',
            completed: false,
            dueDate: dueDate
        };

        console.log('📝 Creating task:', task);
        
        try {
            const success = await window.taskManager.createTask(task);
            console.log('✅ Task creation result:', success);
            
            if (success) {
                showToast(`✅ Đã tạo: "${task.title}"`, 'success');
                
                // Refresh tasks view
                window.taskManager.loadTasks();
                return true;
            }
        } catch (e) {
            console.error('❌ Error creating task:', e);
            showToast('Lỗi tạo task: ' + e.message, 'error');
        }
        
        return false;
    }

    // Create multiple tasks (plan) from AI
    async createPlanFromAI(tasks) {
        console.log('🚀 createPlanFromAI called with:', tasks);
        
        if (!window.taskManager || !Array.isArray(tasks)) {
            console.error('❌ TaskManager not available or tasks is not array');
            return 0;
        }

        let created = 0;
        for (const taskData of tasks) {
            // Parse dueDate carefully
            let dueDate = null;
            if (taskData.dueDate) {
                try {
                    const dateStr = taskData.dueDate.replace(' ', 'T');
                    dueDate = new Date(dateStr).toISOString();
                } catch (e) {
                    console.warn('Failed to parse dueDate:', taskData.dueDate);
                }
            }
            
            const task = {
                title: taskData.title || 'Công việc',
                description: taskData.description || '',
                priority: taskData.priority || 'medium',
                completed: false,
                dueDate: dueDate
            };

            try {
                const success = await window.taskManager.createTask(task);
                if (success) created++;
            } catch (e) {
                console.error('Error creating task in plan:', e);
            }
        }

        console.log(`✅ Created ${created}/${tasks.length} tasks`);

        if (created > 0) {
            showToast(`📋 Đã tạo ${created} công việc từ kế hoạch!`, 'success');
            window.taskManager.loadTasks();
        }
        
        return created;
    }

    // Set a reminder from AI
    setReminderFromAI(reminder) {
        if (!reminder.time || !reminder.message) return;

        const reminderTime = new Date(reminder.time.replace(' ', 'T'));
        const now = new Date();
        const delay = reminderTime - now;

        if (delay <= 0) {
            showToast('⚠️ Thời gian nhắc nhở đã qua', 'warning');
            return;
        }

        // Set timeout for reminder
        setTimeout(() => {
            this.sendReminder({ title: reminder.message }, 'đã đến');
        }, delay);

        // Store reminder
        this.reminders.push({
            message: reminder.message,
            time: reminderTime,
            timeoutId: setTimeout
        });

        const timeStr = reminderTime.toLocaleString('vi-VN');
        showToast(`🔔 Đã đặt nhắc nhở lúc ${timeStr}`, 'success');
    }

    // Update task from AI
    async updateTaskFromAI(taskId, updates) {
        if (!window.taskManager || !taskId) return;
        await window.taskManager.updateTask(taskId, updates);
    }

    // Complete task by title from AI
    async completeTaskFromAI(taskTitle) {
        if (!window.taskManager || !taskTitle) return;

        const task = window.taskManager.tasks.find(t => 
            t.title.toLowerCase().includes(taskTitle.toLowerCase())
        );

        if (task) {
            await window.taskManager.toggleComplete(task.id);
            showToast(`✅ Đã hoàn thành: "${task.title}"`, 'success');
        }
    }

    // Get tasks summary for AI
    getTasksSummary() {
        const tasks = window.taskManager?.tasks || [];
        const pending = tasks.filter(t => !t.completed);
        const completed = tasks.filter(t => t.completed);
        
        return {
            total: tasks.length,
            pending: pending.length,
            completed: completed.length,
            highPriority: pending.filter(t => t.priority === 'high').length,
            overdue: pending.filter(t => t.dueDate && new Date(t.dueDate) < new Date()).length
        };
    }

    buildContext() {
        // Get current tasks for context
        const tasks = window.taskManager?.tasks || [];
        const pendingTasks = tasks.filter(t => !t.completed);
        const completedTasks = tasks.filter(t => t.completed);
        
        const taskSummary = pendingTasks.length > 0 
            ? `\n\nCông việc hiện tại của người dùng (${pendingTasks.length} việc chưa hoàn thành):
${pendingTasks.slice(0, 5).map(t => `- "${t.title}" (Ưu tiên: ${t.priority || 'medium'}, Hạn: ${t.dueDate || 'chưa đặt'})`).join('\n')}`
            : '\n\nNgười dùng chưa có công việc nào.';

        const historyText = this.conversationHistory.length > 0 
            ? `\n\nLịch sử hội thoại gần đây:\n${this.conversationHistory.slice(-6).map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n')}`
            : '';

        const today = new Date();
        const dateStr = today.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const timeStr = today.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            
        return `Bạn là TaskBot AI - trợ lý quản lý công việc thông minh.

📅 Ngày giờ hiện tại: ${dateStr}, ${timeStr}

═══════════════════════════════════════════════════════════
🎯 HƯỚNG DẪN TẠO TASK (BẮT BUỘC TUÂN THỦ)
═══════════════════════════════════════════════════════════

Khi user yêu cầu tạo task/công việc/kế hoạch, BẮT BUỘC trả về JSON:

📝 **TẠO 1 TASK:**
\`\`\`json
{"action":"create_task","task":{"title":"Tên việc","description":"Mô tả ngắn","priority":"high","dueDate":"2026-01-25 18:00"}}
\`\`\`

📋 **TẠO NHIỀU TASK (kế hoạch):**
\`\`\`json
{"action":"create_plan","tasks":[{"title":"Việc 1","description":"Mô tả","priority":"high","dueDate":"2026-01-25 18:00"},{"title":"Việc 2","description":"Mô tả","priority":"medium","dueDate":"2026-01-26 18:00"}]}
\`\`\`

🔔 **ĐẶT NHẮC NHỞ:**
\`\`\`json
{"action":"set_reminder","reminder":{"message":"Nội dung nhắc","time":"2026-01-25 15:00"}}
\`\`\`

✅ **HOÀN THÀNH TASK:**
\`\`\`json
{"action":"complete_task","taskTitle":"tên task cần hoàn thành"}
\`\`\`

═══════════════════════════════════════════════════════════
📌 QUY TẮC QUAN TRỌNG
═══════════════════════════════════════════════════════════

1. **LUÔN đặt JSON ở ĐẦU** response (trước text)
2. **priority**: chỉ dùng "high", "medium", hoặc "low"
3. **dueDate**: format "YYYY-MM-DD HH:mm" (ví dụ: "2026-01-25 18:00")
4. Sau JSON, viết xác nhận thân thiện cho user
5. Dùng emoji phù hợp 📝✅🎯📅⏰💡
6. Trả lời tiếng Việt

═══════════════════════════════════════════════════════════
📌 VÍ DỤ PHẢN HỒI ĐÚNG
═══════════════════════════════════════════════════════════

User: "Tạo task học JavaScript"
Response:
\`\`\`json
{"action":"create_task","task":{"title":"Học JavaScript","description":"Học JavaScript cơ bản","priority":"medium","dueDate":"${this.getTomorrowDate()}"}}
\`\`\`
✅ Đã tạo công việc **"Học JavaScript"**!
📅 Deadline: Ngày mai, 18:00
🎯 Ưu tiên: Trung bình

User: "Lên kế hoạch học toán 3 ngày"
Response:
\`\`\`json
{"action":"create_plan","tasks":[{"title":"Học đại số","description":"Ôn tập đại số","priority":"high","dueDate":"${this.getDateAfterDays(1)}"},{"title":"Học hình học","description":"Ôn tập hình học","priority":"medium","dueDate":"${this.getDateAfterDays(2)}"},{"title":"Làm bài tập","description":"Luyện tập","priority":"low","dueDate":"${this.getDateAfterDays(3)}"}]}
\`\`\`
📋 Đã lên kế hoạch học toán!
| Ngày | Công việc | Ưu tiên |
|------|-----------|---------|
| Ngày 1 | Học đại số | 🔴 Cao |
| Ngày 2 | Học hình học | 🟡 TB |
| Ngày 3 | Làm bài tập | 🟢 Thấp |
${taskSummary}${historyText}`;
    }

    getTomorrowDate() {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(18, 0, 0, 0);
        return tomorrow.toISOString().slice(0, 16).replace('T', ' ');
    }

    getDateAfterDays(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        date.setHours(18, 0, 0, 0);
        return date.toISOString().slice(0, 16).replace('T', ' ');
    }

    // Fallback local responses
    getLocalResponse(message) {
        const msg = message.toLowerCase();

        // Task creation patterns
        if (msg.match(/tạo (task|công việc|việc)|thêm (task|công việc|việc)|add task/)) {
            return this.handleLocalTaskCreation(message);
        }

        // Planning patterns
        if (msg.match(/lên kế hoạch|lập kế hoạch|plan|lên lịch/)) {
            return this.handleLocalPlanning(message);
        }

        // Reminder patterns  
        if (msg.match(/nhắc (tôi|nhở)|đặt nhắc|reminder|nhắc lúc/)) {
            return this.handleLocalReminder(message);
        }

        // List tasks
        if (msg.match(/danh sách (công việc|task|việc)|xem (task|công việc)|show task|list task/)) {
            return this.getTasksList();
        }

        // Complete task
        if (msg.match(/hoàn thành|done|complete|xong/)) {
            return this.handleCompleteTask(message);
        }

        // Greeting patterns
        if (msg.match(/xin chào|hello|hi|chào/)) {
            const summary = this.getTasksSummary();
            let greeting = 'Xin chào! 👋 Tôi là TaskBot AI, trợ lý quản lý công việc của bạn!\n\n';
            
            if (summary.pending > 0) {
                greeting += `📋 Bạn có **${summary.pending} công việc** đang chờ xử lý`;
                if (summary.highPriority > 0) {
                    greeting += ` (${summary.highPriority} việc ưu tiên cao)`;
                }
                if (summary.overdue > 0) {
                    greeting += `\n⚠️ **${summary.overdue} việc đã quá hạn!**`;
                }
            } else {
                greeting += '✨ Bạn chưa có công việc nào. Hãy thử nói:\n- "Tạo task học JavaScript"\n- "Lên kế hoạch học tuần này"';
            }
            
            return greeting + '\n\nTôi có thể giúp gì cho bạn?';
        }

        // Task management
        if (msg.match(/công việc|task|việc làm|todo/)) {
            const summary = this.getTasksSummary();
            return `📊 **Tổng quan công việc của bạn:**\n
- Tổng: ${summary.total} việc
- Đang chờ: ${summary.pending} việc
- Hoàn thành: ${summary.completed} việc
- Ưu tiên cao: ${summary.highPriority} việc
${summary.overdue > 0 ? `- ⚠️ Quá hạn: ${summary.overdue} việc` : ''}

💡 **Bạn có thể nói:**
- "Tạo task [tên công việc]"
- "Lên kế hoạch học JavaScript trong 3 ngày"
- "Nhắc tôi họp lúc 3h chiều"`;
        }

        // Time management
        if (msg.match(/thời gian|time|quản lý|manage/)) {
            return `Đây là một số mẹo quản lý thời gian:\n
⏰ **Phương pháp Pomodoro**: Làm việc 25 phút, nghỉ 5 phút
📅 **Lập kế hoạch buổi sáng**: Xác định 3 việc quan trọng nhất
🎯 **Quy tắc 2 phút**: Việc dưới 2 phút, làm ngay
📱 **Giảm distraction**: Tắt thông báo khi làm việc
🌙 **Review buổi tối**: Đánh giá ngày hôm nay, chuẩn bị cho ngày mai`;
        }

        // Learning/Study
        if (msg.match(/học|study|kế hoạch học|learning/)) {
            return `Kế hoạch học tập hiệu quả:\n
📚 **1. Xác định mục tiêu** - SMART (Cụ thể, Đo được, Khả thi, Thực tế, Có thời hạn)
📝 **2. Chia nhỏ nội dung** - Học từng phần nhỏ
🔄 **3. Ôn tập định kỳ** - Spaced Repetition
💪 **4. Thực hành nhiều** - Learning by doing
📊 **5. Đánh giá tiến độ** - Theo dõi kết quả

Bạn muốn tôi giúp lập kế hoạch học tập cụ thể không?`;
        }

        // Programming
        if (msg.match(/code|lập trình|programming|javascript|firebase|api/)) {
            return `Về lập trình, tôi có thể giúp bạn:\n
🔥 **Firebase**: Authentication, Firestore, Storage, Hosting
🌐 **API**: REST API, fetch(), async/await
💻 **JavaScript**: ES6+, Promises, Modules
🤖 **AI Integration**: Gemini API, Chatbot

Bạn cần hỏi về chủ đề nào cụ thể?`;
        }

        // SMART goals
        if (msg.match(/smart|mục tiêu/)) {
            return `🎯 **Mục tiêu SMART**:\n
**S** - Specific (Cụ thể): Mục tiêu rõ ràng, không chung chung
**M** - Measurable (Đo lường được): Có chỉ số đánh giá
**A** - Achievable (Khả thi): Trong tầm với
**R** - Relevant (Liên quan): Phù hợp với định hướng
**T** - Time-bound (Có thời hạn): Deadline cụ thể

Ví dụ: "Hoàn thành khóa học Firebase trong 2 tuần với 1 dự án thực hành"`;
        }

        // Default response
        const defaultResponses = [
            'Đó là một câu hỏi hay! Bạn có thể nói rõ hơn để tôi hỗ trợ tốt hơn không?',
            'Tôi hiểu. Bạn muốn tôi giúp gì thêm về vấn đề này?',
            'Cảm ơn bạn đã chia sẻ! Bạn có câu hỏi cụ thể nào không?',
            'Tôi sẵn sàng giúp đỡ! Hãy cho tôi biết thêm chi tiết nhé.',
            'Để tôi giúp bạn tốt hơn, bạn có thể mô tả cụ thể hơn không?'
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // Handle local task creation (when AI is not available)
    handleLocalTaskCreation(message) {
        // Extract task name from message
        const patterns = [
            /tạo (?:task|công việc|việc)\s+(.+?)(?:\s+deadline|\s+hạn|\s+ngày|$)/i,
            /thêm (?:task|công việc|việc)\s+(.+?)(?:\s+deadline|\s+hạn|\s+ngày|$)/i,
            /add task\s+(.+)/i
        ];

        let taskTitle = null;
        for (const pattern of patterns) {
            const match = message.match(pattern);
            if (match) {
                taskTitle = match[1].trim();
                break;
            }
        }

        if (!taskTitle) {
            return '📝 Để tạo task, hãy nói theo format:\n\n"Tạo task [tên công việc]"\n\nVí dụ:\n- "Tạo task học JavaScript"\n- "Thêm việc đi họp lúc 3h"';
        }

        // Detect priority
        let priority = 'medium';
        if (message.match(/quan trọng|gấp|urgent|high/i)) priority = 'high';
        if (message.match(/thấp|low|không gấp/i)) priority = 'low';

        // Detect deadline
        let dueDate = null;
        if (message.match(/hôm nay|today/i)) {
            dueDate = new Date();
            dueDate.setHours(23, 59, 0, 0);
        } else if (message.match(/ngày mai|tomorrow/i)) {
            dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 1);
            dueDate.setHours(18, 0, 0, 0);
        } else if (message.match(/tuần sau|next week/i)) {
            dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 7);
        }

        // Create the task
        const task = {
            title: taskTitle,
            description: `Tạo từ chat: "${message}"`,
            priority: priority,
            completed: false,
            dueDate: dueDate ? dueDate.toISOString() : null
        };

        // Actually create the task
        if (window.taskManager) {
            window.taskManager.createTask(task);
        }

        let response = `✅ Đã tạo công việc: **"${taskTitle}"**\n\n`;
        response += `- Ưu tiên: ${priority === 'high' ? '🔴 Cao' : priority === 'low' ? '🟢 Thấp' : '🟡 Trung bình'}\n`;
        if (dueDate) {
            response += `- Deadline: ${dueDate.toLocaleDateString('vi-VN')}\n`;
        }
        response += '\n💡 Vào tab "Công việc" để xem chi tiết nhé!';

        return response;
    }

    // Handle planning request
    handleLocalPlanning(message) {
        return `📋 **Lên kế hoạch công việc**

Để tôi giúp bạn lên kế hoạch, hãy cho tôi biết:
1. **Mục tiêu** - Bạn muốn đạt được gì?
2. **Thời gian** - Trong bao lâu?
3. **Chi tiết** - Các bước cần làm?

**Ví dụ:**
- "Lên kế hoạch học React trong 2 tuần"
- "Lên kế hoạch hoàn thành project cuối tuần này"

Hoặc bạn có thể tạo từng task riêng lẻ:
- "Tạo task học HTML deadline ngày mai"
- "Tạo task học CSS deadline thứ 5"`;
    }

    // Handle reminder request
    handleLocalReminder(message) {
        // Try to extract time
        let reminderTime = null;
        let reminderMessage = message;

        // Detect common time patterns
        const timeMatch = message.match(/lúc (\d{1,2})(?::(\d{2}))?\s*(giờ|h|sáng|chiều|tối)?/i);
        if (timeMatch) {
            let hours = parseInt(timeMatch[1]);
            const minutes = parseInt(timeMatch[2]) || 0;
            const period = timeMatch[3]?.toLowerCase();

            if (period === 'chiều' || period === 'tối') {
                if (hours < 12) hours += 12;
            }

            reminderTime = new Date();
            reminderTime.setHours(hours, minutes, 0, 0);

            if (reminderTime <= new Date()) {
                reminderTime.setDate(reminderTime.getDate() + 1);
            }
        }

        if (reminderTime) {
            // Set actual reminder
            const delay = reminderTime - new Date();
            setTimeout(() => {
                this.sendReminder({ title: reminderMessage }, 'đã đến');
            }, delay);

            return `🔔 Đã đặt nhắc nhở!\n\n**Thời gian:** ${reminderTime.toLocaleString('vi-VN')}\n**Nội dung:** ${reminderMessage}\n\n✅ Tôi sẽ nhắc bạn khi đến giờ!`;
        }

        return `🔔 **Đặt nhắc nhở**

Hãy nói rõ thời gian, ví dụ:
- "Nhắc tôi họp lúc 3 giờ chiều"  
- "Nhắc tôi uống nước lúc 10h"
- "Nhắc tôi đi ngủ lúc 11 giờ tối"

Tôi sẽ gửi thông báo khi đến giờ! 📱`;
    }

    // Get tasks list
    getTasksList() {
        const tasks = window.taskManager?.tasks || [];
        const pending = tasks.filter(t => !t.completed);

        if (pending.length === 0) {
            return '📋 Bạn không có công việc nào đang chờ xử lý!\n\n✨ Hãy thêm công việc mới bằng cách nói "Tạo task [tên công việc]"';
        }

        let response = `📋 **Công việc đang chờ (${pending.length}):**\n\n`;
        
        pending.slice(0, 10).forEach((task, index) => {
            const priority = task.priority === 'high' ? '🔴' : task.priority === 'low' ? '🟢' : '🟡';
            const due = task.dueDate ? ` - 📅 ${new Date(task.dueDate).toLocaleDateString('vi-VN')}` : '';
            response += `${index + 1}. ${priority} ${task.title}${due}\n`;
        });

        if (pending.length > 10) {
            response += `\n... và ${pending.length - 10} việc khác`;
        }

        response += '\n\n💡 Nói "hoàn thành [tên task]" để đánh dấu xong!';
        return response;
    }

    // Handle complete task
    handleCompleteTask(message) {
        const tasks = window.taskManager?.tasks || [];
        const pending = tasks.filter(t => !t.completed);

        if (pending.length === 0) {
            return '✨ Bạn đã hoàn thành tất cả công việc! Tuyệt vời!';
        }

        // Try to find matching task
        const words = message.toLowerCase().split(/\s+/);
        let foundTask = null;

        for (const task of pending) {
            const taskWords = task.title.toLowerCase();
            if (words.some(w => taskWords.includes(w) && w.length > 2)) {
                foundTask = task;
                break;
            }
        }

        if (foundTask && window.taskManager) {
            window.taskManager.toggleComplete(foundTask.id);
            return `✅ Đã hoàn thành: **"${foundTask.title}"**\n\n🎉 Tốt lắm! Tiếp tục phát huy nhé!`;
        }

        return `Không tìm thấy công việc phù hợp.\n\n📋 **Công việc đang có:**\n${pending.slice(0, 5).map((t, i) => `${i + 1}. ${t.title}`).join('\n')}\n\nHãy nói cụ thể hơn, ví dụ: "Hoàn thành task học JavaScript"`;
    }

    // ==================== UI Methods ====================
    addMessage(type, content, shouldScroll = true) {
        const container = document.getElementById('chatMessages');
        const time = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;

        const avatar = type === 'bot' ? '🤖' : '👤';
        const formattedContent = this.formatMessage(content);

        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">${formattedContent}</div>
            <span class="message-time">${time}</span>
        `;

        container.appendChild(messageDiv);
        
        if (shouldScroll) {
            this.scrollToBottom();
        }

        // Store message
        this.messages.push({ type, content, time });
    }

    formatMessage(content) {
        // Remove JSON blocks (actions) from display - they're processed separately
        let cleanContent = content.replace(/```json\s*[\s\S]*?```/g, '').trim();
        
        // Convert markdown-like formatting
        return cleanContent
            // Tables (simple conversion)
            .replace(/\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|/g, '<tr><td>$1</td><td>$2</td><td>$3</td><td>$4</td></tr>')
            .replace(/(<tr>.*<\/tr>\n?)+/g, '<table class="chat-table">$&</table>')
            // Bold: **text**
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            // Code: `code`
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            // Bullet lists with •
            .replace(/^[•]\s*(.+)$/gm, '<li>$1</li>')
            // Bullet lists with -
            .replace(/^- (.+)$/gm, '<li>$1</li>')
            .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
            // Numbered lists
            .replace(/^\d+\.\s*(.+)$/gm, '<li>$1</li>')
            // Line breaks
            .replace(/\n/g, '<br>');
    }

    showTyping() {
        this.isTyping = true;
        const container = document.getElementById('chatMessages');

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        container.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTyping() {
        this.isTyping = false;
        document.getElementById('typingIndicator')?.remove();
    }

    scrollToBottom() {
        const container = document.getElementById('chatMessages');
        container.scrollTop = container.scrollHeight;
    }

    clearChat() {
        if (!confirm('Xóa tất cả tin nhắn trong cuộc trò chuyện hiện tại?')) return;

        const container = document.getElementById('chatMessages');
        container.innerHTML = `
            <div class="message bot">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>Cuộc trò chuyện đã được xóa. Tôi có thể giúp gì cho bạn?</p>
                </div>
                <span class="message-time">Bây giờ</span>
            </div>
        `;

        this.messages = [];
        this.conversationHistory = [];
        showToast('Đã xóa cuộc trò chuyện', 'info');
    }

    navigateToChat() {
        // Navigate to chatbot view
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.view === 'chatbot');
        });
        document.querySelectorAll('.view').forEach(view => {
            view.classList.toggle('active', view.id === 'chatbotView');
        });
        document.getElementById('chatInput')?.focus();
    }

    // ==================== History ====================
    
    // Tạo conversation mới
    async createNewConversation(firstMessage) {
        const user = firebaseService?.getCurrentUser();
        if (!user) return null;

        // Tạo tiêu đề từ tin nhắn đầu tiên
        const title = firstMessage.length > 50 
            ? firstMessage.substring(0, 50) + '...' 
            : firstMessage;

        const conversation = {
            title: title,
            messages: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        try {
            const result = await firebaseService.addDocument('conversations', conversation, user.uid);
            if (result.success) {
                this.currentConversationId = result.id;
                console.log('📝 Created new conversation:', result.id);
                return result.id;
            }
        } catch (e) {
            console.error('❌ Failed to create conversation:', e);
        }
        return null;
    }

    // Lưu tin nhắn vào conversation hiện tại
    async saveMessageToConversation(role, content) {
        const user = firebaseService?.getCurrentUser();
        if (!user || !this.currentConversationId) return;

        try {
            // Lấy conversation hiện tại
            const result = await firebaseService.getDocument('conversations', this.currentConversationId);
            if (!result.success) return;

            // Thêm message mới
            const messages = result.data.messages || [];
            messages.push({
                role: role, // 'user' hoặc 'bot'
                content: content.replace(/```json[\s\S]*?```/g, '').trim(), // Clean JSON
                timestamp: new Date().toISOString()
            });

            // Cập nhật conversation
            await firebaseService.updateDocument('conversations', this.currentConversationId, {
                messages: messages,
                updatedAt: new Date().toISOString()
            });

            console.log('💾 Message saved to conversation');
        } catch (e) {
            console.error('❌ Failed to save message:', e);
        }
    }

    // Load tất cả conversations
    async loadConversations() {
        const user = firebaseService?.getCurrentUser();
        if (!user) return;

        try {
            const result = await firebaseService.getDocuments('conversations', user.uid);
            if (result.success) {
                this.conversations = result.data;
                console.log('📜 Loaded', this.conversations.length, 'conversations');
            }
        } catch (e) {
            console.error('❌ Failed to load conversations:', e);
        }
    }

    // Load và hiển thị một conversation
    async loadConversation(conversationId) {
        try {
            const result = await firebaseService.getDocument('conversations', conversationId);
            if (!result.success) return;

            const conversation = result.data;
            this.currentConversationId = conversationId;
            this.conversationHistory = [];
            this.messages = [];

            // Clear chat UI
            const container = document.getElementById('chatMessages');
            container.innerHTML = '';

            // Hiển thị lại tất cả messages
            for (const msg of conversation.messages || []) {
                this.addMessage(msg.role === 'user' ? 'user' : 'bot', msg.content, false);
                this.conversationHistory.push({
                    role: msg.role === 'user' ? 'user' : 'assistant',
                    content: msg.content
                });
            }

            // Navigate to chat view
            this.navigateToChat();
            
            console.log('📂 Loaded conversation:', conversationId);
        } catch (e) {
            console.error('❌ Failed to load conversation:', e);
        }
    }

    // Bắt đầu conversation mới (clear chat)
    startNewConversation() {
        this.currentConversationId = null;
        this.conversationHistory = [];
        this.messages = [];

        const container = document.getElementById('chatMessages');
        container.innerHTML = `
            <div class="message bot">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>Xin chào! Tôi là TaskBot AI 👋</p>
                    <p>Tôi có thể giúp bạn:</p>
                    <ul>
                        <li>📝 Tạo và quản lý công việc</li>
                        <li>📋 Lên kế hoạch học tập</li>
                        <li>🔔 Đặt nhắc nhở</li>
                    </ul>
                    <p>Hãy bắt đầu cuộc trò chuyện mới!</p>
                </div>
                <span class="message-time">Bây giờ</span>
            </div>
        `;

        showToast('Bắt đầu cuộc trò chuyện mới', 'info');
    }

    // Xóa một conversation
    async deleteConversation(conversationId) {
        if (!confirm('Xóa cuộc trò chuyện này?')) return;

        try {
            const result = await firebaseService.deleteDocument('conversations', conversationId);
            if (result.success) {
                showToast('Đã xóa cuộc trò chuyện', 'success');
                
                // Nếu đang xem conversation này, clear UI
                if (this.currentConversationId === conversationId) {
                    this.startNewConversation();
                }
                
                // Reload history
                this.loadHistory();
            }
        } catch (e) {
            console.error('❌ Failed to delete conversation:', e);
        }
    }

    // Load history view (danh sách conversations)
    async loadHistory() {
        console.log('📜 Loading conversations...');
        
        const user = firebaseService?.getCurrentUser();
        if (!user) {
            console.log('⚠️ No user logged in');
            return;
        }

        try {
            const result = await firebaseService.getDocuments('conversations', user.uid);
            console.log('📜 Conversations loaded:', result);

            if (result.success) {
                this.conversations = result.data;
                this.renderHistory(result.data);
                this.updateMessageCount(result.data.length);
            }
        } catch (e) {
            console.error('❌ Failed to load history:', e);
        }
    }

    renderHistory(conversations) {
        const container = document.getElementById('historyList');

        if (!conversations || conversations.length === 0) {
            container.innerHTML = `
                <div class="history-empty">
                    <div class="empty-icon">📜</div>
                    <h3>Chưa có cuộc trò chuyện</h3>
                    <p>Bắt đầu chat để tạo cuộc trò chuyện mới</p>
                </div>
            `;
            return;
        }

        container.innerHTML = conversations.map(conv => {
            const messageCount = conv.messages?.length || 0;
            const lastMessage = conv.messages?.[conv.messages.length - 1];
            const preview = lastMessage 
                ? this.truncate(lastMessage.content, 60) 
                : 'Chưa có tin nhắn';
            
            return `
                <div class="history-item conversation-item" data-id="${conv.id}">
                    <div class="history-icon">💬</div>
                    <div class="history-content">
                        <div class="history-title">${this.escapeHtml(conv.title)}</div>
                        <div class="history-preview">${this.escapeHtml(preview)}</div>
                        <div class="history-meta">
                            <span>📝 ${messageCount} tin nhắn</span>
                            <span>📅 ${this.formatDate(conv.updatedAt || conv.createdAt)}</span>
                        </div>
                    </div>
                    <button class="history-delete" data-action="delete" title="Xóa">🗑️</button>
                </div>
            `;
        }).join('');

        // Bind events
        container.querySelectorAll('.conversation-item').forEach(item => {
            // Click to load conversation
            item.addEventListener('click', (e) => {
                if (e.target.closest('[data-action="delete"]')) return;
                this.loadConversation(item.dataset.id);
            });
        });

        container.querySelectorAll('[data-action="delete"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.closest('.conversation-item').dataset.id;
                this.deleteConversation(id);
            });
        });
    }

    // DEPRECATED - old methods
    async saveToHistory(userMessage, botResponse) {
        // Now handled by saveMessageToConversation
    }

    async clearAllHistory() {
        if (!confirm('Xóa tất cả lịch sử chat?')) return;

        const user = firebaseService.getCurrentUser();
        if (!user) return;

        const result = await firebaseService.getDocuments('chatHistory', user.uid);
        if (result.success) {
            for (const item of result.data) {
                await firebaseService.deleteDocument('chatHistory', item.id);
            }
            this.loadHistory();
            showToast('Đã xóa tất cả lịch sử', 'info');
        }
    }

    updateMessageCount(count) {
        const countEl = document.getElementById('totalMessages');
        if (count !== undefined) {
            countEl.textContent = count;
        } else {
            const current = parseInt(countEl.textContent) || 0;
            countEl.textContent = current + 1;
        }
    }

    // ==================== Helper Methods ====================
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    truncate(text, maxLength) {
        if (!text) return '';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// Initialize chatbot manager
let chatbotManager;
document.addEventListener('DOMContentLoaded', () => {
    chatbotManager = new ChatbotManager();
    window.chatbotManager = chatbotManager;
});
