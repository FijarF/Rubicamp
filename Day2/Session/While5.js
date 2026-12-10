let angka = 100;
let angkaB = 0
let langkah = 0;

while (angka > 1) {

    langkah++
    angkaB = angka / 2
    console.log("Langkah " + langkah + ": " + angka + "/ 2 = " + angkaB)
    angka = angkaB
    angkaB = angka
    
}

console.log("Proses selesai setelah " + langkah + " langkah");

//Langkah 1: 100 / 2 = 50
//console.log(angka)