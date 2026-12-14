const fs = require('node:fs');
const jsonText = fs.readFileSync('lesson-05-object-and-json/data/user.json', 'utf8');
const users = JSON.parse(jsonText);
const activeUsers = users.filter(user => user.isActive === true);
for (activeUser of activeUsers) {
    // console.log(`${activeUser.role} | ${activeUser.email}`);
    const { email, role } = activeUser;
    console.log(email, role);
}

// require() là hàm dùng để nạp module trong JS, dùng khi type là commonjs
// import/export dùng khi type là module