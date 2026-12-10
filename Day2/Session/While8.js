let teks = "   hello world   ";
let langkah = 0;
// Tulis kode while loop di sini untuk menghapus spasi awal

while (teks.charAt(0) === " ") {
    teks = teks.substring(1)
    langkah++
    console.log("Langkah " + langkah + ":" + "'" + teks + "'")
    
}

//Langkah 3: 'hello world   '
console.log("Hasil akhir: '" + teks + "'");
console.log("Total spasi yang dihapus: " + langkah);

//Self note charAt(0) is checking the index 0 inside the string while === " " is checking if that index 0 is still space, if so then the loops continue
//Substring is used to remove anything below it's starting index value, then charAt checks again if that index 0 is still space if so loops continue 
//Finally once charAt no longer detects that the index 0 i space, while loop condition is false then loop stops

// First failed attempt

//while (langkah < 3) {
//    langkah++
//    if (langkah == 1) {
//       console.log("Langkah " + langkah + ":" + "'" + teks.substring(1) + "'")
//    } else if (langkah == 2) {
//        console.log("Langkah " + langkah + ":" + "'" + teks.substring(2) + "'")
//    } else if (langkah == 3) {
//       console.log("Langkah " + langkah + ":" + "'" + teks.substring(3) + "'")
//    }  
//}

// Seccond failed attempt (Closer)

//while (langkah < teks.length && langkah < 3) {
//    langkah++
//    console.log("Langkah " + langkah + ":" + "'" + teks.substring(langkah) + "'")
//}

// Third failed attempt (Obnoxiously close)

//while (langkah < teks.length && teks !== "hello world   ") {
//    teks = teks.substring(langkah)
//    langkah++
//    console.log("Langkah " + langkah + ":" + "'" + teks + "'")
    
//}