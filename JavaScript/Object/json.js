const person = `[
{ "name": "Bruce","age": 45} , 
{ "name" : "Tomas","age" : 34}
]`;

const seb = {
  name: "Tomas",
  age: 34,
};

let name = "Tomas";
let age = 34;

console.log(person);
console.log(typeof person);
console.log(seb);
console.log(typeof seb);

let parsePerson = JSON.parse(person);

console.log(parsePerson);
console.log(typeof parsePerson);
console.log(parsePerson[1]);

const jsonFile = [
  {
    "name": "Bruce",
    "age": 45,
    "isEmployed": true,
    "skills": ["Management", "Accounting"],
    "address": {
      "city": "Kampala",
      "country": "Uganda"
    }
  },
  {
    "name": "Tomas",
    "age": 34,
    "isEmployed": false,
    "skills": ["JavaScript", "HTML", "CSS"],
    "address": {
      "city": "Nairobi",
      "country": "Kenya"
    }
  }
];

console.log(jsonFile);

console.log(typeof jsonFile);

