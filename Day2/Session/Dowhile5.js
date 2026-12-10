let angkaRandom;
let percobaan = 0;
// Tulis kode do-while loop di sini untuk generate angka genap

do {

    angkaRandom = Math.floor(Math.random() * 100) + 1
    percobaan++
    
    if(angkaRandom % 2 !== 0){
        console.log(`Percobaan ${percobaan}: ${angkaRandom} (ganjil, coba lagi)`)
    } else {
        console.log(`Percobaan ${percobaan}: ${angkaRandom} (genap, selesai!)`)
    }

} while (angkaRandom % 2 !== 0);

console.log("Angka genap ditemukan: " + angkaRandom + " dalam " + percobaan + " percobaan");

// Jika random: 37, 83, 24
// Maka output:
//Percobaan 1: 37 (ganjil, coba lagi)
//Percobaan 2: 83 (ganjil, coba lagi)
//Percobaan 3: 24 (genap, selesai!)
//Angka genap ditemukan: 24 dalam 3 percobaan

//Self note : modulo operator number % 2 === 0
//Math.random() = untuk generate angka, default valuenya adalah 0 - 1
//Math.floor() =  adalah untuk membulatkan angka decimal ke value yang terkecil
//Math.floor(Math.random() * max number disini) adalah cara menggabungkan keduanya
// * 100) + 1 adalah untuk memajukan starting point berdasarkan angka setelah + (starting point shift value)