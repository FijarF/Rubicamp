function textAnalyzer(sentence) {

    const original = sentence
    const cleaned = original.trim()
    const words = cleaned.split(" ")
    
    let combined = {

        original,
        cleaned,
        stats: {
            totalLength: original.length,
            cleanedLength: cleaned.length,
            wordCount: words.length,
            sentenceCount: cleaned.split(".").filter(vessel => vessel !== "").length,
            uppercaseCount: cleaned.split("").filter(vessel => /[A-Z]/.test(vessel)).length,
            lowercaseCount: cleaned.split("").filter(vessel => /[a-z]/.test(vessel)).length,
        },
        words,
        longestWord: words.reduce((longest, vessel) => vessel.length > longest.length ? vessel : longest),
        shortestWord: words.reduce((longest, vessel) => vessel.length < longest.length ? vessel : longest),
        hasNumber: /[0-9]/.test(cleaned) ? true : false,
        hasSpecialChars: /[^A-Za-z0-9\s]/.test(cleaned) ? true : false,

    }

    return combined

}

let result = textAnalyzer("  Hello World! This is a TEST string.  ");

console.log(result);