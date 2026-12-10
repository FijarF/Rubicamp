const prompt = require('prompt-sync')();


let password;
let percobaan = 0;
let maxPercobaan = 3;
let berhasil = false;

while (password !== "admin123" && maxPercobaan > 0) {
    password = prompt("Masukan password: ")
    if (password == "admin123") {
        berhasil = true
    } else {
        maxPercobaan--
        console.log("Password salah. Sisa percobaan: " + maxPercobaan)
    }
}
if (berhasil) {
    console.log("Login berhasil!");
} else {
    console.log("Akses ditolak. Terlalu banyak percobaan gagal.");
}