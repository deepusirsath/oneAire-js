//The for...of loop in JavaScript is used to iterate over iterable objects like arrays, strings, maps, sets, and more.
// It provides a simpler and more readable way to access elements of an iterable object compared to a traditional
// for loop or forEach method.


//with array

const fruits = ['apple', 'banana', 'mango'];

for (const fruit of fruits) {
    console.log(fruit);
}

// Output:
// apple
// banana
// mango


// with string

const string = "hello";

for (const char of string) {
    console.log(char);
}

// Output:
// h
// e
// l
// l
// o
