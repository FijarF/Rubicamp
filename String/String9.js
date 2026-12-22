function validateEmail(email) {

    let valid = false
    let hasAt = false
    let hasDot = false
    let validLength = false
    let noSpaces = false

    if(email.includes(" ")) {
       email = email.trim()
    }

    hasAt = (email.includes("@")) ? true : false
    hasDot = (email.includes(".")) ? true : false
    validLength = (email.length < 254) ? true : false
    noSpaces = (email.includes(" ")) ? false : true

    if(hasAt && hasDot && validLength && noSpaces == true) {
        valid = true
    } else {
        valid = false
    }

    let hasil = {
        
            valid: valid,
            email: email,
            checks: {
                hasAt,
                hasDot,
                validLength,
                noSpaces           
            }

        }
    return hasil
}

console.log(validateEmail("user@example.com"));
console.log(validateEmail("invalid.email"));
console.log(validateEmail("  test@domain.co.id  "));
