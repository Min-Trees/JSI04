// ===================================
// Test API Keys - Kiểm tra Gemini & Groq API
// ===================================

/**
 * Test Groq API key
 * @param {string} apiKey - Groq API key (starts with gsk_)
 * @returns {Promise<object>} - Kết quả test
 */
async function testGroqKey(apiKey = CONFIG?.groq?.apiKey) {
    if (!apiKey) {
        console.log('❌ No Groq API key provided');
        return { success: false, error: 'No API key' };
    }

    console.log(`🚀 Testing Groq API key: ${apiKey.substring(0, 15)}...`);
    
    try {
        const startTime = Date.now();
        
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [{ role: 'user', content: 'Hi, respond with just "OK"' }],
                max_tokens: 10
            })
        });
        
        const endTime = Date.now();
        const responseTime = endTime - startTime;
        
        if (response.ok) {
            const data = await response.json();
            const aiText = data.choices?.[0]?.message?.content || '';
            
            console.log(`✅ GROQ SUCCESS! Response time: ${responseTime}ms`);
            console.log(`💬 AI said: "${aiText.trim()}"`);
            
            return {
                success: true,
                status: response.status,
                responseTime,
                response: aiText.trim(),
                model: data.model
            };
        } else {
            const errorData = await response.json().catch(() => ({}));
            console.log(`❌ GROQ FAILED (${response.status}):`, errorData);
            
            return {
                success: false,
                status: response.status,
                error: errorData.error?.message || 'Unknown error'
            };
        }
    } catch (error) {
        console.log(`❌ GROQ NETWORK ERROR: ${error.message}`);
        return { success: false, error: error.message };
    }
}

/**
 * Test một API key với Gemini
 * @param {string} apiKey - API key cần test
 * @param {string} model - Model name (default: gemini-2.5-flash-lite)
 * @returns {Promise<object>} - Kết quả test
 */
async function testGeminiKey(apiKey, model = 'gemini-2.5-flash-lite') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    console.log(`🔑 Testing API key: ${apiKey.substring(0, 15)}...`);
    console.log(`📦 Model: ${model}`);
    
    try {
        const startTime = Date.now();
        
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: 'Hi, respond with just "OK"' }] }],
                generationConfig: { maxOutputTokens: 10 }
            })
        });
        
        const endTime = Date.now();
        const responseTime = endTime - startTime;
        
        if (response.ok) {
            const data = await response.json();
            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            
            console.log(`✅ SUCCESS! Response time: ${responseTime}ms`);
            console.log(`💬 AI said: "${aiText.trim()}"`);
            
            return {
                success: true,
                status: response.status,
                responseTime,
                response: aiText.trim(),
                model
            };
        } else {
            const errorData = await response.json().catch(() => ({}));
            const errorMessage = errorData.error?.message || 'Unknown error';
            
            let statusEmoji = '❌';
            let statusText = 'FAILED';
            
            switch (response.status) {
                case 429:
                    statusEmoji = '⏳';
                    statusText = 'RATE LIMITED';
                    break;
                case 403:
                    statusEmoji = '🚫';
                    statusText = 'FORBIDDEN - API not enabled';
                    break;
                case 404:
                    statusEmoji = '🔍';
                    statusText = 'NOT FOUND - Invalid model';
                    break;
                case 400:
                    statusEmoji = '⚠️';
                    statusText = 'BAD REQUEST';
                    break;
            }
            
            console.log(`${statusEmoji} ${statusText} (${response.status})`);
            console.log(`📝 Error: ${errorMessage}`);
            
            return {
                success: false,
                status: response.status,
                statusText,
                error: errorMessage,
                model
            };
        }
    } catch (error) {
        console.log(`❌ NETWORK ERROR: ${error.message}`);
        return {
            success: false,
            status: 0,
            statusText: 'NETWORK ERROR',
            error: error.message,
            model
        };
    }
}

/**
 * Test nhiều API keys cùng lúc
 * @param {string[]} apiKeys - Danh sách API keys
 * @param {string} model - Model name
 */
async function testMultipleKeys(apiKeys, model = 'gemini-2.0-flash-lite') {
    console.log('═══════════════════════════════════════');
    console.log('🧪 GEMINI API KEY TESTER');
    console.log('═══════════════════════════════════════');
    console.log(`📦 Model: ${model}`);
    console.log(`🔑 Testing ${apiKeys.length} key(s)...\n`);
    
    const results = [];
    
    for (let i = 0; i < apiKeys.length; i++) {
        console.log(`\n--- Key ${i + 1}/${apiKeys.length} ---`);
        const result = await testGeminiKey(apiKeys[i], model);
        results.push({ key: apiKeys[i], ...result });
        
        // Delay giữa các request để tránh rate limit
        if (i < apiKeys.length - 1) {
            await new Promise(r => setTimeout(r, 1000));
        }
    }
    
    // Summary
    console.log('\n═══════════════════════════════════════');
    console.log('📊 SUMMARY');
    console.log('═══════════════════════════════════════');
    
    const working = results.filter(r => r.success);
    const rateLimited = results.filter(r => r.status === 429);
    const forbidden = results.filter(r => r.status === 403);
    const failed = results.filter(r => !r.success && r.status !== 429 && r.status !== 403);
    
    console.log(`✅ Working: ${working.length}`);
    console.log(`⏳ Rate Limited: ${rateLimited.length}`);
    console.log(`🚫 Forbidden: ${forbidden.length}`);
    console.log(`❌ Failed: ${failed.length}`);
    
    if (working.length > 0) {
        console.log('\n🎉 Working keys:');
        working.forEach(r => console.log(`   ${r.key.substring(0, 20)}...`));
    }
    
    return results;
}

/**
 * Test key hiện tại trong config
 */
async function testCurrentKey() {
    console.log('🔧 Testing current config keys...\n');
    
    const results = {};
    
    // Test Groq first (primary)
    if (typeof CONFIG !== 'undefined' && CONFIG.groq?.apiKey) {
        console.log('--- GROQ (Primary) ---');
        results.groq = await testGroqKey(CONFIG.groq.apiKey);
    }
    
    // Test Gemini (backup)
    if (typeof CONFIG !== 'undefined' && CONFIG.gemini?.apiKey) {
        console.log('\n--- GEMINI (Backup) ---');
        results.gemini = await testGeminiKey(CONFIG.gemini.apiKey, CONFIG.gemini.model);
    }
    
    console.log('\n═══════════════════════════════════════');
    console.log('📊 SUMMARY');
    console.log('═══════════════════════════════════════');
    console.log(`Groq: ${results.groq?.success ? '✅ Working' : '❌ Failed'}`);
    console.log(`Gemini: ${results.gemini?.success ? '✅ Working' : '❌ Failed'}`);
    
    return results;
}

/**
 * Test tạo task trực tiếp (debug)
 */
async function testCreateTask(title = 'Test Task', priority = 'medium') {
    console.log('🧪 Testing task creation...');
    
    // Check login
    const user = firebaseService?.getCurrentUser();
    if (!user) {
        console.error('❌ Chưa đăng nhập! Vui lòng đăng nhập trước.');
        return false;
    }
    console.log('✅ User logged in:', user.email);
    
    // Check taskManager
    if (!window.taskManager) {
        console.error('❌ TaskManager chưa khởi tạo!');
        return false;
    }
    console.log('✅ TaskManager ready');
    
    // Create test task
    const task = {
        title: title,
        description: 'Created by testCreateTask()',
        priority: priority,
        completed: false,
        dueDate: new Date(Date.now() + 86400000).toISOString() // Tomorrow
    };
    
    console.log('📝 Creating task:', task);
    
    try {
        const result = await window.taskManager.createTask(task);
        console.log('Result:', result);
        return result;
    } catch (e) {
        console.error('❌ Error:', e);
        return false;
    }
}

/**
 * Check trạng thái hệ thống
 */
function checkSystem() {
    console.log('═══════════════════════════════════════');
    console.log('🔍 SYSTEM CHECK');
    console.log('═══════════════════════════════════════');
    
    // Firebase
    console.log('\n📦 Firebase:');
    console.log('  - firebaseService:', typeof firebaseService !== 'undefined' ? '✅' : '❌');
    console.log('  - Demo mode:', firebaseService?.demoMode ? 'Yes' : 'No');
    
    // User
    const user = firebaseService?.getCurrentUser();
    console.log('\n👤 User:');
    console.log('  - Logged in:', user ? '✅' : '❌');
    if (user) {
        console.log('  - Email:', user.email);
        console.log('  - UID:', user.uid);
    }
    
    // TaskManager
    console.log('\n📋 TaskManager:');
    console.log('  - Ready:', window.taskManager ? '✅' : '❌');
    console.log('  - Tasks count:', window.taskManager?.tasks?.length || 0);
    
    // ChatbotManager
    console.log('\n🤖 ChatbotManager:');
    console.log('  - Ready:', window.chatbotManager ? '✅' : '❌');
    console.log('  - Pending task:', window.chatbotManager?.pendingTask ? 'Yes' : 'No');
    console.log('  - Pending plan:', window.chatbotManager?.pendingPlan ? 'Yes' : 'No');
    
    // Config
    console.log('\n⚙️ Config:');
    console.log('  - Groq configured:', isGroqConfigured?.() ? '✅' : '❌');
    console.log('  - Gemini configured:', isGeminiConfigured?.() ? '✅' : '❌');
    
    console.log('\n═══════════════════════════════════════');
    
    return {
        firebase: typeof firebaseService !== 'undefined',
        user: !!user,
        taskManager: !!window.taskManager,
        chatbot: !!window.chatbotManager,
        groq: isGroqConfigured?.(),
        gemini: isGeminiConfigured?.()
    };
}
}

/**
 * Liệt kê các models có sẵn
 * @param {string} apiKey 
 */
async function listAvailableModels(apiKey) {
    console.log('📋 Fetching available models...\n');
    
    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
        );
        
        if (!response.ok) {
            console.log(`❌ Error: ${response.status}`);
            return [];
        }
        
        const data = await response.json();
        const geminiModels = data.models
            .filter(m => m.name.includes('gemini'))
            .map(m => ({
                name: m.name.replace('models/', ''),
                displayName: m.displayName
            }));
        
        console.log('🤖 Available Gemini models:');
        geminiModels.forEach(m => {
            console.log(`   - ${m.name} (${m.displayName})`);
        });
        
        return geminiModels;
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
        return [];
    }
}

// ==================== Quick Test Commands ====================
// Mở Console (F12) và chạy các lệnh sau:

// Test key hiện tại:
// testCurrentKey()

// Test một key cụ thể:
// testGeminiKey('YOUR_API_KEY')

// Test nhiều keys:
// testMultipleKeys(['KEY1', 'KEY2', 'KEY3'])

// Xem models có sẵn:
// listAvailableModels('YOUR_API_KEY')

// ==================== Export ====================
window.testGeminiKey = testGeminiKey;
window.testMultipleKeys = testMultipleKeys;
window.testCurrentKey = testCurrentKey;
window.listAvailableModels = listAvailableModels;

console.log('✅ API Tester loaded! Commands: testCurrentKey(), testGeminiKey(key), testMultipleKeys([keys])');
