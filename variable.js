const birthYear = 2000;
const totalBS = 7;
const students = 26;
const marks = 6;
const rooms = 3;
const studyHours = 3;

const number = [0, 1, 6, 2, 8, 6, 4, 9, 2, 9, 5];
/**
console.log(number);

const age = 25;
console.log(age);
const bookstoread = 3;
console.log(bookstoread);

const wakeuptime = 9.15;
console.log(wakeuptime);

const wastedTime = 2;
console.log(wastedTime);

const borrow = 0;
console.log(borrow);

const goals = 17;
console.log(goals);

const pillow = 3;
console.log(pillow);

// string variables

const myName = "Mayraj Uddin";
console.log(myName);

const address = "khulshi";
console.log(address);

const friendUniversityName = "PCIU";
console.log(friendUniversityName);

const fanOf = "Hlima";
console.log(fanOf);

const movieOfTheYear = "HIT-3";
console.log(movieOfTheYear);

const hobby = "buildFancyHom";
console.log(hobby);

const favColor = "blue";
console.log(favColor);

// boolean type variable

const isHeHappy = false;
console.log(isHeHappy);

const isSheTextMe = false;
console.log(isSheTextMe);

const celebrating = true;
console.log(celebrating);

const isHappy = true;
console.log(isHappy);

const hasMoney = false;
console.log(hasMoney);

const isHungry = true;
console.log(isHungry);

const isStudyDone = false;
console.log(isStudyDone);

const isPhoneCharged = false;
console.log(isPhoneCharged);

const isDinnerDone = false;
console.log(isDinnerDone);

// math

const income = 100;
const cost = 40;
const remaining = income - cost;
console.log(remaining);

const pencil = 10;
const everyUse = 2;
const usestime = pencil / everyUse;
console.log(usestime);

const money = 60;
const spendEveryTime = 15;
const spendHowManyTime = money / spendEveryTime;
const extraMoney = money % spendEveryTime;
console.log(spendHowManyTime);
console.log(extraMoney);

function exFun() {
  document.getElementById("extenalJs").innerHTML =
    "Paragraph changed by JavaScript from External file";
}

//comparison

console.log(50 =='50');
console.log(50 ==='50');
console.log("JavaScript" == 'JavaScript');
console.log("JavaScript" === 'JavaScript');

//both are false because one has small letter and other has capital letter 
console.log("test" == "TEST");
console.log("test" === "TEST");


// objects

const teacher={
  name: 'yunus',
  age: 65,
  subject: 'economics',
  address: 'Chattogram'
}

const tree = {
  name: 'apple',
  age: '3 years',
  height: 10
}

const bike={
  name: 'classic300',
  brand: 'royal enfiled',
  milege: '120 kmph',
  color: 'darkgreen',
  weel: 2,
}

const player = {
  name: 'nahid',
  age: 19,
  team: "under 19",
  sport: "football"
}

console.log(player.team);

const collage={
  name: 'ndc',
  establish: 1949,
  groups: ['Science','Arts', 'Commerce']
}

console.log(collage.groups[1]);

const family={
  father: {
    name: 'nurul absar',
    age: 76,
    profession: 'Job holder'
  },
  mother: {
    name: 'Jahanara',
    age: 65,
    profession: "house wife"
  }
}

const fatherAge= family.father.age
const motherAge= family.mother.age

console.log(fatherAge+ motherAge);

// find all name of object keys

console.log(Object.keys(family));

// easy way to check key exits or not

if('mother' in family){
  console.log('exits');
}else{
  console.log('not exits');
}

// object entities
console.log(Object.entries(player));

const naam= "No Name";

let letter = naam[2];
console.log(letter);

console.log(naam.slice(3, 6));

console.log(naam.substring(3,7));

let num = "5"
let padd= num.padStart(3, "0")
let toNum = parseInt(padd)
console.log( typeof toNum, toNum);

let animal = "duck, water, tree"

let findAnimal=animal.slice(0, 4)
console.log(animal);
console.log(findAnimal);


let data = "     myname "

console.log(data.trim());

 * 
 */

//String search

let details= 'animal person fish tree nature sky sea animal animal animal'

// console.log(details.length);

let regex= /animal 8*/g
// console.log(details.matchAll(regex));
