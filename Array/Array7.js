function transformArray(arr, operations) {

    const object = operations
    const original = arr

    let transformed = []
    let multiply = object.multiply
    let add = object.add
    let withLog = object.logEach

    let processed;
    let sum = 0
    let average;

    let vesselNum;

    let i = 0

    arr.forEach(item => {

        i++
        processed = i

        let vessel = (item * multiply) + add
        vesselNum = vessel
        transformed.push(vessel)
        sum = sum + vessel
        average = sum / transformed.length

        if (withLog == true) {
            console.log(`Processing ke-${i}: ${item} -> ${vesselNum}`)
        } 

    });

    let combine = {

        original,
        transformed,
        stats: {
            processed,
            sum,
            average,

        }
    }

    return combine

}

let numbers = [1, 2, 4, 6, 9];
console.log(transformArray(numbers, {
    multiply: 2,
    add: 1,
    logEach: true
}));