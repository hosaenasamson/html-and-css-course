let numbers = [1, 4, 7, 2, 9, 7, 5, 7, 5, 9, 7];

console.log(numbers);
console.log(numbers.length);

let setNumbers = new Set(numbers);

console.log(setNumbers);
setNumbers.add(8)
setNumbers.add(2)

console.log(setNumbers);

setNumbers.delete(4);

console.log(setNumbers);



// let arraySetNumbers = [...setNumbers]; //Spread method clone

// console.log(arraySetNumbers);
// console.log(arraySetNumbers[1]);
