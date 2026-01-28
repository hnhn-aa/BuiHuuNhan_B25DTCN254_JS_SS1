let nameBook = prompt("Nhập tên sách: ");
let year = prompt("Nhập năm xuất bản: ");
let currentYear = prompt("Nhập năm hiện tại: ");
year = Number(year);
currentYear = Number(currentYear);
let ageBook = currentYear - year;
console.log("Sách: " + nameBook);
console.log("Năm xuất bản: " + year);
console.log("Tuổi của sách: " + ageBook + " năm");
