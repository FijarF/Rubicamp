function searchArray(arr, criteria) {

    let vessel = arr
    let object = criteria

    let type = object.type
    let value = object.value
    let condition = object.condition
    let includes = false
    let filtered;
    let count;

    if (condition == "greater") {

        vessel = vessel.find(item => item > value)
        filtered = arr.filter(item => item > 10)
        count = filtered.length

        if (arr.includes(value)) {

            includes = true

        }

    } else if (condition == "contains") {

        vessel = vessel.find(item => item.includes(value))
        filtered = arr.filter(item => item.includes(value))
        count = filtered.length

        if (arr.includes(value)) {

            includes = true

        }

    }

    let combine = {

        found: vessel,
        filtered,
        includes,
        count
    }

    return combine

}

let numbers = [1, 5, 10, 15, 20];
console.log(searchArray(numbers, { type: "number", value: 10, condition: "greater" }));

let words = ["apple", "banana", "cherry"];
console.log(searchArray(words, { type: "string", value: "an", condition: "contains" }));