let time = 7;

if(time<6){
    console.log("tomar nasta ready");
}
else{
    console.log("Deri kore ashco ajke tumi nasta paba na");
}

let login= false

if(login == true){
    console.log("Welcome");
}else{
    console.log("Get Lost!");
}

let run = 4;
if (run==5) {
    console.log("Good you run 5 km! here your chocolate");
}else{
    console.log("You didn't run, So you gain pet");
}

let marks =85;
if(marks>80){
    console.log("i well buy you a bike");
}else{
    console.log("tui 80 theke kom paisos bike kine dibo na");
}

let weather= 35;
if(weather>30){
    console.log("Start the Air conditioner...");
}else{
    console.log("Kombol khaye de thanda pore");
}

// && / || operator

const salary = 60000
const isBCS=true

if(salary > 50000 && isBCS == true){
    console.log("Sei level er--- patro");
}else{
    console.log("Dure ja gorib");
}

const en=90
const math=75
if(en>85 || math> 80){
    console.log("tumi admission nite parba");
}else{
    console.log("toke biye diye dibo.. marks kom paisis");
}

const attendence = 85;
const isHwSubmitted=true
if(attendence > 80 && isHwSubmitted == true){
    console.log("tmi exam dite parba");
}else{
    console.log("tumi fail");
}

const price = 3000

if(price>= 5000){
    const discount = price / 100 *10;  // main total price / 100 * discount parsentage 
    const pay = price -discount
    console.log(pay);
}else if(price >= 2500){
    const discount = price /100 *5;
    const pay = price-discount;
    console.log(pay);
}
else{
    console.log(price);
}

const acBalance=55000

if(acBalance < 1000){
    console.log("Deposit money");
}else if(acBalance >= 1000 && acBalance <= 5000){
    console.log("enjoy your life");
}else{
    console.log("Get married");
}

const bookPage=520

if(bookPage < 100){
    console.log("Small Book");
}else if(bookPage >100 && bookPage <=500){
    console.log("Mid-size Book");
}else{
    console.log("Heart-Attack Book");
}