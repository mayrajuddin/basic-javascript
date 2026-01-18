const sub=["english", "OOP", "Programming"]
for(let item of sub){
    // console.log(item);
}

const birthYear=[2000,1988,1985,1984, 1951,1991]
for(let year of birthYear){
    // console.log(year);
}

// for loop

for(let i= 150; i<=170; i++){
    // console.log(i);
}

let sum = 0;
for (let i = 31; i<=58; i++ ){
    // console.log(i);
    sum+=i;
}
console.log(sum);

const person= {fname: "Mayraj", age: 22,gender: "male"}

for (let x in person){
    //console.log(person[x]);
}

//while 
let num=1;
let  sum2 =0;
while(num<=10){
    sum2 = sum2+num;
    num++;
}
// console.log(sum2);

let rollSum=0;
let roll=1;
while(roll<=50){
    rollSum+=roll;
    roll++;
}

// console.log(rollSum);
let text='';
for (let i = 1; i < 10; i++) {
  if (i === 3) { continue; }
//   console.log(i);
  text += "The number is " + i + "<br>"; 
}
//break
for(let i=1;i<=30; i++){
    if(i>15){
        break
    }
    console.log(i);
}

//continue

for(let i=1; i<20; i++){
    if(i==12){
        continue;
    }
    // console.log(i);
}

for(let i=1; i<=25; i++){
    // if(i%10==0){
    //     break
    // }
    if(i%3==0){
        continue;
    }
    console.log(i);
}