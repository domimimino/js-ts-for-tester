const hangThanhVien = 'vàng';
const giaGoc = 500000;
let phanTramGiam;

switch (hangThanhVien) {
  case 'kim cương':
    phanTramGiam = 20;
    break;
  case 'vàng':
    phanTramGiam = 10;
    break;
  case 'bạc':
    phanTramGiam = 5;
    break;
  default:
    phanTramGiam = 0;
}

const phaiTra = giaGoc * (100 - phanTramGiam) / 100;
console.log(`Hạng ${hangThanhVien}: giảm ${phanTramGiam}%, phải trả ${phaiTra}`);


// nhiều trường hợp xử lý giống nhau thì viết case liền nhau, bỏ break ở giữa
const statusCode = 403;

switch (statusCode) {
  case 200:
  case 201:
    console.log(`${statusCode}: thành công`);
    break;
  case 401:
  case 403:
    console.log(`${statusCode}: lỗi đăng nhập hoặc phân quyền`);
    break;
  case 404:
    console.log('404: không tìm thấy');
    break;
  case 500:
    console.log('500: lỗi phía server');
    break;
  default:
    console.log(`${statusCode}: mã chưa phân loại`);
}

// switch so sánh bằng ===: chuỗi '200' không khớp với số 200
const statusText = '200';

switch (statusText) {
  case 200:
    console.log('Khớp case 200');
    break;
  default:
    console.log(`'${statusText}' là chuỗi nên rơi vào default`);
}