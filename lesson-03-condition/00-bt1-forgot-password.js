const rawPageTitle = '\n            Forgot Password        ';
const correctPageTitle = 'Forgot Password';

const pageTitle = rawPageTitle.trim();

if (pageTitle === correctPageTitle) {
    console.log('PASS');
} else {
    console.log('FAIL')
};

const testResult = pageTitle === correctPageTitle ? 'PASS' : 'FAIL';
console.log(`Kết quả bằng toán tử ba ngôi: ${testResult}`);