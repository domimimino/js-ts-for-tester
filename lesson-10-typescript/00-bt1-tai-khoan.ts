// khai báo interface
interface User {
    email: string;
    role: string;
    loginPath: string;
    isActive?: boolean;
}

// tạo mảng
// một mảng mà mỗi phần tử phải tuân theo interface User
const crmUsers: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication', isActive: true, },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login', isActive: true },
];

// viết hàm và gọi hàm
// đã sửa type User thành User[] vì return mảng
function findByRole(role: string): User[] | undefined {
    let usersWithRole: User[] = [];
    for (let user of crmUsers) {
        if (user.role.toLowerCase() === role) {
            usersWithRole.push(user);
        }
    }
    if (usersWithRole.length) {
        return usersWithRole;
    } else {
        console.log(`Không có tài khoản ${role}`)
    }
}
findByRole('guest');

//import buildUrl và in URL đăng nhập
import { buildUrl } from './utils/url.ts';
for (let user of crmUsers) {
    console.log(buildUrl(user.loginPath));
}