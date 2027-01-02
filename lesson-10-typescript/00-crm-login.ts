import LoginPage from './pages/LoginPage.ts';
import type { LoginData, User } from './00-types.ts';

const users: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// find trả về User | undefined: phải xử lý trường hợp không thấy
const admin = users.find((user) => user.role === 'admin');
if (!admin) {
  throw new Error('Không có tài khoản admin trong data test');
}

// rememberMe: true
console.log(`Trường hợp rememberMe: true`)
const loginData1: LoginData = {
  email: process.env.ADMIN_EMAIL ?? admin.email,
  password: process.env.ADMIN_PASSWORD ?? '',
  rememberMe: true,
};

const loginPage1 = new LoginPage();
await loginPage1.open();

const title1: string = await loginPage1.getTitle();
console.log(`Tiêu đề: ${title1}`);

await loginPage1.login(loginData1);
console.log('Xong');

console.log(`\nTrường hợp rememberMe: false`)
const loginData2: LoginData = {
  email: process.env.ADMIN_EMAIL ?? admin.email,
  password: process.env.ADMIN_PASSWORD ?? '',
  rememberMe: false,
};

const loginPage2 = new LoginPage();
await loginPage2.open();

const title2: string = await loginPage2.getTitle();
console.log(`Tiêu đề: ${title2}`);

await loginPage2.login(loginData2);
console.log('Xong');