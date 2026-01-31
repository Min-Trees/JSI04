// ===================================
// Firebase Service - Quản lý kết nối Firebase
// ===================================

class FirebaseService {
    constructor() {
        this.app = null;
        this.auth = null;
        this.db = null;
        this.initialized = false;
        this.demoMode = false;
    }

    // ==================== Khởi tạo Firebase ====================
    init() {
        try {
            if (!isFirebaseConfigured()) {
                console.warn('⚠️ Firebase chưa được cấu hình, chạy ở Demo Mode');
                this.demoMode = true;
                this.initialized = true;
                return true;
            }

            // Initialize Firebase
            this.app = firebase.initializeApp(CONFIG.firebase);
            this.auth = firebase.auth();
            this.db = firebase.firestore();

            // Enable offline persistence
            this.db.enablePersistence().catch(err => {
                if (err.code === 'failed-precondition') {
                    console.warn('Multiple tabs open, persistence only enabled in one tab');
                } else if (err.code === 'unimplemented') {
                    console.warn('Browser does not support persistence');
                }
            });

            this.initialized = true;
            console.log('✅ Firebase initialized successfully');
            return true;
        } catch (error) {
            console.error('❌ Firebase initialization failed:', error);
            this.demoMode = true;
            this.initialized = true;
            return false;
        }
    }

    // ==================== Authentication ====================
    
    // Đăng ký tài khoản mới
    async register(email, password, displayName) {
        if (this.demoMode) {
            return this.demoRegister(email, password, displayName);
        }

        try {
            const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
            
            // Cập nhật display name
            await userCredential.user.updateProfile({ displayName });
            
            // Tạo document user trong Firestore
            await this.db.collection('users').doc(userCredential.user.uid).set({
                email,
                displayName,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                settings: {
                    theme: 'dark'
                }
            });

            return { success: true, user: userCredential.user };
        } catch (error) {
            return { success: false, error: this.getAuthErrorMessage(error.code) };
        }
    }

    // Đăng nhập
    async login(email, password) {
        if (this.demoMode) {
            return this.demoLogin(email, password);
        }

        try {
            const userCredential = await this.auth.signInWithEmailAndPassword(email, password);
            return { success: true, user: userCredential.user };
        } catch (error) {
            return { success: false, error: this.getAuthErrorMessage(error.code) };
        }
    }

    // Đăng xuất
    async logout() {
        if (this.demoMode) {
            localStorage.removeItem('demoUser');
            return { success: true };
        }

        try {
            await this.auth.signOut();
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Theo dõi trạng thái đăng nhập
    onAuthStateChanged(callback) {
        if (this.demoMode) {
            const demoUser = localStorage.getItem('demoUser');
            callback(demoUser ? JSON.parse(demoUser) : null);
            return () => {}; // Unsubscribe function
        }

        return this.auth.onAuthStateChanged(callback);
    }

    // Lấy user hiện tại
    getCurrentUser() {
        if (this.demoMode) {
            const demoUser = localStorage.getItem('demoUser');
            return demoUser ? JSON.parse(demoUser) : null;
        }
        return this.auth.currentUser;
    }

    // ==================== Demo Mode Auth ====================
    
    demoRegister(email, password, displayName) {
        const demoUser = {
            uid: 'demo_' + Date.now(),
            email,
            displayName,
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('demoUser', JSON.stringify(demoUser));
        return { success: true, user: demoUser };
    }

    demoLogin(email, password) {
        // Cho phép login với bất kỳ email/password nào trong demo mode
        const demoUser = {
            uid: 'demo_' + Date.now(),
            email,
            displayName: email.split('@')[0],
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('demoUser', JSON.stringify(demoUser));
        return { success: true, user: demoUser };
    }

    // ==================== Firestore CRUD ====================

    // CREATE - Thêm document mới
    async addDocument(collectionName, data, userId = null) {
        if (this.demoMode) {
            return this.demoAddDocument(collectionName, data, userId);
        }

        try {
            const docRef = await this.db.collection(collectionName).add({
                ...data,
                userId: userId || this.auth.currentUser?.uid,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // READ - Lấy tất cả documents của user
    async getDocuments(collectionName, userId = null) {
        if (this.demoMode) {
            return this.demoGetDocuments(collectionName, userId);
        }

        try {
            const uid = userId || this.auth.currentUser?.uid;
            // Không dùng orderBy để tránh lỗi composite index
            const snapshot = await this.db.collection(collectionName)
                .where('userId', '==', uid)
                .get();

            const documents = [];
            snapshot.forEach(doc => {
                documents.push({ id: doc.id, ...doc.data() });
            });
            
            // Sắp xếp phía client (mới nhất trước)
            documents.sort((a, b) => {
                const timeA = a.createdAt?.toMillis?.() || new Date(a.createdAt).getTime() || 0;
                const timeB = b.createdAt?.toMillis?.() || new Date(b.createdAt).getTime() || 0;
                return timeB - timeA;
            });

            return { success: true, data: documents };
        } catch (error) {
            console.error('getDocuments error:', error);
            return { success: false, error: error.message };
        }
    }

    // READ - Lấy document theo ID
    async getDocument(collectionName, docId) {
        if (this.demoMode) {
            return this.demoGetDocument(collectionName, docId);
        }

        try {
            const doc = await this.db.collection(collectionName).doc(docId).get();
            if (doc.exists) {
                return { success: true, data: { id: doc.id, ...doc.data() } };
            }
            return { success: false, error: 'Document not found' };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // UPDATE - Cập nhật document
    async updateDocument(collectionName, docId, data) {
        if (this.demoMode) {
            return this.demoUpdateDocument(collectionName, docId, data);
        }

        try {
            await this.db.collection(collectionName).doc(docId).update({
                ...data,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // DELETE - Xóa document
    async deleteDocument(collectionName, docId) {
        if (this.demoMode) {
            return this.demoDeleteDocument(collectionName, docId);
        }

        try {
            await this.db.collection(collectionName).doc(docId).delete();
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // REALTIME - Lắng nghe thay đổi realtime
    subscribeToCollection(collectionName, userId, callback) {
        if (this.demoMode) {
            // Trong demo mode, gọi callback với data từ localStorage
            const data = this.getDemoData(collectionName, userId);
            callback(data);
            return () => {}; // Unsubscribe function
        }

        // Không dùng orderBy để tránh phải tạo composite index
        // Sắp xếp phía client thay vì Firestore
        return this.db.collection(collectionName)
            .where('userId', '==', userId)
            .onSnapshot(snapshot => {
                const documents = [];
                snapshot.forEach(doc => {
                    documents.push({ id: doc.id, ...doc.data() });
                });
                // Sắp xếp theo createdAt giảm dần (mới nhất trước)
                documents.sort((a, b) => {
                    const timeA = a.createdAt?.toMillis?.() || new Date(a.createdAt).getTime() || 0;
                    const timeB = b.createdAt?.toMillis?.() || new Date(b.createdAt).getTime() || 0;
                    return timeB - timeA;
                });
                callback(documents);
            }, error => {
                console.error('Realtime subscription error:', error);
                // Fallback: gọi callback với mảng rỗng để UI không bị treo
                callback([]);
            });
    }

    // ==================== Demo Mode CRUD ====================

    getDemoStorageKey(collectionName, userId) {
        return `demo_${collectionName}_${userId || 'default'}`;
    }

    getDemoData(collectionName, userId) {
        const key = this.getDemoStorageKey(collectionName, userId);
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }

    setDemoData(collectionName, userId, data) {
        const key = this.getDemoStorageKey(collectionName, userId);
        localStorage.setItem(key, JSON.stringify(data));
    }

    demoAddDocument(collectionName, data, userId) {
        const documents = this.getDemoData(collectionName, userId);
        const newDoc = {
            id: 'demo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            ...data,
            userId,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        documents.unshift(newDoc);
        this.setDemoData(collectionName, userId, documents);
        return { success: true, id: newDoc.id };
    }

    demoGetDocuments(collectionName, userId) {
        const documents = this.getDemoData(collectionName, userId);
        return { success: true, data: documents };
    }

    demoGetDocument(collectionName, docId) {
        const user = this.getCurrentUser();
        const documents = this.getDemoData(collectionName, user?.uid);
        const doc = documents.find(d => d.id === docId);
        if (doc) {
            return { success: true, data: doc };
        }
        return { success: false, error: 'Document not found' };
    }

    demoUpdateDocument(collectionName, docId, data) {
        const user = this.getCurrentUser();
        const documents = this.getDemoData(collectionName, user?.uid);
        const index = documents.findIndex(d => d.id === docId);
        if (index !== -1) {
            documents[index] = {
                ...documents[index],
                ...data,
                updatedAt: new Date().toISOString()
            };
            this.setDemoData(collectionName, user?.uid, documents);
            return { success: true };
        }
        return { success: false, error: 'Document not found' };
    }

    demoDeleteDocument(collectionName, docId) {
        const user = this.getCurrentUser();
        let documents = this.getDemoData(collectionName, user?.uid);
        documents = documents.filter(d => d.id !== docId);
        this.setDemoData(collectionName, user?.uid, documents);
        return { success: true };
    }

    // ==================== Helper Methods ====================

    getAuthErrorMessage(errorCode) {
        const messages = {
            'auth/email-already-in-use': 'Email này đã được sử dụng',
            'auth/invalid-email': 'Email không hợp lệ',
            'auth/operation-not-allowed': 'Đăng nhập bằng email chưa được bật',
            'auth/weak-password': 'Mật khẩu quá yếu (tối thiểu 6 ký tự)',
            'auth/user-disabled': 'Tài khoản đã bị vô hiệu hóa',
            'auth/user-not-found': 'Không tìm thấy tài khoản với email này',
            'auth/wrong-password': 'Mật khẩu không chính xác',
            'auth/too-many-requests': 'Quá nhiều lần thử, vui lòng thử lại sau',
            'auth/network-request-failed': 'Lỗi kết nối mạng'
        };
        return messages[errorCode] || 'Đã xảy ra lỗi, vui lòng thử lại';
    }
}

// Create singleton instance
const firebaseService = new FirebaseService();
window.firebaseService = firebaseService;
