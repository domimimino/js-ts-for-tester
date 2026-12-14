// for...in...
const browsers = ['chromium', 'firefox', 'webkit'];

for (const item in browsers) {
  console.log(item, typeof item, item + 1);
}

// for...of...
const testEmails = ['admin@example.com', '', 'pm.example.com', 'customer@example.com'];

for (const email of testEmails) {
  if (email === '') {
    console.log('(rỗng) -> bỏ qua');
    continue;
  }
  if (email.includes('@')) {
    console.log(`${email} -> hợp lệ, đem đi thử đăng nhập`);
  } else {
    console.log(`${email} -> sai định dạng`);
  }
}

// forEach
// const browsers = ['chromium', 'firefox', 'webkit'];

browsers.forEach((browser, index) => {
  console.log(`${index + 1}. Chạy test trên ${browser}`);
});