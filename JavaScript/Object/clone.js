// 1) Method clone

// New address for person1
let person1 = { 
  name: "John",
  age: 23,
};


// Copy address of person1
let person2 = person1;

console.log(person1);
// console.log(person2);

// person2.name = 'Abel';

// console.log(person2);
// console.log(person1);

let person3 = {}; // new address for person 3

console.log(person3);

for (let key in person1) {
  person3[key] = person1[key];
}

console.log(person3);
person3.name = 'Abel';
person3.age = 24;
console.log(person3);
console.log(person1);

// 2) Method clone

let car1 = {
    brand: 'Tesla',
    color: 'White'
}

console.log(car1);
let car2 = Object.assign({model: 2024}, car1);

console.log(car1);
console.log(car2);

car2.brand = "BMW";
car2.color = 'Black';
console.log(car2);

// 3) Method clone

let visit1 = {
    country: 'Brazil',
    city: 'Rio'
}

console.log(visit1);

let visit2 = {...visit1};

console.log(visit2);
visit2.country = "Greec";
visit2.city = "Athence";
console.log(visit2);

