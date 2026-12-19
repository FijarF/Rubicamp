function convertCase(text, mode) {

    let hasil;
    let vessel;

    if (mode === "upper") {
        hasil = text.toUpperCase()
    } else if (mode === "lower") {
        hasil = text.toLowerCase()
    } else if (mode === "title") {

        vessel = text.split(" ")

        for (let i = 0; i < vessel.length; i++) {

            vessel[i] = vessel[i].at(0).toUpperCase() + vessel[i].slice(1)
            hasil = vessel.join(" ")
        }
        return hasil

    }
    return hasil
}

console.log(convertCase("hello world", "upper"));
console.log(convertCase("HELLO WORLD", "lower"));
console.log(convertCase("hello world", "title"));

//self note : .join turns array into string and then tells javascript to combine the two array using what ever is being put inside ()
//"vessel[i] = vessel[i].at(0).toUpperCase() + vessel[i].slice(1).toLowerCase()" vessel[i] before the equals sign"="" tells what ever is being calculated after the "="
//and put it inside the vessel, rn the vessel is at vessel[0] because "i" value is still zero, next iteration "i" value would be 1 so it tells what ever being calculated after "="
//to put it inside the coresponding i value
//to put it simply "vessel[i] = " is telling javascript to put what ever being calculated after "=" inside the array element coresponding to the "i" value of "vessel[i] = "
//.join then turns it into string