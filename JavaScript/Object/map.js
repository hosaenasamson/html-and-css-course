
let student = {
    studentId : 1,
    name: 'Alice'
}

let newStudent = {
    2 : 'James'
}

let mapStudent = new Map();
console.log(mapStudent);

mapStudent.set(2,'Alice');
mapStudent.set(3, 'Bond');

console.log(mapStudent);

mapStudent.delete(3)

console.log(mapStudent);
