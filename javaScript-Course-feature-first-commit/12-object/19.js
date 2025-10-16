// Rest Operator


// Use Cases of Rest Operator

// Function Parameters:

function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4)); // Output: 10


// Array Destructuring:

const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first);  // Output: 1
console.log(second); // Output: 2
console.log(rest);   // Output: [3, 4, 5]


// Object Destructuring:

const { a, b, ...test } = { a: 1, b: 2, c: 3, d: 4 };
console.log(a);    // Output: 1
console.log(b);    // Output: 2
console.log(test); // Output: { c: 3, d: 4 }




