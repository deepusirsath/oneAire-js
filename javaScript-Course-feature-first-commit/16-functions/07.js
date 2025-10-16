// hoisting - a function can or variable can be used before its has been declared.


// possible in function declaration

// example

hello();

function hello() {
    console.log("My world")
}

// Not possible in  function expression

// error -

// in case of let and const - Cannot access 'data' before initialization

// in case of var - data is not a function

// example 


data();

const data = function () {
    console.log("helo")
}


// Not possible in  arrow function

// error -

// in case of let and const - Cannot access 'data2' before initialization

// in case of var - data2 is not a function

// example 


data2();

const data2 = () => {
    console.log("helo")
}