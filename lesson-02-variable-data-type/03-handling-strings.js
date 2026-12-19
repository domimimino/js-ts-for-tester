// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length);
console.log(rawHeading === 'Login');

const heading = rawHeading.trim();

console.log(heading);
console.log(heading.length);
console.log(heading === 'Login');

const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

// Một số hàm
console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - ')); // sau khi tách data sẽ nằm ở dạng mảng array
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

// Ghép chuỗi dùng dấu cộng + hoặc template literal
let firstName = 'Yên';
let lastName = 'Vũ';
let fullName = `${firstName}     ${lastName}`;

console.log("Họ và tên: " + firstName + " " + lastName);
console.log(`Họ và tên: ${firstName} ${lastName}`);
console.log(fullName)

// Data lấy ra để làm automation đều là chuỗi
// Số tiền thành chuỗi
const vndText = '  1.250.000 ₫ ';
const usdText = '$1,250.00';

// Bước 1: làm sạch chuỗi. Bước 2: đổi sang số bằng Number()
const vndAmount = Number(vndText.replaceAll('.', '').replace('₫', '').trim());
const usdAmount = Number(usdText.replace('$', '').replaceAll(',', ''));

console.log(vndAmount, typeof vndAmount);
console.log(usdAmount, typeof usdAmount);
console.log(vndAmount + 50000);
