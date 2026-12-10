let waktu = 10;
let tombolDitekan = false;

while (waktu >= 0) {
    console.log(`Countdown: ${waktu}`);
    if (waktu === 7) {
        tombolDitekan = true
        break;
    } 
    waktu--
}

if (tombolDitekan) {
    console.log("Timer dihentikan oleh user pada detik ke-" + waktu);
} else {
    console.log("Countdown selesai!");
}

// Break lebih rekomendasi untuk menghentikan loop dari pada kondisi while check 2 kali