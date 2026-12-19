const loginUrl = 'https://crm.anhtester.com/admin/authentication';
const maxAttempts = 3;
let attempt = 0;
let isPageOpened = false

while (!isPageOpened && attempt < maxAttempts) { // không dùng <= vì khi attempt = maxAttempts nó sẽ chạy thêm 1 vòng nữa
    attempt++;
    isPageOpened = attempt === 4;
    console.log(`Mở trang lần ${attempt}: ${isPageOpened}`);
}

if (isPageOpened) {
    console.log(`Mở được ${loginUrl} sau ${attempt} lần thử.`);
} else {
    console.log(`Không mở được trang sau ${maxAttempts} lần thử.`)
}