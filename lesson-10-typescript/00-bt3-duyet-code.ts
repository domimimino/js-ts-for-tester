// type User = { email: string; role: string; loginPath: string };
// const users: any = [ --> <1.1> dùng any thay vì type đã xác định
//   { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
// ];
// function findUser(role: string): User {
//   return users.find((user: any) => user.role === role)!; --> <1.2> ! cam đoan không bao giờ undefined
// }
// // @ts-ignore --> <1.3> chú thích che lỗi
// const timeout: number = '30000'; --> gán giá trị string dù đã xác định type number
// console.log(timeout + 1000);
// const pmUser = {} as User; --> <1.4> as là cam đoan nên không bị kiểm lỗi/ sau khi sửa thì bị undefined
// console.log(pmUser.email.toUpperCase());
// const customer = findUser('customer');
// console.log(customer.loginPath); --> Không có code xử lý trường hợp error

type User = { email: string; role: string; loginPath: string };
const users: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
];
function findUser(role: string): User | undefined {
  for (let user of users) {
    if (user.role === role) {
        return user;
    } else {
        throw new Error (`Không có tài khoản ${role}`);
  };
}
}
const timeout: number = 30000;
console.log(timeout + 1000);
const pmUser: User = users[0];
console.log(pmUser.email.toUpperCase());
const customer = findUser('customer');
console.log(customer?.loginPath); // hoặc dùng if để xử lý trường hợp undefined