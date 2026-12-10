const prompt = require('prompt-sync')();

let password;
let valid = false;

do {

    password = prompt("Buat password anda:")

    let panjangValid = password.length >= 6
    let adaAngka = /[0-9]/.test(password)
    let adaHuruf = /[a-z]/.test(password)

    if (panjangValid && adaAngka && adaHuruf) {
        valid = true
    } else {
        console.log("Password tidak valid! Harus minimal 6 karakter dan mengandung angka.")
    }

} while (valid !== true);

console.log("Password berhasil dibuat: " + password);


    
//Initial attempt
 
//do {
//   password = prompt("Buat password anda: ")
//   if (password.length < 6 && String && Number) {
//        console.log("Password tidak valid! Harus minimal 6 karakter dan mengandung angka.")
//    }
//} while (password.length < 6 && String && Number);

// Self note: the problem was with this initial attempt, if the user just input anything more than 5 characters it would be valid

// /[0-9]/ adalah regex atau regular expression, istilahnya kita meminta javascript untuk mencary hal yang di tuliskan di dalam kurung
// Regex = Ekspresi untuk mendefinisikan pola yang ingin dicari.
// / / = syntax untuk membuat Regex.
// [0-9] = Pola yang ingin dicari.
// .test() = Cara memeriksa apakah pola tersebut ditemukan.