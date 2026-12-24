function arrayOperations(arr, start, deleteCount, items) {

let vessel = arr
let sliced = vessel.slice(start, deleteCount)

const original = arr

let hasil = {

    original,
    sliced,
    spliced: vessel.toSpliced(start, deleteCount, ...items),
    removed: sliced

}

return hasil

}

console.log(arrayOperations([1, 2, 3, 4, 5], 1, 2, [10, 20]));
console.log(arrayOperations(["a", "b", "c", "d"], 0, 1, ["x"]));