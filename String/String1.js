function getStringInfo(text) {

    let hasil = {

        length: text.length,
        first: text.at(0),
        last: text.at(-1)
    }

    return hasil
    
}

console.log(getStringInfo("Hello"));
console.log(getStringInfo("JavaScript"));
console.log(getStringInfo("A"));

