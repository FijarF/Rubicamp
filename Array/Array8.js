function aggregateArray(arr) {

    const original = arr

    const hasNum = arr.some(item => typeof item === "number")

    let product = 0
    let sum = 0
    let max;
    let min;

    let sortedNumAsc;
    let sortedNumDsc;

    const isStr = arr.some(item => typeof item === "string")

    let concatenated;
    let longest;
    let shortest;

    let sortedStrAsc;
    let sortedStrDsc

    if (hasNum == true) {

        arr.forEach(item => {

            let numVessel = item
            sum = sum + numVessel
            product = arr.reduce((total, number) => total * number, 1);
            max = arr.reduce((highest, vessel) => highest > vessel ? highest : vessel)
            min = arr.reduce((lowest, vessel) => lowest < vessel ? lowest : vessel)
            sortedNumAsc = [...arr].sort((vesselA, vesselB) => vesselA - vesselB)
            sortedNumDsc = [...arr].sort((vesselA, vesselB) => vesselB - vesselA)

        });

        let hasNumCombine = {

            original,
            sum,
            product,
            max,
            min,
            sortedNumAsc,
            sortedNumDsc

        }

        return hasNumCombine

    } else if (isStr == true) {

        concatenated = arr.join("")
        longest = arr.reduce((longest, vessel) => longest.length >= vessel.length ? longest : vessel)
        shortest = arr.reduce((longest, vessel) => longest.length < vessel.length ? longest : vessel)
        sortedStrAsc = [...arr].sort()
        sortedStrDsc = [...arr].sort().reverse()

        let isStrCombine = {

            original,
            concatenated,
            longest,
            shortest,
            sortedStrAsc,
            sortedStrDsc
            
        }

        return isStrCombine

    }

}


console.log(aggregateArray([3, 1, 4, 1, 5, 9, 2, 6]));
console.log(aggregateArray(["banana", "apple", "cherry", "date"]));