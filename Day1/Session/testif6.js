let totalBelanja = 500000
let diskon 
if (totalBelanja >= 500000) {
    diskon=20
} else if (totalBelanja >= 200000) {
    diskon=10
} else if (totalBelanja >= 100000) {
    diskon=5
}
console.log(`Total belanja: Rp ${totalBelanja}
Diskon: ${diskon}%
Total bayar: Rp ${totalBelanja-(totalBelanja*diskon/100)}`)
