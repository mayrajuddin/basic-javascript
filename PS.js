// find leap year or not

function isLeapYear(year){
    if(year % 400 === 0 || (year %4 ===0 && year % 100 !== 0)){
        console.log(`${year} is a leap year!`);
    }else{
        console.log(`${year} is not a leap year!`);
    }
}

isLeapYear(2028)

// find vowels in sentence

const vowels= ['a', 'e','i','o','u','A','E','I','O','U']

function countVowel(sentence){
    let count=0;

    const letters = Array.from(sentence);
    letters.forEach(function(value){
        if(vowels.includes(value)){
            count++;
        }
    })

    return count;
}

console.log(countVowel("Allah is the Creator"));

//find dublicate value from array

const numbers=[2,1,3,1,5,6,3,10,6]

const dublicate= numbers.filter(function(value, index, array){
    return array.indexOf(value) === index;
})
console.log(dublicate);