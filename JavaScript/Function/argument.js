// Argument when passed to a function is an array, it can be accessed using the arguments object or by using the rest parameter syntax. Here's an example of both methods:

// Using the arguments object

// function sum() {
//   let total = 0;
//     for (let i = 0; i < arguments.length; i++) {
//         total += arguments[i];
//     }
//     return total;
// }

// Pass by value

let x = 12; // Global variable

function changeValue(x) {
  x = 99;
  console.log("Inside function: " + x); // Output: 99
}

changeValue(x);
console.log(`Outside of the function value: ${x}`); // Output: 12

// Pass by reference

let person = { name: "Alice", age: 25 }; // Global variable
console.log(`Line 28 -> Outside of the function value: ${person.name} and ${person.age}`); // Output: Alice

function changePerson(person) {
  person.name = "Bob"; // Modifying the property of the object
  console.log("Inside function: " + person.name); // Output: Bob
}

changePerson(person);
console.log(`Line 36 -> Outside of the function value: ${person.name} and ${person.age}`); // Output: Bob
