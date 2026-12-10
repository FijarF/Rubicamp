const prompt = require('prompt-sync')();

let angkaRahasia = Number(prompt("Coba tebak angka rahasia! "))
let percobaan = 0

while (angkaRahasia <= 6 || angkaRahasia >= 8 || isNaN(angkaRahasia)) {
    if (angkaRahasia <= 6) {
        angkaRahasia = prompt("Angka terlalu kecil! Coba lagi: ")
    } else if (angkaRahasia >= 8){
        angkaRahasia = prompt("Angka terlalu besar! Coba lagi: ")
    }
    percobaan++ 
    
}

console.log (`Selamat anda berhasil menebak dalam ${percobaan} percobaan`)

//Self note = Maksut dari ++ adalah di tambah 1 dari berapa kali while itu di looping
//While condition bisa di simplekan dengan != berarti selain 7