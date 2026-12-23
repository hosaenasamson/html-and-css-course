
let student = {
    firstName: "Nahom",
    lastName: "Gebremedhin",
    isStudent: true,
}

console.log(student);

// Add age property to student object 

student.age = 24;

console.log(student);

// Update the isStudent property to false

student.isStudent = false;

console.log(student);

student.firstName = "Sara";

console.log(student);

// Remove the lastName property from the student object

delete student.lastName;

console.log(student);

