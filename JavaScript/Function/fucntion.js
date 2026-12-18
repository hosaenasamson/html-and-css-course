// let name1 = "James"; // name1 variable name
// // let numbers = [1, 2, 3, 4, 5]; // Array data type
// console.log("Welcome " + name1 + "!"); //Concatenate
// console.log("How old are you? " + name1);
// let name2 = "Alice";
// console.log("Welcome " + name2 + "!");
// console.log("How old are you? " + name2);
// let name3 = "Bond";
// console.log(`Welcome ${name3}!`);
// console.log(`How old are you? ${name3}`);
// let name4 = "Jennifer";
// console.log(`Welcome ${name4}!`);
// console.log(`How old are you? ${name4}`);

// Variable declare => let, var and const

// Function
function greeting(name) {
  console.log(`Welcome ${name}!`);
  console.log(`${name}, How old are you?`);
}

greeting("Alice");
greeting("James");
// greeting("Bond");
// greeting("Jennifer");
// greeting("Hossy");
// greeting("Abiti");
// greeting("Meron");
// greeting("Luna");

// Arrow function (=>) is a concise syntax for writing function expression.

function selamat(shm){
    return `Enkua bselam metsaka/ki ${shm}`
}

const hossy = selamat("Hossy");
console.log(hossy);

const add = (a,b) => {
    return a + b;
}
console.log(add(4,5));

const mdmar = (a,b) => a + b;

console.log(mdmar(4,5));
