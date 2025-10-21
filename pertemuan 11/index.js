// // Destructuring & Module
// //1. Destructuring/ Destrukturisasi Array & Object
// let numbers = [1, 2, 3, 4, 5]; // Structuring

// // Destructuring Array
// // let num1 = numbers[0];
// // let num2 = numbers[1];
// // let num3 = numbers[2];
// // let num4 = numbers[3];
// // let num5 = numbers[4];

// // const [num1, num2, num3, num4, num5] = numbers; // Destructuring
// // console.log(num1, num2, num3, num4, num5);

// // Destructuring sebagian item saja
// // const [num1, , num3, , num5] = numbers;
// // console.log(num1, num3, num5);

// // // Destructuring dengan rest parameter
// // const [num1, ...rest] = numbers;
// // console.log(num1, rest);

// // Destructuring Object
// const person = {
//   fullName: "John",
//   age: 30,
//   isActive: true,
// };

// // const fullName = person.name;
// // const age = person.age;
// // const isActive = person.isActive;

// // const { name, age, isActive } = person;
// // console.log(name, age, isActive);

// // sebagian item saja
// const {age} = person;
// console.log(age);

// // dengan rest parameter
// const {fullName, ...rest} = person;
// console.log(fullName, rest);

// // mini exercise
// // cari bagian mana bisa ditambahkan destructuring
// function calculateAge(birthYear){
// 	return 2019 - birthYear;
// }

// function yearUntilRetirement(year, firstName){
// 	var age = calculateAge(year);
//     var retirement = 60 - age;

// 	if(retirement > 0){
//     	console.log(firstName + ' retires in '+ retirement + ' years');
// 	} else {
//     	console.log(firstName + ' is already retired.');
// 	}
// }

// yearUntilRetirement(year, 1990, firstName, 'John');

// //module
import { Student as mahasiswa, angka } from "./data.js"; // front -end
// const Student = require("./data.js"); // back-end
import sayGreetings from "./SayGreetings.js";

console.log(mahasiswa);
console.log(angka);
sayGreetings();
