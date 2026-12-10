let angka = 2;
let angkaB = 0
let iterasi = 0;
// Tulis kode while loop di sini untuk pengkuadratan berulang
while (angka < 1000) {

    iterasi++
    angkaB = angka ** 2
    console.log("Iterasi " + iterasi + ": " + angka + "^2 = " + angkaB)
    angka = angkaB
}

console.log("Angka " + 2 + " harus dikuadratkan " + iterasi + " kali untuk melebihi 1000");
console.log("Hasil akhir: " + angka);
//Iterasi 1: 2^2 = 4    