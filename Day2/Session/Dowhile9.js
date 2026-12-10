const prompt = require('prompt-sync')();

let tahapInstalasi = ["Download file", "Extract file", "Install program", "Setup konfigurasi"];
let berhasil = false
let percobaan = 0
let cobaLagi;

do {
    percobaan++
    berhasil = true
    console.log(`=== PERCOBAAN INSTALASI ${percobaan} ===`)

    for (let i = 0; i < tahapInstalasi.length; i++) {

        if (Math.random() < 0.2) {
            console.log(`${tahapInstalasi[i]}... GAGAL!`);
            berhasil = false;
            break;
        }
        console.log(`${tahapInstalasi[i]}... berhasil`)
    }

    if (!berhasil) {
        cobaLagi = prompt("Instalasi gagal! Coba lagi? (y/n): ")
    }


} while (!berhasil && cobaLagi == "y");

if (berhasil) {
    console.log("Instalasi berhasil dalam " + percobaan + " percobaan!");
} else {
    console.log("Instalasi dibatalkan setelah " + percobaan + " percobaan.");
}



//First attempt (failed) gotta re think the entire thing

//do {

//   percobaan++

//    coinFlip = Math.floor(Math.random() * 10) / 10
//    if (coinFlip <= 0.2) {
//        berhasil = false
//        isBerhasil = "GAGAL!"
//    } else {
//        berhasil = true
//        isBerhasil = "berhasil"
//    }

//    console.log(`=== PERCOBAAN INSTALASI ${percobaan} ===`)
//    console.log(`${tahapInstalasi[0]} ${isBerhasil}`)
//    console.log(`${tahapInstalasi[1]} ${isBerhasil}`)
//    console.log(`${tahapInstalasi[2]} ${isBerhasil}`)
//    console.log(`${tahapInstalasi[3]} ${isBerhasil}`)


//} while (cobaLagi == "y");

//if (berhasil) {
//    console.log("Instalasi berhasil dalam " + percobaan + " percobaan!");
//} else {
//    console.log("Instalasi dibatalkan setelah " + percobaan + " percobaan.");
//}