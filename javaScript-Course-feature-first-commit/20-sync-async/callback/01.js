//callback function - function k andr as a argument hm pass krte h

function one(callback) {
    console.log("function one is doning task 1");
    callback();
}

function two() {
    console.log("function two is doning task 2");
}

one(two)

// we can also write this


function three(callback) {
    console.log("function three is doning task 3");
    callback();
}

// we can direct pass arrow function insteas of function
three(() => {
    console.log("function four is doning task 4");
})