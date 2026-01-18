const player = {
    name: 'Fahad',
    age: 27,
    sports: 'pubg',
    team: 'gorib Team',
    }

    console.log(player.team);

    const family ={
        father: {
            fName: 'Nurul Absar',
            age: 76,
            profession: 'Private job'
        },
        mother:{
            mName: 'Jahanara Begum',
            age: 56,
            profession: 'House wife'
        }
    }

    const fAge= family.father.age
    const mAge= family.mother.age
    console.log(fAge + mAge);
    console.log(Object.keys(family.father));

    //find key 

    const keysOfFamily= Object.keys(family);
    console.log(keysOfFamily.includes("mother"));

    // another way

    if("myName" in family){
        console.log(true);
    }else{
        console.log(false);    }

const book={
    name: 'ikhlas',
    price: 55,
    page: 50
}
const keys= Object.keys(book)
for(const key of keys){
    console.log(key, book[key]);
}