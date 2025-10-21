// 1.IIFE
let output = (function (berat, tinggi) {
  let BMI = berat / (tinggi * tinggi);
  return BMI < 25
    ? "BMI anda adalah: " + BMI + " kekurangan berat badan"
    : "BMI anda :" + BMI + "Kelebihan Berat Badan";
})(100, 1.8);
console.log(output);

// 2. Callback
function BMI(berat, tinggi, callback) {
  let result = berat / (tinggi * tinggi); // hitung BMI
  console.log(callback(result)); // cetak hasil callback langsung
}

BMI(90, 1.7, function (result) {
  return result < 25
    ? "BMI anda adalah " + result + " kekurangan berat badan"
    : "BMI anda adalah " + result + " kelebihan berat badan";
});
