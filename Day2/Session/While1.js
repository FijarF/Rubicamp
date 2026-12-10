const prompt = require('prompt-sync')();

let angka = Number(prompt(`Masukan angka valid: `))

while (angka < 1 || angka > 10 || isNaN (angka)) {
    console.log("Angka tidak valid")
    angka = (prompt(`Masukan angka valid: `))
}

//sconsole.log(`Angka valid yang dimasukan ${angka}`)

//while (angka >= 1 10) {


console.log("Angka valid yang dimasukkan: " + angka);


//console.log(typeof angka)