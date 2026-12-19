function processWords(sentence) {

    let wordsSplit = sentence.split(" ")
    let wordsSplit1 = sentence.split(" ")
    let wordsCount = wordsSplit.length
    let vessel = wordsSplit.reverse()
    let combined;

    combined = {

        words: wordsSplit1,
        count: wordsCount,
        reversed: vessel.join(" ")

    }

    return combined

}

console.log(processWords("Hello beautiful world"));
console.log(processWords("JavaScript is awesome"));

//self note: kayaknya ada cara agar wordSplit tidak double namun tidak tau bagaimana
