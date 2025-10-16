// Function Parameters and Arguments

function add(a, b) {
    return a + b;
}

console.log(add(2, 3)); // Output: 5


// Default Parameters - You can specify default values for parameters.

function greet(name = 'Guest') {
    return `Hello, ${name}!`;
}

console.log(greet()); // Output: Hello, Guest!
