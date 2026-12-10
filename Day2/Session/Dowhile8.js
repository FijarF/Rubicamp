const prompt = require('prompt-sync')();

let namaDepan = "user";
let username;
let puas;
let percobaan = 0;
// Tulis kode do-while loop di sini untuk generate username

do {
    
    angkaRandom = Math.floor(Math.random() * 9001) + 1000
    percobaan++
    username = namaDepan + angkaRandom
    console.log("Percobaan" + percobaan + "Username yang dihasilkan: " + namaDepan+angkaRandom)
    
    puas = prompt("Apakah Anda puas dengan username ini? (y/n): ")

} while (puas !== "y");

console.log("Username final: " + username + " (dibuat dalam " + percobaan + " percobaan)");





// Jika random: 1234, n, 5678, y
// Maka output:
//Percobaan 1: Username yang dihasilkan: user1234
//Apakah Anda puas dengan username ini? (y/n): n
//Percobaan 2: Username yang dihasilkan: user5678
//Apakah Anda puas dengan username ini? (y/n): y
//Username final: user5678 (dibuat dalam 2 percobaan)