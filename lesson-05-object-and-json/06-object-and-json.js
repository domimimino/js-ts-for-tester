// json is a data format for object's data, not a language
// object to json
const result = {
  testName: 'Mở trang đăng nhập Admin',
  status: 'passed',
  durationMs: 1250,
  note: undefined,
  tags: ['login', 'smoke'],
};

const jsonText = JSON.stringify(result);
console.log(typeof result);
console.log(typeof jsonText);
console.log(jsonText);

// Tham số thứ 3 là số dấu cách thụt lề: in ra dễ đọc
console.log(JSON.stringify(result, null, 2));

// json to object
// Chuỗi JSON, ví dụ nội dung một file .json hoặc dữ liệu API trả về
const jsonText1 = '{"email":"admin@example.com","role":"admin","isActive":true}';

console.log(jsonText1.role); // chuỗi thì không có thuộc tính role

const user = JSON.parse(jsonText1);
console.log(typeof user);
console.log(user.role);
console.log(user);