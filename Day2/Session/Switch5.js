let angka1 = 15;
let angka2 = 4;
let operator = "%";

switch (operator) {
    case "+":
        console.log(`${angka1} ${operator} ${angka2} = ${angka1 + angka2} `)
        break
    case "-":
        console.log(`${angka1} ${operator} ${angka2} = ${angka1 - angka2} `)
        break
    case "/":
        console.log(`${angka1} ${operator} ${angka2} = ${angka1 / angka2} `)
        break
    case "*":
        console.log(`${angka1} ${operator} ${angka2} = ${angka1 * angka2} `)
        break;
    case "%":
        console.log(`${angka1} ${operator} ${angka2} = ${angka1 % angka2} `)
        break;

    default:
        console.log("Operator tidak valid")
        break;
}

//15 % 4 = 3
