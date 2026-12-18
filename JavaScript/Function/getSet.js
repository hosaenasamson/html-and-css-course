let age = 25; //Global variable 

let student = {
  firstName: "John",
  lastName: "Doe",
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  set fullName(value){
    let nameParts = value.split(" ");
    this.firstName = nameParts[0];
    this.lastName = nameParts[1];
  }
};

console.log(student.firstName);
// student.fullName = "Alice James"
console.log(student.fullName);