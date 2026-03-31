let a = 30
let b = "30"
// the difference between a and b is that a is a number and b is a string. They are different data types, which means they are stored and processed differently in memory. When we compare a and b using the strict equality operator (===), it will return false because they are not the same type. However, if we use the loose equality operator (==), it will return true because it will convert b to a number before comparing it to a.
console.log(typeof a);
console.log(typeof b);

let isStudent = true;
let isTeacher = "false";
// the difference between isStudent and isTeacher is that isStudent is a boolean value (true) while isTeacher is a string value ("false"). They are different data types, which means they are stored and processed differently in memory. When we compare isStudent and isTeacher using the strict equality operator (===), it will return false because they are not the same type. However, if we use the loose equality operator (==), it will also return false because "false" as a string does not convert to a boolean true or false.
console.log(typeof isStudent);
console.log(typeof isTeacher);