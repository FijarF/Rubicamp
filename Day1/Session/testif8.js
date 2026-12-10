let berat = 70; // kg
let tinggi = 1.75; // meter
const BMI = berat / (tinggi * tinggi)
let kategori
console.log(BMI)


if (BMI < 18.5) {
    kategori = "Underweight"
} else if (BMI < 25) {
    kategori = "Normal"
} else if (BMI < 30) {
    kategori = "Overweight"
} else {
    kategori = "Obese"
}

console.log(`BMI: ${BMI}
Kategori: ${kategori}`)

