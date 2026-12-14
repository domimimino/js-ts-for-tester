console.log(1 + 2 + '3'); // 33, string vì là số cộng chuỗi
console.log('1' + 2 + 3); // 15, string vì là số cộng chuỗi (x)
console.log('5' * '2'); // error vì chuỗi không thực hiện phép nhân được (x)
console.log('a' === 'A'); // false vì 2 string này có mã khác nhau
console.log('Login' !== 'login'); // false vì L và l có mã khác nhau (x)
console.log(0.1 + 0.2 === 0.3); // true (x)
console.log('a-b-c'.replace('-', '')); // abc (x)
console.log('Remember me'.split(' ').length); // 2 vì danh sách có 2 phần 
console.log(typeof Number('abc')); // NaN/object (?) (x)
console.log(true && false || true); // true