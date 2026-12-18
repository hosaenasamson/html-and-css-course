let age = 25; //Global variable

let student = {
  firstName: "John",
  lastName: "Doe",
  fullName: function () {
    return `${this.firstName} ${this.lastName} `;
  },
};

console.log(student.firstName);
student.firstName = "Alice";
student.lastName = "James";
console.log(student.fullName());
