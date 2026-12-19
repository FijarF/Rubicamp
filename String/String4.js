function searchInText(text, searchTerm) {

    let hasil;
    let vessel = text.indexOf(searchTerm)
    let count = 0

    while (vessel !== -1) {

        count++
        vessel = text.indexOf(searchTerm, vessel + searchTerm.length)

    }

    hasil = {
        found: text.includes(searchTerm),
        firstIndex: text.indexOf(searchTerm),
        count: count
    }
    return hasil
}

console.log(searchInText("Hello world hello", "hello"));
console.log(searchInText("JavaScript is awesome", "Python"));
console.log(searchInText("test test test", "test"));

