//1. javasript conditional

// if else
let suhu = 10;
if (suhu >= 35) {
  console.log("Suhu Panas");
} else {
  console.log("Suhu Normal");
}

// if else if - else
// jika nilai 91 - 100 = A
// jika nilai 81 - 90 = B
// jika nilai 71 - 80 = C
// jika nilai <= 70 = D
// let nilai = 85;
// if (nilai >= 91 && nilai <= 100) {
//   console.log("Nilai A");
// } else if (nilai >= 81 && nilai <= 90) {
//   console.log("Nilai B");
// } else if (nilai >= 71 && nilai <= 80) {
//   console.log("Nilai C");
// } else if (nilai <= 70) {
//   console.log("Nilai D");
// } else {
//     console.log("out of range");
// }

// // switch case
// let hari = 1;
// switch (hari){
//   case 1:
//     console.log("Hari Senin");
//     break;
//     case 2:
//         console.log("Hari Selasa");
//         break;
//     case 3:
//         console.log("Hari Rabu");
//         break;
//     case 4:
//         console.log("Hari Kamis");
//         break;
//     case 5:
//         console.log("Hari Jumat");
//         break;
//     case 6:
//         console.log("Hari Sabtu");
//         break;
//     case 7:
//         console.log("Hari Minggu");
//         break;

// }

// 2. javascript loop
// for loop
// for (let i = 1; i <= 10; i++) {
//   console.log("Perulangan ke - " + i);
// }

// // whi1le loop
// let i = 1;
// while (i <= 10) {
//   console.log(i);
//   i++;
// }

// // do while loop
// let j = 1;
// do {
//   console.log("Do while loop ke - " + j);
//   j++;
// } while (j <= 10);

let numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// Build-in method array
// 1. forEach()
// numbers.forEach(function (number) {
//   console.log(number);
// });

// // 2. map()
// let output = numbers.map(function (value) {
//   return value + 2;
// });

// console.log(output);

// 3. filter
// let output = numbers.filter(function (value) {
//   return value > 2;
// });
// console.log(output);

// 4.find
let output = numbers.find(function (value) {
  return value > 2;
});
console.log(output);
