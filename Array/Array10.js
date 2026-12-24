function arrayAnalyzer(arr) {

    const original = arr

    let sum = 0
    arr.forEach(item => { sum = sum + item });

    let average = sum / arr.length
    let min = arr.reduce((lowest, vessel) => lowest < vessel ? lowest : vessel)
    let max = arr.reduce((highest, vessel) => highest > vessel ? highest : vessel)

    let medianSort = [...arr].sort((vesselA, vesselB) => vesselA - vesselB)
    let median;

    if (medianSort.length % 2 == 0) {

        let indexMedian1 = (medianSort.length / 2) - 1
        let indexMedian2 = (medianSort.length / 2)

        median = (medianSort[indexMedian1] + medianSort[indexMedian2]) / 2

    } else {

        let indexMedian = Math.floor(medianSort.length / 2)
        median = medianSort[indexMedian]

    }

    let reversed = [...arr].reverse()
    let allNumbers = arr.every(item => typeof item === "number") ? true : false
    let hasNegative = arr.every(item => item < 0 ? true : false )
    let hasZero = arr.every(item => item === 0 ? true : false)
    let hasDuplicates = new Set(arr).size !== arr.length

    let combine = {

        original,
        length: original.length,
        statistics: {

            sum,
            average: Number(average.toFixed(2)),
            min,
            max,
            median,

        },
        transformations: {

            doubled: arr.map(vessel => vessel * 2),
            squared: arr.map(vessel => vessel * vessel),
            reversed,

        },
        sorted: {
            
            ascending: [...arr].sort(),
            descending: [...arr].sort().reverse()

        },
        validation: {

            allNumbers,
            hasNegative,
            hasZero,
            hasDuplicates
            
        }
    }

    return combine

}

let data = [5, 2, 8, 1, 9, 3];
let result = arrayAnalyzer(data);
console.log(result)