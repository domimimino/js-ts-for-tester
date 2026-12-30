class TestCase {
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.status = "not-run";
    }
    
    markPassed(){
        this.status = "passed";
    }

    markFailed(){
        this.status = "failed";
    }

    summary(){
        return `[${this.status}] TC${this.id} - ${this.title}`;
    }
}

const testCase1 = new TestCase('01', 'Mở trang đăng nhập');
const testCase2 = new TestCase('02', 'Đăng nhập thành công');
const testCase3 = new TestCase('03', 'Quên mật khẩu');

testCase1.markPassed();
testCase2.markFailed();
testCase3.markPassed();

const testCaseSet = [testCase1, testCase2, testCase3];

for (const testCase of testCaseSet) {
    console.log(testCase.summary());
}
