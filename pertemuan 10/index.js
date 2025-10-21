// Rest Parameter & Spread Operator
//1. Rest Parameter
// a. Rest parameter bertipe array
const funct1 = (...rest) => {
  console.log(rest);
};

funct1(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// mini exercise
// buatlah fungsi yang dapat menjumblahkan semua nilai pada argument fungsi
const addNumber = (...numbers) => {
  let sum = 0;
  rest.forEach((num) => (sum += num));
  console.log(sum);
};
addNumber(1, 2, 3, 4, 5, 6, 7);

// 2. spread operator
//berkaitan dengan array dan object
// a. spread operator pada array
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(...numbers);

// kegunaan spread operator pada array
// 1. duplikasi array
const numbers2 = [...numbers];
console.log(numbers2);

// 2. menggabungkan 2 array
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

let arrGabungan = [...arr1, ...arr2, ...arr3];
console.log(arrGabungan);

// kegunaan spread operator pada object
// 1. duplikasi object
const person = {
  name: "John",
  status: "Student",
  age: 30,
};

const person2 = { ...person, address: "Manado" };
console.log(person2);

// 2. menggabungkan 2 object
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const obj3 = { e: 5, f: 6 };

const objGabungan = { ...obj1, ...obj2, ...obj3 };
console.log(objGabungan);
