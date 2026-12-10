let kata = "programming";
let i = 0;
let ditemukan = false;

while (i < kata.length) {
    if (kata[i] === "a") {
        ditemukan = true;
        break;
    }
    i++
}

if (ditemukan) {
    console.log("Huruf 'a' ditemukan di posisi: " + i)
} else {
    console.log("huruf 'a' tidak ditemukan")
}





//Self note = .lenght untuk check seberapa panjang string 
//i adalah variable untuk menghitung posisi karakter dalam string 
//i < kata.lenght memulai loop karena value i sekarang adalah 0 yang berarti lebih kecil dari total huruf yang ada di string (programming)
//jika ditemukan = false maka baris code itu atau variable itu akan di lewat kan, dalam hal ini berarti di anggap tidak ada
//kata[i] = adalah untuk mengakses karakter dalam string melalui urutan nomer

