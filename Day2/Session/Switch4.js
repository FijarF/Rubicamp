let bulan = 3
let namaBulan = ""
let jumblahHari = 0
switch (bulan) {
    case 1:
        namaBulan = "Januari"
    case 3:
        namaBulan = "Maret"
    case 5:
        namaBulan = "Mei"
    case 7:
        namaBulan = "Juli"
    case 8:
        namaBulan = "Agustus"
    case 10:
        namaBulan = "Oktober"
    case 12:
        namaBulan = "Desember"
        jumblahHari = 31
        console.log(`Bulan ke-${bulan} (${namaBulan}) memiliki ${jumblahHari} hari`)
        break;

    case 4:
        namaBulan = "April"
    case 6:
        namaBulan = "Juni"
    case 9:
        namaBulan = "September"
    case 11:
        namaBulan = "November"
        jumblahHari = 30
        console.log(`Bulan ke-${bulan} (${namaBulan}) memiliki ${jumblahHari} hari`)
        break

    case 2:
        namaBulan = "February"
        jumblahHari = 28
        console.log(`Bulan ke-${bulan} (${namaBulan}) memiliki ${jumblahHari} hari`)


    default:
        break;
}


// Bulan ke-2 (Februari) memiliki 28 hari
//1 3 5 7 8 10 12 (31)
//4 6 9 11 (30)
//2 (28)
//• Januari: 31 hari 1
//• Februari: 28 hari 2
//• Maret: 31 hari 3
//• April: 30 hari 4
//• Mei: 31 hari 5
//• Juni: 30 hari 6 
//• Juli: 31 hari 7 
//• Agustus: 31 hari 8
//• September: 30 hari 9
//• Oktober: 31 hari 10
//• November: 30 hari 11
//• Desember: 31 hari 12

// Belum selesai (Perlu array untuk di selesaikan)