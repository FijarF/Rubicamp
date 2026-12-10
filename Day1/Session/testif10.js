let angka1 = 10;
let angka2 = 3;
let operator = "/"

if (operator == "+") {
    console.log(`${angka1} ${operator} ${angka2} = ${angka1 + angka2}`)
} else if (operator == "-") {
    console.log(`${angka1} ${operator} ${angka2} = ${angka1 - angka2}`)
} else if (operator == "*") {
    console.log(`${angka1} ${operator} ${angka2} = ${angka1 * angka2}`)
} else if (operator == "/" && angka2 != 0) {
    console.log(`${angka1} ${operator} ${angka2} = ${angka1 / angka2}`)
} else {
    console.log("Operator tidak valid")
}

