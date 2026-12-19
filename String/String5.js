function extractText(text, start, end) {

    let combined;
    let exist;

    if (start > text.length || end > text.length || start < 0 || end < 0 || start > end) {
        exist = false
    } else {
        exist = true
    }

    combined = {

        result: text.slice(start, end),
        success: exist,
        original: text

    }
    return combined
}

console.log(extractText("JavaScript", 0, 4))
console.log(extractText("Programming", 3, 7))
console.log(extractText("Hello", 10, 15))