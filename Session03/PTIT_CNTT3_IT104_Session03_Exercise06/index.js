var num1 = 1;
var num2 = 2;
var num3 = 3;
var num4 = "10";
var num5 = true;
// phép cộng
num3 = num1 + num2;
console.log("".concat(num3)); // kết quả là 3
// phép trừ
num3 = num1 - num2;
console.log("".concat(num3)); // kết quả là -1
//phép nhân
num3 = num1 * num2;
console.log("".concat(num3)); // kết quả là 2
// phép chia
num3 = num1 / num2;
console.log("".concat(num3)); // kết quả là 0.5
var total = num4 + num5;
console.log("".concat(total)); // kết quả 10true
// khi cộng một chuỗi với một giá trị boolen thì typescript sẽ nối chuỗi với num4=10 và num5=true
// vậy kết quả trả về sẽ là 10true
