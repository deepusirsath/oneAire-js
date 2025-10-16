// Spread Operator


// Use Cases of Spread Operator

// Expanding Arrays:

const number = [1, 2, 3];
console.log(...number); // Output: 1 2 3


//Combining Arrays:

const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];
console.log(combined); // Output: [1, 2, 3, 4]

// Copying Arrays:

const original = [1, 2, 3];
const copy = [...original];
console.log(copy); // Output: [1, 2, 3]

// Function Arguments:

function sum(a, b, c) {
    return a + b + c;
}
const numbers = [1, 2, 3];
console.log(sum(...numbers)); // Output: 6


// Expanding Objects:

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const combinedObj = { ...obj1, ...obj2 };
console.log(combinedObj); // Output: { a: 1, b: 2, c: 3, d: 4 }


const newobj = { ..."abc" }
console.log(newobj); // { '0': 'a', '1': 'b', '2': 'c' }

const newobj2 = { ...["item1", "item2"] }
console.log(newobj2); // { '0': 'item1', '1': 'item2' }


const myarray = [..."abc"]// string is iterable
console.log(myarray); // [ 'a', 'b', 'c' ]