function searchInText(text, searchTerm) {

    let count = 0;
    let position = text.indexOf(searchTerm);

    while (position !== -1) {
        count++;

        position = text.indexOf(searchTerm, position + searchTerm.length);
    }

    let combined = {

        found: text.includes(searchTerm),
        firstIndex: text.indexOf(searchTerm),
        count: count

    }
    return combined
}

console.log(searchInText("Hello world hello", "hello"));
console.log(searchInText("JavaScript is awesome", "Python"));
console.log(searchInText("test test test", "test"));

//{ found: true, firstIndex: 12, count: 1 }
//{ found: false, firstIndex: -1, count: 0 }
//{ found: true, firstIndex: 0, count: 3 }