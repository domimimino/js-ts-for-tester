const usdString = '  $2,400.00 ';
const dongString = '3.600.000 ₫';
const entriesText = 'Showing 1 to 25 of 137 entries';

// đổi tiền ra số
const usd = Number(usdString.replace('$','').replace(',','').replace('.','').trim());
const dong = Number(dongString.replace('₫','').replace('.','').trim());
const splitText = entriesText.split('of')
const totalEntry = Number(splitText[1].replace('entries','').trim());

// in kèm type of
console.log(usd, typeof usd);
console.log(dong, typeof dong);
console.log(totalEntry, typeof totalEntry);