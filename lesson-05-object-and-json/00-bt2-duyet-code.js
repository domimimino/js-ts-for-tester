// const defaultUser = { email: 'admin@example.com', role: 'admin', profile: { language: 'en' } };
// const customer = { role: 'customer', ...defaultUser }; --> chép defaultUser vào sau nên giá trị customer bị ghi đè
// console.log(customer.role);
// const copy = { ...defaultUser };
// copy.profile.language = 'vi';
// console.log(defaultUser.profile.language);
// const sameData = { role: 'admin' };
// console.log(sameData === { role: 'admin' }); --> kết quả sẽ luôn là false vì không cùng object
// console.log(defaultUser.company.name); --> không có chặn khi thuộc tính không có
// const user = JSON.parse(defaultUser); --> parse() dùng để chuyển JSON thành object, defaultUser đang là object nên không cần thiết
// console.log(user.email); --> chỉ cần lấy email trực tiếp từ defaultUser

// Sửa code
const defaultUser = { email: 'admin@example.com', role: 'admin', profile: { language: 'en' } };
const customer = {...defaultUser, role: 'customer'};
console.log(customer.role);
const copy = { ...defaultUser };
copy.profile.language = 'vi';
console.log(defaultUser.profile.language);
const sameData = { role: 'admin' };
// lấy key của object sameData và dùng stringify để so sánh 2 key
const sameDataKeys = Object.keys(sameData);
console.log(JSON.stringify(sameDataKeys) === '["role"]' && sameData.role === 'admin');
console.log(defaultUser.company?.name ?? 'khách lẻ');
console.log(defaultUser.email);