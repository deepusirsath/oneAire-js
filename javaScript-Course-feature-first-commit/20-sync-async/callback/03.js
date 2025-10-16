// example-2

function getTwoNumber(num1, num2, onSuccess, onFailure) {
    console.log(num1, num2)
    if (typeof num1 === "number" && typeof num2 === "number") {
        onSuccess(num1, num2)
    } else {
        onFailure()
    }
}

function onSuccess(num1, num2) {
    console.log(num1 + num2)
}

function onFailure() {
    console.log("please add correct number")

}


getTwoNumber(5, 5, onSuccess, onFailure)