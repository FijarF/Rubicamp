const prompt = require('prompt-sync')();

let antrian = ["Budi", "Sari", "Andi"];
let nasabahDilayani = 0;
let adaNasabahBaru;

do {
    console.log(`Melayani nasabah: ${antrian[0]}`)
    nasabahDilayani++
    antrian.shift()
    console.log(`Sisa antrian: ${antrian.length} orang`)
    if (antrian.length == 0) {
        adaNasabahBaru = prompt("Ada nasabah baru yang datang? (y/n): ")
        if (adaNasabahBaru == "y") {
            let nasabahBaru = prompt("Nasabah baru: ")
            antrian.push(nasabahBaru)
        }
    } 
    
} while (antrian.length > 0);

console.log("Bank tutup. Total nasabah dilayani: " + nasabahDilayani);