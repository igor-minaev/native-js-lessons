const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// const numbers = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9)

//класс => Array
// экземпляр класса => numbers
// Array.prototype => библиотека методов экземпляров класса
// numbers.__proto__ => ссылка на Array.prototype
// numbers.__proto__.push.call(numbers,200)

// const numbers = new Array.prototype.constructor(10, 20, 30)


// Array.prototype.find = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i])) {
//             return this[i]
//         }
//     }
//     return undefined
// }
// numbers.find(n => n % 2 === 0)
// console.log(numbers.find(n => n % 2 === 0))
//
// Array.prototype.map = function (callback) {
//     let newArr = []
//     for (let i = 0; i < this.length; i++) {
//         newArr[i] = callback(this[i])
//     }
//     return newArr
// }
//
//
// console.log(numbers.map(n => n * 2))

Array.prototype.filter = function (callback) {
    let newArr = []
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i])) {
            newArr[newArr.length] = this[i]
        }
    }
    return newArr
}

console.log((numbers.filter(n => n < 5)))


const test = [23, 24, 33, 4, 5, 6, 33, 23, 24, 24, 4, 5, 5, 4, 33]
const result = {
    1: 5,
    4: 7
}

const reducedNumbers = test.reduce((acc, el) => {
    if (acc[el] === undefined) {
        acc[el] = 1
    } else {
        acc[el] = acc[el] + 1
    }
    return acc
}, {})

console.log(reducedNumbers)

numbers.reduce((acc, el) => {
    acc = acc + el
    return acc
})

Array.prototype.reduce = function (callbackFn, accumulator) {
    for (let i = 0; i < this.length; i++) {
        accumulator = callbackFn(accumulator, this[i])
    }
    return accumulator
}
