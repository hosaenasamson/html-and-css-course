let course1 = "Git";

console.log(`Universal variable scope: ${course1}`);

function Greeting(name) {
  console.log(
    `Line 6: Inside the Greeting function variable scope: ${course1}`,
  );
  let course2 = "HTML & CSS";
  console.log(
    `Line 8: Inside the Greeting function variable scope: ${course2}`,
  );
  this.name = name;
  this.selamta = function () {
    let course3 = "JavaScript";
    console.log(
      `Line 13: Inside the selamta function variable scope: ${course1}`,
    );
    console.log(
      `Line 14: Inside the selamta function variable scope: ${course2}`,
    );
    console.log(
      `Line 15: Inside the selamta function variable scope: ${course3}`,
    );
    return `Welcome ${this.name}!`;
  };
  this.askAge = () => `${this.name}, how old are you?`;
}

const name1 = new Greeting("Alice");
console.log(name1);
console.log(name1.selamta());
// console.log(name1.selamta());
// console.log(name1.name);
// console.log(name1.askAge());

// const firstName = "Abraham";
// const nickName = "Miki";

// const name = ["Abraham", "Miki" ,'Software Engineer', 'Freelancer'];

// const shm = {
//   name: "Abraham",
//   nickName: "Mike",
//   occupation: 'Software Engineer',
//   anotherJob : 'Freelancer',
// };
