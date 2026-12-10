const prompt = require('prompt-sync')();

let dadu;
let mainLagi;
let totalSkor = 0;

do {

    dadu = Number(prompt("Melempar dadu..."))
    console.log("Hasil: " + dadu)
    totalSkor = dadu + totalSkor

    if (dadu !== 6) {
        console.log("Total skor: " + totalSkor)
    } else if (dadu === 6) {
        console.log("JACKPOT! Bonus lemparan!")
        console.log("Total skor: " + totalSkor)
    }

    mainLagi = prompt("Main lagi? (y/n): ")

} while (mainLagi !== "n");

console.log("Game selesai! Total skor: " + totalSkor);