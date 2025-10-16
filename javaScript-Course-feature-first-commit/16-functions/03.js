// Rest Parameters : Rest parameters allow functions to accept an indefinite number of arguments as an array.

function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sum(1, 2, 3)); // Output: 6
