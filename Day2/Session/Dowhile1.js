const prompt = require('prompt-sync')();

let angka;
let lanjut;
let hasil;

do {

    angka = Number(prompt("Masukan angka: "))
    hasil = angka ** 2
    console.log("Kuadrat dari " + angka + " adalah: " + hasil)
    lanjut = prompt("Apakah ingin melanjutkan? (y/n): ")
    
} while (lanjut === "y");


console.log("Terima kasih telah menggunakan program!")