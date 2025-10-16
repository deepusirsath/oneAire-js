// difference between rest and spread operator

// rest means simply chijo ko combine krna


// rest operator - elements ko combine(array bna k de deta h elements ka) krne ka kam krta h 
//if hm function k ander as parameter use krte h to


// Purpose: Collects multiple elements/properties into a single array/object.
// Usage: In function parameters and destructuring assignments.
// Example: function foo(...args) {} or const [first, ...rest] = arr;




function numbers(a, b, c, ...others) {
    console.log(others);
    return a + b + c;
}

const result = numbers(1, 2, 3, 4, 5, 6, 7)

console.log(result)


// spread opertaor - elements ko spread krne ka kam krta h if hm function k ander as argument use krte h to

// Spread Operator:

// Purpose: Expands or spreads elements/properties.
// Usage: In array literals, function calls, and object literals.
// Example: const arr = [...otherArr];

let a = [1, 2, 3, 4]

function number2(a, b, c) {
    return a + b + c;
}

const result2 = number2(...a)

console.log(result2)