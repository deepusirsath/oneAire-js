function hello(power) {

    return function (number) {
        return function () {
            console.log(number ** power)
        }
    }
}

const result = hello(2)
const power = result(3)
power()