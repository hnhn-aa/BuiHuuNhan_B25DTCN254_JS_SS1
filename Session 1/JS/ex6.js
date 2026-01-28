let nameBook = prompt("Nhập tên của sách: ");
let order = prompt("Nhập thứ tự của sách: ");

let standardizedName = nameBook.trim().toUpperCase();
let codeBook = "LIB - " + standardizedName + " - " + order;

console.log("Tên sách gốc: " + nameBook);
console.log("Mã sách sau chuẩn hóa: " + codeBook);
