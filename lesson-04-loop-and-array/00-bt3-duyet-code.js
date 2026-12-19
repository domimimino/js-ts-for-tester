// const statusCodes = [200, 404, 200, 500];
// let failCount = 0;
// for (let i = 0; i <= statusCodes.length; i++) { --> index bắt đầu từ 0, nếu i = length thì sẽ vượt khổi số item đangg có
//   if (statusCodes[i] !== 200) {
//     failCount++;
//   }
// }
// console.log(`FAIL: ${failCount}`);
// for (const i in statusCodes) { --> for...in trả về index dạng chuỗi, không dùng để cộng được
//   console.log(`Request ${i + 1}: ${statusCodes[i]}`);
// }
// const firstError = statusCodes.find(code => code >= 600); --> nếu không có kết quả thì find sẽ trả undefined, dùng if để kiểm tra trước khi dùng
// console.log(firstError.toString());

// Sửa code
const statusCodes = [200, 404, 200, 500];
let failCount = 0;
for (let i = 0; i < statusCodes.length; i++) {
  if (statusCodes[i] !== 200) {
    failCount++;
  }
}
console.log(`FAIL: ${failCount}`);
for (const i of statusCodes.keys()) {
  console.log(`Request ${i + 1}: ${statusCodes[i]}`);
}
const firstError = statusCodes.find(code => code >= 600);
if (firstError) {
    console.log(firstError.toString());
} else {
    console.log(`Không có mã lỗi không hợp lệ.`)
}