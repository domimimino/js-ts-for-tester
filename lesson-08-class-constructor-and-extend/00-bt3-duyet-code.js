// AI-generated code
// class BasePage {
//   constructor(path) {
//     this.url = `https://crm.anhtester.com${path}`;
//   }
//   open() {
//     console.log(`Mở trang ${this.url}`);
//   }
// }
// class LoginPage extends BasePage {
//   constructor() {
//     this.emailLabel = 'Email Address';
//     super('/admin/authentication'); --> 3. super phải được gọi trước những thuộc tính của class con
//   }
//   login(email) {
//     console.log(`Điền "${email}" vào ô ${emailLabel}`); --> 1. thiếu this cho emailLabel
//     console.log(email.includes('@') ? 'PASS' : 'FAIL'); --> 4. Method của class trang tự cho kết quả test, vai trò này để cho class test 
//   }
// }
// const loginPage = LoginPage(); --> 2. thiếu new trước LoginPage để tạo object mới
// loginPage.open();
// loginPage.login('admin@example.com'); 

class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
  open() {
    console.log(`Mở trang ${this.url}`);
  }
}
class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
  }
  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
  }
}
const loginPage = new LoginPage();
loginPage.open();
const email = 'admin@example.com';
loginPage.login(email);
console.log(`Email hợp lệ: ${email.includes('@') ? 'PASS' : 'FAIL'}`);