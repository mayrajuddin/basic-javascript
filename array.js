const fruits= ['mango', 'banana', 'orange']

// console.log(fruits.toString());
// console.log(fruits.join("-"));

fruits.splice(1,0, "apple", "water")
// console.log(fruits);

const arr1= ["Emil", "Tobias", "Linus"]

const person= {name:'mayraj', age:22}
const arr2 = arr1.concat(person)
// console.log(arr2[3]);
const a = fruits.toSorted()
// console.log(a);
// console.log(fruits);

// for sorting an numbers array have to use this tric


const num= [22,55,30,1,4,9]

num.sort(function(a,b){
    return a-b;
})
// console.log('sorted number array',num);

const numbers = [45, 4, 9, 16, 25];
const over18 = numbers.filter(myFunction);

//array method
function myFunction(value, index, array) {
  // return value > 18;
  return value *3;
}
//console.log(over18);

const newNumbers =numbers.map(myFunction)

function reduceFun (total, value){
  return total
}

const totalNum = numbers.reduceRight(reduceFun)
// console.log(totalNum);

const fruit=['apple', 'mango', 'goaba']

function findfruit(value){
  return value ==='mango'
}
// console.log(fruit.find(findfruit));

const date = new Date("2025-08-14")

// console.log(date.getFullYear());

function showDate(){
  document.getElementById('show').innerHTML= date.getFullYear()
}

const myfloat=3.04

function convertToInteger(methodName, num) {
    if(methodName == 'round'){
      return Math.round(num);
    }
    else if(methodName == 'ceil'){
      return Math.ceil(num);
    }
    else if(methodName == 'floor'){
      return Math.floor(num);
    }
    else{
      return console.log("NaN");
    }
}

const myNumber= convertToInteger('ceil', 0.04);

const numTrunc =Math.sign(myNumber)
// console.log(myNumber);
// console.log(numTrunc);

