let jenisKendaraan = "motor";
let durasi = 3;
let tarif

if (jenisKendaraan == "motor") {
    tarif = 2000
} else if (jenisKendaraan == "mobil") {
    tarif = 5000
} else if (jenisKendaraan == "truk") {
    tarif = 10000
}
const totaltarif = tarif * durasi
if (tarif == undefined) {
    console.log("Kendaraan tidak di izinkan")
} else {
    console.log(`Jenis kendaraan: ${jenisKendaraan}
Durasi parkir: ${durasi} jam
Tarif per jam: Rp ${tarif}
Total bayar: Rp ${totaltarif}`)
}