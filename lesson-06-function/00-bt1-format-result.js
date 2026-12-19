const formatResult = ({ name, status, durationMs = 0 }) => {
    return `${status} | ${name} | ${durationMs} ms`;
};
function printAll(list, formatter) {
    for (result of list) {
        console.log(formatter(result));
    };
};

const resultArray = [
    {name: 'Mở trang đăng nhập Admin', status: 'PASS', durationMs: 1250},
    {name: 'Đăng nhập sai mật khẩu', status: 'FAIL', durationMs: 980},
    {name: 'Mở trang đăng nhập Customer', status: 'PASS'},
];

printAll(resultArray, formatResult);