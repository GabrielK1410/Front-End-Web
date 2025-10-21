// // //1. string literal
// // let fullName = "John Doe";
// // let age = 30;
// // let address = "Manado";

// let kalimat =
//   "Halo nama saya " +
//   fullName +
//   ", umur saya " +
//   age +
//   " tahun, alamat saya di " +
//   address;
// console.log(kalimat);

// let kalimat2 = `Halo nama saya ${fullName}, umur saya ${age} tahun, alamat saya di ${address}`;
// console.log(kalimat2);

// //2. Arrow function
// function sayGreetings(fullName) {
//   return `Halo, my name is ${fullName}`;
// }

// console.log(sayGreetings("John Doe"));

// let sayGreetings2 = (fullName) => `Halo, my name is ${fullName}`;
// console.log(sayGreetings2("Jane Doe"));

// // Arrow function pada IIFE
// let output1 = (() => `Halo, my name is John Wick`)();
// console.log(output1);

// let output2 = ((fullName) => `Halo, my name is ${fullName}`)("John Wick");
// console.log(output2);

// // arrow function pada callback
// let numbers = [1, 2, 3, 4, 5];
// let output3 = numbers.map((item) => item * 2);
// console.log(output3);

// // 3. Default parameter
// function sayGreetings(fullName, age, address ) => {

//     if(fullName === undefined) {
//         fullName = "John Doe";
//     }
//     if(age === undefined) {
//         age = 30;
//     }
//     if(address === undefined) {
//         address = "Manado";
//     }

//     return `Halo nama saya ${fullName}, umur saya ${age} tahun, alamat saya di ${address}`;
// }

// console.log(sayGreetings());

// const sayGreetings = (fullName = "John Doe", age = 30, address = "Manado") => {
//     return `Halo nama saya ${fullName}, umur saya ${age} tahun, alamat saya di ${address}`;
// }

// console.log(sayGreetings());

// mini exercise

let countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antigua &amp;Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bermuda",
  "Bhutan",
  "Bolivia",
  "Bosnia &amp; Herzegovina",
  "Botswana",
  "Brazil",
  "British Virgin Islands",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cambodia",
  "Cameroon",
  "Cape Verde",
  "Cayman Islands",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Congo",
  "Cook Islands",
  "Costa Rica",
  "Cote D Ivoire",
  "Croatia",
  "Cruise Ship",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Estonia",
  "Ethiopia",
  "Falkland Islands",
  "Faroe Islands",
  "Fiji",
  "Finland",
  "France",
  "French Polynesia",
  "French West Indies",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Gibraltar",
  "Greece",
  "Greenland",
  "Grenada",
  "Guam",
  "Guatemala",
  "Guernsey",
  "Guinea",
  "Guinea Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Isle of Man",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jersey",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kuwait",
  "Kyrgyz Republic",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Macau",
  "Macedonia",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Montserrat",
  "Morocco",
  "Mozambique",
  "Namibia",
  "Nepal",
  "Netherlands",
  "Netherlands Antilles",
  "New Caledonia",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "Norway",
  "Oman",
  "Pakistan",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Puerto Rico",
  "Qatar",
  "Reunion",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Pierre &amp; Miquelon",
  "Samoa",
  "San Marino",
  "Satellite",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "St Kitts &amp; Nevis",
  "St Lucia",
  "St Vincent",
  "St. Lucia",
  "Sudan",
  "Suriname",
  "Swaziland",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor L'Este",
  "Togo",
  "Tonga",
  "Trinidad &amp; Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Turks &amp; Caicos",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "Uruguay",
  "Uzbekistan",
  "Venezuela",
  "Vietnam",
  "Virgin Islands (US)",
  "Yemen",
  "Zambia",
  "Zimbabwe",
];

// dengan menggunakan arrow function cari index negara Taiwan
// clue : findIndex()
let taiwanIndex = countries.findIndex((country) => country === "Taiwan");
console.log(taiwanIndex);

// mencari negara indonesia
let indonesia = countries.findIndex((country) => country === "Indonesia");
console.log(indonesia);
