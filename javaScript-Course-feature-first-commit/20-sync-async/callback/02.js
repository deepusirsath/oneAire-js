// example-2 - callback - passing argument in function

function getTwoNumber(num1, num2, callback) {
    console.log(num1, num2)
    callback(num1, num2);
}

function addTwoNumber(num1, num2) {
    console.log(num1 + num2)
}

getTwoNumber(5, 5, addTwoNumber)