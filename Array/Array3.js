function manageStack(arr, operations) {

    let log = []
 
    operations.forEach(item => {

        let params = item.split(":")

        if (params[0] == "push") {
            arr.push(params[1])
            log.push(`Added ${params[1]}`)
        } else if (params[0] == "pop"){
            log.push(`Removed ${arr.pop()}`)
        }

    });

    return {

        result: arr,
        log

    }
}  

console.log(manageStack([1, 2], ["push:3", "push:4", "pop"]));
console.log(manageStack([], ["push:a", "push:b", "pop", "push:c"]));