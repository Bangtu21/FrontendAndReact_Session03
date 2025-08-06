function checkNumber(result: number | string): number | null{
    if(typeof result === 'number'){
        return result;
    }
    // nếu là string thì kiểm tra có thể chuyển sang số được không
    let trans = Number(result);
    if(isNaN(trans)){
        return null;// không thể chuyển thành số
    }
    return trans;
}


// hàm cộng
function add(num1: any, num2: any): number | string{
    let first = checkNumber(num1);
    let second = checkNumber(num2);
    if(first === null || second === null){
        return "không hợp lệ"
        
    }
    return first + second;
}

//hàm trừ
function sub(num1: any, num2: any): number | string{
    let first = checkNumber(num1);
    let second = checkNumber(num2);
    if(first === null || second === null){
        return "không hợp lệ"
        
    }
    return first - second;
}

// hàm nhân
function mul(num1: any, num2: any): number | string {
    let first = checkNumber(num1);
    let second = checkNumber(num2);
    if(first === null || second === null){
        return "không hợp lệ"
        
    }
    return first * second;
}

//hàm chia
function div(num1: any, num2: any): number | string {
    let first = checkNumber(num1);
    let second = checkNumber(num2);
    if(first === null || second === null){
        return "không hợp lệ"
        
    }
    return first / second;
}


console.log(add(10, "20")); //30
console.log(add("abc", 20)); // không hợp lệ

console.log(sub(100, "40")); //60
console.log(sub(50, "abc")); //không hợp lệ

console.log(mul(4, "5")); //20
console.log(mul("abc", 9)); // không hợp lẹ

console.log(div("9", "3")); // 3
console.log(div(9, "abc"));// không hợp lệ







