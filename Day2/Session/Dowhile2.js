const prompt = require('prompt-sync')();

let saldo = 100000;
let pilihan;
let lanjut;
let jumblah;
    
do {

    console.log("=== ATM MENU ===")
    console.log("1. Cek Saldo")
    console.log("2. Tarik Tunai")
    console.log("3. Setor Tunai")
    console.log("4. Keluar")

    pilihan = Number(prompt("Pilih menu: "))

    if(pilihan === 1){
        console.log("Saldo anda RP " + saldo)
        lanjut = prompt("Apakah ingin melakukan transaksi lain? (y/n): ")
    } else if (pilihan === 2){
        jumblah = Number(prompt("Masukan jumblah "))
        saldo = saldo - jumblah
        console.log("Penarikan berhasil. Saldo: Rp " + saldo )
        lanjut = prompt("Apakah ingin melakukan transaksi lain? (y/n): ")
    } else if (pilihan === 3){
        jumblah = Number(prompt("Masukan jumblah "))
        saldo = saldo + jumblah
        console.log("Setor berhasil, Saldo: Rp " + saldo )
        lanjut = prompt("Apakah ingin melakukan transaksi lain? (y/n): ")
    } else if (pilihan === 4){
        lanjut = "n"
    }
        
    

} while (lanjut === "y" && pilihan !== 4);

console.log("Terima kasih telah menggunakan ATM!")

// Self note a little more efficient code from AI after I wrote mine

//  if (pilihan === 1) {
//        console.log("Saldo anda RP " + saldo);
//    } else if (pilihan === 2) {
//        jumblah = Number(prompt("Masukan jumblah "));
//        saldo = saldo - jumblah;
//        console.log("Penarikan berhasil. Saldo: Rp " + saldo);
//   } else if (pilihan === 3) {
//        jumblah = Number(prompt("Masukan jumblah "));
//        saldo = saldo + jumblah;
//        console.log("Setor berhasil, Saldo: Rp " + saldo);
//   }

//    if (pilihan !== 4) {
//        lanjut = prompt("Apakah ingin melakukan transaksi lain? (y/n): ");
//    }

//Self note : so apperently how if (pilihan !== 4) work is that, if the pilihan is not 4 is basically 1,2,3 in this case
//then both of the if statement above is true and loop continue it's because it's the correct asking number, but if it's 4 then everything would just be skipped
//and the loop stops so javascript move to the next line of code

//console.log("Terima kasih telah menggunakan ATM!");