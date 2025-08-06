let num1: number = 1;
let num2: number = 2;
let num3: number = 3;

let num4: string = "10";

let num5: boolean = true;

// phép cộng
num3 = num1 + num2;
console.log(`${num3}`); // kết quả là 3

// phép trừ
num3 = num1 - num2;
console.log(`${num3}`); // kết quả là -1

//phép nhân
num3 = num1 * num2;
console.log(`${num3}`); // kết quả là 2

// phép chia
num3 = num1 / num2;
console.log(`${num3}`); // kết quả là 0.5

let total = num4 + num5;
console.log(`${total}`);// kết quả 10true
// khi cộng một chuỗi với một giá trị boolen thì typescript sẽ nối chuỗi với num4=10 và num5=true
// vậy kết quả trả về sẽ là 10true

