// IIFE & Callback Function
// 1. IIFE (Immediately Invoked Function Expression)
// self executing anonymous function

// (function () {
//   console.log("Hello world");
// })();

// IIFE with parameter & return value
// let output = (function (fullName) {
//   return "Hello" + fullName;
// })("John Doe");
// console.log(output);

// // 2. Callback function
// // function passed into another function as an argument
function greetings(callback) {
  let result = callback("John Doe");
  return result;
}

// callback function must be an anonymous function
// greetings(function () {
//   console.log("Helllo Callback");
// });

// Callback with parameter & return value
let output = greetings(function (fullName) {
  return "Hello " + fullName;
});

console.log(output);
//exercise 01
// buat program untuk menghitung BMI dengan menggunakan
// IIFE & callback function yang memiliki parameter dan return value
// 1.IIFE
