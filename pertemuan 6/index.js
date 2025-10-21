//Array & and object in javascirpt
//1. array
//cara mendeklraksikan array

//1/ array literal
let students = ["andi", "budi", "caca", "Peter", "Bob"];
let andi = ["andi", 20, true, [80, 90, 100]];

// cara 2. kata kunci "new"
let employees = new Array("andi", "budi", "caca", "Peter", "Bob");

// menampilkan semua element array sekaligus
console.log(students);
console.log(students[2]);

// merubah element array berdasarkan index
andi[2] = false;
console.log(andi);

// menampilkan element terakhir didalam array
console.log(students[students.length]);
console.log(students[students.length - 1]);

// array method
let array = [1, 2, 3, "hello", false, true];

// 1. toString() => mengubah array menjadi string
console.log(array.toString());

//2. join() => mengubah array menjadi string dengan pemisah tertentu
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join(" # "));

// 3. pop() => menghapus element terakhir dari array
array.pop();
console.log(array);

//4. push() => menambah element diakhir array
array.push("selamat datang");
console.log(array);

// 5. shift() => menghapus element pertama dari array
array.shift();
console.log(array);

// 6. unshift() => menambah element di awal array
array.unshift("selamat sore");
console.log(array);

// 7. splice() => menambahkan/menghapus element di tengah array
array.splice(2, 0, 4);
console.log(array);

// 8. slice() => mengambil sebagian element dari array
let numbers = array.slice(1, 4);
console.log(numbers);

//9. concat() => menggabungkan 2 atau lebih array
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let num3 = [7, 8, 9];
let combinenumbers = num1.concat(num2, num3);
console.log(combinenumbers);

// 2. object -> memiliki property dan nilai
let johnObj = {
  fullName: "John Doe",
  age: 30,
  isActive: true,
  grade: [80, 90, 100],
  address: {
    street: "Jl. Arnold Mononutu",
    city: "Minahasa Utara",
    province: "Sulawesi Utara",
  },
  sayHello: function () {
    console.log("Hello, my name is " + this.fullName);
  },
};

// cara mengakses element dalam object
// 1. Dot notation
console.log(johnObj.fullName);
console.log(johnObj.grade[1]);
console.log(johnObj.address.street);
johnObj.sayHello();

// 2. Bracket notation
console.log(johnObj["fullName"]);
console.log(johnObj["grade"][1]);
console.log(johnObj["address"]["street"]);
johnObj["sayHello"]();

johnObj.job = "Web Developer"; // jika aproperty tidak ada maka akan ditambahkan
delete johnObj.isActive; // menghapus property dalam object
console.log(johnObj);
