let a = 0, b = 1;
console.log(a); // angka pertama
console.log(b); // angka kedua

for (let i = 1; i <= 6; i++){
    let berikutnya = a + b
    a = b
    b = berikutnya
    console.log(berikutnya)
}