// ==================== Bài Tập 1 ====================
let studentName = "Trần Văn Anh Vũ";
let birthYear = 2006;
let gender = "Nam";
const CURRENT_YEAR = 2025;
console.log(
  "Tên: " + studentName +
  ", Năm sinh: " + birthYear +
  ", Giới tính: " + gender +
  ", Tuổi: " + (CURRENT_YEAR - birthYear)
);

// ==================== Bài Tập 2 ====================
// var: hoisting cho phép dùng trước khai báo -> undefined
console.log(hoistingTestVar); // undefined
var hoistingTestVar = 10;

// let: KHÔNG cho dùng trước -> lỗi nếu bỏ comment
// console.log(hoistingTestLet); // ReferenceError
let hoistingTestLet = 20;

// const: cũng không cho dùng trước
// console.log(hoistingTestConst); // ReferenceError
const hoistingTestConst = 30;
console.log("Giải thích: var được hoisting (undefined), let/const thì không!");

// ==================== Bài Tập 3 ====================
let firstName = "Trần Văn Anh Vũ";
let age = 19;
let isMarried = false;
console.log("Tên: " + firstName + ", Tuổi: " + age + ", Đã kết hôn: " + isMarried);

// ==================== Bài Tập 4 ====================
let strNumber = "42";
console.log("Trước khi chuyển: ", typeof strNumber); // string
let numConverted = Number(strNumber);
console.log("Sau khi chuyển: ", typeof numConverted); // number
console.log("Kết quả cộng 8:", numConverted + 8);

// ==================== Bài Tập 5 ====================
let a = 15, b = 4;
console.log("Tổng:", a + b);
console.log("Hiệu:", a - b);
console.log("Tích:", a * b);
console.log("Thương:", a / b);
console.log("Dư số:", a % b);
console.log("Lũy thừa:", a ** b);

// ==================== Bài Tập 6 ====================
let productName = "Laptop";
let price = 10000000;
let quantity = 2;
const DISCOUNT_RATE = 0.1;
let totalPrice = price * quantity * (1 - DISCOUNT_RATE);

console.log("Sản phẩm: " + productName + ", Số lượng: " + quantity + ", Tổng giá: " + totalPrice);