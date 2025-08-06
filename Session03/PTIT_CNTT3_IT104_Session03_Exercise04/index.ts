let one: string = "2";
let two: number = 2;

//So sánh lỏng
if(one == two){
    console.log("true"); 
}else{
    console.log("false"); 
}
//kết quả true vì so sánh lỏng thì typescript tự động ép kiểu string thành number nên 2=2=>true


console.log("-----------------");


//so sánh chặt
if(one===two){
    console.log("true");
}else{
    console.log("false");
}
//kết quả false vì so sánh chặt không ép kiểu nên 2(string) khác 2(number)