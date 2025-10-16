// callback hell

// example-2

function getTwoNumber(num1, num2, onSuccess, onFailure) {
    console.log(num1, num2)
    if (typeof num1 === "number" && typeof num2 === "number") {
        onSuccess(num1, num2)
    } else {
        onFailure()
    }
}

// we can also write this and pass mulytiple callback function into the function
getTwoNumber(5, 5, (num1, num2) => {
    console.log(num1 + num2)
}, () => {
    console.log("please add correct number")
})
