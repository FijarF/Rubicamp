const prompt = require('prompt-sync')();

let soal = ["5 + 3 = ?", "10 - 4 = ?", "7 * 2 = ?"];
let jawaban = [8, 6, 14];
let jawabanUser;
let lanjut;
let nomorSoal = 0
let benar = 0;
let i = 0
let count = 1

do {

    console.log(`Soal ${count}: ${soal[nomorSoal]}`)

    jawabanUser = Number(prompt(`Jawaban Anda: `))

    if (jawabanUser === jawaban[i]){
        console.log("Benar!")
        benar++
    } else {
        console.log(`Salah! Jawaban yang benar: ${jawaban[i]}`)
    }

    i++
    count++
    nomorSoal++
    lanjut = prompt(`Lanjut ke soal berikutnya? (y/n) `)

} while (lanjut === "y");

console.log("Kuis selesai! Skor: " + benar + "/" + nomorSoal)

// First attempt (failed): Too many unnecessary steps that added unnecessary complexity.

//do {

//    totalSoal= soal.length

//    nomorSoal++

//   console.log("Soal " + nomorSoal + ": " + soal[nomorSoal])

//    jawabanUser = Number(prompt())

//    if (nomorSoal == 0 && jawabanUser == 5 + 3) {
//        console.log("Jawaban anda: " + jawabanUser)
//       console.log("Benar!")
//       benar++
//    } else if (nomorSoal == 0 && jawabanUser !== 5 + 3) {
//        console.log("Salah! Jawaban yang benar: 8")
//    } else if (nomorSoal == 1 && jawabanUser == 10 - 4) {
//        console.log("Jawaban anda: " + jawabanUser)
//        console.log("Benar")
//        benar++
//   } else if (nomorSoal == 1 && jawabanUser !== 10 - 4) {
//        console.log("Salah! Jawaban yang benar: 6")
//   } else if (nomorSoal == 2 && jawabanUser == 7 * 2) {
//      console.log("Jawaban anda: " + jawabanUser)
//        console.log("Benar")
//       benar++
//    } else if (nomorSoal == 2 && jawabanUser !== 7 * 2) {
//        console.log("Salah! Jawaban yang benar: 14")
//   }


//    lanjut = prompt("Lanjut ke soal berikutnya? (y/n): ")

//    totalSoal = nomorSoal

//} while (lanjut === "y");


//console.log("Kuis selesai! Skor: " + benar + "/" + nomorSoal);

