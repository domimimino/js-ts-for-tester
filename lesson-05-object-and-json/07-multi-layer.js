// object in array
// the objects in an array have to be consistent, with the same amount of keys

// object in object
// Hồ sơ nhân viên: mục diaChi bản thân nó lại là một Object
const nhanVien = {
  ten: 'An',
  tuoi: 25,
  diaChi: {
    duong: '12 Lê Lợi',
    thanhPho: 'Đà Nẵng',
  },
};

console.log(nhanVien.diaChi);          // cả Object con
console.log(nhanVien.diaChi.thanhPho); // mỗi dấu chấm đi xuống một cấp

// Tài khoản test có 3 cấp: adminUser -> profile -> address
const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  profile: {
    displayName: 'Admin Anh Tester',
    language: 'en',
    address: { city: 'Hà Nội', country: 'Việt Nam' },
  },
};

console.log(adminUser.profile.displayName);  // cấp 2
console.log(adminUser.profile.address.city); // cấp 3

// Sửa và thêm ở cấp sâu: viết đủ đường đi tới chỗ cần sửa
adminUser.profile.language = 'vi';
adminUser.profile.address.zipCode = '100000';
console.log(adminUser.profile);

// Một cấp ở giữa có thể thiếu: đặt ?. ngay sau cấp đó
console.log(adminUser.company?.address?.city ?? 'chưa có công ty');


// array in object
// Một Test Case: mỗi key một kiểu dữ liệu, trong đó tags và steps là MẢNG
const testCase = {
  id: 'CRM_LOGIN_TC_001',
  title: 'Mở trang đăng nhập khi chưa có phiên thì thấy biểu mẫu đăng nhập',
  priority: 'High',
  isAutomated: true,
  tags: ['@Smoke', '@CriticalPath', '@Login'],
  steps: [
    'Mở https://crm.anhtester.com/admin/authentication',
    'Đọc URL trên thanh địa chỉ',
    'Đọc chữ trên tab trình duyệt',
    'Nhìn tiêu đề hiển thị trong khối biểu mẫu',
  ],
};

// Tới được mảng rồi thì dùng mọi thứ đã học về mảng
console.log(testCase.tags);
console.log(testCase.tags.length);
console.log(testCase.tags[0]);
console.log(testCase.tags.includes('@Smoke'));

// Thêm phần tử vào mảng nằm trong Object
testCase.tags.push('@Regression');
console.log(testCase.tags);

// Duyệt mảng nằm trong Object
console.log(`${testCase.id} có ${testCase.steps.length} bước:`);
for (let i = 0; i < testCase.steps.length; i++) {
  console.log(`${i + 1}. ${testCase.steps[i]}`);
}