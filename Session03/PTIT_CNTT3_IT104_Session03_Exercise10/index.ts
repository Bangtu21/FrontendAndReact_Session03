let str: string = "hello world apple banana orange pumpkin cucumber";
 
let eachStr = str.split(" ");

let longStr = "";

for(let i=0; i<eachStr.length; i++){
    let word = eachStr[i]; // lấy từng từ ra
    if(word){
        let check = false;
        for(let j=0; j<word.length; j++){
            let char = word[j]; // lấy từng ký tự trong từ
            for(let m=0; m<j; m++){
                if(word[m] == char){
                    check = true;// trùng
                    break;
                }
            }
            if(check == true){
                break;// trùng phát bỏ từ luôn sang từ mới
            }
        }
        if(!check){
            longStr = word;
        }
    }
}

console.log(`${longStr}`);

