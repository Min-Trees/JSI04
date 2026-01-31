// CRUD Lesson Content - Separated for maintainability
const lessonCRUD = {
    number: 'Buổi 4',
    title: 'CRUD & Data Management với Firebase',
    sections: [
        {
            id: 'crud-overview',
            title: '🎯 Mục tiêu buổi học',
            type: 'objectives',
            content: [
                'Hiểu và thực hiện đầy đủ CRUD với Firebase Firestore',
                'Tạo form thêm/sửa dữ liệu với validation',
                'Hiển thị dữ liệu dạng bảng và cards',
                'Filter dữ liệu theo nhiều điều kiện',
                'Sort dữ liệu tăng/giảm dần',
                'Tìm kiếm dữ liệu realtime',
                'Pagination (phân trang) cho dữ liệu lớn',
                'Xây dựng ứng dụng quản lý sản phẩm hoàn chỉnh'
            ]
        },
        {
            id: 'crud-intro',
            title: '📖 Tổng quan CRUD Operations',
            type: 'theory',
            subtitle: 'CRUD là gì?',
            content: `<strong>CRUD</strong> là viết tắt của 4 thao tác cơ bản khi làm việc với dữ liệu:

<strong>C - Create:</strong> Tạo mới dữ liệu
<strong>R - Read:</strong> Đọc/Hiển thị dữ liệu
<strong>U - Update:</strong> Cập nhật dữ liệu
<strong>D - Delete:</strong> Xóa dữ liệu

<strong>🎯 Trong buổi học này, chúng ta sẽ xây dựng:</strong>
• Form nhập liệu với validation
• Bảng hiển thị dữ liệu đẹp
• Các nút Edit, Delete cho từng item
• Modal/popup để sửa dữ liệu
• Filter theo category, status
• Sort theo giá, tên, ngày
• Search realtime
• Pagination

<strong>📦 Cấu trúc dữ liệu mẫu (Products):</strong>
<pre>
products (collection)
  ├── product1 (document)
  │     ├── name: "iPhone 15"
  │     ├── price: 25000000
  │     ├── category: "phone"
  │     ├── inStock: true
  │     ├── description: "..."
  │     └── createdAt: timestamp
  └── product2 (document)
        └── ...
</pre>`
        },
        {
            id: 'crud-structure',
            title: '',
            type: 'diagram',
            diagramKey: 'crudArchitecture'
        },
        {
            id: 'crud-html-setup',
            title: '🏗️ Cấu trúc HTML cơ bản',
            type: 'theory',
            subtitle: 'Setup HTML cho CRUD App',
            content: `Trước tiên, chúng ta cần tạo cấu trúc HTML với các thành phần:
• Form thêm/sửa sản phẩm
• Bảng hiển thị sản phẩm
• Thanh tìm kiếm và filter
• Modal cho việc edit`
        },
        {
            id: 'crud-html-code',
            title: '',
            type: 'code',
            language: 'html',
            code: `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Manager - CRUD Firebase</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, sans-serif;
            background: #f5f7fa;
            padding: 20px;
        }
        .container { max-width: 1200px; margin: 0 auto; }
        h1 { text-align: center; color: #2563eb; margin-bottom: 30px; }
        
        /* Form Styles */
        .form-section {
            background: white;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            margin-bottom: 30px;
        }
        .form-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }
        .form-group { display: flex; flex-direction: column; }
        .form-group label { font-weight: 600; margin-bottom: 5px; color: #374151; }
        .form-group input, .form-group select, .form-group textarea {
            padding: 10px 12px;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
            font-size: 14px;
        }
        .form-group input:focus { outline: none; border-color: #2563eb; }
        
        /* Button Styles */
        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }
        .btn-primary { background: #2563eb; color: white; }
        .btn-primary:hover { background: #1d4ed8; }
        .btn-danger { background: #ef4444; color: white; }
        .btn-success { background: #10b981; color: white; }
        
        /* Toolbar */
        .toolbar {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-bottom: 20px;
            padding: 20px;
            background: white;
            border-radius: 12px;
        }
        .search-box { flex: 1; min-width: 250px; }
        .search-box input {
            width: 100%;
            padding: 10px 15px;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
        }
        
        /* Table */
        .table-section {
            background: white;
            border-radius: 12px;
            overflow: hidden;
        }
        table { width: 100%; border-collapse: collapse; }
        thead { background: #2563eb; color: white; }
        th, td { padding: 15px; text-align: left; }
        td { border-bottom: 1px solid #e5e7eb; }
        tr:hover { background: #f9fafb; }
        
        /* Status Badge */
        .status-badge {
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
        }
        .status-instock { background: #d1fae5; color: #059669; }
        .status-outstock { background: #fee2e2; color: #dc2626; }
        
        /* Modal */
        .modal {
            display: none;
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(0,0,0,0.5);
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .modal.show { display: flex; }
        .modal-content {
            background: white;
            padding: 30px;
            border-radius: 12px;
            width: 90%;
            max-width: 500px;
        }
        
        /* Pagination */
        .pagination {
            display: flex;
            justify-content: center;
            gap: 10px;
            padding: 20px;
        }
        .pagination button {
            padding: 8px 16px;
            border: 2px solid #e5e7eb;
            background: white;
            border-radius: 8px;
            cursor: pointer;
        }
        .pagination button.active {
            background: #2563eb;
            color: white;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📦 Product Manager</h1>

        <!-- Form Section -->
        <div class="form-section">
            <h2>➕ Thêm sản phẩm mới</h2>
            <form id="productForm">
                <div class="form-grid">
                    <div class="form-group">
                        <label for="name">Tên sản phẩm *</label>
                        <input type="text" id="name" required>
                    </div>
                    <div class="form-group">
                        <label for="price">Giá (VNĐ) *</label>
                        <input type="number" id="price" min="0" required>
                    </div>
                    <div class="form-group">
                        <label for="category">Danh mục</label>
                        <select id="category">
                            <option value="phone">Điện thoại</option>
                            <option value="laptop">Laptop</option>
                            <option value="tablet">Tablet</option>
                            <option value="accessory">Phụ kiện</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="inStock">Tình trạng</label>
                        <select id="inStock">
                            <option value="true">Còn hàng</option>
                            <option value="false">Hết hàng</option>
                        </select>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="margin-top: 15px;">
                    ➕ Thêm sản phẩm
                </button>
            </form>
        </div>

        <!-- Toolbar -->
        <div class="toolbar">
            <div class="search-box">
                <input type="text" id="searchInput" placeholder="🔍 Tìm kiếm...">
            </div>
            <select id="filterCategory">
                <option value="">Tất cả danh mục</option>
                <option value="phone">Điện thoại</option>
                <option value="laptop">Laptop</option>
            </select>
            <select id="sortBy">
                <option value="createdAt-desc">Mới nhất</option>
                <option value="price-asc">Giá tăng dần</option>
                <option value="price-desc">Giá giảm dần</option>
            </select>
        </div>

        <!-- Table -->
        <div class="table-section">
            <table>
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Tên sản phẩm</th>
                        <th>Giá</th>
                        <th>Danh mục</th>
                        <th>Trạng thái</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody id="productTableBody"></tbody>
            </table>
            <div class="pagination" id="pagination"></div>
        </div>
    </div>

    <!-- Edit Modal -->
    <div class="modal" id="editModal">
        <div class="modal-content">
            <h3>✏️ Sửa sản phẩm</h3>
            <form id="editForm">
                <input type="hidden" id="editId">
                <!-- Similar fields as add form -->
                <button type="submit" class="btn btn-success">💾 Lưu</button>
                <button type="button" class="btn" onclick="closeModal()">Hủy</button>
            </form>
        </div>
    </div>

    <script type="module" src="app.js"></script>
</body>
</html>`
        },
        {
            id: 'crud-create',
            title: '➕ CREATE - Thêm dữ liệu mới',
            type: 'theory',
            subtitle: 'Tạo document với validation',
            content: `<strong>Quy trình thêm dữ liệu:</strong>
1. User điền form
2. Validate dữ liệu (client-side)
3. Gọi Firebase addDoc()
4. Hiển thị thông báo thành công/lỗi
5. Reset form & refresh table

<strong>📋 Validation cần kiểm tra:</strong>
• Required fields không được trống
• Price phải là số dương
• Text không chứa ký tự nguy hiểm
• Giới hạn độ dài ký tự`
        },
        {
            id: 'crud-create-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `// ==================== FORM VALIDATION ====================
function validateProduct(data) {
    const errors = {};
    
    // Validate name
    if (!data.name || data.name.trim() === '') {
        errors.name = 'Tên sản phẩm không được trống';
    } else if (data.name.length < 3) {
        errors.name = 'Tên phải có ít nhất 3 ký tự';
    }
    
    // Validate price
    if (!data.price || isNaN(data.price) || data.price < 0) {
        errors.price = 'Giá không hợp lệ';
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// ==================== CREATE PRODUCT ====================
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

async function createProduct(productData) {
    // 1. Validate
    const validation = validateProduct(productData);
    if (!validation.isValid) {
        showValidationErrors(validation.errors);
        return false;
    }
    
    try {
        // 2. Prepare data
        const newProduct = {
            name: productData.name.trim(),
            price: Number(productData.price),
            category: productData.category,
            inStock: productData.inStock === 'true',
            description: productData.description || '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        
        // 3. Add to Firestore
        const docRef = await addDoc(collection(db, 'products'), newProduct);
        
        console.log('✅ Đã thêm với ID:', docRef.id);
        showNotification('Thêm sản phẩm thành công!', 'success');
        
        // 4. Reset form
        document.getElementById('productForm').reset();
        
        return docRef.id;
        
    } catch (error) {
        console.error('❌ Lỗi:', error);
        showNotification('Có lỗi xảy ra!', 'error');
        return false;
    }
}

// ==================== FORM SUBMIT ====================
document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        category: document.getElementById('category').value,
        inStock: document.getElementById('inStock').value
    };
    
    await createProduct(productData);
});`
        },
        {
            id: 'crud-read',
            title: '📖 READ - Đọc và hiển thị dữ liệu',
            type: 'theory',
            subtitle: 'Query data từ Firestore',
            content: `<strong>Các cách đọc dữ liệu:</strong>
• <strong>getDocs():</strong> Lấy 1 lần (one-time read)
• <strong>onSnapshot():</strong> Realtime listener - tự cập nhật khi data thay đổi

<strong>🔥 Nên dùng onSnapshot() khi:</strong>
• Nhiều user cùng làm việc
• Cần UI cập nhật realtime
• Dashboard, admin panel`
        },
        {
            id: 'crud-read-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `import { collection, getDocs, onSnapshot, query, orderBy } from 'firebase/firestore';

// ==================== ONE-TIME READ ====================
async function getProducts() {
    const q = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    const products = [];
    
    snapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
    });
    
    return products;
}

// ==================== REALTIME LISTENER ====================
let unsubscribe = null;

function listenToProducts(callback) {
    const q = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc')
    );
    
    unsubscribe = onSnapshot(q, (snapshot) => {
        const products = [];
        snapshot.forEach((doc) => {
            products.push({ id: doc.id, ...doc.data() });
        });
        callback(products);  // Gọi callback với data mới
    });
    
    return unsubscribe;
}

// Sử dụng
listenToProducts((products) => {
    renderProductTable(products);
});

// ==================== RENDER TABLE ====================
function renderProductTable(products) {
    const tbody = document.getElementById('productTableBody');
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">Chưa có sản phẩm</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.map((product, index) => \`
        <tr>
            <td>\${index + 1}</td>
            <td>\${product.name}</td>
            <td>\${formatCurrency(product.price)}</td>
            <td>\${product.category}</td>
            <td>
                <span class="status-badge \${product.inStock ? 'status-instock' : 'status-outstock'}">
                    \${product.inStock ? 'Còn hàng' : 'Hết hàng'}
                </span>
            </td>
            <td>
                <button class="btn btn-primary" onclick="editProduct('\${product.id}')">✏️</button>
                <button class="btn btn-danger" onclick="deleteProduct('\${product.id}')">🗑️</button>
            </td>
        </tr>
    \`).join('');
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
}`
        },
        {
            id: 'crud-update',
            title: '✏️ UPDATE - Cập nhật dữ liệu',
            type: 'theory',
            subtitle: 'Edit document trong Firestore',
            content: `<strong>Quy trình Update:</strong>
1. Click nút Edit → Mở modal với data hiện tại
2. User sửa thông tin
3. Validate data mới
4. Gọi updateDoc() với ID
5. Đóng modal & thông báo

<strong>📋 Lưu ý:</strong>
• <strong>updateDoc():</strong> Chỉ cập nhật fields được chỉ định
• <strong>setDoc():</strong> Ghi đè toàn bộ document
• Nên thêm field updatedAt để tracking`
        },
        {
            id: 'crud-update-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

let allProducts = [];  // Cache products

// ==================== OPEN EDIT MODAL ====================
function editProduct(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    // Fill data vào form
    document.getElementById('editId').value = product.id;
    document.getElementById('editName').value = product.name;
    document.getElementById('editPrice').value = product.price;
    document.getElementById('editCategory').value = product.category;
    document.getElementById('editInStock').value = String(product.inStock);
    
    // Show modal
    document.getElementById('editModal').classList.add('show');
}

// ==================== CLOSE MODAL ====================
function closeModal() {
    document.getElementById('editModal').classList.remove('show');
}

// ==================== UPDATE PRODUCT ====================
document.getElementById('editForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productId = document.getElementById('editId').value;
    const updatedData = {
        name: document.getElementById('editName').value,
        price: Number(document.getElementById('editPrice').value),
        category: document.getElementById('editCategory').value,
        inStock: document.getElementById('editInStock').value === 'true',
        updatedAt: serverTimestamp()
    };
    
    try {
        const productRef = doc(db, 'products', productId);
        await updateDoc(productRef, updatedData);
        
        console.log('✅ Đã cập nhật:', productId);
        showNotification('Cập nhật thành công!', 'success');
        closeModal();
        
    } catch (error) {
        console.error('❌ Lỗi:', error);
        showNotification('Có lỗi xảy ra!', 'error');
    }
});

// Make functions global
window.editProduct = editProduct;
window.closeModal = closeModal;`
        },
        {
            id: 'crud-delete',
            title: '🗑️ DELETE - Xóa dữ liệu',
            type: 'theory',
            subtitle: 'Xóa document an toàn',
            content: `<strong>Best practices khi xóa:</strong>
• Luôn hiển thị confirm dialog
• Có thể dùng soft delete (isDeleted field) thay vì xóa thật
• Log lại action để audit

<strong>⚠️ Lưu ý quan trọng:</strong>
• Xóa là không thể hoàn tác!
• Với data quan trọng, nên dùng soft delete`
        },
        {
            id: 'crud-delete-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `import { doc, deleteDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

// ==================== HARD DELETE ====================
async function deleteProduct(productId) {
    // Confirm trước khi xóa
    if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        return;
    }
    
    try {
        await deleteDoc(doc(db, 'products', productId));
        console.log('✅ Đã xóa:', productId);
        showNotification('Đã xóa sản phẩm!', 'success');
    } catch (error) {
        console.error('❌ Lỗi:', error);
        showNotification('Có lỗi xảy ra!', 'error');
    }
}

// ==================== SOFT DELETE (Recommended) ====================
async function softDeleteProduct(productId) {
    if (!confirm('Bạn có chắc muốn xóa?')) return;
    
    try {
        const productRef = doc(db, 'products', productId);
        
        // Đánh dấu là đã xóa thay vì xóa thật
        await updateDoc(productRef, {
            isDeleted: true,
            deletedAt: serverTimestamp()
        });
        
        showNotification('Đã xóa sản phẩm!', 'success');
    } catch (error) {
        console.error('❌ Lỗi:', error);
    }
}

// ==================== RESTORE ====================
async function restoreProduct(productId) {
    try {
        await updateDoc(doc(db, 'products', productId), {
            isDeleted: false,
            deletedAt: null
        });
        showNotification('Đã khôi phục!', 'success');
    } catch (error) {
        console.error('❌ Lỗi:', error);
    }
}

window.deleteProduct = deleteProduct;`
        },
        {
            id: 'data-filter',
            title: '🔍 FILTER - Lọc dữ liệu',
            type: 'theory',
            subtitle: 'Query với điều kiện where()',
            content: `<strong>Firebase Firestore hỗ trợ các operators:</strong>
• <code>==</code> : Bằng
• <code>!=</code> : Khác
• <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> : So sánh
• <code>in</code> : Nằm trong mảng giá trị
• <code>array-contains</code> : Mảng chứa giá trị

<strong>⚠️ Giới hạn Firestore:</strong>
• Chỉ dùng range operators trên 1 field
• Cần composite index cho query phức tạp`
        },
        {
            id: 'data-filter-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';

// ==================== BASIC FILTERS ====================
// Filter theo category
async function getProductsByCategory(category) {
    const q = query(
        collection(db, 'products'),
        where('category', '==', category)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Filter theo trạng thái
async function getInStockProducts() {
    const q = query(
        collection(db, 'products'),
        where('inStock', '==', true)
    );
    return await getDocs(q);
}

// Filter theo range giá
async function getProductsByPriceRange(minPrice, maxPrice) {
    const q = query(
        collection(db, 'products'),
        where('price', '>=', minPrice),
        where('price', '<=', maxPrice),
        orderBy('price', 'asc')
    );
    return await getDocs(q);
}

// ==================== MULTIPLE FILTERS ====================
async function getFilteredProducts(filters) {
    let constraints = [];
    
    if (filters.category) {
        constraints.push(where('category', '==', filters.category));
    }
    
    if (filters.inStock !== undefined) {
        constraints.push(where('inStock', '==', filters.inStock === 'true'));
    }
    
    if (filters.sortBy) {
        const [field, direction] = filters.sortBy.split('-');
        constraints.push(orderBy(field, direction));
    }
    
    const q = query(collection(db, 'products'), ...constraints);
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// ==================== FILTER UI ====================
let currentFilters = { category: '', inStock: '', sortBy: 'createdAt-desc' };

document.getElementById('filterCategory').addEventListener('change', (e) => {
    currentFilters.category = e.target.value;
    applyFilters();
});

async function applyFilters() {
    const products = await getFilteredProducts(currentFilters);
    renderProductTable(products);
}`
        },
        {
            id: 'data-sort',
            title: '📊 SORT - Sắp xếp dữ liệu',
            type: 'theory',
            subtitle: 'OrderBy trong Firestore',
            content: `<strong>Cách sắp xếp:</strong>
• <code>orderBy(field, 'asc')</code> : Tăng dần (A-Z, 0-9)
• <code>orderBy(field, 'desc')</code> : Giảm dần (Z-A, 9-0)

<strong>📋 Có thể sort theo:</strong>
• Số (price, quantity)
• Text (name, title)
• Date (createdAt, updatedAt)
• Boolean (inStock)`
        },
        {
            id: 'data-sort-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `import { query, collection, orderBy, getDocs } from 'firebase/firestore';

// Sort theo giá
async function getProductsSortedByPrice(direction = 'asc') {
    const q = query(
        collection(db, 'products'),
        orderBy('price', direction)
    );
    return await getDocs(q);
}

// Sort theo ngày tạo (mới nhất)
async function getLatestProducts() {
    const q = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc')
    );
    return await getDocs(q);
}

// ==================== SORT UI - Click Header ====================
let currentSort = { field: 'createdAt', direction: 'desc' };

document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', async () => {
        const field = th.dataset.sort;
        
        // Toggle direction
        if (currentSort.field === field) {
            currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            currentSort.field = field;
            currentSort.direction = 'asc';
        }
        
        // Fetch & render
        const q = query(
            collection(db, 'products'),
            orderBy(currentSort.field, currentSort.direction)
        );
        const snapshot = await getDocs(q);
        const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderProductTable(products);
    });
});`
        },
        {
            id: 'data-search',
            title: '🔎 SEARCH - Tìm kiếm dữ liệu',
            type: 'theory',
            subtitle: 'Full-text search với Firestore',
            content: `<strong>⚠️ Firestore KHÔNG hỗ trợ full-text search!</strong>

<strong>Các giải pháp:</strong>
1. <strong>Client-side search:</strong> Fetch all → filter local (data nhỏ)
2. <strong>Prefix search:</strong> Dùng >= và <= (search từ đầu)
3. <strong>Array search:</strong> Lưu keywords vào array
4. <strong>External:</strong> Algolia, Typesense (data lớn)`
        },
        {
            id: 'data-search-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `// ==================== CLIENT-SIDE SEARCH ====================
let allProducts = [];

// Fetch all products once
async function fetchAllProducts() {
    const snapshot = await getDocs(collection(db, 'products'));
    allProducts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return allProducts;
}

// Search function
function searchProducts(keyword) {
    if (!keyword.trim()) return allProducts;
    
    const term = keyword.toLowerCase();
    return allProducts.filter(product => {
        return product.name.toLowerCase().includes(term) ||
               product.description?.toLowerCase().includes(term);
    });
}

// ==================== REALTIME SEARCH UI ====================
const searchInput = document.getElementById('searchInput');
let searchTimeout;

searchInput.addEventListener('input', (e) => {
    // Debounce 300ms
    clearTimeout(searchTimeout);
    
    searchTimeout = setTimeout(() => {
        const results = searchProducts(e.target.value);
        renderProductTable(results);
    }, 300);
});

// ==================== PREFIX SEARCH (Firestore) ====================
async function prefixSearch(prefix) {
    const q = query(
        collection(db, 'products'),
        orderBy('name'),
        where('name', '>=', prefix),
        where('name', '<=', prefix + '\\uf8ff')
    );
    return await getDocs(q);
}`
        },
        {
            id: 'data-pagination',
            title: '📄 PAGINATION - Phân trang',
            type: 'theory',
            subtitle: 'Xử lý dữ liệu lớn',
            content: `<strong>Tại sao cần pagination?</strong>
• Không thể load 10,000 items cùng lúc
• Giảm bandwidth và thời gian tải
• Cải thiện UX

<strong>Firestore pagination dùng:</strong>
• <code>limit(N)</code> : Giới hạn số documents
• <code>startAfter(doc)</code> : Bắt đầu sau document nào
• <code>endBefore(doc)</code> : Kết thúc trước document nào`
        },
        {
            id: 'data-pagination-code',
            title: '',
            type: 'code',
            language: 'javascript',
            code: `import { collection, query, orderBy, limit, startAfter, getDocs } from 'firebase/firestore';

const PAGE_SIZE = 10;
let lastDoc = null;
let currentPage = 1;

// ==================== LOAD FIRST PAGE ====================
async function loadFirstPage() {
    const q = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc'),
        limit(PAGE_SIZE)
    );
    
    const snapshot = await getDocs(q);
    lastDoc = snapshot.docs[snapshot.docs.length - 1];
    currentPage = 1;
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// ==================== LOAD NEXT PAGE ====================
async function loadNextPage() {
    if (!lastDoc) return [];
    
    const q = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc'),
        startAfter(lastDoc),
        limit(PAGE_SIZE)
    );
    
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) return [];
    
    lastDoc = snapshot.docs[snapshot.docs.length - 1];
    currentPage++;
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// ==================== PAGINATION UI ====================
function renderPagination(hasMore) {
    const paginationEl = document.getElementById('pagination');
    
    paginationEl.innerHTML = \`
        <button onclick="goToPrevPage()" \${currentPage <= 1 ? 'disabled' : ''}>
            ← Trước
        </button>
        <span>Trang \${currentPage}</span>
        <button onclick="goToNextPage()" \${!hasMore ? 'disabled' : ''}>
            Sau →
        </button>
    \`;
}

window.goToNextPage = async function() {
    const products = await loadNextPage();
    if (products.length > 0) {
        renderProductTable(products);
        renderPagination(products.length === PAGE_SIZE);
    }
};

// ==================== INIT ====================
async function initApp() {
    const products = await loadFirstPage();
    renderProductTable(products);
    renderPagination(products.length === PAGE_SIZE);
}

initApp();`
        },
        {
            id: 'crud-practice',
            title: '💪 Bài tập thực hành',
            type: 'exercises',
            content: [
                '<strong>Bài 1 - Setup:</strong> Tạo Firebase project, copy code HTML/JS và thay Firebase config. Test CRUD cơ bản.',
                '<strong>Bài 2 - Add fields:</strong> Thêm fields: quantity (số lượng), imageUrl. Cập nhật form và table.',
                '<strong>Bài 3 - Image upload:</strong> Tích hợp Firebase Storage để upload ảnh sản phẩm.',
                '<strong>Bài 4 - Price filter:</strong> Thêm filter theo khoảng giá (Min - Max inputs).',
                '<strong>Bài 5 - Export CSV:</strong> Thêm nút xuất data ra file CSV.',
                '<strong>Bài 6 - Dashboard:</strong> Thêm section thống kê: Tổng SP, Còn hàng, Hết hàng, Tổng giá trị.',
                '<strong>Bài 7 - Multi-delete:</strong> Thêm checkbox chọn nhiều và xóa cùng lúc.',
                '<strong>Bài 8 - Auth:</strong> Thêm Firebase Auth - chỉ user đăng nhập mới được CRUD.'
            ]
        },
        {
            id: 'crud-tips',
            title: '💡 Tips & Best Practices',
            type: 'tips',
            content: [
                {
                    icon: '💡',
                    text: 'Luôn validate cả client-side và server-side (Security Rules).'
                },
                {
                    icon: '💡',
                    text: 'Dùng <code>serverTimestamp()</code> thay vì <code>new Date()</code> để đảm bảo consistency.'
                },
                {
                    icon: '⚠️',
                    text: 'Firestore query có giới hạn. Composite index cần tạo trong Firebase Console.'
                },
                {
                    icon: '💡',
                    text: 'Cache data locally và dùng onSnapshot để realtime update, giảm reads.'
                },
                {
                    icon: '⚠️',
                    text: 'Nhớ unsubscribe onSnapshot listener khi component unmount để tránh memory leak.'
                },
                {
                    icon: '💡',
                    text: 'Dùng debounce cho search input (300-500ms) để giảm số lần query.'
                }
            ]
        }
    ]
};

// Export for use in main content.js
window.lessonCRUD = lessonCRUD;
