function analyzeCharacters(text) {

    let hasil = []

    for (let i = 0; i < text.length; i++) {

        let vessel = {
            char: text.at(i),
            position: i
        }
        hasil.push(vessel)
        console.log(hasil)
        
    }
    return hasil
}

console.log(analyzeCharacters("Hi"));
console.log(analyzeCharacters("Code"));

//self note: array.push bisa digunakan untuk menyimpan iterasi for loop