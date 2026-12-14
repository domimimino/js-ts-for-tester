const baseUrl = 'https://crm.anhtester.com';
const forgotPasswordPath = '/admin/authentication/forgot_password';
const rawTabTitle = 'Perfex CRM | Anh Tester Demo - Login';
const rawPageTitle = '\n            Forgot Password        ';
const rawButtonLabel = '\n                    Confirm                ';

// ghép URL đầy đủ
let fullUrl = baseUrl + forgotPasswordPath;
console.log(`Forgot password path: ${fullUrl}`)

// làm sạch chuỗi thô
const pageTitle = rawPageTitle.trim();
console.log(`\nRaw page title: "${rawPageTitle}". Length: ${rawPageTitle.length}`);
console.log(`Cleaned page title: "${pageTitle}". Length: ${pageTitle.length}`);

const buttonLabel = rawButtonLabel.trim();
console.log(`\nRaw button label: "${rawButtonLabel}". Length: ${rawButtonLabel.length}`);
console.log(`Cleaned button label: "${buttonLabel}". Length: ${buttonLabel.length}`);

// kiểm tra tiêu đề trang
console.log(`\nCorrect page title: ${pageTitle === 'Forgot Password'}`);

// kiểm tra tiêu đề tab có chứa 'Forgot' không
console.log(`Tab title contains 'Forgot': ${rawTabTitle.includes('Forgot')}`);

// ==> Tiêu đề tab không chứa thông tin của từng trang cụ thể, không thể dùng để nhận diện trang.

