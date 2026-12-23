function getArrayInfo(element) {

let isEmpty = element.length !== 0 ? false : true
let length = element.length
let first = element[0]
let last = element.at(-1)


let combine = {

    length,
    first,
    last,
    isEmpty

}

return combine

}

console.log(getArrayInfo([1, 2, 3, 4, 5]));
console.log(getArrayInfo(["a", "b", "c"]));
console.log(getArrayInfo([]));
