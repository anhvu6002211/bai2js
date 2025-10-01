// ==================== Bài Tập 2 ====================
// Giải thích về hoisting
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