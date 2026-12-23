function textAnalyzer(text) {

    let cleanedText = text.trim()
    let hasil = {

        original: text,
        cleaned: cleanedText,
        stats: {
            totalLength: text.length,
            cleanedLength: text.trim().length,
            wordCount: text.split(" ").filter((text) => text !== "").length,
            sentenceCount: cleanedText.split(".").filter(wadah => wadah !== "").length,
            uppercaseCount: cleanedText.split("").filter(wadah => /[A-Z]/.test(wadah)).length,
            lowercaseCount: cleanedText.split("").filter(wadah => /[a-z]/.test(wadah)).length,
        },
        words: cleanedText.split(" "),
        longestWord: cleanedText.split(" ").reduce((longest, item) => item.length > longest.length ? item : longest),
        shortestWord: cleanedText.split(" ").reduce((longest, item) => item.length < longest.length ? item : longest),
        hasNumber: (/[0-9]/.test(text)) ? true : false,
        hasSpecialChars: (/[!@#$%^&*]/.test(text)) ? true : false,

    }

    return hasil
    
}

let result = textAnalyzer("  Hello World! This is a TEST string.  ");

console.log(result);