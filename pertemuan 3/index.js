// // javascript variable and operators
// // 1.javascript variable
// // Deklarasi variable
// let namaVariabel1 = "hello";
// const namaVariabel2 = "world";


// let fullName = "John Doe"  // Camel case
// let FullName = "John Doe"  // pascal case
// let full_name = "John Doe" // snake case

// // tipe tipe data
// const gender ="male" // string
// let age = 30 // number
// let weight = 90.6 // number float
// let isMarried = false //boolean
// let grade = null //null
// let address //undefined

// console.log(gender, age, weight,isMarried, grade)



// // 2. JavaScript opertor
// // a. Aritmathic Operator (+,-,*,/,%,**)
// let bil1 = 20
// let bil2 = 50
// console.log(bil1 + bil2)
// console.log(bil1 - bil2)
// console.log(bil1 * bil2)
// console.log(bil1 / bil2)
// console.log(bil1 % bil2)
// console.log(bil1 ** bil2)

// // mini exercise
// let jari = 100
// let phi = 3.14

// let hasil = phi*(jari*jari)
// console.log(hasil)

// //b. assignment operator (=, +=, -=,*=, /=)
// let bilangan =5 
// bilangan += 5


// // c. String operation (+) concantination
// const firstName = "John"
// const lastName = "Doe"
// console.log(firstName+" "+lastName) 


// // d. relational operator (==,===, >, <, >=, <=, !=)
// let bil3 = 30

// console.log(bil1 == bil2)


// // e. logical operator (||, &&, !)
// console.log(true&&true)
// console.log(true&&false)
// console.log(false&&true)
// console.log(false&&false)

// console.log(true||true)
// console.log(true||false)
// console.log(false||true)
// console.log(false||false)

// console.log(!true)


// // f. ternary operator (? :)
// let umur = 16
// let isEligible = umur>= 17? "Bisa Buat KTP" : "belum bisa buat KTP"
// console.log(isEligible)


// mini exercise
let berat = 70
let tinggi = 1.70

let BMI = berat/(tinggi*tinggi)

let lebih = BMI > 25? "BMI anda adalah "+BMI+'Kategori kelebihan berat badan': "tidak normal"
console.log(lebih)


let rendah = BMI < 25? "BMI anda adalah "+BMI+ "kekurangan berat badan" : "normal"
console.log(rendah)