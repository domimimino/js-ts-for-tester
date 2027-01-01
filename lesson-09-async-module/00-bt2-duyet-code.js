// import { buildUrl } from './utils/url'; --> thiếu đuôi js
// import { BasePage } from './pages/BasePage.js'; --> thừa {} vì BasePage.js có default
// import { delay } from './utils/delay.js';
// async function checkRole(role) {
//   await delay(300);
//   if (role === 'guest') {
//     throw 'Vai trò không hợp lệ'; --> cú pháp throw lỗi sai
//   }
//   return `${role}: OK`;
// }
// console.log(typeof BasePage, buildUrl('/admin/authentication'));
// ['admin', 'customer', 'guest'].forEach(async (role) => { --> forEach không đợi
//   try {
//     const result = checkRole(role); --> function có async, cần thời gian xử lý
//     console.log(result); --> thiếu await
//   } catch (error) {} --> catch rỗng nuốt lỗi
// });
// console.log('Xong tất cả');

import { buildUrl } from './utils/url.js';
import BasePage from './pages/BasePage.js';
import { delay } from './utils/delay.js';
async function checkRole(role) {
  await delay(300);
  if (role === 'guest') {
    throw new Error ('Vai trò không hợp lệ');
  }
  return `${role}: OK`;
}
console.log(typeof BasePage, buildUrl('/admin/authentication'));
const roles = ['admin', 'customer', 'guest']
for (let role of roles) {
  try {
    const result = checkRole(role);
    console.log(await result);
  } catch (error) {
    console.log(`${role}: Fail`)
    throw error;
  }
};
console.log('Xong tất cả');