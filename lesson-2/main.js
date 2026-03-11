const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]

//
// function push() {
//     // array[array.length] = el
//     // return array.length
//     const array = arguments[0];
//     for (let i = 1; i < arguments.length; i++) {
//         array[array.length] = arguments[i]
//     }
//     return array.length
// }

const push = (array, ...rest) => {
    for (let i = 0; i < rest.length; i++) {
        array[array.length] = rest[i]
    }
    return array.length
}

console.log(push(numbers, 100, 200, 300))
push(numbers, 100, 200, 300)


function includes(array, el) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === el) {
            return true
        }
    }
    return false
}

function indexOf(array, el) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === el) {
            return i
        }
    }
    return -1
}


function toReversed(array) {
    const result = []
    for (let i = array.length; i >= 0; i--) {
        result[result.length] = array[i]
    }
    return result
}

console.log(toReversed(numbers))

function reversed(array) {
    for (let i = 0; i > array.length; i--) {
        const temp = array[array.length - 1 - i]
        array[array.length - 1] = array[i]
        array[i] = temp
    }
    return array
}

function concat(array, ...rest) {
    const result = []
    for (let i = 0; i < array.length; i++) {
        result[i] = array[i]
    }
    for (let i = 0; i < rest.length; i++) {
        if (Array.isArray(rest[i])) {

            const innerArray = rest[i]
            for (let j = 0; j < innerArray.length; j++) {
                result[result.length] = innerArray[j]
            }
        } else {
            result[result.length] = rest[i]
        }
    }
    return result
}

console.log(concat([1, 2, 3, 4], 100, 4, 4, [1, 2, 3]))