function manageQueue(arr, operations) {

    let enqueued = 0
    let dequeued = 0

    operations.forEach(item => {

        let params = item.split(":")

        if (params[0] == "enqueue") {
            arr.push(params[1])
            enqueued++
        } else if (params[0] == "dequeue") {
            arr.shift()
            dequeued++
        }
    }
);

    let totalOperations = enqueued + dequeued

    return {

        result: arr,
        stats: {
            
            enqueued,
            dequeued,
            operations: totalOperations

        }
    }
}

console.log(manageQueue([1, 2], ["enqueue:3", "dequeue", "enqueue:4"]));
console.log(manageQueue([], ["enqueue:x", "enqueue:y", "dequeue"]));