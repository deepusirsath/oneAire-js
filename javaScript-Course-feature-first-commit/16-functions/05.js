// Higher-Order Functions- Functions that take other functions as arguments or return functions as their result are called higher-order functions.

function greet(name) {
    return function (message) {
        console.log(`${message}, ${name}`);
    };
}

const greetAlice = greet('Alice');
greetAlice('Good morning'); // Output: Good morning, Alice
