import BasePage from './pages/BasePage.js';
const users = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];


// environment needs to support top-level await, if not then needs async function
console.log('Dùng await trong for...of: ')
for (let user of users) {
        const userLogin = new BasePage(user.loginPath);
        await userLogin.open();
        console.log(`Tiêu đề: ${await userLogin.getTitle()}`);
}

/*forEach không xử lý một user xong rồi mới bắt đầu user tiếp theo
khi user này đang xử lý (đợi await, promise) nó vẫn sẽ thực hiện callback cho user tiếp theo
các callback có thể kết thúc khác với thứ tự gọi ban đầu
*/
console.log('Dùng await trong .forEach(): ')
users.forEach(async (user) => {
    const userLogin = new BasePage(user.loginPath);
    await userLogin.open();
    console.log(`Tiêu đề: ${await userLogin.getTitle()}`);
})