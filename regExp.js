// let text= "Fire in the building hello hi Building salam building "


// let regEx = /building/ig
// let result2= text.match(regEx)
// // let result2= text.replace(/fire in/i, "He inside")
// // console.log(result2);
// let result = text.replace(/building/ig, "building")
// // console.log(result);

// const bloodGroup= "mayraj O+, rafi A+, rifat Ab+, baki O+"

// let re= bloodGroup.match(/A+/g);
// console.log(re);

// console.log(/d(b+)d/g.exec("cdbbdbsbz"));
// let text="Hello w3schools"
let word= /w3schools/i
// let wordMatch= text.match(word)
// console.log(wordMatch);

let digit = "Hello 54 victory day"

let find = /\d/i

// console.log(digit.match(find));

const pattern = /^W3Schools/;
let text = "W3Schools Tutorial";

let result = pattern.test(text);
console.log(result);