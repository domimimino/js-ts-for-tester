// cần chạy lệnh để nạp giá trị cho ENV trong lần chạy hiện tại
// hoặc nạp file .env: require('dotenv').config();
const environment = process.env.ENV || 'dev';
let timeout = 0;

switch (environment) {
    case 'dev':
        timeout = 60000;
        break;
    case 'staging':
        timeout = 30000;
        break;
    case 'prod':
        timeout = 15000;
        break;
    default:
        console.log('Giá trị môi trường không hợp lệ!')
}

const configRetries = 0 ?? 2;

// in kết quả
console.log(`[${environment}] timeout=${timeout}, retries=${configRetries}`);