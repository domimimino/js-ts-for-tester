// Original code
// var baseUrl = 'https://crm.anhtester.com/'; ==> var dễ gây lỗi; base url có / ở cuối
// const loginUrl = '${baseUrl}/admin/authentication'; ==> ghép biến và chuỗi nhưng không dùng template literal
// const rawHeading = '\n            Login        ';
// const quantityText = '10';
// const retryCount = 0;
// console.log(loginUrl);
// console.log(rawHeading == 'Login');
// console.log(quantityText + 5);
// console.log('900' > '1250');
// retryCount++;  ==> retryCount khai báo bằng const nhưng bị gán lại ở đây
// console.log(retryCount);

// Udpated code
const baseUrl = 'https://crm.anhtester.com';
const loginUrl = `${baseUrl}/admin/authentication`;
const rawHeading = '\n            Login        ';
const quantityText = '10';
let retryCount = 0;
console.log(loginUrl);
console.log(rawHeading == 'Login');
console.log(quantityText + 5);
console.log('900' > '1250');
retryCount++;
console.log(retryCount);