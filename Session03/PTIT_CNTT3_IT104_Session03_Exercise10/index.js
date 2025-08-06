var str = "hello world apple banana orange pumpkin cucumber";
var eachStr = str.split(" ");
var longStr = "";
for (var i = 0; i < eachStr.length; i++) {
    var word = eachStr[i]; // lấy từng từ ra
    if (word) {
        var check = false;
        for (var j = 0; j < word.length; j++) {
            var char = word[j]; // lấy từng ký tự trong từ
            for (var m = 0; m < j; m++) {
                if (word[m] == char) {
                    check = true; // trùng
                    break;
                }
            }
            if (check == true) {
                break; // trùng phát bỏ từ luôn sang từ mới
            }
        }
        if (!check) {
            longStr = word;
        }
    }
}
console.log("".concat(longStr));
