var strFirst = "banana";
var strSecond = "hello world";
var resultFirst = "";
var resultSecond = "";
for (var i = 0; i < strFirst.length; i++) {
    var char = strFirst[i];
    if (char && !resultFirst.includes(char)) {
        resultFirst += char;
    }
}
for (var i = 0; i < strSecond.length; i++) {
    var char = strSecond[i];
    if (char && !resultSecond.includes(char)) {
        resultSecond += char;
    }
}
console.log("".concat(resultFirst));
console.log("".concat(resultSecond));
