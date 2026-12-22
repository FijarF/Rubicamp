function replaceText(text, oldText, newText) {

    const original = text;
    let count = 0

    while (text.indexOf(oldText) !== -1){
        count++
        text =  text.replace(oldText, newText)
    }

    hasil = {
        result: text,
        replacement: count,
        original
    }

    return hasil

}



console.log(replaceText("Hello world hello", "hello", "hi"));
console.log(replaceText("test test test", "test", "exam"));
console.log(replaceText("JavaScript", "Python", "Java"));
