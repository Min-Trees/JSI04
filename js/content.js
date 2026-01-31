// Nội dung giáo trình - Chi tiết và có sơ đồ minh họa
const lessons = {
    lesson0: {
        number: 'Buổi 0',
        title: 'Kiến thức nền tảng JavaScript',
        sections: [
            {
                id: 'js-foundation',
                title: '🎯 Tại sao cần học phần này?',
                type: 'theory',
                content: `Trước khi bắt đầu với Firebase và API, bạn cần nắm vững một số kiến thức JavaScript quan trọng. Phần này sẽ giúp bạn:

<strong>📚 Mục tiêu:</strong>
• Hiểu rõ về Promise và async/await - nền tảng của mọi thao tác bất đồng bộ
• Sử dụng ES6 Modules để tổ chức code chuyên nghiệp
• Làm việc với JSON - định dạng dữ liệu phổ biến nhất
• Nắm vững Arrow Functions, Destructuring, Spread Operator
• Hiểu về Event Loop và cách JavaScript xử lý code bất đồng bộ

<strong>⚡ Tại sao quan trọng?</strong>
• Firebase, API đều hoạt động bất đồng bộ → Cần hiểu Promise/async
• Modern JavaScript dùng ES6 Modules → Cần biết import/export
• API trả về dữ liệu JSON → Cần biết parse và stringify
• Code chuyên nghiệp cần cấu trúc rõ ràng → Arrow functions, destructuring`
            },
            {
                id: 'js-async-intro',
                title: '⏱️ Đồng bộ vs Bất đồng bộ',
                type: 'theory',
                subtitle: 'Synchronous vs Asynchronous',
                content: `<strong>Code đồng bộ (Synchronous):</strong> Chạy tuần tự từ trên xuống, mỗi dòng code phải chờ dòng trước hoàn thành.

<strong>Code bất đồng bộ (Asynchronous):</strong> Không chờ đợi, cho phép code khác chạy trong khi chờ kết quả.

<strong>Ví dụ thực tế:</strong>
• 🥪 Đồng bộ: Làm bánh mì → Chờ → Ăn → Chờ → Rửa bát (từng bước)
• 🍳 Bất đồng bộ: Đun nước + Làm bánh mì + Pha cà phê (cùng lúc)

<strong>Trong lập trình:</strong>
• Call API, đọc file, setTimeout → Bất đồng bộ
• Tính toán, gán biến → Đồng bộ`
            },
            {
                id: 'js-async-example',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ❌ Code đồng bộ - BLOCK UI
console.log('1. Bắt đầu');

// Giả lập wait 3 giây (KHÔNG DÙNG trong thực tế!)
const start = Date.now();
while (Date.now() - start < 3000) {} // Block 3 giây

console.log('2. Sau 3 giây');
console.log('3. Kết thúc');
// → UI bị đóng băng 3 giây, user không thể tương tác!

// ✅ Code bất đồng bộ - KHÔNG BLOCK UI
console.log('1. Bắt đầu');

setTimeout(() => {
  console.log('2. Sau 3 giây');
}, 3000);

console.log('3. Kết thúc');

// Kết quả chạy:
// 1. Bắt đầu
// 3. Kết thúc  ← In ngay lập tức
// 2. Sau 3 giây ← In sau 3 giây

// → UI vẫn hoạt động bình thường!`
            },
            {
                id: 'js-callback',
                title: '📞 Callback Pattern',
                type: 'theory',
                subtitle: 'Cách cũ để xử lý bất đồng bộ',
                content: `<strong>Callback</strong> là function truyền vào function khác, sẽ được gọi khi task hoàn thành.

<strong>⚠️ Vấn đề: Callback Hell</strong>
Khi có nhiều callbacks lồng nhau → Code khó đọc, khó maintain.`
            },
            {
                id: 'js-callback-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ❌ Callback Hell - Code khó đọc
getUserData(userId, (user) => {
  getOrders(user.id, (orders) => {
    getOrderDetails(orders[0].id, (details) => {
      getPaymentInfo(details.paymentId, (payment) => {
        console.log('Thông tin thanh toán:', payment);
        // 😵 Quá nhiều lồng nhau!
      });
    });
  });
});

// ✅ Giải pháp: Promise & async/await (học tiếp bên dưới)`
            },
            {
                id: 'js-promise',
                title: '🤝 Promise',
                type: 'theory',
                subtitle: 'Lời hứa trong JavaScript',
                content: `<strong>Promise</strong> là một object đại diện cho kết quả của một thao tác bất đồng bộ trong tương lai.

<strong>🎯 3 trạng thái của Promise:</strong>
• <strong>Pending</strong> (Đang chờ): Promise vừa được tạo, chưa có kết quả
• <strong>Fulfilled</strong> (Thành công): Thao tác hoàn thành, có kết quả
• <strong>Rejected</strong> (Thất bại): Thao tác lỗi, có lý do lỗi

<strong>⚡ Tại sao dùng Promise?</strong>
• Tránh Callback Hell
• Xử lý lỗi dễ dàng với .catch()
• Có thể chain nhiều thao tác với .then()
• Nền tảng cho async/await`
            },
            {
                id: 'js-promise-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// Tạo Promise
const myPromise = new Promise((resolve, reject) => {
  // Giả lập call API (3 giây)
  setTimeout(() => {
    const success = true;
    
    if (success) {
      resolve('✅ Dữ liệu từ server'); // Thành công
    } else {
      reject('❌ Lỗi kết nối'); // Thất bại
    }
  }, 3000);
});

// Sử dụng Promise với .then() và .catch()
myPromise
  .then((data) => {
    console.log('Nhận được:', data);
    return 'Xử lý tiếp';
  })
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error('Lỗi:', error);
  })
  .finally(() => {
    console.log('Hoàn thành (dù thành công hay lỗi)');
  });

// ==================== Ví dụ thực tế ====================
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    // Giả lập call API
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: 'Nguyễn Văn A',
          email: 'a@email.com'
        });
      } else {
        reject('User ID không hợp lệ');
      }
    }, 1000);
  });
}

// Sử dụng
fetchUserData(123)
  .then(user => console.log('User:', user))
  .catch(error => console.error('Lỗi:', error));`
            },
            {
                id: 'js-async-await',
                title: '⚡ Async/Await',
                type: 'theory',
                subtitle: 'Cách viết code bất đồng bộ như code đồng bộ',
                content: `<strong>async/await</strong> là syntax sugar của Promise, giúp code dễ đọc hơn.

<strong>📋 Quy tắc:</strong>
• <code>async</code> đặt trước function → function trả về Promise
• <code>await</code> chỉ dùng trong async function
• <code>await</code> đặt trước Promise → Chờ Promise hoàn thành
• Dùng <code>try/catch</code> để xử lý lỗi

<strong>⭐ Ưu điểm:</strong>
• Code đọc như code đồng bộ
• Dễ debug hơn Promise chain
• Xử lý lỗi rõ ràng với try/catch`
            },
            {
                id: 'js-async-await-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ❌ Promise chain - Khó đọc
function getDataOldWay() {
  fetchUser(1)
    .then(user => fetchOrders(user.id))
    .then(orders => fetchDetails(orders[0].id))
    .then(details => console.log(details))
    .catch(error => console.error(error));
}

// ✅ async/await - Dễ đọc
async function getDataNewWay() {
  try {
    const user = await fetchUser(1);
    const orders = await fetchOrders(user.id);
    const details = await fetchDetails(orders[0].id);
    console.log(details);
  } catch (error) {
    console.error('Lỗi:', error);
  }
}

// ==================== Ví dụ thực tế ====================
// Hàm giả lập call API
function delay(ms, data) {
  return new Promise(resolve => setTimeout(() => resolve(data), ms));
}

// Async function
async function processUserData() {
  console.log('1. Bắt đầu');
  
  // await chờ Promise hoàn thành
  const user = await delay(1000, { name: 'John', id: 123 });
  console.log('2. Nhận user:', user);
  
  const orders = await delay(1000, ['Order1', 'Order2']);
  console.log('3. Nhận orders:', orders);
  
  console.log('4. Hoàn thành');
  return 'Xong!';
}

// Gọi async function
processUserData()
  .then(result => console.log('Kết quả:', result));

// ==================== Xử lý lỗi ====================
async function fetchDataSafely() {
  try {
    const response = await fetch('https://api.example.com/data');
    
    if (!response.ok) {
      throw new Error(\`HTTP Error: \${response.status}\`);
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error('❌ Có lỗi:', error.message);
    return null; // Trả về giá trị mặc định
  }
}

// ==================== Chạy song song ====================
// ❌ Chạy tuần tự (chậm)
async function sequentialFetch() {
  const user1 = await fetchUser(1);    // Chờ 1s
  const user2 = await fetchUser(2);    // Chờ 1s
  const user3 = await fetchUser(3);    // Chờ 1s
  // Tổng: 3 giây
  return [user1, user2, user3];
}

// ✅ Chạy song song (nhanh)
async function parallelFetch() {
  const [user1, user2, user3] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3)
  ]);
  // Tổng: 1 giây (chạy cùng lúc)
  return [user1, user2, user3];
}`
            },
            {
                id: 'js-modules',
                title: '📦 ES6 Modules',
                type: 'theory',
                subtitle: 'Tổ chức code chuyên nghiệp',
                content: `<strong>ES6 Modules</strong> cho phép chia code thành nhiều file, dễ quản lý và tái sử dụng.

<strong>🎯 Tại sao cần Modules?</strong>
• Tránh code dài trong 1 file
• Tái sử dụng code dễ dàng
• Tránh xung đột tên biến
• Code rõ ràng, dễ maintain

<strong>📋 2 keyword chính:</strong>
• <code>export</code> - Xuất ra khỏi file
• <code>import</code> - Nhập vào file khác

<strong>⚠️ Lưu ý:</strong>
Phải thêm <code>type="module"</code> trong script tag:
<code>&lt;script type="module" src="app.js"&gt;&lt;/script&gt;</code>`
            },
            {
                id: 'js-modules-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== File: utils.js ====================
// Export từng item
export const API_URL = 'https://api.example.com';
export const MAX_RETRIES = 3;

export function formatDate(date) {
  return date.toLocaleDateString('vi-VN');
}

export class User {
  constructor(name) {
    this.name = name;
  }
}

// Export default (1 file chỉ có 1 default export)
export default function greet(name) {
  return \`Xin chào, \${name}!\`;
}

// ==================== File: app.js ====================
// Import named exports
import { API_URL, formatDate, User } from './utils.js';

console.log(API_URL); // https://api.example.com
const today = formatDate(new Date()); // 23/01/2026

// Import default export
import greet from './utils.js';
console.log(greet('John')); // Xin chào, John!

// Import tất cả
import * as Utils from './utils.js';
console.log(Utils.API_URL);
console.log(Utils.formatDate(new Date()));

// Rename khi import
import { formatDate as fmtDate } from './utils.js';

// ==================== Ví dụ với Firebase ====================
// File: firebase-config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = { /* ... */ };
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

// File: users.js
import { db } from './firebase-config.js';
import { collection, addDoc } from 'firebase/firestore';

export async function createUser(name, email) {
  return await addDoc(collection(db, 'users'), {
    name, email
  });
}`
            },
            {
                id: 'js-json',
                title: '📄 JSON - JavaScript Object Notation',
                type: 'theory',
                subtitle: 'Định dạng dữ liệu phổ biến nhất',
                content: `<strong>JSON</strong> là định dạng text để lưu trữ và truyền dữ liệu. Hầu hết API đều trả về dữ liệu JSON.

<strong>🎯 Đặc điểm JSON:</strong>
• Dễ đọc (human-readable)
• Dễ parse (machine-readable)
• Nhẹ, nhanh
• Hỗ trợ hầu hết ngôn ngữ lập trình

<strong>📋 2 method quan trọng:</strong>
• <code>JSON.stringify()</code> - Object → JSON string
• <code>JSON.parse()</code> - JSON string → Object

<strong>⚠️ Quy tắc JSON:</strong>
• Key phải dùng dấu ngoặc kép "key"
• String dùng dấu ngoặc kép "value"
• Không có comment
• Không có function
• Không có undefined (dùng null)`
            },
            {
                id: 'js-json-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Object sang JSON ====================
const user = {
  name: 'Nguyễn Văn A',
  age: 25,
  email: 'a@email.com',
  isActive: true,
  address: {
    city: 'Hà Nội',
    district: 'Ba Đình'
  },
  hobbies: ['đọc sách', 'code', 'game']
};

// Chuyển object → JSON string
const jsonString = JSON.stringify(user);
console.log(jsonString);
// {"name":"Nguyễn Văn A","age":25,"email":"a@email.com",...}

// Pretty print với indent
const prettyJson = JSON.stringify(user, null, 2);
console.log(prettyJson);
/*
{
  "name": "Nguyễn Văn A",
  "age": 25,
  "email": "a@email.com",
  ...
}
*/

// ==================== JSON sang Object ====================
const jsonData = '{"name":"John","age":30}';
const obj = JSON.parse(jsonData);
console.log(obj.name); // John
console.log(obj.age);  // 30

// ==================== Ví dụ với API ====================
// Response từ API (JSON string)
const apiResponse = \`{
  "status": "success",
  "data": {
    "users": [
      {"id": 1, "name": "Alice"},
      {"id": 2, "name": "Bob"}
    ]
  }
}\`;

// Parse JSON
const parsed = JSON.parse(apiResponse);
console.log(parsed.status); // success
console.log(parsed.data.users[0].name); // Alice

// ==================== Xử lý lỗi parse ====================
function safeJsonParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('❌ JSON không hợp lệ:', error.message);
    return null;
  }
}

// JSON hợp lệ
const valid = safeJsonParse('{"name":"John"}');
console.log(valid); // {name: "John"}

// JSON không hợp lệ (thiếu dấu ngoặc kép)
const invalid = safeJsonParse("{name:'John'}");
console.log(invalid); // null

// ==================== LocalStorage với JSON ====================
// Lưu object vào localStorage
const userData = { name: 'John', age: 25 };
localStorage.setItem('user', JSON.stringify(userData));

// Lấy object từ localStorage
const savedUser = JSON.parse(localStorage.getItem('user'));
console.log(savedUser.name); // John`
            },
            {
                id: 'js-es6-features',
                title: '⚡ ES6+ Features quan trọng',
                type: 'theory',
                subtitle: 'Modern JavaScript',
                content: `Các tính năng ES6+ bạn cần biết khi làm việc với Firebase và API:`
            },
            {
                id: 'js-es6-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Arrow Functions ====================
// Cũ
function add(a, b) {
  return a + b;
}

// Mới - Arrow function
const add = (a, b) => a + b;

// Với 1 tham số, bỏ được ()
const square = x => x * x;

// Nhiều dòng, cần {}
const processUser = (user) => {
  console.log('Processing:', user.name);
  return user;
};

// ==================== Destructuring ====================
// Object destructuring
const user = { name: 'John', age: 30, city: 'HN' };
const { name, age } = user;
console.log(name); // John
console.log(age);  // 30

// Đổi tên biến
const { name: userName, age: userAge } = user;

// Giá trị mặc định
const { country = 'Vietnam' } = user;

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second] = colors;
console.log(first);  // red
console.log(second); // green

// ==================== Spread Operator (...) ====================
// Copy array
const arr1 = [1, 2, 3];
const arr2 = [...arr1]; // [1, 2, 3]

// Merge arrays
const merged = [...arr1, 4, 5, 6]; // [1, 2, 3, 4, 5, 6]

// Copy object
const user1 = { name: 'John', age: 30 };
const user2 = { ...user1 }; // {name: 'John', age: 30}

// Merge objects
const fullUser = {
  ...user1,
  city: 'HN',
  age: 31  // Ghi đè age
};

// Trong function
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// ==================== Template Literals ====================
const name = 'John';
const age = 30;

// Cũ
const msg1 = 'Xin chào, ' + name + '. Bạn ' + age + ' tuổi.';

// Mới
const msg2 = \`Xin chào, \${name}. Bạn \${age} tuổi.\`;

// Multi-line
const html = \`
  <div class="user">
    <h2>\${name}</h2>
    <p>Age: \${age}</p>
  </div>
\`;

// Expression
const message = \`Năm sau bạn \${age + 1} tuổi\`;

// ==================== Short-hand properties ====================
const name = 'John';
const age = 30;

// Cũ
const user = {
  name: name,
  age: age
};

// Mới
const user = { name, age };

// ==================== Optional Chaining (?.) ====================
const user = {
  name: 'John',
  address: {
    city: 'HN'
  }
};

// ❌ Lỗi nếu address null/undefined
console.log(user.address.city);

// ✅ An toàn với ?.
console.log(user.address?.city); // HN
console.log(user.phone?.number); // undefined (không lỗi)

// Với function
user.getName?.(); // Chỉ gọi nếu getName tồn tại

// ==================== Nullish Coalescing (??) ====================
const value = null;

// || trả về giá trị đầu tiên "truthy"
const a = value || 'default'; // default
const b = 0 || 'default';     // default (0 là falsy)

// ?? chỉ check null/undefined
const c = value ?? 'default'; // default
const d = 0 ?? 'default';     // 0 (0 không phải null/undefined)

// Ứng dụng thực tế
const userInput = '';
const finalValue = userInput ?? 'No input'; // '' (vì không null)
const finalValue2 = userInput || 'No input'; // 'No input' (vì '' falsy)`
            },
            {
                id: 'js-practice',
                title: '💪 Bài tập thực hành',
                type: 'theory',
                subtitle: 'Áp dụng kiến thức vừa học',
                content: `<strong>Bài 1: Promise & Async/Await</strong>
Tạo function <code>fetchUserProfile(userId)</code> trả về Promise, sau 2 giây resolve với object user. Viết 2 cách: dùng .then() và async/await.

<strong>Bài 2: ES6 Modules</strong>
Tạo file utils.js export các functions: formatDate, formatCurrency, validateEmail. Import và sử dụng trong app.js.

<strong>Bài 3: JSON</strong>
Tạo object user phức tạp (có nested objects, arrays). Stringify và lưu vào localStorage. Đọc lại và parse.

<strong>Bài 4: Destructuring & Spread</strong>
Cho mảng users, dùng destructuring lấy user đầu tiên. Dùng spread operator để tạo mảng mới với thêm 1 user.`
            }
        ]
    },
    lesson1: {
        number: 'Buổi 1',
        title: 'Firebase - Nền tảng & Thực hành',
        sections: [
            {
                id: 'firebase-intro',
                title: '🎯 Mục tiêu buổi học',
                type: 'objectives',
                content: [
                    'Hiểu Firebase là gì và các dịch vụ chính',
                    'Tạo được Firebase Project và Web App',
                    'Triển khai Authentication với Email/Password',
                    'Sử dụng Cloud Firestore để lưu trữ dữ liệu',
                    'Upload file lên Firebase Storage',
                    'Hiểu cơ bản về Security Rules',
                    'Deploy website lên Firebase Hosting'
                ]
            },
            {
                id: 'firebase-intro-theory',
                title: '📖 Giới thiệu Firebase',
                type: 'theory',
                subtitle: 'Firebase là gì?',
                content: `Firebase là một nền tảng phát triển ứng dụng <strong>Backend-as-a-Service (BaaS)</strong> do Google cung cấp. Firebase giúp bạn xây dựng ứng dụng web và mobile mà <strong>không cần phải tự xây dựng backend phức tạp</strong>.

<strong>🔥 Tại sao cần Firebase?</strong>
Thông thường, để xây dựng một ứng dụng hoàn chỉnh, bạn cần:
• Frontend (HTML, CSS, JavaScript) - Giao diện người dùng
• Backend (Node.js, Python...) - Xử lý logic
• Database (MySQL, MongoDB...) - Lưu trữ dữ liệu
• Server - Nơi chạy backend và database

<strong>⚡ Firebase giúp bạn:</strong>
• Bỏ qua việc tự build backend
• Không cần quản lý server
• Dữ liệu realtime (cập nhật tức thì)
• Bảo mật tốt, scale tự động
• Miễn phí cho dự án nhỏ`
            },
            {
                id: 'firebase-services',
                title: '',
                type: 'diagram',
                diagramKey: 'firebaseArchitecture'
            },
            {
                id: 'firebase-features',
                title: '',
                type: 'features',
                features: [
                    {
                        icon: '🔐',
                        title: 'Authentication',
                        description: 'Quản lý đăng nhập/đăng ký người dùng với Email, Google, Facebook...'
                    },
                    {
                        icon: '📊',
                        title: 'Cloud Firestore',
                        description: 'Database NoSQL realtime, dữ liệu đồng bộ tức thì giữa các thiết bị.'
                    },
                    {
                        icon: '📁',
                        title: 'Storage',
                        description: 'Lưu trữ file, ảnh, video với dung lượng lớn và tốc độ cao.'
                    },
                    {
                        icon: '🌐',
                        title: 'Hosting',
                        description: 'Deploy website miễn phí với HTTPS và CDN toàn cầu.'
                    }
                ]
            },
            {
                id: 'firebase-setup',
                title: '⚙️ Tạo Firebase Project',
                type: 'steps',
                steps: [
                    {
                        title: 'Truy cập Firebase Console',
                        description: 'Vào <a href="https://console.firebase.google.com" target="_blank">console.firebase.google.com</a> và đăng nhập bằng tài khoản Google.'
                    },
                    {
                        title: 'Tạo Project mới',
                        description: 'Click "Add project" (Thêm dự án), đặt tên project (ví dụ: "my-chatbot-app").'
                    },
                    {
                        title: 'Cấu hình Google Analytics',
                        description: 'Tắt Google Analytics (không bắt buộc cho học tập), click "Create project".'
                    },
                    {
                        title: 'Thêm Web App',
                        description: 'Trong Firebase Console, click biểu tượng Web (&lt;/&gt;), đặt tên app và click "Register app".'
                    },
                    {
                        title: 'Copy Firebase Config',
                        description: 'Sao chép đoạn code config được tạo ra - đây là thông tin kết nối đến Firebase.'
                    }
                ]
            },
            {
                id: 'firebase-config-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// Firebase Configuration - Copy từ Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "my-project.firebaseapp.com",
  projectId: "my-project",
  storageBucket: "my-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Khởi tạo Firebase
import { initializeApp } from 'firebase/app';
const app = initializeApp(firebaseConfig);

// Bây giờ bạn có thể sử dụng các dịch vụ Firebase!`
            },
            {
                id: 'firebase-config-note',
                title: '',
                type: 'info',
                infoType: 'warning',
                infoTitle: 'Lưu ý bảo mật',
                infoContent: 'API Key trong Firebase Config không phải là bí mật! Nó an toàn để công khai. Security Rules mới là thứ bảo vệ dữ liệu của bạn.'
            },
            {
                id: 'firebase-auth',
                title: '🔐 Firebase Authentication',
                type: 'theory',
                subtitle: 'Xác thực người dùng là gì?',
                content: `<strong>Authentication (Xác thực)</strong> là quá trình xác định danh tính người dùng - trả lời câu hỏi "Bạn là ai?".

<strong>🔑 Firebase Auth hỗ trợ nhiều phương thức:</strong>
• Email/Password - Phổ biến nhất
• Google Sign-In - Đăng nhập bằng tài khoản Google
• Facebook, GitHub, Twitter
• Phone Number - Xác thực qua SMS
• Anonymous - Đăng nhập ẩn danh

<strong>📝 Trong buổi học này, chúng ta sẽ dùng Email/Password</strong>

<strong>Bật Email/Password trong Firebase Console:</strong>
1. Vào Firebase Console → Authentication
2. Click tab "Sign-in method"
3. Click "Email/Password" → Enable → Save`
            },
            {
                id: 'firebase-auth-flow',
                title: '',
                type: 'diagram',
                diagramKey: 'authFlow'
            },
            {
                id: 'firebase-auth-signup',
                title: '',
                type: 'theory',
                subtitle: '👤 Đăng ký User mới (Sign Up)',
                content: ''
            },
            {
                id: 'firebase-auth-signup-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

const auth = getAuth();

// Hàm đăng ký user mới
async function signUp(email, password) {
  try {
    // Tạo user mới với email và password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Lấy thông tin user vừa tạo
    const user = userCredential.user;
    
    console.log('✅ Đăng ký thành công!');
    console.log('User ID:', user.uid);
    console.log('Email:', user.email);
    
    // Có thể redirect đến trang chính
    // window.location.href = '/dashboard';
    
  } catch (error) {
    // Xử lý các lỗi có thể xảy ra
    console.error('❌ Lỗi:', error.code);
    
    switch(error.code) {
      case 'auth/email-already-in-use':
        alert('Email này đã được đăng ký!');
        break;
      case 'auth/weak-password':
        alert('Mật khẩu phải ít nhất 6 ký tự!');
        break;
      case 'auth/invalid-email':
        alert('Email không hợp lệ!');
        break;
      default:
        alert('Có lỗi xảy ra: ' + error.message);
    }
  }
}

// Sử dụng với form
document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  signUp(email, password);
});`
            },
            {
                id: 'firebase-auth-signin',
                title: '',
                type: 'theory',
                subtitle: '🔓 Đăng nhập (Sign In)',
                content: ''
            },
            {
                id: 'firebase-auth-signin-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';

const auth = getAuth();

// Hàm đăng nhập
async function signIn(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    console.log('✅ Đăng nhập thành công!');
    console.log('Chào mừng:', user.email);
    
  } catch (error) {
    console.error('❌ Lỗi:', error.code);
    
    if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      alert('Email hoặc mật khẩu không đúng!');
    }
  }
}

// ⭐ QUAN TRỌNG: Theo dõi trạng thái đăng nhập realtime
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User đã đăng nhập
    console.log('🟢 User đang online:', user.email);
    showDashboard(); // Hiển thị trang chính
  } else {
    // User chưa đăng nhập
    console.log('🔴 User chưa đăng nhập');
    showLoginPage(); // Hiển thị trang đăng nhập
  }
});

// Hàm đăng xuất
async function logout() {
  try {
    await signOut(auth);
    console.log('👋 Đã đăng xuất!');
  } catch (error) {
    console.error('Lỗi:', error);
  }
}`
            },
            {
                id: 'firebase-auth-note',
                title: '',
                type: 'info',
                infoType: 'note',
                infoTitle: 'Mẹo hay',
                infoContent: 'Luôn sử dụng onAuthStateChanged() thay vì kiểm tra user thủ công. Hàm này tự động chạy khi trạng thái đăng nhập thay đổi và giúp app luôn đồng bộ.'
            },
            {
                id: 'firebase-firestore',
                title: '📊 Cloud Firestore',
                type: 'theory',
                subtitle: 'Database NoSQL là gì?',
                content: `<strong>Cloud Firestore</strong> là database NoSQL của Firebase. Khác với SQL truyền thống (bảng, hàng, cột), Firestore tổ chức dữ liệu theo <strong>Collection</strong> và <strong>Document</strong>.

<strong>📚 Cấu trúc Firestore:</strong>
• <strong>Database:</strong> Nơi chứa tất cả dữ liệu
• <strong>Collection:</strong> Tập hợp các documents (giống "bảng" trong SQL)
• <strong>Document:</strong> Một bản ghi dữ liệu (giống "hàng" trong SQL)
• <strong>Fields:</strong> Các trường dữ liệu trong document (giống "cột" trong SQL)

<strong>Ví dụ cấu trúc:</strong>
<code>
users (collection)
  ├── user123 (document)
  │     ├── name: "Nguyễn Văn A"
  │     ├── email: "a@email.com"
  │     └── age: 25
  └── user456 (document)
        ├── name: "Trần Thị B"
        └── email: "b@email.com"
</code>`
            },
            {
                id: 'firebase-firestore-diagram',
                title: '',
                type: 'diagram',
                diagramKey: 'firestoreStructure'
            },
            {
                id: 'firebase-firestore-setup',
                title: '',
                type: 'theory',
                subtitle: '⚙️ Bật Firestore',
                content: `<strong>Bước 1:</strong> Firebase Console → Firestore Database
<strong>Bước 2:</strong> Click "Create database"
<strong>Bước 3:</strong> Chọn "Start in test mode" (cho học tập)
<strong>Bước 4:</strong> Chọn location: asia-southeast1 (Singapore)
<strong>Bước 5:</strong> Click "Enable"`
            },
            {
                id: 'firebase-firestore-crud',
                title: '',
                type: 'theory',
                subtitle: '📝 CRUD Operations',
                content: `CRUD là viết tắt của 4 thao tác cơ bản với database:
• <strong>C</strong>reate - Tạo mới
• <strong>R</strong>ead - Đọc dữ liệu
• <strong>U</strong>pdate - Cập nhật
• <strong>D</strong>elete - Xóa`
            },
            {
                id: 'firebase-firestore-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc,
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';

const db = getFirestore();

// ==================== CREATE ====================
// Thêm document mới với ID tự động
async function addUser(name, email, age) {
  try {
    const docRef = await addDoc(collection(db, 'users'), {
      name: name,
      email: email,
      age: age,
      createdAt: new Date()
    });
    console.log('✅ Đã thêm user với ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Lỗi:', error);
  }
}

// ==================== READ ====================
// Đọc tất cả documents trong collection
async function getAllUsers() {
  const querySnapshot = await getDocs(collection(db, 'users'));
  const users = [];
  
  querySnapshot.forEach((doc) => {
    users.push({
      id: doc.id,
      ...doc.data()
    });
  });
  
  console.log('📚 Danh sách users:', users);
  return users;
}

// Đọc một document theo ID
async function getUserById(userId) {
  const docRef = doc(db, 'users', userId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    console.log('👤 User data:', docSnap.data());
    return docSnap.data();
  } else {
    console.log('❌ Không tìm thấy user!');
    return null;
  }
}

// Query với điều kiện
async function getUsersByAge(minAge) {
  const q = query(
    collection(db, 'users'),
    where('age', '>=', minAge),
    orderBy('age', 'asc')
  );
  
  const querySnapshot = await getDocs(q);
  querySnapshot.forEach((doc) => {
    console.log(doc.id, '=>', doc.data());
  });
}

// ==================== UPDATE ====================
async function updateUser(userId, newData) {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, newData);
  console.log('✅ Đã cập nhật user!');
}

// Ví dụ: updateUser('user123', { name: 'Tên mới', age: 30 });

// ==================== DELETE ====================
async function deleteUser(userId) {
  await deleteDoc(doc(db, 'users', userId));
  console.log('🗑️ Đã xóa user!');
}`
            },
            {
                id: 'firebase-storage',
                title: '📁 Firebase Storage',
                type: 'theory',
                subtitle: 'Lưu trữ file trên cloud',
                content: `Firebase Storage cho phép lưu trữ và phục vụ file (ảnh, video, audio, PDF...) với dung lượng lớn và tốc độ cao.

<strong>⚙️ Bật Storage:</strong>
1. Firebase Console → Storage
2. Click "Get started"
3. Chọn "Start in test mode"
4. Click "Done"

<strong>📋 Quy trình upload file:</strong>
1. User chọn file từ input
2. Tạo reference (đường dẫn) trên Storage
3. Upload file lên Storage
4. Lấy download URL
5. Lưu URL vào Firestore (nếu cần)`
            },
            {
                id: 'firebase-storage-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

const storage = getStorage();

// Upload file
async function uploadFile(file, folder = 'images') {
  try {
    // Tạo tên file unique với timestamp
    const fileName = Date.now() + '_' + file.name;
    
    // Tạo reference đến vị trí lưu file
    const storageRef = ref(storage, \`\${folder}/\${fileName}\`);
    
    // Upload file
    console.log('⏳ Đang upload...');
    const snapshot = await uploadBytes(storageRef, file);
    console.log('✅ Upload thành công!');
    
    // Lấy download URL
    const downloadURL = await getDownloadURL(snapshot.ref);
    console.log('🔗 File URL:', downloadURL);
    
    return downloadURL;
    
  } catch (error) {
    console.error('❌ Lỗi upload:', error);
    throw error;
  }
}

// Xóa file
async function deleteFile(filePath) {
  const fileRef = ref(storage, filePath);
  await deleteObject(fileRef);
  console.log('🗑️ Đã xóa file!');
}

// ==================== Sử dụng với HTML ====================
// HTML: <input type="file" id="fileInput" accept="image/*">

document.getElementById('fileInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  
  if (file) {
    // Kiểm tra loại file
    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn file ảnh!');
      return;
    }
    
    // Kiểm tra dung lượng (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File quá lớn! Tối đa 5MB.');
      return;
    }
    
    // Upload và lấy URL
    const url = await uploadFile(file, 'avatars');
    
    // Hiển thị ảnh preview
    document.getElementById('preview').src = url;
    
    // Lưu vào Firestore (nếu cần)
    // await updateDoc(userRef, { avatar: url });
  }
});`
            },
            {
                id: 'firebase-security',
                title: '🛡️ Firebase Security Rules',
                type: 'theory',
                subtitle: 'Bảo vệ dữ liệu của bạn',
                content: `Security Rules quy định <strong>ai có thể đọc/ghi dữ liệu</strong> trong Firestore và Storage.

<strong>⚠️ Test mode (KHÔNG an toàn):</strong>
Cho phép MỌI NGƯỜI đọc/ghi trong 30 ngày. Chỉ dùng để học tập!

<strong>✅ Production mode (An toàn):</strong>
Chỉ cho phép user đã đăng nhập mới được đọc/ghi dữ liệu của chính họ.

<strong>📜 Cú pháp cơ bản:</strong>
• <code>request.auth</code> - Thông tin user hiện tại
• <code>request.auth.uid</code> - User ID
• <code>allow read</code> - Cho phép đọc
• <code>allow write</code> - Cho phép ghi (create, update, delete)`
            },
            {
                id: 'firebase-security-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== FIRESTORE RULES ====================
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection: Chỉ owner mới được đọc/ghi
    match /users/{userId} {
      allow read, write: if request.auth != null 
                         && request.auth.uid == userId;
    }
    
    // Posts collection: Ai cũng đọc được, chỉ owner mới được sửa/xóa
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null 
                            && request.auth.uid == resource.data.authorId;
    }
    
    // Chats collection: Chỉ user đã đăng nhập
    match /chats/{chatId} {
      allow read, write: if request.auth != null;
    }
  }
}

// ==================== STORAGE RULES ====================
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Avatars: Chỉ owner mới được upload/xóa avatar của mình
    match /avatars/{userId}/{fileName} {
      allow read: if true;
      allow write: if request.auth != null 
                   && request.auth.uid == userId
                   && request.resource.size < 5 * 1024 * 1024  // Max 5MB
                   && request.resource.contentType.matches('image/.*');
    }
  }
}`
            },
            {
                id: 'firebase-hosting',
                title: '🌐 Firebase Hosting',
                type: 'theory',
                subtitle: 'Deploy website miễn phí',
                content: `Firebase Hosting cho phép deploy website lên internet với:
• HTTPS miễn phí (bảo mật)
• CDN toàn cầu (tốc độ nhanh)
• Custom domain (tên miền riêng)
• Rollback (quay lại phiên bản cũ)`
            },
            {
                id: 'firebase-hosting-code',
                title: '',
                type: 'code',
                language: 'bash',
                code: `# Bước 1: Cài đặt Firebase CLI
npm install -g firebase-tools

# Bước 2: Đăng nhập vào Firebase
firebase login

# Bước 3: Khởi tạo project (trong thư mục project của bạn)
firebase init

# Chọn các options:
# ✅ Hosting: Configure files for Firebase Hosting
# ✅ Use an existing project -> Chọn project của bạn
# ✅ Public directory: public (hoặc dist, build)
# ✅ Single-page app: No (hoặc Yes nếu dùng React/Vue)
# ✅ Set up automatic builds: No

# Bước 4: Deploy lên Firebase
firebase deploy

# Kết quả:
# ✅ Deploy complete!
# 🔗 Hosting URL: https://my-project.web.app`
            },
            {
                id: 'firebase-exercises',
                title: '💪 Bài tập thực hành',
                type: 'exercises',
                content: [
                    '<strong>Bài 1 - Authentication:</strong> Tạo form đăng ký/đăng nhập hoàn chỉnh với Email/Password. Hiển thị thông tin user và nút đăng xuất sau khi đăng nhập thành công.',
                    '<strong>Bài 2 - Firestore CRUD:</strong> Xây dựng ứng dụng Todo List: Thêm task mới, hiển thị danh sách, đánh dấu hoàn thành, xóa task. Lưu tất cả vào Firestore.',
                    '<strong>Bài 3 - Storage:</strong> Thêm tính năng upload avatar cho user. Hiển thị preview ảnh, kiểm tra dung lượng (max 2MB). Lưu URL vào Firestore.',
                    '<strong>Bài 4 - Tổng hợp:</strong> Deploy project lên Firebase Hosting và chia sẻ link với bạn bè.'
                ]
            },
            {
                id: 'firebase-tips',
                title: '💡 Gợi ý & Lỗi thường gặp',
                type: 'tips',
                content: [
                    {
                        icon: '💡',
                        text: 'Luôn kiểm tra user đã đăng nhập chưa trước khi thực hiện các thao tác với Firestore/Storage.'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>Lỗi "Permission denied":</strong> Kiểm tra Security Rules trong Firebase Console. Có thể bạn chưa đăng nhập hoặc rules chưa cho phép.'
                    },
                    {
                        icon: '💡',
                        text: 'Dùng <code>onAuthStateChanged()</code> để theo dõi trạng thái đăng nhập realtime thay vì check thủ công.'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>Lỗi "auth/email-already-in-use":</strong> Email đã được đăng ký. Hãy dùng email khác hoặc đăng nhập.'
                    },
                    {
                        icon: '💡',
                        text: 'Test mode trong Firestore chỉ hoạt động 30 ngày. Nhớ cập nhật Security Rules trước khi hết hạn!'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>Lỗi "auth/weak-password":</strong> Password phải có ít nhất 6 ký tự.'
                    }
                ]
            },
            {
                id: 'firebase-practice',
                title: '🏗️ Bài tập thực hành: Todo App với Firebase',
                type: 'theory',
                subtitle: 'Xây dựng ứng dụng hoàn chỉnh',
                content: `Trong phần này, chúng ta sẽ xây dựng một ứng dụng <strong>Todo List</strong> hoàn chỉnh sử dụng:
• Firebase Authentication - Đăng nhập/đăng ký
• Cloud Firestore - Lưu trữ tasks
• Realtime updates - Tự động cập nhật khi có thay đổi

<strong>✨ Tính năng:</strong>
• Đăng ký/đăng nhập với Email/Password
• Thêm task mới
• Đánh dấu task hoàn thành/chưa hoàn thành
• Xóa task
• Mỗi user chỉ thấy tasks của mình
• Realtime: thay đổi hiện ngay lập tức`
            },
            {
                id: 'firebase-practice-html',
                title: '',
                type: 'code',
                language: 'html',
                code: `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Todo App - Firebase</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            width: 100%;
            max-width: 500px;
            padding: 30px;
        }
        h1 {
            text-align: center;
            color: #667eea;
            margin-bottom: 30px;
        }
        .auth-section, .app-section {
            display: none;
        }
        .auth-section.active, .app-section.active {
            display: block;
        }
        input {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 16px;
        }
        button {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            transition: 0.3s;
        }
        button:hover { background: #5568d3; }
        .task {
            display: flex;
            align-items: center;
            padding: 12px;
            margin: 10px 0;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid #667eea;
        }
        .task.completed {
            opacity: 0.6;
            border-left-color: #28a745;
        }
        .task.completed .task-text {
            text-decoration: line-through;
        }
        .task-text {
            flex: 1;
            margin: 0 10px;
        }
        .delete-btn {
            width: auto;
            padding: 5px 15px;
            background: #dc3545;
            margin: 0;
        }
        .user-info {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .logout-btn {
            width: auto;
            padding: 8px 20px;
            background: #6c757d;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📝 Todo App</h1>

        <!-- Auth Section -->
        <div class="auth-section active" id="authSection">
            <input type="email" id="authEmail" placeholder="Email">
            <input type="password" id="authPassword" placeholder="Password (min 6 ký tự)">
            <button onclick="signUp()">Đăng ký</button>
            <button onclick="signIn()">Đăng nhập</button>
        </div>

        <!-- App Section -->
        <div class="app-section" id="appSection">
            <div class="user-info">
                <span id="userEmail"></span>
                <button class="logout-btn" onclick="logout()">Đăng xuất</button>
            </div>

            <input type="text" id="taskInput" placeholder="Nhập task mới...">
            <button onclick="addTask()">➕ Thêm Task</button>

            <div id="taskList"></div>
        </div>
    </div>

    <script type="module" src="app.js"></script>
</body>
</html>`
            },
            {
                id: 'firebase-practice-js',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// app.js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { 
    getFirestore, 
    collection, 
    addDoc, 
    query,
    where,
    orderBy,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Firebase Config - THAY BẰNG CONFIG CỦA BẠN
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;

// ==================== AUTH ====================
window.signUp = async function() {
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert('✅ Đăng ký thành công!');
    } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
            alert('❌ Email đã được sử dụng!');
        } else if (error.code === 'auth/weak-password') {
            alert('❌ Password phải ít nhất 6 ký tự!');
        } else {
            alert('❌ Lỗi: ' + error.message);
        }
    }
}

window.signIn = async function() {
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        alert('❌ Email hoặc password không đúng!');
    }
}

window.logout = async function() {
    await signOut(auth);
}

// ⭐ Theo dõi trạng thái đăng nhập
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User đã đăng nhập
        currentUser = user;
        document.getElementById('authSection').classList.remove('active');
        document.getElementById('appSection').classList.add('active');
        document.getElementById('userEmail').textContent = user.email;
        loadTasks(); // Load tasks của user
    } else {
        // User chưa đăng nhập
        currentUser = null;
        document.getElementById('authSection').classList.add('active');
        document.getElementById('appSection').classList.remove('active');
    }
});

// ==================== TASKS ====================
window.addTask = async function() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (!taskText) {
        alert('⚠️ Vui lòng nhập nội dung task!');
        return;
    }

    try {
        await addDoc(collection(db, 'tasks'), {
            text: taskText,
            completed: false,
            userId: currentUser.uid,
            createdAt: new Date()
        });

        taskInput.value = '';
        console.log('✅ Đã thêm task!');
    } catch (error) {
        console.error('❌ Lỗi:', error);
        alert('Có lỗi xảy ra!');
    }
}

// Load và realtime update tasks
function loadTasks() {
    const q = query(
        collection(db, 'tasks'),
        where('userId', '==', currentUser.uid),
        orderBy('createdAt', 'desc')
    );

    // ⭐ onSnapshot: Tự động cập nhật khi có thay đổi
    onSnapshot(q, (snapshot) => {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';

        snapshot.forEach((doc) => {
            const task = doc.data();
            const taskElement = createTaskElement(doc.id, task);
            taskList.appendChild(taskElement);
        });
    });
}

function createTaskElement(id, task) {
    const div = document.createElement('div');
    div.className = 'task' + (task.completed ? ' completed' : '');
    div.innerHTML = \`
        <input type="checkbox" 
               \${task.completed ? 'checked' : ''}
               onchange="toggleTask('\${id}', \${!task.completed})">
        <span class="task-text">\${task.text}</span>
        <button class="delete-btn" onclick="deleteTask('\${id}')">🗑️</button>
    \`;
    return div;
}

window.toggleTask = async function(taskId, completed) {
    try {
        await updateDoc(doc(db, 'tasks', taskId), {
            completed: completed
        });
    } catch (error) {
        console.error('❌ Lỗi:', error);
    }
}

window.deleteTask = async function(taskId) {
    if (confirm('Bạn có chắc muốn xóa task này?')) {
        try {
            await deleteDoc(doc(db, 'tasks', taskId));
            console.log('✅ Đã xóa task!');
        } catch (error) {
            console.error('❌ Lỗi:', error);
        }
    }
}`
            },
            {
                id: 'firebase-practice-security',
                title: '',
                type: 'theory',
                subtitle: '🔒 Security Rules cho Todo App',
                content: `Để bảo mật app, bạn cần cập nhật Security Rules trong Firebase Console → Firestore Database → Rules:

<strong>Quy tắc:</strong>
• Chỉ user đã đăng nhập mới được thêm/sửa/xóa tasks
• Mỗi user chỉ thấy và quản lý tasks của chính mình`
            },
            {
                id: 'firebase-practice-rules',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Rules cho collection tasks
    match /tasks/{taskId} {
      // Cho phép read nếu userId trong document == user đang đăng nhập
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      
      // Cho phép create nếu đã đăng nhập và userId = user hiện tại
      allow create: if request.auth != null && 
                       request.resource.data.userId == request.auth.uid;
      
      // Cho phép update/delete nếu là owner của task
      allow update, delete: if request.auth != null && 
                               resource.data.userId == request.auth.uid;
    }
  }
}`
            },
            {
                id: 'firebase-practice-tips',
                title: '',
                type: 'info',
                infoType: 'tip',
                infoTitle: '💡 Thử thách mở rộng',
                infoContent: `<strong>Sau khi hoàn thành Todo App cơ bản, thử thêm các tính năng:</strong>
<br><br>
1️⃣ <strong>Phân loại tasks:</strong> Thêm field "category" (work, personal, urgent)
<br>
2️⃣ <strong>Deadline:</strong> Thêm ngày hết hạn cho task, đổi màu nếu quá hạn
<br>
3️⃣ <strong>Tìm kiếm:</strong> Filter tasks theo từ khóa
<br>
4️⃣ <strong>Statistics:</strong> Hiển thị số task hoàn thành / tổng số task
<br>
5️⃣ <strong>Upload ảnh:</strong> Cho phép đính kèm ảnh vào task (dùng Storage)
<br>
6️⃣ <strong>Share task:</strong> Cho phép chia sẻ task với user khác`
            }
        ]
    },

    lesson2: {
        number: 'Buổi 2',
        title: 'API & Call API bằng JavaScript',
        sections: [
            {
                id: 'api-objectives',
                title: '🎯 Mục tiêu buổi học',
                type: 'objectives',
                content: [
                    'Hiểu API và REST API là gì',
                    'Biết các HTTP methods: GET, POST, PUT, DELETE',
                    'Hiểu Request và Response',
                    'Sử dụng fetch() để gọi API',
                    'Làm việc với async/await',
                    'Xử lý lỗi khi call API',
                    'Thực hành với API thực tế'
                ]
            },
            {
                id: 'api-basics',
                title: '📖 Kiến thức API cơ bản',
                type: 'theory',
                subtitle: 'API là gì?',
                content: `<strong>API (Application Programming Interface)</strong> là cầu nối giúp các ứng dụng giao tiếp với nhau.

<strong>🌐 Ví dụ thực tế:</strong>
• Bạn mở app thời tiết → App gọi API → Lấy dữ liệu thời tiết → Hiển thị cho bạn
• Bạn đăng nhập Facebook → App gọi API xác thực → Trả về thông tin user
• Bạn thanh toán online → Website gọi API ngân hàng → Xử lý giao dịch

<strong>🔄 Cách API hoạt động:</strong>
1. Client (trình duyệt/app) gửi <strong>Request</strong> đến Server
2. Server xử lý request
3. Server gửi <strong>Response</strong> về cho Client
4. Client hiển thị dữ liệu cho user

<strong>📦 Dữ liệu API thường ở định dạng JSON:</strong>
JSON (JavaScript Object Notation) là định dạng dữ liệu phổ biến nhất cho API.`
            },
            {
                id: 'api-flow-diagram',
                title: '',
                type: 'diagram',
                diagramKey: 'apiFlow'
            },
            {
                id: 'api-rest',
                title: '',
                type: 'theory',
                subtitle: 'REST API là gì?',
                content: `<strong>REST (Representational State Transfer)</strong> là một kiểu thiết kế API phổ biến nhất hiện nay.

<strong>📋 Đặc điểm của REST API:</strong>
• Sử dụng URL để định danh tài nguyên
• Sử dụng HTTP methods để thao tác
• Stateless - Server không lưu trạng thái client
• Response thường là JSON

<strong>Ví dụ URL REST API:</strong>
<code>
GET    /api/users          → Lấy tất cả users
GET    /api/users/123      → Lấy user có id 123
POST   /api/users          → Tạo user mới
PUT    /api/users/123      → Cập nhật user 123
DELETE /api/users/123      → Xóa user 123
</code>`
            },
            {
                id: 'api-methods',
                title: '',
                type: 'diagram',
                diagramKey: 'httpMethods'
            },
            {
                id: 'api-request-response',
                title: '',
                type: 'theory',
                subtitle: 'Request & Response',
                content: `<strong>📤 Request (Yêu cầu) gồm:</strong>
• <strong>URL:</strong> Địa chỉ API (https://api.example.com/users)
• <strong>Method:</strong> GET, POST, PUT, DELETE
• <strong>Headers:</strong> Thông tin bổ sung (Content-Type, Authorization...)
• <strong>Body:</strong> Dữ liệu gửi đi (chỉ với POST, PUT)

<strong>📥 Response (Phản hồi) gồm:</strong>
• <strong>Status Code:</strong> Mã trạng thái (200, 404, 500...)
• <strong>Headers:</strong> Thông tin về response
• <strong>Body:</strong> Dữ liệu trả về (thường là JSON)

<strong>📊 Các Status Code phổ biến:</strong>
• <strong style="color: #10b981">200 OK:</strong> Thành công
• <strong style="color: #10b981">201 Created:</strong> Tạo mới thành công
• <strong style="color: #f59e0b">400 Bad Request:</strong> Request không hợp lệ
• <strong style="color: #f59e0b">401 Unauthorized:</strong> Chưa xác thực
• <strong style="color: #f59e0b">404 Not Found:</strong> Không tìm thấy
• <strong style="color: #ef4444">500 Internal Server Error:</strong> Lỗi server`
            },
            {
                id: 'api-fetch',
                title: '⚡ Call API với fetch()',
                type: 'theory',
                subtitle: 'fetch() là gì?',
                content: `<strong>fetch()</strong> là hàm built-in của JavaScript để gọi API. Nó trả về một <strong>Promise</strong>.

<strong>🔄 Promise là gì?</strong>
Promise đại diện cho một giá trị có thể có trong tương lai:
• <strong>Pending:</strong> Đang chờ xử lý
• <strong>Fulfilled:</strong> Thành công → trả về kết quả
• <strong>Rejected:</strong> Thất bại → trả về lỗi

<strong>⚡ async/await giúp code dễ đọc hơn:</strong>
Thay vì dùng .then().catch(), ta dùng async/await để code trông giống như đồng bộ.`
            },
            {
                id: 'api-fetch-diagram',
                title: '',
                type: 'diagram',
                diagramKey: 'fetchFlow'
            },
            {
                id: 'api-fetch-get',
                title: '',
                type: 'theory',
                subtitle: '📥 GET Request - Lấy dữ liệu',
                content: ''
            },
            {
                id: 'api-fetch-get-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== GET Request cơ bản ====================
async function getUsers() {
  try {
    // Gọi API
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    // Kiểm tra response có ok không
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    // Chuyển response sang JSON
    const users = await response.json();
    
    console.log('✅ Danh sách users:', users);
    return users;
    
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
  }
}

// GET với query parameters
async function searchUsers(name) {
  const response = await fetch(\`https://api.example.com/users?search=\${name}\`);
  const data = await response.json();
  return data;
}

// GET một item theo ID
async function getUserById(id) {
  const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
  const user = await response.json();
  console.log('👤 User:', user);
  return user;
}

// Gọi hàm
getUsers();
getUserById(1);`
            },
            {
                id: 'api-fetch-post',
                title: '',
                type: 'theory',
                subtitle: '📤 POST Request - Tạo mới dữ liệu',
                content: ''
            },
            {
                id: 'api-fetch-post-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== POST Request ====================
async function createUser(userData) {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',  // Phương thức POST
      headers: {
        'Content-Type': 'application/json',  // Báo server dữ liệu là JSON
      },
      body: JSON.stringify(userData)  // Chuyển object sang JSON string
    });
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const newUser = await response.json();
    console.log('✅ Đã tạo user:', newUser);
    return newUser;
    
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
  }
}

// Sử dụng
createUser({
  name: 'Nguyễn Văn A',
  email: 'a@email.com',
  phone: '0123456789'
});

// POST với form data
async function submitForm(formData) {
  const response = await fetch('/api/submit', {
    method: 'POST',
    body: formData  // FormData không cần JSON.stringify
  });
  return await response.json();
}`
            },
            {
                id: 'api-fetch-put-delete',
                title: '',
                type: 'theory',
                subtitle: '✏️ PUT & DELETE Request',
                content: ''
            },
            {
                id: 'api-fetch-put-delete-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== PUT Request - Cập nhật ====================
async function updateUser(id, newData) {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newData)
    });
    
    const updatedUser = await response.json();
    console.log('✅ Đã cập nhật:', updatedUser);
    return updatedUser;
    
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
  }
}

// PATCH - Cập nhật một phần
async function patchUser(id, partialData) {
  const response = await fetch(\`https://api.example.com/users/\${id}\`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(partialData)
  });
  return await response.json();
}

// ==================== DELETE Request - Xóa ====================
async function deleteUser(id) {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      console.log('🗑️ Đã xóa user!');
      return true;
    }
    return false;
    
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
  }
}

// Sử dụng
updateUser(1, { name: 'Tên mới', email: 'new@email.com' });
deleteUser(1);`
            },
            {
                id: 'api-error-handling',
                title: '🛡️ Xử lý lỗi khi call API',
                type: 'theory',
                subtitle: 'Các loại lỗi thường gặp',
                content: `<strong>⚠️ Các lỗi có thể xảy ra:</strong>

1. <strong>Network Error:</strong> Mất kết nối internet
2. <strong>Timeout:</strong> Server phản hồi quá lâu
3. <strong>HTTP Error:</strong> Server trả về lỗi (4xx, 5xx)
4. <strong>JSON Parse Error:</strong> Response không phải JSON hợp lệ
5. <strong>CORS Error:</strong> Bị chặn bởi chính sách cross-origin

<strong>✅ Best practices:</strong>
• Luôn dùng try/catch
• Kiểm tra response.ok
• Hiển thị thông báo lỗi cho user
• Có loading state khi đang call API`
            },
            {
                id: 'api-error-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Xử lý lỗi hoàn chỉnh ====================
async function fetchWithErrorHandling(url, options = {}) {
  // Hiển thị loading
  showLoading(true);
  
  try {
    // Thêm timeout 10 giây
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    // Kiểm tra HTTP status
    if (!response.ok) {
      // Xử lý các status code khác nhau
      switch (response.status) {
        case 400:
          throw new Error('Dữ liệu không hợp lệ!');
        case 401:
          throw new Error('Vui lòng đăng nhập!');
        case 403:
          throw new Error('Bạn không có quyền truy cập!');
        case 404:
          throw new Error('Không tìm thấy dữ liệu!');
        case 500:
          throw new Error('Lỗi server, vui lòng thử lại sau!');
        default:
          throw new Error(\`Lỗi: \${response.status}\`);
      }
    }
    
    // Parse JSON
    const data = await response.json();
    return { success: true, data };
    
  } catch (error) {
    // Xử lý các loại lỗi
    if (error.name === 'AbortError') {
      return { success: false, error: 'Request timeout! Vui lòng thử lại.' };
    }
    
    if (error.message === 'Failed to fetch') {
      return { success: false, error: 'Không có kết nối internet!' };
    }
    
    return { success: false, error: error.message };
    
  } finally {
    // Tắt loading (luôn chạy dù success hay error)
    showLoading(false);
  }
}

// Sử dụng
async function loadUsers() {
  const result = await fetchWithErrorHandling('https://api.example.com/users');
  
  if (result.success) {
    displayUsers(result.data);
  } else {
    showError(result.error);
  }
}`
            },
            {
                id: 'api-practice',
                title: '🔥 Thực hành với API thực tế',
                type: 'theory',
                subtitle: 'Các API miễn phí để luyện tập',
                content: `<strong>📚 Danh sách API công khai (không cần API key):</strong>

• <a href="https://jsonplaceholder.typicode.com" target="_blank">JSONPlaceholder</a> - Fake REST API cho testing
• <a href="https://pokeapi.co" target="_blank">PokeAPI</a> - Dữ liệu Pokemon
• <a href="https://restcountries.com" target="_blank">REST Countries</a> - Thông tin các quốc gia
• <a href="https://api.github.com" target="_blank">GitHub API</a> - Dữ liệu GitHub

<strong>🔑 API cần key (miễn phí):</strong>
• <a href="https://openweathermap.org/api" target="_blank">OpenWeatherMap</a> - Thời tiết
• <a href="https://newsapi.org" target="_blank">NewsAPI</a> - Tin tức
• <a href="https://developers.giphy.com" target="_blank">Giphy API</a> - GIF ảnh động`
            },
            {
                id: 'api-practice-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Ví dụ: App tra cứu thời tiết ====================
const API_KEY = 'your_api_key_here';

async function getWeather(city) {
  try {
    const url = \`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${API_KEY}&units=metric&lang=vi\`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.cod === 200) {
      displayWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        wind: data.wind.speed
      });
    } else {
      showError('Không tìm thấy thành phố!');
    }
    
  } catch (error) {
    showError('Có lỗi xảy ra!');
  }
}

function displayWeather(weather) {
  document.getElementById('result').innerHTML = \`
    <h2>🌍 \${weather.city}</h2>
    <p>🌡️ Nhiệt độ: \${weather.temp}°C</p>
    <p>☁️ Thời tiết: \${weather.description}</p>
    <p>💧 Độ ẩm: \${weather.humidity}%</p>
    <p>💨 Gió: \${weather.wind} m/s</p>
  \`;
}

// ==================== Ví dụ: Tra cứu Pokemon ====================
async function getPokemon(name) {
  try {
    const response = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${name.toLowerCase()}\`);
    
    if (!response.ok) {
      throw new Error('Pokemon not found!');
    }
    
    const pokemon = await response.json();
    
    console.log(\`
      🎮 \${pokemon.name.toUpperCase()}
      📊 HP: \${pokemon.stats[0].base_stat}
      ⚔️ Attack: \${pokemon.stats[1].base_stat}
      🛡️ Defense: \${pokemon.stats[2].base_stat}
      🖼️ Image: \${pokemon.sprites.front_default}
    \`);
    
  } catch (error) {
    console.error('Không tìm thấy Pokemon!');
  }
}

getPokemon('pikachu');`
            },
            {
                id: 'api-exercises',
                title: '💪 Bài tập thực hành',
                type: 'exercises',
                content: [
                    '<strong>Bài 1 - GET:</strong> Sử dụng JSONPlaceholder API để lấy và hiển thị danh sách 10 users. Hiển thị name, email, company.',
                    '<strong>Bài 2 - POST:</strong> Tạo form thêm user mới. Khi submit, gọi POST API để tạo user (fake) và hiển thị kết quả.',
                    '<strong>Bài 3 - Pokemon App:</strong> Tạo app tra cứu Pokemon: Input nhập tên → Hiển thị ảnh, stats, abilities.',
                    '<strong>Bài 4 - Weather App:</strong> Đăng ký OpenWeatherMap API key. Tạo app tra cứu thời tiết theo thành phố.'
                ]
            },
            {
                id: 'api-tips',
                title: '💡 Gợi ý & Lỗi thường gặp',
                type: 'tips',
                content: [
                    {
                        icon: '💡',
                        text: 'Luôn check response.ok trước khi xử lý data. Không phải status nào cũng là thành công!'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>CORS Error:</strong> "Access-Control-Allow-Origin" - Server không cho phép request từ domain của bạn. Cần config server hoặc dùng proxy.'
                    },
                    {
                        icon: '💡',
                        text: 'Dùng JSON.stringify() để chuyển object thành string trước khi gửi trong body.'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>Lỗi "Unexpected token":</strong> Response không phải JSON hợp lệ. Check lại API URL và response type.'
                    },
                    {
                        icon: '💡',
                        text: 'API công khai để test: JSONPlaceholder, PokeAPI, REST Countries - không cần API key!'
                    },
                    {
                        icon: '⚠️',
                        text: 'Không bao giờ để API key trong code frontend cho production. Dùng backend proxy hoặc environment variables.'
                    }
                ]
            },
            {
                id: 'api-error-handling',
                title: '🛡️ Xử lý lỗi API chuyên nghiệp',
                type: 'theory',
                subtitle: 'Làm sao để app không crash?',
                content: `Khi call API, có rất nhiều điều có thể xảy ra sai:
• Không có kết nối mạng
• Server lỗi (500)
• Không tìm thấy endpoint (404)
• API trả về dữ liệu không đúng format
• Timeout (quá lâu không phản hồi)

<strong>✅ Best practices:</strong>
• Luôn dùng try/catch
• Check response.ok
• Có fallback UI khi lỗi
• Hiển thị thông báo lỗi rõ ràng cho user
• Retry logic cho network errors`
            },
            {
                id: 'api-error-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Wrapper function xử lý lỗi ====================
async function fetchWithErrorHandling(url, options = {}) {
  try {
    // Set timeout 10 giây
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    // Check HTTP status codes
    if (!response.ok) {
      switch (response.status) {
        case 400:
          throw new Error('Yêu cầu không hợp lệ (400)');
        case 401:
          throw new Error('Chưa xác thực (401)');
        case 403:
          throw new Error('Không có quyền truy cập (403)');
        case 404:
          throw new Error('Không tìm thấy (404)');
        case 500:
          throw new Error('Lỗi server (500)');
        default:
          throw new Error(\`HTTP Error: \${response.status}\`);
      }
    }
    
    // Parse JSON
    const data = await response.json();
    return { success: true, data };
    
  } catch (error) {
    // Xử lý các loại lỗi khác nhau
    if (error.name === 'AbortError') {
      return { 
        success: false, 
        error: 'Request timeout - Vui lòng thử lại' 
      };
    }
    
    if (!navigator.onLine) {
      return { 
        success: false, 
        error: 'Không có kết nối internet' 
      };
    }
    
    return { 
      success: false, 
      error: error.message || 'Có lỗi xảy ra' 
    };
  }
}

// ==================== Sử dụng ====================
async function loadUserData() {
  // Hiển thị loading
  showLoading();
  
  const result = await fetchWithErrorHandling('https://api.example.com/users');
  
  hideLoading();
  
  if (result.success) {
    displayUsers(result.data);
  } else {
    showError(result.error);
  }
}

// ==================== Retry logic ====================
async function fetchWithRetry(url, options = {}, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return await response.json();
      }
      
      // Nếu là lỗi client (4xx), không retry
      if (response.status >= 400 && response.status < 500) {
        throw new Error(\`Client Error: \${response.status}\`);
      }
      
      // Lỗi server (5xx), retry
      console.log(\`Retry \${i + 1}/\${maxRetries}...\`);
      
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error;
      }
      
      // Chờ trước khi retry (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}

// Sử dụng
try {
  const data = await fetchWithRetry('https://api.example.com/data');
  console.log('Success:', data);
} catch (error) {
  console.error('Failed after retries:', error);
}`
            },
            {
                id: 'api-realworld',
                title: '🌍 API thực tế phổ biến',
                type: 'theory',
                subtitle: 'APIs bạn có thể dùng ngay',
                content: `<strong>📚 API công khai (không cần key):</strong>
• <strong>JSONPlaceholder:</strong> Fake data để test (users, posts, comments)
• <strong>REST Countries:</strong> Thông tin các quốc gia
• <strong>PokeAPI:</strong> Thông tin Pokemon
• <strong>Dog CEO:</strong> Ảnh chó ngẫu nhiên
• <strong>Advice Slip:</strong> Lời khuyên ngẫu nhiên

<strong>🔑 API cần key (free tier):</strong>
• <strong>OpenWeatherMap:</strong> Dữ liệu thời tiết
• <strong>NewsAPI:</strong> Tin tức toàn cầu
• <strong>GitHub API:</strong> Dữ liệu repository, users
• <strong>Gemini API:</strong> AI chatbot
• <strong>Unsplash:</strong> Ảnh chất lượng cao`
            },
            {
                id: 'api-realworld-examples',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== REST Countries API ====================
async function getCountryInfo(countryName) {
  const response = await fetch(\`https://restcountries.com/v3.1/name/\${countryName}\`);
  const data = await response.json();
  
  const country = data[0];
  console.log(\`
    🏴 \${country.name.common}
    🌍 Region: \${country.region}
    👥 Population: \${country.population.toLocaleString()}
    🗣️ Languages: \${Object.values(country.languages).join(', ')}
    💰 Currencies: \${Object.keys(country.currencies).join(', ')}
    🏙️ Capital: \${country.capital[0]}
  \`);
}

getCountryInfo('vietnam');

// ==================== Dog CEO API ====================
async function getRandomDogImage() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');
  const data = await response.json();
  
  // Hiển thị ảnh
  const img = document.createElement('img');
  img.src = data.message;
  img.style.width = '300px';
  document.body.appendChild(img);
}

// ==================== Advice Slip API ====================
async function getRandomAdvice() {
  const response = await fetch('https://api.adviceslip.com/advice');
  const data = await response.json();
  
  console.log('💡 Advice:', data.slip.advice);
}

// ==================== GitHub API ====================
async function getGitHubUser(username) {
  const response = await fetch(\`https://api.github.com/users/\${username}\`);
  const user = await response.json();
  
  console.log(\`
    👤 \${user.name}
    🏢 \${user.company || 'No company'}
    📍 \${user.location || 'Unknown'}
    📚 Public repos: \${user.public_repos}
    👥 Followers: \${user.followers}
  \`);
}

getGitHubUser('github');

// ==================== OpenWeatherMap API (cần key) ====================
async function getWeather(city, apiKey) {
  const url = \`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${apiKey}&units=metric&lang=vi\`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.cod === 200) {
    console.log(\`
      🌡️ \${data.name}: \${data.main.temp}°C
      🌤️ \${data.weather[0].description}
      💨 Wind: \${data.wind.speed} m/s
      💧 Humidity: \${data.main.humidity}%
    \`);
  }
}

// Lấy API key miễn phí tại: https://openweathermap.org/api`
            },
            {
                id: 'api-practice',
                title: '🏗️ Bài tập: Weather Dashboard',
                type: 'theory',
                subtitle: 'Xây dựng ứng dụng thời tiết',
                content: `Trong phần này, chúng ta sẽ xây dựng một <strong>Weather Dashboard</strong> hoàn chỉnh:

<strong>✨ Tính năng:</strong>
• Tra cứu thời tiết theo tên thành phố
• Hiển thị nhiệt độ, độ ẩm, tốc độ gió
• Icon thời tiết
• Lưu lịch sử tìm kiếm
• Responsive design

<strong>📋 Chuẩn bị:</strong>
1. Đăng ký tài khoản tại <a href="https://openweathermap.org" target="_blank">openweathermap.org</a>
2. Lấy API Key (miễn phí)
3. Tạo folder mới cho project`
            },
            {
                id: 'api-practice-html',
                title: '',
                type: 'code',
                language: 'html',
                code: `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Weather Dashboard</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        .container {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            max-width: 500px;
            width: 100%;
        }
        h1 {
            text-align: center;
            color: #667eea;
            margin-bottom: 30px;
        }
        .search-box {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
        }
        input {
            flex: 1;
            padding: 12px 15px;
            border: 2px solid #ddd;
            border-radius: 10px;
            font-size: 16px;
        }
        button {
            padding: 12px 25px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            font-size: 16px;
            transition: 0.3s;
        }
        button:hover { background: #5568d3; }
        .weather-card {
            display: none;
            text-align: center;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 15px;
            color: white;
        }
        .weather-card.show { display: block; }
        .city-name {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .temperature {
            font-size: 64px;
            font-weight: bold;
            margin: 20px 0;
        }
        .description {
            font-size: 20px;
            text-transform: capitalize;
            margin-bottom: 20px;
        }
        .details {
            display: flex;
            justify-content: space-around;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid rgba(255,255,255,0.3);
        }
        .detail-item {
            text-align: center;
        }
        .detail-label {
            font-size: 14px;
            opacity: 0.8;
        }
        .detail-value {
            font-size: 20px;
            font-weight: bold;
            margin-top: 5px;
        }
        .error {
            display: none;
            padding: 15px;
            background: #f44336;
            color: white;
            border-radius: 10px;
            text-align: center;
            margin-bottom: 20px;
        }
        .error.show { display: block; }
        .loading {
            text-align: center;
            color: #667eea;
            font-size: 18px;
            display: none;
        }
        .loading.show { display: block; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🌤️ Weather Dashboard</h1>
        
        <div class="search-box">
            <input 
                type="text" 
                id="cityInput" 
                placeholder="Nhập tên thành phố..."
                onkeypress="if(event.key==='Enter') getWeather()">
            <button onclick="getWeather()">🔍 Tìm</button>
        </div>

        <div class="error" id="error"></div>
        <div class="loading" id="loading">Đang tải...</div>

        <div class="weather-card" id="weatherCard">
            <div class="city-name" id="cityName"></div>
            <div class="temperature" id="temperature"></div>
            <div class="description" id="description"></div>
            <img id="weatherIcon" alt="weather icon">
            
            <div class="details">
                <div class="detail-item">
                    <div class="detail-label">Độ ẩm</div>
                    <div class="detail-value" id="humidity"></div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Gió</div>
                    <div class="detail-value" id="wind"></div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Cảm giác</div>
                    <div class="detail-value" id="feelsLike"></div>
                </div>
            </div>
        </div>
    </div>

    <script src="weather.js"></script>
</body>
</html>`
            },
            {
                id: 'api-practice-js',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// weather.js

// ⚠️ QUAN TRỌNG: Thay YOUR_API_KEY bằng key thật của bạn
const API_KEY = 'YOUR_API_KEY';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    
    if (!city) {
        showError('Vui lòng nhập tên thành phố!');
        return;
    }

    hideAll();
    showLoading();

    try {
        const url = \`\${API_URL}?q=\${city}&appid=\${API_KEY}&units=metric&lang=vi\`;
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Không tìm thấy thành phố!');
            } else if (response.status === 401) {
                throw new Error('API Key không hợp lệ!');
            } else {
                throw new Error('Có lỗi xảy ra!');
            }
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

function displayWeather(data) {
    // Cập nhật UI
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('temperature').textContent = \`\${Math.round(data.main.temp)}°C\`;
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = \`\${data.main.humidity}%\`;
    document.getElementById('wind').textContent = \`\${data.wind.speed} m/s\`;
    document.getElementById('feelsLike').textContent = \`\${Math.round(data.main.feels_like)}°C\`;
    
    // Icon thời tiết
    const iconCode = data.weather[0].icon;
    const iconUrl = \`https://openweathermap.org/img/wn/\${iconCode}@2x.png\`;
    document.getElementById('weatherIcon').src = iconUrl;

    // Hiển thị card
    document.getElementById('weatherCard').classList.add('show');
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

function showLoading() {
    document.getElementById('loading').classList.add('show');
}

function hideLoading() {
    document.getElementById('loading').classList.remove('show');
}

function hideAll() {
    document.getElementById('error').classList.remove('show');
    document.getElementById('weatherCard').classList.remove('show');
    document.getElementById('loading').classList.remove('show');
}

// Lưu lịch sử tìm kiếm vào localStorage
function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem('weatherHistory') || '[]');
    
    // Thêm vào đầu mảng, giới hạn 5 item
    history = [city, ...history.filter(c => c !== city)].slice(0, 5);
    
    localStorage.setItem('weatherHistory', JSON.stringify(history));
}

// Load mặc định khi mở trang
window.addEventListener('load', () => {
    // Có thể load thời tiết mặc định
    // document.getElementById('cityInput').value = 'Hanoi';
    // getWeather();
});`
            },
            {
                id: 'api-practice-tips',
                title: '',
                type: 'info',
                infoType: 'tip',
                infoTitle: '💡 Thử thách mở rộng',
                infoContent: `<strong>Sau khi hoàn thành Weather App cơ bản, thử thêm:</strong>
<br><br>
1️⃣ <strong>Forecast 5 ngày:</strong> Dùng API \`/forecast\` để hiển thị dự báo
<br>
2️⃣ <strong>Geolocation:</strong> Tự động lấy thời tiết vị trí hiện tại
<br>
3️⃣ <strong>Unit toggle:</strong> Chuyển đổi °C / °F
<br>
4️⃣ <strong>History:</strong> Hiển thị lịch sử tìm kiếm, click để load lại
<br>
5️⃣ <strong>Multiple cities:</strong> So sánh thời tiết nhiều thành phố
<br>
6️⃣ <strong>Charts:</strong> Vẽ biểu đồ nhiệt độ theo giờ (dùng Chart.js)`
            }
        ]
    },

    lesson3: {
        number: 'Buổi 3',
        title: 'Tích hợp Gemini API - Xây dựng Chatbot',
        sections: [
            {
                id: 'chatbot-objectives',
                title: '🎯 Mục tiêu buổi học',
                type: 'objectives',
                content: [
                    'Hiểu Gemini API và cách hoạt động',
                    'Lấy API Key từ Google AI Studio',
                    'Xây dựng chatbot đơn giản với UI',
                    'Gửi prompt và nhận response từ AI',
                    'Kết hợp Firebase Auth với Chatbot',
                    'Lưu lịch sử chat vào Firestore',
                    'Hoàn thiện dự án và deploy'
                ]
            },
            {
                id: 'gemini-intro',
                title: '🤖 Giới thiệu Gemini API',
                type: 'theory',
                subtitle: 'Gemini là gì?',
                content: `<strong>Gemini</strong> là mô hình AI tiên tiến của Google, có khả năng hiểu và tạo ra văn bản tự nhiên, code, và nhiều hơn nữa.

<strong>🧠 Gemini API cho phép bạn:</strong>
• Tạo chatbot thông minh
• Generate nội dung tự động
• Phân tích và tóm tắt văn bản
• Trả lời câu hỏi
• Hỗ trợ coding

<strong>📊 Các phiên bản Gemini:</strong>
• <strong>Gemini Pro:</strong> Phù hợp đa số use cases, miễn phí
• <strong>Gemini Pro Vision:</strong> Xử lý cả text và hình ảnh
• <strong>Gemini Ultra:</strong> Mạnh nhất, dành cho doanh nghiệp`
            },
            {
                id: 'chatbot-flow',
                title: '',
                type: 'diagram',
                diagramKey: 'chatbotFlow'
            },
            {
                id: 'gemini-setup',
                title: '🔑 Lấy API Key',
                type: 'steps',
                steps: [
                    {
                        title: 'Truy cập Google AI Studio',
                        description: 'Vào <a href="https://makersuite.google.com/app/apikey" target="_blank">Google AI Studio</a> và đăng nhập bằng tài khoản Google.'
                    },
                    {
                        title: 'Tạo API Key',
                        description: 'Click "Get API Key" → "Create API key in new project" hoặc chọn project có sẵn.'
                    },
                    {
                        title: 'Copy API Key',
                        description: 'Sao chép API key được tạo. LƯU Ý: Không chia sẻ key này với ai!'
                    },
                    {
                        title: 'Test API Key',
                        description: 'Có thể test trực tiếp trong AI Studio bằng cách chat thử với model.'
                    }
                ]
            },
            {
                id: 'gemini-key-warning',
                title: '',
                type: 'info',
                infoType: 'danger',
                infoTitle: 'Bảo mật API Key',
                infoContent: 'KHÔNG BAO GIỜ commit API key lên GitHub hay chia sẻ công khai. Trong production, luôn dùng backend proxy hoặc environment variables để ẩn API key.'
            },
            {
                id: 'chatbot-build',
                title: '🛠️ Xây dựng Chatbot',
                type: 'theory',
                subtitle: 'Bước 1: Call Gemini API',
                content: `Chúng ta sẽ sử dụng <strong>REST API</strong> để gọi Gemini. Endpoint chính:
<code>https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent</code>

<strong>📋 Request body cần có:</strong>
• <strong>contents:</strong> Mảng các messages (role + parts)
• <strong>generationConfig:</strong> Cấu hình response (temperature, maxOutputTokens...)
• <strong>safetySettings:</strong> Cài đặt an toàn nội dung`
            },
            {
                id: 'chatbot-api-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Gọi Gemini API ====================
const API_KEY = 'YOUR_API_KEY_HERE';
const API_URL = \`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=\${API_KEY}\`;

async function sendMessage(userMessage) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: userMessage
          }]
        }],
        generationConfig: {
          temperature: 0.7,        // Độ sáng tạo (0-1)
          topK: 40,                // Số lượng token xem xét
          topP: 0.95,              // Xác suất tích lũy
          maxOutputTokens: 1024,   // Độ dài tối đa response
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    // Kiểm tra có lỗi không
    if (data.error) {
      throw new Error(data.error.message);
    }
    
    // Lấy text response
    const aiResponse = data.candidates[0].content.parts[0].text;
    console.log('🤖 AI:', aiResponse);
    return aiResponse;

  } catch (error) {
    console.error('❌ Lỗi:', error);
    return 'Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!';
  }
}

// Test
sendMessage('Xin chào! Bạn là ai?');`
            },
            {
                id: 'chatbot-context',
                title: '',
                type: 'theory',
                subtitle: 'Bước 2: Giữ ngữ cảnh hội thoại',
                content: `Để chatbot nhớ các tin nhắn trước đó, chúng ta cần gửi <strong>toàn bộ lịch sử hội thoại</strong> trong mỗi request.

<strong>Cấu trúc contents:</strong>
<code>
[
  { role: "user", parts: [{ text: "Xin chào" }] },
  { role: "model", parts: [{ text: "Chào bạn!" }] },
  { role: "user", parts: [{ text: "Bạn tên gì?" }] }
]
</code>`
            },
            {
                id: 'chatbot-context-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Chatbot với ngữ cảnh ====================
class Chatbot {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.apiUrl = \`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=\${apiKey}\`;
    this.history = [];  // Lưu lịch sử hội thoại
    
    // System prompt (tùy chọn)
    this.systemPrompt = "Bạn là trợ lý AI thân thiện, trả lời bằng tiếng Việt, ngắn gọn và hữu ích.";
  }

  async sendMessage(userMessage) {
    // Thêm tin nhắn user vào history
    this.history.push({
      role: "user",
      parts: [{ text: userMessage }]
    });

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: this.history,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          }
        })
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const aiResponse = data.candidates[0].content.parts[0].text;
      
      // Thêm response AI vào history
      this.history.push({
        role: "model",
        parts: [{ text: aiResponse }]
      });

      return aiResponse;

    } catch (error) {
      // Xóa tin nhắn user nếu có lỗi
      this.history.pop();
      throw error;
    }
  }

  clearHistory() {
    this.history = [];
    console.log('🗑️ Đã xóa lịch sử chat');
  }
}

// Sử dụng
const chatbot = new Chatbot('YOUR_API_KEY');

async function chat(message) {
  const reply = await chatbot.sendMessage(message);
  console.log('🤖:', reply);
}

chat('Xin chào!');
// Sau đó: chat('Tôi tên là An'); 
// AI sẽ nhớ tên bạn!`
            },
            {
                id: 'chatbot-ui',
                title: '',
                type: 'theory',
                subtitle: 'Bước 3: Tạo giao diện Chat UI',
                content: ''
            },
            {
                id: 'chatbot-html',
                title: '',
                type: 'code',
                language: 'html',
                code: `<!-- ==================== Chat UI HTML ==================== -->
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Chatbot</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: 'Segoe UI', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }
    
    .chat-container {
      width: 100%;
      max-width: 500px;
      background: white;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      overflow: hidden;
    }
    
    .chat-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      text-align: center;
    }
    
    .chat-header h1 { font-size: 1.5rem; }
    
    .chat-messages {
      height: 400px;
      overflow-y: auto;
      padding: 20px;
      background: #f8f9fa;
    }
    
    .message {
      margin-bottom: 15px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    
    .message.user { flex-direction: row-reverse; }
    
    .message-content {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 18px;
      line-height: 1.5;
    }
    
    .message.user .message-content {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-bottom-right-radius: 4px;
    }
    
    .message.bot .message-content {
      background: white;
      color: #333;
      border-bottom-left-radius: 4px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
    }
    
    .chat-input {
      display: flex;
      padding: 20px;
      gap: 10px;
      border-top: 1px solid #eee;
    }
    
    .chat-input input {
      flex: 1;
      padding: 12px 20px;
      border: 2px solid #eee;
      border-radius: 25px;
      font-size: 1rem;
      outline: none;
      transition: border-color 0.3s;
    }
    
    .chat-input input:focus { border-color: #667eea; }
    
    .chat-input button {
      padding: 12px 25px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 25px;
      cursor: pointer;
      font-weight: bold;
      transition: transform 0.2s;
    }
    
    .chat-input button:hover { transform: scale(1.05); }
    .chat-input button:disabled { opacity: 0.6; cursor: not-allowed; }
    
    .typing-indicator {
      display: none;
      padding: 12px 16px;
      background: white;
      border-radius: 18px;
      color: #666;
    }
    
    .typing-indicator.show { display: inline-block; }
  </style>
</head>
<body>
  <div class="chat-container">
    <div class="chat-header">
      <h1>🤖 AI Chatbot</h1>
      <p>Powered by Gemini</p>
    </div>
    
    <div class="chat-messages" id="chatMessages">
      <div class="message bot">
        <div class="avatar">🤖</div>
        <div class="message-content">
          Xin chào! Tôi là AI Assistant. Bạn cần giúp gì?
        </div>
      </div>
    </div>
    
    <div class="chat-input">
      <input type="text" id="messageInput" placeholder="Nhập tin nhắn..." />
      <button id="sendBtn" onclick="handleSend()">Gửi</button>
    </div>
  </div>
  
  <script src="chatbot.js"></script>
</body>
</html>`
            },
            {
                id: 'chatbot-js',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== chatbot.js ====================
const API_KEY = 'YOUR_API_KEY_HERE';
const chatbot = new Chatbot(API_KEY);

const messagesContainer = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

// Thêm tin nhắn vào UI
function addMessage(text, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = \`message \${isUser ? 'user' : 'bot'}\`;
  
  messageDiv.innerHTML = \`
    <div class="avatar">\${isUser ? '👤' : '🤖'}</div>
    <div class="message-content">\${formatMessage(text)}</div>
  \`;
  
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Format message (hỗ trợ markdown cơ bản)
function formatMessage(text) {
  return text
    .replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>')  // Bold
    .replace(/\\*(.*?)\\*/g, '<em>$1</em>')               // Italic
    .replace(/\`(.*?)\`/g, '<code>$1</code>')            // Code
    .replace(/\\n/g, '<br>');                            // Line breaks
}

// Hiển thị typing indicator
function showTyping(show) {
  let typing = document.querySelector('.typing-indicator');
  
  if (!typing) {
    const div = document.createElement('div');
    div.className = 'message bot';
    div.innerHTML = \`
      <div class="avatar">🤖</div>
      <div class="typing-indicator">Đang trả lời...</div>
    \`;
    messagesContainer.appendChild(div);
    typing = div.querySelector('.typing-indicator');
  }
  
  typing.classList.toggle('show', show);
  if (show) {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// Xử lý gửi tin nhắn
async function handleSend() {
  const message = messageInput.value.trim();
  if (!message) return;
  
  // Hiển thị tin nhắn user
  addMessage(message, true);
  messageInput.value = '';
  
  // Disable input
  sendBtn.disabled = true;
  messageInput.disabled = true;
  showTyping(true);
  
  try {
    // Gọi API
    const response = await chatbot.sendMessage(message);
    
    // Hiển thị response
    showTyping(false);
    addMessage(response);
    
  } catch (error) {
    showTyping(false);
    addMessage('❌ Có lỗi xảy ra. Vui lòng thử lại!');
    console.error(error);
  }
  
  // Enable input
  sendBtn.disabled = false;
  messageInput.disabled = false;
  messageInput.focus();
}

// Gửi khi nhấn Enter
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !sendBtn.disabled) {
    handleSend();
  }
});`
            },
            {
                id: 'chatbot-firebase',
                title: '🔥 Kết hợp với Firebase',
                type: 'theory',
                subtitle: 'Lưu lịch sử chat vào Firestore',
                content: `Để lưu lịch sử chat, chúng ta sẽ:
1. Yêu cầu user đăng nhập (Firebase Auth)
2. Lưu mỗi tin nhắn vào Firestore
3. Load lịch sử khi user quay lại

<strong>Cấu trúc Firestore:</strong>
<code>
chats (collection)
  └── {chatId} (document)
        ├── oderId
        ├── userId
        ├── messages: [
        │     { role: "user", text: "...", timestamp: ... },
        │     { role: "model", text: "...", timestamp: ... }
        │   ]
        └── createdAt
</code>`
            },
            {
                id: 'chatbot-firebase-code',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== Chatbot + Firebase ====================
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, addDoc, query, where, orderBy, getDocs, updateDoc, doc } from 'firebase/firestore';

const auth = getAuth();
const db = getFirestore();

let currentUser = null;
let currentChatId = null;

// Theo dõi trạng thái đăng nhập
onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    console.log('👤 Đã đăng nhập:', user.email);
    
    // Load hoặc tạo chat mới
    await initChat();
  } else {
    currentUser = null;
    // Redirect to login
    window.location.href = '/login.html';
  }
});

// Khởi tạo chat
async function initChat() {
  // Tạo chat session mới
  const chatRef = await addDoc(collection(db, 'chats'), {
    oderId
    createdAt: new Date(),
    messages: []
  });
  
  currentChatId = chatRef.id;
  console.log('💬 Chat ID:', currentChatId);
}

// Lưu tin nhắn vào Firestore
async function saveMessage(role, text) {
  if (!currentChatId) return;
  
  const chatRef = doc(db, 'chats', currentChatId);
  const chatDoc = await getDoc(chatRef);
  const messages = chatDoc.data().messages || [];
  
  messages.push({
    role,
    text,
    timestamp: new Date()
  });
  
  await updateDoc(chatRef, { messages });
}

// Gửi tin nhắn (cập nhật)
async function handleSend() {
  const message = messageInput.value.trim();
  if (!message || !currentUser) return;
  
  addMessage(message, true);
  await saveMessage('user', message);  // Lưu vào Firestore
  
  messageInput.value = '';
  showTyping(true);
  
  try {
    const response = await chatbot.sendMessage(message);
    showTyping(false);
    addMessage(response);
    await saveMessage('model', response);  // Lưu response
    
  } catch (error) {
    showTyping(false);
    addMessage('❌ Có lỗi xảy ra!');
  }
}

// Load lịch sử chat
async function loadChatHistory(chatId) {
  const chatRef = doc(db, 'chats', chatId);
  const chatDoc = await getDoc(chatRef);
  
  if (chatDoc.exists()) {
    const messages = chatDoc.data().messages || [];
    
    messages.forEach(msg => {
      addMessage(msg.text, msg.role === 'user');
      chatbot.history.push({
        role: msg.role,
        parts: [{ text: msg.text }]
      });
    });
  }
}`
            },
            {
                id: 'chatbot-architecture',
                title: '',
                type: 'diagram',
                diagramKey: 'fullStackArchitecture'
            },
            {
                id: 'chatbot-deploy',
                title: '🚀 Deploy lên Firebase Hosting',
                type: 'theory',
                subtitle: 'Hoàn thiện và deploy',
                content: `<strong>Checklist trước khi deploy:</strong>
✅ Đã test authentication (đăng ký, đăng nhập, đăng xuất)
✅ Chat hoạt động tốt
✅ Lịch sử được lưu vào Firestore
✅ Security Rules đã cập nhật (không còn test mode)
✅ Giao diện responsive

<strong>Deploy:</strong>
<code>
firebase init hosting
firebase deploy
</code>

<strong>Kết quả:</strong>
🎉 Website của bạn sẽ có URL: https://your-project.web.app`
            },
            {
                id: 'chatbot-exercises',
                title: '💪 Bài tập thực hành',
                type: 'exercises',
                content: [
                    '<strong>Bài 1:</strong> Xây dựng chatbot hoàn chỉnh với UI đẹp. Test với nhiều câu hỏi khác nhau, thử các edge cases.',
                    '<strong>Bài 2:</strong> Thêm nút "New Chat" để tạo cuộc hội thoại mới và nút "Xóa lịch sử" để xóa chat hiện tại.',
                    '<strong>Bài 3:</strong> Thêm tính năng hiển thị danh sách các cuộc chat cũ trong sidebar, cho phép chuyển đổi giữa các chat.',
                    '<strong>Bài 4:</strong> Deploy website lên Firebase Hosting và chia sẻ link với bạn bè để test.'
                ]
            },
            {
                id: 'chatbot-tips',
                title: '💡 Gợi ý & Lỗi thường gặp',
                type: 'tips',
                content: [
                    {
                        icon: '💡',
                        text: 'Không bao giờ commit API key lên GitHub. Dùng environment variables hoặc backend proxy.'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>Lỗi 429 (Too Many Requests):</strong> Bạn đã gọi API quá nhiều. Gemini có giới hạn free tier (60 requests/phút).'
                    },
                    {
                        icon: '💡',
                        text: 'Thêm rate limiting để tránh spam: giới hạn số message/phút cho mỗi user.'
                    },
                    {
                        icon: '⚠️',
                        text: '<strong>Lỗi "API key not valid":</strong> Kiểm tra lại API key và đảm bảo đã enable Generative Language API.'
                    },
                    {
                        icon: '💡',
                        text: 'Có thể thêm system prompt để chatbot có personality riêng: "Bạn là trợ lý thân thiện, vui vẻ..."'
                    },
                    {
                        icon: '⚠️',
                        text: 'Firestore có giới hạn 1 write/second cho mỗi document. Dùng batch writes hoặc tạo subcollection nếu cần.'
                    }
                ]
            }
        ]
    },

    // Buổi 4: CRUD - Content loaded from content-crud.js
    // lessonCRUD will be merged at runtime from content-crud.js
    // Use: window.lessonCRUD
    lessonCRUD: null,  // Placeholder - will be populated from content-crud.js

    // ===================================
    // BONUS: Debug & Best Practices
    // ===================================
    lessonDebug: {
        number: 'Bonus',
        title: 'Debug & Best Practices',
        sections: [
            {
                id: 'debug-common-errors',
                title: '🐛 Lỗi thường gặp và cách sửa',
                type: 'theory',
                subtitle: 'Firebase & API Errors',
                content: `Khi làm việc với Firebase và API, bạn sẽ gặp nhiều lỗi. Dưới đây là các lỗi phổ biến nhất và cách khắc phục:`
            },
            {
                id: 'debug-firebase-errors',
                title: '',
                type: 'code',
                language: 'javascript',
                code: `// ==================== FIREBASE ERRORS ====================

// ❌ Lỗi 1: "Permission denied" khi đọc/ghi Firestore
// Nguyên nhân: Security Rules không cho phép
// Giải pháp:
// 1. Kiểm tra user đã đăng nhập chưa
const auth = getAuth();
const user = auth.currentUser;
if (!user) {
  console.error('User chưa đăng nhập!');
  return;
}

// 2. Kiểm tra Security Rules trong Firebase Console
// Firestore Database → Rules → Sửa rules phù hợp

// ❌ Lỗi 2: "auth/email-already-in-use"`
            },
            {
                id: 'debug-tools',
                title: '🔧 Developer Tools cho Debug',
                type: 'theory',
                subtitle: 'Chrome DevTools là bạn thân nhất',
                content: `<strong>Mở DevTools:</strong> F12 hoặc Right-click → Inspect

<strong>📋 Các tab quan trọng:</strong>

<strong>1. Console:</strong>
• Xem logs, errors, warnings
• Test code trực tiếp`
            }
        ]
    },

    // ===================================
    // BONUS: Debug & Best Practices
    // ===================================
    // Content cleaned - using lessonDebug defined later in file

    placeholder_removed: true,
    // Cleaned - CSS junk removed

    // ===================================
    // BONUS: Git & GitHub
    // ===================================
    lesson4: {
        number: 'Bonus',
        title: 'Git & GitHub - Quản lý mã nguồn',
        sections: [
            {
                id: 'git-intro',
                title: '🎯 Git là gì?',
                type: 'theory',
                subtitle: 'Hệ thống quản lý phiên bản',
                content: `<strong>Git</strong> là hệ thống quản lý phiên bản (Version Control System) phổ biến nhất thế giới, được tạo bởi Linus Torvalds (người tạo ra Linux).

<strong>🤔 Tại sao cần Git?</strong>
Hãy tưởng tượng bạn đang làm dự án và muốn:`
            },
            {
                id: 'git-install',
                title: '⚙️ Cài đặt Git',
                type: 'steps',
                steps: [
                    {
                        title: 'Tải Git',
                        description: 'Truy cập <a href="https://git-scm.com/downloads" target="_blank">git-scm.com/downloads</a> và tải phiên bản phù hợp.'
                    },
                    {
                        title: 'Cài đặt (Windows)',
                        description: 'Chạy file cài đặt, giữ nguyên các tùy chọn mặc định và click Next → Install.'
                    },
                    {
                        title: 'Kiểm tra cài đặt',
                        description: 'Mở Terminal/Git Bash và gõ: <code>git --version</code>.'
                    }
                ]
            },
            {
                id: 'git-commands',
                title: '📝 Các lệnh Git cơ bản',
                type: 'theory',
                subtitle: 'Những lệnh bạn sẽ dùng hàng ngày',
                content: `Git có nhiều lệnh, nhưng bạn chỉ cần nhớ khoảng 10 lệnh cơ bản.

<strong>📌 Quy trình cơ bản:</strong>
1. <code>git init</code> - Khởi tạo Git
2. <code>git add .</code> - Thêm file vào staging
3. <code>git commit -m "message"</code> - Lưu thay đổi
4. <code>git push</code> - Đẩy code lên GitHub`
            },
            {
                id: 'github-repo',
                title: '� Tạo Repository trên GitHub',
                type: 'steps',
                steps: [
                    {
                        title: 'Tạo Repository mới',
                        description: 'Trên GitHub, click dấu "+" góc trên phải → "New repository".'
                    },
                    {
                        title: 'Đặt tên Repository',
                        description: 'Nhập tên repo (vd: my-project).'
                    },
                    {
                        title: 'Cấu hình',
                        description: 'Chọn Public hoặc Private. Có thể tick "Add a README file".'
                    },
                    {
                        title: 'Create repository',
                        description: 'Click nút "Create repository" để tạo.'
                    }
                ]
            },
            {
                id: 'github-push',
                title: '🚀 Push Code lên GitHub',
                type: 'code',
                language: 'bash',
                description: 'Các bước đẩy code lên GitHub:',
                code: `# BƯỚC 1: Khởi tạo Git
git init

# BƯỚC 2: Thêm file vào staging
git add .

# BƯỚC 3: Commit
git commit -m "Initial commit"

# BƯỚC 4: Kết nối với GitHub
git remote add origin https://github.com/username/my-project.git

# BƯỚC 5: Đổi tên branch
git branch -M main

# BƯỚC 6: Push code
git push -u origin main`
            },
            {
                id: 'github-clone',
                title: '📥 Clone & Pull Code',
                type: 'theory',
                subtitle: 'Lấy code từ GitHub về máy',
                content: `<strong>Clone</strong> - Tải toàn bộ repository về máy (lần đầu)
<strong>Pull</strong> - Cập nhật code mới nhất từ GitHub (khi đã có repo)`
            },
            {
                id: 'github-pages',
                title: '🌐 Deploy lên GitHub Pages',
                type: 'theory',
                subtitle: 'Host website miễn phí',
                content: `<strong>GitHub Pages</strong> cho phép bạn host website tĩnh (HTML/CSS/JS) miễn phí với domain github.io.`
            }
        ]
    }
};

// Merge lessonCRUD from external file if available
if (typeof window !== 'undefined' && window.lessonCRUD) {
    lessons.lessonCRUD = window.lessonCRUD;
}

// Render lesson content
function renderLesson(lessonKey) {
    console.log('=== renderLesson START ===');
    console.log('lessonKey:', lessonKey);
    
    const lesson = lessons[lessonKey];
    
    if (!lesson) {
        console.error('❌ Lesson not found:', lessonKey);
        return;
    }
    
    console.log('✓ Lesson found:', lesson.title);

    const mainContent = document.getElementById('mainContent');
    
    if (!mainContent) {
        console.error('❌ mainContent element not found!');
        return;
    }
    
    let html = `
        <article class="lesson">
            <header class="lesson-header">
                <span class="lesson-number">${lesson.number}</span>
                <h2 class="lesson-title">${lesson.title}</h2>
            </header>
    `;

    lesson.sections.forEach(section => {
        switch(section.type) {
            case 'objectives':
                html += renderObjectives(section);
                break;
            case 'theory':
                html += renderTheory(section);
                break;
            case 'code':
                html += renderCode(section);
                break;
            case 'exercises':
                html += renderExercises(section);
                break;
            case 'tips':
                html += renderTips(section);
                break;
            case 'diagram':
                html += renderDiagram(section);
                break;
            case 'features':
                html += renderFeatures(section);
                break;
            case 'steps':
                html += renderSteps(section);
                break;
            case 'info':
                html += renderInfoBox(section);
                break;
        }
    });

    html += `</article>`;
    
    mainContent.innerHTML = html;
    console.log('✓ Content updated successfully');
}

// Render functions for each section type
function renderObjectives(section) {
    return `
        <section class="lesson-section" id="${section.id}">
            <h3 class="section-title">${section.title}</h3>
            <ul class="objectives-list">
                ${section.content.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </section>
    `;
}

function renderTheory(section) {
    let content = section.content || '';
    // Convert line breaks to paragraphs
    const paragraphs = content.split('\n').map(p => p.trim()).filter(p => p);
    const formattedContent = paragraphs.map(p => `<p>${p}</p>`).join('');
    
    return `
        <section class="lesson-section" id="${section.id}">
            ${section.title ? `<h3 class="section-title">${section.title}</h3>` : ''}
            ${section.subtitle ? `<h4 class="section-subtitle">${section.subtitle}</h4>` : ''}
            <div class="theory-content">
                ${formattedContent}
            </div>
        </section>
    `;
}

function renderCode(section) {
    return `
        <div class="code-block" id="${section.id}">
            <div class="code-header">
                <span class="code-language">${section.language}</span>
                <button class="copy-btn" onclick="copyCode(this)">Copy</button>
            </div>
            <pre><code class="language-${section.language}">${escapeHtml(section.code)}</code></pre>
        </div>
    `;
}

function renderExercises(section) {
    return `
        <section class="lesson-section" id="${section.id}">
            <h3 class="section-title">${section.title}</h3>
            ${section.content.map(ex => `<div class="exercise">${ex}</div>`).join('')}
        </section>
    `;
}

function renderTips(section) {
    return `
        <section class="lesson-section" id="${section.id}">
            <h3 class="section-title">${section.title}</h3>
            <div class="tips">
                ${section.content.map(tip => `
                    <div class="tip-item">
                        <span class="tip-icon">${tip.icon}</span>
                        <p>${tip.text}</p>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

function renderDiagram(section) {
    // Check if Diagrams object is available
    if (typeof window.Diagrams !== 'undefined' && window.Diagrams[section.diagramKey]) {
        return `<div id="${section.id}">${window.Diagrams[section.diagramKey]}</div>`;
    }
    return `<div id="${section.id}" class="diagram-placeholder">Sơ đồ đang tải...</div>`;
}

function renderFeatures(section) {
    const cardsHtml = section.features.map(f => `
        <div class="feature-card">
            <div class="feature-icon">${f.icon}</div>
            <h4 class="feature-title">${f.title}</h4>
            <p class="feature-description">${f.description}</p>
        </div>
    `).join('');
    
    return `<div id="${section.id}" class="feature-grid">${cardsHtml}</div>`;
}

function renderSteps(section) {
    const stepsHtml = section.steps.map((step, index) => `
        <div class="step-item">
            <div class="step-number">${index + 1}</div>
            <div class="step-content">
                <h4 class="step-title">${step.title}</h4>
                <p class="step-description">${step.description}</p>
            </div>
        </div>
    `).join('');
    
    return `
        <section class="lesson-section" id="${section.id}">
            <h3 class="section-title">${section.title}</h3>
            <div class="steps-container">${stepsHtml}</div>
        </section>
    `;
}

function renderInfoBox(section) {
    const icons = {
        note: '💡',
        warning: '⚠️',
        success: '✅',
        danger: '❌'
    };
    
    return `
        <div class="info-box ${section.infoType}" id="${section.id}">
            <div class="info-box-title">${icons[section.infoType]} ${section.infoTitle}</div>
            <div class="info-box-content">${section.infoContent}</div>
        </div>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Copy code function
function copyCode(btn) {
    const codeBlock = btn.closest('.code-block');
    const code = codeBlock.querySelector('code').textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.background = 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    });
}

// Make functions available globally
window.renderLesson = renderLesson;
window.lessons = lessons;
window.copyCode = copyCode;

// Initialize with lesson 0 (Kiến thức nền tảng)
document.addEventListener('DOMContentLoaded', () => {
    console.log('Content.js loaded, available lessons:', Object.keys(lessons));
    renderLesson('lesson0');
});
