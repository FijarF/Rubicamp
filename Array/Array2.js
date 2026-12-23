function analyzeElements(arr) {

    let vessel = []

    for (let i = 0; i < arr.length; i++) {

        vessel.push({

            value: arr[i],
            index: i,
            type: typeof arr[i]

    })

    }

    return vessel

}

console.log(analyzeElements([10, "hello", true]));
console.log(analyzeElements([1, 2, 3]));

