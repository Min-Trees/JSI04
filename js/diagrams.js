// ===================================
// Modern Diagrams - Clean & Professional
// ===================================

const Diagrams = {
    // Firebase Architecture - Detailed
    firebaseArchitecture: `
        <div class="diagram-container">
            <h4 class="diagram-title">Kiến trúc Firebase trong ứng dụng Web</h4>
            
            <div class="arch-grid">
                <div class="arch-box frontend">
                    <h4>🖥️ Frontend Layer</h4>
                    <ul>
                        <li>HTML / CSS / JavaScript</li>
                        <li>Firebase SDK</li>
                        <li>UI Components</li>
                        <li>Event Handlers</li>
                    </ul>
                </div>
                <div class="arch-box backend">
                    <h4>⚙️ Firebase Services</h4>
                    <ul>
                        <li>Authentication</li>
                        <li>Cloud Firestore</li>
                        <li>Cloud Storage</li>
                        <li>Hosting / CDN</li>
                    </ul>
                </div>
                <div class="arch-box data">
                    <h4>💾 Data Layer</h4>
                    <ul>
                        <li>NoSQL Documents</li>
                        <li>File Storage</li>
                        <li>Security Rules</li>
                        <li>Realtime Sync</li>
                    </ul>
                </div>
            </div>
            
            <div class="flow-diagram" style="margin-top: 24px;">
                <div class="flow-row">
                    <div class="flow-box client">User Browser</div>
                    <span class="flow-arrow">⟷</span>
                    <div class="flow-box server">Firebase SDK</div>
                    <span class="flow-arrow">⟷</span>
                    <div class="flow-box database">Firebase Cloud</div>
                </div>
            </div>
        </div>
    `,

    // Authentication Flow - Step by Step
    authFlow: `
        <div class="diagram-container">
            <h4 class="diagram-title">Luồng xác thực người dùng (Authentication Flow)</h4>
            
            <div class="timeline">
                <div class="timeline-item">
                    <h4>1. User nhập thông tin</h4>
                    <p>Người dùng điền email và password vào form đăng nhập/đăng ký</p>
                </div>
                <div class="timeline-item">
                    <h4>2. Gửi đến Firebase Auth</h4>
                    <p>SDK gọi createUserWithEmailAndPassword() hoặc signInWithEmailAndPassword()</p>
                </div>
                <div class="timeline-item">
                    <h4>3. Firebase xác thực</h4>
                    <p>Server validate email format, check password strength, verify credentials</p>
                </div>
                <div class="timeline-item">
                    <h4>4. Trả về User Credential</h4>
                    <p>Nếu thành công: trả về user object với uid, email, token. Nếu thất bại: throw error</p>
                </div>
                <div class="timeline-item">
                    <h4>5. Lưu session</h4>
                    <p>Firebase tự động lưu session. onAuthStateChanged() theo dõi trạng thái realtime</p>
                </div>
            </div>
            
            <div class="flow-diagram" style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--border-default);">
                <div class="flow-row">
                    <div class="flow-box client">👤 User</div>
                    <span class="flow-arrow">→</span>
                    <div class="flow-box process">📝 Form</div>
                    <span class="flow-arrow">→</span>
                    <div class="flow-box server">🔐 Firebase Auth</div>
                    <span class="flow-arrow">→</span>
                    <div class="flow-box result">✓ Session</div>
                </div>
            </div>
        </div>
    `,

    // Firestore Structure - Visual
    firestoreStructure: `
        <div class="diagram-container">
            <h4 class="diagram-title">Cấu trúc dữ liệu Firestore (NoSQL)</h4>
            
            <div style="background: var(--bg-card); border: 1px solid var(--border-default); border-radius: 8px; padding: 20px; font-family: var(--font-code); font-size: 14px;">
                <div style="color: var(--accent-cyan);">📁 <strong>Database</strong></div>
                <div style="margin-left: 24px; margin-top: 12px;">
                    <div style="color: var(--accent-orange);">📂 <strong>users</strong> <span style="color: var(--text-muted); font-size: 12px;">← Collection</span></div>
                    <div style="margin-left: 24px; margin-top: 8px;">
                        <div style="color: var(--accent-green);">📄 user_abc123 <span style="color: var(--text-muted); font-size: 12px;">← Document</span></div>
                        <div style="margin-left: 24px; color: var(--text-secondary); margin-top: 4px;">
                            <div>├─ name: <span style="color: var(--primary);">"Nguyễn Văn A"</span></div>
                            <div>├─ email: <span style="color: var(--primary);">"a@email.com"</span></div>
                            <div>├─ age: <span style="color: var(--accent-orange);">25</span></div>
                            <div>└─ createdAt: <span style="color: var(--accent-cyan);">Timestamp</span></div>
                        </div>
                    </div>
                    <div style="margin-left: 24px; margin-top: 12px;">
                        <div style="color: var(--accent-green);">📄 user_xyz789</div>
                        <div style="margin-left: 24px; color: var(--text-secondary); margin-top: 4px;">
                            <div>├─ name: <span style="color: var(--primary);">"Trần Thị B"</span></div>
                            <div>└─ email: <span style="color: var(--primary);">"b@email.com"</span></div>
                        </div>
                    </div>
                </div>
                <div style="margin-left: 24px; margin-top: 16px;">
                    <div style="color: var(--accent-orange);">📂 <strong>posts</strong></div>
                    <div style="margin-left: 24px; margin-top: 8px;">
                        <div style="color: var(--accent-green);">📄 post_001</div>
                        <div style="margin-left: 24px; color: var(--text-secondary); margin-top: 4px;">
                            <div>├─ title: <span style="color: var(--primary);">"Hello World"</span></div>
                            <div>├─ authorId: <span style="color: var(--primary);">"user_abc123"</span></div>
                            <div>└─ likes: <span style="color: var(--accent-orange);">42</span></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 16px; padding: 12px; background: rgba(59, 130, 246, 0.08); border-radius: 8px; font-size: 14px; color: var(--text-secondary);">
                <strong style="color: var(--primary);">💡 So sánh với SQL:</strong>
                Collection = Table, Document = Row, Field = Column
            </div>
        </div>
    `,

    // API Request/Response Flow
    apiFlow: `
        <div class="diagram-container">
            <h4 class="diagram-title">Luồng Request / Response trong API</h4>
            
            <div class="flow-diagram">
                <div class="flow-row">
                    <div class="flow-box client" style="min-width: 160px;">
                        <div style="font-size: 12px; opacity: 0.7;">CLIENT</div>
                        <div>Browser / App</div>
                    </div>
                </div>
                
                <span class="flow-arrow down" style="font-size: 24px;">↓</span>
                <div style="font-size: 12px; color: var(--text-muted); margin: 4px 0;">HTTP Request</div>
                
                <div class="flow-row">
                    <div class="flow-box server" style="min-width: 160px;">
                        <div style="font-size: 12px; opacity: 0.7;">SERVER</div>
                        <div>API Endpoint</div>
                    </div>
                </div>
                
                <span class="flow-arrow down" style="font-size: 24px;">↓</span>
                <div style="font-size: 12px; color: var(--text-muted); margin: 4px 0;">Query Data</div>
                
                <div class="flow-row">
                    <div class="flow-box database" style="min-width: 160px;">
                        <div style="font-size: 12px; opacity: 0.7;">DATABASE</div>
                        <div>Data Storage</div>
                    </div>
                </div>
                
                <span class="flow-arrow down" style="font-size: 24px;">↑</span>
                <div style="font-size: 12px; color: var(--text-muted); margin: 4px 0;">JSON Response</div>
                
                <div class="flow-row">
                    <div class="flow-box result" style="min-width: 160px;">
                        <div style="font-size: 12px; opacity: 0.7;">RESULT</div>
                        <div>Display UI</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // HTTP Methods Table
    httpMethods: `
        <div class="diagram-container">
            <h4 class="diagram-title">HTTP Methods - CRUD Operations</h4>
            
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 100px;">Method</th>
                        <th style="width: 100px;">CRUD</th>
                        <th>Mô tả</th>
                        <th>Ví dụ URL</th>
                        <th style="width: 80px;">Body</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><span class="method-badge get">GET</span></td>
                        <td>Read</td>
                        <td>Lấy dữ liệu từ server</td>
                        <td><code>/api/users</code></td>
                        <td>❌</td>
                    </tr>
                    <tr>
                        <td><span class="method-badge post">POST</span></td>
                        <td>Create</td>
                        <td>Tạo dữ liệu mới</td>
                        <td><code>/api/users</code></td>
                        <td>✅</td>
                    </tr>
                    <tr>
                        <td><span class="method-badge put">PUT</span></td>
                        <td>Update</td>
                        <td>Cập nhật toàn bộ dữ liệu</td>
                        <td><code>/api/users/123</code></td>
                        <td>✅</td>
                    </tr>
                    <tr>
                        <td><span class="method-badge put">PATCH</span></td>
                        <td>Update</td>
                        <td>Cập nhật một phần dữ liệu</td>
                        <td><code>/api/users/123</code></td>
                        <td>✅</td>
                    </tr>
                    <tr>
                        <td><span class="method-badge delete">DELETE</span></td>
                        <td>Delete</td>
                        <td>Xóa dữ liệu</td>
                        <td><code>/api/users/123</code></td>
                        <td>❌</td>
                    </tr>
                </tbody>
            </table>
            
            <div style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                <div style="padding: 12px; background: var(--bg-card); border-radius: 8px; border: 1px solid var(--border-default);">
                    <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 4px;">Status Code thành công</div>
                    <div style="font-size: 14px;"><span style="color: var(--accent-green);">200</span> OK · <span style="color: var(--accent-green);">201</span> Created · <span style="color: var(--accent-green);">204</span> No Content</div>
                </div>
                <div style="padding: 12px; background: var(--bg-card); border-radius: 8px; border: 1px solid var(--border-default);">
                    <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 4px;">Status Code lỗi</div>
                    <div style="font-size: 14px;"><span style="color: var(--accent-orange);">400</span> Bad Request · <span style="color: var(--accent-orange);">401</span> Unauthorized · <span style="color: var(--accent-red);">500</span> Server Error</div>
                </div>
            </div>
        </div>
    `,

    // Fetch Flow with async/await
    fetchFlow: `
        <div class="diagram-container">
            <h4 class="diagram-title">Async/Await Flow với fetch()</h4>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div>
                    <div style="font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 12px;">📝 Cú pháp cơ bản</div>
                    <div style="background: var(--bg-code); padding: 16px; border-radius: 8px; font-family: var(--font-code); font-size: 13px; line-height: 1.6;">
                        <div style="color: var(--accent-cyan);">async function</div>
                        <div><span style="color: var(--accent-orange);">getData</span>() {</div>
                        <div style="margin-left: 16px;"><span style="color: var(--accent-cyan);">const</span> response = <span style="color: var(--accent-orange);">await</span> <span style="color: var(--primary);">fetch</span>(url);</div>
                        <div style="margin-left: 16px;"><span style="color: var(--accent-cyan);">const</span> data = <span style="color: var(--accent-orange);">await</span> response.<span style="color: var(--primary);">json</span>();</div>
                        <div style="margin-left: 16px;"><span style="color: var(--accent-cyan);">return</span> data;</div>
                        <div>}</div>
                    </div>
                </div>
                
                <div>
                    <div style="font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 12px;">⚡ Execution Flow</div>
                    <div class="timeline" style="padding-left: 24px;">
                        <div class="timeline-item" style="padding-bottom: 12px;">
                            <h4 style="font-size: 13px;">1. Gọi fetch(url)</h4>
                            <p style="font-size: 12px;">Gửi HTTP request, trả về Promise</p>
                        </div>
                        <div class="timeline-item" style="padding-bottom: 12px;">
                            <h4 style="font-size: 13px;">2. await response</h4>
                            <p style="font-size: 12px;">Chờ server phản hồi</p>
                        </div>
                        <div class="timeline-item" style="padding-bottom: 12px;">
                            <h4 style="font-size: 13px;">3. response.json()</h4>
                            <p style="font-size: 12px;">Parse body thành JavaScript object</p>
                        </div>
                        <div class="timeline-item" style="padding-bottom: 0;">
                            <h4 style="font-size: 13px;">4. Return data</h4>
                            <p style="font-size: 12px;">Trả về dữ liệu để sử dụng</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // Chatbot Flow - AI
    chatbotFlow: `
        <div class="diagram-container">
            <h4 class="diagram-title">Luồng hoạt động Chatbot AI</h4>
            
            <div style="display: flex; justify-content: space-between; align-items: stretch; gap: 16px; flex-wrap: wrap;">
                <!-- Left: Flow -->
                <div style="flex: 1; min-width: 280px;">
                    <div class="flow-diagram">
                        <div class="flow-box client" style="width: 100%;">
                            <strong>1. User Input</strong>
                            <div style="font-size: 12px; opacity: 0.8;">Nhập câu hỏi vào chat box</div>
                        </div>
                        <span class="flow-arrow down">↓</span>
                        <div class="flow-box process" style="width: 100%;">
                            <strong>2. JavaScript</strong>
                            <div style="font-size: 12px; opacity: 0.8;">Xử lý input, tạo request body</div>
                        </div>
                        <span class="flow-arrow down">↓</span>
                        <div class="flow-box server" style="width: 100%;">
                            <strong>3. Gemini API</strong>
                            <div style="font-size: 12px; opacity: 0.8;">POST request với prompt</div>
                        </div>
                        <span class="flow-arrow down">↓</span>
                        <div class="flow-box database" style="width: 100%;">
                            <strong>4. AI Processing</strong>
                            <div style="font-size: 12px; opacity: 0.8;">Model xử lý và generate text</div>
                        </div>
                        <span class="flow-arrow down">↓</span>
                        <div class="flow-box result" style="width: 100%;">
                            <strong>5. Display Response</strong>
                            <div style="font-size: 12px; opacity: 0.8;">Hiển thị câu trả lời trong UI</div>
                        </div>
                    </div>
                </div>
                
                <!-- Right: Context -->
                <div style="flex: 1; min-width: 280px; background: var(--bg-card); border: 1px solid var(--border-default); border-radius: 8px; padding: 16px;">
                    <div style="font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 12px;">🧠 Conversation Context</div>
                    
                    <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 16px;">
                        Để chatbot "nhớ" được cuộc hội thoại, cần gửi <strong style="color: var(--text-primary);">toàn bộ history</strong> trong mỗi request:
                    </div>
                    
                    <div style="background: var(--bg-code); padding: 12px; border-radius: 6px; font-family: var(--font-code); font-size: 12px;">
                        <div style="color: var(--text-muted);">// Request body</div>
                        <div>{</div>
                        <div style="margin-left: 12px;"><span style="color: var(--accent-cyan);">contents</span>: [</div>
                        <div style="margin-left: 24px;">{ <span style="color: var(--accent-orange);">role</span>: <span style="color: var(--accent-green);">"user"</span>, <span style="color: var(--accent-orange);">text</span>: <span style="color: var(--accent-green);">"Hi"</span> },</div>
                        <div style="margin-left: 24px;">{ <span style="color: var(--accent-orange);">role</span>: <span style="color: var(--accent-green);">"model"</span>, <span style="color: var(--accent-orange);">text</span>: <span style="color: var(--accent-green);">"Hello!"</span> },</div>
                        <div style="margin-left: 24px;">{ <span style="color: var(--accent-orange);">role</span>: <span style="color: var(--accent-green);">"user"</span>, <span style="color: var(--accent-orange);">text</span>: <span style="color: var(--accent-green);">"Tên tôi là An"</span> },</div>
                        <div style="margin-left: 24px;"><span style="color: var(--text-muted);">// AI sẽ nhớ tên là An</span></div>
                        <div style="margin-left: 12px;">]</div>
                        <div>}</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // Full Stack Architecture
    fullStackArchitecture: `
        <div class="diagram-container">
            <h4 class="diagram-title">Kiến trúc dự án Chatbot hoàn chỉnh</h4>
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px;">
                <div class="arch-box frontend">
                    <h4>📱 Presentation</h4>
                    <ul>
                        <li>HTML Structure</li>
                        <li>CSS Styling</li>
                        <li>JavaScript Logic</li>
                        <li>Chat UI Components</li>
                    </ul>
                </div>
                <div class="arch-box backend">
                    <h4>🔌 API Layer</h4>
                    <ul>
                        <li>Firebase Auth</li>
                        <li>Gemini AI API</li>
                        <li>Firestore SDK</li>
                        <li>Error Handling</li>
                    </ul>
                </div>
                <div class="arch-box data">
                    <h4>💾 Data Layer</h4>
                    <ul>
                        <li>User Profiles</li>
                        <li>Chat Sessions</li>
                        <li>Message History</li>
                        <li>Security Rules</li>
                    </ul>
                </div>
            </div>
            
            <div style="background: var(--bg-card); border: 1px solid var(--border-default); border-radius: 8px; padding: 16px;">
                <div style="font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 12px;">📦 Tech Stack</div>
                <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                    <span class="badge badge-blue">HTML5</span>
                    <span class="badge badge-blue">CSS3</span>
                    <span class="badge badge-orange">JavaScript ES6+</span>
                    <span class="badge badge-orange">Firebase v9</span>
                    <span class="badge badge-green">Gemini API</span>
                    <span class="badge badge-green">Cloud Firestore</span>
                </div>
            </div>
        </div>
    `,

    // Security Rules Visual
    securityRulesVisual: `
        <div class="diagram-container">
            <h4 class="diagram-title">Firebase Security Rules - Visual Guide</h4>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
                <div style="background: rgba(239, 68, 68, 0.08); border: 1px solid var(--accent-red); border-radius: 8px; padding: 16px;">
                    <div style="font-size: 14px; font-weight: 600; color: var(--accent-red); margin-bottom: 8px;">❌ Test Mode (Không an toàn)</div>
                    <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px;">Ai cũng đọc/ghi được - chỉ để học tập</div>
                    <div style="background: var(--bg-code); padding: 12px; border-radius: 6px; font-family: var(--font-code); font-size: 12px;">
                        <div style="color: var(--text-muted);">// KHÔNG dùng cho production!</div>
                        <div>allow read, write: <span style="color: var(--accent-orange);">if true</span>;</div>
                    </div>
                </div>
                
                <div style="background: rgba(34, 197, 94, 0.08); border: 1px solid var(--accent-green); border-radius: 8px; padding: 16px;">
                    <div style="font-size: 14px; font-weight: 600; color: var(--accent-green); margin-bottom: 8px;">✓ Production Mode (An toàn)</div>
                    <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px;">Chỉ owner mới truy cập được dữ liệu của mình</div>
                    <div style="background: var(--bg-code); padding: 12px; border-radius: 6px; font-family: var(--font-code); font-size: 12px;">
                        <div>allow read, write:</div>
                        <div style="margin-left: 12px;"><span style="color: var(--accent-orange);">if</span> request.auth != <span style="color: var(--accent-cyan);">null</span></div>
                        <div style="margin-left: 12px;">&& request.auth.uid == userId;</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 16px; padding: 12px; background: var(--bg-card); border: 1px solid var(--border-default); border-radius: 8px;">
                <div style="font-size: 13px; color: var(--text-secondary);">
                    <strong style="color: var(--primary);">🔑 Key concepts:</strong>
                    <code style="margin: 0 4px;">request.auth</code> = thông tin user đang đăng nhập |
                    <code style="margin: 0 4px;">request.auth.uid</code> = User ID |
                    <code style="margin: 0 4px;">resource.data</code> = dữ liệu hiện tại trong database
                </div>
            </div>
        </div>
    `,

    // CRUD Architecture
    crudArchitecture: `
        <div class="diagram-container">
            <h4 class="diagram-title">CRUD Operations Flow với Firebase Firestore</h4>
            
            <div class="flow-diagram" style="margin-bottom: 24px;">
                <div class="flow-row" style="flex-wrap: wrap; justify-content: center; gap: 15px;">
                    <div class="flow-box" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; min-width: 140px;">
                        <strong>➕ CREATE</strong><br>
                        <small>addDoc()</small>
                    </div>
                    <div class="flow-box" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; min-width: 140px;">
                        <strong>📖 READ</strong><br>
                        <small>getDocs() / onSnapshot()</small>
                    </div>
                    <div class="flow-box" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; min-width: 140px;">
                        <strong>✏️ UPDATE</strong><br>
                        <small>updateDoc()</small>
                    </div>
                    <div class="flow-box" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; min-width: 140px;">
                        <strong>🗑️ DELETE</strong><br>
                        <small>deleteDoc()</small>
                    </div>
                </div>
            </div>

            <div class="arch-grid" style="grid-template-columns: repeat(3, 1fr);">
                <div class="arch-box frontend" style="border-left: 4px solid #3b82f6;">
                    <h4>🖥️ UI Layer</h4>
                    <ul>
                        <li>Form inputs (Add/Edit)</li>
                        <li>Table / Cards display</li>
                        <li>Search & Filter bar</li>
                        <li>Pagination controls</li>
                        <li>Modal dialogs</li>
                    </ul>
                </div>
                <div class="arch-box backend" style="border-left: 4px solid #10b981;">
                    <h4>⚙️ Logic Layer</h4>
                    <ul>
                        <li>Form validation</li>
                        <li>CRUD functions</li>
                        <li>Filter & Sort logic</li>
                        <li>Search algorithms</li>
                        <li>Error handling</li>
                    </ul>
                </div>
                <div class="arch-box data" style="border-left: 4px solid #f59e0b;">
                    <h4>💾 Data Layer</h4>
                    <ul>
                        <li>Firestore queries</li>
                        <li>where() conditions</li>
                        <li>orderBy() sorting</li>
                        <li>limit() & startAfter()</li>
                        <li>Realtime listeners</li>
                    </ul>
                </div>
            </div>

            <div style="margin-top: 20px; padding: 16px; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 12px; border: 1px solid #bae6fd;">
                <h4 style="color: #0369a1; margin-bottom: 12px;">📋 Query Methods chính:</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px;">
                    <div style="background: white; padding: 10px; border-radius: 8px;">
                        <code style="color: #059669;">where('field', '==', value)</code><br>
                        <small style="color: #6b7280;">Lọc theo điều kiện</small>
                    </div>
                    <div style="background: white; padding: 10px; border-radius: 8px;">
                        <code style="color: #2563eb;">orderBy('field', 'asc/desc')</code><br>
                        <small style="color: #6b7280;">Sắp xếp</small>
                    </div>
                    <div style="background: white; padding: 10px; border-radius: 8px;">
                        <code style="color: #d97706;">limit(n)</code><br>
                        <small style="color: #6b7280;">Giới hạn số kết quả</small>
                    </div>
                    <div style="background: white; padding: 10px; border-radius: 8px;">
                        <code style="color: #dc2626;">startAfter(doc)</code><br>
                        <small style="color: #6b7280;">Pagination cursor</small>
                    </div>
                </div>
            </div>
        </div>
    `,

    // Git Workflow
    gitWorkflow: `
        <div class="diagram-container">
            <h4 class="diagram-title">Git Workflow - Luồng làm việc cơ bản</h4>
            
            <div class="flow-diagram">
                <div class="flow-row" style="flex-wrap: nowrap; overflow-x: auto; padding: 10px 0;">
                    <div class="flow-box client" style="min-width: 120px;">
                        <div style="font-size: 20px; margin-bottom: 4px;">📝</div>
                        <strong>Working Dir</strong>
                        <div style="font-size: 11px; opacity: 0.8; margin-top: 4px;">Thư mục code</div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: center; color: var(--text-muted);">
                        <span style="font-size: 12px;">git add</span>
                        <span class="flow-arrow">→</span>
                    </div>
                    <div class="flow-box process" style="min-width: 120px;">
                        <div style="font-size: 20px; margin-bottom: 4px;">📦</div>
                        <strong>Staging</strong>
                        <div style="font-size: 11px; opacity: 0.8; margin-top: 4px;">Chuẩn bị commit</div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: center; color: var(--text-muted);">
                        <span style="font-size: 12px;">git commit</span>
                        <span class="flow-arrow">→</span>
                    </div>
                    <div class="flow-box server" style="min-width: 120px;">
                        <div style="font-size: 20px; margin-bottom: 4px;">💾</div>
                        <strong>Local Repo</strong>
                        <div style="font-size: 11px; opacity: 0.8; margin-top: 4px;">Git trên máy</div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: center; color: var(--text-muted);">
                        <span style="font-size: 12px;">git push</span>
                        <span class="flow-arrow">→</span>
                    </div>
                    <div class="flow-box database" style="min-width: 120px;">
                        <div style="font-size: 20px; margin-bottom: 4px;">☁️</div>
                        <strong>GitHub</strong>
                        <div style="font-size: 11px; opacity: 0.8; margin-top: 4px;">Remote repo</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 20px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                <div style="padding: 12px; background: var(--bg-card); border-radius: 8px; border: 1px solid var(--border-default);">
                    <div style="font-size: 13px; font-weight: 600; color: var(--text-primary); margin-bottom: 8px;">📤 Upload (Push)</div>
                    <div style="font-size: 12px; color: var(--text-secondary);">
                        Working Dir → Staging → Local → <strong style="color: var(--primary);">GitHub</strong>
                    </div>
                </div>
                <div style="padding: 12px; background: var(--bg-card); border-radius: 8px; border: 1px solid var(--border-default);">
                    <div style="font-size: 13px; font-weight: 600; color: var(--text-primary); margin-bottom: 8px;">📥 Download (Pull/Clone)</div>
                    <div style="font-size: 12px; color: var(--text-secondary);">
                        <strong style="color: var(--accent-green);">GitHub</strong> → Local → Working Dir
                    </div>
                </div>
            </div>
        </div>
    `,

    // Git Commands Table
    gitCommandsTable: `
        <div class="diagram-container">
            <h4 class="diagram-title">Bảng lệnh Git thường dùng</h4>
            
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 180px;">Lệnh</th>
                        <th style="width: 100px;">Loại</th>
                        <th>Mô tả</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code style="color: var(--primary);">git init</code></td>
                        <td><span class="method-badge post">Setup</span></td>
                        <td>Khởi tạo Git trong thư mục hiện tại</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git clone [url]</code></td>
                        <td><span class="method-badge get">Download</span></td>
                        <td>Tải repository từ GitHub về máy</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git status</code></td>
                        <td><span class="method-badge get">Info</span></td>
                        <td>Xem trạng thái: file nào đã thay đổi, đã add...</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git add .</code></td>
                        <td><span class="method-badge post">Stage</span></td>
                        <td>Thêm tất cả file thay đổi vào staging area</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git add [file]</code></td>
                        <td><span class="method-badge post">Stage</span></td>
                        <td>Thêm file cụ thể vào staging area</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git commit -m "msg"</code></td>
                        <td><span class="method-badge put">Save</span></td>
                        <td>Lưu snapshot với message mô tả thay đổi</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git push</code></td>
                        <td><span class="method-badge post">Upload</span></td>
                        <td>Đẩy commits lên GitHub (remote)</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git pull</code></td>
                        <td><span class="method-badge get">Download</span></td>
                        <td>Kéo code mới nhất từ GitHub về</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git log --oneline</code></td>
                        <td><span class="method-badge get">Info</span></td>
                        <td>Xem lịch sử commit (ngắn gọn)</td>
                    </tr>
                    <tr>
                        <td><code style="color: var(--primary);">git diff</code></td>
                        <td><span class="method-badge get">Info</span></td>
                        <td>Xem chi tiết những thay đổi trong file</td>
                    </tr>
                </tbody>
            </table>
            
            <div style="margin-top: 16px; padding: 12px; background: rgba(56, 189, 248, 0.08); border-radius: 8px; font-size: 13px; color: var(--text-secondary);">
                <strong style="color: var(--primary);">💡 Pro tip:</strong> 
                Dùng <code>git commit -am "message"</code> để gộp add + commit (chỉ với file đã tracked).
            </div>
        </div>
    `
};

// Export
window.Diagrams = Diagrams;
