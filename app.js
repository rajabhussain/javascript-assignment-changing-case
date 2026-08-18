// Chapter 21 & 22 - String & Array Methods

// 1. String variable
let name = "Rajab Hussain";

console.log(name);
console.log(name.toUpperCase());
console.log(name.toLowerCase());
console.log(name.slice(0, 5));


// 2. Another string variable
let city = "Karachi";

console.log(city);
console.log(city.toUpperCase());
console.log(city.toLowerCase());
console.log(city.slice(0, 4));


// 3. Array variable
let students = ["Ali", "Hassan", "Usman", "Bilal"];

console.log(students);


// Array methods
students.push("Ahmed");
console.log(students);

students.pop();
console.log(students);

students.unshift("Hamza");
console.log(students);

students.shift();
console.log(students);

console.log(students.slice(1, 3));


// 4. One variable using multiple methods
let course = "Modern Web Development";

console.log(course);
console.log(course.toUpperCase());
console.log(course.toLowerCase());
console.log(course.slice(0, 6));
console.log(course.slice(7, 10));


// 5. Another array with methods
let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits);

fruits.push("Grapes");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.unshift("Watermelon");
console.log(fruits);

fruits.shift();
console.log(fruits);

console.log(fruits.slice(1, 3));