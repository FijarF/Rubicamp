const prompt = require('prompt-sync')();

let tahap = ["Mengisi air", "Mencuci", "Membilas", "Mengeringkan"];
let tambahBilas;
let siklusSelesai = 0;
// Tulis kode do-while loop di sini untuk simulasi mesin cuci


do {
    tahap.forEach(function(item){
        console.log(`${item}... selesai`)
    })

    siklusSelesai++
    tambahBilas = prompt(`Tambah siklus pembilasan? (y/n): `)
    
} while (tambahBilas == "y");



console.log("Mesin cuci selesai! Total siklus: " + siklusSelesai);
