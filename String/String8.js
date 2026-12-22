function cleanAndFormat(text, width) {

    let textClean = text.trim()
    let wadah;
    
    if (textClean.includes(" ")) {
        wadah = textClean.split(" ").filter((text) => text !== "").join(" ")
        textClean = wadah
    }

    let hasil = {

        cleaned: textClean,
        padded: textClean.padStart(textClean.length + 1).padEnd(textClean.length + 2),
        length: width

    }
    return hasil
}

console.log(cleanAndFormat("  Hello   World  ", 15));
console.log(cleanAndFormat("JavaScript", 12));
console.log(cleanAndFormat("  Code  ", 8));
