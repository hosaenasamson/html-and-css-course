           // Answer 1 //

// let numbers = [1, 2, 3];
// numbers.push(4, 5,);
// console.log(numbers);

           // Answer 2 //

// let numbers = [10, 20, 30]
// numbers.unshift(5)
// console.log(numbers)

          // Answer 3 //

// let items = ['a', 'b', 'e', 'f']
// items.splice(2,0,'c', 'd')
// console.log(items);

          // Answer 4 //

// let numbers = [1, 2, NaN, 4];

// console.log(numbers.indexOf(2));
// console.log(numbers.includes(2));

        // Answer 5 //

// let users = [
//     { id: 10, name: 'Alice' },
//     { id: 42, name: 'Bob' },
//     { id: 99, name: 'Charlie' }
// ];

// function findUser() {
//     let user = users.find(function(person) {
//         return person.id === 42;
//     });

//     console.log(user);
// }

// findUser();

         // Answer 6 //

// let scores = [55, 70, 85, 90, 70];

// let result = scores.findIndex(function(score) {
//     return score > 80;
// });

// console.log(result);

         // Answer 7 //

// let stack = [100, 200, 300];

// let removedItem = stack.pop();

// console.log(removedItem);
// console.log(stack);

            // Answe 8 // 

// let queue = ['task1', 'task2', 'task3'];

// let removedTask = queue.shift();

// console.log(removedTask);
// console.log(queue);

            // Answer 9 //

// let numbers = [5, 10, 15, 20, 25];

// let removed = numbers.splice(1, 3);

// console.log(numbers);
// console.log(removed);

           // Answer 10 //

// let data = [1, 2, 3, 4, 5];

// Method 1
// data.length = 0;

// Method 2
// data= [];

// Method 3
// data.splice(0);

// console.log(data);

           // Answer 11 //

// 1# Using concat() method:

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let result = arr1.concat(arr2);

// console.log(result);


// 2# Using Spread Operator:

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let arr3 = [10, 23, 34, 67]

// let result = [...arr1, ...arr2, ...arr3];

// console.log(result);

             // Answer 12 //

//  let letters = ['a', 'b', 'c', 'd', 'e'];

// let result = letters.slice(1, 4);

// console.log(result);
// console.log(letters);       


             // Answer 13 //

// let numbers = [10, 20, 30, 40];

// Using for...of loop
// for (let number of numbers) {
//     console.log(number);
// }

// Using forEach() method
// numbers.forEach(function(number) {
//     console.log(number);
// });

           // Answer 14 //

// let fruits = ['apple', 'banana', 'cherry'];

// fruits.forEach(function(fruit, index) {
//     console.log(fruit, index);
// });


            // Answer 15 //

// let words = ['senior', 'javascript', 'developer'];

// function createKebabCase(words) {
//     return words.join('-');
// }

// console.log(createKebabCase(words));

            // Answer 16 //

// let fruits = ['banana', 'apple', 'cherry'];

// fruits.sort();

// console.log(fruits);

          // Numbers .sort()//

//  let numbers = [10, 5, 20, 2];

// numbers.sort(function(a, b) {
//     return b - a;
// });
        // 2nd Method//
// numbers.sort((a, b) => a - b);

// console.log(numbers);

             // Answer 17 //

// let products = [
//     { name: 'Laptop', price: 1200 },
//     { name: 'Mouse', price: 25 },
//     { name: 'Monitor', price: 300 }
// ];

// products.sort((a,b) => a.price - b.price)

// function comparePrice(a, b) {
//     return b.price - a.price;
// }

// products.sort(comparePrice);

// console.log(products);


             // Answer 18 //


// let positiveNums = [2, 4, 6, 8];

// let allPositive = positiveNums.every(num => num > 0);

// console.log(allPositive);


// let mixedNums = [2, -3, 4, 6];

// let hasNegative = mixedNums.some(num => num < 0);

// console.log(hasNegative);


             // Answer 19 //

// let numbers = [1, 2, 3, 4, 5, 6];

// let result = numbers
//     .filter(num => num % 2 !== 0)
//     .map(num => num ** 3);

// console.log(result);


             // Answer 20 //


//  let numbers = [10, 20, 30, 40];

// let total = numbers.reduce(function(accumulator, currentValue) {
//     return accumulator + currentValue;
// }, 0);

// console.log(total);    


            // Answer 21 //


// let data = [5, "apple", 10, "banana", 15];

// let total = data
//     .filter(item => typeof item === "number")
//     .map(item => item * 2)
//     .reduce((sum, item) => sum + item, 0);

// console.log(total);


           // Answer 22 //

// let transactions = [
//     { id: 1, type: 'credit', amount: 150 },
//     { id: 2, type: 'debit', amount: 45 },
//     { id: 3, type: 'credit', amount: 300 },
//     { id: 4, type: 'debit', amount: 100 }
// ];

// let result = transactions.filter(function(transaction) {
//     return transaction.amount > 100;
// });

// console.log(result);


          // Answer 23 //

// let temperaturesCelsius = [0, 20, 30, 37];

// let temperaturesFahrenheit = temperaturesCelsius.map(function(celsius) {
//     return (celsius * 9/5) + 32;
// });

// console.log(temperaturesFahrenheit);


            // Answer 24 //


//    let cart = [
//     { price: 10, qty: 2 },
//     { price: 15, qty: 4 },
//     { price: 20, qty: 1 }
// ];

// let grandTotal = cart.reduce(function(total, item) {
//     return total + (item.price * item.qty);
// }, 0);

// console.log(grandTotal);         



           // Answer 25 //


// let employees = [
//     { name: 'Sam', salary: 40000, active: true },
//     { name: 'Jane', salary: 60000, active: false },
//     { name: 'Alex', salary: 80000, active: true }
// ];

// let totalPayroll = employees
//     .filter(employee => employee.active === true)
//     .map(employee => employee.salary * 1.1)
//     .reduce((total, salary) => total + salary, 0);

// console.log(totalPayroll);









