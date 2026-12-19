const menu = ['  Dashboard', 'Customers ', '', ' Projects  ', 'Tasks\n'];

const standardizedMenu = menu.map(item => item.trim());
console.log(`Làm sạch: ${standardizedMenu}`)
const fliteredMenu = standardizedMenu.filter(item => item);
console.log(`Bỏ phần tử rỗng: ${fliteredMenu}`)

// entries() method cho phép lấy cả item và index
// for (const [index, item] of fliteredMenu.entries()) {
//     console.log(`${index +1}. ${item}`);
// }
let i = 0;
for (item of fliteredMenu) {
    console.log(`${i+1}. ${item}`);
    i++;
}

const includeCheck = fliteredMenu.includes("Projects");
console.log(`Có Projects: ${includeCheck}`);