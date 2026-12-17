function getStringInfo(text) {
    return {
       length: text.length,
       first: text.charAt(0),
       last: text.at(-1)
    }
        
}

console.log(getStringInfo("Hello"));
console.log(getStringInfo("JavaScript"));
console.log(getStringInfo("A"));



//{ length: 5, first: "H", last: "o" }
//{ length: 10, first: "J", last: "t" }
//{ length: 1, first: "A", last: "A" }

// First Attempt almost there but failed (It returns strings not object even if the output looks the exact same)

//function getStringInfo(text) {
//    return (`{ length: ${text.length} first: ${text.charAt(0)} last: ${text.at(-1)} }`)
//}