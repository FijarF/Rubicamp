function replaceText(text, oldText, newText) {


let hasil = {

    result: text.replaceAll(oldText, newText),
    original: text
}

return hasil

}



console.log(replaceText("Hello world hello", "hello", "hi"));
console.log(replaceText("test test test", "test", "exam"));
console.log(replaceText("JavaScript", "Python", "Java"));
