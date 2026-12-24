function validateArrayData(arr) {

    let allNumbers = arr.every(item => typeof item === "number") ? true : false
    let hasNulls = arr.some(item => item === null) ? true : false
    let hasUndefined = arr.some(item => item === undefined) ? true : false
    let isEmpty = arr.length > 0 ? false : true

    let isValid = allNumbers !== false && isEmpty !== true ? true : false

    let vesselNum = arr.filter(item => typeof item === "number")
    let vesselStr = arr.filter(item => typeof item === "string")
    let vesselNull = arr.filter(item => item === null)
    let vesselUndefined = arr.filter(item => typeof item === "undefined")

    let combine = {

        isValid,
        allNumbers,
        hasNulls,
        hasUndefined,
        stats: {
            total: arr.length,
            numbers: vesselNum.length,
            strings: vesselStr.length,
            nulls: vesselNull.length,
            undefined: vesselUndefined.length
        },
        cleaned: vesselNum

    }

    return combine

}


let data1 = [1, 2, 3, 4, 5];
let data2 = [1, "2", 3, null, 5, undefined];
console.log(validateArrayData(data1));
console.log(validateArrayData(data2));