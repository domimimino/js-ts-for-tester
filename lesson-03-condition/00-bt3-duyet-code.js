// code do AI gen
// let status = 404; // --> let cho phép biến được gán lại giá trị
// const retries = 0;
// const env = 'staging';
// const errorCount = '0';
// const actualTitle = 'Perfex CRM | Anh Tester Demo - Login';
// if (status = 200) { // --> dùng = làm cho giá trị bị gán lại, muốn so sánh dùng ===
//   console.log('Trang phản hồi thành công');
// } // --> thiếu else
// const retryCount = retries || 3; // --> || bỏ qua giá trị 0 (falsy) dù hợp lệ trong trường hợp này
// console.log(`Số lần chạy lại: ${retryCount}`);
// let baseUrl;
// switch (env) {
//   case 'dev':
//     baseUrl = 'https://dev.crm.example.com'; // --> thiếu break
//   case 'staging':
//     baseUrl = 'https://staging.crm.example.com'; // --> thiếu break
//   case 'prod':
//     baseUrl = 'https://crm.anhtester.com'; // --> thiếu break
// } // --> thiếu default
// console.log(`Mở trang: ${baseUrl}`);
// const result = errorCount == 0 ? (actualTitle.includes('Login') ? 'PASS' : 'FAIL-TITLE') : 'FAIL-ERROR'; // code khó đọc
// console.log(result);

// sửa code
const status = 404;
const retries = 0;
const env = 'staging';
const errorCount = '0';
const actualTitle = 'Perfex CRM | Anh Tester Demo - Login';
if (status === 200) {
  console.log('Trang phản hồi thành công');
} else {
    console.log('Trang không phản hồi hoặc đã có có vấn đề khi đăng nhập')
}
const retryCount = retries ?? 3;
console.log(`Số lần chạy lại: ${retryCount}`);
let baseUrl;
switch (env) {
  case 'dev':
    baseUrl = 'https://dev.crm.example.com';
    break;
  case 'staging':
    baseUrl = 'https://staging.crm.example.com';
    break;
  case 'prod':
    baseUrl = 'https://crm.anhtester.com';
    break;
}
console.log(`Mở trang: ${baseUrl}`);
const testPageTitle = actualTitle.includes('Login') ? 'PASS' : 'FAIL-TITLE';
const result = errorCount == 0 ? testPageTitle : 'FAIL-ERROR';
console.log(result);