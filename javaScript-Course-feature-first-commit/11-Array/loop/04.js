//for-in loop


// with object

const person = {
    name: 'John',
    age: 30,
    city: 'New York'
};

for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}

// Output:
// name: John
// age: 30
// city: New York


//with array

const fruits = ['apple', 'banana', 'mango'];

for (const index in fruits) {
    console.log(index); // Outputs: 0, 1, 2
    console.log(fruits[index]); // Outputs: apple, banana, mango
}
