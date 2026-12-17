function convertCase(text, mode) {

    let hasil;
    let vessel;

    if (mode === "upper") {
        hasil = text.toUpperCase()
    } else if (mode === "lower") {
        hasil = text.toLowerCase()
    } else if (mode === "title") {
        vessel = text.split(" ")
        fl1 = vessel[0].at(0).toUpperCase() + vessel[0].slice(1)
        fl2 = vessel[1].at(0).toUpperCase() + vessel[1].slice(1)
        let combined = fl1 + " " + fl2
        hasil = combined
    }

    return hasil

}

console.log(convertCase("hello world", "upper"));
console.log(convertCase("HELLO WORLD", "lower"));
console.log(convertCase("hello world", "title"));

// Not Done