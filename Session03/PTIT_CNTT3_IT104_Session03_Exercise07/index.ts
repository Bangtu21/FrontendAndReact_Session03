let strFirst: string = "banana";
let strSecond: string = "hello world";

let resultFirst="";
let resultSecond="";

for(let i=0; i<strFirst.length; i++){
    let char = strFirst[i];
    if(char && !resultFirst.includes(char)){
        resultFirst += char
    }
}

for(let i=0; i<strSecond.length; i++){
    let char = strSecond[i];
    if(char && !resultSecond.includes(char)){
        resultSecond += char
    }
}

console.log(`${resultFirst}`);
console.log(`${resultSecond}`);

