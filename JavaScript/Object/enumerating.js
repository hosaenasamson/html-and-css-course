let groceriesPrice = {
  tomato: 2.5,
  onion: 1.5,
  potato: 3.0,
  garlic: 4.0,
  ginger: 5.0,
  cabbage: 6.0,
};

console.log(groceriesPrice);

// Enumerating the properties of the groceriesPrice object using for...in loop

// 1) for ... in loop

let totalPrice = 0;

for (let key in groceriesPrice) {
  // console.log( groceriesPrice[key]);
  totalPrice = totalPrice + groceriesPrice[key];
}

console.log(totalPrice);

// console.log(`Total price of grocery is ${totalPrice}`);

// 2) 

// a) Object.entries() method will return an array of key-value pairs from the groceriesPrice object.

// console.log(Object.entries(groceriesPrice));

// b) Object.keys() method will return an array of keys from the groceriesPrice object.

// console.log(Object.keys(groceriesPrice));

// c) Object.values() method will return an array of values from the groceriesPrice object.

let waga = Object.values(groceriesPrice);

console.log(waga);

let totalWaga = waga.reduce((a,b) => a + b, 0);

console.log(totalWaga);

let doublePrice = waga.map((price) => price * 2);

console.log(doublePrice);

let totalDoublePrice = doublePrice.reduce((a, b) => a + b,0);

console.log(totalDoublePrice);