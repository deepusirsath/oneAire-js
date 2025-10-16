const newData = [1, 2, 3, 4, 1, 1]

const data = new Set(newData) // define set

console.log(data) // { 1, 2, 3, 4 }

// how to add new data - using add method

data.add(5.6)

data.add(['item1', 'item2'])
data.add(['item1', 'item2']) // it will work qki dodno alg alg memory address ko point krte h


console.log(data)  // Set(7) { 1, 2, 3, 4, 5.6, [ 'item1', 'item2' ], [ 'item1', 'item2' ] }


if (data.has(1)) {
    console.log("number 1 is present")
} else {
    console.log("not present")
}


// set is iterable

for (let datas of data) {
    console.log(datas)
}


console.log(data.length) // undefined


// how to get length

let length = 0;

for (let datas of data) {
    length++
}

console.log(length)


