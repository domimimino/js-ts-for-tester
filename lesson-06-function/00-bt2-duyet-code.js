// AI-generated code
// const users = [
//   { email: 'admin@example.com', role: 'admin' },
//   { email: 'customer@example.com', role: 'customer' },
// ];
// const getEmails = (list) => { list.map((user) => user.email); }; ---> Thiếu return nên hàm khổng trả giá trị
// console.log(getEmails(users));
// const createResult = (status) => { status: status }; ---> {} bị hiểu là thân hàm chứ không phải object
// console.log(createResult('PASS'));
// function buildUrl(baseUrl = 'https://crm.anhtester.com', path) { ---> tham số mặc định để trước, nên khi không có giá trị thì bị gán giá trị của tham số sau
//   return `${baseUrl}${path}`;
// }
// console.log(buildUrl('/admin/authentication'));
// function getRole() {
//   return users[0].role;
// }
// console.log(getRole); ---> Thiếu () nên gọi được hàm
// function done() {
//   console.log('xong');
// }
// setTimeout(done(), 100); ---> done() nghĩa là gọi hàm done và truyền kết quả của nó làm tham số


// Updated code
const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];
const getEmails = (list) => { 
  return list.map((user) => user.email);; 
};
console.log(getEmails(users));
const createResult = (status) => ({ status: status });
console.log(createResult('PASS'));
function buildUrl(path, baseUrl = 'https://crm.anhtester.com') {
  return `${baseUrl}${path}`;
}
console.log(buildUrl('/admin/authentication'));
function getRole() {
  return users[0].role;
}
console.log(getRole());
function done() {
  console.log('xong');
}
setTimeout(done, 100);