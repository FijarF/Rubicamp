const prompt = require('prompt-sync')();

let pilihan;

while (pilihan !== 4 || pilihan < 1) {

    console.log("=== MENU KALKULATOR ===")
    console.log("1. Tambah")
    console.log("2. Kurang  ")
    console.log("3. Kali")
    console.log("4. Keluar")

    pilihan = Number(prompt("Silakan pilih menu 1 - 4: "))

    if (pilihan === 1) {
        console.log("Pilih menu (1-4): Anda memilih Tambah")
    } else if (pilihan === 2) {
        console.log("Pilih menu (1-4): Anda memilih Kurang")
    } else if (pilihan === 3) {
        console.log("Pilih menu (1-4): Anda memilih Kali")
    } else {
        console.log("Input tidak valid")
    }

}

// Self note jika task sederhana mending gunakan switch
